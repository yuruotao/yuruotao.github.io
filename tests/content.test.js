import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { editDates } from '../scripts/edit-dates.js'
import names from '../shared/regions.json' with { type: 'json' }

test('last edited follows Markdown changes, including collection entries, independently of rebuilds', () => {
  const dates = editDates(`2026-12-25

src/map.css
2026-12-24

content/cv.md
2026-12-21

content/projects/software/app.md
content/projects/roadmap/new-course.md
2026-12-17

content/projects/software.md
content/projects/roadmap.md
content/projects/roadmap/analysis.md
content/publications/paper.md
content/cv.md`)
  assert.equal(dates.get('cv'), '2026-12-24')
  assert.equal(dates.get('projects/software'), '2026-12-21')
  assert.equal(dates.get('projects/roadmap'), '2026-12-21')
  assert.equal(dates.get('projects/roadmap/analysis'), '2026-12-17')
  assert.equal(dates.get('publications/paper'), '2026-12-17')
  assert.equal(dates.get('contact'), undefined)
})

test('local map shapes have bilingual names and valid anchors in each country', () => {
  const maps = JSON.parse(readFileSync(new URL('../scripts/region-outlines.json', import.meta.url)))
  for (const [code, count] of Object.entries({ US: 51, CA: 13, CN: 31, JP: 47, DE: 16, BR: 27, AU: 8, GB: 4 })) {
    assert.equal(Object.keys(maps[code]).length, count, code)
  }
  for (const [country, shapes] of Object.entries(maps)) {
    for (const [code, { d, xy: [x, y] }] of Object.entries(shapes)) {
      assert.ok(names[country][code].every(Boolean))
      assert.ok(x > 0 && x < 520 && y > 0 && y < 354, country + '-' + code)
      assert.match(d, /^M.*Z$/)
      assert.doesNotMatch(d, /NaN|Infinity/)
    }
  }
})
