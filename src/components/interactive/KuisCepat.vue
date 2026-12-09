<script setup>
import { ref } from 'vue'
import { soalKuis } from '../../data/soalData.js'

const jawabanUser = ref({})
const sudahSubmit = ref(false)

function pilihOpsi(idxSoal, idxOpsi) {
  if (sudahSubmit.value) return
  jawabanUser.value[idxSoal] = idxOpsi
}

function hitungSkor() {
  let benar = 0
  soalKuis.forEach((s, idx) => {
    if (jawabanUser.value[idx] === s.jawaban) benar++
  })
  return benar
}

function resetKuis() {
  jawabanUser.value = {}
  sudahSubmit.value = false
}
</script>

<template>
  <div class="kuis-card">
    <div class="kuis-header">
      <div>
        <span class="badge badge-green">EVALUASI MANDIRI</span>
        <h3>Kuis Cepat Path &amp; Konektivitas Graf</h3>
      </div>
      <div v-if="sudahSubmit" class="skor-box">
        Skor: <strong>{{ hitungSkor() }} / {{ soalKuis.length }}</strong>
      </div>
    </div>

    <div v-for="(item, idx) in soalKuis" :key="idx" class="kuis-item">
      <p class="kuis-q">{{ idx + 1 }}. {{ item.pertanyaan }}</p>
      <div class="opsi-grid">
        <button
          v-for="(opsi, oIdx) in item.opsi"
          :key="oIdx"
          class="opsi-btn"
          :class="{
            selected: jawabanUser[idx] === oIdx,
            correct: sudahSubmit && oIdx === item.jawaban,
            wrong: sudahSubmit && jawabanUser[idx] === oIdx && oIdx !== item.jawaban
          }"
          @click="pilihOpsi(idx, oIdx)"
        >
          {{ String.fromCharCode(65 + oIdx) }}. {{ opsi }}
        </button>
      </div>
      <p v-if="sudahSubmit" class="kuis-explain">
        <strong>Pembahasan:</strong> {{ item.penjelasan }}
      </p>
    </div>

    <div class="kuis-actions">
      <button v-if="!sudahSubmit" class="btn-primary" @click="sudahSubmit = true">
        Periksa Jawaban
      </button>
      <button v-else class="btn-secondary" @click="resetKuis">
        Ulangi Kuis
      </button>
    </div>
  </div>
</template>

<style scoped>
.kuis-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  box-shadow: var(--shadow-md);
}

.kuis-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.2rem;
}

.kuis-header h3 {
  font-size: 1.15rem;
  margin-top: 0.35rem;
  color: var(--primary-dark);
}

.skor-box {
  background: var(--primary-soft);
  color: var(--primary-dark);
  padding: 0.5rem 1rem;
  border-radius: 10px;
  font-size: 0.95rem;
}

.kuis-item {
  padding: 1rem 0;
  border-top: 1px solid var(--border);
}

.kuis-q {
  font-weight: 600;
  margin-bottom: 0.65rem;
}

.opsi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.55rem;
}

.opsi-btn {
  text-align: left;
  padding: 0.65rem 0.85rem;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: #f8fafc;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.15s;
}

.opsi-btn:hover {
  border-color: var(--primary);
}

.opsi-btn.selected {
  background: var(--primary-soft);
  border-color: var(--primary);
  font-weight: 600;
}

.opsi-btn.correct {
  background: var(--success-soft);
  border-color: var(--success);
  color: #065f46;
  font-weight: 700;
}

.opsi-btn.wrong {
  background: var(--danger-soft);
  border-color: var(--danger);
  color: #991b1b;
}

.kuis-explain {
  margin-top: 0.6rem;
  font-size: 0.87rem;
  color: var(--text-muted);
  background: #f8fafc;
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
}

.kuis-actions {
  margin-top: 1.25rem;
}

.btn-primary {
  background: var(--primary);
  color: #ffffff;
  border: none;
  padding: 0.7rem 1.4rem;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
}

.btn-secondary {
  background: var(--accent);
  color: #0f172a;
  border: none;
  padding: 0.7rem 1.4rem;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;
}
</style>
