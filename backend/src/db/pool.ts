import mysql, { type PoolConnection } from "mysql2/promise";
import { databaseConfig } from "../config/database.js";

export type QueryResultRow = Record<string, any>;
export type DbResult<T extends QueryResultRow = QueryResultRow> = {
  rows: T[];
  rowCount: number;
  insertId?: number;
};
export type DbClient = {
  query: <T extends QueryResultRow = QueryResultRow>(
    text: string,
    values?: unknown[],
  ) => Promise<DbResult<T>>;
};

export const pool = mysql.createPool({
  uri: databaseConfig.url,
  connectionLimit: databaseConfig.poolMax,
  connectTimeout: 10_000,
  idleTimeout: 30_000,
  ssl: databaseConfig.ssl
    ? { rejectUnauthorized: databaseConfig.sslRejectUnauthorized }
    : undefined,
  namedPlaceholders: false,
  multipleStatements: true,
});

const normalizeSql = (text: string): string =>
  text.replace(/"([A-Za-z_][A-Za-z0-9_]*)"/g, "`$1`").replace(/\$\d+/g, "?");

const execute = async <T extends QueryResultRow = QueryResultRow>(
  connection: mysql.Pool | PoolConnection,
  text: string,
  values: unknown[] = [],
): Promise<DbResult<T>> => {
  const [raw] = await connection.query(normalizeSql(text), values);
  if (Array.isArray(raw)) return { rows: raw as T[], rowCount: raw.length };
  return { rows: [], rowCount: raw.affectedRows ?? 0, insertId: raw.insertId };
};

export const query = <T extends QueryResultRow = QueryResultRow>(
  text: string,
  values: unknown[] = [],
): Promise<DbResult<T>> => execute<T>(pool, text, values);

export const withTransaction = async <T>(
  work: (client: DbClient) => Promise<T>,
): Promise<T> => {
  const connection = await pool.getConnection();
  const client: DbClient = {
    query: <R extends QueryResultRow = QueryResultRow>(
      text: string,
      values: unknown[] = [],
    ) => execute<R>(connection, text, values),
  };
  try {
    await connection.beginTransaction();
    const result = await work(client);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

export const closeDatabase = async (): Promise<void> => {
  await pool.end();
};
