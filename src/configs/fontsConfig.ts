// src\configs\fontsConfig.ts

import { Inter, Noto_Sans_TC, Fira_Code, Cookie } from 'next/font/google';

export const notoSansTC = Noto_Sans_TC({
  subsets: ['latin'],
  weight: ['100', '400', '700'],
  variable: '--font-noto-sans-tc',
});

export const inter = Inter({
  subsets: ['latin'],
  weight: ['100', '400', '700'],
  variable: '--font-inter',
});

export const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['300', '500', '700'],
  variable: '--font-fira-code',
});

export const cookie = Cookie({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-cookie',
  display: 'swap',
});

export const fontVars = `${inter.variable} ${notoSansTC.variable} ${firaCode.variable} ${cookie.variable}`;
