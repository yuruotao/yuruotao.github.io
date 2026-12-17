<script setup>
import { computed, onMounted, onUnmounted, ref, shallowRef, watch } from 'vue'
import { asset, useContent } from '../content'

const props = defineProps({ paper: Object })
const { t } = useContent()
const selected = ref('manuscript')
const src = computed(() => asset(props.paper[selected.value]))
const paperVersion = computed(() => {
  if (selected.value === 'si') {
    if (props.paper.appendix) return t('Article appendix', '论文附录')
    if (props.paper.authorSi) return t('Author-supplied supplement', '作者提供的补充材料')
    return t('Supplementary information', '补充材料')
  }
  if (props.paper.version === 'final') return t('Final author manuscript', '作者定稿')
  if (props.paper.version === 'online') return t('Online-first article', '网络首发版')
  return t('Published article', '正式发表版本')
})

const reader = ref(null)
const surface = ref(null)
const active = ref(false)
const page = ref(1)
const zoom = ref(1)
const width = ref(0)
const pdf = shallowRef(null)
const error = ref(false)
const pending = ref(true)
const count = computed(() => pdf.value?.numPages || 0)

let observer, resize, timer, lib
onMounted(() => {
  // A reader below a long abstract should not download the paper until approached.
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      active.value = true
      observer.disconnect()
    }, { rootMargin: '350px' })
    observer.observe(reader.value)
  } else active.value = true
  resize = new ResizeObserver(([entry]) => {
    const next = Math.floor(entry.contentRect.width)
    clearTimeout(timer)
    timer = setTimeout(() => { width.value = next }, 100)
  })
  resize.observe(surface.value)
})
onUnmounted(() => {
  clearTimeout(timer)
  resize?.disconnect()
  observer?.disconnect()
})

watch([src, active], async ([url, visible], _, onCleanup) => {
  if (!visible) return
  let stopped = false
  let task
  onCleanup(() => {
    stopped = true
    task?.destroy()
  })
  pdf.value = null
  page.value = 1
  zoom.value = 1
  pending.value = true
  error.value = false
  surface.value.replaceChildren()
  try {
    const base = new URL(asset('/pdfjs/'), document.baseURI).href
    lib = await import(/* @vite-ignore */ base + 'pdf.min.mjs')
    if (stopped) return
    lib.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.mjs'
    task = lib.getDocument({
      url, cMapUrl: base + 'cmaps/', cMapPacked: true,
      standardFontDataUrl: base + 'standard_fonts/', wasmUrl: base + 'wasm/',
      iccUrl: base + 'iccs/', isEvalSupported: false,
    })
    const doc = await task.promise
    if (!stopped) pdf.value = doc
  } catch {
    if (!stopped) { error.value = true; pending.value = false }
  }
})

watch([pdf, page, zoom, width], async ([doc, number, factor, size], _, onCleanup) => {
  if (!doc || !size) return
  let stopped = false
  let paint, layer
  onCleanup(() => {
    stopped = true
    paint?.cancel()
    layer?.cancel()
  })
  pending.value = true
  error.value = false
  try {
    const sheet = await doc.getPage(number)
    if (stopped) return
    const scale = size * factor / sheet.getViewport({ scale: 1 }).width
    const viewport = sheet.getViewport({ scale })
    const ratio = Math.min(window.devicePixelRatio || 1, 2, 3200 / viewport.height)
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(viewport.width * ratio)
    canvas.height = Math.round(viewport.height * ratio)
    canvas.setAttribute('aria-hidden', 'true')
    const frame = document.createElement('div')
    frame.className = 'pdf-sheet'
    frame.style.width = viewport.width + 'px'
    frame.style.setProperty('--total-scale-factor', String(scale))
    const text = document.createElement('div')
    text.className = 'pdf-text'
    frame.append(canvas, text)
    paint = sheet.render({ canvas, viewport, transform: [ratio, 0, 0, ratio, 0, 0] })
    await paint.promise
    if (stopped) return
    surface.value.replaceChildren(frame)
    surface.value.scrollTo(0, 0)
    pending.value = false
    // A scanned or unextractable text layer should never hide a readable page.
    layer = new lib.TextLayer({ textContentSource: sheet.streamTextContent(), container: text, viewport })
    await layer.render().catch(() => text.remove())
  } catch {
    if (!stopped && pending.value) { error.value = true; pending.value = false }
  }
})

function goTo(event) {
  page.value = Math.max(1, Math.min(count.value, Math.round(Number(event.target.value)) || 1))
  event.target.value = page.value
}
</script>

<template>
  <section id="reader" ref="reader" :aria-label="t('PDF reader','PDF 阅读器')">
    <div class="pdf-head">
      <div class="pdf-choices" role="group" :aria-label="t('Choose a document','选择文档')">
        <button :aria-pressed="selected === 'manuscript'" @click="selected = 'manuscript'">{{ t('Manuscript','论文正文') }}</button>
        <button v-if="paper.si" :aria-pressed="selected === 'si'" @click="selected = 'si'">
          {{ paper.appendix ? t('Appendix','附录') : t('Supplementary information (SI)','补充材料（SI）') }}
        </button>
      </div>
      <div class="pdf-links">
        <a class="link" :href="src" target="_blank" rel="noopener">{{ t('Open PDF','打开 PDF') }} ↗</a>
        <a class="link" :href="src" :download="paper.slug + '-' + selected + '.pdf'">{{ t('Download','下载') }} ↓</a>
      </div>
    </div>
    <div class="pdf-bar">
      <span class="version">{{ paperVersion }}</span>
      <div class="pdf-buttons">
        <button :aria-label="t('Previous page','上一页')" :disabled="page <= 1" @click="page--">←</button>
        <input type="number" :aria-label="t('Page number','页码')" :value="page" min="1" :max="count"
          :disabled="!count" @change="goTo" @keydown.enter="$event.target.blur()">
        <span aria-live="polite">/ {{ count || '…' }}</span>
        <button :aria-label="t('Next page','下一页')" :disabled="page >= count" @click="page++">→</button>
      </div>
      <div class="pdf-buttons">
        <button :aria-label="t('Zoom out','缩小')" :disabled="zoom <= 1" @click="zoom -= .25">−</button>
        <button :title="t('Fit width','适合宽度')" @click="zoom = 1">{{ zoom * 100 }}%</button>
        <button :aria-label="t('Zoom in','放大')" :disabled="zoom >= 3" @click="zoom += .25">+</button>
      </div>
    </div>
    <div class="pdf-stage">
      <div ref="surface" class="pdf-surface" tabindex="0" :aria-label="paperVersion" :aria-busy="pending" :hidden="error" role="region"></div>
      <p v-if="pending" class="pdf-message" role="status">{{ t('Loading page…','正在加载…') }}</p>
      <p v-if="error" class="pdf-message" role="alert">
        {{ t('Preview unavailable.','暂时无法预览。') }}
        <a :href="src" target="_blank" rel="noopener" class="link">{{ t('Open PDF','打开 PDF') }} ↗</a>
      </p>
    </div>
  </section>
</template>

<style>
#reader { margin: 3rem 0 0; scroll-margin-top: 120px }
.pdf-head,.pdf-choices,.pdf-links,.pdf-bar,.pdf-buttons { display: flex; align-items: center; gap: .95rem }
.pdf-head,.pdf-bar { justify-content: space-between; flex-wrap: wrap }
.pdf-head { margin-bottom: .9rem; font-size: .94rem }
.pdf-choices { gap: 1.35rem; font-weight: 650; color: var(--muted) }
.pdf-choices button { padding: .5em 0; border-bottom: 2px solid transparent }
.pdf-choices button[aria-pressed=true] { border-color: var(--accent); color: var(--accent) }
.pdf-bar { font-size: .89rem; padding: .6rem 1rem; background: var(--surface); border: 1px solid var(--line); border-radius: 6px 6px 0 0 }
.pdf-buttons { gap: .35rem; font-variant-numeric: tabular-nums }
.pdf-buttons button { min-width: 32px; min-height: 34px; font-size: 1.12rem }
.pdf-buttons button[title] { font-size: .88rem; min-width: 45px }
.pdf-buttons button:disabled { opacity: .35; cursor: default }
.pdf-buttons input { appearance: textfield; width: 3.1rem; text-align: center; border: 1px solid var(--line); background: var(--bg); border-radius: 3px; padding: 3px; color: var(--ink); font: inherit }
.pdf-buttons input::-webkit-inner-spin-button { appearance: none }
.pdf-stage { position: relative; min-height: min(78vh, 110vw); background: var(--surface); border: 1px solid var(--line); border-top: none }
.pdf-message { top: 2rem; position: absolute; left: 50%; transform: translateX(-50%); padding: .6em 1em; background: var(--bg); border-radius: 5px; text-align: center }
.pdf-surface { overflow: auto; max-height: 78vh; min-height: 260px }
.pdf-sheet { position: relative; background: white; color-scheme: light }
.pdf-sheet canvas { width: 100%; display: block }
.pdf-text { position: absolute; inset: 0; overflow: hidden; line-height: 1; text-size-adjust: none;
  --min-font-size: 1; --text-scale-factor: calc(var(--total-scale-factor) * var(--min-font-size)) }
.pdf-text :is(span,br) { color: transparent; position: absolute; white-space: pre; cursor: text; transform-origin: 0 0;
  font-size: calc(var(--text-scale-factor) * var(--font-height, 0px));
  transform: rotate(var(--rotate, 0deg)) scaleX(var(--scale-x, 1)) scale(calc(1 / var(--min-font-size))) }
.pdf-text .markedContent { display: contents }
.pdf-text ::selection { background: rgb(72 137 224 / .32) }
@media (max-width: 690px) {
  .pdf-choices { font-size: .88rem; gap: 1rem }
  .pdf-bar { padding: .45rem; gap: .5rem }
  .pdf-buttons { gap: .2rem }
  .pdf-bar .version { width: 100%; color: var(--muted); font-size: .81rem }
}
@media print { .pdf-stage,.pdf-bar { display: none } }
</style>
