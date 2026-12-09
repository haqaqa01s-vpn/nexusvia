<script setup>
import { useRoute } from 'vue-router'
import SidebarTopik from '../components/layout/SidebarTopik.vue'

const route = useRoute()
</script>

<template>
  <div class="materi-layout">
    <SidebarTopik />

    <div class="main-area">
      <header class="sub-topbar">
        <router-link to="/" class="btn-dashboard">
          ← Dashboard
        </router-link>
        <div class="breadcrumb">
          <span>Modul Belajar</span>
          <span>/</span>
          <strong>{{ route.meta.title || 'Materi' }}</strong>
        </div>
        <span class="group-tag">Matematika Diskrit • Kelompok 8</span>
      </header>

      <main class="content-container">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.materi-layout {
  display: flex;
  min-height: 100vh;
  background: var(--bg);
}

.main-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.sub-topbar {
  background: #ffffff;
  border-bottom: 1px solid var(--border);
  padding: 0.85rem 1.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  position: sticky;
  top: 0;
  z-index: 10;
}

.btn-dashboard {
  background: #f8fafc;
  border: 1px solid var(--border);
  padding: 0.45rem 0.9rem;
  border-radius: 9px;
  font-weight: 600;
  font-size: 0.9rem;
  transition: background 0.15s;
}

.btn-dashboard:hover {
  background: var(--primary-soft);
  border-color: #93c5fd;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.breadcrumb strong {
  color: var(--primary-dark);
}

.group-tag {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--primary);
}

.content-container {
  max-width: 920px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem 1.75rem 3.5rem;
}

@media (max-width: 900px) {
  .materi-layout {
    flex-direction: column;
  }
}
</style>
