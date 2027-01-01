import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/Guitar/',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three-core',
              test: /node_modules\/three\//,
              priority: 30,
            },
            {
              name: 'r3f',
              test: /node_modules\/(@react-three|postprocessing|three-stdlib)\//,
              priority: 25,
            },
            {
              name: 'react-vendor',
              test: /node_modules\/(react|react-dom|scheduler|zustand)\//,
              priority: 20,
            },
            {
              name: 'icons',
              test: /node_modules\/lucide-react\//,
              priority: 15,
            },
          ],
        },
      },
    },
  },
});
