// Usage: node scripts/run-sql.ts <path-to-sql-file>
import { readFileSync } from "node:fs";
import { Pool } from "pg";
import { config } from "dotenv";

config({ path: ".env.local" });

async function main() {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error("Usage: node scripts/run-sql.ts <path-to-sql-file>");
    process.exit(1);
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("DATABASE_URL is not set");
    process.exit(1);
  }

  const sql = readFileSync(filePath, "utf8");
  const pool = new Pool({ connectionString });

  try {
    await pool.query(sql);
    console.log(`Success: ran ${filePath}`);
  } catch (err) {
    console.error(`Failed to run ${filePath}:`, err);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();
