// Read side of the public site. Server-only: import it from getStaticProps
// or API routes, never from components.
//
// Two sources, same shape:
//   - Postgres (Vercel), the live data edited from /dashboard
//   - data/snapshot.json, used by the GitHub Pages export and CI builds,
//     which have no database. GitHub Pages refreshes it from /api/export.

import { readFile } from 'fs/promises'
import path from 'path'

export const IS_STATIC_EXPORT = process.env.STATIC_EXPORT === 'true'

const useSnapshot =
  IS_STATIC_EXPORT || process.env.PORTFOLIO_DATA_SOURCE === 'snapshot'

// How often Vercel regenerates a public page after a dashboard edit.
const REVALIDATE_SECONDS = 60

const EMPTY = {
  homepage: null,
  projects: [],
  experiences: [],
  education: [],
  skills: [],
  certificates: []
}

// Dates and other non-JSON values break getStaticProps serialisation.
const plain = value => JSON.parse(JSON.stringify(value ?? null))

async function fromSnapshot() {
  const file =
    process.env.PORTFOLIO_SNAPSHOT_FILE ||
    path.join(process.cwd(), 'data', 'snapshot.json')
  return { ...EMPTY, ...JSON.parse(await readFile(file, 'utf8')) }
}

async function fromDatabase() {
  const db = await import('./db')
  const [homepage, projects, experiences, education, skills, certificates] =
    await Promise.all([
      db.getHomepage(),
      db.getAllProjects(),
      db.getAllExperiences(),
      db.getAllEducation(),
      db.getAllSkills(),
      db.getAllCertificates()
    ])
  return { homepage, projects, experiences, education, skills, certificates }
}

/** Everything the public pages show, as plain JSON. */
export async function loadContent() {
  try {
    return plain(useSnapshot ? await fromSnapshot() : await fromDatabase())
  } catch (err) {
    console.error('[content] falling back to empty content:', err.message)
    return { ...EMPTY }
  }
}

/** getStaticProps result: ISR on Vercel, plain build-time data for export. */
export function staticProps(props) {
  return IS_STATIC_EXPORT
    ? { props }
    : { props, revalidate: REVALIDATE_SECONDS }
}
