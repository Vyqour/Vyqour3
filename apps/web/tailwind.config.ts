import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#140A1F',
        foreground: '#F7F2EE',
        card: { DEFAULT: 'rgba(36,16,55,0.78)', solid: '#1D0D2B' },
        border: 'rgba(185,154,232,0.14)',
        muted: { DEFAULT: '#241333', foreground: '#C5B6D2' },
        primary: { DEFAULT: '#6425A8', foreground: '#FFFFFF', glow: '#B99AE8' },
        secondary: { DEFAULT: '#D96B27', foreground: '#24102F' },
        accent: { DEFAULT: '#B99AE8', foreground: '#24102F' },
        destructive: { DEFAULT: '#C62845', foreground: '#FFFFFF' },
        success: '#2E9D68',
        cta: '#D96B27',
        'soft-orange': '#F4A261',
        sale: '#C62845',
        ring: '#F4A261',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-geist-sans)', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: { lg: '0.75rem', md: '0.5rem', sm: '0.375rem', xl: '1rem', '2xl': '1.25rem' },
      boxShadow: {
        glass: '0 12px 34px rgba(5,2,12,0.32)',
        glow: '0 0 32px rgba(100,37,168,0.28)',
        'glow-sm': '0 0 18px rgba(100,37,168,0.18)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(100,37,168,0.34), transparent)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%, rgba(185,154,232,0.08) 100%)',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
      },
      animation: { 'fade-in': 'fade-in 0.5s ease-out forwards', shimmer: 'shimmer 1.5s infinite', float: 'float 6s ease-in-out infinite' },
    },
  },
  plugins: [],
};

export default config;
