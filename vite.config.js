
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// base deve ser o nome do repositório no GitHub (ex: /casa-nobre-site/)
// Necessário para o site funcionar corretamente no GitHub Pages
export default defineConfig({
  base: "/casa-nobre-site/",
  plugins: [react()],
});
