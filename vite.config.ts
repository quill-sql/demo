import { realpathSync } from 'node:fs';
import { defineConfig, searchForWorkspaceRoot } from 'vite';
import react from '@vitejs/plugin-react';

// Resolve the real location of @quillsql/react so a locally linked
// checkout (npm link / symlink) can be served and uses this app's React.
const quillReactDir = realpathSync('node_modules/@quillsql/react');

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  server: {
    port: 5174,
    strictPort: true,
    fs: {
      allow: [searchForWorkspaceRoot(process.cwd()), quillReactDir],
    },
    proxy: {
      '/quill': { target: 'http://localhost:3456', changeOrigin: true },
    },
  },
});
