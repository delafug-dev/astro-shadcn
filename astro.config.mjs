// @ts-check

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: [
        { find: "@", replacement: new URL("./src", import.meta.url).pathname },
        {
          find: "@components",
          replacement: new URL("./src/components", import.meta.url).pathname,
        },
        {
          find: "@styles",
          replacement: new URL("./src/styles", import.meta.url).pathname,
        },
        {
          find: "@pages",
          replacement: new URL("./src/pages", import.meta.url).pathname,
        },
        {
          find: "@lib",
          replacement: new URL("./src/lib", import.meta.url).pathname,
        },
      ],
    },
  },

  integrations: [react()],
});
