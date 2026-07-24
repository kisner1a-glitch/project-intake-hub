# syntax=docker/dockerfile:1

# ---- Stage 1: deps ----
# Install dependencies in their own stage so this layer is only
# invalidated when package.json / package-lock.json change, not
# on every source code edit.
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ---- Stage 2: builder ----
# Build the app. DATABASE_URL is intentionally NOT provided here:
# next.config.ts sets output: "standalone", and the app only reads
# process.env.DATABASE_URL at request time (src/lib/db.ts), so no
# real connection string is needed to produce a build.
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---- Stage 3: runner ----
# Lean production image: just the standalone server output, static
# assets, and public files — no node_modules, source, or build tools.
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# DATABASE_URL is read from the environment at runtime, e.g.:
#   docker run -e DATABASE_URL=postgres://... -p 3000:3000 <image>
CMD ["node", "server.js"]
