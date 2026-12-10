// STATIC_EXPORT=true builds the public pages as plain HTML for GitHub Pages
// (see scripts/build-static.mjs). Vercel builds the full app as usual.
const isStaticExport = process.env.STATIC_EXPORT === 'true'

module.exports = {
  reactStrictMode: true,
  ...(isStaticExport && { output: 'export', trailingSlash: true }),
  images: {
    unoptimized: isStaticExport,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.vercel-storage.com'
      },
      {
        protocol: 'https',
        hostname: '**.public.blob.vercel-storage.com'
      }
    ]
  }
}
