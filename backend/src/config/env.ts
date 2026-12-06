import "dotenv/config";

const integer = (name: string, fallback: number): number => {
  const value = Number(process.env[name] ?? fallback);
  if (!Number.isInteger(value) || value <= 0)
    throw new Error(`${name} must be a positive integer.`);
  return value;
};

const production = process.env.NODE_ENV === "production";

export const config = Object.freeze({
  nodeEnv: process.env.NODE_ENV ?? "development",
  production,
  port: integer("PORT", 5278),
  databaseUrl: process.env.DATABASE_URL?.trim() ?? "",
  databasePoolMax: integer("DB_POOL_MAX", 10),
  databaseSsl: production && process.env.DATABASE_SSL !== "false",
  databaseSslRejectUnauthorized:
    process.env.DATABASE_SSL_REJECT_UNAUTHORIZED !== "false",
  corsOrigins: (
    process.env.CORS_ORIGINS ?? "http://localhost:5173,http://127.0.0.1:5173"
  )
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean),
  jwtSecret: process.env.JWT_SECRET ?? "",
  jwtIssuer: process.env.JWT_ISSUER ?? "Portfolio.Api",
  jwtAudience: process.env.JWT_AUDIENCE ?? "Portfolio.Frontend",
  accessTokenMinutes: integer("ACCESS_TOKEN_MINUTES", 15),
  refreshTokenDays: integer("REFRESH_TOKEN_DAYS", 14),
  smtpHost: process.env.SMTP_HOST?.trim() || "h98.seohost.pl",
  smtpPort: integer("SMTP_PORT", 465),
  smtpUser: process.env.SMTP_USER?.trim() || "",
  smtpPassword: process.env.SMTP_PASSWORD ?? "",
  contactRecipient: process.env.CONTACT_RECIPIENT?.trim() || process.env.SMTP_USER?.trim() || "",
});
