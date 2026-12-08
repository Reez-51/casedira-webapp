import { useEffect, useRef, useState } from 'react'

export default function Header({ user, status, q, setQ, simOffline, onToggleOffline, dark, onToggleDark, onNotify }) {
  const [menu, setMenu] = useState(false)
  const search = useRef(null)

  useEffect(() => {
    const onKey = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search.current?.focus() } }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const h = new Date().getHours()
  const hello = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
  const first = user.name.split(' ')[0]
  const dot = { Online: 'bg-emerald-500', Offline: 'bg-red-500', 'Syncing…': 'bg-amber-500' }[status]

  return (
    <header className="flex flex-wrap items-center gap-4 rounded-[20px] border border-line bg-surface px-5 py-3 shadow-sm">
      <div>
        <div className="text-lg text-mute">{hello}, <b className="font-bold text-ink">{first}</b></div>
        <div className="text-sm text-mute">All areas</div>
      </div>
      <label className="ml-auto flex min-w-[200px] max-w-md flex-1 items-center gap-2 rounded-full bg-soft px-4">
        <span aria-hidden="true">⌕</span>
        <input ref={search} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search cases, people, documents" aria-label="Search"
          className="min-w-0 flex-1 bg-transparent py-3 outline-none" />
        <kbd className="hidden rounded border border-line px-1.5 text-xs text-mute md:block">Ctrl K</kbd>
      </label>
      <button onClick={() => onNotify('2 follow-ups are overdue')} aria-label="Notifications"
        className="relative h-11 w-11 rounded-full bg-amber-100 text-gold">♪
        <b className="absolute right-1 top-1 rounded-full bg-red-600 px-1.5 text-[11px] text-white">2</b>
      </button>
      <div className="relative">
        <button onClick={() => setMenu((m) => !m)} aria-haspopup="true" className="flex items-center gap-3 text-left">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-gold to-amber-900 font-bold text-white">
            {user.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
          </span>
          <span><b className="block">{user.name}</b>
            <small className="flex items-center gap-1.5 text-mute"><i className={`h-2 w-2 rounded-full ${dot}`} />{status}</small></span>
        </button>
        {menu && (
          <div className="absolute right-0 top-14 z-10 w-52 rounded-2xl border border-line bg-surface p-1.5 shadow-xl">
            <button onClick={() => { onToggleOffline(); setMenu(false) }} className="block w-full rounded-lg px-3 py-2 text-left hover:bg-soft">{simOffline ? 'Go back online' : 'Simulate offline'}</button>
            <button onClick={() => { onToggleDark(); setMenu(false) }} className="block w-full rounded-lg px-3 py-2 text-left hover:bg-soft">{dark ? 'Light theme' : 'Dark theme'}</button>
          </div>
        )}
      </div>
    </header>
  )
}
