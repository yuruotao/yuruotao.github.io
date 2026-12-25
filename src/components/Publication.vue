<script setup>
import { asset, useContent } from '../content'
import Authors from './Authors.vue'
import Tags from './Tags.vue'
import PdfReader from './PdfReader.vue'
import LastEdited from './LastEdited.vue'

defineProps({ paper: Object })
const { site, t } = useContent()
</script>

<template>
  <article class="inner publication">
    <div class="detail-meta">
      <RouterLink class="link" to="/publications/">← {{ site.publications.title }}</RouterLink>
      <LastEdited :date="paper.edited"/>
    </div>
    <div class="venue">{{ [paper.journal, paper.citation, paper.year, paper.status].filter(Boolean).join(' · ') }}</div>
    <h1>{{ paper.title }}</h1>
    <Authors :names="paper.authors"/>
    <div class="paper-links">
      <Tags :item="paper"/>
      <a v-if="paper.url" class="link" :href="paper.url">
        {{ paper.doi ? 'DOI ' + paper.doi : t('Publisher','出版页面') }} ↗
      </a>
    </div>

    <div v-if="paper.summary || paper.toc" class="finding">
      <div v-if="paper.summary">
        <strong>{{ t('Research highlight','研究亮点') }}</strong>
        <p>{{ paper.summary }}</p>
        <a v-if="paper.manuscript" class="link" href="#reader">
          {{ paper.appendix ? t('Read the paper and appendix','阅读正文与附录')
            : paper.si ? t('Read the paper and SI','阅读正文与补充材料') : t('Read the paper','阅读正文') }} ↓
        </a>
      </div>
      <figure v-if="paper.toc">
        <a :href="asset(paper.toc)" target="_blank" rel="noopener">
          <img :src="asset(paper.toc)" :alt="paper.tocAlt || paper.title">
          <figcaption>{{ paper.figure ? t('Figure ', '图 ') + paper.figure : t('Graphical abstract','图文摘要') }} ↗</figcaption>
        </a>
      </figure>
    </div>

    <section v-if="paper.html" class="abstract">
      <h2>{{ t('Abstract','摘要') }}</h2>
      <div class="prose" :lang="paper.abstractLang || 'en'" v-html="paper.html"></div>
    </section>
    <PdfReader v-if="paper.manuscript" :paper="paper"/>
  </article>
</template>

<style scoped>
.publication { max-width: 960px; margin-inline: auto }
.venue { margin: 2.1rem 0 .7rem }
h1 { color: var(--ink); font-size: clamp(1.95rem, 3.6vw, 2.95rem); letter-spacing: -.032em; overflow-wrap: anywhere; text-wrap: balance }
.authors { font-size: 1rem; margin-block: 1rem }
.paper-links { font-size: .9rem; gap: .8rem }
.finding { display: grid; grid-template-columns: 1.12fr 1fr; margin: 2rem 0 2.5rem;
  background: var(--wash); border-radius: 6px; overflow: hidden; border-left: 4px solid var(--accent) }
.finding > div { padding: clamp(1.3rem,3vw,2.25rem); align-self: center }
.finding > :only-child { grid-column: 1 / -1 }
.finding strong { color: var(--accent); font-size: .84rem; letter-spacing: .04em }
.finding p { font: 500 clamp(1.2rem,2vw,1.5rem)/1.45 var(--display); margin: .65rem 0; text-align: justify; hyphens: auto }
.finding .link { display: inline-block; margin-top: .65rem; font-size: .94rem }
figure { display: grid; margin: 0; background: white; min-width: 0 }
figure a { display: flex; flex-direction: column; justify-content: center; padding: 1.15rem; gap: .5rem; color: #53484a }
figure a:hover { color: #b1222b }
figure img { width: 100%; max-height: 310px; object-fit: contain; margin-block: auto }
figcaption { text-align: right; font-size: .82rem; font-weight: 550 }
.abstract h2 { font-size: 2rem; margin-bottom: .7rem }
.abstract .prose { font-size: 1.05rem; line-height: 1.8 }
@media (max-width: 720px) {
  .finding { grid-template-columns: 100%; border-left: 0; border-top: 3px solid var(--accent) }
  .finding img { max-height: 260px }
  .venue { margin-top: 1.5rem }
  .paper-links { overflow-wrap: anywhere }
}
</style>
