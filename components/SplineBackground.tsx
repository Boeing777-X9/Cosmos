'use client'

import { useEffect, useState } from 'react'

interface SplineBackgroundProps
{
  src?: string
  title?: string
  variant?: 'home' | 'subpage'
}

const DEFAULT_SPLINE_SRC =
  'https://my.spline.design/thebluemarble-keVOvs2KGeZ0M1B681M26QT7/'

export default function SplineBackground(
  {
    src = DEFAULT_SPLINE_SRC,
    title = 'The Blue Marble - Spline 3D Scene',
    variant = 'subpage',
  }: SplineBackgroundProps
)
{
  const [shouldRenderIframe, setShouldRenderIframe] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() =>
  {
    const isSmallMobile = window.matchMedia('(max-width: 768px)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Keep mobile subpages fast and 60fps by using the cosmic CSS backdrop instead of WebGL under glass cards
    if (variant === 'subpage' && (isSmallMobile || prefersReducedMotion))
    {
      return
    }

    // Defer iframe mount slightly so First Contentful Paint & fonts complete immediately
    const timer = window.setTimeout(() =>
    {
      setShouldRenderIframe(true)
    }, variant === 'home' ? 80 : 350)

    return () =>
    {
      window.clearTimeout(timer)
    }
  }, [variant])

  return (
    <>
      <div
        className={`cosmos-backdrop${variant === 'home' ? ' home' : ''}`}
        aria-hidden="true"
      >
        <div className="cosmos-stars" />
      </div>

      {shouldRenderIframe && (
        <div
          className={`spline-frame-wrap ${variant === 'home' ? 'home-hero' : 'subpage'}`}
          style={{ opacity: loaded ? 1 : 0 }}
        >
          <iframe
            src={src}
            title={title}
            allow="autoplay; fullscreen; xr-spatial-tracking"
            loading={variant === 'home' ? 'eager' : 'lazy'}
            onLoad={() => setLoaded(true)}
          />
        </div>
      )}
    </>
  )
}
