import bunAdapter from "@sveltejs/adapter-bun";
import vercelAdapter from "@sveltejs/adapter-vercel";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

// Vercel is the default target; Docker builds select the standalone Bun server.
const adapter =
  process.env.DEPLOY_TARGET === "docker" ? bunAdapter() : vercelAdapter({ runtime: "bun1.x" });

export default defineConfig({
  plugins: [
    sveltekit({
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
      },

      adapter,
    }),
  ],
});
