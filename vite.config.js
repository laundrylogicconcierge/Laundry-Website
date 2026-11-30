import { defineConfig } from 'vite';
import { resolve } from 'path';

// Multi-page static site: serve every HTML file as its own page.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        faq: resolve(__dirname, 'faq.html'),
        priceList: resolve(__dirname, 'price-list.html'),
        reviews: resolve(__dirname, 'reviews.html'),
      },
    },
  },
});
