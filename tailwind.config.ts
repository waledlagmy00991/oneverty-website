import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/content/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          500: '#0EA5E9',
          600: '#0052FF',
          700: '#0041CC',
          900: '#0C4A6E',
          cyan: '#00D2FF',
        },
        navy: {
          900: '#0F172A',
        },
        canvas: '#FAFCFF',
        surface: '#FFFFFF',
        subtle: '#F1F5F9',
        ink: {
          primary: '#0F172A',
          body: '#334155',
          muted: '#64748B',
        },
        line: {
          DEFAULT: '#E2E8F0',
          dark: 'rgba(255, 255, 255, 0.15)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'var(--font-arabic)', 'system-ui', 'sans-serif'],
        display: ['var(--font-jakarta)', 'var(--font-arabic)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'SF Arabic', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        hairline: '0 1px 2px 0 rgba(15, 23, 42, 0.05)',
        surface: '0 10px 32px -12px rgba(15, 23, 42, 0.1)',
        elevated: '0 24px 64px -20px rgba(15, 23, 42, 0.18)',
      },
    },
  },
  plugins: [],
};

export default config;
