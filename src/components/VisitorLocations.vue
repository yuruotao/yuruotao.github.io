<script setup>
import { computed, ref, shallowRef, watch } from 'vue'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'
import { asset } from '../content'

const props = defineProps({ zh: Boolean, places: Array })
const countries = feature(world, world.objects.countries)
const projection = geoNaturalEarth1().fitExtent([[10, 8], [510, 240]], countries)
const path = geoPath(projection)
const land = countries.features.map(f => path(f))
const centers = __REGION_CENTERS__
const locale = computed(() => props.zh ? 'zh-CN' : 'en')
const number = n => n.toLocaleString(locale.value)
const label = (name, count) => name + ' · ' + number(count)
  + (props.zh ? ' 位访客' : count === 1 ? ' visitor' : ' visitors')

const selected = ref('')
const markers = computed(() => {
  const names = new Intl.DisplayNames([locale.value], { type: 'region' })
  return (props.places ?? []).flatMap(({ code, count, regions }) => {
    if (!centers[code] || !/^[A-Z]{2}$/.test(code)) return []
    const name = names.of(code)
    return [{ code, name, count, regions, label: label(name, count), xy: projection(centers[code]),
      radius: Math.min(9, 4 + Math.log2(count)) }]
  })
})
const current = computed(() => markers.value.find(p => p.code === selected.value) || markers.value[0])
const country = computed(() => selected.value && current.value?.code === selected.value ? selected.value : '')
const selectedRegion = ref('')
const map = shallowRef(null)
const failed = ref(false)
const retry = ref(0)
const zoom = ref(1)
const offset = ref({ x: 0, y: 0 })

// Switch maps without recording a page view. A slow response for a previous
// selection must never label the next country's regions.
watch([country, retry], async ([code], _, cleanup) => {
  zoom.value = 1
  pan(0, 0)
  selectedRegion.value = ''
  failed.value = false
  map.value = null
  if (!code) return
  const controller = new AbortController()
  cleanup(() => controller.abort())
  try {
    const response = await fetch(asset('/visitor-regions/' + code + '.json'), { signal: controller.signal })
    if (!response.ok) throw new Error()
    const data = await response.json()
    if (!controller.signal.aborted) map.value = data
  } catch {
    if (!controller.signal.aborted) failed.value = true
  }
})

const regionName = code => map.value?.names[code]?.[props.zh ? 1 : 0] ?? country.value + '-' + code
const regions = computed(() => (current.value?.regions ?? []).map(({ code, count }) => {
  const name = regionName(code)
  return { code, name, count, label: label(name, count), ...map.value?.outlines[code] }
}))
const mapped = computed(() => regions.value.filter(p => p.d))
const active = computed(() => regions.value.find(p => p.code === selectedRegion.value) || regions.value[0])
const unknown = computed(() => (current.value?.count ?? 0) - regions.value.reduce((n, p) => n + p.count, 0))
const intensity = count => .35 + .65 * Math.sqrt(count / regions.value[0].count)
const hasMap = computed(() => map.value && Object.keys(map.value.outlines).length > 0)
const transform = computed(() => `translate(${260 + offset.value.x} ${177 + offset.value.y}) scale(${zoom.value}) translate(-260 -177)`)
function pan(x, y) {
  const bound = (value, limit) => Math.min(limit, Math.max(-limit, value))
  offset.value = { x: bound(x, 260 * (zoom.value - 1)), y: bound(y, 177 * (zoom.value - 1)) }
}
function focusRegion(code) {
  selectedRegion.value = code
  if (!active.value?.xy || zoom.value === 1) return pan(0, 0)
  const [x, y] = active.value.xy
  pan((260 - x) * zoom.value, (177 - y) * zoom.value)
}
function changeZoom(n) {
  if (!country.value) {
    selected.value = current.value?.code || ''
  } else if (n < 0 && zoom.value === 1) {
    selected.value = ''
  } else {
    zoom.value = Math.min(4, Math.max(1, zoom.value + n))
    focusRegion(active.value?.code || '')
  }
}

let drag = null
let moved = false
function down(e) {
  moved = false
  if (zoom.value === 1) return
  drag = { x: e.clientX, y: e.clientY, start: offset.value }
  e.target.setPointerCapture(e.pointerId)
}
function move(e) {
  if (!drag) return
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y
  if (!moved && Math.hypot(dx, dy) < 4) return
  moved = true
  const scale = 520 / e.currentTarget.getBoundingClientRect().width
  pan(drag.start.x + dx * scale, drag.start.y + dy * scale)
}
</script>

<template>
  <div class="map-toolbar">
    <button :aria-pressed="!country" @click="selected = ''">{{ zh ? '全球' : 'World' }}</button>
    <button :aria-pressed="!!country" :disabled="!current" @click="selected = current.code">
      {{ zh ? '省州分布' : 'Regions' }}
    </button>
    <div class="map-controls">
      <button @click="changeZoom(-.5)" :disabled="!country" :aria-label="zh ? '缩小' : 'Zoom out'">−</button>
      <button @click="changeZoom(.5)" :disabled="!current || zoom === 4 || (!!country && !hasMap)" :aria-label="zh ? '放大' : 'Zoom in'">+</button>
    </div>
  </div>
  <div v-if="places" class="map-caption country-picker">
    <span v-if="!current">{{ zh ? '暂无地区数据' : 'No locations yet' }}</span>
    <span v-else-if="markers.length === 1">{{ current.label }}</span>
    <select v-else :value="country" @change="selected = $event.target.value" :aria-label="zh ? '国家或地区' : 'Country or region'">
      <option value="">{{ zh ? '选择国家或地区' : 'Explore a country or region' }}</option>
      <option v-for="p in markers" :key="p.code" :value="p.code">{{ p.label }}</option>
    </select>
  </div>
  <svg v-if="!country" viewBox="0 0 520 248" class="world-map" :aria-label="zh ? '按国家或地区查看访客' : 'Visitors by country or region'">
    <path v-for="(d, i) in land" :key="i" :d="d" class="country" aria-hidden="true"/>
    <g v-for="p in markers" :key="p.code" :transform="`translate(${p.xy[0]} ${p.xy[1]})`"
      class="map-marker" role="button" tabindex="0" :aria-label="p.label"
      @click="selected = p.code" @keydown.enter="selected = p.code" @keydown.space.prevent="selected = p.code">
      <title>{{ p.label }}</title>
      <circle r="13" fill="transparent"/>
      <circle :r="p.radius + 5" class="marker-halo"/>
      <circle :r="p.radius" class="marker-core"/>
    </g>
  </svg>
  <template v-else>
    <div v-if="failed" class="map-caption" role="status">
      {{ zh ? '地图加载失败' : 'Map unavailable' }}
      <button class="link" @click="retry++">{{ zh ? '重试' : 'Retry' }}</button>
    </div>
    <div v-else-if="!map" class="map-caption" role="status">{{ zh ? '正在加载地图…' : 'Loading map…' }}</div>
    <svg v-else-if="hasMap" viewBox="0 0 520 354" class="world-map" :class="{ zoomed: zoom > 1 }"
      :aria-label="zh ? current.name + '访客分布' : 'Visitors by region in ' + current.name"
      @pointerdown="down" @pointermove="move" @lostpointercapture="drag = null"
      @click.capture="moved && $event.detail && $event.stopPropagation()">
      <g :transform="transform">
        <path v-for="(shape, code) in map.outlines" :key="code" :d="shape.d" class="province" aria-hidden="true">
          <title>{{ regionName(code) }}</title>
        </path>
        <path v-for="p in mapped" :key="p.code" :d="p.d" class="province visited" :fill-opacity="intensity(p.count)"
          @click="focusRegion(p.code)">
          <title>{{ p.label }}</title>
        </path>
        <g v-if="active?.d" pointer-events="none">
          <path :d="active.d" class="province selected"/>
          <circle :cx="active.xy[0]" :cy="active.xy[1]" :r="5 / zoom" class="province-pin"/>
        </g>
      </g>
    </svg>
    <div v-if="map || failed" class="province-summary">
      <div v-if="active" aria-live="polite" class="map-caption">{{ active.label }}</div>
      <div v-if="regions.length > 1" class="province-list">
        <button v-for="p in regions" :key="p.code" :aria-pressed="active?.code === p.code" @click="focusRegion(p.code)">
          <span class="swatch" :style="{ opacity: intensity(p.count) }"></span>
          {{ p.name }} <strong>{{ number(p.count) }}</strong>
        </button>
      </div>
      <div v-if="unknown > 0" class="map-caption">{{ label(zh ? '地区未知' : 'Region unavailable', unknown) }}</div>
      <div v-if="map && active && !active.d" class="map-caption">{{ zh ? '该地区暂无对应边界' : 'No outline available for this region.' }}</div>
    </div>
  </template>
</template>
