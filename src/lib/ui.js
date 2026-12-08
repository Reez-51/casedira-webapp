export const TONE = {
  b: 'bg-red-100 text-red-700',
  w: 'bg-amber-100 text-amber-800',
  ok: 'bg-emerald-100 text-emerald-800',
  '': 'bg-white text-neutral-800',
}
export const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
export const CATEGORIES = ['All', 'Land', 'Water', 'Inheritance', 'Birth registration', 'Family', 'Labour']
