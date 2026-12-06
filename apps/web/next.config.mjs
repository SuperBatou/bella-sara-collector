/**
 * Export statique pour GitHub Pages (pas de serveur Node en production ici).
 * NEXT_BASE_PATH est fixé par le workflow CI au nom du dépôt
 * (ex. "/bella-sara-collector") pour un site de projet https://<user>.github.io/<repo>/.
 */
const basePath = process.env.NEXT_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: { unoptimized: true },
  // Exposé aussi aux composants client (photos de cartes dans CardTile).
  env: { NEXT_BASE_PATH: basePath },
};

export default nextConfig;
