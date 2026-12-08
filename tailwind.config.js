/** Brand colours live here. Replace the gold values with the official Namati colours. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#e8a23a', light: '#f6c065', ink: '#2e1d03' },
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
