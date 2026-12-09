function _findEdgeInfo(graph, fromId, toId) {
    const neighbors = graph.getNeighbors(fromId);
    const edge = neighbors.find((n) => n.to === toId);
    return edge ? { weight: edge.weight, roadName: edge.roadName || "-" } : { weight: 0, roadName: "-" };
}

// Traversal BFS lapis demi lapis menggunakan Queue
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

// Traversal DFS sedalam mungkin menggunakan Stack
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

        // Push terbalik supaya tetangga pertama di Adjacency List keluar duluan dari stack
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

// Dijkstra pakai MinHeap; kalau endId = null, hitung Shortest Path Tree ke semua simpul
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

        // Lewati entri lama di heap jika simpul sudah difinalisasi
        if (visited.has(currentId)) {
            continue;
        }
        visited.add(currentId);

        const relaxedNeighbors = [];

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

        // Relaksasi semua tetangga yang belum difinalisasi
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

    // Susun ulang jalur terpendek dari endId mundur ke startId lewat prev[]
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

    // Bangun daftar edge Shortest Path Tree dari tabel prev[]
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

// Mode 1: Hitung rute Dijkstra secara berantai sesuai urutan klik pengguna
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

        // Lewati indeks 0 agar simpul penghubung antar-segmen tidak dobel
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

// Mode 2: Greedy Nearest Neighbor — selalu pilih tujuan terdekat dari posisi saat ini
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

        // Cari tujuan yang belum dikunjungi dengan jarak Dijkstra terpendek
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
