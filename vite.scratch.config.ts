// Temporary (Claude session): run on free ports beside the Downloads copy.
import { mergeConfig } from 'vite';
import base from './vite.config';
export default mergeConfig(base, {
  server: { port: 5175, proxy: { '/quill': { target: 'http://localhost:3457', changeOrigin: true } } },
});
