import React from 'react';
import { getImageProps, type ImageProps } from 'next/image';
import { preload as preloadResource } from 'react-dom';

/**
 * Zero-client-JS Server Component image built on Next.js's official `getImageProps`
 * from `next/image`. Produces the exact same `/_next/image` srcSet, sizes, fill styles,
 * cache headers, and `<link rel="preload">` hints without pulling `next/image`'s
 * 15.7 KB client runtime into the initial bundle (T26).
 */
export default function ServerImage(imageProps: ImageProps) {
  const isPriority = Boolean(imageProps.preload || imageProps.priority);
  const { props } = getImageProps({
    ...imageProps,
    fetchPriority: imageProps.fetchPriority ?? (isPriority ? 'high' : undefined),
  });

  if (isPriority && props.src) {
    preloadResource(props.src, {
      as: 'image',
      imageSrcSet: props.srcSet,
      imageSizes: props.sizes,
      fetchPriority: 'high',
    });
  }

  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={props.alt} />;
}
