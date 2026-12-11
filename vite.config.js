import { defineConfig } from 'vite'

export default defineConfig({
  // Relative assets let the built game work behind the worker's public proxy.
  base: './',
  preview: {
    // The public preview reaches this server through a generated worker hostname.
    allowedHosts: true,
  },
})
