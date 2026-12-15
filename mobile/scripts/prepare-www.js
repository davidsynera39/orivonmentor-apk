// Copies the web app's frontend folder into ./www, which Capacitor packs into the APK.
// Default: ../public (web app next to this project). Otherwise set WEB_DIR to the
// web repo's public folder, e.g.  WEB_DIR=../orivon-web/public npm run sync
const fs = require("fs");
const path = require("path");
const src = path.resolve(__dirname, "..", process.env.WEB_DIR || "../public");
const dest = path.join(__dirname, "..", "www");
if (!fs.existsSync(path.join(src, "index.html"))) {
  console.error("Can't find the web app at " + src + " (no index.html). Set WEB_DIR to your web repo's public folder.");
  process.exit(1);
}
fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(src, dest, { recursive: true });
console.log("Copied", src, "->", dest);
