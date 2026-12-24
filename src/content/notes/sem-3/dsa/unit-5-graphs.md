---
title: "Unit 5: Graphs & Hashing"
subject: "DSA"
semester: 3
year: 2
unitNumber: 5
description: "Complete RTU 3rd Sem (3CS4-05) DSA Unit 5 notes: Graph Concepts & Representations (Adjacency Matrix, List & Incidence Matrix), BFS & DFS Traversals, Minimum Spanning Trees (Prim's & Kruskal's), Dijkstra's Shortest Path, Hash Functions (Division, Multiplication, Mid-Square, Folding), and Collision Resolution (Linear Probing, Quadratic Probing & Double Hashing)."
topics:
  - "Graph Concepts & Representations"
  - "BFS & DFS Traversals"
  - "Minimum Spanning Tree (Prim's & Kruskal's)"
  - "Dijkstra's Shortest Path Algorithm"
  - "Hashing & Collision Resolution"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Graphs: Basic Concepts & Representations

A **Graph** $G = (V, E)$ consists of a set of **vertices** $V$ and **edges** $E$ (directed or undirected, weighted or unweighted).

### Graph Representations

| Representation | Structure | Space | Edge Check | Best For |
| :--- | :--- | :---: | :---: | :--- |
| **Adjacency Matrix** | $V \times V$ matrix $A[i][j] = 1$ (or weight) if $(i,j)\in E$ | $O(V^2)$ | $O(1)$ | **Dense graphs** |
| **Adjacency List** | Array of $V$ linked lists storing neighbors of each vertex | $O(V + E)$ | $O(\deg(u))$ | **Sparse graphs** |
| **Incidence Matrix** | $V \times E$ matrix showing vertex–edge incidence | $O(V \cdot E)$ | — | Algebraic graph analysis |

---

## 2. Graph Traversals: BFS & DFS

| Feature | Breadth-First Search (BFS) | Depth-First Search (DFS) |
| :--- | :--- | :--- |
| **Data Structure** | **Queue** (FIFO) | **Stack** / Recursion (LIFO) |
| **Traversal Order** | Level-by-level (nearest neighbors first) | Deepest path first, then backtracks |
| **Time Complexity** | $O(V + E)$ (Adj. List) / $O(V^2)$ (Matrix) | $O(V + E)$ (Adj. List) / $O(V^2)$ (Matrix) |
| **Key Applications** | **Shortest path in unweighted graphs**, bipartite check | **Cycle detection**, topological sort, connected components |

---

## 3. Minimum Spanning Tree (Prim's & Kruskal's)

A **Spanning Tree** of a connected undirected graph $G = (V, E)$ is a subgraph that includes **all $V$ vertices** with **$V - 1$ edges** and **no cycles**. A **Minimum Spanning Tree (MST)** has the minimum possible total edge weight.

| Feature | Prim's Algorithm | Kruskal's Algorithm |
| :--- | :--- | :--- |
| **Strategy** | **Vertex-centric**: grows tree from a starting vertex by picking min-weight edge to an unvisited vertex | **Edge-centric**: sorts all edges by weight, adds smallest edge that **doesn't form a cycle** |
| **Data Structure** | Min-Heap / Priority Queue | **Disjoint Set (Union-Find)** |
| **Time Complexity** | $O((V + E)\log V)$ or $O(V^2)$ | $O(E \log E)$ |
| **Best For** | **Dense graphs** | **Sparse graphs** |

---

## 4. Dijkstra's Shortest Path Algorithm

Finds the **single-source shortest path** from a source $s$ to all other vertices in a weighted graph with **non-negative edge weights** ($w(u, v) \ge 0$):
1. Initialize `dist[s] = 0`, `dist[v] = ∞` for all $v \ne s$.
2. Pick the unvisited vertex $u$ with the **smallest `dist[u]`** and mark it visited.
3. For each neighbor $v$ of $u$, **relax** the edge:
   $$\text{if } \text{dist}[u] + w(u, v) < \text{dist}[v], \quad \text{dist}[v] = \text{dist}[u] + w(u, v)$$
4. Repeat until all vertices are processed.
- **Time Complexity**: $O((V + E)\log V)$ using a min-heap ($O(V^2)$ with array). *(Fails on negative edge weights; use Bellman-Ford for negative weights.)*

---

## 5. Hashing: Hash Functions & Address Calculation

**Hashing** maps keys $k$ to array indices ($0$ to $m-1$) via a **Hash Function $h(k)$** for **$O(1)$ average-time** search, insert, and delete.
- **Load Factor ($\alpha$)**: $\alpha = \frac{n}{m}$ (number of keys $n$ / table size $m$).
- **Collision**: Occurs when two distinct keys map to the same slot ($h(k_1) = h(k_2)$).

### Common Hash / Address Calculation Functions
1. **Division Method**: $h(k) = k \bmod m$ *(choose $m$ as a **prime** not close to a power of $2$)*.
2. **Multiplication Method**: $h(k) = \lfloor m \cdot ((k \cdot A) \bmod 1) \rfloor$, where $0 < A < 1$ (Knuth suggests $A \approx 0.6180339$).
3. **Mid-Square Method**: Square the key ($k^2$) and extract the **middle $r$ digits** as the address.
4. **Folding Method**: Partition $k$ into equal-sized parts and sum them (ignoring final carry):
   - *Shift Folding*: Add parts directly (`123 + 456 + 78`).
   - *Boundary Folding*: Reverse alternate parts before adding (`123 + 654 + 78`).

---

## 6. Collision Resolution Techniques

- **Separate Chaining (Open Hashing)**: Each table slot holds a linked list of colliding keys. Simple and handles $\alpha > 1$, but uses extra pointer memory.
- **Open Addressing (Closed Hashing)**: All keys are stored directly inside the hash table by **probing** alternative slots $h(k, i)$ for $i = 0, 1, \dots, m-1$ ($\alpha \le 1$):

| Probing Technique | Probe Formula ($i = 0, 1, \dots, m-1$) | Clustering Issue |
| :--- | :--- | :--- |
| **Linear Probing** | $h(k, i) = (h'(k) + i) \bmod m$ | Suffers from **Primary Clustering** (long contiguous occupied runs) |
| **Quadratic Probing** | $h(k, i) = (h'(k) + c_1 i + c_2 i^2) \bmod m$ *(often $+ i^2$)* | Eliminates primary clustering; causes **Secondary Clustering** (same initial probe follows same sequence) |
| **Double Hashing** | $h(k, i) = (h_1(k) + i \cdot h_2(k)) \bmod m$<br>*(e.g., $h_2(k) = R - (k \bmod R)$, $h_2(k) \ne 0$)* | **Eliminates both** primary & secondary clustering (best uniform distribution) |

---

## Important RTU Exam Questions

1. Compare **Adjacency Matrix** and **Adjacency List** representations of a graph.
2. Trace **BFS** and **DFS** on a given graph starting from a specified vertex.
3. Find the **Minimum Spanning Tree (MST)** of a weighted graph using **Prim's** and **Kruskal's** algorithms.
4. Trace **Dijkstra's Shortest Path Algorithm** on a weighted directed graph.
5. Explain **Division, Mid-Square, and Folding** hash functions with examples.
6. Insert keys (e.g., `10, 22, 31, 4, 15, 28, 17, 88, 59`) into a hash table of size $m = 11$ using **Linear Probing, Quadratic Probing, and Double Hashing**, and compare clustering effects.
