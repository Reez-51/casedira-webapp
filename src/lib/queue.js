// Tiny IndexedDB wrapper for the offline queue.
const open = () => new Promise((res, rej) => {
  const r = indexedDB.open('namati', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('queue', { keyPath: 'id' })
  r.onsuccess = () => res(r.result)
  r.onerror = () => rej(r.error)
})
async function tx(mode, fn) {
  const d = await open()
  return new Promise((res, rej) => {
    const t = d.transaction('queue', mode)
    const q = fn(t.objectStore('queue'))
    t.oncomplete = () => res(q && q.result)
    t.onerror = () => rej(t.error)
  })
}
export const db = {
  put: (i) => tx('readwrite', (s) => s.put(i)),
  all: () => tx('readonly', (s) => s.getAll()),
  del: (id) => tx('readwrite', (s) => s.delete(id)),
}
export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(16).slice(2))
