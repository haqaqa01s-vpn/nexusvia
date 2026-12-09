<script setup>
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'
import DiagramGraf from '../components/interactive/DiagramGraf.vue'

const md = new MarkdownIt({ html: true })

const rawFiles = import.meta.glob('../content/path/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
})

const sections = computed(() => {
  return Object.entries(rawFiles)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, content]) => ({
      id: path,
      html: md.render(content)
    }))
})
</script>

<template>
  <div class="topic-page">
    <article
      v-for="(sec, index) in sections"
      :key="sec.id"
      class="materi-card"
    >
      <div class="prose" v-html="sec.html"></div>
      <DiagramGraf v-if="index === 1" tipe="path-euler" />
    </article>

    <div class="bottom-nav">
      <span></span>
      <router-link to="/materi/konektivitas" class="btn-next">
        Lanjut ke Topik 02: Konektivitas Graf →
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.materi-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.75rem 2rem;
  margin-bottom: 1.5rem;
  box-shadow: var(--shadow-sm);
}

.bottom-nav {
  display: flex;
  justify-content: space-between;
  margin-top: 1.5rem;
}

.btn-next {
  background: var(--primary);
  color: #ffffff;
  padding: 0.75rem 1.35rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.92rem;
}

.btn-next:hover {
  background: var(--primary-dark);
}
</style>
