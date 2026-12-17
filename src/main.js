import { h } from 'vue'
import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import Page from './Page.vue'
import { pages } from './content'
import { trackVisitors } from './visitors'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/source-serif-4'
import './style.css'

function analytics({ isClient, router }) {
  if (!isClient) return
  trackVisitors(router)
  const id = import.meta.env.VITE_GA_ID
  if (!import.meta.env.PROD || !/^G-[A-Z0-9]+$/.test(id) || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return
  const script = document.createElement('script')
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
  script.async = true
  document.head.append(script)
  window.dataLayer = window.dataLayer || []
  function gtag() { window.dataLayer.push(arguments) }
  gtag('js', new Date())
  gtag('config', id, { send_page_view: false })
  router.afterEach((to, from, failure) => {
    if (!failure && (!from.name || from.path !== to.path)) {
      gtag('event', 'page_view', { page_location: window.location.href })
    }
  })
}

export const createApp = ViteSSG(App, {
  base: import.meta.env.BASE_URL,
  routes: pages.map(({ key, path, load }) => ({
    name: key, path,
    component: load ? async () => {
      const body = await load()
      return { render: () => h(Page, { body }) }
    } : Page,
  })),
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.path === from.path && !to.hash) return false
    if (to.hash) return { el: to.hash, top: 110 }
    return { top: 0 }
  },
}, analytics)
