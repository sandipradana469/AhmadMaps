/**
 * Implementasi Algoritma Traversal & Navigasi Graf
 * -----------------------------------------------
 * File ini mengimplementasikan:
 * 1. bfs(graph, startId)                       -> Penelusuran Breadth-First Search menggunakan Queue.
 * 2. dfs(graph, startId)                       -> Penelusuran Depth-First Search menggunakan Stack.
 * 3. dijkstra(graph, startId, endId)           -> Pencarian jalur terpendek menggunakan MinHeap.
 * 4. routeInOrder(graph, startId, destIds)     -> Mode 1: Rute multi-tujuan sesuai urutan input pengguna.
 * 5. routeGreedy(graph, startId, destIds)      -> Mode 2: Rute multi-tujuan otomatis (Greedy Nearest Neighbor).
 */

/**
 * Mencari informasi edge (bobot & nama jalan) antara dua simpul yang bertetangga langsung.
 * @param {Graph} graph
 * @param {string} fromId
 * @param {string} toId
 * @returns {{weight: number, roadName: string}}
 */
function _findEdgeInfo(graph, fromId, toId) {
    const neighbors = graph.getNeighbors(fromId);
    const edge = neighbors.find((n) => n.to === toId);
    return edge ? { weight: edge.weight, roadName: edge.roadName || "-" } : { weight: 0, roadName: "-" };
}

/**
 * 1. BREADTH-FIRST SEARCH (BFS)
 * Menelusuri graf lapis demi lapis (level-order) menggunakan Queue (FIFO).
 * @param {Graph} graph - Instance graf.
 * @param {string} startId - ID simpul awal.
 * @returns {{order: string[], treeEdges: Array, steps: Array}}
 */
function bfs(graph, startId) {
    if (!graph.hasNode(startId)) {
        throw new Error(`Simpul awal tidak ditemukan: ${startId}`);
    }

    const queue = new Queue();
    const visited = new Set();
    const order = [];
    const treeEdges = [];
    const steps = [];

    visited.add(startId);
    queue.enqueue(startId);

    while (!queue.isEmpty()) {
        const currentId = queue.dequeue();
        order.push(currentId);

        const newlyDiscovered = [];
        const neighbors = graph.getNeighbors(currentId);

        for (const neighbor of neighbors) {
            if (!visited.has(neighbor.to)) {
                visited.add(neighbor.to);
                queue.enqueue(neighbor.to);
                newlyDiscovered.push(neighbor.to);
                treeEdges.push({
                    from: currentId,
                    to: neighbor.to,
                    weight: neighbor.weight,
                    roadName: neighbor.roadName
                });
            }
        }

        steps.push({
            step: steps.length + 1,
            current: currentId,
            newlyDiscovered,
            queueSnapshot: queue.toArray(),
            visitedCount: visited.size
        });
    }

    return { order, treeEdges, steps };
}

/**
 * 2. DEPTH-FIRST SEARCH (DFS)
 * Menelusuri graf sedalam mungkin sebelum melakukan backtrack menggunakan Stack (LIFO).
 * @param {Graph} graph - Instance graf.
 * @param {string} startId - ID simpul awal.
 * @returns {{order: string[], treeEdges: Array, steps: Array}}
 */
function dfs(graph, startId) {
    if (!graph.hasNode(startId)) {
        throw new Error(`Simpul awal tidak ditemukan: ${startId}`);
    }

    const stack = [{ nodeId: startId, parentId: null }];
    const visited = new Set();
    const order = [];
    const treeEdges = [];
    const steps = [];

    while (stack.length > 0) {
        const { nodeId: currentId, parentId } = stack.pop();

        if (visited.has(currentId)) {
            continue;
        }

        visited.add(currentId);
        order.push(currentId);

        if (parentId !== null) {
            const edgeInfo = _findEdgeInfo(graph, parentId, currentId);
            treeEdges.push({
                from: parentId,
                to: currentId,
                weight: edgeInfo.weight,
                roadName: edgeInfo.roadName
            });
        }

        const neighbors = graph.getNeighbors(currentId);
        const pushedNeighbors = [];

        // Iterasi terbalik agar tetangga pertama di Adjacency List berada di puncak stack
        for (let i = neighbors.length - 1; i >= 0; i--) {
            const neighbor = neighbors[i];
            if (!visited.has(neighbor.to)) {
                stack.push({ nodeId: neighbor.to, parentId: currentId });
                pushedNeighbors.push(neighbor.to);
            }
        }

        steps.push({
            step: steps.length + 1,
            current: currentId,
            newlyDiscovered: pushedNeighbors.reverse(),
            stackSnapshot: stack.map((item) => item.nodeId),
            visitedCount: visited.size
        });
    }

    return { order, treeEdges, steps };
}

/**
 * 3. ALGORITMA DIJKSTRA (Menggunakan MinHeap)
 * Menghitung jalur terpendek dari startId ke endId (atau ke seluruh simpul jika endId = null).
 * Tidak menggunakan Array.sort() di dalam loop; pemilihan simpul minimum murni via MinHeap.
 *
 * @param {Graph} graph - Instance graf.
 * @param {string} startId - ID simpul awal.
 * @param {string|null} [endId=null] - ID simpul tujuan (opsional; null untuk Shortest Path Tree penuh).
 * @returns {{
 *   distance: number,
 *   path: string[],
 *   treeEdges: Array,
 *   steps: Array,
 *   distances: Object,
 *   prev: Object
 * }}
 */
function dijkstra(graph, startId, endId = null) {
    if (!graph.hasNode(startId)) {
        throw new Error(`Simpul awal tidak ditemukan: ${startId}`);
    }
    if (endId !== null && !graph.hasNode(endId)) {
        throw new Error(`Simpul tujuan tidak ditemukan: ${endId}`);
    }

    const distances = {};
    const prev = {};
    const visited = new Set();
    const steps = [];

    for (const nodeId of graph.getNodeIds()) {
        distances[nodeId] = Infinity;
        prev[nodeId] = null;
    }
    distances[startId] = 0;

    const minHeap = new MinHeap();
    minHeap.push(startId, 0);

    while (!minHeap.isEmpty()) {
        const { nodeId: currentId, priority: currentDist } = minHeap.pop();

        // Abaikan entri usang di heap jika simpul sudah difinalisasi
        if (visited.has(currentId)) {
            continue;
        }
        visited.add(currentId);

        const relaxedNeighbors = [];

        // Jika endId ditentukan dan sudah tercapai, catat langkah terakhir lalu hentikan pencarian
        if (endId !== null && currentId === endId) {
            steps.push({
                step: steps.length + 1,
                current: currentId,
                currentDist: Number(currentDist.toFixed(2)),
                relaxedNeighbors,
                distances: { ...distances },
                prev: { ...prev },
                heapSnapshot: minHeap.toArray()
            });
            break;
        }

        const neighbors = graph.getNeighbors(currentId);
        for (const neighbor of neighbors) {
            if (visited.has(neighbor.to)) {
                continue;
            }

            const candidateDist = Number((distances[currentId] + neighbor.weight).toFixed(4));
            if (candidateDist < distances[neighbor.to]) {
                distances[neighbor.to] = candidateDist;
                prev[neighbor.to] = currentId;
                minHeap.push(neighbor.to, candidateDist);

                relaxedNeighbors.push({
                    to: neighbor.to,
                    newDist: Number(candidateDist.toFixed(2)),
                    roadName: neighbor.roadName
                });
            }
        }

        steps.push({
            step: steps.length + 1,
            current: currentId,
            currentDist: Number(currentDist.toFixed(2)),
            relaxedNeighbors,
            distances: { ...distances },
            prev: { ...prev },
            heapSnapshot: minHeap.toArray()
        });
    }

    // Rekonstruksi jalur terpendek jika endId diberikan
    const path = [];
    let finalDistance = 0;

    if (endId !== null) {
        finalDistance = distances[endId];
        if (finalDistance !== Infinity) {
            let cursor = endId;
            while (cursor !== null) {
                path.unshift(cursor);
                cursor = prev[cursor];
            }
        }
    }

    // Bangun daftar edge Shortest Path Tree (SPT) dari tabel prev[]
    const treeEdges = [];
    for (const [nodeId, parentId] of Object.entries(prev)) {
        if (parentId !== null) {
            const edgeInfo = _findEdgeInfo(graph, parentId, nodeId);
            treeEdges.push({
                from: parentId,
                to: nodeId,
                weight: edgeInfo.weight,
                roadName: edgeInfo.roadName,
                cumulativeDist: Number(distances[nodeId].toFixed(2))
            });
        }
    }

    return {
        distance: endId !== null ? (finalDistance === Infinity ? Infinity : Number(finalDistance.toFixed(2))) : 0,
        path,
        treeEdges,
        steps,
        distances,
        prev
    };
}

/**
 * Helper internal untuk mengubah daftar simpul path menjadi rincian segmen ruas jalan.
 * @param {Graph} graph
 * @param {string[]} path
 * @returns {Array<{from: string, to: string, fromName: string, toName: string, roadName: string, weight: number}>}
 */
function _buildPathSegments(graph, path) {
    const segments = [];
    for (let i = 0; i < path.length - 1; i++) {
        const fromId = path[i];
        const toId = path[i + 1];
        const edgeInfo = _findEdgeInfo(graph, fromId, toId);
        segments.push({
            from: fromId,
            to: toId,
            fromName: graph.getNode(fromId).name,
            toName: graph.getNode(toId).name,
            roadName: edgeInfo.roadName,
            weight: Number(edgeInfo.weight.toFixed(2))
        });
    }
    return segments;
}

/**
 * 4. MODE 1: RUTE SESUAI URUTAN (In-Order Multi-Stop)
 * Menghitung rute terpendek antar-titik sesuai urutan klik/input pengguna menggunakan Dijkstra.
 *
 * @param {Graph} graph - Instance graf.
 * @param {string} startId - ID titik awal (jemput).
 * @param {string[]} destinationIds - Array ID titik tujuan sesuai urutan pengguna.
 * @returns {{
 *   mode: string,
 *   visitOrder: string[],
 *   destinationOrder: string[],
 *   fullPath: string[],
 *   segments: Array,
 *   legs: Array,
 *   totalDistance: number
 * }}
 */
function routeInOrder(graph, startId, destinationIds) {
    const visitOrder = [startId];
    const destinationOrder = [];
    const fullPath = [startId];
    const segments = [];
    const legs = [];
    let totalDistance = 0;

    let currentId = startId;

    for (const destId of destinationIds) {
        const result = dijkstra(graph, currentId, destId);
        if (result.distance === Infinity || result.path.length === 0) {
            throw new Error(`Tidak ada rute yang menghubungkan ${currentId} ke ${destId}`);
        }

        // Gabungkan path tanpa menduplikasi simpul penghubung
        for (let i = 1; i < result.path.length; i++) {
            fullPath.push(result.path[i]);
        }

        const legSegments = _buildPathSegments(graph, result.path);
        segments.push(...legSegments);

        legs.push({
            from: currentId,
            to: destId,
            fromName: graph.getNode(currentId).name,
            toName: graph.getNode(destId).name,
            distance: result.distance,
            path: result.path
        });

        totalDistance += result.distance;
        visitOrder.push(destId);
        destinationOrder.push(destId);
        currentId = destId;
    }

    return {
        mode: "in_order",
        visitOrder,
        destinationOrder,
        fullPath,
        segments,
        legs,
        totalDistance: Number(totalDistance.toFixed(2))
    };
}

/**
 * 5. MODE 2: RUTE OTOMATIS / GREEDY ALGORITHM (Nearest Neighbor)
 * Mengabaikan urutan input pengguna; dari posisi saat ini selalu memilih
 * titik tujuan yang memiliki jarak Dijkstra terpendek hingga semua tujuan dikunjungi.
 *
 * @param {Graph} graph - Instance graf.
 * @param {string} startId - ID titik awal (jemput).
 * @param {string[]} destinationIds - Array ID titik tujuan yang harus dikunjungi.
 * @returns {{
 *   mode: string,
 *   visitOrder: string[],
 *   destinationOrder: string[],
 *   fullPath: string[],
 *   segments: Array,
 *   legs: Array,
 *   totalDistance: number
 * }}
 */
function routeGreedy(graph, startId, destinationIds) {
    const unvisited = new Set(destinationIds);
    const visitOrder = [startId];
    const destinationOrder = [];
    const fullPath = [startId];
    const segments = [];
    const legs = [];
    let totalDistance = 0;

    let currentId = startId;

    while (unvisited.size > 0) {
        let bestDestId = null;
        let bestResult = null;

        // Evaluasi jarak Dijkstra dari posisi saat ini ke setiap tujuan yang belum dikunjungi
        for (const candidateId of unvisited) {
            const result = dijkstra(graph, currentId, candidateId);
            if (result.distance < (bestResult ? bestResult.distance : Infinity)) {
                bestResult = result;
                bestDestId = candidateId;
            }
        }

        if (!bestResult || bestResult.distance === Infinity) {
            throw new Error(`Tidak ditemukan rute dari ${currentId} ke tujuan tersisa.`);
        }

        for (let i = 1; i < bestResult.path.length; i++) {
            fullPath.push(bestResult.path[i]);
        }

        const legSegments = _buildPathSegments(graph, bestResult.path);
        segments.push(...legSegments);

        legs.push({
            from: currentId,
            to: bestDestId,
            fromName: graph.getNode(currentId).name,
            toName: graph.getNode(bestDestId).name,
            distance: bestResult.distance,
            path: bestResult.path
        });

        totalDistance += bestResult.distance;
        visitOrder.push(bestDestId);
        destinationOrder.push(bestDestId);
        unvisited.delete(bestDestId);
        currentId = bestDestId;
    }

    return {
        mode: "greedy",
        visitOrder,
        destinationOrder,
        fullPath,
        segments,
        legs,
        totalDistance: Number(totalDistance.toFixed(2))
    };
}
