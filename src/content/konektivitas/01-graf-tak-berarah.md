# Konektivitas pada Graf

## 1.3 Konektivitas pada Graf Tak Berarah (Connected, Cut Vertex, dan Bridge)

Pada graf tak berarah (hubungan dua arah), konektivitas dianalisis melalui tiga konsep utama:

- **Graf Terhubung (Connected) vs. Tak Terhubung (Disconnected):**
  - Graf disebut **terhubung (Connected)** jika terdapat minimal satu *path* untuk setiap pasang simpul di dalamnya (membentuk **1 komponen terhubung**).
  - Jika ada simpul atau kelompok simpul yang terisolasi tanpa jalur penghubung, graf disebut **tak terhubung (Disconnected)** (memiliki $\ge 2$ komponen terhubung).
- **Cut Vertex (Titik Potong / Titik Artikulasi):** Sebuah simpul `v` pada graf terhubung yang apabila dihapus (beserta seluruh sisi yang menempel padanya), akan membuat graf terpecah menjadi beberapa komponen terputus.
- **Bridge (Jembatan / Cut Edge):** Sebuah sisi `e` pada graf terhubung yang apabila dihapus, akan membuat graf terputus (menambah jumlah komponen terhubung).

> **Teorema Bridge:** Sebuah sisi merupakan *bridge* jika dan hanya jika sisi tersebut **tidak menjadi bagian dari cycle mana pun**.
