"use strict";

// Builds mbd-learning-azure.zip for Azure App Service (Linux, Node).
// Run with: npm run package:azure   (which runs "next build" first)
//
// The zip is the Next.js standalone server with the two folders it does not copy
// itself: public/ and .next/static/. Azure needs no build step and no npm install.
// Startup command on the web app:  HOSTNAME=0.0.0.0 node server.js

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const standalone = path.join(root, ".next", "standalone");
const zipFile = path.join(root, "mbd-learning-azure.zip");

if (!fs.existsSync(path.join(standalone, "server.js"))) {
  console.error('package-azure: .next/standalone/server.js not found. Run "next build" with output: "standalone" in next.config.mjs first.');
  process.exit(1);
}

fs.cpSync(path.join(root, "public"), path.join(standalone, "public"), { recursive: true });
fs.cpSync(path.join(root, ".next", "static"), path.join(standalone, ".next", "static"), { recursive: true });

fs.rmSync(zipFile, { force: true });
// tar (bsdtar, included with Windows 10+ and every Linux/macOS) writes zip entries with
// forward slashes. PowerShell's Compress-Archive writes backslashes, which Linux cannot unpack.
// Listing the top-level names (rather than ".") keeps a "./" prefix out of the entry names.
execFileSync("tar", ["-a", "-c", "-f", zipFile, "-C", standalone].concat(fs.readdirSync(standalone)), { stdio: "inherit" });

const sizeMb = (fs.statSync(zipFile).size / 1048576).toFixed(1);
console.log("package-azure: wrote " + zipFile + " (" + sizeMb + " MB)");
