/**
 * Aplikasi Utama AhmadMaps (Navigasi Multi-Tujuan)
 * ------------------------------------------------
 * Menghubungkan dataset graf, struktur data manual, dan algoritma navigasi
 * ke antarmuka peta interaktif Leaflet.js serta 4 tab visualisasi EAS.
 */

document.addEventListener("DOMContentLoaded", () => {
    // Bangun instance Graph dari dataset GRAPH_DATA
    const graph = Graph.fromData(GRAPH_DATA);

    // State aplikasi utama (Tab Simulasi Navigasi)
    let startNodeId = null;
    let destinationIds = [];
    const MAX_DESTINATIONS = 6;

    let activeRoute = null;
    let animationTimer = null;
    let courierMarker = null;

    // Layer grup Leaflet agar mudah dibersihkan saat reset
    let map = null;
    let baseEdgesLayer = null;
    let baseNodesLayer = null;
    let routeLinesLayer = null;
    let selectedMarkersLayer = null;

    // =========================================================================
    // 1. INISIALISASI NAVIGASI 4 TAB
    // =========================================================================
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-panel");

    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.dataset.tab;

            tabButtons.forEach((b) => {
                b.classList.remove("bg-white", "text-emerald-700", "shadow-sm");
                b.classList.add("text-slate-600");
            });
            btn.classList.add("bg-white", "text-emerald-700", "shadow-sm");
            btn.classList.remove("text-slate-600");

            tabPanels.forEach((panel) => {
                panel.classList.toggle("active", panel.id === targetId);
            });

            if (targetId === "tab-simulasi" && map) {
                setTimeout(() => map.invalidateSize(), 100);
            }
        });
    });

    // =========================================================================
    // 2. INISIALISASI PETA LEAFLET & GRAF JALAN
    // =========================================================================
    function initMap() {
        map = L.map("map").setView([-7.2835, 112.7945], 15);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);

        baseEdgesLayer = L.layerGroup().addTo(map);
        baseNodesLayer = L.layerGroup().addTo(map);
        routeLinesLayer = L.layerGroup().addTo(map);
        selectedMarkersLayer = L.layerGroup().addTo(map);

        renderBaseGraphOnMap();
    }

    /**
     * Menggambar seluruh ruas jalan (edges) dan simpul (nodes) ke atas peta Leaflet.
     */
    function renderBaseGraphOnMap() {
        baseEdgesLayer.clearLayers();
        baseNodesLayer.clearLayers();

        // Gambar garis jaringan jalan dasar (tipis semi-transparan agar peta tetap bersih)
        for (const edge of GRAPH_DATA.edges) {
            const fromNode = graph.getNode(edge.from);
            const toNode = graph.getNode(edge.to);
            const polyline = L.polyline(
                [
                    [fromNode.lat, fromNode.lng],
                    [toNode.lat, toNode.lng]
                ],
                {
                    color: "#94a3b8",
                    weight: 2,
                    opacity: 0.45
                }
            );
            polyline.bindTooltip(`${edge.roadName} (${edge.weight} km)`, {
                sticky: true
            });
            polyline.addTo(baseEdgesLayer);
        }

        // Gambar titik simpul: tampilkan nama hanya saat hover (permanent: false) agar tidak bertumpuk
        for (const node of graph.getAllNodes()) {
            const isBuilding = node.category !== "Persimpangan";

            const circle = L.circleMarker([node.lat, node.lng], {
                radius: isBuilding ? 7.5 : 4.5,
                fillColor: isBuilding ? "#0284c7" : "#64748b",
                color: "#ffffff",
                weight: isBuilding ? 2 : 1.5,
                opacity: 1,
                fillOpacity: isBuilding ? 0.92 : 0.75
            });

            circle.bindTooltip(
                `<div class="text-xs"><strong>${node.name}</strong><br/><span class="text-slate-500">${node.category}</span></div>`,
                { permanent: false, direction: "top", offset: [0, -6] }
            );

            circle.on("click", () => handleNodeClick(node.id));
            circle.addTo(baseNodesLayer);
        }
    }

    // =========================================================================
    // 3. INTERAKSI KLIK SIMPUL (START & MULTI-STOP TUJUAN)
    // =========================================================================
    function handleNodeClick(nodeId) {
        stopCourierAnimation();

        if (!startNodeId) {
            startNodeId = nodeId;
        } else if (nodeId === startNodeId) {
            return; // Titik awal sudah dipilih
        } else if (destinationIds.includes(nodeId)) {
            return; // Tujuan sudah ada di daftar
        } else {
            if (destinationIds.length >= MAX_DESTINATIONS) {
                alert(`Maksimal ${MAX_DESTINATIONS} titik tujuan telah tercapai.`);
                return;
            }
            destinationIds.push(nodeId);
        }

        // Hapus garis rute lama jika daftar titik berubah
        routeLinesLayer.clearLayers();
        activeRoute = null;
        document.getElementById("btn-animate").disabled = true;

        updateSelectionUI();
        renderSelectedMarkers();
    }

    function removeDestination(nodeId) {
        stopCourierAnimation();
        destinationIds = destinationIds.filter((id) => id !== nodeId);
        routeLinesLayer.clearLayers();
        activeRoute = null;
        document.getElementById("btn-animate").disabled = true;
        updateSelectionUI();
        renderSelectedMarkers();
    }

    function updateSelectionUI() {
        const box = document.getElementById("selected-stops-box");
        const statusBadge = document.getElementById("map-status-badge");
        const btnInOrder = document.getElementById("btn-in-order");
        const btnGreedy = document.getElementById("btn-greedy");
        const btnCompare = document.getElementById("btn-compare");

        if (!startNodeId) {
            box.innerHTML = `<p class="text-slate-500 italic">Belum ada titik dipilih. Klik simpul lingkaran pada peta untuk menentukan Titik Awal.</p>`;
            statusBadge.textContent = "Pilih Titik Awal (Jemput) di peta";
            statusBadge.className = "px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold";
            btnInOrder.disabled = true;
            btnGreedy.disabled = true;
            btnCompare.disabled = true;
            return;
        }

        const startNode = graph.getNode(startNodeId);
        let html = `
            <div class="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5">
                <div class="flex items-center gap-2">
                    <span class="px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold text-[10px]">START</span>
                    <span class="font-semibold text-slate-800">${startNode.name}</span>
                </div>
            </div>
        `;

        destinationIds.forEach((destId, idx) => {
            const destNode = graph.getNode(destId);
            html += `
                <div class="flex items-center justify-between bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1.5">
                    <div class="flex items-center gap-2">
                        <span class="w-5 h-5 rounded-full bg-rose-600 text-white font-bold text-[10px] flex items-center justify-center">${idx + 1}</span>
                        <span class="font-medium text-slate-800">${destNode.name}</span>
                    </div>
                    <button data-remove-id="${destId}" class="remove-stop-btn text-rose-500 hover:text-rose-700 font-bold px-1" title="Hapus tujuan">&times;</button>
                </div>
            `;
        });

        box.innerHTML = html;

        // Pasang event listener hapus per tujuan
        box.querySelectorAll(".remove-stop-btn").forEach((btn) => {
            btn.addEventListener("click", () => removeDestination(btn.dataset.removeId));
        });

        const hasEnoughStops = destinationIds.length >= 1;
        btnInOrder.disabled = !hasEnoughStops;
        btnGreedy.disabled = !hasEnoughStops;
        btnCompare.disabled = destinationIds.length < 2;

        if (destinationIds.length === 0) {
            statusBadge.textContent = "Klik 2–6 Titik Tujuan di peta";
            statusBadge.className = "px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 font-semibold";
        } else {
            statusBadge.textContent = `${destinationIds.length} Tujuan dipilih (Maks ${MAX_DESTINATIONS})`;
            statusBadge.className = "px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 font-semibold";
        }
    }

    /**
     * Menampilkan marker khusus START (hijau) dan nomor urut tujuan (merah 1, 2, 3...).
     */
    function renderSelectedMarkers() {
        selectedMarkersLayer.clearLayers();

        const directions = ["top", "bottom", "right", "left"];
        const offsets = {
            top: [0, -12],
            bottom: [0, 12],
            right: [12, 0],
            left: [-12, 0]
        };

        if (startNodeId) {
            const node = graph.getNode(startNodeId);
            const icon = L.divIcon({
                className: "custom-div-icon",
                html: `<div class="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold border-2 border-white shadow-md whitespace-nowrap -translate-x-1/2 -translate-y-1/2">START</div>`,
                iconSize: [0, 0]
            });
            const dir = directions[0];
            const marker = L.marker([node.lat, node.lng], { icon, interactive: false }).addTo(selectedMarkersLayer);
            marker.bindTooltip(`START: ${node.name}`, {
                permanent: true,
                direction: dir,
                offset: offsets[dir],
                className: "poi-label"
            });
        }

        destinationIds.forEach((destId, index) => {
            const node = graph.getNode(destId);
            const icon = L.divIcon({
                className: "custom-div-icon",
                html: `<div class="w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-extrabold border-2 border-white shadow-md flex items-center justify-center -translate-x-1/2 -translate-y-1/2">${index + 1}</div>`,
                iconSize: [0, 0]
            });
            const dir = directions[(index + 1) % directions.length];
            const marker = L.marker([node.lat, node.lng], { icon, interactive: false }).addTo(selectedMarkersLayer);
            marker.bindTooltip(`Tujuan #${index + 1}: ${node.name}`, {
                permanent: true,
                direction: dir,
                offset: offsets[dir],
                className: "poi-label"
            });
        });
    }

    // =========================================================================
    // 4. PENGGAMBARAN RUTE, PERBANDINGAN & ANIMASI KURIR
    // =========================================================================
    function pathToLatLngs(path) {
        return path.map((nodeId) => {
            const n = graph.getNode(nodeId);
            return [n.lat, n.lng];
        });
    }

    function drawRoutePolyline(path, color, weight = 6, opacity = 0.85) {
        const latlngs = pathToLatLngs(path);
        const line = L.polyline(latlngs, {
            color,
            weight,
            opacity,
            lineJoin: "round"
        });
        line.addTo(routeLinesLayer);
        return line;
    }

    function renderSingleRouteResult(result, title, badgeColorClass) {
        const panel = document.getElementById("route-results-panel");
        const orderBadges = result.visitOrder
            .map((id, idx) => {
                const name = graph.getNode(id).name;
                if (idx === 0) {
                    return `<span class="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-lg"><span class="px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">START</span> <span class="font-semibold text-slate-800">${name}</span></span>`;
                }
                const origStopNum = destinationIds.indexOf(id) + 1;
                return `<span class="inline-flex items-center gap-1 bg-rose-50 border border-rose-200 px-2 py-1 rounded-lg"><span class="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold">Tujuan #${origStopNum}</span> <span class="font-semibold text-slate-800">${name}</span></span>`;
            })
            .join(`<span class="text-slate-400 font-bold">→</span>`);

        const segmentsHtml = result.segments
            .map((seg, i) => `
                <div class="flex items-start justify-between gap-2 py-1.5 border-b border-slate-100 last:border-0">
                    <div>
                        <p class="font-semibold text-slate-800">${i + 1}. ${seg.roadName}</p>
                        <p class="text-[11px] text-slate-500">${seg.fromName} → ${seg.toName}</p>
                    </div>
                    <span class="font-bold text-slate-700 whitespace-nowrap">${seg.weight} km</span>
                </div>
            `)
            .join("");

        panel.innerHTML = `
            <div class="rounded-xl border border-slate-200 p-3 space-y-2.5 bg-slate-50">
                <div class="flex items-center justify-between">
                    <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${badgeColorClass}">${title}</span>
                    <span class="text-base font-extrabold text-slate-900">${result.totalDistance} km</span>
                </div>
                <div>
                    <p class="text-[11px] font-semibold text-slate-500 mb-1">Urutan Kunjungan:</p>
                    <div class="flex flex-wrap items-center gap-1.5 text-[11px]">${orderBadges}</div>
                </div>
            </div>

            <div>
                <h3 class="font-bold text-slate-800 mb-2">Rincian Ruas Jalan (${result.segments.length} Segmen)</h3>
                <div class="bg-white border border-slate-200 rounded-xl px-3 py-1">${segmentsHtml}</div>
            </div>
        `;
    }

    function renderComparisonResult(inOrderRes, greedyRes) {
        const panel = document.getElementById("route-results-panel");
        const diff = Number((inOrderRes.totalDistance - greedyRes.totalDistance).toFixed(2));
        const pct = inOrderRes.totalDistance > 0
            ? Number(((diff / inOrderRes.totalDistance) * 100).toFixed(1))
            : 0;

        const formatOrder = (order) =>
            order
                .map((id, idx) => {
                    const name = graph.getNode(id).name;
                    if (idx === 0) return `START: ${name}`;
                    const origStopNum = destinationIds.indexOf(id) + 1;
                    return `Tujuan #${origStopNum}: ${name}`;
                })
                .join(" → ");

        const greedySegmentsHtml = greedyRes.segments
            .map((seg, i) => `
                <div class="flex items-start justify-between gap-2 py-1.5 border-b border-slate-100 last:border-0">
                    <div>
                        <p class="font-semibold text-slate-800">${i + 1}. ${seg.roadName}</p>
                        <p class="text-[11px] text-slate-500">${seg.fromName} → ${seg.toName}</p>
                    </div>
                    <span class="font-bold text-slate-700 whitespace-nowrap">${seg.weight} km</span>
                </div>
            `)
            .join("");

        panel.innerHTML = `
            <div class="rounded-xl bg-emerald-50 border border-emerald-200 p-3 space-y-1">
                <p class="text-xs font-bold text-emerald-900">⚖️ Hasil Perbandingan Rute</p>
                <p class="text-sm font-extrabold text-emerald-700">
                    ${diff > 0
                        ? `Greedy menghemat ${diff} km (${pct}% lebih efisien!)`
                        : `Kedua metode menghasilkan jarak yang sama (${greedyRes.totalDistance} km).`}
                </p>
            </div>

            <div class="grid grid-cols-1 gap-2.5">
                <div class="rounded-xl border border-blue-200 bg-blue-50/60 p-3 space-y-1">
                    <div class="flex justify-between items-center">
                        <span class="font-bold text-blue-800">🔵 Sesuai Urutan</span>
                        <span class="font-extrabold text-blue-900">${inOrderRes.totalDistance} km</span>
                    </div>
                    <p class="text-[11px] text-slate-600">${formatOrder(inOrderRes.visitOrder)}</p>
                </div>

                <div class="rounded-xl border border-amber-200 bg-amber-50/60 p-3 space-y-1">
                    <div class="flex justify-between items-center">
                        <span class="font-bold text-amber-800">🟠 Otomatis (Greedy)</span>
                        <span class="font-extrabold text-amber-900">${greedyRes.totalDistance} km</span>
                    </div>
                    <p class="text-[11px] text-slate-600">${formatOrder(greedyRes.visitOrder)}</p>
                </div>
            </div>

            <div>
                <h3 class="font-bold text-slate-800 mb-2">Rincian Ruas Rute Optimal (Greedy)</h3>
                <div class="bg-white border border-slate-200 rounded-xl px-3 py-1">${greedySegmentsHtml}</div>
            </div>
        `;
    }

    // Event tombol mode rute
    document.getElementById("btn-in-order").addEventListener("click", () => {
        stopCourierAnimation();
        routeLinesLayer.clearLayers();
        const result = routeInOrder(graph, startNodeId, destinationIds);
        drawRoutePolyline(result.fullPath, "#2563eb", 6, 0.9);
        activeRoute = result;
        document.getElementById("btn-animate").disabled = false;
        renderSingleRouteResult(result, "🔵 Mode: Sesuai Urutan", "bg-blue-100 text-blue-800");
    });

    document.getElementById("btn-greedy").addEventListener("click", () => {
        stopCourierAnimation();
        routeLinesLayer.clearLayers();
        const result = routeGreedy(graph, startNodeId, destinationIds);
        drawRoutePolyline(result.fullPath, "#f59e0b", 6, 0.95);
        activeRoute = result;
        document.getElementById("btn-animate").disabled = false;
        renderSingleRouteResult(result, "🟠 Mode: Otomatis (Greedy)", "bg-amber-100 text-amber-800");
    });

    document.getElementById("btn-compare").addEventListener("click", () => {
        stopCourierAnimation();
        routeLinesLayer.clearLayers();
        const inOrderRes = routeInOrder(graph, startNodeId, destinationIds);
        const greedyRes = routeGreedy(graph, startNodeId, destinationIds);

        // Gambar rute biru lebih tebal & transparan di bawah, rute Greedy oranye di atas
        drawRoutePolyline(inOrderRes.fullPath, "#2563eb", 8, 0.5);
        drawRoutePolyline(greedyRes.fullPath, "#f59e0b", 4.5, 0.95);

        activeRoute = greedyRes;
        document.getElementById("btn-animate").disabled = false;
        renderComparisonResult(inOrderRes, greedyRes);
    });

    // Animasi Simulasi Kurir menyusuri rute aktif
    function stopCourierAnimation() {
        if (animationTimer) {
            clearInterval(animationTimer);
            animationTimer = null;
        }
        if (courierMarker) {
            map.removeLayer(courierMarker);
            courierMarker = null;
        }
        const btn = document.getElementById("btn-animate");
        btn.textContent = "🛵 Simulasi Kurir";
    }

    document.getElementById("btn-animate").addEventListener("click", () => {
        if (animationTimer) {
            stopCourierAnimation();
            return;
        }
        if (!activeRoute || activeRoute.fullPath.length < 2) {
            return;
        }

        const btn = document.getElementById("btn-animate");
        btn.textContent = "⏹ Hentikan Kurir";

        const coords = pathToLatLngs(activeRoute.fullPath);
        const courierIcon = L.divIcon({
            className: "custom-div-icon",
            html: `<div class="w-8 h-8 rounded-full bg-indigo-600 text-white text-base border-2 border-white shadow-lg flex items-center justify-center -translate-x-1/2 -translate-y-1/2">🛵</div>`,
            iconSize: [0, 0]
        });

        courierMarker = L.marker(coords[0], { icon: courierIcon, zIndexOffset: 1000 }).addTo(map);

        let segmentIdx = 0;
        let stepProgress = 0;
        const stepsPerSegment = 25;

        animationTimer = setInterval(() => {
            if (segmentIdx >= coords.length - 1) {
                clearInterval(animationTimer);
                animationTimer = null;
                btn.textContent = "🛵 Simulasi Kurir";
                return;
            }

            const [lat1, lng1] = coords[segmentIdx];
            const [lat2, lng2] = coords[segmentIdx + 1];
            stepProgress++;

            const t = stepProgress / stepsPerSegment;
            const currentLat = lat1 + (lat2 - lat1) * t;
            const currentLng = lng1 + (lng2 - lng1) * t;
            courierMarker.setLatLng([currentLat, currentLng]);

            if (stepProgress >= stepsPerSegment) {
                stepProgress = 0;
                segmentIdx++;
            }
        }, 40);
    });

    // Tombol Reset
    document.getElementById("btn-reset").addEventListener("click", () => {
        stopCourierAnimation();
        startNodeId = null;
        destinationIds = [];
        activeRoute = null;
        routeLinesLayer.clearLayers();
        selectedMarkersLayer.clearLayers();
        document.getElementById("btn-animate").disabled = true;
        document.getElementById("route-results-panel").innerHTML = `
            <div class="text-center text-slate-400 py-8">
                <p class="text-2xl mb-2">🗺️</p>
                <p>Pilih <strong>1 Titik Awal</strong> dan <strong>2–6 Titik Tujuan</strong> di peta, lalu pilih mode perhitungan rute.</p>
            </div>
        `;
        updateSelectionUI();
    });

    // =========================================================================
    // 5. TAB 2: GRAPH (ADJACENCY LIST, BFS & DFS)
    // =========================================================================
    function populateNodeSelects() {
        const nodes = graph.getAllNodes();
        const selects = [
            "graph-start-select",
            "tree-start-select",
            "dijkstra-start-select",
            "dijkstra-end-select"
        ];

        selects.forEach((selectId) => {
            const el = document.getElementById(selectId);
            el.innerHTML = "";
            if (selectId === "dijkstra-end-select") {
                const optAll = document.createElement("option");
                optAll.value = "";
                optAll.textContent = "Semua Simpul (Full SPT)";
                el.appendChild(optAll);
            }
            nodes.forEach((n) => {
                const opt = document.createElement("option");
                opt.value = n.id;
                opt.textContent = `${n.name} (${n.id})`;
                el.appendChild(opt);
            });
        });

        // Default pilihan tujuan Dijkstra agar langsung informatif
        if (nodes.length > 1) {
            document.getElementById("dijkstra-end-select").value = nodes[nodes.length - 1].id;
        }
    }

    function renderAdjacencyList() {
        const heading = document.getElementById("adjacency-list-heading");
        if (heading) {
            heading.textContent = `Adjacency List (${graph.getAllNodes().length} Simpul)`;
        }
        const container = document.getElementById("adjacency-list-container");
        const adjObj = graph.getAdjacencyListObject();
        let html = "";

        for (const [nodeId, neighbors] of Object.entries(adjObj)) {
            const node = graph.getNode(nodeId);
            const badges = neighbors
                .map(
                    (edge) =>
                        `<span class="inline-block px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700">→ <strong>${edge.to}</strong> (${edge.weight} km)</span>`
                )
                .join(" ");

            html += `
                <div class="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1">
                    <div class="font-bold text-slate-900">${node.name} <span class="text-slate-400 font-normal">[${nodeId}]</span></div>
                    <div class="flex flex-wrap gap-1">${badges}</div>
                </div>
            `;
        }
        container.innerHTML = html;
    }

    function renderTraversal() {
        const startId = document.getElementById("graph-start-select").value;
        const bfsRes = bfs(graph, startId);
        const dfsRes = dfs(graph, startId);

        // Render urutan BFS
        document.getElementById("bfs-order-box").innerHTML = `
            <p class="font-bold text-blue-900 mb-1">Urutan Kunjungan (${bfsRes.order.length} Simpul):</p>
            <p class="text-blue-800 leading-relaxed">${bfsRes.order.map((id, i) => `<span class="font-semibold">${i + 1}. ${id}</span>`).join(" → ")}</p>
        `;

        document.getElementById("bfs-steps-container").innerHTML = bfsRes.steps
            .map(
                (s) => `
                <div class="p-2 rounded-lg border border-slate-200 bg-slate-50">
                    <div class="font-bold text-slate-800">Langkah ${s.step}: Kunjungi <code>${s.current}</code></div>
                    <div class="text-[11px] text-slate-600">Temuan baru: ${s.newlyDiscovered.length ? s.newlyDiscovered.join(", ") : "-"}</div>
                    <div class="text-[11px] text-blue-700 mt-0.5">Queue: [${s.queueSnapshot.join(", ")}]</div>
                </div>
            `
            )
            .join("");

        // Render urutan DFS
        document.getElementById("dfs-order-box").innerHTML = `
            <p class="font-bold text-purple-900 mb-1">Urutan Kunjungan (${dfsRes.order.length} Simpul):</p>
            <p class="text-purple-800 leading-relaxed">${dfsRes.order.map((id, i) => `<span class="font-semibold">${i + 1}. ${id}</span>`).join(" → ")}</p>
        `;

        document.getElementById("dfs-steps-container").innerHTML = dfsRes.steps
            .map(
                (s) => `
                <div class="p-2 rounded-lg border border-slate-200 bg-slate-50">
                    <div class="font-bold text-slate-800">Langkah ${s.step}: Kunjungi <code>${s.current}</code></div>
                    <div class="text-[11px] text-slate-600">Push ke Stack: ${s.newlyDiscovered.length ? s.newlyDiscovered.join(", ") : "-"}</div>
                    <div class="text-[11px] text-purple-700 mt-0.5">Stack: [${s.stackSnapshot.join(", ")}]</div>
                </div>
            `
            )
            .join("");
    }

    document.getElementById("btn-run-traversal").addEventListener("click", renderTraversal);

    // =========================================================================
    // 6. TAB 3: TREE (SHORTEST PATH TREE)
    // =========================================================================
    function renderShortestPathTree() {
        const rootId = document.getElementById("tree-start-select").value;
        const sptResult = dijkstra(graph, rootId, null);

        // Bangun peta parent -> array of child edges
        const childrenMap = {};
        for (const edge of sptResult.treeEdges) {
            if (!childrenMap[edge.from]) {
                childrenMap[edge.from] = [];
            }
            childrenMap[edge.from].push(edge);
        }

        function buildTreeHtml(nodeId, edgeFromParent = null) {
            const node = graph.getNode(nodeId);
            const children = childrenMap[nodeId] || [];
            const isRoot = edgeFromParent === null;

            const badge = isRoot
                ? `<span class="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold text-[10px]">ROOT (0 km)</span>`
                : `<span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold text-[10px]">+${edgeFromParent.weight} km • Total ${edgeFromParent.cumulativeDist} km</span>`;

            const roadLabel = isRoot
                ? ""
                : `<span class="text-[11px] text-slate-500 ml-1">via ${edgeFromParent.roadName}</span>`;

            let childrenHtml = "";
            if (children.length > 0) {
                childrenHtml = `<div class="tree-branch mt-1.5 space-y-1.5">`;
                for (const childEdge of children) {
                    childrenHtml += buildTreeHtml(childEdge.to, childEdge);
                }
                childrenHtml += `</div>`;
            }

            return `
                <div class="relative ${isRoot ? "" : "tree-node-row"}">
                    <div class="inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50">
                        <span class="font-bold text-slate-900">${node.name}</span>
                        ${badge}
                        ${roadLabel}
                    </div>
                    ${childrenHtml}
                </div>
            `;
        }

        document.getElementById("spt-hierarchy-container").innerHTML = buildTreeHtml(rootId);

        // Tabel Tree Edges
        const rows = sptResult.treeEdges
            .map(
                (e, idx) => `
                <tr class="border-b border-slate-100">
                    <td class="py-1.5 px-2 text-slate-500">${idx + 1}</td>
                    <td class="py-1.5 px-2 font-semibold text-slate-800">${graph.getNode(e.from).name}</td>
                    <td class="py-1.5 px-2 font-semibold text-emerald-700">${graph.getNode(e.to).name}</td>
                    <td class="py-1.5 px-2 text-slate-600">${e.roadName}</td>
                    <td class="py-1.5 px-2 font-bold text-right">${e.weight} km</td>
                    <td class="py-1.5 px-2 font-bold text-blue-700 text-right">${e.cumulativeDist} km</td>
                </tr>
            `
            )
            .join("");

        document.getElementById("spt-edges-container").innerHTML = `
            <table class="min-w-full text-xs">
                <thead class="bg-slate-50 border-b border-slate-200">
                    <tr>
                        <th class="py-2 px-2 text-left">#</th>
                        <th class="py-2 px-2 text-left">Parent</th>
                        <th class="py-2 px-2 text-left">Child</th>
                        <th class="py-2 px-2 text-left">Ruas Jalan</th>
                        <th class="py-2 px-2 text-right">Bobot</th>
                        <th class="py-2 px-2 text-right">Kumulatif</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        `;
    }

    document.getElementById("btn-build-tree").addEventListener("click", renderShortestPathTree);

    // =========================================================================
    // 7. TAB 4: TABEL LANGKAH DIJKSTRA
    // =========================================================================
    function renderDijkstraTable() {
        const startId = document.getElementById("dijkstra-start-select").value;
        const endId = document.getElementById("dijkstra-end-select").value || null;
        const res = dijkstra(graph, startId, endId);

        const banner = document.getElementById("dijkstra-summary-banner");
        banner.classList.remove("hidden");
        if (endId) {
            const pathNames = res.path.map((id) => graph.getNode(id).name).join(" → ");
            banner.innerHTML = `<strong>Jalur Terpendek (${res.distance} km):</strong> ${pathNames}`;
        } else {
            banner.innerHTML = `<strong>Mode Full Shortest Path Tree:</strong> Selesai dalam ${res.steps.length} iterasi dari <strong>${graph.getNode(startId).name}</strong>.`;
        }

        const tbody = document.getElementById("dijkstra-steps-tbody");
        tbody.innerHTML = res.steps
            .map((step) => {
                const relaxedHtml = step.relaxedNeighbors.length
                    ? step.relaxedNeighbors
                          .map((r) => `<div class="text-emerald-700 font-medium">• <code>${r.to}</code> → <strong>${r.newDist} km</strong></div>`)
                          .join("")
                    : `<span class="text-slate-400 italic">Tidak ada relaksasi</span>`;

                // Tampilkan hanya simpul dengan jarak terhingga agar tabel ringkas dan mudah dibaca
                const finiteDists = Object.entries(step.distances)
                    .filter(([, d]) => d !== Infinity)
                    .map(([id, d]) => {
                        const parent = step.prev[id] ? `← ${step.prev[id]}` : "root";
                        return `<span class="inline-block px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 mr-1 mb-1"><code>${id}</code>: <strong>${Number(d.toFixed(2))}</strong> <span class="text-slate-400">(${parent})</span></span>`;
                    })
                    .join("");

                const heapHtml = step.heapSnapshot.length
                    ? step.heapSnapshot
                          .map((item) => `<span class="inline-block px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-900 mr-1 mb-1"><code>${item.nodeId}</code>: ${Number(item.priority.toFixed(2))}</span>`)
                          .join("")
                    : `<span class="text-slate-400 italic">Kosong</span>`;

                return `
                    <tr class="hover:bg-slate-50 align-top">
                        <td class="px-3 py-2.5 font-bold text-slate-700">#${step.step}</td>
                        <td class="px-3 py-2.5">
                            <div class="font-bold text-slate-900">${graph.getNode(step.current).name}</div>
                            <div class="text-[11px] text-slate-500"><code>${step.current}</code> (${step.currentDist} km)</div>
                        </td>
                        <td class="px-3 py-2.5">${relaxedHtml}</td>
                        <td class="px-3 py-2.5 max-w-md">${finiteDists}</td>
                        <td class="px-3 py-2.5 max-w-xs">${heapHtml}</td>
                    </tr>
                `;
            })
            .join("");
    }

    document.getElementById("btn-run-dijkstra-table").addEventListener("click", renderDijkstraTable);

    // =========================================================================
    // 8. BOOTSTRAP AWAL APLIKASI
    // =========================================================================
    initMap();
    populateNodeSelects();
    renderAdjacencyList();
    renderTraversal();
    renderShortestPathTree();
    renderDijkstraTable();
});
