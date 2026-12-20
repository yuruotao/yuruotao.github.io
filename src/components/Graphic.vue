<script setup>
import { computed } from 'vue'
import { asset } from '../content'
const props = defineProps({ item: Object })
const topic = computed(() => props.item.keywords?.[0])
const seed = computed(() => props.item.order || 1)
const layers = [3, 5, 4, 2]
const y = (n, size) => 80 + (n - (size + 1)/2) * 26
</script>

<template>
  <img v-if="item.toc || item.image" class="graphic" :src="asset(item.toc || item.image)" :alt="item.tocAlt || ''" loading="lazy">
  <svg v-else class="graphic" viewBox="0 0 280 160" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <g v-if="item.key === 'projects/previous-website'" stroke-width="3">
      <rect x="38" y="20" width="204" height="122" rx="5"/>
      <path d="M38 42H242M51 31H52M60 31H61M69 31H70M133 68H222M133 84H204M133 100H220M133 116H175"/>
      <rect x="56" y="61" width="58" height="61" fill="currentColor" fill-opacity=".12"/>
      <path d="M65 111Q85 86 105 111M66 84L85 70L104 84ZM77 85Q85 106 93 85"/>
    </g>
    <g v-else-if="item.key === 'projects/examination-equity'" stroke-width="2.5">
      <path d="M140 54V133M115 139H165M124 133H156M60 72H220" stroke-width="3"/>
      <circle cx="140" cy="72" r="5" fill="var(--surface)"/>
      <g v-for="x in [68, 212]" :key="x" :transform="'translate(' + x + ' 72)'">
        <path d="M-32 39L0 0L32 39"/>
        <path d="M-32 39H32C25 63-25 63-32 39Z" fill="currentColor" fill-opacity=".14"/>
        <circle r="3" fill="currentColor"/>
      </g>
      <path d="M111 35V49Q140 64 169 49V35M189 31V51"/>
      <path d="M88 30L140 13L192 30L140 47Z" fill="currentColor" fill-opacity=".14"/>
      <circle cx="189" cy="54" r="2.5" fill="currentColor"/>
    </g>
    <g v-else-if="item.collection === 'software'" stroke-width="2.5">
      <rect x="31" y="20" width="218" height="120" rx="7"/>
      <path d="M31 41H249M44 31H45M53 31H54M62 31H63M94 41V140"/>
      <path d="M45 65H80M45 88H80M45 111H80"/>
      <g fill="var(--surface)">
        <circle cx="55" cy="65" r="5"/><circle cx="72" cy="88" r="5"/><circle cx="60" cy="111" r="5"/>
      </g>
      <path d="M110 65H234M110 90H234M110 115H234M141 55V126M172 55V126M203 55V126" opacity=".25" stroke-width="1.5"/>
      <path d="M110 101H127C142 101 141 60 154 60S166 118 179 118S193 79 205 79S218 101 234 101" stroke-width="3.5"/>
    </g>
    <g v-else-if="item.key === 'projects/hardware'" stroke-width="2.5">
      <rect x="32" y="20" width="216" height="120" rx="8"/>
      <rect x="110" y="50" width="60" height="60" rx="5" fill="currentColor" fill-opacity=".1"/>
      <circle cx="121" cy="61" r="3" fill="currentColor" stroke="none"/>
      <g v-for="angle in [0, 180]" :key="angle" :transform="'rotate(' + angle + ' 140 80)'">
        <path d="M110 62H92L71 41H56M110 74H65M110 86H85L68 103H54M110 98H98L77 119M126 50V33M140 50V33M154 50V33"/>
        <g fill="var(--surface)">
          <circle cx="56" cy="41" r="4"/><circle cx="65" cy="74" r="4"/>
          <circle cx="54" cy="103" r="4"/><circle cx="77" cy="119" r="4"/>
        </g>
      </g>
    </g>
    <g v-else-if="item.collection === 'courses'" stroke-width="2.5">
      <path d="M40 44H196a18 18 0 0 1 0 36H84a18 18 0 0 0 0 36H240" stroke-dasharray="4 5"/>
      <g v-for="(xy,i) in [[40,44],[142,44],[196,80],[84,80],[142,116],[240,116]]" :key="i">
        <circle :cx="xy[0]" :cy="xy[1]" r="10" :fill="i===0 || i===5 ? 'currentColor' : 'var(--surface)'"/>
      </g>
    </g>
    <g v-else-if="item.collection === 'studies'">
      <path v-for="i in 16" :key="i" :d="'M30 '+(55+i*4)+' Q90 '+(-58+i*10)+' 140 '+(55+i*3)+' T250 '+(34+i*5)" :opacity="0.3+i*.04"/>
      <path d="M30 18V135H255" stroke-width="2"/>
    </g>
    <g v-else-if="topic === 'Neuromorphic computing'">
      <g v-for="(size,i) in layers" :key="i">
        <g v-for="n in size" :key="n">
          <path v-for="k in (layers[i+1] || 0)" :key="k" :d="'M'+(38+i*68)+' '+y(n,size)+' L'+(106+i*68)+' '+y(k,layers[i+1])" :opacity="(k+n+seed)%4 ? .2 : .9"/>
        </g>
      </g>
      <g v-for="(size,i) in layers" :key="i">
        <circle v-for="n in size" :key="n" :cx="38+i*68" :cy="y(n,size)" r="6" :fill="(n+seed+i)%3 ? 'var(--surface)' : 'currentColor'"/>
      </g>
    </g>
    <g v-else-if="topic === 'Intelligent sensing'">
      <g v-for="n in 6" :key="n" :transform="'translate(0 '+(n*7)+')'">
        <path d="M24 71Q70 46 116 71L148 53Q102 28 56 53Z" fill="var(--surface)" :opacity="n%2 ? 1 : .5"/>
      </g>
      <path d="M83 21V45M76 38L83 45L90 38M160 80H176L184 60L195 108L207 38L219 97L228 80H256" stroke-width="2.6"/>
      <path d="M160 56H256M160 104H256" stroke-dasharray="2 5" opacity=".4"/>
    </g>
    <g v-else-if="item.collection === 'datasets' || topic === 'Dataset curation'">
      <g v-for="row in 8" :key="row">
        <rect v-for="col in 16" :key="col" :x="15+col*14" :y="11+row*14" width="11" height="11" rx="1.5" fill="currentColor" stroke="none" :opacity=".12+.85*Math.pow(Math.cos(row*.38+col*.48+seed),4)"/>
      </g>
    </g>
    <g v-else-if="topic === 'Transportation science'">
      <path d="M25 28L245 130M35 105L215 25M80 20L34 134M173 20L240 100M116 133L254 49M29 76L236 32M86 130L201 74M153 20L102 140" opacity=".25" stroke-width="4"/>
      <path d="M35 105L108 73L159 59L215 25M108 73L140 98L213 114" stroke-width="3"/>
      <g fill="var(--surface)" stroke-width="3">
        <circle cx="35" cy="105" r="6"/><circle cx="108" cy="73" r="8"/><circle cx="215" cy="25" r="6"/><circle cx="213" cy="114" r="6"/>
      </g>
    </g>
    <g v-else>
      <path d="M27 25V130H256M27 95H256M27 60H256" opacity=".3"/>
      <rect v-for="n in 14" :key="n" :x="24+n*15" :y="85+30*Math.sin(n*.55+seed)" width="10" :height="45-30*Math.sin(n*.55+seed)" fill="currentColor" stroke="none" opacity=".33"/>
      <path d="M35 93H69V52H120V78H157V37H200V68H249" stroke-width="3"/>
    </g>
  </svg>
</template>
