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
  return { key, section, slug, parent, data, load: articles[file], path: key === 'index' ? '/' : '/' + key + '/' }
})

export const pages = entries.filter(entry => entry.key !== 'news')
export const asset = url => url?.replace(/^\/(?!\/)/, import.meta.env.BASE_URL)

export function useContent() {
  const language = inject('language')
  const t = (en, zh) => language.value === 'zh' ? zh : en
  const site = computed(() => {
    const all = entries.map(({ data, ...entry }) => {
      const fields = data[language.value]
      const searchText = [data.en.title, data.zh.title, data.en.summary, data.zh.summary].join(' ')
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
  return { site, t, language }
}
