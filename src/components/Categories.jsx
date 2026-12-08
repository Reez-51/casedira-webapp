import { CATEGORIES } from '../lib/ui'

export default function Categories({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-3">
      {CATEGORIES.map((k) => (
        <button key={k} onClick={() => onChange(k)} aria-pressed={value === k}
          className={`rounded-full border px-6 py-2.5 ${value === k ? 'border-gold bg-gold font-semibold text-gold-ink' : 'border-neutral-400 bg-surface hover:border-gold'}`}>{k}</button>
      ))}
    </div>
  )
}
