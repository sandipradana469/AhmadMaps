/**
 * Dataset Graf Jaringan Jalan & Gedung Asli OpenStreetMap (Overpass API)
 * Kawasan Kampus ITS & Surabaya Timur
 * ----------------------------------------------------------------------
 * Total Simpul: 111 (24 Gedung/Landmark + 87 Persimpangan Jalan)
 * Total Ruas Jalan (Dua Arah): 145
 * Bobot jarak (weight) dihitung dari koordinat riil OpenStreetMap (km).
 */

const GRAPH_DATA = {
    "nodes": [
        {
            "id": "road_3010008437",
            "name": "Simpang Jl. Kejawan Putih Tambak – Jl. Raya ITS",
            "category": "Persimpangan",
            "lat": -7.27479,
            "lng": 112.797775
        },
        {
            "id": "road_4466018441",
            "name": "Simpang Jl. Kejawan Putih Tambak",
            "category": "Persimpangan",
            "lat": -7.274397,
            "lng": 112.79985
        },
        {
            "id": "road_1722847157",
            "name": "Simpang Jl. Wisma Permai II – Jl. Raya Mulyosari",
            "category": "Persimpangan",
            "lat": -7.274006,
            "lng": 112.797754
        },
        {
            "id": "road_6419589564",
            "name": "Simpang Jl. Kejawan Putih Tambak – Jl. Kejawen Putih Tambak II",
            "category": "Persimpangan",
            "lat": -7.274489,
            "lng": 112.800806
        },
        {
            "id": "road_1722847164",
            "name": "Simpang Jl. Wisma Permai II",
            "category": "Persimpangan",
            "lat": -7.274182,
            "lng": 112.796253
        },
        {
            "id": "road_1722847173",
            "name": "Simpang Jl. Wisma Permai II (2)",
            "category": "Persimpangan",
            "lat": -7.274379,
            "lng": 112.795311
        },
        {
            "id": "road_10008375689",
            "name": "Simpang Jl. Tegal Mulyorejo Baru – Jl. Kertajaya Indah Timur XVIII",
            "category": "Persimpangan",
            "lat": -7.276687,
            "lng": 112.786072
        },
        {
            "id": "road_7678965792",
            "name": "Simpang Jl. Kampus ITS",
            "category": "Persimpangan",
            "lat": -7.27529,
            "lng": 112.803909
        },
        {
            "id": "road_1722847182",
            "name": "Simpang Jl. Wisma Permai II – Jl. Wisma Permai I",
            "category": "Persimpangan",
            "lat": -7.27462,
            "lng": 112.79406
        },
        {
            "id": "road_3010007024",
            "name": "Simpang Jl. Raya ITS – Jl. Raya Kertajaya Indah",
            "category": "Persimpangan",
            "lat": -7.279058,
            "lng": 112.790199
        },
        {
            "id": "road_3010008452",
            "name": "Simpang Jl. Kejawan Putih Tambak (2)",
            "category": "Persimpangan",
            "lat": -7.276034,
            "lng": 112.801789
        },
        {
            "id": "road_1722847191",
            "name": "Simpang Jl. Wisma Permai II – Jl. Wisma Permai VIII",
            "category": "Persimpangan",
            "lat": -7.274788,
            "lng": 112.7932
        },
        {
            "id": "road_1722847156",
            "name": "Simpang Jl. Wisma Permai I – Jl. Wisma Permai VIII",
            "category": "Persimpangan",
            "lat": -7.273926,
            "lng": 112.793525
        },
        {
            "id": "road_1722847193",
            "name": "Simpang Jl. Wisma Permai II – Jl. Wisma Permai X",
            "category": "Persimpangan",
            "lat": -7.275004,
            "lng": 112.792074
        },
        {
            "id": "road_1722847163",
            "name": "Simpang Jl. Wisma Permai I – Jl. Wisma Permai X",
            "category": "Persimpangan",
            "lat": -7.274123,
            "lng": 112.792
        },
        {
            "id": "road_1722847195",
            "name": "Simpang Jl. Wisma Permai II – Jl. Wisma Permai XIII",
            "category": "Persimpangan",
            "lat": -7.275291,
            "lng": 112.790653
        },
        {
            "id": "road_1722847171",
            "name": "Simpang Jl. Wisma Permai I – Jl. Wisma Permai XIII",
            "category": "Persimpangan",
            "lat": -7.274303,
            "lng": 112.790554
        },
        {
            "id": "road_1722847197",
            "name": "Simpang Jl. Wisma Permai II – Jl. Wisma Permai Tengah",
            "category": "Persimpangan",
            "lat": -7.275476,
            "lng": 112.789862
        },
        {
            "id": "road_2938971891",
            "name": "Simpang Jl. Kejawan Putih Tambak – Jl. Laguna Kejawan Putih Tambak",
            "category": "Persimpangan",
            "lat": -7.276777,
            "lng": 112.80306
        },
        {
            "id": "road_1682379658",
            "name": "Simpang Jl. Kertajaya Indah Timur Blok P – Jl. Kertajaya Indah Timur XVII",
            "category": "Persimpangan",
            "lat": -7.277741,
            "lng": 112.789874
        },
        {
            "id": "road_10870385664",
            "name": "Simpang Jl. Kertajaya Indah Timur XV – Jl. Kertajaya Indah Timur XVI",
            "category": "Persimpangan",
            "lat": -7.278848,
            "lng": 112.786683
        },
        {
            "id": "road_1682379512",
            "name": "Simpang Jl. Kertajaya Indah Timur XVIII – Jl. Kertajaya Indah Timur Blok P",
            "category": "Persimpangan",
            "lat": -7.27674,
            "lng": 112.78978
        },
        {
            "id": "road_1682379144",
            "name": "Simpang Jl. Wisma Permai II – Jl. Wisma Permai IX",
            "category": "Persimpangan",
            "lat": -7.275786,
            "lng": 112.788775
        },
        {
            "id": "road_6417769163",
            "name": "Simpang Jl. Kampus ITS – Jl. Wisma Permai Tengah I",
            "category": "Persimpangan",
            "lat": -7.274398,
            "lng": 112.789603
        },
        {
            "id": "road_1682378971",
            "name": "Simpang Jl. Wisma Permai Tengah I – Jl. Wisma Permai IV",
            "category": "Persimpangan",
            "lat": -7.274461,
            "lng": 112.788527
        },
        {
            "id": "road_4454843678",
            "name": "Simpang Jl. Dharmahusada Megah Permai I",
            "category": "Persimpangan",
            "lat": -7.272942,
            "lng": 112.785826
        },
        {
            "id": "road_839668753",
            "name": "Simpang Kertajaya Indah Regency – Jl. Gebang Lor",
            "category": "Persimpangan",
            "lat": -7.280035,
            "lng": 112.789876
        },
        {
            "id": "road_420401750",
            "name": "Simpang Jl. Raya Kertajaya Indah – Jl. Dr. Ir. H. Soekarno (MERR)",
            "category": "Persimpangan",
            "lat": -7.280503,
            "lng": 112.780962
        },
        {
            "id": "road_4445063925",
            "name": "Simpang Jl. Kejawan Putih Tambak (3)",
            "category": "Persimpangan",
            "lat": -7.278587,
            "lng": 112.80247
        },
        {
            "id": "road_1682379042",
            "name": "Simpang Jl. Wisma Permai VII – Jl. Wisma Permai 6",
            "category": "Persimpangan",
            "lat": -7.275106,
            "lng": 112.786813
        },
        {
            "id": "road_1682378977",
            "name": "Simpang Jl. Wisma Permai 5 – Jl. Wisma Permai 6",
            "category": "Persimpangan",
            "lat": -7.274541,
            "lng": 112.787597
        },
        {
            "id": "road_5560915069",
            "name": "Simpang Jl. Kejawan Putih Tambak (4)",
            "category": "Persimpangan",
            "lat": -7.279574,
            "lng": 112.80248
        },
        {
            "id": "road_1340873446",
            "name": "Simpang Jl. Gebang Lor – Jl. Gebang Wetan",
            "category": "Persimpangan",
            "lat": -7.280667,
            "lng": 112.788675
        },
        {
            "id": "road_13849086701",
            "name": "Simpang Jl. Raya Kertajaya Indah",
            "category": "Persimpangan",
            "lat": -7.2797,
            "lng": 112.788171
        },
        {
            "id": "road_420401761",
            "name": "Simpang Jl. Raya Kertajaya Indah – Jl. Kertajaya Indah Tengah",
            "category": "Persimpangan",
            "lat": -7.280641,
            "lng": 112.776562
        },
        {
            "id": "road_2939926031",
            "name": "Simpang Jl. Raya Mulyosari",
            "category": "Persimpangan",
            "lat": -7.259466,
            "lng": 112.795543
        },
        {
            "id": "road_5563289220",
            "name": "Simpang Jl. Kejawan Putih Tambak (5)",
            "category": "Persimpangan",
            "lat": -7.281318,
            "lng": 112.802614
        },
        {
            "id": "road_5555663705",
            "name": "Simpang Kertajaya Indah Regency – Jl. Kampus ITS",
            "category": "Persimpangan",
            "lat": -7.284097,
            "lng": 112.789848
        },
        {
            "id": "road_420401857",
            "name": "Simpang Jl. Kertajaya Indah Tengah – Jl. Klampis Jaya",
            "category": "Persimpangan",
            "lat": -7.282269,
            "lng": 112.776462
        },
        {
            "id": "road_839668716",
            "name": "Simpang Jl. Gebang Lor – Gebang Kidul",
            "category": "Persimpangan",
            "lat": -7.281866,
            "lng": 112.785828
        },
        {
            "id": "road_13077518144",
            "name": "Simpang Jl. Gebang Wetan",
            "category": "Persimpangan",
            "lat": -7.281966,
            "lng": 112.788942
        },
        {
            "id": "road_1362426350",
            "name": "Simpang Jl. Kampus ITS – Kertajaya Indah Regency",
            "category": "Persimpangan",
            "lat": -7.285004,
            "lng": 112.788718
        },
        {
            "id": "road_1722825317",
            "name": "Simpang Jl. Laguna Kejawan Putih Tambak – Jl. Laguna Kejawen Putih Tambak",
            "category": "Persimpangan",
            "lat": -7.278211,
            "lng": 112.808099
        },
        {
            "id": "road_271845209",
            "name": "Simpang Jl. Raya Kertajaya Indah (2)",
            "category": "Persimpangan",
            "lat": -7.280384,
            "lng": 112.772286
        },
        {
            "id": "road_839668765",
            "name": "Simpang Jl. Arief Rahman Hakim – Jl. Dr. Ir. H. Soekarno (MERR)",
            "category": "Persimpangan",
            "lat": -7.2895,
            "lng": 112.780706
        },
        {
            "id": "road_1521124356",
            "name": "Simpang Jl. Kampus ITS – Gang Puskesmas",
            "category": "Persimpangan",
            "lat": -7.284179,
            "lng": 112.788587
        },
        {
            "id": "road_6751581527",
            "name": "Simpang Jl. Gebang Wetan – Gebang Kidul",
            "category": "Persimpangan",
            "lat": -7.28299,
            "lng": 112.788897
        },
        {
            "id": "road_1521124372",
            "name": "Simpang Jl. Kampus ITS (2)",
            "category": "Persimpangan",
            "lat": -7.28502,
            "lng": 112.787911
        },
        {
            "id": "road_1521124370",
            "name": "Simpang Jl. Kampus ITS (3)",
            "category": "Persimpangan",
            "lat": -7.284836,
            "lng": 112.786723
        },
        {
            "id": "road_5560915071",
            "name": "Simpang Jl. Kampus ITS – Jl. Kejawan Putih Tambak",
            "category": "Persimpangan",
            "lat": -7.283314,
            "lng": 112.802784
        },
        {
            "id": "road_1722825304",
            "name": "Simpang Jl. Raya Laguna Kejawen Putih – Jl. Laguna Kejawen Putih Tambak",
            "category": "Persimpangan",
            "lat": -7.277435,
            "lng": 112.808555
        },
        {
            "id": "road_415832047",
            "name": "Simpang Jl. Dharmahusada Indah I – Jl. Dr. Ir. H. Soekarno (MERR)",
            "category": "Persimpangan",
            "lat": -7.272862,
            "lng": 112.781723
        },
        {
            "id": "road_6621642213",
            "name": "Simpang Jl. Kampus ITS (4)",
            "category": "Persimpangan",
            "lat": -7.283801,
            "lng": 112.787323
        },
        {
            "id": "road_4215205413",
            "name": "Simpang Jl. Kampus ITS (5)",
            "category": "Persimpangan",
            "lat": -7.284196,
            "lng": 112.785783
        },
        {
            "id": "road_2886429601",
            "name": "Simpang Jl. Arief Rahman Hakim – Jl. Deles",
            "category": "Persimpangan",
            "lat": -7.289538,
            "lng": 112.779857
        },
        {
            "id": "road_1722825280",
            "name": "Simpang Jl. Raya Laguna Kejawen Putih",
            "category": "Persimpangan",
            "lat": -7.275279,
            "lng": 112.812358
        },
        {
            "id": "road_5555663695",
            "name": "Simpang Kertajaya Indah Regency",
            "category": "Persimpangan",
            "lat": -7.28905,
            "lng": 112.787451
        },
        {
            "id": "road_1340873449",
            "name": "Simpang Gebang Kidul – Jl. Kampus ITS",
            "category": "Persimpangan",
            "lat": -7.282671,
            "lng": 112.787392
        },
        {
            "id": "road_5555663681",
            "name": "Simpang Jl. Arief Rahman Hakim – Kertajaya Indah Regency",
            "category": "Persimpangan",
            "lat": -7.29018,
            "lng": 112.787311
        },
        {
            "id": "road_1722835441",
            "name": "Simpang Jl. Kampus ITS – Jl. KH. Ahmad Dahlan",
            "category": "Persimpangan",
            "lat": -7.284014,
            "lng": 112.802113
        },
        {
            "id": "road_5560915080",
            "name": "Simpang Jl. Kampus ITS (6)",
            "category": "Persimpangan",
            "lat": -7.283207,
            "lng": 112.801702
        },
        {
            "id": "road_1685220333",
            "name": "Simpang Jl. Arief Rahman Hakim – Jl. Klampis Jaya",
            "category": "Persimpangan",
            "lat": -7.289866,
            "lng": 112.775311
        },
        {
            "id": "road_839653451",
            "name": "Simpang Jl. Araya Galaksi Bumi Permai A2 – Jl. Arief Rahman Hakim",
            "category": "Persimpangan",
            "lat": -7.290351,
            "lng": 112.788844
        },
        {
            "id": "road_3283763359",
            "name": "Simpang Jl. Klampis Jaya",
            "category": "Persimpangan",
            "lat": -7.288715,
            "lng": 112.7755
        },
        {
            "id": "road_1362379984",
            "name": "Simpang Jl. Arief Rahman Hakim – Jl. Puri Sukolilo Barat II",
            "category": "Persimpangan",
            "lat": -7.290558,
            "lng": 112.790812
        },
        {
            "id": "road_421171027",
            "name": "Simpang Jl. Dr. Ir. H. Soekarno (MERR)",
            "category": "Persimpangan",
            "lat": -7.263383,
            "lng": 112.782982
        },
        {
            "id": "road_5556132780",
            "name": "Simpang Jl. KH. Ahmad Dahlan – Jl. Kampus ITS",
            "category": "Persimpangan",
            "lat": -7.285675,
            "lng": 112.80146
        },
        {
            "id": "road_5556132775",
            "name": "Simpang Jl. Keputih Timur – Jl. Kampus ITS",
            "category": "Persimpangan",
            "lat": -7.286153,
            "lng": 112.802206
        },
        {
            "id": "road_6618556550",
            "name": "Simpang Jl. KH. Ahmad Dahlan – Jl. Keputih Perintis Tengah",
            "category": "Persimpangan",
            "lat": -7.287686,
            "lng": 112.800747
        },
        {
            "id": "road_7059571777",
            "name": "Simpang Jl. Keputih Timur – Jl. Kampus ITS (2)",
            "category": "Persimpangan",
            "lat": -7.291043,
            "lng": 112.801727
        },
        {
            "id": "road_1722835515",
            "name": "Simpang Jl. Keputih Perintis Tengah – Jl. KH. Ahmad Dahlan",
            "category": "Persimpangan",
            "lat": -7.288517,
            "lng": 112.801216
        },
        {
            "id": "road_1722835563",
            "name": "Simpang Jl. Arief Rahman Hakim – Jl. Keputih Makam",
            "category": "Persimpangan",
            "lat": -7.290048,
            "lng": 112.79714
        },
        {
            "id": "road_1722835528",
            "name": "Simpang Jl. KH. Ahmad Dahlan – Jl. Keputih Perintis II",
            "category": "Persimpangan",
            "lat": -7.2887,
            "lng": 112.80043
        },
        {
            "id": "road_6618556585",
            "name": "Simpang Jl. Keputih Perintis Tengah – Jl. Kampus ITS",
            "category": "Persimpangan",
            "lat": -7.287785,
            "lng": 112.801674
        },
        {
            "id": "road_4533090379",
            "name": "Simpang Jl. Keputih Perintis III – Jl. Keputih Perintis II",
            "category": "Persimpangan",
            "lat": -7.289305,
            "lng": 112.800971
        },
        {
            "id": "road_1722835547",
            "name": "Simpang Jl. KH. Ahmad Dahlan – Jl. Keputih Perintis I",
            "category": "Persimpangan",
            "lat": -7.289491,
            "lng": 112.800146
        },
        {
            "id": "road_1722835558",
            "name": "Simpang Jl. Keputih Perintis I – Jl. Keputih Perintis I A",
            "category": "Persimpangan",
            "lat": -7.289937,
            "lng": 112.801584
        },
        {
            "id": "road_1722835502",
            "name": "Simpang Keputih Gang I – Keputih Gang I C",
            "category": "Persimpangan",
            "lat": -7.28819,
            "lng": 112.797797
        },
        {
            "id": "road_831069657",
            "name": "Simpang Jl. KH. Ahmad Dahlan – Jl. Keputih Tegal",
            "category": "Persimpangan",
            "lat": -7.29037,
            "lng": 112.799776
        },
        {
            "id": "road_1722835574",
            "name": "Simpang Jl. Kampus ITS – Jl. Keputih Perintis I A",
            "category": "Persimpangan",
            "lat": -7.290564,
            "lng": 112.800861
        },
        {
            "id": "road_1722835494",
            "name": "Simpang Keputih Gang I C – Keputih Gang I B",
            "category": "Persimpangan",
            "lat": -7.287758,
            "lng": 112.798566
        },
        {
            "id": "road_2535857131",
            "name": "Simpang Keputih Utara Gang Langgar – Keputih Gang I",
            "category": "Persimpangan",
            "lat": -7.287217,
            "lng": 112.798003
        },
        {
            "id": "road_3168228280",
            "name": "Simpang Jl. Keputih Gang III – Jl. Kampus ITS",
            "category": "Persimpangan",
            "lat": -7.290593,
            "lng": 112.798979
        },
        {
            "id": "road_4533090362",
            "name": "Simpang Keputih Gang I B – Jl. Kampus ITS",
            "category": "Persimpangan",
            "lat": -7.2888,
            "lng": 112.799593
        },
        {
            "id": "road_4533068636",
            "name": "Simpang Jl. Kampus ITS – Jl. Keputih Makam Blok A",
            "category": "Persimpangan",
            "lat": -7.290882,
            "lng": 112.797373
        },
        {
            "id": "road_5555707325",
            "name": "Simpang Keputih Utara Gang Langgar – Jl. Kampus ITS",
            "category": "Persimpangan",
            "lat": -7.287502,
            "lng": 112.799485
        },
        {
            "id": "road_3168228282",
            "name": "Simpang Jl. Kampus ITS (7)",
            "category": "Persimpangan",
            "lat": -7.290748,
            "lng": 112.798195
        },
        {
            "id": "poi_way_119293435",
            "name": "Rektorat ITS",
            "category": "Gedung ITS",
            "lat": -7.281444,
            "lng": 112.794583
        },
        {
            "id": "poi_way_119290342",
            "name": "Perpustakaan ITS",
            "category": "Gedung ITS",
            "lat": -7.281609,
            "lng": 112.795474
        },
        {
            "id": "poi_way_119487711",
            "name": "Masjid Manarul Ilmi ITS",
            "category": "Gedung ITS",
            "lat": -7.282362,
            "lng": 112.793079
        },
        {
            "id": "poi_way_1392707940",
            "name": "Tower 2 ITS",
            "category": "Gedung ITS",
            "lat": -7.285246,
            "lng": 112.795342
        },
        {
            "id": "poi_way_119488176",
            "name": "Dept. Teknik Informatika ITS",
            "category": "Gedung ITS",
            "lat": -7.279574,
            "lng": 112.797284
        },
        {
            "id": "poi_way_201072783",
            "name": "Dept. Teknik Komputer (FTEIC) ITS",
            "category": "Gedung ITS",
            "lat": -7.284457,
            "lng": 112.796637
        },
        {
            "id": "poi_way_200913587",
            "name": "Dept. Teknik Elektro ITS",
            "category": "Gedung ITS",
            "lat": -7.284926,
            "lng": 112.796078
        },
        {
            "id": "poi_way_200913584",
            "name": "Dept. Teknik Mesin ITS",
            "category": "Gedung ITS",
            "lat": -7.284355,
            "lng": 112.796104
        },
        {
            "id": "poi_way_307111832",
            "name": "Dept. Teknik Sipil ITS",
            "category": "Gedung ITS",
            "lat": -7.280249,
            "lng": 112.793149
        },
        {
            "id": "poi_way_119276795",
            "name": "Graha Sepuluh Nopember ITS",
            "category": "Gedung ITS",
            "lat": -7.276927,
            "lng": 112.791511
        },
        {
            "id": "poi_way_200883412",
            "name": "Pusat Robotika ITS",
            "category": "Gedung ITS",
            "lat": -7.277031,
            "lng": 112.797955
        },
        {
            "id": "poi_way_307248879",
            "name": "Kantin Pusat ITS",
            "category": "Gedung ITS",
            "lat": -7.283833,
            "lng": 112.794111
        },
        {
            "id": "poi_way_307248881",
            "name": "Stadion ITS",
            "category": "Gedung ITS",
            "lat": -7.285406,
            "lng": 112.791831
        },
        {
            "id": "poi_way_412908193",
            "name": "Asrama Mahasiswa ITS",
            "category": "Gedung ITS",
            "lat": -7.289022,
            "lng": 112.790419
        },
        {
            "id": "poi_way_119490024",
            "name": "Medical Center ITS",
            "category": "Gedung ITS",
            "lat": -7.290352,
            "lng": 112.792841
        },
        {
            "id": "poi_way_683503528",
            "name": "Kampus PENS",
            "category": "Kampus",
            "lat": -7.276421,
            "lng": 112.794367
        },
        {
            "id": "poi_way_119488179",
            "name": "Kampus PPNS",
            "category": "Kampus",
            "lat": -7.277498,
            "lng": 112.795867
        },
        {
            "id": "poi_way_320182776",
            "name": "Kampus C Unair",
            "category": "Kampus",
            "lat": -7.266296,
            "lng": 112.785965
        },
        {
            "id": "poi_way_257897278",
            "name": "RS Universitas Airlangga",
            "category": "Fasilitas Umum",
            "lat": -7.26973,
            "lng": 112.784979
        },
        {
            "id": "poi_way_194433170",
            "name": "RSUD Haji Surabaya",
            "category": "Fasilitas Umum",
            "lat": -7.282813,
            "lng": 112.779829
        },
        {
            "id": "poi_relation_9502646",
            "name": "Galaxy Mall Surabaya",
            "category": "Pusat Belanja",
            "lat": -7.27549,
            "lng": 112.781291
        },
        {
            "id": "poi_way_307282859",
            "name": "Pakuwon City Mall",
            "category": "Pusat Belanja",
            "lat": -7.275715,
            "lng": 112.805023
        },
        {
            "id": "poi_way_485783914",
            "name": "Terminal Keputih",
            "category": "Fasilitas Umum",
            "lat": -7.294605,
            "lng": 112.801834
        },
        {
            "id": "poi_way_611248022",
            "name": "Taman Harmoni Keputih",
            "category": "Fasilitas Umum",
            "lat": -7.29531,
            "lng": 112.803599
        }
    ],
    "edges": [
        {
            "from": "road_3010008437",
            "to": "road_4466018441",
            "weight": 0.22,
            "roadName": "Jl. Kejawan Putih Tambak"
        },
        {
            "from": "road_3010008437",
            "to": "road_3010007024",
            "weight": 1.15,
            "roadName": "Jl. Raya ITS"
        },
        {
            "from": "road_3010008437",
            "to": "road_10008375689",
            "weight": 1.34,
            "roadName": "Jl. Tegal Mulyorejo Baru"
        },
        {
            "from": "road_3010008437",
            "to": "road_2939926031",
            "weight": 1.71,
            "roadName": "Jl. Raya Mulyosari"
        },
        {
            "from": "road_3010008437",
            "to": "road_1722847157",
            "weight": 0.07,
            "roadName": "Jl. Raya Mulyosari"
        },
        {
            "from": "road_4466018441",
            "to": "road_6419589564",
            "weight": 0.08,
            "roadName": "Jl. Kejawan Putih Tambak"
        },
        {
            "from": "road_1722847157",
            "to": "road_1722847164",
            "weight": 0.17,
            "roadName": "Jl. Wisma Permai II"
        },
        {
            "from": "road_1722847157",
            "to": "road_2939926031",
            "weight": 1.65,
            "roadName": "Jl. Raya Mulyosari"
        },
        {
            "from": "road_6419589564",
            "to": "road_3010008452",
            "weight": 0.19,
            "roadName": "Jl. Kejawan Putih Tambak"
        },
        {
            "from": "road_6419589564",
            "to": "road_7678965792",
            "weight": 0.36,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1722847164",
            "to": "road_1722847173",
            "weight": 0.08,
            "roadName": "Jl. Wisma Permai II"
        },
        {
            "from": "road_1722847173",
            "to": "road_1722847182",
            "weight": 0.12,
            "roadName": "Jl. Wisma Permai II"
        },
        {
            "from": "road_10008375689",
            "to": "road_1682379512",
            "weight": 0.4,
            "roadName": "Jl. Kertajaya Indah Timur XVIII"
        },
        {
            "from": "road_10008375689",
            "to": "road_1682379144",
            "weight": 0.32,
            "roadName": "Jl. Wisma Permai II"
        },
        {
            "from": "road_1722847182",
            "to": "road_1722847191",
            "weight": 0.07,
            "roadName": "Jl. Wisma Permai II"
        },
        {
            "from": "road_1722847182",
            "to": "road_1722847156",
            "weight": 0.09,
            "roadName": "Jl. Wisma Permai I"
        },
        {
            "from": "road_3010007024",
            "to": "road_420401750",
            "weight": 1.02,
            "roadName": "Jl. Raya Kertajaya Indah"
        },
        {
            "from": "road_3010007024",
            "to": "road_1682379658",
            "weight": 0.11,
            "roadName": "Jl. Kertajaya Indah Timur Blok P"
        },
        {
            "from": "road_3010007024",
            "to": "road_10870385664",
            "weight": 0.4,
            "roadName": "Jl. Kertajaya Indah Timur XV"
        },
        {
            "from": "road_3010007024",
            "to": "road_839668753",
            "weight": 0.09,
            "roadName": "Kertajaya Indah Regency"
        },
        {
            "from": "road_3010007024",
            "to": "road_13849086701",
            "weight": 0.2,
            "roadName": "Jl. Raya Kertajaya Indah"
        },
        {
            "from": "road_3010008452",
            "to": "road_2938971891",
            "weight": 0.15,
            "roadName": "Jl. Kejawan Putih Tambak"
        },
        {
            "from": "road_3010008452",
            "to": "road_4445063925",
            "weight": 0.29,
            "roadName": "Jl. Kejawan Putih Tambak"
        },
        {
            "from": "road_1722847191",
            "to": "road_1722847193",
            "weight": 0.13,
            "roadName": "Jl. Wisma Permai II"
        },
        {
            "from": "road_1722847191",
            "to": "road_1722847156",
            "weight": 0.09,
            "roadName": "Jl. Wisma Permai VIII"
        },
        {
            "from": "road_1722847156",
            "to": "road_1722847163",
            "weight": 0.15,
            "roadName": "Jl. Wisma Permai I"
        },
        {
            "from": "road_1722847193",
            "to": "road_1722847195",
            "weight": 0.14,
            "roadName": "Jl. Wisma Permai II"
        },
        {
            "from": "road_1722847193",
            "to": "road_1722847163",
            "weight": 0.07,
            "roadName": "Jl. Wisma Permai X"
        },
        {
            "from": "road_1722847163",
            "to": "road_1722847171",
            "weight": 0.14,
            "roadName": "Jl. Wisma Permai I"
        },
        {
            "from": "road_1722847195",
            "to": "road_1722847197",
            "weight": 0.07,
            "roadName": "Jl. Wisma Permai II"
        },
        {
            "from": "road_1722847195",
            "to": "road_1722847171",
            "weight": 0.08,
            "roadName": "Jl. Wisma Permai XIII"
        },
        {
            "from": "road_1722847171",
            "to": "road_1722847197",
            "weight": 0.12,
            "roadName": "Jl. Wisma Permai Tengah"
        },
        {
            "from": "road_1722847197",
            "to": "road_1682379144",
            "weight": 0.08,
            "roadName": "Jl. Wisma Permai II"
        },
        {
            "from": "road_1722847197",
            "to": "road_6417769163",
            "weight": 0.08,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_2938971891",
            "to": "road_1722825317",
            "weight": 0.58,
            "roadName": "Jl. Laguna Kejawan Putih Tambak"
        },
        {
            "from": "road_1682379658",
            "to": "road_1682379512",
            "weight": 0.08,
            "roadName": "Jl. Kertajaya Indah Timur Blok P"
        },
        {
            "from": "road_1682379658",
            "to": "road_10870385664",
            "weight": 0.4,
            "roadName": "Jl. Kertajaya Indah Timur XVI"
        },
        {
            "from": "road_1682379144",
            "to": "road_1682378971",
            "weight": 0.09,
            "roadName": "Jl. Wisma Permai IV"
        },
        {
            "from": "road_6417769163",
            "to": "road_1682378971",
            "weight": 0.09,
            "roadName": "Jl. Wisma Permai Tengah I"
        },
        {
            "from": "road_6417769163",
            "to": "road_4454843678",
            "weight": 0.45,
            "roadName": "Jl. Dharmahusada Megah Permai I"
        },
        {
            "from": "road_1682378971",
            "to": "road_1682379042",
            "weight": 0.19,
            "roadName": "Jl. Wisma Permai VII"
        },
        {
            "from": "road_1682378971",
            "to": "road_1682378977",
            "weight": 0.1,
            "roadName": "Jl. Wisma Permai 5"
        },
        {
            "from": "road_839668753",
            "to": "road_1340873446",
            "weight": 0.15,
            "roadName": "Jl. Gebang Lor"
        },
        {
            "from": "road_839668753",
            "to": "road_5555663705",
            "weight": 0.42,
            "roadName": "Kertajaya Indah Regency"
        },
        {
            "from": "road_839668753",
            "to": "road_1362426350",
            "weight": 0.57,
            "roadName": "Kertajaya Indah Regency"
        },
        {
            "from": "road_420401750",
            "to": "road_415832047",
            "weight": 0.87,
            "roadName": "Jl. Dr. Ir. H. Soekarno (MERR)"
        },
        {
            "from": "road_420401750",
            "to": "road_271845209",
            "weight": 0.95,
            "roadName": "Jl. Raya Kertajaya Indah"
        },
        {
            "from": "road_420401750",
            "to": "road_13849086701",
            "weight": 0.81,
            "roadName": "Jl. Raya Kertajaya Indah"
        },
        {
            "from": "road_420401750",
            "to": "road_839668765",
            "weight": 0.99,
            "roadName": "Jl. Dr. Ir. H. Soekarno (MERR)"
        },
        {
            "from": "road_420401750",
            "to": "road_420401761",
            "weight": 0.48,
            "roadName": "Jl. Raya Kertajaya Indah"
        },
        {
            "from": "road_420401750",
            "to": "road_421171027",
            "weight": 1.94,
            "roadName": "Jl. Dr. Ir. H. Soekarno (MERR)"
        },
        {
            "from": "road_4445063925",
            "to": "road_5560915069",
            "weight": 0.11,
            "roadName": "Jl. Kejawan Putih Tambak"
        },
        {
            "from": "road_1682379042",
            "to": "road_1682378977",
            "weight": 0.16,
            "roadName": "Jl. Wisma Permai 6"
        },
        {
            "from": "road_5560915069",
            "to": "road_5563289220",
            "weight": 0.18,
            "roadName": "Jl. Kejawan Putih Tambak"
        },
        {
            "from": "road_1340873446",
            "to": "road_839668716",
            "weight": 0.34,
            "roadName": "Jl. Gebang Lor"
        },
        {
            "from": "road_1340873446",
            "to": "road_13077518144",
            "weight": 0.12,
            "roadName": "Jl. Gebang Wetan"
        },
        {
            "from": "road_420401761",
            "to": "road_420401857",
            "weight": 0.19,
            "roadName": "Jl. Kertajaya Indah Tengah"
        },
        {
            "from": "road_420401761",
            "to": "road_271845209",
            "weight": 0.52,
            "roadName": "Jl. Raya Kertajaya Indah"
        },
        {
            "from": "road_5563289220",
            "to": "road_5560915071",
            "weight": 0.18,
            "roadName": "Jl. Kejawan Putih Tambak"
        },
        {
            "from": "road_5555663705",
            "to": "road_1362426350",
            "weight": 0.14,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_420401857",
            "to": "road_3283763359",
            "weight": 0.71,
            "roadName": "Jl. Klampis Jaya"
        },
        {
            "from": "road_839668716",
            "to": "road_1340873449",
            "weight": 0.21,
            "roadName": "Gebang Kidul"
        },
        {
            "from": "road_13077518144",
            "to": "road_6751581527",
            "weight": 0.12,
            "roadName": "Jl. Gebang Wetan"
        },
        {
            "from": "road_1362426350",
            "to": "road_5555663695",
            "weight": 0.47,
            "roadName": "Kertajaya Indah Regency"
        },
        {
            "from": "road_1362426350",
            "to": "road_1521124356",
            "weight": 0.1,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1362426350",
            "to": "road_1521124372",
            "weight": 0.09,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1362426350",
            "to": "road_1521124370",
            "weight": 0.22,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1722825317",
            "to": "road_1722825304",
            "weight": 0.09,
            "roadName": "Jl. Laguna Kejawen Putih Tambak"
        },
        {
            "from": "road_1722825317",
            "to": "road_1722825280",
            "weight": 0.55,
            "roadName": "Jl. Raya Laguna Kejawen Putih"
        },
        {
            "from": "road_839668765",
            "to": "road_5555663681",
            "weight": 0.73,
            "roadName": "Jl. Arief Rahman Hakim"
        },
        {
            "from": "road_839668765",
            "to": "road_2886429601",
            "weight": 0.08,
            "roadName": "Jl. Arief Rahman Hakim"
        },
        {
            "from": "road_1521124356",
            "to": "road_6621642213",
            "weight": 0.1,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1521124356",
            "to": "road_6751581527",
            "weight": 0.18,
            "roadName": "Gang Gebang Kidul"
        },
        {
            "from": "road_6751581527",
            "to": "road_1340873449",
            "weight": 0.14,
            "roadName": "Gebang Kidul"
        },
        {
            "from": "road_1521124372",
            "to": "road_1521124370",
            "weight": 0.13,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1521124370",
            "to": "road_4215205413",
            "weight": 0.14,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1521124370",
            "to": "road_6621642213",
            "weight": 0.11,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_5560915071",
            "to": "road_5560915080",
            "weight": 0.12,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_5560915071",
            "to": "road_1722835441",
            "weight": 0.09,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1722825304",
            "to": "road_1722825280",
            "weight": 0.48,
            "roadName": "Jl. Raya Laguna Kejawen Putih"
        },
        {
            "from": "road_415832047",
            "to": "road_421171027",
            "weight": 1.06,
            "roadName": "Jl. Dr. Ir. H. Soekarno (MERR)"
        },
        {
            "from": "road_6621642213",
            "to": "road_1340873449",
            "weight": 0.09,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_6621642213",
            "to": "road_4215205413",
            "weight": 0.2,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_2886429601",
            "to": "road_1685220333",
            "weight": 0.51,
            "roadName": "Jl. Arief Rahman Hakim"
        },
        {
            "from": "road_5555663695",
            "to": "road_5555663681",
            "weight": 0.13,
            "roadName": "Kertajaya Indah Regency"
        },
        {
            "from": "road_5555663681",
            "to": "road_839653451",
            "weight": 0.15,
            "roadName": "Jl. Araya Galaksi Bumi Permai A2"
        },
        {
            "from": "road_1722835441",
            "to": "road_5556132780",
            "weight": 0.17,
            "roadName": "Jl. KH. Ahmad Dahlan"
        },
        {
            "from": "road_1722835441",
            "to": "road_5560915080",
            "weight": 0.23,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1685220333",
            "to": "road_3283763359",
            "weight": 0.12,
            "roadName": "Jl. Klampis Jaya"
        },
        {
            "from": "road_839653451",
            "to": "road_1362379984",
            "weight": 0.22,
            "roadName": "Jl. Arief Rahman Hakim"
        },
        {
            "from": "road_1362379984",
            "to": "road_1722835563",
            "weight": 0.67,
            "roadName": "Jl. Arief Rahman Hakim"
        },
        {
            "from": "road_5556132780",
            "to": "road_6618556550",
            "weight": 0.23,
            "roadName": "Jl. KH. Ahmad Dahlan"
        },
        {
            "from": "road_5556132780",
            "to": "road_5556132775",
            "weight": 0.11,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_5556132775",
            "to": "road_7059571777",
            "weight": 0.55,
            "roadName": "Jl. Keputih Timur"
        },
        {
            "from": "road_6618556550",
            "to": "road_1722835515",
            "weight": 0.09,
            "roadName": "Jl. Keputih Perintis Tengah"
        },
        {
            "from": "road_6618556550",
            "to": "road_6618556585",
            "weight": 0.06,
            "roadName": "Jl. Keputih Perintis Tengah"
        },
        {
            "from": "road_6618556550",
            "to": "road_5555707325",
            "weight": 0.09,
            "roadName": "Keputih Utara Gang Langgar"
        },
        {
            "from": "road_7059571777",
            "to": "road_1722835574",
            "weight": 0.08,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_7059571777",
            "to": "road_1722835558",
            "weight": 0.13,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1722835515",
            "to": "road_1722835528",
            "weight": 0.06,
            "roadName": "Jl. KH. Ahmad Dahlan"
        },
        {
            "from": "road_1722835515",
            "to": "road_6618556585",
            "weight": 0.08,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1722835515",
            "to": "road_4533090379",
            "weight": 0.07,
            "roadName": "Jl. Keputih Perintis III"
        },
        {
            "from": "road_1722835563",
            "to": "road_4533068636",
            "weight": 0.09,
            "roadName": "Jl. Keputih Makam Blok A"
        },
        {
            "from": "road_1722835563",
            "to": "road_1722835502",
            "weight": 0.22,
            "roadName": "Keputih Gang I"
        },
        {
            "from": "road_1722835563",
            "to": "road_831069657",
            "weight": 0.25,
            "roadName": "Jl. Arief Rahman Hakim"
        },
        {
            "from": "road_1722835528",
            "to": "road_4533090379",
            "weight": 0.1,
            "roadName": "Jl. Keputih Perintis II"
        },
        {
            "from": "road_1722835528",
            "to": "road_1722835547",
            "weight": 0.06,
            "roadName": "Jl. KH. Ahmad Dahlan"
        },
        {
            "from": "road_1722835528",
            "to": "road_4533090362",
            "weight": 0.06,
            "roadName": "Keputih Gang I B"
        },
        {
            "from": "road_4533090379",
            "to": "road_1722835558",
            "weight": 0.08,
            "roadName": "Jl. Keputih Perintis I"
        },
        {
            "from": "road_4533090379",
            "to": "road_1722835547",
            "weight": 0.15,
            "roadName": "Jl. Keputih Perintis I"
        },
        {
            "from": "road_1722835547",
            "to": "road_831069657",
            "weight": 0.08,
            "roadName": "Jl. KH. Ahmad Dahlan"
        },
        {
            "from": "road_1722835558",
            "to": "road_1722835574",
            "weight": 0.08,
            "roadName": "Jl. Keputih Perintis I A"
        },
        {
            "from": "road_1722835502",
            "to": "road_1722835494",
            "weight": 0.11,
            "roadName": "Keputih Gang I C"
        },
        {
            "from": "road_1722835502",
            "to": "road_2535857131",
            "weight": 0.08,
            "roadName": "Keputih Gang I"
        },
        {
            "from": "road_831069657",
            "to": "road_3168228280",
            "weight": 0.09,
            "roadName": "Jl. Keputih Gang III"
        },
        {
            "from": "road_831069657",
            "to": "road_1722835574",
            "weight": 0.08,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_1722835494",
            "to": "road_4533090362",
            "weight": 0.15,
            "roadName": "Keputih Gang I B"
        },
        {
            "from": "road_2535857131",
            "to": "road_5555707325",
            "weight": 0.17,
            "roadName": "Keputih Utara Gang Langgar"
        },
        {
            "from": "road_3168228280",
            "to": "road_3168228282",
            "weight": 0.07,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_4533090362",
            "to": "road_5555707325",
            "weight": 0.11,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "road_4533068636",
            "to": "road_3168228282",
            "weight": 0.12,
            "roadName": "Jl. Kampus ITS"
        },
        {
            "from": "poi_way_119293435",
            "to": "road_839668753",
            "weight": 0.54,
            "roadName": "Akses Rektorat ITS"
        },
        {
            "from": "poi_way_119290342",
            "to": "road_839668753",
            "weight": 0.64,
            "roadName": "Akses Perpustakaan ITS"
        },
        {
            "from": "poi_way_119487711",
            "to": "road_5555663705",
            "weight": 0.41,
            "roadName": "Akses Masjid Manarul Ilmi ITS"
        },
        {
            "from": "poi_way_1392707940",
            "to": "road_2535857131",
            "weight": 0.37,
            "roadName": "Akses Tower 2 ITS"
        },
        {
            "from": "poi_way_119488176",
            "to": "road_3010008437",
            "weight": 0.53,
            "roadName": "Akses Dept. Teknik Informatika ITS"
        },
        {
            "from": "poi_way_201072783",
            "to": "road_2535857131",
            "weight": 0.34,
            "roadName": "Akses Dept. Teknik Komputer (FTEIC) ITS"
        },
        {
            "from": "poi_way_200913587",
            "to": "road_2535857131",
            "weight": 0.33,
            "roadName": "Akses Dept. Teknik Elektro ITS"
        },
        {
            "from": "poi_way_200913584",
            "to": "road_2535857131",
            "weight": 0.38,
            "roadName": "Akses Dept. Teknik Mesin ITS"
        },
        {
            "from": "poi_way_307111832",
            "to": "road_3010007024",
            "weight": 0.35,
            "roadName": "Akses Dept. Teknik Sipil ITS"
        },
        {
            "from": "poi_way_119276795",
            "to": "road_1682379512",
            "weight": 0.19,
            "roadName": "Akses Graha Sepuluh Nopember ITS"
        },
        {
            "from": "poi_way_200883412",
            "to": "road_3010008437",
            "weight": 0.25,
            "roadName": "Akses Pusat Robotika ITS"
        },
        {
            "from": "poi_way_307248879",
            "to": "road_5555663705",
            "weight": 0.47,
            "roadName": "Akses Kantin Pusat ITS"
        },
        {
            "from": "poi_way_307248881",
            "to": "road_5555663705",
            "weight": 0.26,
            "roadName": "Akses Stadion ITS"
        },
        {
            "from": "poi_way_412908193",
            "to": "road_1362379984",
            "weight": 0.18,
            "roadName": "Akses Asrama Mahasiswa ITS"
        },
        {
            "from": "poi_way_119490024",
            "to": "road_1362379984",
            "weight": 0.22,
            "roadName": "Akses Medical Center ITS"
        },
        {
            "from": "poi_way_683503528",
            "to": "road_1722847182",
            "weight": 0.2,
            "roadName": "Akses Kampus PENS"
        },
        {
            "from": "poi_way_119488179",
            "to": "road_1722847173",
            "weight": 0.35,
            "roadName": "Akses Kampus PPNS"
        },
        {
            "from": "poi_way_320182776",
            "to": "road_421171027",
            "weight": 0.46,
            "roadName": "Akses Kampus C Unair"
        },
        {
            "from": "poi_way_257897278",
            "to": "road_4454843678",
            "weight": 0.37,
            "roadName": "Akses RS Universitas Airlangga"
        },
        {
            "from": "poi_way_194433170",
            "to": "road_420401750",
            "weight": 0.29,
            "roadName": "Akses RSUD Haji Surabaya"
        },
        {
            "from": "poi_relation_9502646",
            "to": "road_415832047",
            "weight": 0.3,
            "roadName": "Akses Galaxy Mall Surabaya"
        },
        {
            "from": "poi_way_307282859",
            "to": "road_7678965792",
            "weight": 0.13,
            "roadName": "Akses Pakuwon City Mall"
        },
        {
            "from": "poi_way_485783914",
            "to": "road_7059571777",
            "weight": 0.4,
            "roadName": "Akses Terminal Keputih"
        },
        {
            "from": "poi_way_611248022",
            "to": "road_7059571777",
            "weight": 0.52,
            "roadName": "Akses Taman Harmoni Keputih"
        }
    ]
};
