// src\hooks\useCodeCollapse.tsx

'use client';

import { useEffect } from 'react';

const COLLAPSE_ICON_DATA_URL =
  'data:image/svg+xml,%3Csvg%20fill%3D%22%23e5e7eb%22%20viewBox%3D%220%200%20512%20512%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M147.6%20210.7c-7.5%207.5-7.5%2019.8%200%2027.3l95.7%2095.4c7.3%207.3%2019.1%207.5%2026.6.6l94.3-94c3.8-3.8%205.7-8.7%205.7-13.7%200-4.9-1.9-9.9-5.6-13.6-7.5-7.5-19.7-7.6-27.3%200l-81%2079.8-81.1-81.9c-7.5-7.5-19.7-7.5-27.3.1z%22%2F%3E%3Cpath%20d%3D%22M48%20256c0%20114.9%2093.1%20208%20208%20208s208-93.1%20208-208S370.9%2048%20256%2048%2048%20141.1%2048%20256zm332.4-124.4C413.7%20164.8%20432%20209%20432%20256s-18.3%2091.2-51.6%20124.4C347.2%20413.7%20303%20432%20256%20432s-91.2-18.3-124.4-51.6C98.3%20347.2%2080%20303%2080%20256s18.3-91.2%2051.6-124.4C164.8%2098.3%20209%2080%20256%2080s91.2%2018.3%20124.4%2051.6z%22%2F%3E%3C%2Fsvg%3E';

export function useCodeCollapse(rootSelector = '.prose') {
  useEffect(() => {
    const root = document.querySelector(rootSelector);
    if (!root) return;

    root.querySelectorAll<HTMLElement>('.collapse-icon').forEach((holder) => {
      if (holder.dataset.mounted === '1') return;
      holder.dataset.mounted = '1';

      holder.dataset.image ||= COLLAPSE_ICON_DATA_URL;

      // 穩到爆：直接塞 CSS 變數給 background-image 用
      holder.style.setProperty(
        '--collapse-icon',
        `url("${COLLAPSE_ICON_DATA_URL}")`
      );
    });

    const onClick = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const copyBtn = target?.closest('button.copy-btn') as HTMLButtonElement | null;
      if (copyBtn) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, [rootSelector]);
}