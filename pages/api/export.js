import { loadContent } from '../../lib/content'

// Public, read-only dump of everything the site already shows publicly.
// The GitHub Pages build pulls this into data/snapshot.json.
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  const content = await loadContent()
  if (!content.homepage) {
    return res.status(503).json({ error: 'Content unavailable' })
  }
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300')
  return res
    .status(200)
    .json({ ...content, exported_at: new Date().toISOString() })
}
