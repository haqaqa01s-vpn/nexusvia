# Pengantar & Konsep Dasar Perjalanan pada Graf

**Path** dan **Konektivitas** merupakan dua konsep fondasi utama dalam Teori Graf yang saling melengkapi untuk menganalisis struktur suatu jaringan:

- **Path (Lintasan):** Urutan langkah perjalanan dari satu titik (*simpul*) menuju titik lain melalui garis penghubung (*sisi*) tanpa melewati titik atau jalan yang sama lebih dari satu kali. Path memiliki titik awal dan titik akhir yang jelas serta menunjukkan jalur spesifik yang ditempuh.
- **Konektivitas (Connectivity):** Status atau ukuran kondisi yang menunjukkan apakah titik-titik di dalam jaringan saling terhubung satu sama lain, serta mengukur seberapa kokoh jaringan tersebut bertahan apabila terjadi pemutusan jalur.

> **Analogi Dunia RPL:** Bayangkan setiap halaman pada sebuah aplikasi web adalah **simpul (vertex)**, dan tautan (*link*) antarhalaman adalah **sisi (edge)**. **Path** adalah urutan klik pengguna dari halaman *Home* menuju *Checkout*, sedangkan **Konektivitas** memastikan seluruh halaman terhubung dalam satu sistem dan mengidentifikasi tautan mana yang jika rusak akan mengisolasi halaman lain.

## 1.1 Hierarki Perjalanan pada Graf (Walk, Trail, Path, Circuit, Cycle)

Sebelum menentukan apakah sebuah rute termasuk *Path* atau bukan, kita perlu memahami hierarki perjalanan pada graf berdasarkan aturan pengulangan simpul (*vertex*) dan sisi (*edge*):

1. **Walk (Jalan):** Urutan simpul dan sisi yang paling bebas, di mana simpul maupun sisi boleh dilewati berulang kali. Contoh: `v1 -> v2 -> v3 -> v2 -> v4`.
2. **Trail (Jejak):** *Walk* yang lebih spesifik, di mana **sisi tidak boleh diulang** sama sekali, tetapi simpul masih boleh dikunjungi lebih dari sekali.
3. **Path / Simple Path (Lintasan Sederhana):** Bentuk perjalanan paling ketat, di mana **simpul internal maupun sisi tidak boleh diulang** sama sekali (semua simpul dan sisi unik).
4. **Lintasan Terbuka vs. Tertutup:** Lintasan disebut **terbuka** apabila simpul awal dan simpul akhirnya berbeda (`v_awal != v_akhir`), sedangkan disebut **tertutup (closed)** apabila berawal dan berakhir pada simpul yang sama (`v_awal = v_akhir`).
5. **Circuit (Sirkuit) vs. Cycle (Siklus):** **Circuit** adalah perjalanan tertutup yang tidak mengulang sisi (*closed trail*), sedangkan **Cycle** adalah perjalanan tertutup tanpa pengulangan simpul internal (*closed path*, dengan panjang minimal 3 pada graf sederhana).

| Jenis Perjalanan | Awal = Akhir? | Boleh Ulang Sisi? | Boleh Ulang Simpul? |
| :--- | :---: | :---: | :---: |
| **Walk (Jalan)** | Bebas | Ya | Ya |
| **Trail (Jejak)** | Bebas | Tidak | Ya |
| **Path (Lintasan)** | Bebas (Terbuka) | Tidak | Tidak |
| **Circuit (Sirkuit)** | Ya (Tertutup) | Tidak | Ya |
| **Cycle (Siklus)** | Ya (Tertutup) | Tidak | Tidak *(kecuali awal = akhir)* |
