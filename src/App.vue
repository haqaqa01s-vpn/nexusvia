<script setup>
import { useRoute, useRouter } from 'vue-router'
import knowledgeGraphImg from './assets/knowledge-graph.png'

const route = useRoute()
const router = useRouter()

const ringkasanMateri = [
  {
    badge: 'Topik 01',
    judul: 'Perjalanan pada Graf',
    poin: [
      'Walk, Trail, dan Path (Simple Path)',
      'Lintasan terbuka, tertutup, Circuit & Cycle',
      'Konsep rute khusus Euler dan Hamilton'
    ]
  },
  {
    badge: 'Topik 02',
    judul: 'Konektivitas Graf',
    poin: [
      'Connected vs. Disconnected & komponen terhubung',
      'Cut Vertex (titik potong) dan Bridge (jembatan)',
      'Graf berarah: Strongly, Weakly & SCC'
    ]
  },
  {
    badge: 'Latihan',
    judul: 'Contoh Soal & Pembahasan',
    poin: [
      'Latihan soal berjenjang (Dasar – Tantangan)',
      'Studi kasus & konteks rekayasa perangkat lunak',
      'Pembahasan langkah demi langkah yang terstruktur'
    ]
  }
]

const anggotaKelompok = [
  { nama: 'Hadiqa', peran: 'Koordinator & Pengembangan Web' },
  { nama: 'Nicu Rahmat Jujur', peran: 'Materi, Diagram & Video' },
  { nama: 'Khanza Kania Putri', peran: 'Soal, Studi Kasus & Dokumentasi' }
]

function handleMulaiBelajar() {
  router.push('/materi/path')
}
</script>

<template>
  <!-- Tampilkan Materi.vue beserta isi materi saat masuk rute /materi -->
  <RouterView v-if="route.path !== '/'" />

  <!-- Halaman Dashboard (/) -->
  <div v-else class="dashboard-wrapper">
    <header class="top-header">
      <div class="header-inner">
        <div class="brand-group">
          <img
            :src="knowledgeGraphImg"
            alt="Logo Knowledge Graph"
            class="brand-logo"
          />
          <span class="brand-title">Path &amp; Konektivitas Graf</span>
        </div>
        <span class="header-course-badge">Matematika Diskrit • Kelompok 8</span>
      </div>
    </header>

    <main class="main-content">
      <section class="intro-section">
        <h1 class="section-heading">Tentang web &amp; materi</h1>
        <center>
          <p class="intro-text">
            Penjelasan singkat mengenai tujuan website ini dan ringkasan isi materi Path dan
            Konektivitas pada graf (konsep dasar perjalanan, rute khusus Euler &amp; Hamilton,
            konektivitas tak berarah &amp; berarah, beserta contoh soal/pembahasannya).
          </p>
        </center>
        <button type="button" class="btn-mulai" @click="handleMulaiBelajar">
          Mulai Belajar &rarr;
        </button>
      </section>

      <section class="summary-section">
        <h2 class="summary-heading">
          Ringkasan materi<br />
          Path dan Konektivitas
        </h2>

        <div class="cards-grid">
          <article v-for="item in ringkasanMateri" :key="item.judul" class="summary-card">
            <span class="card-badge">{{ item.badge }}</span>
            <h3 class="card-title">{{ item.judul }}</h3>
            <ul class="card-list">
              <li v-for="poin in item.poin" :key="poin">{{ poin }}</li>
            </ul>
          </article>
        </div>
      </section>
    </main>

    <footer class="about-footer">
      <div class="footer-inner">
        <h2 class="footer-heading">Tentang Pembuat:</h2>
        <div class="creators-grid">
          <div v-for="anggota in anggotaKelompok" :key="anggota.nama" class="creator-card">
            <div class="creator-name">{{ anggota.nama }}</div>
            <div class="creator-role">{{ anggota.peran }}</div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.dashboard-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f8fafc;
  color: #0f172a;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.top-header {
  background-color: #1d4ed8;
  padding: 12px 24px;
  border-bottom: 3px solid #38bdf8;
}

.header-inner {
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.brand-group {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo {
  width: 38px;
  height: 38px;
  object-fit: cover;
  border-radius: 6px;
  /* border: 2px solid #38bdf8; */
  display: block;
}

.brand-title {
  color: #f8fafc;
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.header-course-badge {
  background-color: #38bdf8;
  color: #0f172a;
  border: 1px solid #f8fafc;
  border-radius: 999px;
  padding: 5px 14px;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.main-content {
  flex: 1;
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
  padding: 36px 24px 52px;
  box-sizing: border-box;
}

.intro-section {
  margin-bottom: 48px;
}

.section-heading {
  margin: 0 0 12px;
  font-size: 1.8rem;
  font-weight: 600;
  color: #1d4ed8;
}

.intro-text {
  margin: 0 0 22px;
  max-width: 820px;
  font-size: 1.05rem;
  line-height: 1.65;
  color: #0f172a;
}

.btn-mulai {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: #f59e0b;
  color: #0f172a;
  border: 2px solid #1d4ed8;
  border-radius: 8px;
  padding: 11px 22px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.btn-mulai:hover {
  background-color: #38bdf8;
  transform: translateY(-1px);
}

.btn-mulai:active {
  transform: translateY(0);
}

.summary-section {
  margin-top: 12px;
}

.summary-heading {
  margin: 0 0 26px;
  text-align: center;
  font-size: 1.55rem;
  font-weight: 600;
  line-height: 1.35;
  color: #1d4ed8;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.summary-card {
  background-color: #f8fafc;
  border: 2px solid #1d4ed8;
  border-top: 5px solid #1d4ed8;
  border-radius: 10px;
  padding: 20px;
  color: #0f172a;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
}

.card-badge {
  align-self: flex-start;
  background-color: #38bdf8;
  color: #0f172a;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 6px;
  margin-bottom: 10px;
}

.card-title {
  margin: 0 0 12px;
  font-size: 1.15rem;
  font-weight: 700;
  color: #1d4ed8;
}

.card-list {
  margin: 0;
  padding-left: 18px;
  font-size: 0.95rem;
  line-height: 1.55;
  color: #0f172a;
}

.card-list li + li {
  margin-top: 6px;
}

.about-footer {
  background-color: #1d4ed8;
  padding: 28px 24px 36px;
  color: #f8fafc;
  border-top: 3px solid #38bdf8;
}

.footer-inner {
  max-width: 1120px;
  margin: 0 auto;
}

.footer-heading {
  margin: 0 0 18px;
  font-size: 1.25rem;
  font-weight: 600;
  color: #f8fafc;
}

.creators-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.creator-card {
  background-color: #f59e0b;
  color: #0f172a;
  border: 2px solid #38bdf8;
  border-radius: 10px;
  padding: 20px 16px;
  text-align: center;
  min-height: 110px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  box-sizing: border-box;
}

.creator-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: #0f172a;
}

.creator-role {
  font-size: 0.88rem;
  font-weight: 500;
  color: #0f172a;
}

@media (max-width: 860px) {
  .cards-grid,
  .creators-grid {
    grid-template-columns: 1fr;
  }
}
</style>