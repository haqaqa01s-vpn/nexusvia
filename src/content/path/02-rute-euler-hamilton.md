## 1.2 Rute Khusus: Konsep Euler dan Konsep Hamilton

Dalam penerapan penelusuran jaringan dan rute distribusi, terdapat dua konsep perjalanan khusus yang membedakan fokus antara **penelusuran sisi** dan **penelusuran simpul**:

### 1. Konsep Euler (Fokus pada SISI / Garis)
Perjalanan (*Euler Trail* atau *Euler Circuit*) di mana **setiap sisi pada graf wajib dilewati tepat satu kali**. Pengulangan kunjungan pada simpul diperbolehkan.

- **Syarat Sirkuit Euler (Tertutup):** Graf terhubung memiliki *Sirkuit Euler* jika dan hanya jika **seluruh simpulnya berderajat genap**.
- **Syarat Lintasan Euler (Terbuka):** Graf terhubung memiliki *Lintasan Euler* terbuka jika memiliki **tepat 2 simpul berderajat ganjil** (satu sebagai titik mulai, satu sebagai titik akhir).

### 2. Konsep Hamilton (Fokus pada SIMPUL / Titik)
Perjalanan (*Hamiltonian Path* atau *Hamiltonian Cycle*) di mana **setiap simpul pada graf wajib dikunjungi tepat satu kali** (kecuali simpul awal = akhir pada siklus). Tidak semua sisi harus dilewati.

> **Tips Cepat Membedakan:** Ingat **E**uler = **E**dge (sisi), sedangkan Hamilton fokus pada **Vertex** (simpul/kota yang dikunjungi).
