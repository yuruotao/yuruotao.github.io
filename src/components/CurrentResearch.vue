<script setup>
import { computed } from 'vue'
import { asset, useContent } from '../content'

defineProps({ heading: String })
const { language } = useContent()
// Homepage-only summaries stay outside the project and publication routes.
const files = import.meta.glob('../../content/research/*.md', { eager: true, import: 'default' })
const items = computed(() => Object.entries(files)
  .map(([key, item]) => ({ key, ...item[language.value] }))
  .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.key.localeCompare(b.key)))
</script>

<template>
  <section v-if="items.length" id="current-research" class="band" aria-labelledby="research-heading">
    <div class="section-heading"><h2 id="research-heading">{{ heading }}</h2></div>
    <div class="studies">
      <article v-for="item in items" :key="item.key">
        <img v-if="item.toc" :src="asset(item.toc)" :alt="item.tocAlt || ''" width="400" height="224" loading="lazy">
        <h3>{{ item.title }}</h3>
        <div class="prose" v-html="item.html"></div>
      </article>
    </div>
  </section>
</template>

<style scoped>
#current-research { scroll-margin-top: 105px }
.studies {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  column-gap: clamp(18px, 2vw, 26px);
  row-gap: 2rem;
}
.studies article { min-width: 0 }
.studies img {
  width: 100%;
  height: auto;
  aspect-ratio: 400 / 224;
  object-fit: contain;
  border-radius: 5px;
  background: var(--surface);
  margin-bottom: 1.2rem;
}
.studies h3 { font-size: 1.45rem; margin-bottom: .65rem; text-wrap: balance }
.studies .prose { font-size: .94rem; line-height: 1.6 }
@media (min-width: 601px) {
  @supports (grid-template-rows: subgrid) {
    .studies article { display: grid; grid-row: span 3; grid-template-rows: subgrid; row-gap: 0 }
    .studies h3 { grid-row: 2 }
    .studies .prose { grid-row: 3 }
  }
}
@media (max-width: 1050px) {
  .studies { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 5% }
}
@media (max-width: 600px) {
  .studies { grid-template-columns: minmax(0, 1fr) }
  .studies img { margin-bottom: 1rem }
  .studies .prose { font-size: 1rem }
}
</style>
