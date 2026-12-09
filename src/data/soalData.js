export const daftarSoal = [
  {
    id: 1,
    level: 'Dasar',
    badgeClass: 'badge-green',
    judul: 'Soal 1 – Klasifikasi Perjalanan pada Navigasi Halaman Website',
    konteks: 'Pemodelan Navigasi Web (RPL)',
    pertanyaan:
      'Sebuah aplikasi e-commerce memiliki 5 halaman utama yang dimodelkan sebagai simpul pada graf tak berarah: Home (H), Katalog (K), Detail Produk (D), Keranjang (R), dan Checkout (C). Himpunan sisi: E = {{H, K}, {K, D}, {D, R}, {R, K}, {R, C}}. Seorang penguji QA melakukan dua skenario penelusuran: Rute 1 = H -> K -> D -> R -> K dan Rute 2 = K -> D -> R -> K. Tentukan klasifikasi paling spesifik untuk Rute 1 dan Rute 2!',
    langkah: [
      'Analisis Rute 1 (H -> K -> D -> R -> K): Sisi yang dilewati adalah {H,K}, {K,D}, {D,R}, dan {R,K}. Tidak ada sisi yang dilewati lebih dari sekali sehingga memenuhi syarat Trail. Namun simpul K dikunjungi dua kali dengan simpul awal (H) berbeda dari simpul akhir (K), sehingga bukan Path. Jadi, Rute 1 adalah Trail terbuka.',
      'Analisis Rute 2 (K -> D -> R -> K): Perjalanan dimulai dan berakhir pada simpul yang sama (K) sehingga bersifat tertutup. Sisi yang dilewati seluruhnya berbeda dan tidak ada simpul internal yang berulang (panjang = 3). Jadi, Rute 2 adalah Cycle.'
    ],
    jawabanSingkat: 'Rute 1 = Trail Terbuka | Rute 2 = Cycle'
  },
  {
    id: 2,
    level: 'Dasar',
    badgeClass: 'badge-green',
    judul: 'Soal 2 – Konektivitas Jalur Wisata Pantai Sungailiat & Rute Euler',
    konteks: 'Pemetaan Pariwisata Bangka',
    pertanyaan:
      'Dinas Pariwisata Kabupaten Bangka memetakan destinasi wisata Sungailiat ke dalam graf tak berarah G dengan 6 simpul: Pantai Parai (P), Pantai Matras (M), Pantai Tanjung Pesona (T), Bukit Fathin (F), Pantai Tikus Emas (E), dan Pantai Tongaci (G1). Himpunan sisi: E = {{P, M}, {M, T}, {T, P}, {F, E}} (G1 terisolasi). 1) Apakah G Connected atau Disconnected dan berapa komponen terhubungnya? 2) Apakah subgraf {P, M, T} memiliki Sirkuit Euler?',
    langkah: [
      'Uji Keterhubungan: Tidak ada rangkaian sisi yang menghubungkan {P, M, T} dengan {F, E} maupun G1. Karena ada pasangan simpul tanpa lintasan penghubung, graf G adalah Disconnected Graph.',
      'Identifikasi Komponen Terhubung: Terdapat 3 komponen terhubung maksimal, yaitu Komponen 1 = {P, M, T}, Komponen 2 = {F, E}, dan Komponen 3 = {G1} (simpul terisolasi berderajat 0 tetap dihitung 1 komponen).',
      'Cek Sirkuit Euler pada {P, M, T}: Setiap simpul pada segitiga {P, M, T} berderajat 2 (genap) dan terhubung, sehingga memiliki Sirkuit Euler (contoh: P -> M -> T -> P).'
    ],
    jawabanSingkat: 'Disconnected Graph (3 Komponen) & Subgraf {P, M, T} memiliki Sirkuit Euler'
  },
  {
    id: 3,
    level: 'Menengah',
    badgeClass: 'badge-blue',
    judul: 'Soal 3 – Deteksi Bridge dan Cut Vertex pada Jaringan LAN Lab RPL',
    konteks: 'Topologi Jaringan Komputer',
    pertanyaan:
      'Topologi jaringan lokal (LAN) laboratorium RPL memiliki 6 perangkat: Router Utama (R1), Switch Lab A (SA), Switch Lab B (SB), Server Lokal (V1), PC Dosen (V2), dan Printer Jaringan (V3). Himpunan sisi: E = {{R1, SA}, {R1, SB}, {SA, SB}, {SB, V1}, {V1, V2}, {V1, V3}}. Tentukan semua Bridge (Jembatan) dan Cut Vertex (Titik Potong)!',
    langkah: [
      'Mencari Bridge (Teorema Siklus): Sisi {R1, SA}, {R1, SB}, dan {SA, SB} membentuk siklus segitiga R1 - SA - SB - R1 sehingga bukan bridge. Sebaliknya, sisi {SB, V1}, {V1, V2}, dan {V1, V3} tidak berada dalam siklus mana pun. Maka Bridge = {SB, V1}, {V1, V2}, dan {V1, V3}.',
      'Mencari Cut Vertex: Jika simpul SB dihapus, {R1, SA} terpisah dari {V1, V2, V3} (2 komponen). Jika simpul V1 dihapus, graf terpecah menjadi 3 komponen: {R1, SA, SB}, {V2}, dan {V3}. Maka Cut Vertex = SB dan V1.'
    ],
    jawabanSingkat: 'Bridge: {SB, V1}, {V1, V2}, {V1, V3} | Cut Vertex: SB, V1'
  },
  {
    id: 4,
    level: 'Menengah',
    badgeClass: 'badge-blue',
    judul: 'Soal 4 – Konektivitas Graf Berarah Rute Ekspedisi di Pulau Bangka',
    konteks: 'Logistik Satu Arah (Digraph)',
    pertanyaan:
      'Sebuah perusahaan ekspedisi merancang rute satu arah antar 4 kota: Pangkalpinang (P), Sungailiat (S), Koba (K), dan Toboali (T) dengan himpunan sisi berarah E = {(P, S), (S, P), (P, K), (K, T)}. Apakah graf berarah ini Strongly Connected atau Weakly Connected? Tentukan seluruh Strongly Connected Components (SCC)-nya!',
    langkah: [
      'Uji Strongly Connected: Terdapat lintasan berarah P -> K -> T, tetapi dari T tidak ada panah keluar (out-degree = 0) sehingga tidak bisa kembali ke P. Jadi graf tidak Strongly Connected.',
      'Uji Weakly Connected: Jika tanda panah diabaikan, sisi {P, S}, {P, K}, {K, T} menghubungkan keempat kota dalam 1 jaringan utuh. Maka graf bersifat Weakly Connected.',
      'Menentukan SCC: Simpul P dan S saling terhubung dua arah (P -> S dan S -> P) membentuk satu SCC {P, S}. Sementara K dan T tidak memiliki jalur kembali sehingga masing-masing menjadi SCC tunggal. Total ada 3 SCC: {P, S}, {K}, dan {T}.'
    ],
    jawabanSingkat: 'Weakly Connected | 3 SCC: {P, S}, {K}, {T}'
  },
  {
    id: 5,
    level: 'Tantangan',
    badgeClass: 'badge-amber',
    judul: 'Soal 5 – Analisis Rute Euler, Hamilton & Titik Rawan Cluster Server',
    konteks: 'Infrastruktur Data Center',
    pertanyaan:
      'Sebuah pusat data kampus memiliki 5 server: Load Balancer (L), Web Server (W), App Server (A), Database Utama (D), dan Backup Server (B) dengan koneksi kabel dua arah E = {{L, W}, {W, A}, {A, L}, {A, D}, {D, B}, {B, A}}. 1) Apakah terdapat Sirkuit Euler? 2) Apakah terdapat Siklus Hamilton? Jelaskan berdasarkan konsep Cut Vertex!',
    langkah: [
      'Cek Sirkuit Euler (Fokus Sisi): Derajat setiap simpul adalah deg(L)=2, deg(W)=2, deg(D)=2, deg(B)=2, dan deg(A)=4. Karena graf terhubung dan semua derajat genap, graf memiliki Sirkuit Euler (contoh: L -> W -> A -> D -> B -> A -> L).',
      'Cek Siklus Hamilton (Fokus Simpul): Jika simpul A dihapus, graf terpecah menjadi {L, W} dan {D, B}, sehingga A adalah Cut Vertex.',
      'Kesimpulan Siklus Hamilton: Untuk berpindah dari {L, W} ke {D, B} dan kembali lagi ke titik awal, perjalanan wajib melewati simpul A dua kali. Karena Siklus Hamilton melarang pengulangan simpul internal, maka TIDAK ada Siklus Hamilton (hanya ada Lintasan Hamilton terbuka, misal L -> W -> A -> D -> B).'
    ],
    jawabanSingkat: 'Memiliki Sirkuit Euler, tetapi TIDAK memiliki Siklus Hamilton (A adalah Cut Vertex)'
  },
  {
    id: 6,
    level: 'Tantangan',
    badgeClass: 'badge-amber',
    judul: 'Soal 6 – Optimasi Penambahan Sisi untuk Strong Connectivity',
    konteks: 'Optimasi Jaringan Distribusi',
    pertanyaan:
      'Jaringan distribusi logistik antar 5 wilayah di Bangka Belitung dimodelkan sebagai graf berarah D dengan simpul: Muntok (M), Belinyu (B), Sungailiat (S), Pangkalpinang (P), dan Toboali (T). Jalur saat ini: E = {(M, P), (P, S), (S, B), (B, P), (P, T)}. Tentukan SCC saat ini dan jumlah minimum sisi berarah baru agar seluruh jaringan menjadi Strongly Connected!',
    langkah: [
      'Identifikasi SCC Saat Ini: P, S, dan B membentuk siklus berarah P -> S -> B -> P sehingga menjadi satu SCC utama C1 = {P, S, B}. M tidak memiliki sisi masuk (C2 = {M}) dan T tidak memiliki sisi keluar (C3 = {T}).',
      'Analisis Graf Kondensasi: Struktur kondensasi berbentuk C2 -> C1 -> C3 dengan 1 komponen sumber (M) dan 1 komponen muara (T).',
      'Verifikasi Penambahan Sisi Minimum: Menambahkan 1 sisi berarah (T, M) menciptakan siklus besar M -> P -> S -> B -> P -> T -> M yang menghubungkan seluruh wilayah dua arah.'
    ],
    jawabanSingkat: '3 SCC: {P, S, B}, {M}, {T} | Minimum tambah 1 sisi: (T, M)'
  }
]

export const soalKuis = [
  {
    pertanyaan: 'Perjalanan tertutup pada graf yang tidak boleh mengulang sisi, tetapi masih memperbolehkan pengulangan simpul disebut...',
    opsi: ['Path', 'Cycle', 'Circuit', 'Walk Terbuka'],
    jawaban: 2,
    penjelasan: 'Circuit (Sirkuit) adalah closed trail: titik awal = akhir, tidak mengulang sisi, namun simpul boleh dikunjungi ulang.'
  },
  {
    pertanyaan: 'Sebuah sisi e pada graf tak berarah terhubung dipastikan merupakan Bridge jika dan hanya jika...',
    opsi: [
      'Terhubung ke simpul berderajat genap',
      'Tidak menjadi bagian dari cycle mana pun',
      'Berada di dalam siklus segitiga',
      'Memiliki bobot paling kecil'
    ],
    jawaban: 1,
    penjelasan: 'Menurut Teorema Bridge, sisi yang berada di dalam cycle memiliki jalur cadangan, sehingga bridge tidak pernah termuat dalam cycle mana pun.'
  },
  {
    pertanyaan: 'Syarat agar sebuah graf tak berarah terhubung memiliki Sirkuit Euler adalah...',
    opsi: [
      'Semua simpul berderajat ganjil',
      'Tepat 2 simpul berderajat genap',
      'Seluruh simpulnya berderajat genap',
      'Tidak memiliki cut vertex'
    ],
    jawaban: 2,
    penjelasan: 'Sirkuit Euler melewati setiap sisi tepat satu kali dan kembali ke titik awal, sehingga setiap simpul harus memiliki pasangan sisi masuk-keluar (derajat genap).'
  },
  {
    pertanyaan: 'Jika sebuah graf berarah tidak Strongly Connected, tetapi menjadi terhubung ketika semua tanda panahnya dihapus, graf tersebut disebut...',
    opsi: ['Disconnected Digraph', 'Weakly Connected', 'Eulerian Digraph', 'Complete Graph'],
    jawaban: 1,
    penjelasan: 'Weakly Connected berarti graf utuh secara struktur tak berarah, meskipun arah panahnya belum memungkinkan perjalanan bolak-balik antar semua simpul.'
  },
  {
    pertanyaan: 'Mengapa graf dengan Cut Vertex tidak mungkin memiliki Siklus Hamilton?',
    opsi: [
      'Karena jumlah sisinya selalu ganjil',
      'Karena untuk berpindah antar komponen terpisah dan kembali ke awal, Cut Vertex harus dilewati minimal 2 kali',
      'Karena Cut Vertex memiliki derajat 0',
      'Karena Siklus Hamilton wajib melewati semua sisi'
    ],
    jawaban: 1,
    penjelasan: 'Siklus Hamilton mewajibkan setiap simpul dikunjungi tepat satu kali. Adanya Cut Vertex memaksa lintasan tertutup melewati simpul potong tersebut lebih dari sekali.'
  }
]
