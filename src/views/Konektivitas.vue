<script setup>
import { computed } from 'vue'
import MarkdownIt from 'markdown-it'
import DiagramGraf from '../components/interactive/DiagramGraf.vue'

const md = new MarkdownIt({ html: true })

const rawFiles = import.meta.glob('../content/konektivitas/*.md', {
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
      <DiagramGraf v-if="index === 0" tipe="bridge-cut" />
      <DiagramGraf v-if="index === 1" tipe="digraph-scc" />
    </article>

    <div class="bottom-nav">
      <router-link to="/materi/path" class="btn-prev">
        ← Topik 01: Path &amp; Lintasan
      </router-link>
      <router-link to="/materi/latihan" class="btn-next">
        Lanjut ke Soal, Simulasi &amp; Kuis →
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
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 1.5rem;
}

.btn-prev {
  background: #ffffff;
  border: 1px solid var(--border);
  padding: 0.75rem 1.25rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.92rem;
}

.btn-next {
  background: var(--primary);
  color: #ffffff;
  padding: 0.75rem 1.35rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.92rem;
}
</style>
