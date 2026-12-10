/**
 * Print SQL that replaces the site content in Postgres with data/snapshot.json
 * (homepage, experiences, education, projects, skills; certificates are left
 * alone). Paste the output into the Neon SQL editor, or pipe it to psql.
 *
 * Usage: node scripts/snapshot-to-sql.mjs [path/to/snapshot.json] > restore.sql
 */

import { readFileSync } from 'fs'

const file = process.argv[2] || 'data/snapshot.json'
const data = JSON.parse(readFileSync(file, 'utf8'))

const lit = v =>
  v === null || v === undefined
    ? 'NULL'
    : typeof v === 'number'
      ? String(v)
      : `'${String(v).replace(/'/g, "''")}'`

const insert = (table, rows, cols) =>
  rows.length === 0
    ? ''
    : `INSERT INTO ${table} (${cols.join(', ')}) VALUES\n` +
      rows.map(r => `  (${cols.map(c => lit(r[c])).join(', ')})`).join(',\n') +
      ';\n'

const h = data.homepage
const projects = data.projects.map(p => ({
  ...p,
  tech_stack: JSON.stringify(p.tech_stack || []),
  images: JSON.stringify(p.images || [])
}))

const sql = `BEGIN;

UPDATE homepage SET
  name = ${lit(h.name)}, title = ${lit(h.title)}, bio = ${lit(h.bio)}, bio2 = ${lit(h.bio2)},
  email = ${lit(h.email)}, github_url = ${lit(h.github_url)}, linkedin_url = ${lit(h.linkedin_url)},
  instagram_url = ${lit(h.instagram_url)}, profile_image_url = ${lit(h.profile_image_url)},
  cv_url = ${lit(h.cv_url)}, updated_at = NOW()
WHERE id = (SELECT MIN(id) FROM homepage);

DELETE FROM experiences;
${insert('experiences', data.experiences, ['company', 'role', 'description', 'start_date', 'end_date', 'location', 'sort_order'])}
DELETE FROM education;
${insert('education', data.education, ['institution', 'degree', 'field', 'start_date', 'end_date', 'description'])}
DELETE FROM projects;
${insert('projects', projects, ['title', 'slug', 'description', 'year', 'tech_stack', 'live_url', 'github_url', 'thumbnail_url', 'images', 'category', 'sort_order'])}
DELETE FROM skills;
${insert('skills', data.skills, ['name', 'category', 'icon_name', 'icon_url', 'sort_order'])}
COMMIT;
`

process.stdout.write(sql)
