import crypto from "node:crypto";
import jwt from "jsonwebtoken";
import { config } from "../config/env.js";

export type User = {
  Id: number;
  UserName: string;
  Email: string;
  DisplayName: string;
};
export type AccessClaims = { sub: string };

export const hashRefreshToken = (token: string): string =>
  crypto.createHash("sha256").update(token).digest("hex").toUpperCase();
export const createRefreshToken = (): string =>
  crypto.randomBytes(64).toString("base64url");

export const issueTokenPair = (user: User) => {
  const accessExpires = new Date(
    Date.now() + config.accessTokenMinutes * 60_000,
  );
  const refreshExpires = new Date(
    Date.now() + config.refreshTokenDays * 86_400_000,
  );
  const accessToken = jwt.sign(
    {
      email: user.Email ?? user.UserName,
      unique_name: user.UserName,
      display_name: user.DisplayName,
    },
    config.jwtSecret,
    {
      subject: String(user.Id),
      issuer: config.jwtIssuer,
      audience: config.jwtAudience,
      expiresIn: config.accessTokenMinutes * 60,
    },
  );
  return {
    accessToken,
    accessTokenExpiresAtUtc: accessExpires.toISOString(),
    refreshToken: createRefreshToken(),
    refreshTokenExpiresAtUtc: refreshExpires.toISOString(),
  };
};

export const verifyAccessToken = (token: string): AccessClaims => {
  return jwt.verify(token, config.jwtSecret, {
    issuer: config.jwtIssuer,
    audience: config.jwtAudience,
  }) as AccessClaims;
};
