import { createApp } from "./app.js";
import { config } from "./config/env.js";
const server = createApp().listen(config.port, () =>
  console.log(`Portfolio API listening on :${config.port}`),
);
const shutdown = async (signal: string) => {
  console.log(`${signal}: shutting down`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10_000).unref();
};
process.once("SIGTERM", () => void shutdown("SIGTERM"));
process.once("SIGINT", () => void shutdown("SIGINT"));
