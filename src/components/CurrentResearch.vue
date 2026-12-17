<script setup>
import { computed, nextTick, ref } from 'vue'
import { asset, useContent } from '../content'

defineProps({ heading: String })
const { language, t } = useContent()
// Homepage-only summaries stay outside the project and publication routes.
const files = import.meta.glob('../../content/research/*.md', { eager: true, import: 'default' })
const items = computed(() => Object.entries(files)
  .map(([key, item]) => ({ key, ...item[language.value] }))
  .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.key.localeCompare(b.key)))

const viewer = ref(null)
const selected = ref(null)
const actualSize = ref(false)

async function showFigure(item) {
  selected.value = item
  actualSize.value = false
  await nextTick()
  viewer.value.showModal()
}
</script>

<template>
  <section v-if="items.length" id="current-research" class="band" aria-labelledby="research-heading">
    <div class="section-heading"><h2 id="research-heading">{{ heading }}</h2></div>
    <div class="studies">
      <article v-for="item in items" :key="item.key">
        <button v-if="item.toc" class="thumbnail" aria-haspopup="dialog"
                :aria-label="t('Enlarge figure for ', '放大图片 · ') + item.title"
                @click="showFigure(item)">
          <img :src="asset(item.toc)" :alt="item.tocAlt || item.title" loading="lazy" decoding="async">
        </button>
        <h3>{{ item.title }}</h3>
        <div class="prose" v-html="item.html"></div>
      </article>
    </div>
    <dialog ref="viewer" aria-labelledby="figure-title" @click.self="viewer.close()" @close="selected = null">
      <template v-if="selected">
        <div class="tools">
          <strong id="figure-title">{{ selected.title }}</strong>
          <button @click="actualSize = !actualSize">
            {{ actualSize ? t('Fit image', '适应窗口') : t('Actual size', '原始大小') }}
          </button>
          <button class="close" :aria-label="t('Close', '关闭')" @click="viewer.close()">×</button>
        </div>
        <div class="figure" :class="{ enlarged: actualSize }" tabindex="0">
          <img :src="asset(selected.toc)" :alt="selected.tocAlt || selected.title">
        </div>
      </template>
    </dialog>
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
.thumbnail {
  display: block;
  width: 100%;
  aspect-ratio: 1.05;
  padding: 8px;
  border: 1px solid var(--line);
  border-radius: 5px;
  background: white;
  margin-bottom: 1.2rem;
  cursor: zoom-in;
}
.thumbnail:hover { border-color: var(--accent) }
.thumbnail img { width: 100%; height: 100%; object-fit: contain }
dialog {
  padding: 0;
  max-width: 94vw;
  max-height: 94dvh;
  border: 0;
  border-radius: 6px;
  background: var(--bg);
  color: var(--ink);
}
dialog::backdrop { background: rgb(0 0 0 / .72) }
.tools { display: flex; align-items: center; gap: 1rem; padding: 6px 12px 6px 16px; font-size: .92rem }
.tools strong { margin-right: auto; line-height: 1.3 }
.tools button { white-space: nowrap; min-height: 40px; color: var(--accent) }
.close { font-size: 1.7rem; line-height: 1; min-width: 36px }
.figure { overflow: auto; max-height: 80dvh; padding: 10px; background: white; overscroll-behavior: contain }
.figure img { max-height: calc(80dvh - 20px); object-fit: contain; margin: auto }
.figure.enlarged img { max-height: none; max-width: none }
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
  .thumbnail { margin-bottom: 1rem }
  .studies .prose { font-size: 1rem }
}
</style>
