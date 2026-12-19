import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ isSsrBuild }) => ({
  base: '/', // o site está no domínio próprio (portusstech.com.br)
  plugins: [react()],
  server: { port: 3000 },
  build: {
    rollupOptions: isSsrBuild ? {} : {
      input: [
        'index.html',
        'privacidade/index.html',
        'termos/index.html',
        'criacao-de-sites/index.html',
        'cardapio-digital/index.html',
        'sistemas-sob-medida/index.html',
        'criacao-de-sites-goiania/index.html',
      ],
    },
  },
}));
