import { computed, inject } from 'vue'

const files = import.meta.glob('../content/{*,projects/*,publications/*}.md', {
  eager: true, import: 'default',
})
// Keep full notes out of the homepage bundle.
const summaries = import.meta.glob('../content/projects/*/*.md', {
  query: '?summary', eager: true, import: 'default',
})
const articles = import.meta.glob('../content/projects/*/*.md', { import: 'default' })

const entries = Object.entries({ ...files, ...summaries }).map(([file, data]) => {
  const key = file.slice('../content/'.length, -3)
  const parts = key.split('/')
  const section = parts[0]
  const slug = parts.length > 1 ? parts.at(-1) : null
  const parent = parts.slice(0,-1).join('/')
  return { key, section, slug, parent, data, edited: data.edited, load: articles[file], path: key === 'index' ? '/' : '/' + key + '/' }
})

// These collections display their entries on the parent page only.
const catalogues = new Set(entries.filter(entry => ['datasets', 'software'].includes(entry.data.en.collection)).map(entry => entry.key))
export const pages = entries.filter(entry => entry.key !== 'news' && !catalogues.has(entry.parent))
export const asset = url => url?.replace(/^\/(?!\/)/, import.meta.env.BASE_URL)

// Load the Markdown guides together when the software page opens.
for (const page of pages.filter(entry => entry.data.en.collection === 'software')) {
  const apps = entries.filter(entry => entry.parent === page.key)
  page.load = async () => Object.fromEntries(await Promise.all(
    apps.map(async app => [app.slug, await app.load()]),
  ))
}

export function useContent() {
  const language = inject('language')
  const t = (en, zh) => language.value === 'zh' ? zh : en
  const collectionCount = (kind, count) => {
    if (kind === 'datasets') return t(`${count} data source${count === 1 ? '' : 's'}`, `${count} 个数据源`)
    if (kind === 'software') return t(`${count} application${count === 1 ? '' : 's'}`, `${count} 款软件`)
    if (kind === 'courses') return t(`${count} course${count === 1 ? '' : 's'}`, `${count} 门课程`)
    return t(`${count} competition report${count === 1 ? '' : 's'}`, `${count} 篇竞赛报告`)
  }
  const site = computed(() => {
    const all = entries.map(({ data, ...entry }) => {
      const fields = data[language.value]
      const searchText = [
        data.en.title, data.zh.title, data.en.summary, data.zh.summary,
        ...(fields.links || []).flatMap(link => [link.label, link.zh]),
      ].join(' ')
      return { ...fields, ...entry, searchText, title: fields.title || entry.slug || entry.key }
    })
    const byKey = Object.fromEntries(all.map(item => [item.key, item]))
    for (const list of all.filter(item => item.collection || ['projects','publications'].includes(item.key))) {
      list.items = all.filter(item => item.parent === list.key)
        .sort((a,b) => (b.year || 0) - (a.year || 0)
          || (a.order ?? Infinity) - (b.order ?? Infinity) || a.key.localeCompare(b.key))
      list.selected = list.items.filter(item => item.featured !== false)
        .sort((a,b) => Number(b.featured === true) - Number(a.featured === true))
        .slice(0, list.limit ?? list.items.length)
    }
    return byKey
  })
  return { site, t, language, collectionCount }
}
