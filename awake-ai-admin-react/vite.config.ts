import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import jotaiDebugLabel from 'jotai/babel/plugin-debug-label'
import jotaiReactRefresh from 'jotai/babel/plugin-react-refresh'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react({ babel: { plugins: [jotaiDebugLabel, jotaiReactRefresh] } }),
  ],
  server: {
    proxy: {
      '/dev-api': {
        // target: 'https://3665-240e-36f-994-1bc0-c470-8f61-32fe-5a03.ngrok-free.app',
        // target: `http://www.seysoai.com:5001`,
        target: `http://awakeai.tpddns.cn:45001`,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/dev-api/, ''),
      },
    },
  },
})
