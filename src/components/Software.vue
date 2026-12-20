<script setup>
import { asset, useContent } from '../content'
import InstrumentTrace from './InstrumentTrace.vue'

defineProps({ items: Array, guides: Object })
const { t, language } = useContent()
</script>

<template>
  <div class="software">
    <nav :aria-label="t('Applications', '软件目录')">
      <RouterLink v-for="item in items" :key="item.slug" :to="{ hash: '#' + item.slug }">
        {{ item.title }} <span aria-hidden="true">↓</span>
      </RouterLink>
    </nav>
    <section v-for="item in items" :id="item.slug" :key="item.slug" :aria-labelledby="item.slug + '-title'">
      <div class="overview">
        <div>
          <p v-if="item.category" class="venue">{{ item.category }}</p>
          <h2 :id="item.slug + '-title'">{{ item.title }}</h2>
          <div class="prose"><p>{{ item.summary }}</p></div>
          <div class="release" v-if="item.download">
            <a :href="asset(item.download)" class="link" target="_blank" rel="noopener"
               :aria-label="t('Download ' + item.title + ' from Google Drive', '从 Google 云端硬盘下载 ' + item.title)">
              {{ t('Download on Google Drive', '从 Google 云端硬盘下载') }} ↗
            </a>
            <span>{{ ['ZIP', item.size].filter(Boolean).join(' · ') }}</span>
          </div>
          <p v-else class="release">{{ t('Download pending', '暂未提供下载') }}</p>
        </div>
        <InstrumentTrace v-if="item.trace" :type="item.trace" :title="item.title"/>
        <img v-else-if="item.image" :src="asset(item.image)" :alt="item.imageAlt || item.title" loading="lazy">
      </div>
      <details v-if="guides[item.slug][language].html || item.guide">
        <summary>
          {{ t('How to use ', '使用说明 · ') }}{{ item.title }}
          <span v-if="item.guide">{{ t('with annotated guide', '附操作图') }}</span>
        </summary>
        <div class="guide" :class="{ illustrated: item.guide }">
          <div class="prose" v-html="guides[item.slug][language].html"></div>
          <a v-if="item.guide" class="link" :href="asset(item.guide)" target="_blank" rel="noopener">
            <img :src="asset(item.guide)" :alt="item.guideAlt || item.title" loading="lazy">
            {{ t('Open full-size guide (Chinese)', '查看高清操作图') }} ↗
          </a>
        </div>
      </details>
    </section>
  </div>
</template>

<style scoped>
nav { border-block: 1px solid var(--line); padding: 14px 0; justify-content: flex-start; gap: 12px 2rem; flex-wrap: wrap }
nav a, summary { color: var(--accent); font-size: .94rem; font-weight: 650 }
nav a:hover, summary:hover { color: var(--ink) }
nav span { margin-left: .2rem }
section { padding: 2.6rem 0; scroll-margin-top: 105px }
section + section { border-top: 1px solid var(--line) }
section:last-child { padding-bottom: 0 }
.overview { display: grid; gap: 1.25rem 6%; align-items: center }
.overview:has(> :nth-child(2)) { grid-template-columns: repeat(2, minmax(0, 1fr)) }
.overview h2 { margin: 0 0 .37em }
.release { margin-top: 1rem; display: flex; flex-wrap: wrap; gap: .25rem .8rem; align-items: baseline; font-size: .85rem; color: var(--muted) }
.release a { font-size: .9rem }
.overview > img { max-height: 245px; margin: auto }
summary { display: flex; flex-wrap: wrap; align-items: center; gap: 4px .65rem; margin-top: 1rem; width: fit-content; padding-block: 4px; cursor: pointer; list-style: none }
summary::-webkit-details-marker { display: none }
summary::before { content: '+'; font-size: 1.28rem; font-weight: 400; line-height: 1 }
details[open] summary::before { content: '−' }
summary span { color: var(--muted); font-size: .82rem; font-weight: 450 }
.guide { margin-top: 1rem; font-size: .96rem }
.guide :deep(ol) { margin-bottom: 0 }
.guide :deep(ol:first-child) { margin-top: 0 }
.guide :deep(li::marker) { font-weight: 650 }
.illustrated { display: grid; grid-template-columns: 1.1fr 1fr; align-items: start; gap: 1.2rem 5% }
.guide img { border: 1px solid var(--line); border-radius: 4px; margin-bottom: .6rem; cursor: zoom-in }
.guide a { font-size: .86rem; text-align: center }
@media (max-width: 730px) {
  .overview:has(> :nth-child(2)), .illustrated { grid-template-columns: 100% }
  section { padding: 2rem 0 }
  nav { column-gap: 1.15rem }
  nav a { font-size: .88rem }
}
</style>
