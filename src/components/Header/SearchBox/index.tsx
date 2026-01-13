// src\components\Header\SearchBox\index.tsx

'use client';

import * as React from 'react';
import clsx from 'clsx';
import { RiSearch2Line } from 'react-icons/ri';
import { useSyncExternalStore } from 'react';
import Button from '@/components/Button';
import { useMediaQuery } from '@/hooks/useMediaQuery';

function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

type Props = {
  className: string;
  clickEvent: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function SearchBox({ className, clickEvent }: Props) {
  const isClient = useIsClient();
  const isDesktop = useMediaQuery('(min-width: 768px)');

  if (!isClient) return null;

  return (
    <>
      {
        isDesktop ? (
          <button
            onClick={() => clickEvent(true)}
            className={clsx(
              className,
              'relative items-center justify-center w-full md:w-auto gap-2 px-4 py-1 rounded-full cursor-pointer bg-banner text-muted-foreground flex'
            )}
            aria-label="Open command palette"
          >
            <RiSearch2Line className="shrink-0" />
            <span className="w-full md:min-w-[10ch] text-start">搜索</span>
            <kbd className="rounded-md border border-border bg-background/40 px-2 py-0.5 text-xs">
              Ctrl K
            </kbd>
          </button>
        ) : (
          <Button
            isIconType
            onClick={() => clickEvent(true)}
            aria-label="Open command palette"
            icon={<RiSearch2Line />}
          />
        )
      }
    </>
  );
}
