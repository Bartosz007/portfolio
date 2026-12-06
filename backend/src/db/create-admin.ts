import "dotenv/config";
import { hashPassword } from "../security/password.js";
import { withTransaction } from "./pool.js";

const createAdmin = async (): Promise<void> => {
  const userName = process.env.ADMIN_USERNAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  const displayName =
    process.env.ADMIN_DISPLAY_NAME?.trim() || "Portfolio Admin";
  if (!userName || !email || !password)
    throw new Error(
      "ADMIN_USERNAME, ADMIN_EMAIL and ADMIN_PASSWORD must be configured.",
    );
  if (password.length < 12)
    throw new Error("ADMIN_PASSWORD must contain at least 12 characters.");
  await withTransaction(async (client) => {
    const passwordHash = await hashPassword(password);
    const nextId = (
      await client.query<{ nextId: number }>(
        'SELECT COALESCE(MAX("Id"), 0) + 1 AS "nextId" FROM "Users"',
      )
    ).rows[0].nextId;
    await client.query(
      'INSERT INTO "Users" ("Id","UserName","Email","DisplayName","PasswordHash") VALUES ($1,$2,$3,$4,$5) ON DUPLICATE KEY UPDATE "DisplayName"=VALUES("DisplayName"),"PasswordHash"=VALUES("PasswordHash"),"UpdatedAtUtc"=CURRENT_TIMESTAMP',
      [nextId, userName, email, displayName, passwordHash],
    );
  });
  console.log(`Admin user ${email} is ready.`);
};

try {
  await createAdmin();
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
