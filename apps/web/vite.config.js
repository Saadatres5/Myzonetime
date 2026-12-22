import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => ({
  plugins: [react()],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },

  // ── Development server ────────────────────────────────────────────────────
  server: {
    port: 3001,
    host: true,
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'X-XSS-Protection': '1; mode=block',
    },
  },

  // ── Build optimisation ────────────────────────────────────────────────────
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    minify: 'terser',
    cssCodeSplit: true,
    // Don't modulepreload lazy-only chunks (Radix menus load after idle)
    modulePreload: {
      resolveDependencies: (filename, deps) =>
        deps.filter((d) => !d.includes('vendor-radix') && !d.includes('HeaderMenus')),
    },
    assetsInlineLimit: 4096, // inline assets < 4kb

    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.warn'],
        passes: 2,
      },
      format: {
        comments: false,
      },
    },

    rollupOptions: {
      // Main app + chrome-less embed widget (vanilla entry, no app bundle)
      input: {
        main: path.resolve(__dirname, 'index.html'),
        embed: path.resolve(__dirname, 'embed.html'),
      },
      output: {
        // ── Manual chunk splitting for optimal caching ──────────────────
        manualChunks(id) {
          // Core React + Router — rarely changes, cache forever
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-router-dom/')
          ) {
            return 'vendor-react';
          }
          // Icons — large but static
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          // Helmet — small, keep separate for SSR-like patterns
          if (id.includes('node_modules/react-helmet-async')) {
            return 'vendor-helmet';
          }
          // UI core (Button slot + class helpers) — needed at first paint
          if (
            id.includes('@radix-ui/react-slot') ||
            id.includes('class-variance-authority') ||
            id.includes('clsx') ||
            id.includes('tailwind-merge')
          ) {
            return 'vendor-ui';
          }
          // Other Radix primitives (dialog/dropdown/select/tabs...) — only
          // lazy chunks use them, keep out of the initial preload
          if (id.includes('@radix-ui')) {
            return 'vendor-radix';
          }
          // Large data files — lazy-loaded on demand
          if (id.includes('src/data/cityPageData')) return 'data-cities-seo';
          if (id.includes('src/data/timezoneData')) return 'data-timezones';
          if (id.includes('src/data/worldCitiesData')) return 'data-world-cities';
          if (id.includes('src/data/citiesData')) return 'data-cities';
        },

        chunkFileNames:  'assets/[name]-[hash].js',
        assetFileNames:  'assets/[name]-[hash][extname]',
        entryFileNames:  'assets/[name]-[hash].js',
      },
    },

    chunkSizeWarningLimit: 500,

    // ── Reporting ─────────────────────────────────────────────────────────
    reportCompressedSize: true,
  },

  // ── SSR (used only during prerender build) ────────────────────────────────
  ssr: {
    noExternal: ['react-helmet-async'],
  },

  // ── Optimise deps pre-bundling ────────────────────────────────────────────
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'react-helmet-async',
      'lucide-react',
    ],
  },
}));
