/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#050B14',
          panel: 'rgba(10, 26, 51, 0.45)',
          panelBorder: 'rgba(255, 255, 255, 0.08)',
          accentPrimary: '#00F2FE',
          accentSecondary: '#AB1DFE',
          tealGlow: 'rgba(0, 242, 254, 0.15)',
          purpleGlow: 'rgba(171, 29, 254, 0.15)',
        },
      },
      fontFamily: {
        latin: ['Lato', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'soft-depth': '0 8px 30px rgba(0, 0, 0, 0.3)',
        'accent-teal': '0 0 25px rgba(0, 242, 254, 0.25)',
        'accent-purple': '0 0 25px rgba(171, 29, 254, 0.25)',
      },
      animation: {
        'ambient-slow': 'spin 12s linear infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'pulse-glow': 'pulseGlow 2.4s ease-in-out infinite',
        'float-y': 'floatY 4s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
