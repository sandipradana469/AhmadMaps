/**
 * Implementasi Struktur Data Manual (Dari Nol)
 * --------------------------------------------
 * File ini mengimplementasikan tiga struktur data utama tanpa library eksternal:
 * 1. Queue (FIFO)      -> Digunakan pada algoritma BFS dan antrean traversal.
 * 2. MinHeap           -> Priority Queue untuk memilih simpul jarak terpendek pada Dijkstra.
 * 3. Graph             -> Representasi graf jaringan jalan menggunakan Adjacency List (Map & Set).
 */

/**
 * 1. CLASS QUEUE (First-In, First-Out / FIFO)
 * Menggunakan objek internal dengan pointer head & tail agar operasi
 * enqueue dan dequeue berjalan dalam kompleksitas waktu O(1).
 */
class Queue {
    /**
     * Menginisialisasi antrean kosong dengan pointer head dan tail di indeks 0.
     */
    constructor() {
        this.items = {};
        this.headIndex = 0;
        this.tailIndex = 0;
    }

    /**
     * Menambahkan elemen baru ke bagian belakang (tail) antrean.
     * Kompleksitas: O(1)
     * @param {*} element - Data yang akan dimasukkan ke antrean.
     */
    enqueue(element) {
        this.items[this.tailIndex] = element;
        this.tailIndex++;
    }

    /**
     * Mengambil dan menghapus elemen paling depan (head) dari antrean.
     * Kompleksitas: O(1)
     * @returns {*} Elemen terdepan, atau null jika antrean kosong.
     */
    dequeue() {
        if (this.isEmpty()) {
            return null;
        }
        const item = this.items[this.headIndex];
        delete this.items[this.headIndex];
        this.headIndex++;
        return item;
    }

    /**
     * Melihat elemen paling depan tanpa menghapusnya dari antrean.
     * @returns {*} Elemen terdepan, atau null jika antrean kosong.
     */
    peek() {
        if (this.isEmpty()) {
            return null;
        }
        return this.items[this.headIndex];
    }

    /**
     * Mengecek apakah antrean sedang kosong.
     * @returns {boolean} True jika kosong, false jika berisi.
     */
    isEmpty() {
        return this.tailIndex - this.headIndex === 0;
    }

    /**
     * Mengembalikan jumlah elemen yang saat ini berada di dalam antrean.
     * @returns {number} Jumlah elemen.
     */
    size() {
        return this.tailIndex - this.headIndex;
    }

    /**
     * Mengembalikan salinan isi antrean dalam bentuk Array (dari depan ke belakang)
     * untuk keperluan visualisasi langkah algoritma.
     * @returns {Array} Daftar elemen dalam antrean.
     */
    toArray() {
        const result = [];
        for (let i = this.headIndex; i < this.tailIndex; i++) {
            result.push(this.items[i]);
        }
        return result;
    }

    /**
     * Mengosongkan seluruh isi antrean.
     */
    clear() {
        this.items = {};
        this.headIndex = 0;
        this.tailIndex = 0;
    }
}

/**
 * 2. CLASS MIN-HEAP (Priority Queue)
 * Struktur data pohon biner lengkap berbasis Array di mana nilai priority (jarak)
 * setiap parent selalu lebih kecil atau sama dengan child-nya.
 * Digunakan oleh Dijkstra untuk mengambil simpul dengan jarak terpendek dalam O(log V).
 */
class MinHeap {
    /**
     * Menginisialisasi heap kosong.
     * Setiap elemen disimpan sebagai objek: { nodeId: string, priority: number }.
     */
    constructor() {
        this.heap = [];
    }

    /**
     * Mengembalikan jumlah elemen di dalam MinHeap.
     * @returns {number} Jumlah elemen.
     */
    size() {
        return this.heap.length;
    }

    /**
     * Mengecek apakah MinHeap kosong.
     * @returns {boolean} True jika kosong.
     */
    isEmpty() {
        return this.heap.length === 0;
    }

    /**
     * Melihat elemen dengan nilai priority terkecil (root) tanpa menghapusnya.
     * @returns {{nodeId: string, priority: number}|null}
     */
    peek() {
        return this.isEmpty() ? null : this.heap[0];
    }

    /**
     * Memasukkan elemen baru ke dalam heap lalu menjaga sifat Min-Heap
     * dengan menggesernya ke atas (_bubbleUp).
     * Kompleksitas: O(log N)
     * @param {string} nodeId - ID simpul tujuan.
     * @param {number} priority - Bobot jarak kumulatif (km).
     */
    push(nodeId, priority) {
        this.heap.push({ nodeId, priority });
        this._bubbleUp(this.heap.length - 1);
    }

    /**
     * Mengeluarkan dan mengembalikan elemen dengan nilai priority terkecil (root).
     * Elemen terakhir dipindahkan ke root lalu diturunkan (_bubbleDown).
     * Kompleksitas: O(log N)
     * @returns {{nodeId: string, priority: number}|null}
     */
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

    /**
     * Menggeser elemen pada indeks tertentu ke atas selama priority-nya
     * lebih kecil daripada parent-nya.
     * @param {number} index - Indeks elemen yang akan dinaikkan.
     */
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

    /**
     * Menggeser elemen pada indeks tertentu ke bawah selama priority-nya
     * lebih besar daripada salah satu child-nya.
     * @param {number} index - Indeks elemen yang akan diturunkan.
     */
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

    /**
     * Menukar posisi dua elemen di dalam array heap.
     * @param {number} i - Indeks pertama.
     * @param {number} j - Indeks kedua.
     */
    _swap(i, j) {
        const temp = this.heap[i];
        this.heap[i] = this.heap[j];
        this.heap[j] = temp;
    }

    /**
     * Mengembalikan salinan isi heap saat ini untuk keperluan visualisasi tabel Dijkstra.
     * @returns {Array<{nodeId: string, priority: number}>}
     */
    toArray() {
        return this.heap.map((item) => ({ ...item }));
    }
}

/**
 * 3. CLASS GRAPH (Representasi Adjacency List dengan Map & Set)
 * Menyimpan simpul lokasi (nodes) dan daftar ketetanggaan berbobot (edges) dua arah.
 */
class Graph {
    /**
     * Menginisialisasi struktur Map untuk data simpul dan Map->Set untuk Adjacency List.
     */
    constructor() {
        // Map: nodeId -> { id, name, category, lat, lng }
        this.nodes = new Map();
        // Map: nodeId -> Set<{ to: string, weight: number, roadName: string }>
        this.adjacencyList = new Map();
    }

    /**
     * Menambahkan simpul baru ke dalam graf dan menyiapkan Set ketetanggaannya.
     * @param {Object} node - Objek simpul { id, name, category, lat, lng }.
     */
    addNode(node) {
        if (!this.nodes.has(node.id)) {
            this.nodes.set(node.id, { ...node });
            this.adjacencyList.set(node.id, new Set());
        }
    }

    /**
     * Menambahkan ruas jalan dua arah (undirected weighted edge) antara dua simpul.
     * @param {string} fromId - ID simpul asal.
     * @param {string} toId - ID simpul tujuan.
     * @param {number} weight - Bobot jarak dalam kilometer (km).
     * @param {string} [roadName=""] - Nama ruas jalan.
     */
    addEdge(fromId, toId, weight, roadName = "") {
        if (!this.nodes.has(fromId) || !this.nodes.has(toId)) {
            throw new Error(`Simpul tidak ditemukan: ${fromId} atau ${toId}`);
        }

        const fromNeighbors = this.adjacencyList.get(fromId);
        const toNeighbors = this.adjacencyList.get(toId);

        // Cegah duplikasi edge menuju simpul yang sama
        const hasForward = Array.from(fromNeighbors).some((edge) => edge.to === toId);
        if (!hasForward) {
            fromNeighbors.add({ to: toId, weight, roadName });
        }

        const hasBackward = Array.from(toNeighbors).some((edge) => edge.to === fromId);
        if (!hasBackward) {
            toNeighbors.add({ to: fromId, weight, roadName });
        }
    }

    /**
     * Mengecek apakah suatu simpul terdaftar di dalam graf.
     * @param {string} nodeId - ID simpul.
     * @returns {boolean}
     */
    hasNode(nodeId) {
        return this.nodes.has(nodeId);
    }

    /**
     * Mengambil objek metadata simpul berdasarkan ID-nya.
     * @param {string} nodeId - ID simpul.
     * @returns {Object|undefined}
     */
    getNode(nodeId) {
        return this.nodes.get(nodeId);
    }

    /**
     * Mengambil daftar tetangga (ruas jalan keluar) dari suatu simpul.
     * @param {string} nodeId - ID simpul.
     * @returns {Array<{to: string, weight: number, roadName: string}>}
     */
    getNeighbors(nodeId) {
        const neighborsSet = this.adjacencyList.get(nodeId);
        return neighborsSet ? Array.from(neighborsSet) : [];
    }

    /**
     * Mengambil seluruh objek simpul yang ada di dalam graf.
     * @returns {Array<Object>}
     */
    getAllNodes() {
        return Array.from(this.nodes.values());
    }

    /**
     * Mengambil seluruh ID simpul yang ada di dalam graf.
     * @returns {Array<string>}
     */
    getNodeIds() {
        return Array.from(this.nodes.keys());
    }

    /**
     * Mengonversi Adjacency List menjadi objek biasa untuk ditampilkan pada UI Tab Graph.
     * @returns {Object<string, Array<{to: string, weight: number, roadName: string}>>}
     */
    getAdjacencyListObject() {
        const obj = {};
        for (const [nodeId, neighborsSet] of this.adjacencyList.entries()) {
            obj[nodeId] = Array.from(neighborsSet);
        }
        return obj;
    }

    /**
     * Factory method untuk membangun instance Graph langsung dari dataset GRAPH_DATA.
     * @param {{nodes: Array, edges: Array}} graphData - Dataset graf.
     * @returns {Graph} Instance graf yang sudah terisi lengkap.
     */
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
