"use strict";

// Builds mbd-learning-azure.zip: a pre-built copy of the app for Azure App Service
// (Linux, Node), for uploading by hand instead of letting Azure build from GitHub.
// Run with: npm run package:azure
//
// The zip is the Next.js standalone server with the two folders it does not copy
// itself: public/ and .next/static/. Azure needs no build step and no npm install.
// On the web app set:  Startup command  HOSTNAME=0.0.0.0 node server.js
//                      SCM_DO_BUILD_DURING_DEPLOYMENT = false

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const standalone = path.join(root, ".next", "standalone");
const zipFile = path.join(root, "mbd-learning-azure.zip");

// next.config.mjs only produces the standalone output when this variable is set.
fs.rmSync(path.join(root, ".next"), { recursive: true, force: true });
execFileSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], {
  cwd: root,
  stdio: "inherit",
  env: Object.assign({}, process.env, { BUILD_STANDALONE: "1" })
});

if (!fs.existsSync(path.join(standalone, "server.js"))) {
  console.error("package-azure: the build did not produce .next/standalone/server.js.");
  process.exit(1);
}

fs.cpSync(path.join(root, "public"), path.join(standalone, "public"), { recursive: true });
fs.cpSync(path.join(root, ".next", "static"), path.join(standalone, ".next", "static"), { recursive: true });

fs.rmSync(zipFile, { force: true });
// tar (bsdtar, included with Windows 10+) writes zip entries with forward slashes.
// PowerShell's Compress-Archive writes backslashes, which Linux cannot unpack.
// Listing the top-level names (rather than ".") keeps a "./" prefix out of the entry names.
execFileSync("tar", ["-a", "-c", "-f", zipFile, "-C", standalone].concat(fs.readdirSync(standalone)), { stdio: "inherit" });

const sizeMb = (fs.statSync(zipFile).size / 1048576).toFixed(1);
console.log("package-azure: wrote " + zipFile + " (" + sizeMb + " MB)");
