import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        secondary: resolve(__dirname, 'secondary.html'),
        'sub-map': resolve(__dirname, 'sub-map.html')
      }
    }
  },
  server: {
    port: 5173,
    open: true,
    middlewareMode: false,
    // Add middleware to handle clean URLs
    proxy: {},
    // Configure middleware for clean URLs
    configure: (server) => {
      server.middlewares.use('/secondary', (req, res, next) => {
        req.url = '/secondary.html';
        next();
      });
      server.middlewares.use('/sub-map', (req, res, next) => {
        req.url = '/sub-map.html';
        next();
      });
    }
  }
});
