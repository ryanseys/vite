// using `import.meta.hot` loads the HMR client in this worker
if (import.meta.hot) {
  import.meta.hot.on('vite:ws:connect', () => {
    self.postMessage('connected')
  })
  import.meta.hot.on('vite:afterUpdate', (payload) => {
    self.postMessage(payload.updates.map((update) => update.type).join(','))
  })
}
