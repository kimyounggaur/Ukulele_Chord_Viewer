import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

const GITHUB_PAGES_BASE_PATH = "/Ukulele_Chord_Viewer/";
const VERCEL_BASE_PATH = "/";

function getBasePath(mode: string) {
  return mode === "vercel"
    ? VERCEL_BASE_PATH
    : GITHUB_PAGES_BASE_PATH;
}

export default defineConfig(({ mode }) => {
  const BASE_PATH = getBasePath(mode);

  return {
    base: BASE_PATH,
    plugins: [
      react(),
      VitePWA({
        registerType: "prompt",
        includeAssets: ["favicon.svg", "apple-touch-icon.png"],
        manifest: {
          id: BASE_PATH,
          name: "우쿨렐레 코드 뷰어",
          short_name: "우쿨렐레 코드",
          description: "우쿨렐레 코드 운지와 소리를 한 화면에서",
          lang: "ko",
          theme_color: "#E8ECF3",
          background_color: "#E8ECF3",
          display: "standalone",
          orientation: "any",
          start_url: BASE_PATH,
          scope: BASE_PATH,
          icons: [
            {
              src: "pwa-192x192.png",
              sizes: "192x192",
              type: "image/png",
              purpose: "any",
            },
            {
              src: "pwa-512x512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "any",
            },
            {
              src: "pwa-maskable-512x512.png",
              sizes: "512x512",
              type: "image/png",
              purpose: "maskable",
            },
          ],
        },
        workbox: {
          cleanupOutdatedCaches: true,
          globPatterns: ["**/*.{js,css,html,svg,png,jpg,jpeg,webp,woff2,json}"],
          maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        },
      }),
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes("node_modules")) {
              return undefined;
            }

            if (/[\\/]node_modules[\\/](@?react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) {
              return "vendor-react";
            }

            if (id.includes("@supabase")) {
              return "vendor-supabase";
            }

            if (id.includes("@dnd-kit")) {
              return "vendor-dnd";
            }

            if (id.includes("qrcode")) {
              return "vendor-qr";
            }

            return undefined;
          },
        },
      },
    },
  };
});
