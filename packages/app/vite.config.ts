import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// 两个产物（见 docs/decisions/0010）：
//   vite build              → dist/          用于静态托管
//   vite build --mode offline → dist-offline/ 单文件，双击可玩
export default defineConfig(({ mode }) => {
  const offline = mode === 'offline'

  return {
    base: './',
    plugins: [react(), tailwindcss(), ...(offline ? [viteSingleFile()] : [])],
    build: {
      outDir: offline ? 'dist-offline' : 'dist',
      emptyOutDir: true,
    },
  }
})
