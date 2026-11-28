export default {
  preview: {
    host: '127.0.0.1',
    port: 8001,
    strictPort: true,
    proxy: {
      '/api': { target: 'https://live.lean-lang.org', changeOrigin: true },
      '/websocket': { target: 'https://live.lean-lang.org', changeOrigin: true, ws: true },
      '/yjs-signaling': { target: 'https://live.lean-lang.org', changeOrigin: true, ws: true },
    },
  },
}
