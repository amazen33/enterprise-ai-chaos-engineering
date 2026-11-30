import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const disableHmr = process.env.DISABLE_HMR === 'true';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  server: {
    // Allow AI Studio to disable reloads and file watching in its preview.
    hmr: !disableHmr,
    watch: disableHmr ? null : undefined,
  },
});
