// STATIC_EXPORT=true builds the public pages as plain HTML for GitHub Pages
// (see scripts/build-static.mjs). Vercel builds the full app as usual.
const isStaticExport = process.env.STATIC_EXPORT === 'true'
const CV_URL =
  'https://github.com/imadbenmadi/CV/releases/latest/download/Imed_Benmadi_CV.pdf'

module.exports = {
  reactStrictMode: true,
  ...(isStaticExport && { output: 'export', trailingSlash: true }),
  // The CV lives in github.com/imadbenmadi/CV; keep old /CV.pdf links working.
  // (Static export can't redirect, so public/CV.pdf is a copy refreshed by
  // build-static.mjs.)
  ...(!isStaticExport && {
    redirects: async () => [
      { source: '/CV.pdf', destination: CV_URL, permanent: false }
    ]
  }),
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
