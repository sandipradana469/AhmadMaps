/**
 * Dataset Graf Jaringan Jalan & Gedung Terkurasi: Kampus ITS & Surabaya Timur
 * --------------------------------------------------------------------------
 * Berisi 26 simpul strategis (gedung utama ITS, landmark sekitar, serta
 * persimpangan/waypoint jalan raya) dengan koordinat asli OpenStreetMap
 * dan bobot jarak nyata (km) yang terhubung dua arah tanpa rute memutar.
 */

const GRAPH_DATA = {
    nodes: [
        // --- Kawasan Kampus ITS (Utara, Tengah, Timur, Selatan) ---
        { id: "bundaran_its", name: "Bundaran ITS (Gerbang Utama)", category: "Landmark", lat: -7.279058, lng: 112.790199 },
        { id: "graha_its", name: "Graha Sepuluh Nopember ITS", category: "Gedung ITS", lat: -7.276927, lng: 112.791511 },
        { id: "pens", name: "Kampus PENS", category: "Kampus", lat: -7.276421, lng: 112.794367 },
        { id: "ppns", name: "Kampus PPNS", category: "Kampus", lat: -7.277498, lng: 112.795867 },
        { id: "robotika_its", name: "Pusat Robotika ITS", category: "Gedung ITS", lat: -7.277031, lng: 112.797955 },
        { id: "informatika_its", name: "Dept. Teknik Informatika ITS", category: "Gedung ITS", lat: -7.279574, lng: 112.797284 },
        { id: "rektorat_its", name: "Rektorat ITS", category: "Gedung ITS", lat: -7.281444, lng: 112.794583 },
        { id: "perpus_its", name: "Perpustakaan ITS", category: "Gedung ITS", lat: -7.281609, lng: 112.795474 },
        { id: "manarul_ilmi", name: "Masjid Manarul Ilmi ITS", category: "Gedung ITS", lat: -7.282362, lng: 112.793079 },
        { id: "kantin_its", name: "Kantin Pusat ITS", category: "Gedung ITS", lat: -7.283833, lng: 112.794111 },
        { id: "tower2_its", name: "Tower 2 ITS", category: "Gedung ITS", lat: -7.285246, lng: 112.795342 },
        { id: "mesin_its", name: "Dept. Teknik Mesin ITS", category: "Gedung ITS", lat: -7.284355, lng: 112.796104 },
        { id: "elektro_its", name: "Dept. Teknik Elektro ITS", category: "Gedung ITS", lat: -7.284926, lng: 112.796078 },
        { id: "tekkom_its", name: "Dept. Teknik Komputer (FTEIC) ITS", category: "Gedung ITS", lat: -7.284457, lng: 112.796637 },
        { id: "stadion_its", name: "Stadion ITS", category: "Gedung ITS", lat: -7.285406, lng: 112.791831 },
        { id: "asrama_its", name: "Asrama Mahasiswa ITS", category: "Gedung ITS", lat: -7.289022, lng: 112.790419 },

        // --- Landmark Sekitar Surabaya Timur ---
        { id: "galaxy_mall", name: "Galaxy Mall Surabaya", category: "Pusat Belanja", lat: -7.275490, lng: 112.781291 },
        { id: "rsud_haji", name: "RSUD Haji Surabaya", category: "Fasilitas Umum", lat: -7.282813, lng: 112.779829 },
        { id: "kampus_c_unair", name: "Kampus C Unair", category: "Kampus", lat: -7.266296, lng: 112.785965 },
        { id: "pasar_keputih", name: "Pasar Keputih", category: "Fasilitas Umum", lat: -7.291200, lng: 112.801200 },
        { id: "pakuwon_city", name: "Pakuwon City Mall", category: "Pusat Belanja", lat: -7.275715, lng: 112.805023 },

        // --- Titik Belokan / Persimpangan Jalan (Waypoints) ---
        { id: "simpang_merr_kertajaya", name: "Simpang MERR – Kertajaya Indah", category: "Persimpangan", lat: -7.280503, lng: 112.780962 },
        { id: "simpang_merr_dharmahusada", name: "Simpang MERR – Dharmahusada", category: "Persimpangan", lat: -7.272862, lng: 112.781723 },
        { id: "simpang_merr_arif", name: "Simpang MERR – Arief Rahman Hakim", category: "Persimpangan", lat: -7.289500, lng: 112.780706 },
        { id: "simpang_its_timur", name: "Simpang Jl. Raya ITS – Kejawan Putih", category: "Persimpangan", lat: -7.274790, lng: 112.797775 },
        { id: "simpang_keputih", name: "Simpang Keputih Tegal – Arif Rahman Hakim", category: "Persimpangan", lat: -7.290370, lng: 112.799776 }
    ],

    edges: [
        // --- Jaringan Internal Kampus ITS (Terhubung Langsung Dua Arah) ---
        { from: "bundaran_its", to: "graha_its", weight: 0.28, roadName: "Jl. Raya ITS (Utara)" },
        { from: "bundaran_its", to: "manarul_ilmi", weight: 0.49, roadName: "Jl. Raya ITS (Tengah)" },
        { from: "bundaran_its", to: "stadion_its", weight: 0.73, roadName: "Jl. Olahraga ITS" },

        { from: "graha_its", to: "pens", weight: 0.32, roadName: "Jl. Raya ITS – PENS" },
        { from: "graha_its", to: "rektorat_its", weight: 0.61, roadName: "Jl. Taman Alumni ITS" },
        { from: "graha_its", to: "manarul_ilmi", weight: 0.63, roadName: "Jl. Lingkar Barat ITS" },

        { from: "pens", to: "ppns", weight: 0.20, roadName: "Jl. Teknik Perkapalan ITS" },
        { from: "pens", to: "simpang_its_timur", weight: 0.42, roadName: "Jl. Raya ITS (Timur)" },
        { from: "ppns", to: "robotika_its", weight: 0.24, roadName: "Jl. Teknik Mesin – Robotika" },
        { from: "ppns", to: "informatika_its", weight: 0.28, roadName: "Jl. Teknik Sipil – Informatika" },
        { from: "robotika_its", to: "simpang_its_timur", weight: 0.25, roadName: "Jl. Kejawan Putih ITS" },
        { from: "robotika_its", to: "informatika_its", weight: 0.29, roadName: "Jl. Teknik Informatika Utara" },

        { from: "informatika_its", to: "perpus_its", weight: 0.30, roadName: "Jl. Teknik Kimia – Perpustakaan" },
        { from: "informatika_its", to: "tekkom_its", weight: 0.55, roadName: "Jl. Lingkungan Timur ITS" },

        { from: "manarul_ilmi", to: "rektorat_its", weight: 0.19, roadName: "Jl. Taman Segitiga ITS" },
        { from: "rektorat_its", to: "perpus_its", weight: 0.10, roadName: "Jl. Plaza Rektorat ITS" },
        { from: "manarul_ilmi", to: "kantin_its", weight: 0.20, roadName: "Jl. Masjid – Kantin Pusat" },
        { from: "perpus_its", to: "kantin_its", weight: 0.29, roadName: "Jl. Perpustakaan – Kantin" },
        { from: "perpus_its", to: "mesin_its", weight: 0.31, roadName: "Jl. Teknik Mesin ITS" },

        { from: "kantin_its", to: "tower2_its", weight: 0.21, roadName: "Jl. Taman BAAK – Tower 2" },
        { from: "kantin_its", to: "stadion_its", weight: 0.31, roadName: "Jl. Stadion ITS" },
        { from: "tower2_its", to: "elektro_its", weight: 0.09, roadName: "Jl. Teknik Elektro ITS" },
        { from: "tower2_its", to: "stadion_its", weight: 0.39, roadName: "Jl. Selatan ITS" },
        { from: "mesin_its", to: "elektro_its", weight: 0.06, roadName: "Jl. Teknik Elektro – Mesin" },
        { from: "elektro_its", to: "tekkom_its", weight: 0.08, roadName: "Jl. FTEIC – Teknik Komputer" },
        { from: "mesin_its", to: "tekkom_its", weight: 0.06, roadName: "Jl. Teknik Komputer ITS" },

        { from: "stadion_its", to: "asrama_its", weight: 0.43, roadName: "Jl. Asrama Mahasiswa ITS" },
        { from: "tower2_its", to: "asrama_its", weight: 0.69, roadName: "Jl. Lingkar Selatan ITS" },

        // --- Jaringan Penghubung Surabaya Timur (MERR, Keputih, Unair, Pakuwon) ---
        { from: "bundaran_its", to: "simpang_merr_kertajaya", weight: 1.03, roadName: "Jl. Raya Kertajaya Indah" },
        { from: "simpang_merr_kertajaya", to: "galaxy_mall", weight: 0.56, roadName: "Jl. Dr. Ir. H. Soekarno (MERR)" },
        { from: "simpang_merr_kertajaya", to: "rsud_haji", weight: 0.29, roadName: "Jl. Manyar Kertoadi / MERR" },
        { from: "simpang_merr_kertajaya", to: "simpang_merr_arif", weight: 1.00, roadName: "Jl. Dr. Ir. H. Soekarno (MERR)" },

        { from: "galaxy_mall", to: "simpang_merr_dharmahusada", weight: 0.30, roadName: "Jl. Dharmahusada Indah" },
        { from: "simpang_merr_dharmahusada", to: "kampus_c_unair", weight: 0.87, roadName: "Jl. Dr. Ir. H. Soekarno (MERR)" },
        { from: "kampus_c_unair", to: "simpang_its_timur", weight: 1.61, roadName: "Jl. Raya Mulyosari" },

        { from: "rsud_haji", to: "simpang_merr_arif", weight: 0.75, roadName: "Jl. Akses RSUD Haji – MERR" },
        { from: "simpang_merr_arif", to: "asrama_its", weight: 1.07, roadName: "Jl. Arief Rahman Hakim" },
        { from: "asrama_its", to: "simpang_keputih", weight: 1.04, roadName: "Jl. Arief Rahman Hakim (Timur)" },
        { from: "simpang_keputih", to: "pasar_keputih", weight: 0.18, roadName: "Jl. Raya Keputih" },
        { from: "tekkom_its", to: "simpang_keputih", weight: 0.74, roadName: "Jl. Keputih – ITS Timur" },

        { from: "simpang_its_timur", to: "pakuwon_city", weight: 0.81, roadName: "Jl. Kejawan Putih Tambak" },
        { from: "pasar_keputih", to: "pakuwon_city", weight: 1.77, roadName: "Jl. KH. Ahmad Dahlan" }
    ]
};
