const VERSION = '0.27.7'
const BASE_URL = `https://cdn.jsdelivr.net/pyodide/v${VERSION}/full/`
let runtimePromise

export function getPyodide() {
  if (runtimePromise) return runtimePromise
  runtimePromise = new Promise((resolve, reject) => {
    const initialize = () => window.loadPyodide({ indexURL: BASE_URL }).then(resolve).catch(reject)
    if (window.loadPyodide) { initialize(); return }
    const script = document.createElement('script')
    script.src = `${BASE_URL}pyodide.js`
    script.onload = initialize
    script.onerror = () => reject(new Error('Could not download the Python runtime. Check your connection and try again.'))
    document.head.appendChild(script)
  })
  return runtimePromise
}
