import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { api } from './lib/api'
import { useQueue } from './hooks/useQueue'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Hero from './components/Hero'
import PendingList from './components/PendingList'
import Categories from './components/Categories'
import CaseCard from './components/CaseCard'
import CaseDrawer from './components/CaseDrawer'

const USER = { name: 'ForgeGroup' } // replace with the signed-in user from your auth
const RANK = { b: 0, w: 1 }
const CACHE = 'namati_cache_v1'

export default function App() {
  const [cases, setCases] = useState([])
  const [actions, setActions] = useState([])
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(true)
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [openId, setOpenId] = useState(null)
  const [dark, setDark] = useState(false)
  const [toast, setToast] = useState('')
  const timer = useRef()

  const notify = useCallback((m) => {
    setToast(m); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(''), 2400)
  }, [])
  const queue = useQueue(notify)

  useEffect(() => { document.documentElement.classList.toggle('dark', dark) }, [dark])

  // Load data. If the server cannot be reached, fall back to the last saved copy.
  useEffect(() => {
    (async () => {
      try {
        const [c, a, s] = await Promise.all([api.cases(), api.actions(), api.summary()])
        setCases(c); setActions(a); setSummary(s)
        try { localStorage.setItem(CACHE, JSON.stringify([c, a, s])) } catch { /* storage full or blocked */ }
      } catch {
        try { const [c, a, s] = JSON.parse(localStorage.getItem(CACHE)); setCases(c); setActions(a); setSummary(s) }
        catch { setSummary('No saved data yet. Connect once to load your cases.') }
        notify('Could not reach the server. Showing saved data.')
      }
      setLoading(false)
    })()
  }, [notify])

  const visible = useMemo(() => cases
    .filter((c) => (cat === 'All' || c.cat === cat) && (c.id + c.client + c.issue + c.community).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (RANK[a.tone] ?? 2) - (RANK[b.tone] ?? 2)), [cases, cat, q])

  const late = actions.filter((a) => a.late)
  const open = cases.find((c) => c.id === openId) || null
  const status = !queue.online ? 'Offline' : queue.syncing ? 'Syncing…' : 'Online'
  const pending = queue.items.length

  const draft = async (id) => {
    if (id == null) { notify('AI drafting needs signal. Write it yourself and it will be queued.'); return null }
    try { return await api.draft(id) } catch (e) { notify('Could not draft. ' + e.message); return null }
  }
  const save = async (id, text) => {
    if (queue.online) {
      try { await api.saveFollowup(id, text); notify('Follow-up sent'); return } catch { /* fall through to the queue */ }
    }
    await queue.enqueue({ type: 'followup', caseId: id, text })
    notify(queue.online ? 'No signal. Saved to send later.' : 'Offline. Saved to send when signal returns.')
  }

  return (
    <div className="mx-auto grid max-w-[1500px] gap-5 rounded-[30px] bg-surface p-3.5 md:grid-cols-[260px_1fr] md:p-4">
      <Sidebar onNav={(l) => l !== 'Dashboard' && notify(l + ' connects once the backend is ready')} />
      <div className="min-w-0 md:pr-1.5">
        <Header user={USER} status={status} q={q} setQ={setQ} simOffline={queue.simOffline} onToggleOffline={queue.toggleOffline}
          dark={dark} onToggleDark={() => setDark((d) => !d)} onNotify={notify} />
        <main className="pt-6">
          <div className="mb-5 flex items-center"><h1 className="mr-auto text-3xl font-bold">Dashboard</h1></div>

          {(!queue.online || pending > 0) && (
            <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl border border-gold bg-amber-50 px-4 py-2.5 text-sm text-amber-900">
              {!queue.online
                ? <span><b>You are offline.</b> Your cases are saved on this device. Follow-ups you write are queued and sent automatically when signal returns.</span>
                : <span>{pending} waiting to sync.</span>}
              {queue.online && <button onClick={queue.flush} className="ml-auto rounded-lg border border-gold bg-surface px-3 py-1 text-ink">Sync now</button>}
            </div>
          )}

          {loading ? <div className="h-72 animate-pulse rounded-[22px] bg-line" /> : (<>
            <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
              <Hero lateCount={late.length} summary={summary} topId={late[0]?.caseId} online={queue.online} onOpen={setOpenId} onToast={notify} />
              <PendingList actions={actions} cases={cases} onOpen={setOpenId} onViewAll={() => setCat('All')} />
            </div>
            <h2 className="mb-3.5 mt-8 text-2xl font-bold">Case categories</h2>
            <Categories value={cat} onChange={setCat} />
            <h2 className="mb-3.5 mt-8 flex items-center text-2xl font-bold">Your caseload
              <button onClick={() => { setCat('All'); setQ('') }} className="ml-auto text-[15px] font-semibold text-gold">View all</button></h2>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4">
              {visible.map((c, i) => <CaseCard key={c.id} c={c} index={i} queued={queue.items.some((x) => x.caseId === c.id)} onOpen={setOpenId} />)}
              {visible.length === 0 && <div className="col-span-full rounded-2xl border border-dashed border-line p-8 text-center text-mute">No cases match. Clear the search or choose another category.</div>}
            </div>
          </>)}
        </main>
      </div>

      <CaseDrawer key={openId} c={open} online={queue.online} queued={queue.items.filter((x) => x.caseId === openId)}
        onClose={() => setOpenId(null)} onDraft={draft} onSave={save} onRemove={queue.remove} />
      <div role="status" className={`fixed bottom-5 left-1/2 z-30 -translate-x-1/2 rounded-xl bg-[#FBFAF8] px-4 py-2.5 text-gold-light transition-opacity ${toast ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>{toast}</div>
    </div>
  )
}
