<script setup>
import { computed, ref } from 'vue'
import { useContent } from '../content'
const props = defineProps({ page: Object })
const { t } = useContent()
const query = ref('')
const filter = ref('')
const years = ref('')
const courses = computed(() => props.page.collection === 'courses')
const options = computed(() => [...new Set(props.page.items.map(p => p.category))])
const dates = computed(() => [...new Set(props.page.items.map(p => p.year).filter(Boolean))])
const visible = computed(() => props.page.items.filter(p =>
  (!filter.value || p.category === filter.value) && (!years.value || p.year === years.value) &&
  [p.title,p.summary,p.category,p.slug,p.searchText,label(p.category)].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())))
const grouped = computed(() => options.value.map(category => ({
  category, items: visible.value.filter(x => x.category === category),
})).filter(g => g.items.length))
const label = key => t(key, props.page.categories?.[key] || key)
</script>
<template>
  <div class="collection">
    <div class="library-search">
      <strong aria-live="polite">{{ visible.length }} {{ courses ? t('courses','门课程') : t('reports','篇报告') }}</strong>
      <input type="search" v-model="query" :placeholder="t('Search titles and topics','搜索标题和主题')" :aria-label="t('Search collection','搜索')">
    </div>
    <div v-if="dates.length" class="options">
      <button v-for="y in ['', ...dates]" :key="y" :aria-pressed="years === y" @click="years = y">{{ y || t('All years','全部年份') }}</button>
    </div>
    <div class="options">
      <button v-for="c in ['', ...options]" :key="c" :aria-pressed="filter === c" @click="filter = c">{{ c ? label(c) : t('All categories','全部分类') }}</button>
    </div>
    <section v-for="group in grouped" :key="group.category">
      <h2>{{ label(group.category) }}</h2>
      <RouterLink class="entry" :class="{ dated: item.year }" v-for="item in group.items" :key="item.key" :to="item.path">
        <span v-if="item.year" class="entry-year">{{ item.year }}</span>
        <div><h3>{{ item.title }}</h3><p>{{ item.summary }}</p></div><span class="entry-arrow" aria-hidden="true">↗</span>
      </RouterLink>
    </section>
    <p v-if="!visible.length">{{ t('No matches. Try a different filter or search term.','没有匹配项，请调整筛选条件。') }}</p>
  </div>
</template>
