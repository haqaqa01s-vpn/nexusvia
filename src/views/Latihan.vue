<script setup>
import { ref } from 'vue'
import { daftarSoal } from '../data/soalData.js'
import SimulasiGraf from '../components/interactive/SimulasiGraf.vue'
import KuisCepat from '../components/interactive/KuisCepat.vue'

const terbuka = ref({})

function togglePembahasan(id) {
  terbuka.value[id] = !terbuka.value[id]
}
</script>

<template>
  <div class="latihan-page">
    <!-- Simulator Graf Interaktif -->
    <SimulasiGraf />

    <!-- 6 Contoh Soal Berjenjang -->
    <section class="soal-section">
      <div class="section-head">
        <h2>6 Contoh Soal Orisinal Berjenjang &amp; Pembahasan</h2>
        <p>Klik tombol pembahasan di setiap soal untuk melihat langkah penyelesaian terstruktur.</p>
      </div>

      <article v-for="soal in daftarSoal" :key="soal.id" class="soal-card">
        <div class="soal-meta">
          <span class="badge" :class="soal.badgeClass">Tingkat: {{ soal.level }}</span>
          <span class="konteks-tag">{{ soal.konteks }}</span>
        </div>

        <h3>{{ soal.judul }}</h3>
        <p class="soal-text">{{ soal.pertanyaan }}</p>

        <button class="btn-toggle" @click="togglePembahasan(soal.id)">
          {{ terbuka[soal.id] ? 'Sembunyikan Pembahasan ▲' : 'Lihat Pembahasan Langkah demi Langkah ▼' }}
        </button>

        <div v-if="terbuka[soal.id]" class="pembahasan-box">
          <ol>
            <li v-for="(step, idx) in soal.langkah" :key="idx">{{ step }}</li>
          </ol>
          <div class="jawaban-akhir">
            <strong>Kesimpulan Jawaban:</strong> {{ soal.jawabanSingkat }}
          </div>
        </div>
      </article>
    </section>

    <!-- Kuis Cepat Mandiri -->
    <KuisCepat />
  </div>
</template>

<style scoped>
.section-head {
  margin-bottom: 1.25rem;
}

.section-head h2 {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--primary-dark);
}

.section-head p {
  color: var(--text-muted);
  font-size: 0.94rem;
}

.soal-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  margin-bottom: 1.15rem;
  box-shadow: var(--shadow-sm);
}

.soal-meta {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.55rem;
  flex-wrap: wrap;
}

.konteks-tag {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 600;
}

.soal-card h3 {
  font-size: 1.1rem;
  color: var(--text);
  margin-bottom: 0.55rem;
}

.soal-text {
  font-size: 0.95rem;
  color: #1e293b;
  margin-bottom: 1rem;
}

.btn-toggle {
  background: var(--primary-soft);
  color: var(--primary-dark);
  border: 1px solid #bfdbfe;
  padding: 0.55rem 1rem;
  border-radius: 9px;
  font-weight: 700;
  font-size: 0.88rem;
  cursor: pointer;
}

.btn-toggle:hover {
  background: #bfdbfe;
}

.pembahasan-box {
  margin-top: 1rem;
  background: #f8fafc;
  border-left: 4px solid var(--primary);
  padding: 1rem 1.2rem;
  border-radius: 0 10px 10px 0;
}

.pembahasan-box ol {
  margin-left: 1.2rem;
  font-size: 0.92rem;
}

.pembahasan-box li {
  margin-bottom: 0.5rem;
}

.jawaban-akhir {
  margin-top: 0.75rem;
  background: var(--success-soft);
  color: #065f46;
  padding: 0.6rem 0.9rem;
  border-radius: 8px;
  font-size: 0.9rem;
}
</style>
