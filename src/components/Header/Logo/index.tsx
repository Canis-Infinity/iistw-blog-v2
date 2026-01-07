// src\components\Header\Logo\index.tsx

'use client';

import type { FC } from 'react';
import { useSyncExternalStore } from 'react';
import Link from 'next/link';

function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

const Logo: FC = () => {
  const isClient = useIsClient();

  if (!isClient) return null;

  return (
    <Link
      href="/"
      className="hidden font-mono text-2xl font-bold leading-none select-none lg:block"
    >
      Canis.dev
    </Link>
  );
};

export default Logo;
