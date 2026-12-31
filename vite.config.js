import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Sitio de usuario (TU-USUARIO.github.io): base "/". Si algún día se publica como repo de proyecto (usuario.github.io/nombre-repo/), debe ser "/nombre-repo/" y las rutas absolutas de /public deberán pasar por import.meta.env.BASE_URL.
  base: "/",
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
