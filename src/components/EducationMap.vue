<script setup>
import { computed, ref } from 'vue'
import { geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'
import { fitJourney, width, height } from '../journey'
import { useContent } from '../content'

const props = defineProps({ stops: Array })
const { language, t } = useContent()
const selected = ref(0)
const worldView = ref(false)
const countries = feature(world, world.objects.countries)
const map = computed(() => fitJourney(props.stops, worldView.value))
const outline = computed(() => geoPath(map.value.projection).digits(1)(countries))
const places = computed(() => props.stops.map((stop, i) => {
  const [x, y] = map.value.pins[i]
  const crowded = map.value.pins.some(([u, v], j) => j !== i && Math.abs(x - u) < 24 && Math.abs(y - v) < 42)
  return {
    ...stop,
    ...(language.value === 'zh' ? stop.zh : {}),
    position: { left: x / width * 100 + '%', top: y / height * 100 + '%' },
    west: x > width * .6 || (x > width * .4 && stop.labelSide === 'left'),
    compact: worldView.value || crowded,
  }
}))
const current = computed(() => places.value[selected.value])
const number = n => String(n).padStart(2, '0')
</script>

<template>
  <section class="journey" :aria-label="t('My path', '求学足迹')">
    <div class="story">
      <div aria-live="polite" aria-atomic="true">
        <div class="period">{{ current.period }}</div>
        <h2>{{ current.city }}</h2>
        <p>{{ current.note }}</p>
      </div>
      <div class="steps">
        <button type="button" :aria-label="t('Previous stop', '上一站')" :disabled="selected === 0" @click="selected--">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M11 5L4 12L11 19"/></svg>
        </button>
        <span>{{ number(selected + 1) }} <span class="slash">/</span> {{ number(stops.length) }}</span>
        <button type="button" :aria-label="t('Next stop', '下一站')" :disabled="selected === stops.length - 1" @click="selected++">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12H20M13 5L20 12L13 19"/></svg>
        </button>
      </div>
    </div>
    <div class="chart" :class="{ globe: worldView }" role="group" :aria-label="t('Select a city on the map', '在地图上选择城市')">
      <svg class="route" :viewBox="`0 0 ${width} ${height}`" aria-hidden="true">
        <path class="coast" :d="outline"/>
        <g v-for="(leg, i) in map.legs" :key="i" class="leg">
          <path :d="leg.path" stroke="var(--bg)" stroke-width="5" opacity=".85"/>
          <path :d="leg.path" stroke="var(--accent)" stroke-width="2"/>
          <path v-if="selected === i + 1" class="trace" :d="leg.path" pathLength="1" stroke="var(--accent)"/>
          <path v-if="leg.arrow" :transform="leg.arrow" d="M-7 -6L8 0L-7 6L-4 0Z" fill="var(--accent)"/>
        </g>
      </svg>
      <button v-for="(place, i) in places" :key="i" type="button" class="pin"
        :class="{ west: place.west, compact: place.compact }" :style="place.position"
        :aria-label="place.city" :aria-pressed="selected === i" @click="selected = i">
        <span class="dot"></span><span class="label">{{ place.city }}</span>
      </button>
      <button type="button" class="view" @click="worldView = !worldView">
        <svg v-if="worldView" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12H21"/>
        </svg>
        {{ worldView ? t('Fit route', '查看路线') : t('World', '全球') }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.journey {
  display: grid; grid-template-columns: 40% 60%; align-items: center;
  margin-top: 32px; background: var(--surface); border-radius: 5px; overflow: hidden;
}
.story { padding: 28px 0 28px clamp(24px, 3vw, 44px); z-index: 1 }
.period { display: flex; align-items: center; gap: 10px; color: var(--accent); font-size: .82rem; font-weight: 650 }
.period::before { content: ''; width: 26px; border-top: 2px solid }
h2 { font-size: clamp(1.8rem, 3.1vw, 2.4rem); margin: .38em 0; line-height: 1.13 }
p { font-size: .96rem; color: var(--text); line-height: 1.62; text-wrap: pretty; min-height: 6.48em }
.steps { display: flex; align-items: center; gap: 14px; margin-top: 1.1rem; font-size: .84rem; font-variant-numeric: tabular-nums; font-weight: 600 }
.slash { color: var(--muted); font-weight: 400; padding: 0 .2em }
.steps button { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; color: var(--accent); border: 1px solid var(--land) }
.steps button:enabled:hover { color: var(--bg); background: var(--accent); border-color: var(--accent) }
.steps button:disabled { cursor: default; color: var(--muted); opacity: .45 }
.steps svg { width: 19px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round }
.chart { position: relative; aspect-ratio: 3 / 2; width: 100%; isolation: isolate }
.coast { fill: var(--land); stroke: var(--surface); stroke-width: 1; stroke-linejoin: round }
.route { display: block; width: 100%; fill: none }
.chart:not(.globe) .route { mask-image: linear-gradient(to right, transparent, black 14%) }
.view {
  position: absolute; left: 12px; bottom: 10px; display: inline-flex; align-items: center; gap: 5px;
  background: var(--bg); color: var(--text); font-size: .8rem; font-weight: 550;
  padding: 5px 10px; border: 1px solid var(--line); border-radius: 20px;
}
.view:hover { color: var(--accent); border-color: var(--accent) }
.view svg { width: 16px; fill: none; stroke: currentColor; stroke-width: 1.6 }
.leg path { vector-effect: non-scaling-stroke }
.trace { stroke-width: 3 }
@media (prefers-reduced-motion: no-preference) {
  .trace { stroke-dasharray: 1; animation: draw .65s ease-out }
  @keyframes draw { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }
  .dot { transition: box-shadow .25s, background .25s }
}
.pin {
  position: absolute; display: inline-flex; align-items: center; gap: 10px; min-height: 44px;
  transform: translate(-6px, -50%); padding-right: 8px; white-space: nowrap;
  font-weight: 650; font-size: clamp(.82rem, 1.35vw, 1rem); color: var(--ink);
  text-shadow: 0 0 3px var(--bg), 0 0 5px var(--bg), 0 0 9px var(--bg);
}
.pin.west { flex-direction: row-reverse; transform: translate(calc(-100% + 6px), -50%); padding: 0 0 0 8px }
.dot { width: 12px; height: 12px; border-radius: 50%; background: var(--bg); border: 3px solid var(--accent); box-shadow: 0 0 0 2px var(--bg) }
.pin:is([aria-pressed=true],:hover,:focus-visible) { color: var(--accent) }
.pin:is([aria-pressed=true],:hover,:focus-visible) .dot {
  background: var(--accent); box-shadow: 0 0 0 2px var(--bg), 0 0 0 8px color-mix(in srgb, var(--accent) 22%, transparent);
}
.compact[aria-pressed=false]:not(:focus-visible) .label { display: none }
.compact[aria-pressed=false] .dot { transform: scale(.64) }
.pin[aria-pressed=true], .pin:focus-visible { z-index: 1 }
.pin:focus-visible { z-index: 2 }
@media (max-width: 730px) {
  .journey { grid-template-columns: 100%; margin-top: 24px }
  .chart { grid-row: 1 }
  .chart:not(.globe) .route { mask-image: none }
  .story { padding: 20px 22px 22px; position: relative }
  .steps { position: absolute; top: 10px; right: 16px; gap: 8px; margin: 0 }
  h2 { margin: 15px 0 7px }
  p { min-height: 0 }
}
@media (max-width: 380px) {
  .period::before { display: none }
  .story { padding-inline: 16px }
  .steps { right: 10px }
}
@media print { .journey { display: none } }
</style>
