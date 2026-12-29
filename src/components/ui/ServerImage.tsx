import React from 'react';
import { getImageProps, type ImageProps } from 'next/image';
import { preload as preloadResource } from 'react-dom';

/**
 * Zero-client-JS Server Component image built on Next.js's official `getImageProps`
 * from `next/image`. Serves the prepared original directly, preserving fill styles
 * and priority preload hints without the client-side image runtime (T26).
 */
export default function ServerImage(imageProps: ImageProps) {
  const isPriority = Boolean(imageProps.preload || imageProps.priority);
  const { props } = getImageProps({
    ...imageProps,
    unoptimized: true,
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
