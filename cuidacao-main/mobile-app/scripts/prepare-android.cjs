const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const androidDir = path.join(root, "android");
function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit", shell: process.platform === "win32" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}
if (!String(process.env.CUIDACAO_API_BASE || "").trim()) {
  console.error("Defina CUIDACAO_API_BASE com a URL HTTPS pública da API para gerar um APK funcional.");
  process.exit(1);
}
run(process.execPath, [path.join(__dirname, "build-web.cjs"), "--android"]);
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
if (!fs.existsSync(androidDir)) run(npx, ["cap", "add", "android"]);
else run(npx, ["cap", "sync", "android"]);
run(process.execPath, [path.join(__dirname, "configure-android.cjs")]);