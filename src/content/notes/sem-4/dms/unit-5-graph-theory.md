---
title: "Unit 5: Graph Theory"
subject: "DMS"
semester: 4
year: 2
unitNumber: 5
description: "Complete RTU 4th Sem (4CS2-01) DMS Unit 5 notes: Graph Terminology, Multigraphs, Weighted & Planar Graphs (Euler's Formula, Kuratowski's Theorem), Paths, Cycles, Connectivity, Shortest Path (Dijkstra's Algorithm), Eulerian & Hamiltonian Graphs, Isomorphism & Homomorphism, Graph Coloring & Chromatic Number, Matching, and Vertex/Edge Covering."
topics:
  - "Graph Terminology & Types"
  - "Planar, Multigraph & Weighted Graphs"
  - "Paths, Connectivity & Shortest Path"
  - "Eulerian & Hamiltonian Graphs"
  - "Isomorphism, Homomorphism & Coloring"
  - "Matching & Vertex/Edge Covering"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction & Basic Terminology

A **Graph** $G = (V, E)$ consists of a finite non-empty set of **vertices (nodes)** $V$ and a set of **edges** $E$ connecting pairs of vertices.

- **Simple Graph**: Undirected graph with no self-loops and no parallel (multiple) edges.
- **Degree of a Vertex $\deg(v)$**: Number of edges incident on $v$ (a self-loop contributes $2$).
  - **Isolated Vertex**: $\deg(v) = 0$.
  - **Pendant (Leaf) Vertex**: $\deg(v) = 1$.
- **In-degree $\deg^-(v)$ & Out-degree $\deg^+(v)$**: In a directed graph (digraph), incoming vs. outgoing edges at $v$.

> **Handshaking Lemma**: In any undirected graph $G = (V, E)$:
> $$\sum_{v \in V} \deg(v) = 2|E|$$
> **Corollary**: The number of vertices of **odd degree** is always **even**.

### Common Types of Graphs
- **Complete Graph ($K_n$)**: Simple graph with $n$ vertices where every pair of distinct vertices is connected. Edges $= \frac{n(n-1)}{2}$, each vertex has degree $n - 1$.
- **Regular Graph**: Every vertex has the same degree $k$ ($k$-regular).
- **Bipartite Graph**: $V$ can be partitioned into $V_1, V_2$ such that every edge connects a vertex in $V_1$ to one in $V_2$ (contains **no odd-length cycles**).
  - **Complete Bipartite ($K_{m,n}$)**: $|V_1|=m, |V_2|=n$, edges $= m \cdot n$.
- **Cycle ($C_n$, $n \ge 3$)** & **Wheel ($W_n$, $C_n$ + 1 hub vertex)**: $|E(C_n)| = n$, $|E(W_n)| = 2n$.

---

## 2. Multigraphs, Weighted Graphs & Planar Graphs

### Multigraphs & Weighted Graphs
- **Multigraph**: Allows **parallel (multiple) edges** between the same pair of vertices (if self-loops are also allowed, it is a *pseudograph*).
- **Weighted Graph**: Each edge $e \in E$ is assigned a numerical **weight (cost)** $w(e)$, used for shortest paths, MSTs, and network routing.

### Planar Graphs
A graph is **Planar** if it can be drawn in a 2D plane such that **no two edges cross** except at their endpoints. Such a drawing divides the plane into **faces (regions)** $F$ (including the unbounded outer face).

> **Euler's Formula**: For any **connected planar graph** with $V$ vertices, $E$ edges, and $F$ faces:
> $$V - E + F = 2$$
> *(For a disconnected planar graph with $k$ components: $V - E + F = k + 1$.)*

**Planarity Necessary Conditions** (for simple connected planar graphs with $V \ge 3$):
1. $E \le 3V - 6$
2. If the graph has **no triangles** (girth $\ge 4$, e.g., bipartite graphs), then $E \le 2V - 4$.

> **Kuratowski's Theorem**: A graph is **non-planar** iff it contains a subgraph homeomorphic to (obtained by subdividing edges of) **$K_5$** (5 vertices, 10 edges) or **$K_{3,3}$** (6 vertices, 9 edges).
> - $K_5$ fails $E \le 3V - 6$ ($10 \not\le 9$).
> - $K_{3,3}$ is triangle-free and fails $E \le 2V - 4$ ($9 \not\le 8$).

---

## 3. Paths, Cycles, Connectivity & Shortest Path

### Walks, Trails, Paths & Cycles
- **Walk**: Alternating sequence of vertices and edges $v_0, e_1, v_1, \dots, v_k$.
- **Trail**: A walk with **no repeated edges**.
- **Path**: A walk with **no repeated vertices** (hence no repeated edges).
- **Closed Walk / Circuit / Cycle**: Starts and ends at the same vertex ($v_0 = v_k$):
  - **Circuit**: Closed trail (no repeated edges).
  - **Cycle**: Closed path (no repeated vertices except $v_0 = v_k$).

### Connectivity
- **Connected Graph**: There is a path between every pair of vertices. Maximal connected subgraphs are **connected components**.
- **Cut-Vertex (Articulation Point)**: A vertex whose removal increases the number of connected components.
- **Bridge (Cut-Edge)**: An edge whose removal increases the number of connected components.
- **Vertex Connectivity $\kappa(G)$**: Minimum vertices to remove to disconnect $G$ (or reduce to $K_1$).
- **Edge Connectivity $\lambda(G)$**: Minimum edges to remove to disconnect $G$.
- **Whitney's Inequality**: $\kappa(G) \le \lambda(G) \le \delta(G)$, where $\delta(G)$ is the minimum vertex degree.

### Shortest Path in Weighted Graphs (Dijkstra's Algorithm)
Finds the shortest path from a single source vertex $s$ to all other vertices in a graph with **non-negative edge weights** ($w(u,v) \ge 0$):
1. Set `dist[s] = 0` and `dist[v] = ∞` for all $v \ne s$; mark all vertices unvisited.
2. Repeatedly pick the unvisited vertex $u$ with the **minimum `dist[u]`** and mark it visited.
3. **Relax** each unvisited neighbor $v$ of $u$:
   $$\text{if } \text{dist}[u] + w(u, v) < \text{dist}[v], \quad \text{dist}[v] = \text{dist}[u] + w(u, v)$$
4. Repeat until all vertices are visited. Time complexity: $O((V + E) \log V)$ using a min-heap, or $O(V^2)$ with an adjacency matrix.

---

## 4. Eulerian & Hamiltonian Paths and Circuits

### Eulerian Path & Circuit
- **Eulerian Trail (Path)**: Visits **every edge** of $G$ **exactly once**.
- **Eulerian Circuit**: A closed Eulerian trail (starts and ends at the same vertex).
- **Necessary & Sufficient Conditions** (for a connected graph $G$):
  - **Eulerian Circuit exists** $\iff$ **every vertex has even degree**.
  - **Eulerian Path (non-circuit) exists** $\iff$ **exactly $2$ vertices have odd degree** (the path starts at one odd vertex and ends at the other).

### Hamiltonian Path & Circuit
- **Hamiltonian Path**: Visits **every vertex** of $G$ **exactly once**.
- **Hamiltonian Circuit (Cycle)**: A cycle visiting every vertex exactly once (returning to the start).
- **Sufficient Conditions** (for simple graphs with $n \ge 3$ vertices):
  - **Dirac's Theorem**: If $\deg(v) \ge \frac{n}{2}$ for every vertex $v \in V$, then $G$ is Hamiltonian.
  - **Ore's Theorem**: If $\deg(u) + \deg(v) \ge n$ for every pair of **non-adjacent** vertices $u, v$, then $G$ is Hamiltonian.

| Feature | Eulerian Graph | Hamiltonian Graph |
| :--- | :--- | :--- |
| **Traverses every...** | **Edge** exactly once | **Vertex** exactly once |
| **Exact characterization** | Known (even degrees) | Open / NP-complete in general |
| **Check complexity** | Polynomial $O(V + E)$ | NP-complete |

---

## 5. Isomorphism & Homomorphism of Graphs

### Graph Isomorphism ($G_1 \cong G_2$)
Two graphs $G_1 = (V_1, E_1)$ and $G_2 = (V_2, E_2)$ are **Isomorphic** if there exists a **bijection** $f: V_1 \to V_2$ preserving adjacency:
$$\{u, v\} \in E_1 \iff \{f(u), f(v)\} \in E_2$$
- **Necessary Invariants** (if any differs, graphs are *not* isomorphic):
  1. Same number of vertices $|V_1| = |V_2|$ and edges $|E_1| = |E_2|$.
  2. Same **degree sequence** (sorted list of vertex degrees).
  3. Same number of cycles of each length ($C_3, C_4, \dots$).
- *(Note: Having the same invariants is necessary, not sufficient—you must still exhibit a valid bijection $f$ or matching adjacency matrices $A_2 = P A_1 P^T$.)*

### Graph Homomorphism ($G_1 \to G_2$)
A mapping $f: V_1 \to V_2$ is a **Graph Homomorphism** if it maps adjacent vertices to adjacent vertices (not necessarily bijective):
$$\{u, v\} \in E_1 \implies \{f(u), f(v)\} \in E_2$$
- **Key Property**: A graph $G$ is **$k$-colorable** ($\chi(G) \le k$) **iff** there exists a graph homomorphism $G \to K_k$.

---

## 6. Graph Coloring & Chromatic Number

- **Proper Vertex Coloring**: Assigning colors to vertices so that **no two adjacent vertices share the same color**.
- **Chromatic Number $\chi(G)$**: Minimum number of colors required for a proper vertex coloring of $G$.

### Standard Chromatic Numbers
- **Null / Edged-free graph**: $\chi(G) = 1$
- **Bipartite graph / Tree ($|E| \ge 1$)**: $\chi(G) = 2$
- **Cycle $C_n$**: $\chi(C_n) = 2$ if $n$ is even; $\chi(C_n) = 3$ if $n$ is odd.
- **Complete Graph $K_n$**: $\chi(K_n) = n$
- **Wheel $W_n$**: $\chi(W_n) = 3$ if $n$ is even; $\chi(W_n) = 4$ if $n$ is odd.

> **Four-Color Theorem**: Every **planar graph** is $4$-colorable ($\chi(G) \le 4$).

- **Welch-Powell Greedy Coloring**: Sort vertices in descending order of degree; assign the first color to the first uncolored vertex and all non-adjacent vertices to it, then repeat with the next color.
- **Chromatic Polynomial $P_G(k)$**: Counts the number of distinct proper $k$-colorings of $G$:
  - For a tree on $n$ vertices: $P_T(k) = k(k - 1)^{n-1}$
  - For $K_n$: $P_{K_n}(k) = k(k - 1)(k - 2)\cdots(k - n + 1)$

---

## 7. Matching & Vertex/Edge Covering

### Matching
A **Matching** $M \subseteq E$ is a set of pairwise **non-adjacent edges** (no two edges in $M$ share a vertex).
- **Maximal Matching**: Cannot be extended by adding another edge.
- **Maximum Matching ($\nu(G)$)**: Matching with the largest possible number of edges.
- **Perfect Matching**: Every vertex in $G$ is incident to an edge in $M$ (requires $|V|$ to be even, $|M| = |V|/2$).

> **Hall's Marriage Theorem**: A bipartite graph $G = (V_1 \cup V_2, E)$ has a matching that saturates every vertex in $V_1$ **iff** for every subset $S \subseteq V_1$:
> $$|N(S)| \ge |S|$$
> where $N(S)$ is the set of neighbors of $S$ in $V_2$.

### Vertex Cover & Edge Cover
- **Vertex Cover ($C \subseteq V$)**: A set of vertices such that **every edge** in $E$ has at least one endpoint in $C$. Minimum size is the **vertex covering number $\tau(G)$**.
- **Edge Cover ($F \subseteq E$)**: A set of edges such that **every vertex** in $V$ is incident to at least one edge in $F$ (exists iff $G$ has no isolated vertices). Minimum size is the **edge covering number $\rho(G)$**.
- **Independent Set ($I \subseteq V$)**: A set of pairwise non-adjacent vertices. Maximum size is $\alpha(G)$.

**Gallai's Identities** (for any graph $G$ with no isolated vertices):
1. $\alpha(G) + \tau(G) = |V|$
2. $\nu(G) + \rho(G) = |V|$
3. **König's Theorem** (for bipartite graphs): Maximum matching size equals minimum vertex cover size ($\nu(G) = \tau(G)$).

---

## Important RTU Exam Questions

1. State and prove the **Handshaking Lemma**. Prove that the number of odd-degree vertices in any graph is always even.
2. State **Euler's Formula** for planar graphs ($V - E + F = 2$). Prove that $K_5$ and $K_{3,3}$ are non-planar.
3. Explain **Dijkstra's Shortest Path Algorithm** with a suitable weighted graph example.
4. Differentiate between **Eulerian** and **Hamiltonian** graphs with examples. State Dirac's and Ore's theorems.
5. Define **Graph Isomorphism** and **Chromatic Number**. Find the chromatic number and chromatic polynomial of $K_4$, $C_5$, and a tree with $n$ vertices.
6. Define **Matching**, **Perfect Matching**, **Vertex Cover**, and **Edge Cover**. State **Hall's Marriage Theorem** and explain with an example.
