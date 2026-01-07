// src\components\Header\SearchBox\index.tsx

'use client';

import * as React from 'react';
import clsx from 'clsx';
import { RiSearch2Line } from 'react-icons/ri';
import { useSyncExternalStore } from 'react';
import Button from '@/components/Button';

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

  if (!isClient) return null;

  return (
    <>
      <button
        onClick={() => clickEvent(true)}
        className={clsx(
          className,
          'relative items-center justify-center w-full md:w-auto gap-2 px-4 py-1 rounded-full cursor-pointer bg-banner text-muted-foreground hidden md:flex'
        )}
        aria-label="Open command palette"
      >
        <RiSearch2Line />
        <span className="w-full md:min-w-[10ch] text-start">搜索</span>
        <kbd className="rounded-md border border-border bg-background/40 px-2 py-0.5 text-xs">
          Ctrl K
        </kbd>
      </button>

      <Button
        isIconType
        onClick={() => clickEvent(true)}
        aria-label="Toggle theme"
        icon={<RiSearch2Line />}
        className="block md:hidden"
      />
    </>
  );
}
