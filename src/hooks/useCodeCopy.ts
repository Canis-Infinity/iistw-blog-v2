// src\hooks\useCodeCopy.ts

'use client';

import { useEffect } from 'react';

type CopyState = 'idle' | 'success' | 'error';

export function useCodeCopy(rootSelector = '.prose') {
  useEffect(() => {
    const root = document.querySelector(rootSelector);
    if (!root) return;

    const setBtnState = (btn: HTMLButtonElement, state: CopyState) => {
      const label =
        state === 'success'
          ? '成功複製'
          : state === 'error'
          ? '複製失敗'
          : '複製';

      const old = btn.textContent || '複製';
      btn.textContent = label;
      btn.disabled = state !== 'idle';

      window.setTimeout(() => {
        btn.textContent = old || '複製';
        btn.disabled = false;
      }, 900);
    };

    const findCodeText = (btn: HTMLButtonElement): string => {
      const wrap = btn.closest('.code-wrap');
      const codeEl =
        wrap?.querySelector('pre > code') ??
        wrap?.querySelector('code') ??
        btn.closest('pre')?.querySelector('code');

      return (codeEl?.textContent ?? '').trimEnd();
    };

    const onClick = async (e: Event) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest(
        'button.copy-btn'
      ) as HTMLButtonElement | null;
      if (!btn) return;

      const code = findCodeText(btn);
      if (!code) return;

      try {
        await navigator.clipboard.writeText(
          `${code}\n\n- 來源：Infinity 資訊部落格（https://blog.iistw.com/）`
        );
        setBtnState(btn, 'success');
      } catch {
        setBtnState(btn, 'error');
      }
    };

    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, [rootSelector]);
}
