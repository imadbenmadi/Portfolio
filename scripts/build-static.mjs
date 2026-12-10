/**
 * Build the public site as static HTML in ./out (for GitHub Pages).
 *
 * The admin dashboard, API routes and middleware need a server, so they are
 * moved out of the way for the build and put back afterwards. Content comes
 * from data/snapshot.json (override with PORTFOLIO_SNAPSHOT_FILE).
 *
 * Usage: npm run build:static
 */

import { renameSync, existsSync, mkdirSync, rmSync } from 'fs'
import { execSync } from 'child_process'

const SERVER_ONLY = ['pages/api', 'pages/dashboard', 'middleware.js']
const PARKED = '.static-build-parked'

const parked = []
rmSync(PARKED, { recursive: true, force: true })
mkdirSync(PARKED)

try {
  for (const path of SERVER_ONLY) {
    if (!existsSync(path)) continue
    const target = `${PARKED}/${path.replace(/\//g, '__')}`
    renameSync(path, target)
    parked.push([path, target])
  }
  // Refresh the CV copy from the CV repo (best effort: keep the old one offline).
  try {
    execSync(
      'curl -fsSL -o public/CV.pdf https://github.com/imadbenmadi/CV/releases/latest/download/Imed_Benmadi_CV.pdf',
      { stdio: 'inherit' }
    )
  } catch {
    console.warn('Could not refresh public/CV.pdf, using the committed copy')
  }
  execSync('npx next build', {
    stdio: 'inherit',
    env: { ...process.env, STATIC_EXPORT: 'true' }
  })
} finally {
  for (const [path, target] of parked) renameSync(target, path)
  rmSync(PARKED, { recursive: true, force: true })
}
