<script setup>
import { provide, ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import { pages } from './content'

const route = useRoute()
const lang = ref(import.meta.env.SSR ? 'en' : localStorage.getItem('site-lang') === 'zh' ? 'zh' : 'en')
const theme = ref(import.meta.env.SSR ? 'light' : document.documentElement.dataset.theme)
provide('language', lang)
const labels = computed(() => Object.fromEntries(pages.map(p => [p.key, p.data[lang.value]])))
const nav = ['projects', 'cv', 'publications', 'contact']
const name = computed(() => labels.value.index.title)
const current = computed(() => String(route.name).split('/')[0])
useHead(() => ({
  title: current.value === 'index' ? name.value : [labels.value[route.name]?.title, name.value].filter(Boolean).join(' — '),
  htmlAttrs: { lang: lang.value === 'zh' ? 'zh-CN' : 'en' },
}))
watch(lang, value => localStorage.setItem('site-lang', value))
watch(theme, value => {
  localStorage.setItem('site-theme', value)
  document.documentElement.dataset.theme = value
})
function top() { window.scrollTo({ top: 0, behavior: 'smooth' }) }
</script>

<template>
  <header class="header">
    <div class="wrap bar">
      <RouterLink class="brand" to="/">
        <span class="brand-mark" aria-hidden="true"></span>{{ name }}
      </RouterLink>
      <nav>
        <RouterLink v-for="key in nav" :key="key" :to="'/' + key + '/'" :class="{active: current === key}">
          {{ labels[key].nav || labels[key].title }}
        </RouterLink>
      </nav>
      <div class="preferences">
        <button @click="lang = lang === 'en' ? 'zh' : 'en'">{{ lang === 'en' ? '中文' : 'EN' }}</button>
        <button @click="theme = theme === 'light' ? 'dark' : 'light'" :aria-label="lang === 'en' ? 'Toggle theme' : '切换主题'">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
            <path v-if="theme === 'light'" d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>
            <g v-else><circle cx="12" cy="12" r="4"/><path v-for="n in 8" :key="n" d="M12 2v2" :transform="'rotate(' + n*45 + ' 12 12)'"/></g>
          </svg>
        </button>
      </div>
    </div>
  </header>
  <RouterView :key="route.name"/>
  <footer class="wrap">
    <span>© {{ new Date().getFullYear() }} {{ name }}</span>
    <RouterLink to="/cv/">{{ labels.cv.nav }}</RouterLink>
    <RouterLink to="/contact/">{{ labels.contact.title }}</RouterLink>
    <button @click="top">{{ lang === 'en' ? 'Back to top' : '返回顶部' }} ↑</button>
  </footer>
</template>
