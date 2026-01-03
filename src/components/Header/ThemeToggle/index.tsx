// src\components\Header\ThemeToggle\index.tsx

'use client';

import type { FC } from 'react';
import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { RiTerminalFill, RiSunLine, RiMoonLine } from 'react-icons/ri';
import Button from '@/components/Button';

function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

const ThemeToggle: FC = () => {
  const isClient = useIsClient();
  const { resolvedTheme, setTheme } = useTheme();

  const isReady =
    isClient && (resolvedTheme === 'light' || resolvedTheme === 'dark');
  const isDark = resolvedTheme === 'dark';

  const handleThemeToggle = (): void => {
    if (!isReady) return;
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <Button
      isIconType
      onClick={handleThemeToggle}
      aria-label="Toggle theme"
      icon={
        !isReady ? <RiTerminalFill /> : isDark ? <RiSunLine /> : <RiMoonLine />
      }
    />
  );
};

export default ThemeToggle;
