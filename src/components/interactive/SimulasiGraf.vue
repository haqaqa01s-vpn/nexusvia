<script setup>
import { ref, computed } from 'vue'

const nodes = [
  { id: 'H', label: 'Home (H)', x: 80, y: 110 },
  { id: 'K', label: 'Katalog (K)', x: 210, y: 55 },
  { id: 'D', label: 'Detail (D)', x: 350, y: 55 },
  { id: 'R', label: 'Keranjang (R)', x: 280, y: 165 },
  { id: 'C', label: 'Checkout (C)', x: 450, y: 165 }
]

const edges = [
  ['H', 'K'],
  ['K', 'D'],
  ['D', 'R'],
  ['R', 'K'],
  ['R', 'C']
]

const routeSeq = ref(['H'])
const pesanError = ref('')

function isAdjacent(a, b) {
  return edges.some(([u, v]) => (u === a && v === b) || (u === b && v === a))
}

function pilihSimpul(id) {
  pesanError.value = ''
  const last = routeSeq.value[routeSeq.value.length - 1]
  if (last === id) {
    pesanError.value = `Simpul ${id} baru saja diklik. Pilih simpul tetangga yang terhubung sisi.`
    return
  }
  if (!isAdjacent(last, id)) {
    pesanError.value = `Tidak ada sisi langsung antara ${last} dan ${id}!`
    return
  }
  routeSeq.value.push(id)
}

function resetRute() {
  routeSeq.value = ['H']
  pesanError.value = ''
}

const analisisRute = computed(() => {
  const seq = routeSeq.value
  if (seq.length < 2) {
    return {
      status: 'Menunggu Langkah',
      warna: 'badge-blue',
      detail: 'Klik simpul tetangga pada graf di atas (misal K → D → R) untuk menganalisis jenis perjalanan.'
    }
  }

  const usedEdges = new Set()
  let repeatEdge = false
  for (let i = 0; i < seq.length - 1; i++) {
    const key = [seq[i], seq[i + 1]].sort().join('-')
    if (usedEdges.has(key)) repeatEdge = true
    usedEdges.add(key)
  }

  const isClosed = seq[0] === seq[seq.length - 1]
  const internalNodes = isClosed ? seq.slice(0, -1) : seq
  const hasRepeatVertex = new Set(internalNodes).size !== internalNodes.length

  if (repeatEdge) {
    return {
      status: 'Walk (Jalan)',
      warna: 'badge-amber',
      detail: 'Terdapat sisi yang dilewati lebih dari sekali, sehingga perjalanan ini diklasifikasikan sebagai Walk.'
    }
  }
  if (isClosed && !hasRepeatVertex && seq.length >= 4) {
    return {
      status: 'Cycle (Siklus)',
      warna: 'badge-green',
      detail: 'Perjalanan tertutup (awal = akhir) tanpa mengulang sisi maupun simpul internal!'
    }
  }
  if (isClosed) {
    return {
      status: 'Circuit (Sirkuit)',
      warna: 'badge-blue',
      detail: 'Perjalanan tertutup tanpa mengulang sisi, namun ada simpul internal yang dikunjungi ulang.'
    }
  }
  if (!hasRepeatVertex) {
    return {
      status: 'Simple Path (Lintasan)',
      warna: 'badge-green',
      detail: 'Perjalanan terbuka dengan semua simpul dan sisi unik (tidak ada pengulangan).'
    }
  }
  return {
    status: 'Trail Terbuka',
    warna: 'badge-blue',
    detail: 'Tidak ada sisi yang diulang, tetapi terdapat simpul yang dikunjungi lebih dari satu kali.'
  }
})

function isEdgeTraversed(u, v) {
  for (let i = 0; i < routeSeq.value.length - 1; i++) {
    const a = routeSeq.value[i]
    const b = routeSeq.value[i + 1]
    if ((a === u && b === v) || (a === v && b === u)) return true
  }
  return false
}
</script>

<template>
  <div class="sim-card">
    <div class="sim-header">
      <div>
        <span class="badge badge-amber">LAB INTERAKTIF</span>
        <h3>Simulator Klasifikasi Perjalanan Graf (Studi Kasus E-Commerce)</h3>
      </div>
      <button class="btn-reset" @click="resetRute">Reset Rute</button>
    </div>

    <p class="sim-desc">
      Klik simpul secara berurutan mengikuti garis penghubung untuk menguji perbedaan <strong>Walk</strong>, <strong>Trail</strong>, <strong>Path</strong>, <strong>Circuit</strong>, dan <strong>Cycle</strong>.
    </p>

    <svg viewBox="0 0 540 220" class="sim-svg">
      <line
        v-for="([u, v], idx) in edges"
        :key="idx"
        :x1="nodes.find(n => n.id === u).x"
        :y1="nodes.find(n => n.id === u).y"
        :x2="nodes.find(n => n.id === v).x"
        :y2="nodes.find(n => n.id === v).y"
        :class="isEdgeTraversed(u, v) ? 'edge-on' : 'edge-off'"
      />

      <g
        v-for="node in nodes"
        :key="node.id"
        class="node-group"
        @click="pilihSimpul(node.id)"
      >
        <circle
          :cx="node.x"
          :cy="node.y"
          r="20"
          :class="{
            'node-current': routeSeq[routeSeq.length - 1] === node.id,
            'node-visited': routeSeq.includes(node.id)
          }"
        />
        <text :x="node.x" :y="node.y + 5" text-anchor="middle" class="node-txt">
          {{ node.id }}
        </text>
        <text :x="node.x" :y="node.y + 34" text-anchor="middle" class="node-sub">
          {{ node.label }}
        </text>
      </g>
    </svg>

    <p v-if="pesanError" class="error-msg">{{ pesanError }}</p>

    <div class="result-panel">
      <div class="route-display">
        <span>Urutan Rute:</span>
        <code>{{ routeSeq.join(' → ') }}</code>
      </div>
      <div class="class-display">
        <span class="badge" :class="analisisRute.warna">{{ analisisRute.status }}</span>
        <p>{{ analisisRute.detail }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sim-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  box-shadow: var(--shadow-md);
  margin-bottom: 1.75rem;
}

.sim-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0.65rem;
}

.sim-header h3 {
  font-size: 1.15rem;
  margin-top: 0.35rem;
  color: var(--primary-dark);
}

.sim-desc {
  font-size: 0.92rem;
  color: var(--text-muted);
  margin-bottom: 1rem;
}

.btn-reset {
  background: var(--surface-alt);
  border: 1px solid var(--border);
  padding: 0.45rem 0.9rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.btn-reset:hover {
  background: #e2e8f0;
}

.sim-svg {
  width: 100%;
  max-height: 230px;
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 12px;
}

.edge-off {
  stroke: #cbd5e1;
  stroke-width: 3;
}

.edge-on {
  stroke: #1d4ed8;
  stroke-width: 4.5;
}

.node-group {
  cursor: pointer;
}

.node-group circle {
  fill: #64748b;
  transition: all 0.2s;
}

.node-group circle.node-visited {
  fill: #1d4ed8;
}

.node-group circle.node-current {
  fill: #f59e0b;
  stroke: #1e3a8a;
  stroke-width: 3;
}

.node-txt {
  fill: #ffffff;
  font-weight: 800;
  font-size: 13px;
}

.node-sub {
  fill: #334155;
  font-size: 11px;
  font-weight: 600;
}

.error-msg {
  margin-top: 0.65rem;
  color: var(--danger);
  font-size: 0.88rem;
  font-weight: 600;
}

.result-panel {
  margin-top: 1rem;
  background: var(--surface-alt);
  padding: 1rem;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.route-display {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  font-size: 0.9rem;
  font-weight: 600;
}

.class-display {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.class-display p {
  font-size: 0.9rem;
  color: var(--text);
}
</style>
