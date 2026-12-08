import { TONE, initials } from '../lib/ui'

const GRAD = ['from-neutral-950 to-amber-900/70', 'from-neutral-900 to-amber-800', 'from-black to-slate-700']

export default function CaseCard({ c, index, queued, onOpen }) {
  return (
    <article className="rounded-[18px] border border-line bg-surface p-2 shadow-md">
      <div className={`relative grid h-32 place-items-center rounded-2xl bg-gradient-to-br ${GRAD[index % 3]} text-5xl font-bold text-white/55`}>
        {initials(c.client)}
        <span className={`absolute left-2 top-2 rounded-full px-3 py-0.5 text-xs font-semibold ${TONE[c.tone]}`}>{c.status}</span>
      </div>
      <div className="px-1.5 pb-1 pt-3">
        <h3 className="text-lg font-bold">{c.client}</h3>
        <p className="mb-2 text-sm text-mute">{c.issue} | {c.community}</p>
        <div className="h-1.5 overflow-hidden rounded-full bg-line"><i className={`block h-full rounded-full ${c.tone === 'b' ? 'bg-red-600' : 'bg-gold'}`} style={{ width: c.progress + '%' }} /></div>
        <small className="text-mute">{c.progress}% complete</small>
        {queued && <span className="ml-2 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">Waiting to sync</span>}
        <button onClick={() => onOpen(c.id)} className="mt-2.5 w-full rounded-lg bg-soft py-2 font-medium hover:bg-gold hover:text-gold-ink">View case ›</button>
      </div>
    </article>
  )
}
