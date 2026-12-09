/** Brand colours live here. Replace the gold values with the official Namati colours. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#14532D', light: '#166534', ink: '#DCFCE7' },
        // These follow the light/dark variables in src/index.css
        surface: 'var(--surface)',
        page: 'var(--page)',
        ink: 'var(--ink)',
        mute: 'var(--mute)',
        line: 'var(--line)',
        soft: 'var(--soft)',
      },
      fontFamily: { sans: ['Satoshi', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
