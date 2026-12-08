import { initials } from '../lib/ui'

export default function PendingList({ actions, cases, onOpen, onViewAll }) {
  return (
    <section className="px-1">
      <h2 className="mb-3 flex items-center text-2xl font-bold">My pending follow-ups
        <button onClick={onViewAll} className="ml-auto text-[15px] font-semibold text-gold">View all</button></h2>
      {actions.length === 0 && <div className="rounded-2xl border border-dashed border-line p-6 text-center text-mute">No pending follow-ups.</div>}
      {actions.map((a) => {
        const c = cases.find((x) => x.id === a.caseId) || { client: 'Case' }
        return (
          <button key={a.id} onClick={() => onOpen(a.caseId)}
            className="mb-2.5 flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-2.5 text-left shadow-sm hover:border-gold">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-neutral-900 to-amber-800 text-sm font-bold text-white">{initials(c.client)}</span>
            <span><b className="block font-semibold">{a.label}</b><small className="text-mute">{c.client} | {a.late ? 'Overdue' : `${a.progress}% done`}</small></span>
            <span className="ml-auto text-xl text-mute">›</span>
          </button>
        )
      })}
    </section>
  )
}
