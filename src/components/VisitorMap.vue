<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'
import { pages } from '../content'
import { totals, unavailable, refreshVisitors } from '../visitors'

const props = defineProps({ zh: Boolean })
const countries = feature(world, world.objects.countries)
const projection = geoNaturalEarth1().fitExtent([[10, 8], [510, 240]], countries)
const path = geoPath(projection)
const land = countries.features.map(f => path(f))
const centers = __REGION_CENTERS__
const locale = computed(() => props.zh ? 'zh-CN' : 'en')
const number = n => n == null ? '—' : n.toLocaleString(locale.value)
const topPage = computed(() => {
  const top = totals.value?.topPage
  if (!Number.isSafeInteger(top?.views) || top.views < 1) return null
  const page = pages.find(entry => entry.key === top.key)
  if (!page) return null
  const title = page.data[props.zh ? 'zh' : 'en'].title || page.data.en.title || page.slug
  return { path: page.path, title, views: top.views }
})
const selected = ref('')
const places = computed(() => {
  const names = new Intl.DisplayNames([locale.value], { type: 'region' })
  return (totals.value?.places ?? []).flatMap(({ code, count }) => {
    if (!centers[code] || !/^[A-Z]{2}$/.test(code)) return []
    const name = names.of(code) || code
    const label = props.zh ? name + ' · ' + number(count) + ' 位访客'
      : name + ' · ' + number(count) + (count === 1 ? ' visitor' : ' visitors')
    return [{ code, label, xy: projection(centers[code]), radius: Math.min(9, 4 + Math.log2(count)) }]
  })
})
const current = computed(() => places.value.find(p => p.code === selected.value) || places.value[0])
const zoom = ref(1)
const offset = ref({ x: 0, y: 0 })
let drag = null
const transform = computed(() => `translate(${260 + offset.value.x} ${124 + offset.value.y}) scale(${zoom.value}) translate(-260 -124)`)
function pan(x, y) {
  const bound = (value, limit) => Math.min(limit, Math.max(-limit, value))
  offset.value = { x: bound(x, 260 * (zoom.value - 1)), y: bound(y, 124 * (zoom.value - 1)) }
}
function choose(code) {
  selected.value = code
  if (current.value && zoom.value > 1) {
    const [x, y] = current.value.xy
    pan((260 - x) * zoom.value, (124 - y) * zoom.value)
  }
}
function changeZoom(n) {
  zoom.value = Math.min(4, Math.max(1, zoom.value + n))
  if (zoom.value === 1) pan(0, 0)
  else choose(current.value?.code || '')
}
function down(e) {
  if (zoom.value === 1) return
  drag = { x: e.clientX, y: e.clientY, start: offset.value }
  e.currentTarget.setPointerCapture(e.pointerId)
}
function move(e) {
  if (!drag) return
  const scale = 520 / e.currentTarget.getBoundingClientRect().width
  pan(drag.start.x + (e.clientX - drag.x) * scale, drag.start.y + (e.clientY - drag.y) * scale)
}

// Refresh an open homepage without recording additional page views.
let timer
onMounted(() => {
  timer = setInterval(() => {
    if (document.visibilityState === 'visible') void refreshVisitors()
  }, 120000)
})
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section class="map-box" :aria-label="zh ? '访客概览' : 'Visitors'">
    <div class="map-heading">
      <span>{{ zh ? '访客概览' : 'Visitors' }}</span>
      <span class="map-period">{{ zh ? '过去 30 天' : 'Last 30 days' }}</span>
    </div>
    <div class="visitor-totals" aria-live="polite" :aria-busy="!totals && !unavailable">
      <div><strong>{{ number(totals?.users) }}</strong>{{ zh ? '独立访客' : 'Unique visitors' }}</div>
      <div><strong>{{ number(totals?.views) }}</strong>{{ zh ? '页面浏览量' : 'Page views' }}</div>
      <div><strong>{{ number(totals?.mobile) }}</strong>{{ zh ? '移动端访客' : 'Mobile visitors' }}</div>
    </div>
    <div class="most-viewed" aria-live="polite" :aria-busy="!totals && !unavailable">
      <div>
        <span>{{ zh ? '浏览量最高的页面' : 'Most viewed page' }}</span>
        <span v-if="topPage">{{ number(topPage.views) }} {{ zh ? '次浏览' : topPage.views === 1 ? 'view' : 'views' }}</span>
      </div>
      <RouterLink v-if="topPage" :to="topPage.path">
        {{ topPage.title }} <span aria-hidden="true">→</span>
      </RouterLink>
      <span v-else-if="totals">{{ zh ? '暂未记录单页浏览量' : 'No individual page views recorded yet' }}</span>
      <span v-else>—</span>
    </div>
    <svg viewBox="0 0 520 248" class="world-map" :class="{ zoomed: zoom > 1 }"
      :aria-label="zh ? '按国家或地区查看访客' : 'Visitors by country or region'"
      @pointerdown="down" @pointermove="move" @lostpointercapture="drag = null">
      <g :transform="transform">
        <path v-for="(d, i) in land" :key="i" :d="d" class="country" />
        <g v-for="p in places" :key="p.code" :transform="`translate(${p.xy[0]} ${p.xy[1]}) scale(${1 / zoom})`"
          class="map-marker" role="button" tabindex="0" :aria-label="p.label" :aria-pressed="current?.code === p.code"
          @pointerdown.stop @click="choose(p.code)" @keydown.enter="choose(p.code)" @keydown.space.prevent="choose(p.code)">
          <title>{{ p.label }}</title>
          <circle r="13" fill="transparent"/>
          <circle :r="p.radius + 5" class="marker-halo"/>
          <circle :r="p.radius" class="marker-core"/>
        </g>
      </g>
    </svg>
    <div class="map-caption">
      <div v-if="unavailable" role="status">
        {{ totals ? (zh ? '刷新失败' : 'Update failed') : (zh ? '暂时无法获取数据' : 'Couldn’t load visits') }}
        <button class="link" @click="refreshVisitors()">{{ zh ? '重试' : 'Retry' }}</button>
      </div>
      <span v-else-if="!totals" role="status">{{ zh ? '正在加载…' : 'Loading visits…' }}</span>
      <span v-else-if="!current">{{ zh ? '暂无地区数据' : 'No locations yet' }}</span>
      <span v-else-if="places.length === 1">{{ current.label }}</span>
      <select v-else :value="current.code" @change="choose($event.target.value)"
        :aria-label="zh ? '国家或地区' : 'Country or region'">
        <option v-for="p in places" :key="p.code" :value="p.code">{{ p.label }}</option>
      </select>
      <div class="map-controls">
        <button @click="changeZoom(-.5)" :disabled="zoom === 1" :aria-label="zh ? '缩小' : 'Zoom out'">−</button>
        <button @click="changeZoom(.5)" :disabled="zoom === 4" :aria-label="zh ? '放大' : 'Zoom in'">+</button>
      </div>
    </div>
    <details class="map-info">
      <summary>{{ zh ? '统计方式' : 'How visits are counted' }}</summary>
      <p v-if="zh">独立访客按浏览器估算。本站使用每 30 天更新的随机标识，统计浏览量和移动端访客。地图按最近一次访问的国家或地区汇总。计数器不保存 IP 地址或精确位置，并尊重浏览器的隐私信号。</p>
      <p v-else>Visitors are estimated using a random browser ID that resets every 30 days. Repeat visits add page views. The map shows the latest country or region for each browser. The counter honors privacy signals and stores no IP addresses or precise locations.</p>
      <p v-if="zh">单页排名按过去 30 天的浏览量计算，不含首页、项目总览和论文总览。系统按天汇总每个页面的浏览量，不记录个人浏览历史。</p>
      <p v-else>The ranking counts views over the last 30 days, excluding the homepage and the Projects and Publications indexes. Daily counts are stored separately from visitor IDs.</p>
      <a href="https://github.com/mledoze/countries" rel="noopener" target="_blank">{{ zh ? '地区坐标' : 'Region coordinates' }} · mledoze</a>
      · <a href="https://opendatacommons.org/licenses/odbl/1-0/" rel="noopener" target="_blank">ODbL</a>
    </details>
  </section>
</template>
