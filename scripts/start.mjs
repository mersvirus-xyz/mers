// Starts the production build the same way the Docker image does.
import fs from "node:fs";

const out = new URL("../.next/standalone/", import.meta.url);
if (!fs.existsSync(new URL("server.js", out))) {
  console.error("No build found. Run `npm run build` first.");
  process.exit(1);
}
fs.cpSync(new URL("../public", import.meta.url), new URL("public", out), { recursive: true });
fs.cpSync(new URL("../.next/static", import.meta.url), new URL(".next/static", out), { recursive: true });
process.env.PORT ??= "7700";
process.env.HOSTNAME ??= "127.0.0.1";
await import(new URL("server.js", out).href);
