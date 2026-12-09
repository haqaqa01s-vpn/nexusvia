<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const menuItems = [
  {
    nomor: '01',
    to: '/materi/path',
    judul: 'Path & Lintasan Graf',
    subjudul: 'Walk, Trail, Path, Euler & Hamilton'
  },
  {
    nomor: '02',
    to: '/materi/konektivitas',
    judul: 'Konektivitas Graf',
    subjudul: 'Connected, Cut Vertex, Bridge & SCC'
  },
  {
    nomor: '03',
    to: '/materi/latihan',
    judul: 'Soal, Simulasi & Kuis',
    subjudul: '6 Studi Kasus, Lab SVG & Kuis Cepat'
  }
]
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <div class="brand">
        <span class="brand-dot"></span>
        <span>NexusVia • Modul Graf</span>
      </div>
      <p class="brand-sub">MTD106 – Matematika Diskrit</p>
    </div>

    <div class="sidebar-body">
      <div class="sidebar-label">DAFTAR MODUL BELAJAR</div>
      <nav class="nav-list">
        <router-link
          v-for="item in menuItems"
          :key="item.to"
          :to="item.to"
          class="nav-card"
          :class="{ active: route.path === item.to }"
        >
          <span class="nav-num">{{ item.nomor }}</span>
          <div class="nav-text">
            <strong>{{ item.judul }}</strong>
            <small>{{ item.subjudul }}</small>
          </div>
        </router-link>
      </nav>

      <div class="sidebar-tip">
        <strong>Tips Belajar:</strong>
        <p>Pelajari Topik 01 & 02 terlebih dahulu sebelum mencoba Lab Simulasi Graf dan Kuis di Topik 03.</p>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 290px;
  background: linear-gradient(180deg, #1e3a8a 0%, #1d4ed8 100%);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  min-height: 100vh;
  position: sticky;
  top: 0;
}

.sidebar-header {
  padding: 1.5rem 1.35rem 1.15rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-weight: 800;
  font-size: 1.05rem;
}

.brand-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #f59e0b;
  box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.25);
}

.brand-sub {
  font-size: 0.8rem;
  color: #bfdbfe;
  margin-top: 0.25rem;
}

.sidebar-body {
  padding: 1.25rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
}

.sidebar-label {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #93c5fd;
  padding-left: 0.35rem;
}

.nav-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.nav-card {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.85rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.09);
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: all 0.2s ease;
}

.nav-card:hover {
  background: rgba(255, 255, 255, 0.16);
  transform: translateY(-1px);
}

.nav-card.active {
  background: #ffffff;
  color: #0f172a;
  border-color: #ffffff;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.2);
}

.nav-num {
  background: #f59e0b;
  color: #1e293b;
  font-weight: 800;
  font-size: 0.78rem;
  padding: 0.25rem 0.5rem;
  border-radius: 8px;
  flex-shrink: 0;
  margin-top: 0.1rem;
}

.nav-card.active .nav-num {
  background: #1d4ed8;
  color: #ffffff;
}

.nav-text {
  display: flex;
  flex-direction: column;
}

.nav-text strong {
  font-size: 0.92rem;
  line-height: 1.3;
}

.nav-text small {
  font-size: 0.77rem;
  opacity: 0.82;
  margin-top: 0.2rem;
  line-height: 1.35;
}

.sidebar-tip {
  margin-top: auto;
  background: rgba(15, 23, 42, 0.28);
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 0.9rem;
  border-radius: 12px;
  font-size: 0.8rem;
  color: #e2e8f0;
}

.sidebar-tip strong {
  color: #fcd34d;
  display: block;
  margin-bottom: 0.25rem;
}

@media (max-width: 900px) {
  .sidebar {
    width: 100%;
    min-height: auto;
    position: static;
  }
}
</style>
