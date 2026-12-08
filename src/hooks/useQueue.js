import { useCallback, useEffect, useRef, useState } from 'react'
import { db, uid } from '../lib/queue'
import { api } from '../lib/api'

/* Offline queue: writes that cannot be sent are stored in IndexedDB and sent in order when signal returns.
   A promise chain acts as the mutex so two syncs never overlap. Failures retry with increasing delays. */
export function useQueue(notify) {
  const [items, setItems] = useState([])
  const [syncing, setSyncing] = useState(false)
  const [sim, setSim] = useState(false)
  const [nav, setNav] = useState(navigator.onLine)
  const online = nav && !sim
  const onlineRef = useRef(online)
  const lock = useRef(Promise.resolve())
  const flushRef = useRef(() => {})
  onlineRef.current = online

  const reload = useCallback(async () => {
    try { setItems(await db.all()) } catch { setItems([]) }
  }, [])

  const run = useCallback(async () => {
    if (!onlineRef.current) return
    const list = await db.all().catch(() => [])
    if (!list.length) return
    setSyncing(true)
    let ok = true
    for (const it of list) {
      try { await api.sync(it); await db.del(it.id) }
      catch {
        it.attempts = (it.attempts || 0) + 1
        await db.put(it)
        ok = false
        setTimeout(() => flushRef.current(), Math.min(30000, 2000 * 2 ** Math.min(it.attempts, 4)))
        break
      }
    }
    setSyncing(false)
    await reload()
    if (ok) notify('Synced. Everything is up to date.')
  }, [reload, notify])

  const flush = useCallback(() => {
    lock.current = lock.current.then(run, run)
    return lock.current
  }, [run])
  flushRef.current = flush

  const enqueue = useCallback(async (op) => {
    await db.put({ id: uid(), createdAt: new Date().toISOString(), attempts: 0, ...op })
    await reload()
  }, [reload])
  const remove = useCallback(async (id) => { await db.del(id); await reload() }, [reload])

  useEffect(() => { reload().then(() => flush()) }, [reload, flush])
  useEffect(() => {
    const on = () => setNav(true), off = () => setNav(false)
    addEventListener('online', on); addEventListener('offline', off)
    return () => { removeEventListener('online', on); removeEventListener('offline', off) }
  }, [])
  useEffect(() => { if (online) flush() }, [online, flush])

  return { items, online, syncing, simOffline: sim, toggleOffline: () => setSim((s) => !s), enqueue, remove, flush }
}
