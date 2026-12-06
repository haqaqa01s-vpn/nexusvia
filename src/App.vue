<template>
  <div class="layout-utama">
    <!-- Sidebar Kiri -->
    <aside class="sidebar">
      <h3>Menu Aplikasi</h3>
      <nav>
        <RouterLink to="/path">Path</RouterLink>
        <RouterLink to="/konektivitas">Konektivitas</RouterLink>
      </nav>
    </aside>

    <!-- Halaman Muncul di Sini -->
    <main class="konten-utama">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.layout-utama {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 240px;
  background-color: #1e293b;
  color: white;
  padding: 20px;
}

.sidebar nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
}

.sidebar a {
  color: #cbd5e1;
  text-decoration: none;
  padding: 10px 14px;
  border-radius: 6px;
}

.sidebar a.router-link-active {
  background-color: #3b82f6;
  color: white;
}

.konten-utama {
  flex: 1;
  padding: 24px;
  background-color: #f8fafc;
}
</style>
