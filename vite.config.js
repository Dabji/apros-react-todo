import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// `base` apunta al subdirectorio del repo en GitHub Pages, de modo que las
// rutas de los assets compilados resuelvan bajo
// https://<usuario>.github.io/apros-react-todo/
export default defineConfig({
  base: '/apros-react-todo/',
  plugins: [react()],
})
