<script setup>
const kurikulumCards = [
  {
    tag: 'Topik 01',
    judul: 'Perjalanan pada Graf',
    poin: [
      'Walk, Trail, dan Path (Simple Path)',
      'Lintasan terbuka, tertutup, Circuit & Cycle',
      'Konsep rute khusus Euler dan Hamilton'
    ],
    link: '/materi/path'
  },
  {
    tag: 'Topik 02',
    judul: 'Konektivitas Graf',
    poin: [
      'Connected vs. Disconnected & komponen terhubung',
      'Cut Vertex (titik potong) dan Bridge (jembatan)',
      'Graf berarah: Strongly, Weakly & SCC'
    ],
    link: '/materi/konektivitas'
  },
  {
    tag: 'Latihan & Lab',
    judul: 'Contoh Soal & Simulasi',
    poin: [
      '6 soal berjenjang (Dasar – Tantangan)',
      'Simulator graf interaktif & kuis mandiri',
      'Pembahasan langkah demi langkah terstruktur'
    ],
    link: '/materi/latihan'
  }
]

const anggota = [
  {
    nama: 'Hadiqa',
    nim: '10626010',
    peran: 'Koordinator, Pengembang Web & Fitur Interaktif'
  },
  {
    nama: 'Nicu Rahmat Jujur',
    nim: '10626022',
    peran: 'Penyusun Materi, Diagram Graf & Video'
  },
  {
    nama: 'Khanza Kania Putri',
    nim: '10626014',
    peran: 'Penyusun Soal, Studi Kasus & Dokumentasi'
  }
]
</script>

<template>
  <div class="home-page">
    <!-- Top Navbar -->
    <header class="topbar">
      <div class="container topbar-inner">
        <div class="brand-area">
          <span class="logo-badge">G</span>
          <span class="brand-name">Path &amp; Konektivitas Graf</span>
        </div>
        <span class="course-pill">MTD106 • Matematika Diskrit • Kelompok 8</span>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="badge badge-blue">MODUL PEMBELAJARAN INTERAKTIF</span>
          <h1>Memahami Struktur Jaringan Melalui Path &amp; Konektivitas Graf</h1>
          <p class="hero-desc">
            Pelajari konsep dasar perjalanan pada graf (<em>Walk, Trail, Path, Euler, Hamilton</em>), analisis titik rawan jaringan (<em>Cut Vertex &amp; Bridge</em>), konektivitas graf berarah (<em>SCC</em>), serta uji pemahaman melalui simulator graf interaktif.
          </p>
          <div class="hero-cta">
            <router-link to="/materi/path" class="btn-start">
              Mulai Belajar →
            </router-link>
            <router-link to="/materi/latihan" class="btn-outline">
              Coba Lab Simulasi
            </router-link>
          </div>
        </div>

        <!-- Ilustrasi Hero Graf -->
        <div class="hero-visual">
          <svg viewBox="0 0 360 240" class="hero-svg">
            <line x1="70" y1="65" x2="180" y2="45" stroke="#93c5fd" stroke-width="3" />
            <line x1="180" y1="45" x2="290" y2="95" stroke="#f59e0b" stroke-width="4" />
            <line x1="70" y1="65" x2="130" y2="175" stroke="#f59e0b" stroke-width="4" />
            <line x1="130" y1="175" x2="255" y2="185" stroke="#93c5fd" stroke-width="3" />
            <line x1="180" y1="45" x2="130" y2="175" stroke="#f59e0b" stroke-width="4" />
            <line x1="290" y1="95" x2="255" y2="185" stroke="#93c5fd" stroke-width="3" />

            <circle cx="70" cy="65" r="18" fill="#1d4ed8" />
            <text x="70" y="70" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">v1</text>

            <circle cx="180" cy="45" r="18" fill="#f59e0b" />
            <text x="180" y="50" text-anchor="middle" fill="#0f172a" font-weight="800" font-size="13">v2</text>

            <circle cx="290" cy="95" r="18" fill="#1d4ed8" />
            <text x="290" y="100" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">v3</text>

            <circle cx="130" cy="175" r="18" fill="#059669" />
            <text x="130" y="180" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">v4</text>

            <circle cx="255" cy="185" r="18" fill="#1d4ed8" />
            <text x="255" y="190" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">v5</text>
          </svg>
        </div>
      </div>
    </section>

    <!-- Ringkasan Materi -->
    <section class="section-materi">
      <div class="container">
        <div class="section-heading">
          <h2>Peta Kurikulum Modul</h2>
          <p>Pilih topik untuk langsung masuk ke ruang belajar bersidebar</p>
        </div>

        <div class="cards-grid">
          <router-link
            v-for="card in kurikulumCards"
            :key="card.tag"
            :to="card.link"
            class="topic-card"
          >
            <span class="badge badge-blue">{{ card.tag }}</span>
            <h3>{{ card.judul }}</h3>
            <ul>
              <li v-for="p in card.poin" :key="p">{{ p }}</li>
            </ul>
            <span class="card-link">Buka Modul →</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Footer Tim Kelompok 8 -->
    <footer class="team-footer">
      <div class="container">
        <h3>Disusun oleh Kelompok 8 — Teknologi Rekayasa Perangkat Lunak</h3>
        <div class="team-grid">
          <div v-for="m in anggota" :key="m.nim" class="member-card">
            <strong>{{ m.nama }}</strong>
            <span class="nim">NIM: {{ m.nim }}</span>
            <p>{{ m.peran }}</p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.container {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.topbar {
  background: #1d4ed8;
  color: #ffffff;
  padding: 0.95rem 0;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.12);
}

.topbar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.brand-area {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-weight: 800;
  font-size: 1.1rem;
}

.logo-badge {
  background: #f59e0b;
  color: #0f172a;
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
}

.course-pill {
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.28);
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
}

.hero {
  padding: 3.5rem 0 2.75rem;
  background: linear-gradient(180deg, #eff6ff 0%, #f8fafc 100%);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.9fr;
  gap: 2.25rem;
  align-items: center;
}

.hero h1 {
  font-size: 2.15rem;
  font-weight: 800;
  line-height: 1.22;
  color: #0f172a;
  margin: 0.75rem 0 1rem;
}

.hero-desc {
  color: var(--text-muted);
  font-size: 1.02rem;
  margin-bottom: 1.5rem;
}

.hero-cta {
  display: flex;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.btn-start {
  background: #f59e0b;
  color: #0f172a;
  font-weight: 800;
  padding: 0.8rem 1.5rem;
  border-radius: 10px;
  box-shadow: 0 6px 16px rgba(245, 158, 11, 0.3);
  transition: transform 0.15s;
}

.btn-start:hover {
  transform: translateY(-2px);
}

.btn-outline {
  background: #ffffff;
  color: var(--primary-dark);
  border: 1.5px solid #bfdbfe;
  font-weight: 700;
  padding: 0.8rem 1.35rem;
  border-radius: 10px;
}

.hero-visual {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 1rem;
  box-shadow: var(--shadow-md);
}

.hero-svg {
  width: 100%;
  height: auto;
}

.section-materi {
  padding: 2.5rem 0 3.5rem;
}

.section-heading {
  text-align: center;
  margin-bottom: 2rem;
}

.section-heading h2 {
  font-size: 1.65rem;
  font-weight: 800;
  color: var(--primary-dark);
}

.section-heading p {
  color: var(--text-muted);
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 1.35rem;
}

.topic-card {
  background: #ffffff;
  border: 1.5px solid #dbeafe;
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  transition: all 0.2s ease;
  box-shadow: var(--shadow-sm);
}

.topic-card:hover {
  border-color: var(--primary);
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.topic-card h3 {
  font-size: 1.2rem;
  color: var(--primary-dark);
  margin: 0.75rem 0 0.65rem;
}

.topic-card ul {
  margin-left: 1.15rem;
  color: var(--text-muted);
  font-size: 0.92rem;
  flex: 1;
}

.topic-card li {
  margin-bottom: 0.45rem;
}

.card-link {
  margin-top: 1.1rem;
  font-weight: 700;
  color: var(--primary);
  font-size: 0.92rem;
}

.team-footer {
  background: #1d4ed8;
  color: #ffffff;
  padding: 2.5rem 0;
}

.team-footer h3 {
  text-align: center;
  margin-bottom: 1.35rem;
  font-size: 1.15rem;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
}

.member-card {
  background: #f59e0b;
  color: #0f172a;
  padding: 1.15rem 1.25rem;
  border-radius: 12px;
  text-align: center;
}

.member-card strong {
  display: block;
  font-size: 1.05rem;
}

.member-card .nim {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 700;
  background: rgba(15, 23, 42, 0.12);
  padding: 0.15rem 0.55rem;
  border-radius: 6px;
  margin: 0.25rem 0 0.4rem;
}

.member-card p {
  font-size: 0.86rem;
  font-weight: 500;
}

@media (max-width: 820px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }
}
</style>
