import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [remix()],
    server: {
      port: 3000,
      strictPort: true,
      host: true,
    },
    define: {
      // Make env vars available to the app
      'process.env.SHOPIFY_APP_URL': JSON.stringify(env.SHOPIFY_APP_URL || 'https://scintillant-gnomic-teodora.ngrok-free.dev'),
      'process.env.SHOPIFY_API_KEY': JSON.stringify(env.SHOPIFY_API_KEY),
      'process.env.SHOPIFY_API_SECRET': JSON.stringify(env.SHOPIFY_API_SECRET),
      'process.env.SCOPES': JSON.stringify(env.SCOPES),
      'process.env.MONGODB_URI': JSON.stringify(env.MONGODB_URI),
    },
  };
});
