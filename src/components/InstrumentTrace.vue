<script setup>
import { computed, ref } from 'vue'
import { useContent } from '../content'

const props = defineProps({ type: String, title: String })
const { t } = useContent()

// Illustrative signals only. The scope plot shows a time series of waveform means.
// No instrument connection, experiment files or random values during hydration.
const levels = [1, 2, 3, 4, 3.5, 2.3, 1.2]
const examples = {
  capacitance: {
    label: ['Capacitance', '电容'], units: ['s', 'pF'],
    ticks: [0, 2, 4, 6, 8, 10], scale: [-2, -1, 0, 1, 2],
    sample: x => Math.sin(.4 * Math.PI * x) + .5 * Math.sin(3 * Math.PI * x) + .08 * Math.sin(85 * x),
  },
  staircase: {
    label: ['Test signal', '阶梯信号'], units: ['s', 'a.u.'],
    ticks: [0, 2, 4, 6, 8, 10, 12, 14], scale: [0, 1, 2, 3, 4, 5],
    sample: x => levels[Math.floor(x / 2) % levels.length] * (1 + .02 * Math.sin(52 * x)),
  },
  spectrum: {
    label: ['Optical power', '光功率'], units: ['nm', 'dBm'],
    ticks: [1540, 1545, 1550, 1555, 1560], scale: [-80, -60, -40, -20, 0],
    sample: (x, shift) => -10 - 60 * Math.exp(-.5 * ((x - 1550 - shift) / 1.5) ** 2) + .8 * Math.sin(8 * x),
    history: [-1.1, -.55],
  },
  current: {
    label: ['Current', '电流'], units: ['s', 'nA'],
    ticks: [0, 2, 4, 6, 8, 10], scale: [25, 30, 35, 40, 45],
    sample: x => 28 + 14 * Math.exp(-x / .65) + (x % 5 > 1.5 && x % 5 < 3.4 ? 8 : 0)
      + 1.3 * Math.sin(3 * x) + .3 * Math.sin(51 * x),
  },
  voltage: {
    label: ['Mean voltage', '平均电压'], units: ['s', 'mV'],
    ticks: [0, 2, 4, 6, 8, 10], scale: [-40, -20, 0, 20, 40],
    sample: x => 30 * Math.sin(4 * x) * Math.exp(-x / 7) + 4 * Math.sin(2 * x) + .8 * Math.cos(37 * x),
  },
}

const trace = examples[props.type]
const start = trace.ticks[0]
const end = trace.ticks.at(-1)
const count = Math.round((end - start) / .05)
const xAt = i => start + i / 20
const yAt = value => 124 * (trace.scale.at(-1) - value) / (trace.scale.at(-1) - trace.scale[0])
function points(shift) {
  return Array.from({ length: count + 1 }, (_, i) =>
    [320 * i / count, yAt(trace.sample(xAt(i), shift))].map(n => n.toFixed(2)).join(',')
  ).join(' ')
}
const history = (trace.history || []).map(points)
const line = points(0)
const cursor = ref(Math.round(count * .56))
const x = computed(() => xAt(cursor.value))
const y = computed(() => trace.sample(x.value, 0))
const reading = computed(() => x.value.toFixed(2) + ' ' + trace.units[0] + ' · ' + y.value.toFixed(2) + ' ' + trace.units[1])
</script>

<template>
  <figure>
    <figcaption>
      <strong>{{ t(...trace.label) }}</strong>
      <span>{{ reading }}</span>
    </figcaption>
    <div class="plot">
      <svg viewBox="-30 -12 365 162" aria-hidden="true">
        <g v-for="tick in trace.scale" :key="tick" :transform="'translate(0 ' + yAt(tick) + ')'">
          <path d="M0 0H320"/>
          <text x="-8" y="4" text-anchor="end">{{ tick }}</text>
        </g>
        <g v-for="(tick, i) in trace.ticks" :key="tick" :transform="'translate(' + i*320/(trace.ticks.length-1) + ' 0)'">
          <path d="M0 0V124"/>
          <text y="144" text-anchor="middle">{{ tick }}</text>
        </g>
        <polyline v-for="(past, i) in history" :key="i" :points="past" class="past"/>
        <polyline :points="line"/>
        <g :transform="'translate(' + cursor * 320/count + ' 0)'">
          <path class="marker" d="M0 0V124"/>
          <circle :cy="yAt(y)" r="4.5"/>
        </g>
      </svg>
      <input v-model.number="cursor" type="range" min="0" :max="count"
             :aria-label="title + ' · ' + t('Explore simulated trace', '查看模拟曲线')"
             :aria-valuetext="reading">
    </div>
    <div class="key">
      <span>{{ t('Simulated data', '模拟数据') }}</span>
      <span>{{ t('Drag to inspect', '拖动查看读数') }} ↔</span>
    </div>
  </figure>
</template>

<style scoped>
figure { min-width: 0; margin: 0; padding: 15px 18px 12px; background: var(--surface); border-radius: 5px }
figcaption, .key { display: flex; justify-content: space-between; align-items: baseline; gap: .3rem; flex-wrap: wrap }
figcaption { font-size: .88rem }
figcaption span { color: var(--accent); font-variant-numeric: tabular-nums; font-weight: 600 }
.key { color: var(--muted); font-size: .78rem }
.plot { position: relative; margin: 10px 0 6px }
svg { display: block; width: 100%; user-select: none }
svg text { font: 12px 'DM Sans Variable', sans-serif; fill: var(--muted) }
path { stroke: var(--line) }
polyline { fill: none; stroke: var(--accent); stroke-width: 2; stroke-linejoin: round }
.past { stroke: var(--muted); stroke-width: 1.3; opacity: .5 }
.marker { stroke: var(--accent); stroke-dasharray: 3 3 }
circle { fill: var(--accent); stroke: var(--surface); stroke-width: 2 }
/* The native range spans the data area and provides keyboard and touch input. */
input { position: absolute; inset: 0 auto 0 8.22%; margin: 0; height: 100%; width: 87.67%; cursor: ew-resize; opacity: 0 }
.plot:focus-within { outline: 2px solid var(--accent); outline-offset: 3px }
@media (max-width: 425px) {
  figure { padding: 12px }
  figcaption { font-size: .8rem }
}
</style>
