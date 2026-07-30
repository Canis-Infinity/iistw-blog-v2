// src\components\ClientSideImage.tsx

'use client';

import React from 'react';
import Image, { ImageProps } from 'next/image';

interface ClientSideImageProps extends ImageProps {
  alt: string;
}

const ClientSideImage: React.FC<ClientSideImageProps> = (props) => {
  const { onError, alt, unoptimized, src, ...rest } = props;
  const shouldSkipOptimizer =
    typeof src === 'string' && /^https?:\/\//.test(src);

  return (
    <Image
      alt={alt}
      src={src}
      unoptimized={unoptimized ?? shouldSkipOptimizer}
      {...rest}
      onError={(e) => {
        if (onError) {
          onError(e);
        } else {
          e.currentTarget.src = '/image.png';
          console.error('Failed to load image:', props.src);
        }
      }}
    />
  );
};

export default ClientSideImage;
