import { SQL } from "bun";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Reads DATABASE_URL automatically from .env, or pass it explicitly:
const sql = new SQL(process.env.DATABASE_URL ?? "postgres://user:password@localhost:5432/mydb");

// 1. Create tracking table
await sql`
  CREATE TABLE IF NOT EXISTS _migrations (
    name TEXT PRIMARY KEY,
    applied_at TIMESTAMPTZ DEFAULT NOW()
  )
`;

// 2. Read and sort .sql files
const files: string[] = readdirSync("./migrations")
  .filter((file: string) => file.endsWith(".sql"))
  .sort();

for (const file of files) {
  const [alreadyApplied] = await sql`
    SELECT 1 FROM _migrations WHERE name = ${file}
  `;
  if (alreadyApplied) {
    continue;
  }

  const query = readFileSync(join("./migrations", file), "utf-8");

  // Run each migration file inside a transaction
  await sql.begin(async (tx) => {
    await tx.unsafe(query);
    await tx`INSERT INTO _migrations (name) VALUES (${file})`;
  });

  console.log(`✅ Migration applied: ${file}`);
}

await sql.close();