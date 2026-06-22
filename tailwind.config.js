/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'bg-base': '#0A1422',
        'bg-surface': '#101D33',
        'bg-surface-2': '#16263F',
        'accent-copper': '#C8793C',
        'accent-copper-light': '#E0A368',
        'accent-blueline': '#5C8AC4',
        'text-heading': '#F3EFE6',
        'text-body': '#9FAEC4',
        'text-muted': '#5A6781',
        'border-hairline': 'rgba(92, 138, 196, 0.18)',
        'whatsapp-green': '#25D366',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Geist', 'Inter', "'Noto Sans Devanagari'", 'system-ui', 'sans-serif'],
        mono: ["'IBM Plex Mono'", 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        content: '1280px',
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 12px 40px -6px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(92, 138, 196, 0.12)',
        glow: '0 0 60px -10px rgba(200, 121, 60, 0.3)',
        tile: '0 6px 20px -4px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
