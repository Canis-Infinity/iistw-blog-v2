// src\components\ScrollDepthTracker.tsx

/* =========================================================
  ScrollDepthTracker
  ------------------
  用於追蹤使用者在頁面上的捲動深度（25%、50%、75%、100%）。

  常見用途：
  - 判斷文章或內容是否真的被閱讀（不只停在最上面）
  - 分析使用者在哪個捲動區段流失
  - 搭配 GA、PostHog、自建 API 回傳 scroll depth 行為資料

  技術說明：
  - 透過 window.scrollY 與頁面總高度計算目前捲動百分比
  - 每個門檻只會觸發一次，避免重複送出分析事件
  - 本元件不渲染任何 UI，僅負責行為追蹤
========================================================= */

'use client';

import React, { useEffect, useState } from 'react';

const ScrollDepthTracker: React.FC = () => {
  const [scrollPercentages, setScrollPercentages] = useState<number[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = Math.round((scrollPosition / totalHeight) * 100);

      const thresholds = [25, 50, 75, 100];
      thresholds.forEach((threshold) => {
        if (
          scrollPercentage >= threshold &&
          !scrollPercentages.includes(threshold)
        ) {
          setScrollPercentages((prev) => [...prev, threshold]);
          // You can add your own analytics tracking here
          console.log(`Reached ${threshold}% scroll depth`);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollPercentages]);

  return null;
};

export default ScrollDepthTracker;
