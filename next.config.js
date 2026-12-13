const catalogHost = 'zevicapital-directus-backend-lc-inmobiliaria.up.railway.app'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Vercel builds can read the published inventory without configuring admin or lead endpoints.
  env: {
    NEXT_PUBLIC_ZEVI_CATALOG_URL: process.env.VERCEL_ENV ? `https://${catalogHost}` : '',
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
