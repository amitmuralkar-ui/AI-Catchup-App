/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // V2 Design Tokens — map to CSS custom properties
        bg:             'var(--bg)',
        surface:        'var(--surface)',
        border:         'var(--border)',
        'border-strong':'var(--border-strong)',
        text: {
          1: 'var(--text-1)',
          2: 'var(--text-2)',
          3: 'var(--text-3)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          light:   'var(--accent-light)',
          dark:    'var(--accent-dark)',
        },
        success:     'var(--success)',
        warning:     'var(--warning)',
        destructive: 'var(--destructive)',
      },
    },
  },
  plugins: [],
}
