// src\components\SocialShare.tsx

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
      `https://twitter.com/share?url=${encodeURIComponent(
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
      const url = window.location.href; // 只在點擊時讀
      const shareUrl = getShareUrl(url, title);
      window.open(shareUrl, '_blank', 'noopener,noreferrer');
    },
    [title]
  );

  return (
    <div className="flex mt-8 space-x-4">
      {platforms.map(({ name, icon: Icon, getShareUrl }) => (
        <button
          key={name}
          type="button"
          onClick={() => onShare(getShareUrl)}
          className="text-gray-600 transition-colors cursor-pointer hover:text-gray-900"
          aria-label={`Share to ${name}`}
        >
          <Icon size={24} />
        </button>
      ))}
    </div>
  );
}
