import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import viteCompression from 'vite-plugin-compression'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default defineConfig({
  plugins: [
    react(),
    // Gzip compression
    viteCompression({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 10240,
      verbose: false // Reduced verbosity for better build performance
    }),
    // Brotli compression
    viteCompression({
      algorithm: 'brotliCompress',
      ext: '.br',
      threshold: 10240,
      verbose: false // Reduced verbosity for better build performance
    }),
    // Image optimization
    ViteImageOptimizer({
      test: /\.(jpe?g|png|gif|tiff|webp|avif)$/i,
      exclude: undefined,
      include: undefined,
      includePublic: true,
      logStats: false, // Disable logging for better build performance
      ansiColors: true,
      svg: {
        multipass: true,
        plugins: [
          {
            name: 'preset-default',
            params: {
              overrides: {
                cleanupNumericValues: false,
                removeViewBox: false,
              },
              cleanupIDs: {
                minify: false,
                remove: false,
              },
              convertPathData: false,
            },
          },
          'sortAttrs',
        ],
      },
      png: {
        quality: 80,
      },
      jpeg: {
        quality: 80,
      },
      jpg: {
        quality: 80,
      },
      webp: {
        quality: 80,
      },
      avif: {
        quality: 80,
      },
    })
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          // React core libraries
          'react': ['react', 'react-dom'],
          // Routing
          'routing': ['wouter'],
          // UI component libraries (split into smaller chunks)
          'radix-ui-core': [
            '@radix-ui/react-dialog',
            '@radix-ui/react-dropdown-menu',
            '@radix-ui/react-popover',
            '@radix-ui/react-tooltip'
          ],
          'radix-ui-forms': [
            '@radix-ui/react-checkbox',
            '@radix-ui/react-radio-group',
            '@radix-ui/react-select',
            '@radix-ui/react-slider',
            '@radix-ui/react-switch'
          ],
          'radix-ui-display': [
            '@radix-ui/react-accordion',
            '@radix-ui/react-avatar',
            '@radix-ui/react-collapsible',
            '@radix-ui/react-navigation-menu',
            '@radix-ui/react-progress',
            '@radix-ui/react-tabs',
            '@radix-ui/react-toast'
          ],
          'radix-ui-utilities': [
            '@radix-ui/react-alert-dialog',
            '@radix-ui/react-aspect-ratio',
            '@radix-ui/react-context-menu',
            '@radix-ui/react-hover-card',
            '@radix-ui/react-label',
            '@radix-ui/react-menubar',
            '@radix-ui/react-scroll-area',
            '@radix-ui/react-separator',
            '@radix-ui/react-slot',
            '@radix-ui/react-toggle',
            '@radix-ui/react-toggle-group'
          ],
          // Data fetching and state management
          'data-fetching': ['@supabase/supabase-js'],
          'state-management': ['@tanstack/react-query'],
          // Form handling
          'forms': ['react-hook-form', '@hookform/resolvers', 'zod'],
          // UI utilities (split into smaller chunks)
          'ui-core': [
            'lucide-react',
            'framer-motion',
            'tailwind-merge',
            'class-variance-authority',
            'clsx'
          ],
          'ui-components': [
            'embla-carousel-react',
            'recharts',
            'sonner',
            'cmdk',
            'input-otp',
            'react-day-picker',
            'react-resizable-panels',
            'vaul'
          ],
          // Date utilities
          'date-libs': ['date-fns', 'date-fns-tz'],
          // Utility libraries
          'utils': ['nanoid']
        },
        // Proper cache headers for static assets
        assetFileNames: (assetInfo) => {
          let extType = assetInfo.name.split('.').at(1)
          if (/png|jpe?g|svg|gif|tiff|bmp|webp|avif/i.test(extType)) {
            extType = 'img'
          }
          return `assets/${extType}/[name].[hash][extname]`
        },
        entryFileNames: 'assets/js/[name].[hash].js',
        chunkFileNames: 'assets/js/[name].[hash].js'
      }
    },
    // Enable CSS code splitting
    cssCodeSplit: true,
    // Minify JavaScript
    minify: 'esbuild',
    // Enable CSS minification
    cssMinify: true,
    // Reduce chunk size warnings
    chunkSizeWarningLimit: 1000
  },
  // Configure caching headers for static assets
  server: {
    headers: {
      'Cache-Control': 'max-age=31536000, immutable'
    }
  },
  // Optimize dependencies
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'wouter',
      '@supabase/supabase-js',
      '@tanstack/react-query',
      'react-hook-form',
      'zod',
      'lucide-react',
      'date-fns',
      'date-fns-tz'
    ]
  }
})