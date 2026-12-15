import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import sharp from 'sharp';
import {defineConfig} from 'vite';

// Keep the original artwork in public and ship small, optimized tab icons.
function portfolioAssets() {
  return {
    name: 'portfolio-assets',
    apply: 'build',
    async generateBundle() {
      for (const name of ['favicon-transparent', 'favicon-black']) {
        const source = await sharp(path.resolve('public', name + '.png'))
          .resize(64, 64, { fit: 'contain', background: 'transparent' })
          .png().toBuffer();
        this.emitFile({ type: 'asset', fileName: 'assets/' + name + '-64.png', source });
      }
    },
    transformIndexHtml(html, { bundle }) {
      // Begin fetching the main view with the entry script, before React mounts.
      const view = Object.values(bundle).find(chunk => chunk.type === 'chunk' && chunk.name === 'DesktopView');
      const tags = view ? [view.fileName, ...view.imports]
        .filter(file => !html.includes('/' + file))
        .map(file => ({
          tag: 'link',
          attrs: { rel: 'modulepreload', crossorigin: '', href: '/' + file },
          injectTo: 'head',
        })) : [];
      const page = html.replace(/\/(favicon-(?:black|transparent))\.png\?v=2/g, '/assets/$1-64.png');
      return { html: page, tags };
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), portfolioAssets()],
    resolve: {
      alias: {
        '@': path.resolve('.'),
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'motion/react', 'lucide-react'],
    },
    build: {
      // Minify with terser for significantly smaller bundles on mobile
      minify: 'esbuild',
      target: 'es2020',
      cssCodeSplit: true,
      // Inline small assets (< 4kb) as base64 to reduce HTTP requests
      assetsInlineLimit: 4096,
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              // Group Recharts and its D3 helpers together
              if (id.includes('recharts') || id.includes('d3') || id.includes('internmap')) {
                return 'vendor-recharts';
              }
              // Group animations library
              if (id.includes('motion') || id.includes('framer-motion')) {
                return 'vendor-motion';
              }
              // Group icons
              if (id.includes('lucide-react')) {
                return 'vendor-lucide';
              }
              // Split react-dom separately since it's heavy
              if (id.includes('react-dom')) {
                return 'vendor-react-dom';
              }
              // General vendor libraries (react, react-dom, etc)
              return 'vendor-core';
            }
          }
        }
      }
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify: file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      // Bind to all interfaces so Vite prints the network IP in the terminal.
      host: true,
      // Start on this port; if already in use, automatically try the next one.
      port: Number(process.env.VITE_PORT) || 5173,
      strictPort: false,
    },
  };
});
