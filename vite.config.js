import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  // Empty prefix also loads non-VITE_ values. They stay in this Node process and are
  // not bundled into browser code.
  const env = loadEnv(mode, dirname, '');

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { '@': path.resolve(dirname, './src') },
    },
    server: {
      port: 5173,
      host: '0.0.0.0',
      proxy: {
        '/api': {
          target: env.API_PROXY_TARGET || 'http://localhost:1338',
          changeOrigin: true,
          headers: env.API_SECRET ? { 'x-api-secret': env.API_SECRET } : {},
        },
      },
    },
    build: { outDir: 'dist', sourcemap: false },
  };
});
