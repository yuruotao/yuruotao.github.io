import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import regions from 'world-countries'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import sanitize from 'sanitize-html'
import MarkdownIt from 'markdown-it'
import katex from '@vscode/markdown-it-katex'
import { parse } from 'yaml'
import { contentEditDates } from './scripts/edit-dates.js'

const base = process.env.SITE_BASE || '/'
// Ship only the selected country's names and geometry to the browser.
const labels = JSON.parse(readFileSync('shared/regions.json', 'utf8'))
const outlines = JSON.parse(readFileSync('scripts/region-outlines.json', 'utf8'))
function regionMap(code) {
  return JSON.stringify({ names: labels[code] ?? {}, outlines: outlines[code] ?? {} })
}
const md = new MarkdownIt({ html: false, linkify: true })
const normalize = md.normalizeLink.bind(md)
md.normalizeLink = url => normalize(url.replace(/^\/(?!\/)/, base))

const mathMd = new MarkdownIt({ html: false, linkify: true })
  .use(katex.default, { output: 'mathml', throwOnError: true, trust: false, strict: 'ignore' })
mathMd.normalizeLink = md.normalizeLink

// The first CV section is education. Each heading after the marker opens its own disclosure.
function renderCv(body) {
  const [main, extra = ''] = body.split('<!-- details -->')
  const [education, ...rest] = main.trim().split(/(?=^## )/m)
  const panels = extra.trim().split(/(?=^## )/m).filter(Boolean).map(block => {
    const [heading, ...lines] = block.split('\n')
    const title = md.renderInline(heading.replace(/^## /, ''))
    return '<details><summary>' + title + '</summary>' + md.render(lines.join('\n')) + '</details>'
  })
  return '<section class="education">' + md.render(education) + '</section>'
    + md.render(rest.join('\n')) + panels.join('')
}

// Retain native equations and complex tables without enabling arbitrary HTML.
const tags = 'math mrow mn mi mo mtext msub msup msubsup mover munder munderover mfenced mfrac msqrt mroot mtable mtr mtd mspace menclose mstyle semantics mpadded mmultiscripts mprescripts none a table thead tbody th td tr img br b strong i em sup sub pre code'.split(' ')
function renderNotes(body, renderer) {
  const blocks = []
  const outline = []
  const source = body.replace(/<(math|table|pre|sup|sub)\b[^>]*>[\s\S]*?<\/\1>/gi, block => {
    const safe = sanitize(block, {
      allowedTags: tags,
      allowedAttributes: { '*': ['display','rowspan','colspan','stretchy','mathvariant','linethickness','columnalign','notation','open','close'], a: ['href'], img: ['src','alt','loading'] },
      transformTags: { img: (_,attrs) => ({ tagName: 'img', attribs: { ...attrs, loading: 'lazy', src: md.normalizeLink(attrs.src || '') } }) },
    })
    blocks.push(safe)
    const token = 'STUDYBLOCK' + (blocks.length-1) + 'END'
    return /^<(?:pre|table)\b|^<math display="block"/i.test(safe) ? '\n\n' + token + '\n\n' : token
  })
  const rendered = renderer.render(source)
  const html = rendered.replace(/<h2>(.*?)<\/h2>/g, (_,label) => {
    const id = 'section-' + (outline.length+1)
    outline.push({ id, title: label.replace(/<[^>]+>/g,'').replaceAll('&amp;', '&') })
    return '<h2 id="' + id + '">' + label + '</h2>'
  }).replace(/<p>(STUDYBLOCK\d+END)<\/p>/g,'$1').replace(/STUDYBLOCK(\d+)END/g, (_,i) => blocks[i] || '')
    .replace(/<table>[\s\S]*?<\/table>/g, table => '<div class="table-scroll">' + table + '</div>')
    .replace(/(<math display="block">[\s\S]*?<\/math>)(?:\s*<p>\((\d+)\)<\/p>)?/g, (_, eq, number) =>
      '<div class="equation"><div>' + eq + '</div>' + (number ? '<span>(' + number + ')</span>' : '') + '</div>')
    .replace(/<p>((?:<a [^>]+>)?<img [^>]+>(?:<\/a>)?)<\/p>\s*<p>((?:Figure [\d-]+\.|图 [\d-]+。)[^<]+)<\/p>/g,
      '<figure>$1<figcaption>$2</figcaption></figure>')
    .replace(/<p>((?:Table \d+\.|表 \d+。)[^<]{1,220})<\/p>/g, '<p class="table-caption">$1</p>')
  return { html, outline }
}

// Compile authored Markdown on the build machine. Keep both languages in one file.
function contentPlugin() {
  const dates = contentEditDates()
  return {
    name: 'site-content',
    enforce: 'pre',
    configureServer(server) {
      server.middlewares.use('/visitor-regions', (req, res, next) => {
        const code = req.url.match(/^\/([A-Z]{2})\.json$/)?.[1]
        if (!code) return next()
        res.setHeader('Content-Type', 'application/json')
        res.end(regionMap(code))
      })
    },
    transform(source, id) {
      const summaryOnly = id.endsWith('.md?summary')
      if (!id.endsWith('.md') && !summaryOnly) return
      const content = source.replace(/\r\n/g, '\n')
      const header = content.match(/^---\n([\s\S]*?)\n---(?:\n|$)/)
      const { zh = {}, ...fields } = header ? parse(header[1]) || {} : {}
      const [en, chinese] = content.slice(header?.[0].length || 0).split(/^<!-- zh -->\s*$/m)
      const article = !summaryOnly && /\/content\/projects\/[^/]+\/[^/]+\.md$/.test(id)
      function render(text, meta) {
        const heading = text.match(/^# (.+)$/m)
        const body = text.replace(/^# .+$/m, '').trim()
        if (summaryOnly) return { ...meta, title: heading?.[1] || meta.title, summary: meta.summary || body.split('\n')[0] }
        if (article) return renderNotes(body, meta.math ? mathMd : md)
        const excerpt = body.split(/\n\s*\n/)[0]
        return {
          ...meta,
          title: heading?.[1] || meta.title,
          html: id.endsWith('/content/cv.md') ? renderCv(body) : md.render(body),
          preview: md.render(meta.summary || excerpt),
        }
      }
      // Shared course text only needs to be compiled and downloaded once.
      if (article && !chinese?.trim()) {
        const body = JSON.stringify(render(en, fields))
        return { code: 'const body = ' + body + '; export default { en: body, zh: body }', map: null }
      }
      const entry = {
        edited: dates.get(id.split('/content/').at(-1).replace(/\.md(?:\?summary)?$/, '')),
        en: render(en, fields),
        zh: render(chinese?.trim() || en, { ...fields, ...zh }),
      }
      return { code: 'export default ' + JSON.stringify(entry), map: null }
    },
  }
}

export default defineConfig({
  base,
  define: {
    // Only include the coordinate pairs in the lazy-loaded map bundle.
    __REGION_CENTERS__: JSON.stringify(Object.fromEntries(
      regions.map(({ cca2, latlng: [lat, lon] }) => [cca2, [lon, lat]]),
    )),
  },
  plugins: [
    contentPlugin(), vue(),
    // Keep the reader, fonts and worker local. No PDF code runs during prerendering.
    viteStaticCopy({
      targets: ['cmaps', 'standard_fonts', 'iccs', 'wasm', 'legacy/build/pdf.min.mjs',
        'legacy/build/pdf.worker.min.mjs', 'LICENSE'].map(file => ({
        src: 'node_modules/pdfjs-dist/' + file, dest: 'pdfjs',
      })),
    }),
  ],
  ssgOptions: {
    dirStyle: 'nested', script: 'defer',
    includedRoutes(paths, routes) {
      // Give the counter the same published page keys as Vue, excluding indexes.
      const keys = routes.map(route => route.name)
        .filter(key => !['index', 'projects', 'publications'].includes(key))
      writeFileSync('dist/visitor-pages.json', JSON.stringify(keys))
      mkdirSync('dist/visitor-regions', { recursive: true })
      for (const { cca2 } of regions) writeFileSync('dist/visitor-regions/' + cca2 + '.json', regionMap(cca2))
      return paths
    },
  },
})
