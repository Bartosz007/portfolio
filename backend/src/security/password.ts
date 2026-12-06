import bcrypt from "bcryptjs";

export const verifyPassword = (
  password: string,
  hash: string | null,
): Promise<boolean> =>
  hash ? bcrypt.compare(password, hash) : Promise.resolve(false);

export const hashPassword = (password: string): Promise<string> =>
  bcrypt.hash(password, 12);
