// src\components\Comment.tsx

import Giscus from '@giscus/react';
// import { useTheme } from 'next-themes';

import { giscusConfigs } from '@/configs/giscusConfigs';

const Comment = () => {
  // const { theme } = useTheme();

  const theme = 'preferred_color_scheme';

  return (
    <div id="comment" className="mx-auto max-w-4xl py-6">
      <Giscus
        repo={giscusConfigs.repo}
        repoId={giscusConfigs.repoId}
        category={giscusConfigs.category}
        categoryId={giscusConfigs.categoryId}
        mapping="pathname"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        // theme={theme === 'dark' ? 'transparent_dark' : 'light'}
        theme={theme}
        loading="lazy"
      />
    </div>
  );
};

export default Comment;