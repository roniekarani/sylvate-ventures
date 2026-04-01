import { defineConfig } from 'vite'

export default defineConfig({
  base: './' // Ensures all asset paths are relative, which is required for GitHub Pages or subfolder deployments
})
