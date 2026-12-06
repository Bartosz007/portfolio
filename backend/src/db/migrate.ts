import "dotenv/config";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "./pool.js";

const migrate = async (): Promise<void> => {
  const directory = dirname(fileURLToPath(import.meta.url));
  const schema = await readFile(
    resolve(directory, "../../database/schema.sql"),
    "utf8",
  );
  await pool.query(schema);
  console.log("Database migration completed.");
};

try {
  await migrate();
} finally {
  await pool.end();
}
