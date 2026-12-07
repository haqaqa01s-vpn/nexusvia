<script setup>
const daftarMateri = [
    {
        nomor: '01',
        judul: 'Path & Lintasan Graf',
        subjudul: 'Walk, Trail, Path, Euler & Hamilton',
        to: '/materi/path'
    },
    {
        nomor: '02',
        judul: 'Konektivitas Graf',
        subjudul: 'Connected, Cut Vertex, Bridge & SCC',
        to: '/materi/konektivitas'
    }
    // Tambahkan item menu baru di sini sesuai file yang kalian buat di src/views/
]
</script>

<template>
    <div class="materi-layout">
        <!-- Sidebar Kiri -->
        <aside class="sidebar">
            <div class="sidebar-header">
                <h2>Materi</h2>
            </div>

            <div class="sidebar-body">
                <div class="list-materi-panel">
                    <p class="panel-label">Daftar Topik</p>
                    <nav class="materi-nav">
                        <RouterLink v-for="item in daftarMateri" :key="item.to" :to="item.to" class="materi-item">
                            <span class="item-number">{{ item.nomor }}</span>
                            <div class="item-text">
                                <span class="item-title">{{ item.judul }}</span>
                                <span class="item-sub">{{ item.subjudul }}</span>
                            </div>
                        </RouterLink>
                    </nav>
                </div>
            </div>
        </aside>

        <!-- Area Kanan -->
        <div class="content-area">
            <header class="content-topbar">
                <RouterLink to="/" class="btn-back-dashboard">
                    &larr; Dashboard
                </RouterLink>
                <span class="topbar-info">Matematika Diskrit • Kelompok 8</span>
            </header>

            <main class="materi-reader">
                <RouterView />
            </main>
        </div>
    </div>
</template>

<style scoped>
.materi-layout {
    display: flex;
    min-height: 100vh;
    background-color: #f8fafc;
    color: #0f172a;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* Sidebar Kiri */
.sidebar {
    width: 280px;
    flex-shrink: 0;
    background-color: #1d4ed8;
    display: flex;
    flex-direction: column;
    border-right: 2px solid #1e40af;
}

.sidebar-header {
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-bottom: 2px solid #38bdf8;
    padding: 0 16px;
}

.sidebar-header h2 {
    margin: 0;
    color: #f8fafc;
    font-size: 1.25rem;
    font-weight: 600;
    letter-spacing: 0.02em;
}

.sidebar-body {
    flex: 1;
    padding: 16px;
    display: flex;
}

.list-materi-panel {
    flex: 1;
    background-color: #f8fafc;
    border-radius: 10px;
    padding: 16px 12px;
    border: 2px solid #38bdf8;
}

.panel-label {
    margin: 0 0 12px 6px;
    font-size: 0.78rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #1d4ed8;
}

.materi-nav {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.materi-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 12px;
    border-radius: 8px;
    text-decoration: none;
    color: #0f172a;
    background-color: #ffffff;
    border: 1px solid #cbd5e1;
    transition: all 0.2s ease;
}

.materi-item:hover {
    border-color: #38bdf8;
    background-color: #e0f2fe;
}

.materi-item.router-link-active {
    background-color: #1d4ed8;
    color: #f8fafc;
    border-color: #1d4ed8;
    box-shadow: 0 2px 6px rgba(29, 78, 216, 0.25);
}

.item-number {
    background-color: #38bdf8;
    color: #0f172a;
    font-size: 0.75rem;
    font-weight: 700;
    padding: 3px 7px;
    border-radius: 6px;
    flex-shrink: 0;
    margin-top: 2px;
}

.materi-item.router-link-active .item-number {
    background-color: #f59e0b;
    color: #0f172a;
}

.item-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.item-title {
    font-size: 0.95rem;
    font-weight: 600;
    line-height: 1.3;
}

.item-sub {
    font-size: 0.78rem;
    opacity: 0.85;
    line-height: 1.35;
}

/* Area Kanan */
.content-area {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
}

.content-topbar {
    height: 56px;
    background-color: #ffffff;
    border-bottom: 2px solid #e2e8f0;
    padding: 0 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.btn-back-dashboard {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    text-decoration: none;
    color: #0f172a;
    font-weight: 600;
    font-size: 0.95rem;
    padding: 6px 12px;
    border-radius: 6px;
    border: 1px solid #cbd5e1;
    background-color: #f8fafc;
    transition: all 0.15s ease;
}

.btn-back-dashboard:hover {
    background-color: #e0f2fe;
    border-color: #38bdf8;
    color: #1d4ed8;
}

.topbar-info {
    font-size: 0.85rem;
    font-weight: 600;
    color: #1d4ed8;
}

.materi-reader {
    flex: 1;
    padding: 28px 32px;
    background-color: #f8fafc;
    color: #0f172a;
}

@media (max-width: 768px) {
    .materi-layout {
        flex-direction: column;
    }

    .sidebar {
        width: 100%;
        border-right: none;
        border-bottom: 2px solid #1e40af;
    }

    .materi-reader {
        padding: 20px 16px;
    }
}
</style>