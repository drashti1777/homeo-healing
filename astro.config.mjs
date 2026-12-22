import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import node from "@astrojs/node";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  output: "server",
  adapter: node({ mode: "standalone" }),
  integrations: [react()],
  security: {
    checkOrigin: false,
  },
  redirects: {
    "/index.php": "/",
    "/about.php": "/about",
    "/treatment.php": "/treatments",
    "/faq.php": "/faq",
    "/gallery.php": "/gallery",
    "/contact.php": "/contact",
    "/paynow.php": "/pay-now",
    "/doctor": "/about",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
