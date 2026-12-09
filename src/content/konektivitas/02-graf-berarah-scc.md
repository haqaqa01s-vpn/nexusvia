## 1.4 Konektivitas pada Graf Berarah (Directed Graph)

Pada graf berarah (*digraph*), arah panah menentukan apakah suatu simpul dapat dijangkau dari simpul lain dan kembali lagi:

- **Strongly Connected (Terhubung Kuat):** Graf berarah di mana terdapat rute berarah bolak-balik (*directed path* dari `u` ke `v` **dan** dari `v` ke `u`) untuk setiap pasang simpul di dalam graf.
- **Weakly Connected (Terhubung Lemah):** Graf berarah yang tidak terhubung kuat, tetapi akan menjadi graf terhubung (*connected*) apabila seluruh arah panahnya diabaikan atau diubah menjadi garis tak berarah.
- **Strongly Connected Components (SCC):** Subgraf maksimal di dalam sebuah graf berarah yang simpul-simpulnya saling terhubung kuat satu sama lain.

| Tipe Konektivitas Digraph | Syarat Utama | Contoh Kasus Nyata |
| :--- | :--- | :--- |
| **Strongly Connected** | Setiap simpul bisa saling menjangkau dua arah mengikuti panah | Jaringan jalan dua arah / rute bolak-balik lengkap |
| **Weakly Connected** | Tidak semua bisa kembali mengikuti panah, tapi utuh jika panah diabaikan | Alur halaman web yang punya halaman *dead-end* |
| **SCC** | Kelompok simpul maksimal yang saling terhubung kuat di dalamnya | *Cluster* layanan mikro yang saling berkomunikasi dua arah |
