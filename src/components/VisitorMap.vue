<script setup>
import { computed, onMounted, ref } from 'vue'
import { geoCentroid, geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'
defineProps({ zh: Boolean })
const countries = feature(world, world.objects.countries)
const projection = geoNaturalEarth1().fitExtent([[10, 8], [510, 240]], countries)
const path = geoPath(projection)
const land = countries.features.map(f => path(f))
const sample = [
  { name: 'Beijing', cn: '北京', coord: [116.4, 39.9], count: 12 },
  { name: 'London', cn: '伦敦', coord: [-0.12, 51.5], count: 5 },
  { name: 'New York', cn: '纽约', coord: [-74, 40.7], count: 8 }
].map(p => ({ ...p, xy: projection(p.coord) }))
const snapshot = ref(null)
const places = computed(() => {
  if (!snapshot.value) return sample
  return snapshot.value.places.flatMap(({id,count}) => {
    const country = countries.features.find(f => Number(f.id) === Number(id))
    if (!country) return []
    const name = country.properties.name
    return [{ name, cn: name, count, xy: projection(geoCentroid(country)) }]
  })
})
onMounted(async () => {
  if (!import.meta.env.HAS_VISITORS) return
  try {
    const res = await fetch(import.meta.env.BASE_URL + 'visitors.json', { cache: 'no-cache' })
    if (!res.ok || !res.headers.get('content-type')?.includes('json')) return
    const data = await res.json()
    if (Number.isInteger(data.users) && Number.isInteger(data.views) && Array.isArray(data.places)) {
      selected.value = null
      snapshot.value = data
    }
  } catch { /* The map stays in preview mode when the snapshot is unavailable. */ }
})
const selected = ref(null)
const zoom = ref(1)
const offset = ref({ x: 0, y: 0 })
let drag = null
const transform = computed(() => `translate(${260 + offset.value.x} ${124 + offset.value.y}) scale(${zoom.value}) translate(-260 -124)`)
function changeZoom(n) {
  zoom.value = Math.min(4, Math.max(1, zoom.value + n))
  if (zoom.value === 1) offset.value = { x: 0, y: 0 }
}
function down(e) {
  if (zoom.value === 1) return
  drag = { x: e.clientX, y: e.clientY, ox: offset.value.x, oy: offset.value.y }
  e.currentTarget.setPointerCapture(e.pointerId)
}
function move(e) {
  if (!drag) return
  const scale = 520 / e.currentTarget.getBoundingClientRect().width
  offset.value = { x: drag.ox + (e.clientX - drag.x) * scale, y: drag.oy + (e.clientY - drag.y) * scale }
}
</script>
<template>
  <div class="map-box">
    <div class="map-heading">
      <span>{{ zh ? '访客概览' : 'Visitors' }}</span>
      <span class="demo-tag">{{ snapshot ? (zh ? '过去 30 天' : 'Last 30 days') : (zh ? '访客数据暂不可用' : 'Counts unavailable') }}</span>
    </div>
    <div class="visitor-totals">
      <div><strong>{{ snapshot?.users.toLocaleString() ?? '—' }}</strong>{{ zh ? '独立访客' : 'Unique visitors' }}</div>
      <div><strong>{{ snapshot?.views.toLocaleString() ?? '—' }}</strong>{{ zh ? '页面浏览量' : 'Page views' }}</div>
    </div>
    <small v-if="snapshot?.updated" class="demo-tag">{{ zh ? '更新于' : 'Updated' }} {{ snapshot.updated }}</small>
    <svg viewBox="0 0 520 248" class="world-map" :class="{ zoomed: zoom > 1 }" :aria-label="zh ? '交互世界地图' : 'Interactive world map'" @pointerdown="down" @pointermove="move" @pointerup="drag = null" @pointercancel="drag = null">
      <g :transform="transform">
        <path v-for="(d, i) in land" :key="i" :d="d" class="country" />
        <g v-for="p in places" :key="p.name" :transform="`translate(${p.xy[0]} ${p.xy[1]})`" class="map-marker" role="button" tabindex="0" :aria-label="zh ? p.cn : p.name" @pointerdown.stop @click="selected = p" @keydown.enter="selected = p" @keydown.space.prevent="selected = p">
          <circle r="9" class="marker-halo"/><circle r="4" class="marker-core"/>
        </g>
      </g>
    </svg>
    <div class="map-controls"><button @click="changeZoom(.5)" :aria-label="zh ? '放大' : 'Zoom in'">+</button><button @click="changeZoom(-.5)" :aria-label="zh ? '缩小' : 'Zoom out'">−</button></div>
    <div class="map-caption"><span v-if="!snapshot">{{ zh ? '示例地图 · ' : 'Sample map · ' }}</span>{{ selected ? (zh ? selected.cn : selected.name) + ' · ' + selected.count : (zh ? '选择标记查看人数' : 'Select a marker to see visitors') }}</div>
  </div>
</template>
