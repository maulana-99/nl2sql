import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0ea5e9", // biru laut (sky-500)
          foreground: "#ffffff"
        }
      },

    },
  },
};

export default nextConfig;
