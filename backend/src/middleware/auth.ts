import type { NextFunction, Request, Response } from "express";
import { verifyAccessToken, type AccessClaims } from "../security/tokens.js";

export type AuthenticatedRequest = Request & { user?: AccessClaims };

export const requireAuth = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    res.status(401).end();
    return;
  }
  try {
    req.user = verifyAccessToken(header.slice(7));
    next();
  } catch {
    res.status(401).end();
  }
};
