import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export', // Turns Next.js into a strict static site generator

  trailingSlash: true, // Adds a slash at the end of URLs 
  // Disables image optimization errors 
  // since static hosting doesn't run a Next.js image server
  images: {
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
