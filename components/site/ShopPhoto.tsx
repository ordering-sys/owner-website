'use client'

import { useState } from 'react'
import Image from 'next/image'

const DEFAULT_PHOTO = '/images/hero-coffee-3d.jpg'

/**
 * The framed "about us" photo on Home and About. It fills its positioned parent and shows the
 * owner's uploaded photo when there is one, otherwise (or if that link fails) the built-in one.
 */
export function ShopPhoto({ src, alt, defaultAlt, sizes }: { src: string | null | undefined; alt: string; defaultAlt: string; sizes: string }) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  if (src && failedUrl !== src) {
    // Owner photos are served straight from R2 (any bucket domain), so they skip next/image.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailedUrl(src)} className="absolute inset-0 size-full object-cover" />
  }
  return <Image src={DEFAULT_PHOTO} alt={defaultAlt} fill sizes={sizes} className="object-cover" />
}
