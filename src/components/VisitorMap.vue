<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import VisitorLocations from './VisitorLocations.vue'
import { pages } from '../content'
import { totals, unavailable, refreshVisitors } from '../visitors'
import LastEdited from './LastEdited.vue'

const props = defineProps({ zh: Boolean })
const locale = computed(() => props.zh ? 'zh-CN' : 'en')
const number = n => n == null ? '—' : n.toLocaleString(locale.value)
const topPage = computed(() => {
  const top = totals.value?.topPage
  if (!Number.isSafeInteger(top?.views) || top.views < 1) return null
  const page = pages.find(entry => entry.key === top.key)
  if (!page) return null
  const title = page.data[props.zh ? 'zh' : 'en'].title || page.data.en.title || page.slug
  return { path: page.path, title, views: top.views, edited: page.edited }
})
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
      <LastEdited v-if="topPage" :date="topPage.edited"/>
    </div>
    <VisitorLocations :zh="zh" :places="totals?.places"/>
    <div v-if="unavailable" class="map-caption" role="status">
      {{ totals ? (zh ? '刷新失败' : 'Update failed') : (zh ? '暂时无法获取数据' : 'Couldn’t load visits') }}
      <button class="link" @click="refreshVisitors()">{{ zh ? '重试' : 'Retry' }}</button>
    </div>
    <div v-else-if="!totals" class="map-caption" role="status">{{ zh ? '正在加载…' : 'Loading visits…' }}</div>
    <details class="map-info">
      <summary>{{ zh ? '统计方式' : 'How visits are counted' }}</summary>
      <p v-if="zh">独立访客按浏览器估算。本站使用每 30 天更新的随机标识，统计浏览量和移动端访客。地图按每位访客最近一次访问的国家或地区汇总。选择国家或地区可查看省、州等行政区的访客估算。网络出口或代理可能影响结果，缺少地区信息的访客会单独列出。计数器不保存 IP 地址或精确位置，并尊重浏览器的隐私信号。</p>
      <p v-else>Visitors are estimated using a random browser ID that resets every 30 days. Repeat visits add page views. The map uses the latest location for each browser. Choose a country or region to see estimates by state, province or equivalent area. Network routing and VPNs can affect the result. Visitors without regional data are counted separately. The counter honors privacy signals and stores no IP addresses or precise locations.</p>
      <p v-if="zh">单页排名按过去 30 天的浏览量计算，不含首页、项目总览和论文总览。系统按天汇总每个页面的浏览量，不记录个人浏览历史。</p>
      <p v-else>The ranking counts views over the last 30 days, excluding the homepage and the Projects and Publications indexes. Daily counts are stored separately from visitor IDs.</p>
      <a href="https://github.com/mledoze/countries" rel="noopener" target="_blank">{{ zh ? '地区坐标' : 'Region coordinates' }} · mledoze</a>
      · <a href="https://opendatacommons.org/licenses/odbl/1-0/" rel="noopener" target="_blank">ODbL</a>
      · <a href="https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/" rel="noopener" target="_blank">{{ zh ? '行政区边界' : 'Boundaries' }} · Natural Earth</a>
      · <a href="/unicode-license.txt" target="_blank" rel="noopener">{{ zh ? '地名' : 'Names' }} · Unicode CLDR</a>
    </details>
  </section>
</template>
