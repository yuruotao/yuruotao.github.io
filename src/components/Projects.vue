<script setup>
import { useContent } from '../content'
import Tags from './Tags.vue'
import Graphic from './Graphic.vue'
defineProps({ items: Array, archive: Boolean })
const { t } = useContent()
</script>

<template>
  <div :class="archive ? 'project-list' : 'projects'">
    <article v-for="item in items" :key="item.key" :class="{ paper: archive }">
      <RouterLink :to="item.path" class="thumbnail" :aria-label="item.title"><Graphic :item="item"/></RouterLink>
      <div>
        <div v-if="item.collection" class="venue">
          {{ item.items.length }} {{ item.collection === 'courses' ? t('courses','门课程') : t('competition reports','篇竞赛报告') }}
        </div>
        <h3><RouterLink :to="item.path">{{ item.title }} <span>↗</span></RouterLink></h3>
        <div class="prose" v-html="item.preview"></div>
        <Tags :item="item"/>
      </div>
    </article>
  </div>
</template>
