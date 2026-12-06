import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { query } from "../../db/pool.js";
import { utcNow } from "../../shared/db-helpers.js";
import { verifyPassword } from "../../security/password.js";
import { hashRefreshToken, issueTokenPair } from "../../security/tokens.js";
const limiter = rateLimit({
  windowMs: 60_000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
});
const loginSchema = z.object({
  userNameOrEmail: z.string().min(1),
  password: z.string().min(8),
});
const refreshSchema = z.object({ refreshToken: z.string().min(1) });
export const authRouter = Router();
authRouter.post("/login", limiter, async (req, res) => {
  const body = loginSchema.parse(req.body);
  const field = body.userNameOrEmail.includes("@") ? "Email" : "UserName";
  const result = await query<any>(
    `SELECT * FROM "Users" WHERE "${field}"=$1 AND "IsActive"=true LIMIT 1`,
    [body.userNameOrEmail],
  );
  const user = result.rows[0];
  if (!user || !(await verifyPassword(body.password, user.PasswordHash)))
    return res.sendStatus(401);
  const token = issueTokenPair(user);
  await query(
    'INSERT INTO "RefreshTokens" ("UserId","TokenHash","CreatedByIpAddress","ExpiresAtUtc","CreatedAtUtc","UpdatedAtUtc") VALUES ($1,$2,$3,$4,$5,$5)',
    [
      user.Id,
      hashRefreshToken(token.refreshToken),
      req.ip,
      token.refreshTokenExpiresAtUtc,
      utcNow(),
    ],
  );
  res.json(token);
});
authRouter.post("/refresh", limiter, async (req, res) => {
  const { refreshToken } = refreshSchema.parse(req.body);
  const result = await query<any>(
    'SELECT * FROM "RefreshTokens" WHERE "TokenHash"=$1 LIMIT 1',
    [hashRefreshToken(refreshToken)],
  );
  const old = result.rows[0];
  if (!old || old.RevokedAtUtc || new Date(old.ExpiresAtUtc) <= new Date())
    return res.sendStatus(401);
  const user = (
    await query<any>(
      'SELECT * FROM "Users" WHERE "Id"=$1 AND "IsActive"=true',
      [old.UserId],
    )
  ).rows[0];
  if (!user) return res.sendStatus(401);
  const token = issueTokenPair(user);
  const rotated = await query(
    'UPDATE "RefreshTokens" SET "RevokedAtUtc"=$1,"RevokedByIpAddress"=$2,"ReplacedByHash"=$3,"UpdatedAtUtc"=$1 WHERE "Id"=$4 AND "RevokedAtUtc" IS NULL AND "ExpiresAtUtc" > NOW()',
    [utcNow(), req.ip, hashRefreshToken(token.refreshToken), old.Id],
  );
  if (!rotated.rowCount) return res.sendStatus(401);
  await query(
    'INSERT INTO "RefreshTokens" ("UserId","TokenHash","CreatedByIpAddress","ExpiresAtUtc","CreatedAtUtc","UpdatedAtUtc") VALUES ($1,$2,$3,$4,$5,$5)',
    [
      user.Id,
      hashRefreshToken(token.refreshToken),
      req.ip,
      token.refreshTokenExpiresAtUtc,
      utcNow(),
    ],
  );
  res.json(token);
});
authRouter.post("/logout", async (req, res) => {
  const { refreshToken } = refreshSchema.parse(req.body);
  await query(
    'UPDATE "RefreshTokens" SET "RevokedAtUtc"=$1,"RevokedByIpAddress"=$2,"UpdatedAtUtc"=$1 WHERE "TokenHash"=$3 AND "RevokedAtUtc" IS NULL',
    [utcNow(), req.ip, hashRefreshToken(refreshToken)],
  );
  res.sendStatus(204);
});
