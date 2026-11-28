// Build the site and deploy it to Cloudflare (Sadevzlabs account).
// Wrangler's login for this project lives in .wrangler-home/ (gitignored),
// separate from other Cloudflare accounts on this computer. On a new
// computer: XDG_CONFIG_HOME=.wrangler-home npx wrangler login
import { spawnSync } from "node:child_process";
import path from "node:path";

const env = { ...process.env, XDG_CONFIG_HOME: path.resolve(".wrangler-home") };
const shell = process.platform === "win32";
function run(cmd, args) {
  const r = spawnSync(cmd, args, { stdio: "inherit", env, shell });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
run("npx", ["astro", "build"]);
run("npx", ["wrangler", "deploy", ...(process.argv.includes("--dry") ? ["--dry-run"] : [])]);
