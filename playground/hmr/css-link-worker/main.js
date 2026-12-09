const worker = new Worker(new URL('./worker.js', import.meta.url), {
  type: 'module',
})
worker.addEventListener('message', (e) => {
  document.querySelector('.worker-css-update').textContent = e.data
})
