<script setup>
import { computed } from 'vue'
import { useContent } from '../content'
const props = defineProps({ names: String })
const { site } = useContent()
const authors = computed(() => props.names?.split(/,\s*/).map(entry => {
  const name = entry.replace(/[†‡*]+$/u, '')
  return { name, markers: entry.slice(name.length) }
}))
</script>

<template>
  <p v-if="authors" class="authors">
    <template v-for="({ name, markers }, i) in authors" :key="i">
      <span class="byline-name">
        <strong v-if="name === site.publications.author">{{ name }}</strong><template v-else>{{ name }}</template><sup v-if="markers">{{ markers }}</sup>{{ i < authors.length - 1 ? ',' : '' }}
      </span>{{ ' ' }}
    </template>
  </p>
</template>

<style scoped>
.byline-name { display: inline-block }
sup { font-size: .8em; line-height: 0; color: var(--accent) }
</style>
