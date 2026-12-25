<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'
import { asset, useContent } from './content'
import Collection from './components/Collection.vue'
import Software from './components/Software.vue'
import Publication from './components/Publication.vue'
import CurrentResearch from './components/CurrentResearch.vue'
import Tags from './components/Tags.vue'
import Graphic from './components/Graphic.vue'
import Papers from './components/Papers.vue'
import Projects from './components/Projects.vue'
import LastEdited from './components/LastEdited.vue'
defineProps({ body: Object })
const EducationMap = defineAsyncComponent(() => import('./components/EducationMap.vue'))
const VisitorMap = defineAsyncComponent(() => import('./components/VisitorMap.vue'))
const { site, language, t } = useContent()
const route = useRoute()
const page = computed(() => site.value[route.name])
const related = computed(() => (page.value.related || []).map(slug => site.value['publications/' + slug]).filter(Boolean))
</script>

<template>
  <main class="wrap">
    <template v-if="page.key === 'index'">
      <section class="hero">
        <div class="portrait"><img :src="asset(page.portrait)" :alt="page.title" width="1254" height="1254" fetchpriority="high"></div>
        <div>
          <h1>{{ page.title }}</h1>
          <div class="role">{{ page.role }}</div>
          <div class="affiliation">{{ page.affiliation }}</div>
          <div class="prose" v-html="page.html"></div>
          <div class="actions">
            <RouterLink class="primary" to="/publications/">{{ site.publications.title }} <span>→</span></RouterLink>
            <RouterLink class="link" to="/cv/">{{ site.cv.title }} ↗</RouterLink>
          </div>
        </div>
      </section>
      <section class="band background">
        <div>
          <h2>{{ site.news.title }}</h2>
          <div class="prose" v-html="site.news.html"></div>
        </div>
        <VisitorMap :zh="language === 'zh'"/>
      </section>
      <CurrentResearch :heading="page.researchHeading"/>
      <section v-for="key in ['publications','projects']" :key="key" class="band">
        <div class="section-heading">
          <h2>{{ site[key].heading || site[key].title }}</h2>
          <RouterLink class="link" :to="site[key].path">{{ t('View all','查看全部') }} ({{ site[key].items.length }}) →</RouterLink>
        </div>
        <Papers v-if="key === 'publications'" :items="site[key].selected"/>
        <Projects v-else :items="site[key].selected"/>
      </section>
    </template>

    <Publication v-else-if="page.slug && page.section === 'publications'" :paper="page"/>
    <article v-else-if="page.slug" class="inner detail">
      <div class="detail-meta">
        <RouterLink class="link" :to="site[page.parent].path">← {{ site[page.parent].title }}</RouterLink>
        <LastEdited :date="page.edited"/>
      </div>
      <h1>{{ page.title }}</h1>
      <div class="venue">{{ [page.journal, page.year, page.status].filter(Boolean).join(' · ') }}</div>
      <Tags :item="page"/>
      <Graphic v-if="!body && !page.collection && (page.html || page.toc || page.image)" :item="page"/>
      <template v-if="body && !page.collection">
        <p class="venue">{{ t(page.category, site[page.parent].categories?.[page.category] || page.category) }}</p>
        <p class="standfirst">{{ page.summary }}</p>
        <nav v-if="body[language].outline.length" class="outline" :aria-label="t('Sections','章节')" :lang="page.bodyLang">
          <RouterLink v-for="part in body[language].outline" :key="part.id" :to="{ hash: '#' + part.id }">{{ part.title }}</RouterLink>
        </nav>
        <div class="prose notes" :lang="page.bodyLang" v-html="body[language].html"></div>
      </template>
      <div v-else class="prose" v-html="page.html"></div>
      <Software v-if="page.collection === 'software'" :items="page.items" :guides="body"/>
      <Collection v-else-if="page.collection" :page="page"/>
      <a v-if="page.url" :href="asset(page.url)" class="primary">{{ t('Visit project','访问项目') }} ↗</a>
      <section v-if="related.length" class="band">
        <h2>{{ t('Related publications','相关论文') }}</h2>
        <Papers :items="related"/>
      </section>
    </article>

    <section v-else class="inner" :class="page.key">
      <div class="page-heading">
        <div>
          <h1>{{ page.title }}</h1>
          <LastEdited v-if="page.key === 'cv' || page.key === 'contact'" :date="page.edited"/>
        </div>
        <a v-if="page.pdf" class="primary" :href="asset(page.pdf)" download>{{ t('Download CV (PDF)','下载英文简历 (PDF)') }} ↓</a>
      </div>
      <EducationMap v-if="page.key === 'cv' && page.journey?.length" :stops="page.journey"/>
      <div class="prose" v-html="page.html"></div>
      <div v-if="page.emails || page.email" class="emails">
        <a v-for="address in page.emails || [page.email]" :key="address" class="email" :href="'mailto:' + address">{{ address }} ↗</a>
      </div>
      <Projects v-if="page.key === 'projects'" :items="page.items" archive/>
      <Papers v-if="page.key === 'publications'" :items="page.items" archive/>
    </section>
  </main>
</template>
