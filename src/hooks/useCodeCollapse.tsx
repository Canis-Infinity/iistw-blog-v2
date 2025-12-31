// src\hooks\useCodeCollapse.tsx

'use client';

import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { IoIosArrowDropdown } from 'react-icons/io';

export function useCodeCollapse(rootSelector = '.prose') {
  useEffect(() => {
    const root = document.querySelector(rootSelector);
    if (!root) return;

    root.querySelectorAll<HTMLElement>('.collapse-icon').forEach((holder) => {
      if (holder.dataset.mounted === '1') return;
      holder.dataset.mounted = '1';
      createRoot(holder).render(
        <IoIosArrowDropdown aria-hidden focusable="false" />
      );
    });

    const onClick = (e: Event) => {
      const target = e.target as HTMLElement | null;

      const copyBtn = target?.closest(
        'button.copy-btn'
      ) as HTMLButtonElement | null;
      if (copyBtn) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, [rootSelector]);
}
