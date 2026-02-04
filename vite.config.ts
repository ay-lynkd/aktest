import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Manual chunking strategy for better caching
        manualChunks: {
          // React core - rarely changes
          'react-core': ['react', 'react-dom', 'react-router-dom'],
          
          // UI libraries - change occasionally
          'ui-vendor': ['lucide-react', '@tanstack/react-query'],
          
          // Form handling - only needed on auth pages
          'forms': ['react-hook-form', 'zod', '@hookform/resolvers'],
          
          // Charts - only needed on dashboard pages
          'charts': ['recharts'],
        },
        // Ensure consistent chunk naming for better caching
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name?.split('.') || []
          const ext = info[info.length - 1]
          if (/\.(png|jpe?g|gif|svg|webp|ico)$/i.test(assetInfo.name || '')) {
            return 'assets/images/[name]-[hash][extname]'
          }
          if (/\.css$/i.test(ext)) {
            return 'assets/styles/[name]-[hash][extname]'
          }
          return 'assets/[name]-[hash][extname]'
        },
      },
    },
    // Split CSS into smaller chunks
    cssCodeSplit: true,
    // Minimize bundle size
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    // Warning limit (current is ~1MB)
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    // Pre-bundle these dependencies for faster dev startup
    include: [
      'react', 
      'react-dom', 
      'react-router-dom',
      'lucide-react',
      '@tanstack/react-query',
    ],
    // Exclude heavy libraries that are dynamically imported
    exclude: ['recharts'],
  },
})
