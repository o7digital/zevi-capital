const catalogHost = 'zevicapital-directus-backend-lc-inmobiliaria.up.railway.app'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Preview builds can read the published inventory without configuring admin or lead endpoints.
  env: {
    NEXT_PUBLIC_PREVIEW_CATALOG_URL: process.env.VERCEL_ENV === 'preview' ? `https://${catalogHost}` : '',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: catalogHost,
        pathname: '/assets/**',
      },
    ],
  },
}

module.exports = nextConfig
; 
