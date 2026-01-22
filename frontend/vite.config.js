import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/products": "http://127.0.0.1:5000",
      "/users": "http://127.0.0.1:5000",
      "/orders": "http://127.0.0.1:5000",
      "/upload": "http://127.0.0.1:5000",
    },
  },
});
