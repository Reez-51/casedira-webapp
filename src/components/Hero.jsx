import { useState } from 'react'
import { api } from '../lib/api'

export default function Hero({ lateCount, summary, topId, online, onOpen, onToast }) {
  const [q, setQ] = useState('')
  const [answer, setAnswer] = useState('')
  const [busy, setBusy] = useState(false)

  const ask = async (e) => {
    e.preventDefault()
    if (!q.trim()) return
    if (!online) { setAnswer('The assistant needs signal. Try again when you are back online.'); return }
    setBusy(true); setAnswer('Thinking…')
    try { setAnswer(await api.ask(q)) } catch (err) { setAnswer(''); onToast('Could not get an answer. ' + err.message) }
    setBusy(false)
  }

  return (
    <section className="relative flex min-h-[300px] flex-col justify-end gap-2 overflow-hidden rounded-[22px] bg-[radial-gradient(circle_at_88%_12%,rgba(232,162,58,.6),transparent_42%),linear-gradient(135deg,#0c0c0c,#2b1d07)] p-8 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[repeating-radial-gradient(circle_at_88%_12%,transparent_0_46px,rgba(255,255,255,.06)_46px_48px)]" />
      <h2 className="relative text-3xl font-bold">{lateCount ? `${lateCount} case${lateCount > 1 ? 's' : ''} need${lateCount > 1 ? '' : 's'} you today` : 'You are all caught up'}</h2>
      <p className="relative max-w-xl text-[#e8e2d6]">{answer || summary}</p>
      <div className="relative mt-2 flex flex-wrap items-end gap-3">
        {topId && <button onClick={() => onOpen(topId)} className="rounded-xl bg-gold px-6 py-3 font-semibold text-gold-ink">Open urgent case</button>}
        <form onSubmit={ask} className="flex min-w-[240px] flex-1 gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask the assistant about your cases" aria-label="Ask the assistant"
            className="min-w-0 flex-1 rounded-xl border border-white/30 bg-black/35 px-4 py-2.5 text-white placeholder:text-[#cfc7b8]" />
          <button disabled={busy} className="rounded-xl bg-gold px-6 py-3 font-semibold text-gold-ink disabled:opacity-60">Ask</button>
        </form>
      </div>
      <p className="relative text-xs text-[#cfc7b8]">AI suggestions can be wrong. Check them before you act.</p>
    </section>
  )
}
