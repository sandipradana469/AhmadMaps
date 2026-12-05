/**
 * Dataset Graf Jaringan Jalan Nyata: Kampus ITS & Surabaya Timur
 * --------------------------------------------------------------
 * File ini mendefinisikan simpul (lokasi penting & persimpangan) serta
 * sisi/ruas jalan (edge) dua arah dengan bobot jarak nyata dalam kilometer (km).
 *
 * Dimuat menggunakan tag <script> standar agar bebas CORS saat dibuka langsung
 * melalui browser (file://) maupun Live Server.
 */

const GRAPH_DATA = {
    nodes: [
        // --- Kawasan Kampus ITS Sukolilo ---
        {
            id: "bundaran_its",
            name: "Bundaran ITS (Gerbang Utama)",
            category: "Kampus",
            lat: -7.2784,
            lng: 112.7905
        },
        {
            id: "masjid_manarul",
            name: "Masjid Manarul Ilmi ITS",
            category: "Kampus",
            lat: -7.2804,
            lng: 112.7942
        },
        {
            id: "perpus_its",
            name: "Perpustakaan ITS",
            category: "Kampus",
            lat: -7.2816,
            lng: 112.7956
        },
        {
            id: "tower2_its",
            name: "Tower 2 ITS (Rektorat)",
            category: "Kampus",
            lat: -7.2852,
            lng: 112.7948
        },
        {
            id: "teknik_informatika",
            name: "Dept. Teknik Informatika ITS",
            category: "Kampus",
            lat: -7.2797,
            lng: 112.7974
        },
        {
            id: "asrama_its",
            name: "Asrama Mahasiswa ITS",
            category: "Kampus",
            lat: -7.2836,
            lng: 112.7985
        },
        {
            id: "pens",
            name: "Politeknik Elektronika Negeri Surabaya (PENS)",
            category: "Kampus",
            lat: -7.2758,
            lng: 112.7938
        },
        {
            id: "ppns",
            name: "Politeknik Perkapalan Negeri Surabaya (PPNS)",
            category: "Kampus",
            lat: -7.2768,
            lng: 112.7968
        },

        // --- Kawasan Keputih & Timur ---
        {
            id: "simpang_keputih",
            name: "Simpang Keputih Tegal",
            category: "Persimpangan",
            lat: -7.2882,
            lng: 112.7972
        },
        {
            id: "pasar_keputih",
            name: "Pasar Keputih",
            category: "Fasilitas Umum",
            lat: -7.2912,
            lng: 112.8012
        },
        {
            id: "terminal_keputih",
            name: "Terminal Keputih",
            category: "Fasilitas Umum",
            lat: -7.2950,
            lng: 112.8045
        },
        {
            id: "hutan_bambu",
            name: "Taman Harmoni / Hutan Bambu Keputih",
            category: "Fasilitas Umum",
            lat: -7.2932,
            lng: 112.8065
        },
        {
            id: "pakuwon_city",
            name: "Pakuwon City Mall (East Coast)",
            category: "Pusat Belanja",
            lat: -7.2752,
            lng: 112.8068
        },

        // --- Kawasan MERR, Mulyosari & Unair ---
        {
            id: "simpang_merr_its",
            name: "Simpang MERR - Bundaran ITS",
            category: "Persimpangan",
            lat: -7.2785,
            lng: 112.7852
        },
        {
            id: "galaxy_mall",
            name: "Galaxy Mall Surabaya",
            category: "Pusat Belanja",
            lat: -7.2755,
            lng: 112.7815
        },
        {
            id: "kampus_c_unair",
            name: "Kampus C Universitas Airlangga",
            category: "Kampus",
            lat: -7.2695,
            lng: 112.7845
        },
        {
            id: "rs_unair",
            name: "RS Universitas Airlangga",
            category: "Fasilitas Umum",
            lat: -7.2698,
            lng: 112.7818
        },
        {
            id: "simpang_mulyosari",
            name: "Simpang Raya Mulyosari",
            category: "Persimpangan",
            lat: -7.2682,
            lng: 112.7918
        },

        // --- Kawasan Sukolilo, Gebang & Klampis ---
        {
            id: "itk_gebang",
            name: "Simpang Gebang Putih",
            category: "Persimpangan",
            lat: -7.2825,
            lng: 112.7875
        },
        {
            id: "simpang_merr_arif",
            name: "Simpang MERR - Arief Rahman Hakim",
            category: "Persimpangan",
            lat: -7.2862,
            lng: 112.7850
        },
        {
            id: "asrama_haji",
            name: "Asrama Haji Sukolilo",
            category: "Fasilitas Umum",
            lat: -7.2855,
            lng: 112.7835
        },
        {
            id: "simpang_klampis",
            name: "Simpang Klampis / Arief Rahman Hakim",
            category: "Persimpangan",
            lat: -7.2858,
            lng: 112.7765
        }
    ],

    // Setiap edge bersifat dua arah (undirected) dengan bobot jarak dalam km
    edges: [
        // Jaringan internal Kampus ITS
        { from: "bundaran_its", to: "masjid_manarul", weight: 0.48, roadName: "Jl. Raya ITS" },
        { from: "bundaran_its", to: "pens", weight: 0.49, roadName: "Jl. Raya ITS (Utara)" },
        { from: "bundaran_its", to: "itk_gebang", weight: 0.58, roadName: "Jl. Gebang Lor" },
        { from: "masjid_manarul", to: "perpus_its", weight: 0.22, roadName: "Jl. Teknik Kimia ITS" },
        { from: "masjid_manarul", to: "pens", weight: 0.54, roadName: "Jl. Teknik Elektro ITS" },
        { from: "pens", to: "ppns", weight: 0.36, roadName: "Jl. Teknik Perkapalan" },
        { from: "ppns", to: "teknik_informatika", weight: 0.35, roadName: "Jl. Teknik Mesin ITS" },
        { from: "masjid_manarul", to: "teknik_informatika", weight: 0.38, roadName: "Jl. Teknik Sipil ITS" },
        { from: "perpus_its", to: "teknik_informatika", weight: 0.31, roadName: "Jl. Teknik Informatika" },
        { from: "perpus_its", to: "tower2_its", weight: 0.43, roadName: "Jl. Taman Alumni ITS" },
        { from: "perpus_its", to: "asrama_its", weight: 0.41, roadName: "Jl. Asrama ITS" },
        { from: "teknik_informatika", to: "asrama_its", weight: 0.47, roadName: "Jl. Lingkungan ITS Timur" },
        { from: "tower2_its", to: "asrama_its", weight: 0.46, roadName: "Jl. Arief Rahman Hakim (Selatan ITS)" },
        { from: "tower2_its", to: "itk_gebang", weight: 0.88, roadName: "Jl. Arief Rahman Hakim" },

        // Jaringan Keputih & Timur
        { from: "tower2_its", to: "simpang_keputih", weight: 0.45, roadName: "Jl. Keputih Tegal" },
        { from: "asrama_its", to: "simpang_keputih", weight: 0.56, roadName: "Jl. Keputih Timur" },
        { from: "simpang_keputih", to: "pasar_keputih", weight: 0.58, roadName: "Jl. Raya Keputih" },
        { from: "pasar_keputih", to: "terminal_keputih", weight: 0.59, roadName: "Jl. Keputih Tegal Timur" },
        { from: "terminal_keputih", to: "hutan_bambu", weight: 0.32, roadName: "Jl. Keputih Tegal Timur II" },
        { from: "pasar_keputih", to: "hutan_bambu", weight: 0.65, roadName: "Jl. Bumi Marina Emas" },
        { from: "teknik_informatika", to: "pakuwon_city", weight: 1.25, roadName: "Jl. Kejawan Putih Tambak" },
        { from: "asrama_its", to: "pakuwon_city", weight: 1.38, roadName: "Jl. Kejawan Putih Selatan" },
        { from: "hutan_bambu", to: "pakuwon_city", weight: 2.15, roadName: "Jl. Lingkar Timur Surabaya" },

        // Jaringan MERR, Mulyosari & Unair
        { from: "bundaran_its", to: "simpang_merr_its", weight: 0.61, roadName: "Jl. Kertajaya Indah Timur" },
        { from: "simpang_merr_its", to: "galaxy_mall", weight: 0.55, roadName: "Jl. Dharmahusada Indah Timur" },
        { from: "simpang_merr_its", to: "kampus_c_unair", weight: 1.05, roadName: "Jl. Dr. Ir. H. Soekarno (MERR)" },
        { from: "galaxy_mall", to: "rs_unair", weight: 0.68, roadName: "Jl. Dharmahusada Indah" },
        { from: "rs_unair", to: "kampus_c_unair", weight: 0.32, roadName: "Jl. Mulyorejo" },
        { from: "kampus_c_unair", to: "simpang_mulyosari", weight: 0.85, roadName: "Jl. Raya Mulyosari" },
        { from: "simpang_mulyosari", to: "pens", weight: 0.92, roadName: "Jl. Raya Sutorejo / Mulyosari" },
        { from: "simpang_mulyosari", to: "pakuwon_city", weight: 1.88, roadName: "Jl. Raya Laguna KJW" },

        // Jaringan Sukolilo, Gebang & Klampis
        { from: "itk_gebang", to: "simpang_merr_its", weight: 0.54, roadName: "Jl. Gebang Kidul" },
        { from: "itk_gebang", to: "simpang_merr_arif", weight: 0.51, roadName: "Jl. Arief Rahman Hakim" },
        { from: "simpang_merr_its", to: "simpang_merr_arif", weight: 0.87, roadName: "Jl. Dr. Ir. H. Soekarno (MERR)" },
        { from: "simpang_merr_arif", to: "asrama_haji", weight: 0.21, roadName: "Jl. Manyar Kertoadi" },
        { from: "asrama_haji", to: "simpang_klampis", weight: 0.81, roadName: "Jl. Arief Rahman Hakim" },
        { from: "galaxy_mall", to: "simpang_klampis", weight: 1.32, roadName: "Jl. Klampis Jaya" },
        { from: "simpang_merr_arif", to: "simpang_keputih", weight: 1.42, roadName: "Jl. Semolowaru / Keputih" }
    ]
};
