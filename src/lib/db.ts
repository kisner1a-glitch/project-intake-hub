import { Pool, type QueryResult, type QueryResultRow } from "pg";

declare global {
  var pgPool: Pool | undefined;
}

function createPool(): Pool {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }
  return new Pool({ connectionString });
}

// Reuse the pool across hot reloads in dev so we don't exhaust connections.
export const pool = globalThis.pgPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  globalThis.pgPool = pool;
}

export function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[],
): Promise<QueryResult<T>> {
  return pool.query<T>(text, params);
}
