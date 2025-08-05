import path from 'path';
import { fileURLToPath } from 'url'; // Add this import
import { defineConfig, loadEnv } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url)); // Add this line

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      define: {
        
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'), // This now works in ESM
        }
      }
    };
});
