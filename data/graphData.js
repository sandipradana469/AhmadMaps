/**
 * Dataset Graf Jaringan Jalan Asli OpenStreetMap (Overpass API)
 * Kawasan Kampus ITS & Surabaya Timur (BBox: -7.2950, 112.7800, -7.2700, 112.8050)
 * ---------------------------------------------------------------------------------
 * Total Simpul (Persimpangan & Ujung Jalan): 27
 * Total Ruas Jalan (Dua Arah): 30
 * Bobot jarak (weight) dihitung dari geometri koordinat riil OpenStreetMap (km).
 */

const GRAPH_DATA = {
    "nodes": [
        {
            "id": "osm_3010008437",
            "name": "Simpang Jl. Raya ITS – Jl. Kejawan Putih Tambak",
            "category": "Persimpangan",
            "lat": -7.27479,
            "lng": 112.797775
        },
        {
            "id": "osm_3010007024",
            "name": "Bundaran ITS (Gerbang Utama)",
            "category": "Kampus ITS",
            "lat": -7.279058,
            "lng": 112.790199
        },
        {
            "id": "osm_5563476743",
            "name": "Jl. Raya Mulyosari",
            "category": "Ujung Ruas Jalan",
            "lat": -7.267241,
            "lng": 112.796226
        },
        {
            "id": "osm_3010008462",
            "name": "Jl. Kejawan Putih Tambak",
            "category": "Persimpangan",
            "lat": -7.275966,
            "lng": 112.801909
        },
        {
            "id": "osm_2938971891",
            "name": "Simpang Jl. Kejawan Putih – Jl. Kejawan Putih Tambak",
            "category": "Ujung Ruas Jalan",
            "lat": -7.276777,
            "lng": 112.80306
        },
        {
            "id": "osm_420401750",
            "name": "Simpang Jl. Dr. Ir. H. Soekarno (MERR) – Jl. Raya Kertajaya Indah",
            "category": "Persimpangan",
            "lat": -7.280503,
            "lng": 112.780962
        },
        {
            "id": "osm_6419589577",
            "name": "Simpang Jl. Kejawan Putih – Jl. Laguna Kejawan Putih Tambak",
            "category": "Persimpangan",
            "lat": -7.277033,
            "lng": 112.803436
        },
        {
            "id": "osm_7024855102",
            "name": "Jl. Raya Kertajaya Indah",
            "category": "Ujung Ruas Jalan",
            "lat": -7.280501,
            "lng": 112.779838
        },
        {
            "id": "osm_2320320633",
            "name": "Bundaran ITS (Gerbang Utama) (2)",
            "category": "Kampus ITS",
            "lat": -7.279445,
            "lng": 112.790016
        },
        {
            "id": "osm_6618422400",
            "name": "Simpang Jl. Raya Kertajaya Indah – Kertajaya Indah Regency",
            "category": "Persimpangan",
            "lat": -7.279497,
            "lng": 112.789602
        },
        {
            "id": "osm_1362426357",
            "name": "Kertajaya Indah Regency",
            "category": "Persimpangan",
            "lat": -7.28058,
            "lng": 112.78998
        },
        {
            "id": "osm_270391759",
            "name": "Jl. Raya Kertajaya Indah (2)",
            "category": "Ujung Ruas Jalan",
            "lat": -7.280621,
            "lng": 112.772023
        },
        {
            "id": "osm_1722825317",
            "name": "Jl. Laguna Kejawan Putih Tambak",
            "category": "Ujung Ruas Jalan",
            "lat": -7.278211,
            "lng": 112.808099
        },
        {
            "id": "osm_839668765",
            "name": "Simpang Jl. Arief Rahman Hakim – Jl. Dr. Ir. H. Soekarno (MERR)",
            "category": "Persimpangan",
            "lat": -7.2895,
            "lng": 112.780706
        },
        {
            "id": "osm_1722825305",
            "name": "Jl. Laguna Kejawan Putih Tambak (2)",
            "category": "Ujung Ruas Jalan",
            "lat": -7.27758,
            "lng": 112.807875
        },
        {
            "id": "osm_415832047",
            "name": "Simpang Jl. Dharmahusada Indah I – Jl. Dr. Ir. H. Soekarno (MERR)",
            "category": "Persimpangan",
            "lat": -7.272862,
            "lng": 112.781723
        },
        {
            "id": "osm_2886429601",
            "name": "Jl. Arief Rahman Hakim",
            "category": "Ujung Ruas Jalan",
            "lat": -7.289538,
            "lng": 112.779857
        },
        {
            "id": "osm_415832048",
            "name": "Jl. Dharmahusada Indah I",
            "category": "Ujung Ruas Jalan",
            "lat": -7.27232,
            "lng": 112.777769
        },
        {
            "id": "osm_1521201290",
            "name": "Jl. Dr. Ir. H. Soekarno (MERR)",
            "category": "Ujung Ruas Jalan",
            "lat": -7.269958,
            "lng": 112.78208
        },
        {
            "id": "osm_831069661",
            "name": "Simpang Jl. KH. Ahmad Dahlan – Jl. Kejawan Putih Tambak",
            "category": "Ujung Ruas Jalan",
            "lat": -7.283767,
            "lng": 112.802663
        },
        {
            "id": "osm_5555663681",
            "name": "Simpang Jl. Arief Rahman Hakim – Kertajaya Indah Regency",
            "category": "Persimpangan",
            "lat": -7.29018,
            "lng": 112.787311
        },
        {
            "id": "osm_3283776997",
            "name": "Jl. Dr. Ir. H. Soekarno (MERR) (2)",
            "category": "Ujung Ruas Jalan",
            "lat": -7.263352,
            "lng": 112.783152
        },
        {
            "id": "osm_1341344604",
            "name": "Jl. Dr. Ir. H. Soekarno (MERR) (3)",
            "category": "Ujung Ruas Jalan",
            "lat": -7.301237,
            "lng": 112.781793
        },
        {
            "id": "osm_831069657",
            "name": "Simpang Jl. KH. Ahmad Dahlan – Jl. Arief Rahman Hakim",
            "category": "Persimpangan",
            "lat": -7.29037,
            "lng": 112.799776
        },
        {
            "id": "osm_4519867371",
            "name": "Simpang Jl. Keputih Tegal – Jl. Raya Marina Asri",
            "category": "Persimpangan",
            "lat": -7.294211,
            "lng": 112.801633
        },
        {
            "id": "osm_1722835623",
            "name": "Jl. Raya Marina Asri",
            "category": "Ujung Ruas Jalan",
            "lat": -7.294922,
            "lng": 112.807112
        },
        {
            "id": "osm_1722835630",
            "name": "Jl. Keputih Tegal",
            "category": "Ujung Ruas Jalan",
            "lat": -7.295863,
            "lng": 112.801404
        }
    ],
    "edges": [
        {
            "from": "osm_3010008437",
            "to": "osm_3010007024",
            "weight": 1.15,
            "roadName": "Jl. Raya ITS"
        },
        {
            "from": "osm_3010008437",
            "to": "osm_3010008462",
            "weight": 0.55,
            "roadName": "Jl. Kejawan Putih Tambak"
        },
        {
            "from": "osm_3010008437",
            "to": "osm_5563476743",
            "weight": 0.84,
            "roadName": "Jl. Raya Mulyosari"
        },
        {
            "from": "osm_3010007024",
            "to": "osm_2320320633",
            "weight": 0.19,
            "roadName": "Bundaran ITS"
        },
        {
            "from": "osm_3010007024",
            "to": "osm_420401750",
            "weight": 1.02,
            "roadName": "Jl. Raya Kertajaya Indah"
        },
        {
            "from": "osm_3010008462",
            "to": "osm_2938971891",
            "weight": 0.15,
            "roadName": "Jl. Kejawan Putih Tambak"
        },
        {
            "from": "osm_3010008462",
            "to": "osm_831069661",
            "weight": 0.87,
            "roadName": "Jl. Kejawan Putih Tambak"
        },
        {
            "from": "osm_2938971891",
            "to": "osm_6419589577",
            "weight": 0.07,
            "roadName": "Jl. Kejawan Putih"
        },
        {
            "from": "osm_420401750",
            "to": "osm_3283776997",
            "weight": 1.93,
            "roadName": "Jl. Dr. Ir. H. Soekarno (MERR)"
        },
        {
            "from": "osm_420401750",
            "to": "osm_415832047",
            "weight": 0.87,
            "roadName": "Jl. Dr. Ir. H. Soekarno (MERR)"
        },
        {
            "from": "osm_420401750",
            "to": "osm_7024855102",
            "weight": 0.12,
            "roadName": "Jl. Raya Kertajaya Indah"
        },
        {
            "from": "osm_420401750",
            "to": "osm_6618422400",
            "weight": 0.97,
            "roadName": "Jl. Raya Kertajaya Indah"
        },
        {
            "from": "osm_420401750",
            "to": "osm_839668765",
            "weight": 0.99,
            "roadName": "Jl. Dr. Ir. H. Soekarno (MERR)"
        },
        {
            "from": "osm_420401750",
            "to": "osm_270391759",
            "weight": 0.99,
            "roadName": "Jl. Raya Kertajaya Indah"
        },
        {
            "from": "osm_6419589577",
            "to": "osm_1722825305",
            "weight": 0.51,
            "roadName": "Jl. Laguna Kejawan Putih Tambak"
        },
        {
            "from": "osm_6419589577",
            "to": "osm_1722825317",
            "weight": 0.56,
            "roadName": "Jl. Laguna Kejawan Putih Tambak"
        },
        {
            "from": "osm_2320320633",
            "to": "osm_1362426357",
            "weight": 0.14,
            "roadName": "Kertajaya Indah Regency"
        },
        {
            "from": "osm_2320320633",
            "to": "osm_6618422400",
            "weight": 0.05,
            "roadName": "Jl. Raya Kertajaya Indah"
        },
        {
            "from": "osm_6618422400",
            "to": "osm_1362426357",
            "weight": 0.14,
            "roadName": "Kertajaya Indah Regency"
        },
        {
            "from": "osm_1362426357",
            "to": "osm_5555663681",
            "weight": 1.14,
            "roadName": "Kertajaya Indah Regency"
        },
        {
            "from": "osm_839668765",
            "to": "osm_5555663681",
            "weight": 0.73,
            "roadName": "Jl. Arief Rahman Hakim"
        },
        {
            "from": "osm_839668765",
            "to": "osm_2886429601",
            "weight": 0.08,
            "roadName": "Jl. Arief Rahman Hakim"
        },
        {
            "from": "osm_839668765",
            "to": "osm_1341344604",
            "weight": 1.31,
            "roadName": "Jl. Dr. Ir. H. Soekarno (MERR)"
        },
        {
            "from": "osm_415832047",
            "to": "osm_415832048",
            "weight": 0.44,
            "roadName": "Jl. Dharmahusada Indah I"
        },
        {
            "from": "osm_415832047",
            "to": "osm_1521201290",
            "weight": 0.32,
            "roadName": "Jl. Dr. Ir. H. Soekarno (MERR)"
        },
        {
            "from": "osm_831069661",
            "to": "osm_831069657",
            "weight": 0.83,
            "roadName": "Jl. KH. Ahmad Dahlan"
        },
        {
            "from": "osm_5555663681",
            "to": "osm_831069657",
            "weight": 1.4,
            "roadName": "Jl. Arief Rahman Hakim"
        },
        {
            "from": "osm_831069657",
            "to": "osm_4519867371",
            "weight": 0.59,
            "roadName": "Jl. Keputih Tegal"
        },
        {
            "from": "osm_4519867371",
            "to": "osm_1722835630",
            "weight": 0.19,
            "roadName": "Jl. Keputih Tegal"
        },
        {
            "from": "osm_4519867371",
            "to": "osm_1722835623",
            "weight": 0.61,
            "roadName": "Jl. Raya Marina Asri"
        }
    ]
};
