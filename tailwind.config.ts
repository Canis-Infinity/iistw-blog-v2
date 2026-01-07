// tailwind.config.ts

import type { Config } from 'tailwindcss';
import typography from '@tailwindcss/typography';

const config: Config = {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',

        'kbd-bg': 'hsl(var(--kbd-bg))',
        'kbd-border': 'hsl(var(--kbd-border))',
        'kbd-text': 'hsl(var(--kbd-text))',

        card: 'hsl(var(--card))',
        'card-foreground': 'hsl(var(--card-foreground))',

        banner: 'hsl(var(--banner))',
        'banner-foreground': 'hsl(var(--banner-foreground))',

        muted: 'hsl(var(--muted))',
        'muted-foreground': 'hsl(var(--muted-foreground))',

        border: 'hsl(var(--border))',
        ring: 'hsl(var(--ring))',

        primary: 'hsl(var(--primary))',
        'primary-foreground': 'hsl(var(--primary-foreground))',
        brand: {
          50: '#edf8fc',
          100: '#c7e3f0',
          200: '#98c9e3',
          300: '#6daed6',
          400: '#4793c9',
          500: '#2478bd',
          600: '#155896',
          700: '#0a3b70',
          800: '#03234a',
          900: '#010f24',
        },
        btn: {
          DEFAULT: 'hsl(var(--btn-bg))',
          foreground: 'hsl(var(--btn-fg))',
          hover: 'hsl(var(--btn-bg-hover))',
        },
        stt: {
          DEFAULT: 'hsl(var(--stt-bg))',
          foreground: 'hsl(var(--stt-fg))',
          hover: 'hsl(var(--stt-bg-hover))',
        },
        links: {
          DEFAULT: 'hsl(var(--link))',
          hover: 'hsl(var(--link-hover))',
        },
        badge: {
          DEFAULT: 'hsl(var(--badge))',
          foreground: 'hsl(var(--badge-foreground))',
        },
      },
      fontFamily: {
        sans: [
          'var(--font-inter)',
          'var(--font-noto-sans-tc)',
          'system-ui',
          'sans-serif',
        ],
        mono: [
          'var(--font-fira-code)',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
        cookie: ['var(--font-cookie)', 'system-ui', 'sans-serif'],
      },

      typography: {
        DEFAULT: {
          css: {
            maxWidth: '75ch',
            '--tw-prose-body': 'hsl(var(--foreground))',
            '--tw-prose-headings': 'hsl(var(--foreground))',
            '--tw-prose-lead': 'hsl(var(--foreground))',
            '--tw-prose-links': 'hsl(var(--link))',
            '--tw-prose-bold': 'hsl(var(--foreground))',
            '--tw-prose-counters': 'hsl(var(--muted-foreground))',
            '--tw-prose-bullets': 'hsl(var(--muted-foreground))',
            '--tw-prose-hr': 'hsl(var(--border))',
            '--tw-prose-quotes': 'hsl(var(--foreground))',
            '--tw-prose-quote-borders': 'hsl(var(--border))',
            '--tw-prose-captions': 'hsl(var(--muted-foreground))',
            '--tw-prose-code': 'hsl(var(--code))',
            '--tw-prose-pre-code': 'hsl(var(--foreground))',
            '--tw-prose-pre-bg': 'transparent',
            '--tw-prose-th-borders': 'hsl(var(--border))',
            '--tw-prose-td-borders': 'hsl(var(--border))',
            a: {
              textDecoration: 'none',
              color: 'var(--tw-prose-links)',
              '&:hover': { textDecoration: 'underline' },
            },
            h1: { fontWeight: '800' },
            h2: { fontWeight: '800' },
            h3: { fontWeight: '700' },
            h4: { fontWeight: '700' },
            'code::before': { content: '""' },
            'code::after': { content: '""' },
            'blockquote p:first-of-type::before': { content: 'none' },
            'blockquote p:last-of-type::after': { content: 'none' },
          },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
