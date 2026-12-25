<script setup>
import { computed, inject } from 'vue'

const props = defineProps({ date: String })
const language = inject('language')
const label = computed(() => new Intl.DateTimeFormat(language.value === 'zh' ? 'zh-CN' : 'en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
}).format(new Date(props.date)))
</script>

<template>
  <span v-if="date" class="last-edited">
    {{ language === 'zh' ? '最后编辑于' : 'Last edited' }} <time :datetime="date">{{ label }}</time>
  </span>
</template>

<style scoped>
.last-edited { display: block; font-size: .81rem; color: var(--muted); font-variant-numeric: tabular-nums }
time { white-space: nowrap }
</style>
