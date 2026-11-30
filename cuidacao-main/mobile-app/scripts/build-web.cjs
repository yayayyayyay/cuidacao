const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const visualDir = path.join(root, "frontend", "visual");
const functionalJsDir = path.join(root, "frontend", "funcional", "js");
const outputDir = path.join(root, "dist");
const isAndroidBuild = process.argv.includes("--android");
const apiBase = String(process.env.CUIDACAO_API_BASE || "").trim().replace(/\/+$/, "");

if (apiBase && !/^https:\/\//i.test(apiBase)) {
  throw new Error("CUIDACAO_API_BASE precisa ser uma URL HTTPS sem barra final.");
}
if (isAndroidBuild && !apiBase) {
  throw new Error("APK não gerado: defina CUIDACAO_API_BASE com a URL HTTPS pública da API.");
}
if (!fs.existsSync(path.join(visualDir, "index.html"))) {
  throw new Error("Frontend visual incompleto: frontend/visual/index.html não encontrado.");
}
if (!fs.existsSync(path.join(functionalJsDir, "app.js"))) {
  throw new Error("Frontend funcional incompleto: frontend/funcional/js/app.js não encontrado.");
}

fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });
fs.cpSync(visualDir, outputDir, { recursive: true });
fs.mkdirSync(path.join(outputDir, "js"), { recursive: true });
fs.cpSync(functionalJsDir, path.join(outputDir, "js"), { recursive: true });

const config = [
  "/* Gerado por scripts/build-web.cjs. Não editar dist/ manualmente. */",
  "window.CUIDACAO_CONFIG = Object.freeze({",
  `  apiBase: ${JSON.stringify(apiBase)}`,
  "});",
  ""
].join("\n");
fs.writeFileSync(path.join(outputDir, "js", "config.js"), config, "utf8");
console.log(`Frontend montado em dist/ (API: ${apiBase || "mesma origem"})`);