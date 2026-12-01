const fs = require("node:fs");
const path = require("node:path");

const manifestPath = path.resolve(__dirname, "..", "android", "app", "src", "main", "AndroidManifest.xml");
if (!fs.existsSync(manifestPath)) {
  throw new Error("AndroidManifest.xml não encontrado. Execute npx cap add android primeiro.");
}
let xml = fs.readFileSync(manifestPath, "utf8");
const permissions = [
  '<uses-permission android:name="android.permission.INTERNET" />',
  '<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />',
  '<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />',
  '<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />'
];
for (const permission of permissions) {
  const name = permission.match(/android:name="([^"]+)"/)[1];
  if (!xml.includes(name)) xml = xml.replace(/(<manifest\b[^>]*>)/, `$1\n    ${permission}`);
}
if (!xml.includes("android.permission.ACCESS_FINE_LOCATION")) {
  throw new Error("Não foi possível registrar a permissão de GPS no manifesto.");
}
fs.writeFileSync(manifestPath, xml, "utf8");
console.log("Permissões Android de internet e localização configuradas.");