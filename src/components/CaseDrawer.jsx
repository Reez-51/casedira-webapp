import { useState } from 'react'
import { TONE } from '../lib/ui'

export default function CaseDrawer({ c, online, queued, onClose, onDraft, onSave, onRemove }) {
  const [text, setText] = useState(null) // null means no draft yet
  const [busy, setBusy] = useState(false)

  const draft = async () => {
    if (!online) { setText((t) => t ?? ''); return onDraft(null) } // lets the user write by hand when offline
    setBusy(true)
    const t = await onDraft(c.id)
    setBusy(false)
    if (t != null) setText(t)
  }
  const save = async () => { await onSave(c.id, text); setText(null) }

  return (
    <aside aria-hidden={!c} aria-label="Case details"
      className={`fixed inset-y-0 right-0 z-20 w-[min(480px,100%)] overflow-auto border-l border-line bg-surface p-6 transition-transform duration-200 ${c ? 'translate-x-0 shadow-2xl' : 'translate-x-full'}`}>
      {c && (<>
        <button onClick={onClose} className="rounded-lg border border-line px-3 py-1.5">Close</button>
        <h2 className="mt-3 text-2xl font-bold">{c.client}</h2>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-mute">
          <span className={`rounded-full px-3 py-0.5 text-xs font-semibold ${TONE[c.tone]}`}>{c.status}</span>{c.id} · {c.issue} · {c.community}
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-line"><i className="block h-full rounded-full bg-gold" style={{ width: c.progress + '%' }} /></div>
        <small className="text-mute">{c.progress}% complete. Stage: {c.stage}</small>

        <h3 className="mb-2 mt-5 text-lg font-bold">History</h3>
        <ul className="border-l-2 border-line">
          {c.timeline.map((e, i) => (
            <li key={i} className="relative pb-3 pl-4 before:absolute before:-left-[6px] before:top-1.5 before:h-2.5 before:w-2.5 before:rounded-full before:bg-gold">
              {e.t}<small className="block text-mute">{e.d}</small>
            </li>
          ))}
        </ul>

        {queued.length > 0 && (<>
          <h3 className="mb-1 mt-4 text-lg font-bold">Waiting to sync</h3>
          {queued.map((q) => (
            <div key={q.id} className="flex items-center gap-2 border-b border-line py-2 text-sm">
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">Queued</span>
              <span className="truncate">{q.text.slice(0, 44)}…</span>
              <button onClick={() => onRemove(q.id)} className="ml-auto rounded-lg border border-line px-2.5 py-0.5">Remove</button>
            </div>
          ))}
        </>)}

        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={draft} disabled={busy} className="rounded-lg bg-black px-4 py-2 font-medium text-gold-light disabled:opacity-60">
            {busy ? 'Drafting…' : text !== null ? 'Redraft follow-up' : 'Draft follow-up with AI'}</button>
        </div>
        {text !== null && (<>
          <textarea value={text} onChange={(e) => setText(e.target.value)} aria-label="Follow-up text"
            className="mt-3 min-h-[140px] w-full resize-y rounded-xl border border-line bg-soft p-3" />
          <div className="mt-2 flex gap-2">
            <button onClick={save} className="rounded-lg bg-gold px-4 py-2 font-semibold text-gold-ink">Save and send</button>
            <button onClick={() => setText(null)} className="rounded-lg border border-line px-4 py-2">Discard</button>
          </div>
        </>)}
      </>)}
    </aside>
  )
}
