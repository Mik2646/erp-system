// next.config.mjs
import nextPWA from 'next-pwa'

const isProd = process.env.NODE_ENV === 'production'

const withPWA = nextPWA({
  dest: 'public',
  disable: !isProd,
  register: true,
  skipWaiting: true,
})

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '**' }],
  },
}

export default withPWA(nextConfig)
