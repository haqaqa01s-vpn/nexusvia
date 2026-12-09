<script setup>
defineProps({
  tipe: {
    type: String,
    required: true // 'path-euler' | 'bridge-cut' | 'digraph-scc'
  }
})
</script>

<template>
  <figure class="diagram-box">
    <!-- Diagram 1: Perbandingan Lintasan & Cycle -->
    <svg v-if="tipe === 'path-euler'" viewBox="0 0 640 210" class="graf-svg">
      <!-- Kiri: Simple Path -->
      <text x="150" y="24" text-anchor="middle" class="svg-title">Contoh Simple Path (A → B → C → D)</text>
      <line x1="60" y1="110" x2="130" y2="65" class="edge-active" />
      <line x1="130" y1="65" x2="210" y2="145" class="edge-active" />
      <line x1="210" y1="145" x2="260" y2="85" class="edge-active" />
      <line x1="60" y1="110" x2="210" y2="145" class="edge-muted" />
      <circle cx="60" cy="110" r="16" class="node-start" />
      <text x="60" y="115" text-anchor="middle" class="node-label">A</text>
      <circle cx="130" cy="65" r="16" class="node-blue" />
      <text x="130" y="70" text-anchor="middle" class="node-label">B</text>
      <circle cx="210" cy="145" r="16" class="node-blue" />
      <text x="210" y="150" text-anchor="middle" class="node-label">C</text>
      <circle cx="260" cy="85" r="16" class="node-end" />
      <text x="260" y="90" text-anchor="middle" class="node-label">D</text>
      <text x="155" y="190" text-anchor="middle" class="svg-caption">Semua simpul & sisi unik (Terbuka)</text>

      <!-- Garis Pemisah -->
      <line x1="320" y1="20" x2="320" y2="195" stroke="#cbd5e1" stroke-dasharray="4 4" />

      <!-- Kanan: Sirkuit Euler -->
      <text x="485" y="24" text-anchor="middle" class="svg-title">Graf Eulerian (Semua Derajat Genap)</text>
      <polygon points="485,55 565,110 485,165 405,110" fill="none" class="edge-amber" />
      <circle cx="485" cy="55" r="15" class="node-blue" />
      <text x="485" y="60" text-anchor="middle" class="node-label">v1</text>
      <circle cx="565" cy="110" r="15" class="node-blue" />
      <text x="565" y="115" text-anchor="middle" class="node-label">v2</text>
      <circle cx="485" cy="165" r="15" class="node-blue" />
      <text x="485" y="170" text-anchor="middle" class="node-label">v3</text>
      <circle cx="405" cy="110" r="15" class="node-blue" />
      <text x="405" y="115" text-anchor="middle" class="node-label">v4</text>
      <text x="485" y="192" text-anchor="middle" class="svg-caption">deg(v) = 2 (genap) → Punya Sirkuit Euler</text>
    </svg>

    <!-- Diagram 2: Graf Halter (Cut Vertex & Bridge) -->
    <svg v-else-if="tipe === 'bridge-cut'" viewBox="0 0 640 210" class="graf-svg">
      <text x="320" y="24" text-anchor="middle" class="svg-title">Ilustrasi Cut Vertex (Titik Potong) &amp; Bridge (Jembatan)</text>
      <!-- Segitiga Kiri -->
      <line x1="110" y1="65" x2="110" y2="155" class="edge-muted" />
      <line x1="110" y1="65" x2="210" y2="110" class="edge-muted" />
      <line x1="110" y1="155" x2="210" y2="110" class="edge-muted" />
      <!-- Bridge -->
      <line x1="210" y1="110" x2="420" y2="110" class="edge-danger" />
      <rect x="275" y="84" width="80" height="20" rx="6" fill="#fee2e2" />
      <text x="315" y="98" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">BRIDGE</text>
      <!-- Segitiga Kanan -->
      <line x1="420" y1="110" x2="520" y2="65" class="edge-muted" />
      <line x1="420" y1="110" x2="520" y2="155" class="edge-muted" />
      <line x1="520" y1="65" x2="520" y2="155" class="edge-muted" />

      <!-- Nodes -->
      <circle cx="110" cy="65" r="15" class="node-blue" />
      <text x="110" y="70" text-anchor="middle" class="node-label">A</text>
      <circle cx="110" cy="155" r="15" class="node-blue" />
      <text x="110" y="160" text-anchor="middle" class="node-label">B</text>

      <circle cx="210" cy="110" r="17" class="node-danger" />
      <text x="210" y="115" text-anchor="middle" class="node-label">C</text>
      <text x="210" y="144" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">Cut Vertex</text>

      <circle cx="420" cy="110" r="17" class="node-danger" />
      <text x="420" y="115" text-anchor="middle" class="node-label">D</text>
      <text x="420" y="144" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">Cut Vertex</text>

      <circle cx="520" cy="65" r="15" class="node-blue" />
      <text x="520" y="70" text-anchor="middle" class="node-label">E</text>
      <circle cx="520" cy="155" r="15" class="node-blue" />
      <text x="520" y="160" text-anchor="middle" class="node-label">F</text>

      <text x="320" y="192" text-anchor="middle" class="svg-caption">Jika sisi {C, D} atau simpul C / D dihapus, graf terpecah menjadi 2 komponen</text>
    </svg>

    <!-- Diagram 3: Strongly vs Weakly Connected Digraph -->
    <svg v-else viewBox="0 0 640 210" class="graf-svg">
      <defs>
        <marker id="arrow-blue" markerWidth="8" markerHeight="8" refX="22" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="#1d4ed8" />
        </marker>
        <marker id="arrow-amber" markerWidth="8" markerHeight="8" refX="22" refY="3" orient="auto">
          <path d="M0,0 L0,6 L7,3 z" fill="#d97706" />
        </marker>
      </defs>

      <!-- Kiri: Strongly Connected -->
      <text x="155" y="24" text-anchor="middle" class="svg-title">Strongly Connected (Siklus Berarah)</text>
      <line x1="90" y1="75" x2="220" y2="75" class="edge-active" marker-end="url(#arrow-blue)" />
      <line x1="220" y1="75" x2="155" y2="155" class="edge-active" marker-end="url(#arrow-blue)" />
      <line x1="155" y1="155" x2="90" y2="75" class="edge-active" marker-end="url(#arrow-blue)" />
      <circle cx="90" cy="75" r="15" class="node-blue" />
      <text x="90" y="80" text-anchor="middle" class="node-label">P</text>
      <circle cx="220" cy="75" r="15" class="node-blue" />
      <text x="220" y="80" text-anchor="middle" class="node-label">S</text>
      <circle cx="155" cy="155" r="15" class="node-blue" />
      <text x="155" y="160" text-anchor="middle" class="node-label">B</text>
      <text x="155" y="192" text-anchor="middle" class="svg-caption">Semua simpul saling terhubung bolak-balik</text>

      <line x1="320" y1="20" x2="320" y2="195" stroke="#cbd5e1" stroke-dasharray="4 4" />

      <!-- Kanan: Weakly Connected -->
      <text x="485" y="24" text-anchor="middle" class="svg-title">Weakly Connected (Ada Dead-End)</text>
      <line x1="400" y1="110" x2="485" y2="110" class="edge-amber" marker-end="url(#arrow-amber)" />
      <line x1="485" y1="110" x2="570" y2="110" class="edge-amber" marker-end="url(#arrow-amber)" />
      <circle cx="400" cy="110" r="15" class="node-blue" />
      <text x="400" y="115" text-anchor="middle" class="node-label">M</text>
      <circle cx="485" cy="110" r="15" class="node-blue" />
      <text x="485" y="115" text-anchor="middle" class="node-label">K</text>
      <circle cx="570" cy="110" r="15" class="node-danger" />
      <text x="570" y="115" text-anchor="middle" class="node-label">T</text>
      <text x="485" y="192" text-anchor="middle" class="svg-caption">Dari T tidak ada panah keluar menuju M</text>
    </svg>
  </figure>
</template>

<style scoped>
.diagram-box {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1rem;
  margin: 1.25rem 0;
  box-shadow: var(--shadow-sm);
}

.graf-svg {
  width: 100%;
  height: auto;
  display: block;
}

.svg-title {
  font-size: 13px;
  font-weight: 700;
  fill: #0f172a;
}

.svg-caption {
  font-size: 11.5px;
  fill: #475569;
}

.edge-active {
  stroke: #1d4ed8;
  stroke-width: 3.5;
}

.edge-amber {
  stroke: #d97706;
  stroke-width: 3.5;
}

.edge-danger {
  stroke: #dc2626;
  stroke-width: 4;
  stroke-dasharray: 6 4;
}

.edge-muted {
  stroke: #94a3b8;
  stroke-width: 2.5;
}

.node-blue {
  fill: #1d4ed8;
}

.node-start {
  fill: #059669;
}

.node-end {
  fill: #f59e0b;
}

.node-danger {
  fill: #dc2626;
}

.node-label {
  fill: #ffffff;
  font-size: 12px;
  font-weight: 700;
}
</style>
