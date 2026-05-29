import { useState } from 'react'

type ImageWithFallbackProps = {
  src: string
  fallback: string
  alt: string
  className?: string
}

export function ImageWithFallback({
  src,
  fallback,
  alt,
  className,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false)

  return (
    <img
      src={failed ? fallback : src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
