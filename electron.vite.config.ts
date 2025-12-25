// electron.vite.config.ts
import { defineConfig } from 'electron-vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';
import { DEV_SERVER_PORT, DEV_SERVER_ADDRESS } from './build/constants'; 

export default defineConfig(({ command }) => {
  return {
    main: {
      build: {
        outDir: 'out/main',
        rollupOptions: {
          input: {
            index: resolve(__dirname, 'electron-main/main.ts')
          }
        }
      }
    },
    preload: {
      build: {
        outDir: 'out/preload'
        // 如果没有 preload 文件，可以整个删除 preload 配置块
      }
    },
    renderer: {
      root: resolve(__dirname), // 👈 关键：指定渲染器根目录为项目根
      define: {
      // 👇 关键：注入全局常量
        __PLATFORM__: JSON.stringify('electron')
      },
      server: {
        port: DEV_SERVER_PORT,
        host: '127.0.0.1',
        proxy: {
          '/api': {
            target: DEV_SERVER_ADDRESS, // 后端地址
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api/, '')
          }
        }
      },
      build: {
        outDir: 'out/renderer',
        rollupOptions: {
          input: {
            index: resolve(__dirname, 'index.html')
          }
        }
      },
      plugins: [vue()]
    }
  };
});