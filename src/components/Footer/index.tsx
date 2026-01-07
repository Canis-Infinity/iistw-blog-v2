// src\components\Footer\index.tsx

'use client';

import type { FC } from 'react';
import { useSyncExternalStore } from 'react';
import {
  RiGithubFill,
  RiTwitterXFill,
  RiLinkedinBoxFill,
} from 'react-icons/ri';
import BuyMeACoffee from '@/components/BuyMeACoffee';

function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

const Footer: FC = () => {
  const isClient = useIsClient();

  if (!isClient) return null;

  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="container px-4 py-12 mx-auto text-center">
        <BuyMeACoffee />
        <p className="text-muted-foreground">
          © 2026{' '}
          <a href="https://iistw.com/" className="transition duration-150 text-links hover:text-links-hover hover:underline" target="_blank">
            Infinity 資訊
          </a>
        </p>
        <div className="flex justify-center gap-4 mt-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors text-muted-foreground hover:text-foreground"
            aria-label="GitHub"
          >
            <RiGithubFill size={24} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors text-muted-foreground hover:text-foreground"
            aria-label="Twitter / X"
          >
            <RiTwitterXFill size={24} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors text-muted-foreground hover:text-foreground"
            aria-label="LinkedIn"
          >
            <RiLinkedinBoxFill size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
