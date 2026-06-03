/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#8B5CF6',
        'primary-dark': '#4F46E5',
        'accent-cyan': '#22D3EE',
        electric: '#38BDF8',
        ink: '#F8FAFC',
        'ink-soft': '#94A3B8',
        'paper-soft': '#121A33',
        'line-soft': 'rgba(148, 163, 184, 0.22)',
        'footer-ink': '#070B18',
        'brand-navy': '#0B1020',
        'brand-deep': '#111827',
        'brand-purple': '#8B5CF6',
        'brand-indigo': '#4F46E5',
        'brand-cyan': '#22D3EE',
        'brand-text': '#F8FAFC',
        'brand-slate': '#94A3B8',
        'brand-card': 'rgba(255, 255, 255, 0.08)',
        'brand-border': 'rgba(148, 163, 184, 0.22)',
      },
      fontFamily: {
        sans: ['Poppins', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 70px -38px rgba(2, 6, 23, 0.9)',
        glow: '0 26px 80px -36px rgba(139, 92, 246, 0.78)',
        cyan: '0 26px 80px -36px rgba(34, 211, 238, 0.55)',
      },
    },
  },
  plugins: [],
}
