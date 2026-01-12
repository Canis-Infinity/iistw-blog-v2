// src\components\BlogPost\SocialShare.tsx

'use client';

import { useCallback } from 'react';
import {
  RiTwitterXFill,
  RiFacebookCircleFill,
  RiLinkedinBoxFill,
} from 'react-icons/ri';
import type { IconType } from 'react-icons';

interface SocialShareProps {
  title: string;
}

type Platform = {
  name: 'twitter' | 'facebook' | 'linkedin';
  icon: IconType;
  getShareUrl: (url: string, title: string) => string;
};

const platforms: Platform[] = [
  {
    name: 'twitter',
    icon: RiTwitterXFill,
    getShareUrl: (url, t) =>
      `https://x.com/share?url=${encodeURIComponent(
        url
      )}&text=${encodeURIComponent(t)}`,
  },
  {
    name: 'facebook',
    icon: RiFacebookCircleFill,
    getShareUrl: (url) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    name: 'linkedin',
    icon: RiLinkedinBoxFill,
    getShareUrl: (url, t) =>
      `https://www.linkedin.com/shareArticle?url=${encodeURIComponent(
        url
      )}&title=${encodeURIComponent(t)}`,
  },
];

export default function SocialShare({ title }: SocialShareProps) {
  const onShare = useCallback(
    (getShareUrl: Platform['getShareUrl']) => {
      const url = window.location.href;
      const shareUrl = getShareUrl(url, title);
      window.open(shareUrl, '_blank', 'noopener,noreferrer');
    },
    [title]
  );

  return (
    <div className="flex mt-12 space-x-4">
      {platforms.map(({ name, icon: Icon, getShareUrl }) => (
        <button
          key={name}
          type="button"
          onClick={() => onShare(getShareUrl)}
          className="transition-colors cursor-pointer text-foreground hover:text-foreground/90"
          aria-label={`Share to ${name}`}
        >
          <Icon size={24} />
        </button>
      ))}
    </div>
  );
}
