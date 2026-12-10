/** @type {import('next').NextConfig} */
const nextConfig = {
  // Normal build by default, so "npm run build" + "npm start" work anywhere,
  // including when Azure App Service builds the app itself from the repository.
  //
  // scripts/package-azure.js sets BUILD_STANDALONE=1 to get .next/standalone instead:
  // a self-contained server (server.js plus only the node_modules it needs) for the zip.
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined
};

export default nextConfig;
