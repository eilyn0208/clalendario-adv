import { defineConfig } from "vite";

export default defineConfig({
  // Rutas relativas para que funcione en GitHub Pages (usuario.github.io/repositorio/)
  base: "./",
  // La carpeta de imágenes y PDFs se llama "Public" con mayúscula
  publicDir: "Public"
});
