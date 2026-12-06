'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

const CosmosGlobe = dynamic(() => import('./CosmosGlobe'),
{
  ssr: false,
})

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
  const [isMobile, setIsMobile] = useState<boolean | null>(null)
  const [shouldMountScene, setShouldMountScene] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() =>
  {
    const mq = window.matchMedia('(max-width: 768px)')
    const syncViewport = () =>
    {
      setIsMobile(mq.matches)
    }

    syncViewport()
    mq.addEventListener('change', syncViewport)

    return () =>
    {
      mq.removeEventListener('change', syncViewport)
    }
  }, [])

  useEffect(() =>
  {
    if (isMobile === null)
    {
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (variant === 'subpage' && (isMobile || prefersReducedMotion))
    {
      setShouldMountScene(false)
      setLoaded(false)
      return
    }

    setShouldMountScene(false)
    setLoaded(false)

    // Mount mobile scene immediately; defer desktop Spline iframe slightly so UI paints first
    if (isMobile)
    {
      setShouldMountScene(true)
      return
    }

    const delay = variant === 'home' ? 80 : 350
    const timer = window.setTimeout(() =>
    {
      setShouldMountScene(true)
    }, delay)

    return () =>
    {
      window.clearTimeout(timer)
    }
  }, [isMobile, variant])

  return (
    <>
      <div
        className={`cosmos-backdrop${variant === 'home' ? ' home' : ''}`}
        aria-hidden="true"
      >
        <div className="cosmos-nebula" />
        <div className="cosmos-stars" />
      </div>

      {isMobile === true && shouldMountScene && <CosmosGlobe variant={variant} />}

      {isMobile === false && shouldMountScene && (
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
