import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Si despliegas en GitHub Pages dentro de un subdirectorio
// (https://usuario.github.io/portafolio/), agrega:  base: "/portafolio/"
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const iconPack = id.match(/[\\/]node_modules[\\/]react-icons[\\/]([^\\/]+)/);
          if (iconPack) return `icons-${iconPack[1]}`;
          if (/[\\/]node_modules[\\/](motion|motion-dom|motion-utils)[\\/]/.test(id)) return "motion";
          if (/[\\/]node_modules[\\/]/.test(id)) return "vendor";
        },
      },
    },
  },
});
