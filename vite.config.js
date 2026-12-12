import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { musicAssets } from './vite.musicAssets.js'
import { vietnameseTtsProxy } from './vite.vietnameseTtsProxy.js'

// Mỗi hồ sơ vụ án có một thư mục output riêng trong `dist/`, tránh nhầm lẫn khi thêm hồ sơ khác.
const CASE_ID = 'ho_so_vu_an_02'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), vietnameseTtsProxy(), musicAssets()],
  build: {
    outDir: `dist/${CASE_ID}`,
    emptyOutDir: true,
  },
})
