import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/katex')) return 'katex';
          if (id.includes('node_modules/framer-motion') || id.includes('node_modules/lucide-react')) return 'motion';
          if (id.includes('node_modules/react')) return 'vendor';
          if (
            id.includes('/src/labs/vlsi/AnalogAmplifierLab') ||
            id.includes('/src/labs/vlsi/DiffPairLab') ||
            id.includes('/src/labs/vlsi/FrequencyOpAmpLab')
          ) {
            return 'vlsi-analog-labs';
          }
          if (id.includes('/src/data/vlsi/') || id.includes('/src/labs/vlsi/')) return 'course-vlsi';
          if (id.includes('/src/data/dip/') || id.includes('/src/labs/dip/')) return 'course-dip';
        },
      },
    },
  },
});
