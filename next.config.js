const { withContentlayer } = require('next-contentlayer2')

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

const isDevelopment = process.env.NODE_ENV !== 'production'

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ''} https://giscus.app https://analytics.umami.is https://cloud.umami.is https://us.umami.is;
  style-src 'self' 'unsafe-inline';
  img-src 'self' https: blob: data:;
  media-src 'self' https://*.s3.amazonaws.com;
  connect-src 'self' https://giscus.app https://analytics.umami.is https://cloud.umami.is https://api-gateway.umami.dev https://us.umami.is;
  font-src 'self' data:;
  frame-src https://giscus.app https://www.youtube-nocookie.com/embed/;
  worker-src 'self' blob:;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  ${isDevelopment ? '' : 'upgrade-insecure-requests;'}
`

const securityHeaders = [
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\n/g, ''),
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-DNS-Prefetch-Control
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Feature-Policy
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  {
    key: 'Cross-Origin-Opener-Policy',
    value: 'same-origin-allow-popups',
  },
  {
    key: 'Cross-Origin-Resource-Policy',
    value: 'same-site',
  },
  {
    key: 'X-Permitted-Cross-Domain-Policies',
    value: 'none',
  },
]

const cacheHeaders = {
  images: 'public, max-age=86400, stale-while-revalidate=604800',
  generated: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
  favicons: 'public, max-age=604800, stale-while-revalidate=2592000',
}

const output = process.env.EXPORT ? 'export' : undefined
const basePath = process.env.BASE_PATH || undefined
const unoptimized = process.env.UNOPTIMIZED ? true : undefined

/**
 * @type {import('next/dist/next-server/server/config').NextConfig}
 **/
module.exports = () => {
  const plugins = [withContentlayer, withBundleAnalyzer]
  return plugins.reduce((acc, next) => next(acc), {
    output,
    basePath,
    reactStrictMode: true,
    poweredByHeader: false,
    trailingSlash: false,
    experimental: {
      globalNotFound: true,
    },
    pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
    eslint: {
      dirs: ['app', 'components', 'layouts', 'scripts'],
    },
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'picsum.photos',
        },
        {
          protocol: 'https',
          hostname: 'raw.githubusercontent.com',
          pathname: '/Rok-cyber/**',
        },
      ],
      unoptimized,
    },
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: securityHeaders,
        },
        {
          source: '/static/images/:path*',
          headers: [{ key: 'Cache-Control', value: cacheHeaders.images }],
        },
        {
          source: '/static/favicons/:path*',
          headers: [{ key: 'Cache-Control', value: cacheHeaders.favicons }],
        },
        ...['/search-ko.json', '/search-en.json', '/feed.xml', '/en/feed.xml'].map((source) => ({
          source,
          headers: [{ key: 'Cache-Control', value: cacheHeaders.generated }],
        })),
        {
          source: '/tags/:path*/feed.xml',
          headers: [{ key: 'Cache-Control', value: cacheHeaders.generated }],
        },
        {
          source: '/en/tags/:path*/feed.xml',
          headers: [{ key: 'Cache-Control', value: cacheHeaders.generated }],
        },
      ]
    },
    webpack: (config, options) => {
      config.module.rules.push({
        test: /\.svg$/,
        use: ['@svgr/webpack'],
      })

      return config
    },
  })
}
