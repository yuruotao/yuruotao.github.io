import { execFileSync } from 'node:child_process'

// Git lists commits newest first. Use the recorded calendar day so a
// visitor's time zone and the deployment time cannot change it.
export function editDates(log) {
  const dates = new Map()
  let date
  for (const line of log.split('\n')) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(line)) date = line
    if (!date || !line.startsWith('content/') || !line.endsWith('.md')) continue
    const key = line.slice('content/'.length, -3)
    if (!dates.has(key)) dates.set(key, date)
    // Project collections display their child Markdown on the parent page.
    // A removed or renamed entry also changes that page.
    const parts = key.split('/')
    if (parts.length === 3 && parts[0] === 'projects') {
      const parent = parts.slice(0, 2).join('/')
      if (!dates.has(parent)) dates.set(parent, date)
    }
  }
  return dates
}

export function contentEditDates() {
  const log = execFileSync('git', [
    '-c', 'core.quotePath=false', 'log', '--format=%cs', '--name-only', '--no-renames', '--', 'content/*.md',
  ], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 })
  return editDates(log)
}
