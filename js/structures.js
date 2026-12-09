// Queue (FIFO) pakai object + pointer head/tail supaya dequeue tetap O(1)
class Queue {
    constructor() {
        this.items = {};
        this.headIndex = 0;
        this.tailIndex = 0;
    }

    enqueue(element) {
        this.items[this.tailIndex] = element;
        this.tailIndex++;
    }

    dequeue() {
        if (this.isEmpty()) {
            return null;
        }
        const item = this.items[this.headIndex];
        delete this.items[this.headIndex];
        this.headIndex++;
        return item;
    }

    peek() {
        if (this.isEmpty()) {
            return null;
        }
        return this.items[this.headIndex];
    }

    isEmpty() {
        return this.tailIndex - this.headIndex === 0;
    }

    size() {
        return this.tailIndex - this.headIndex;
    }

    toArray() {
        const result = [];
        for (let i = this.headIndex; i < this.tailIndex; i++) {
            result.push(this.items[i]);
        }
        return result;
    }

    clear() {
        this.items = {};
        this.headIndex = 0;
        this.tailIndex = 0;
    }
}

// MinHeap (Priority Queue) untuk memilih simpul dengan jarak terpendek di Dijkstra
class MinHeap {
    constructor() {
        this.heap = [];
    }

    size() {
        return this.heap.length;
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    peek() {
        return this.isEmpty() ? null : this.heap[0];
    }

    push(nodeId, priority) {
        this.heap.push({ nodeId, priority });
        this._bubbleUp(this.heap.length - 1);
    }

    // Ambil root terkecil, pindahkan elemen terakhir ke atas lalu turunkan ke posisi yang tepat
    pop() {
        if (this.isEmpty()) {
            return null;
        }
        if (this.heap.length === 1) {
            return this.heap.pop();
        }
        const minElement = this.heap[0];
        this.heap[0] = this.heap.pop();
        this._bubbleDown(0);
        return minElement;
    }

    // Geser elemen ke atas selama priority-nya lebih kecil dari parent
    _bubbleUp(index) {
        let currentIndex = index;
        while (currentIndex > 0) {
            const parentIndex = Math.floor((currentIndex - 1) / 2);
            if (this.heap[currentIndex].priority >= this.heap[parentIndex].priority) {
                break;
            }
            this._swap(currentIndex, parentIndex);
            currentIndex = parentIndex;
        }
    }

    // Geser elemen ke bawah ke child dengan priority paling kecil
    _bubbleDown(index) {
        let currentIndex = index;
        const length = this.heap.length;

        while (true) {
            const leftChildIndex = 2 * currentIndex + 1;
            const rightChildIndex = 2 * currentIndex + 2;
            let smallestIndex = currentIndex;

            if (
                leftChildIndex < length &&
                this.heap[leftChildIndex].priority < this.heap[smallestIndex].priority
            ) {
                smallestIndex = leftChildIndex;
            }

            if (
                rightChildIndex < length &&
                this.heap[rightChildIndex].priority < this.heap[smallestIndex].priority
            ) {
                smallestIndex = rightChildIndex;
            }

            if (smallestIndex === currentIndex) {
                break;
            }

            this._swap(currentIndex, smallestIndex);
            currentIndex = smallestIndex;
        }
    }

    _swap(i, j) {
        const temp = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = temp;
    }

    toArray() {
        return this.heap.map((item) => ({ ...item }));
    }
}

// Graph berbobot dua arah menggunakan Adjacency List (Map & Set)
class Graph {
    constructor() {
        this.nodes = new Map();
        this.adjacencyList = new Map();
    }

    addNode(node) {
        if (!this.nodes.has(node.id)) {
            this.nodes.set(node.id, { ...node });
            this.adjacencyList.set(node.id, new Set());
        }
    }

    // Tambah ruas jalan di kedua arah sambil cegah duplikasi edge
    addEdge(fromId, toId, weight, roadName = "") {
        if (!this.nodes.has(fromId) || !this.nodes.has(toId)) {
            throw new Error(`Simpul tidak ditemukan: ${fromId} atau ${toId}`);
        }

        const fromNeighbors = this.adjacencyList.get(fromId);
        const toNeighbors = this.adjacencyList.get(toId);

        const hasForward = Array.from(fromNeighbors).some((edge) => edge.to === toId);
        if (!hasForward) {
            fromNeighbors.add({ to: toId, weight, roadName });
        }

        const hasBackward = Array.from(toNeighbors).some((edge) => edge.to === fromId);
        if (!hasBackward) {
            toNeighbors.add({ to: fromId, weight, roadName });
        }
    }

    hasNode(nodeId) {
        return this.nodes.has(nodeId);
    }

    getNode(nodeId) {
        return this.nodes.get(nodeId);
    }

    getNeighbors(nodeId) {
        const neighborsSet = this.adjacencyList.get(nodeId);
        return neighborsSet ? Array.from(neighborsSet) : [];
    }

    getAllNodes() {
        return Array.from(this.nodes.values());
    }

    getNodeIds() {
        return Array.from(this.nodes.keys());
    }

    getAdjacencyListObject() {
        const obj = {};
        for (const [nodeId, neighborsSet] of this.adjacencyList.entries()) {
            obj[nodeId] = Array.from(neighborsSet);
        }
        return obj;
    }

    static fromData(graphData) {
        const graph = new Graph();
        for (const node of graphData.nodes) {
            graph.addNode(node);
        }
        for (const edge of graphData.edges) {
            graph.addEdge(edge.from, edge.to, edge.weight, edge.roadName || "");
        }
        return graph;
    }
}
