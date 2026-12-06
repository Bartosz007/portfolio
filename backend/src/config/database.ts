const databaseUrl = process.env.DATABASE_URL?.trim();
if (!databaseUrl) throw new Error("DATABASE_URL must be configured.");

const positiveInteger = (name: string, fallback: number): number => {
  const value = Number(process.env[name] ?? fallback);
  if (!Number.isInteger(value) || value <= 0)
    throw new Error(`${name} must be a positive integer.`);
  return value;
};

export const databaseConfig = Object.freeze({
  url: databaseUrl,
  poolMax: positiveInteger("DB_POOL_MAX", 10),
  ssl:
    process.env.NODE_ENV === "production" &&
    process.env.DATABASE_SSL !== "false",
  sslRejectUnauthorized:
    process.env.DATABASE_SSL_REJECT_UNAUTHORIZED !== "false",
});
