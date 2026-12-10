/** @type {import('next').NextConfig} */
const nextConfig = {
  // Produces .next/standalone: a self-contained server (server.js plus only the
  // node_modules it needs). scripts/package-azure.js zips that for Azure App Service.
  output: "standalone"
};

export default nextConfig;
