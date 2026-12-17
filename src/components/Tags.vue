<script setup>
import { useContent } from '../content'
defineProps({ item: Object })
const { site, t } = useContent()
</script>

<template>
  <div v-if="item.keywords?.length" class="tags">
    <RouterLink v-for="word in item.keywords" :key="word"
      :to="{ path: '/publications/', query: { keyword: word } }">
      {{ t(word, site.publications.topics[word] || word) }}
    </RouterLink>
  </div>
</template>
