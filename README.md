# AhmadMaps — Aplikasi Navigasi Multi-Tujuan (ITS & Surabaya Timur)

**Disusun oleh:** Moh Luthfi Sandi Pradana (NRP: `5024251022`)  
**Live Demo (GitHub Pages):** https://sandipradana469.github.io/AhmadMaps/

Aplikasi web interaktif **Navigasi Multi-Tujuan** (mirip fitur *multi-stop* pada Grab/Gojek) berbasis graf jaringan jalan nyata di sekitar **Kampus ITS Sukolilo dan Surabaya Timur**. Dibangun menggunakan **HTML5, Tailwind CSS (CDN), Vanilla JavaScript, dan Leaflet.js (OpenStreetMap)** tanpa *build tools* sehingga dapat langsung dijalankan di browser maupun Live Server tanpa error CORS.

---

## Demo & Simulasi Interaktif

> **Catatan:** Sematkan rekaman video atau GIF simulasi penggunaan aplikasi pada bagian di bawah ini sebelum *push* ke GitHub.

![Simulasi Navigasi Multi-Tujuan AhmadMaps](D:/Strukdat/AhmadMaps/simulasi_video)

*(Ganti path di atas dengan file GIF/video demo Anda, misalnya `assets/demo-simulasi.gif` atau tautan video YouTube/Drive).*

---

## Fitur Utama

1. **Simulasi Navigasi Multi-Tujuan (Peta Interaktif Leaflet):**
   - Memilih **1 Titik Awal (START)** dan **2–6 Titik Tujuan (1, 2, 3...)** langsung dengan mengklik simpul lokasi pada peta.
   - **Mode Sesuai Urutan (Biru):** Menghitung jalur terpendek antar-titik sesuai urutan klik pengguna menggunakan algoritma Dijkstra.
   - **Mode Otomatis / Greedy (Oranye):** Mengoptimalkan urutan kunjungan secara otomatis menggunakan algoritma *Greedy Nearest Neighbor* berbasis jarak Dijkstra.
   - **Bandingkan Rute:** Menampilkan kedua rute sekaligus di atas peta beserta selisih jarak (`km`) dan persentase penghematan.
   - **Simulasi Kurir:** Animasi ikon kurir (`🛵`) bergerak menyusuri segmen ruas jalan rute aktif.
2. **Visualisasi Graph (BFS & DFS):**
   - Menampilkan representasi **Adjacency List** untuk 22 simpul lokasi dan 38 ruas jalan dua arah.
   - Simulasi perbandingan traversal **Breadth-First Search (Queue)** vs **Depth-First Search (Stack)** beserta langkah per iterasi.
3. **Visualisasi Tree (Shortest Path Tree):**
   - Menampilkan hierarki pohon lintasan terpendek hasil algoritma Dijkstra dari simpul *root* ke seluruh simpul lain beserta daftar *Tree Edges* dan jarak kumulatifnya.
4. **Tabel Langkah Algoritma Dijkstra:**
   - Menampilkan tabel iterasi perubahan nilai `dist[]`, `prev[]`, tetangga yang direlaksasi, serta isi `MinHeap` pada setiap langkah.

---

## Struktur Data & Algoritma (Implementasi Manual)

Seluruh struktur data dan algoritma diimplementasikan dari nol tanpa *library* graf eksternal:

| Komponen | File | Penjelasan Singkat |
| :--- | :--- | :--- |
| **`Graph` (Adjacency List)** | `js/structures.js` | Menggunakan `Map<nodeId, Object>` untuk menyimpan metadata simpul dan `Map<nodeId, Set<Edge>>` untuk daftar ketetanggaan berbobot dua arah (`km`). |
| **`Queue` (FIFO)** | `js/structures.js` | Antrean berbasis objek internal dengan pointer `headIndex` dan `tailIndex` sehingga operasi `enqueue()` dan `dequeue()` berjalan dalam $O(1)$. |
| **`MinHeap` (Priority Queue)** | `js/structures.js` | Binary Min-Heap berbasis array dengan `_bubbleUp()` dan `_bubbleDown()` ($O(\log N)$) untuk memilih simpul berjarak minimum pada Dijkstra tanpa `Array.sort()`. |
| **`bfs()` & `dfs()`** | `js/algorithms.js` | Penelusuran graf secara *level-order* (menggunakan `Queue`) dan *depth-first* (menggunakan `Stack`), mengembalikan urutan kunjungan dan rekaman langkah. |
| **`dijkstra()`** | `js/algorithms.js` | Menghitung jalur terpendek dari simpul asal ke tujuan (atau *Full Shortest Path Tree* jika `endId = null`) dalam $O((V + E) \log V)$. |
| **`routeInOrder()`** | `js/algorithms.js` | Mode 1: Menjalankan Dijkstra secara berantai sesuai urutan input pengguna. |
| **`routeGreedy()`** | `js/algorithms.js` | Mode 2: *Greedy Nearest Neighbor* — pada setiap posisi, mengevaluasi jarak Dijkstra ke seluruh tujuan yang belum dikunjungi dan memilih tujuan terdekat. |

---

## Struktur Folder

```text
AhmadMaps/
├── index.html           # Antarmuka 4 tab (Tailwind CSS CDN + Leaflet.js CDN)
├── README.md            # Dokumentasi proyek
├── data/
│   └── graphData.js     # Dataset graf nyata Kampus ITS & Surabaya Timur (22 simpul, 38 ruas)
└── js/
    ├── structures.js    # Implementasi manual Queue, MinHeap, dan Graph (Adjacency List)
    ├── algorithms.js    # Implementasi BFS, DFS, Dijkstra, routeInOrder, dan routeGreedy
    └── app.js           # Logika peta Leaflet, animasi kurir, dan rendering 4 tab UI
```

---

## Cara Menjalankan Aplikasi

Karena seluruh file JavaScript dimuat menggunakan tag `<script>` standar (bukan ES Module), aplikasi ini **bebas error CORS** dan dapat dijalankan dengan dua cara:

1. **Buka Langsung di Browser:**
   - Klik dua kali file `index.html` atau buka lewat browser (`File -> Open File`).
   - Pastikan perangkat terhubung ke internet untuk memuat tile OpenStreetMap, Tailwind CSS CDN, dan Leaflet.js CDN.
2. **Menggunakan Live Server (VS Code):**
   - Buka folder `AhmadMaps` di VS Code.
   - Klik kanan pada `index.html` lalu pilih **Open with Live Server**.
