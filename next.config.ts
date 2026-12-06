import type { NextConfig } from 'next'

const nextConfig: NextConfig =
{
  images:
  {
    formats: ['image/avif', 'image/webp'],
  },
  experimental:
  {
    optimizePackageImports: ['three'],
  },
  turbopack:
  {
    root: process.cwd(),
  },
}

export default nextConfig
