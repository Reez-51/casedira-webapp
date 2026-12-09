const ITEMS = [
  ['Dashboard', '⬢'], ['Cases', '▤'], ['Follow-ups', '↻', 2], ['Community members', '☺'],
  ['Intake links', '⛓'], ['Settings', '⚙'], ['FAQ', '?'], ['Contact us / Help', '✆'],
]

export default function Sidebar({ active = 'Dashboard', onNav }) {
  return (
    <aside className="flex gap-1.5 overflow-auto rounded-[22px] bg-[##F6F6F6] p-3 text-white md:sticky md:top-5 md:h-[calc(100vh-72px)] md:flex-col md:p-4">
      <div className="hidden px-2 pb-7 pt-3 text-center text-gold md:block">
        <svg className="mx-auto" width="64" height="36" viewBox="0 0 64 36" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <path d="M4 30C10 10 26 3 40 6c10 2 17 9 20 20" /><path d="M14 30c5-9 14-14 24-13 8 1 12 6 14 13" />
        </svg>
        <b className="text-2xl font-bold tracking-[.08em]">CaseDira</b>
        <small className="block text-[10px] tracking-[.4em]">CASEWORK</small>
      </div>
      {ITEMS.map(([label, icon, badge]) => (
        <button key={label} onClick={() => onNav(label)} aria-current={label === active ? 'page' : undefined}
          className={`flex shrink-0 items-center gap-3.5 rounded-xl px-4 py-3 text-left ${label === active ? 'bg-[#3a2a0c] text-gold-light' : 'text-neutral-200 hover:bg-neutral-900'}`}>
          <span className="w-5 text-center text-gold">{icon}</span>{label}
          {badge && <span className="ml-auto rounded-full bg-gold px-2 text-xs font-semibold text-gold-ink">{badge}</span>}
        </button>
      ))}
      <div className="hidden flex-1 md:block" />
      <button onClick={() => onNav('Log out')} className="flex shrink-0 items-center gap-3.5 rounded-xl px-4 py-3 text-left text-neutral-200 hover:bg-neutral-900">
        <span className="w-5 text-center text-gold">⏻</span>Log out
      </button>
    </aside>
  )
}
