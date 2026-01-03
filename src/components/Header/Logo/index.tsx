// src\components\Header\Logo\index.tsx

'use client';

import type { FC } from 'react';
import { useSyncExternalStore } from 'react';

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
    <span className="hidden font-mono text-2xl font-bold leading-none select-none lg:block">
      Canis.dev
    </span>
  );
};

export default Logo;
