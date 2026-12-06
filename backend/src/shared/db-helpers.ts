import type { DbClient, QueryResultRow } from "../db/pool.js";
import { query } from "../db/pool.js";

export const utcNow = (): string => new Date().toISOString();

export const rows = async <T extends QueryResultRow = any>(
  table: string,
  suffix = "",
  values: unknown[] = [],
): Promise<T[]> => {
  return (await query<T>(`SELECT * FROM "${table}" ${suffix}`, values)).rows;
};

export const childValues = async (
  table: string,
  foreignKey: string,
  parentId: number,
): Promise<string[]> => {
  const result = await query<{ Name: string }>(
    `SELECT "Name" FROM "${table}" WHERE "${foreignKey}"=$1 ORDER BY "SortOrder", "Id"`,
    [parentId],
  );
  return result.rows.map((row) => row.Name);
};

export const replaceChildren = async (
  client: DbClient,
  table: string,
  foreignKey: string,
  parentId: number,
  sourceRows: Record<string, unknown>[],
): Promise<void> => {
  await client.query(`DELETE FROM "${table}" WHERE "${foreignKey}"=$1`, [
    parentId,
  ]);
  for (const source of sourceRows) {
    const audit = { CreatedAtUtc: utcNow(), UpdatedAtUtc: utcNow() };
    const row = { ...source, ...audit };
    const columns = Object.keys(row);
    const columnSql = columns.map((column) => `"${column}"`).join(",");
    const params = columns.map((_, index) => `$${index + 2}`).join(",");
    await client.query(
      `INSERT INTO "${table}" ("${foreignKey}",${columnSql}) VALUES ($1,${params})`,
      [parentId, ...Object.values(row)],
    );
  }
};
