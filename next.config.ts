import type { NextConfig } from "next";

/**
 * Site 100 % statique (export dans /out) pour GitHub Pages.
 * NEXT_PUBLIC_BASE_PATH est fourni par le workflow de déploiement
 * (ex. "/Oqelys" pour https://<compte>.github.io/Oqelys). Vide en local.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // Pas de serveur d'optimisation d'images sur un hébergement statique.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
