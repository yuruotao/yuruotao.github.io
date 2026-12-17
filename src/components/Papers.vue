<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useContent } from '../content'
import Authors from './Authors.vue'
import Tags from './Tags.vue'
import Graphic from './Graphic.vue'

const props = defineProps({ items: Array, archive: Boolean })
const { t, site } = useContent()
const route = useRoute()
const years = computed(() => [...new Set(props.items.map(p => p.year).filter(Boolean).map(String))])
const keywords = computed(() => [...new Set([
  ...Object.keys(site.value.publications.topics),
  ...props.items.flatMap(p => p.keywords || []),
])])
const filters = computed(() => [
  { key: 'year', label: t('Year','年份'), all: t('All years','全部年份'), values: years.value },
  { key: 'keyword', label: t('Keyword','关键词'), all: t('All keywords','全部关键词'), values: keywords.value },
])
const filtered = computed(() => {
  if (!props.archive) return props.items
  const { year, keyword } = route.query
  return props.items.filter(p => (!year || String(p.year) === year) && (!keyword || p.keywords?.includes(keyword)))
})
function listedFirst(paper) {
  const first = paper.authors?.split(',')[0].replace(/[†‡*\s]+$/u, '').trim()
  return first ? first === site.value.publications.author : paper.role === 'first'
}

const stats = computed(() => {
  const papers = filtered.value
  const first = papers.filter(listedFirst)
  const shared = papers.filter(p => p.role === 'co-first')
  const leading = new Set([...first, ...shared])
  return [
    { label: t('First author','第一作者'), count: first.length },
    { label: t('Co-first author','共同第一作者'), count: shared.length },
    { label: t('Contributed','参与作者'), count: papers.length - leading.size },
    { label: t('Total','总计'), count: papers.length },
  ]
})
</script>

<template>
  <div class="papers">
    <template v-if="archive">
      <dl class="stats" aria-live="polite" aria-atomic="true">
        <div v-for="stat in stats" :key="stat.label"><dt>{{ stat.label }}</dt><dd>{{ stat.count }}</dd></div>
      </dl>
      <div v-for="filter in filters" :key="filter.key" class="options" role="group" :aria-label="filter.label">
        <button v-for="value in ['', ...filter.values]" :key="value"
          :aria-pressed="(route.query[filter.key] || '') === value"
          @click="$router.replace({ query: { ...route.query, [filter.key]: value || undefined } })">
          {{ value ? t(value, site.publications.topics[value] || value) : filter.all }}
        </button>
      </div>
      <p class="matches" aria-live="polite">
        {{ t('Showing ' + filtered.length + ' of ' + items.length, '显示 ' + filtered.length + ' 篇，共 ' + items.length + ' 篇') }}
        <RouterLink v-if="route.query.year || route.query.keyword" class="link" to="/publications/">{{ t('Clear filters','清除筛选') }} ×</RouterLink>
      </p>
    </template>
    <article v-for="p in filtered" :key="p.key" :id="p.slug" class="paper">
      <RouterLink class="thumbnail" :to="p.path" :aria-label="p.title"><Graphic :item="p"/></RouterLink>
      <div>
        <div class="venue">{{ [p.year, p.journal, p.citation, p.status].filter(Boolean).join(' · ') }}</div>
        <h3><RouterLink :to="p.path">{{ p.title }} <span>↗</span></RouterLink></h3>
        <Authors :names="p.authors"/>
        <div class="prose" v-html="p.preview"></div>
        <div class="paper-links">
          <Tags :item="p"/>
          <div v-if="archive" class="paper-actions">
            <RouterLink v-if="p.manuscript" class="link" :to="p.path + '#reader'">{{ p.appendix ? t('Paper & appendix','正文与附录') : p.si ? t('Paper & SI','正文与补充材料') : t('Paper','正文') }} ↓</RouterLink>
            <a v-if="p.url" class="link" :href="p.url">{{ t('Publisher','出版页面') }} ↗</a>
          </div>
        </div>
      </div>
    </article>
    <p v-if="!filtered.length">{{ t('No papers match this selection.','没有符合这些条件的论文。') }}</p>
  </div>
</template>
