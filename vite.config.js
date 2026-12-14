import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './', // caminhos relativos: funciona no GitHub Pages (/PortusTech/) e em domínio próprio
  plugins: [react()],
  server: { port: 3000 },
  build: {
    rollupOptions: {
      input: ['index.html', 'privacidade/index.html', 'termos/index.html'],
    },
  },
});
