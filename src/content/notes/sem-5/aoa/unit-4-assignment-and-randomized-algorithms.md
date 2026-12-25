---
title: "Unit 4: Assignment Problems and Randomized Algorithms"
subject: "AOA"
semester: 5
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (5IT4-05) Analysis of Algorithms Unit 4 notes: Formulation of Assignment & Quadratic Assignment Problems, Randomized Algorithms (Las Vegas vs Monte Carlo), Karger's Randomized Min-Cut, Papadimitriou's Randomized 2-SAT, and Problem Definitions of Multicommodity Flow, Flow Shop Scheduling & Network Capacity Assignment."
topics:
  - "Assignment Problem & Quadratic Assignment Problem (QAP)"
  - "Randomized Algorithms: Las Vegas & Monte Carlo"
  - "Randomized Algorithm for Min-Cut (Karger's)"
  - "Randomized Algorithm for 2-SAT"
  - "Multicommodity Flow, Flow Shop Scheduling & Network Capacity Assignment"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Assignment & Quadratic Assignment Problems

### A. Linear Assignment Problem (LAP)
Assign $n$ workers (agents) to $n$ tasks on a **one-to-one** basis where assigning worker $i$ to task $j$ costs $c_{ij}$, minimizing total cost:
$$\min \sum_{i=1}^{n}\sum_{j=1}^{n} c_{ij}\, x_{ij}$$
subject to:
$$\sum_{j=1}^{n} x_{ij} = 1 \;\;(\forall i), \qquad \sum_{i=1}^{n} x_{ij} = 1 \;\;(\forall j), \qquad x_{ij} \in \{0, 1\}$$
- **Complexity**: Solvable in polynomial time **$O(n^3)$** using the **Hungarian Method**.

### B. Quadratic Assignment Problem (QAP)
Introduced by Koopmans & Beckmann (1957): Assign $n$ facilities to $n$ locations where the cost depends on **both** the **flow $f_{ij}$** between facilities $i, j$ and the **distance $d_{kl}$** between their assigned locations $k, l$ (plus optional fixed placement cost $b_{ik}$):
$$\min \sum_{i=1}^{n}\sum_{j=1}^{n}\sum_{k=1}^{n}\sum_{l=1}^{n} f_{ij}\, d_{kl}\, x_{ik}\, x_{jl} + \sum_{i=1}^{n}\sum_{k=1}^{n} b_{ik}\, x_{ik}$$
Equivalently, over permutations $\pi \in S_n$: $\min_{\pi} \sum_{i,j} f_{ij}\, d_{\pi(i)\pi(j)}$.
- **Complexity**: **NP-hard** (unlike LAP, solved via Branch & Bound or metaheuristics).

---

## 2. Randomized Algorithms: Las Vegas vs. Monte Carlo

A **randomized algorithm** uses a source of random bits in addition to its input to guide execution.

| Feature | Las Vegas Algorithm | Monte Carlo Algorithm |
| :--- | :--- | :--- |
| **Correctness** | **Always** produces the exact correct output | May produce an **incorrect** output with small probability $\epsilon$ |
| **Running Time** | **Random** (bounded *expected* time) | **Deterministic / bounded** worst-case time |
| **Error Types** | Zero error | **One-sided** (e.g., false positive only) or **Two-sided** |
| **Examples** | Randomized QuickSort, Randomized $N$-Queens | **Karger's Min-Cut**, **Miller–Rabin Primality**, **2-SAT Random Walk** |

*(Repeating a one-sided Monte Carlo algorithm $k$ times independently reduces failure probability from $\epsilon$ to $\epsilon^k$.)*

---

## 3. Randomized Algorithm for Min-Cut (Karger's Algorithm)

**Minimum Cut Problem**: Given an undirected connected multigraph $G = (V, E)$ with $n = |V|$ vertices, partition $V$ into two non-empty sets $(S, V \setminus S)$ minimizing the number of edges crossing between them.

### Karger's Contraction Algorithm
1. While $|V| > 2$:
   - Pick an edge $e = (u, v) \in E$ **uniformly at random**.
   - **Contract** $u$ and $v$ into a single supernode, removing self-loops while keeping parallel edges.
2. Return the edges remaining between the final $2$ supernodes.

### Analysis
- If a min-cut has size $k$, every vertex has degree $\ge k$, so $|E| \ge \frac{nk}{2}$.
- Probability of contracting a min-cut edge at step 1 is $\le \frac{k}{nk/2} = \frac{2}{n}$.
- Multiplying survival probabilities across all $n - 2$ contractions:
  $$\Pr[\text{min-cut survives}] \ge \prod_{i=0}^{n-3} \left(1 - \frac{2}{n - i}\right) = \frac{2}{n(n-1)} = \frac{1}{\binom{n}{2}}$$
- **Amplification**: Repeating the contraction $\binom{n}{2} \ln n$ times reduces failure probability to $\le \left(1 - \frac{1}{\binom{n}{2}}\right)^{\binom{n}{2}\ln n} \le \frac{1}{n}$. (Karger–Stein improves runtime to $O(n^2 \log^3 n)$.)

---

## 4. Randomized Algorithm for 2-SAT (Papadimitriou's Algorithm)

**2-SAT**: Determine if a Boolean formula in Conjunctive Normal Form (CNF) with $n$ variables and $m$ clauses (each having at most $2$ literals) is satisfiable.

### Random-Walk Algorithm
1. Start with an **arbitrary** truth assignment $A$ to the $n$ variables.
2. Repeat at most $2n^2$ times:
   - If $A$ satisfies all $m$ clauses, return **`Satisfiable`** with $A$.
   - Otherwise, pick any **unsatisfied clause** $(l_1 \lor l_2)$, choose one of its two literals **uniformly at random**, and **flip** that variable's truth value in $A$.
3. If no satisfying assignment is found after $2n^2$ flips, report **`Unsatisfiable`**.

### Analysis
- Let $A^*$ be a valid satisfying assignment, and let $X_t$ be the number of variables where $A$ and $A^*$ agree ($0 \le X_t \le n$).
- Since an unsatisfied clause differs from $A^*$ in at least $1$ of its $2$ variables, flipping a random variable in it moves closer to $A^*$ with probability $\ge \frac{1}{2}$ (a 1D random walk).
- Expected steps to hit $X_t = n$ is at most $n^2$; by Markov's inequality, stopping at $2n^2$ steps finds a solution (if one exists) with probability $\ge \mathbf{1/2}$ (**Monte Carlo** with one-sided error).

---

## 5. Optimization Problem Definitions

1. **Multicommodity Flow Problem**:
   Given a directed capacitated network $G = (V, E)$ with edge capacities $c(u, v)$ and $k$ distinct commodities $(s_i, t_i, d_i)$ (source, sink, demand), route all $k$ flows simultaneously such that:
   - Flow conservation holds for each commodity $i$ at intermediate nodes.
   - **Bundle capacity constraint** holds on every edge: $\sum_{i=1}^{k} f_i(u, v) \le c(u, v)$.
   - Objective: Minimize total routing cost (or maximize total throughput). *(Fractional version is solvable via Linear Programming; integer version is NP-hard.)*

2. **Flow Shop Scheduling Problem**:
   Given $n$ jobs $\{J_1, \dots, J_n\}$ and $m$ machines $\{M_1, \dots, M_m\}$ where **every job must visit the machines in the exact same order** $M_1 \to M_2 \to \dots \to M_m$ (with processing time $p_{ij}$ of job $i$ on machine $j$), find a job processing sequence minimizing the **makespan ($C_{\max}$)** (completion time of the last job on $M_m$).
   - *(Solvable in $O(n \log n)$ for $m = 2$ via **Johnson's Rule**; **NP-hard** for $m \ge 3$.)*

3. **Network Capacity Assignment Problem**:
   Given a communication network topology $G = (V, E)$, traffic flow requirements $f_e$ on each link, and a discrete set of available link capacities $\{C^{(1)}, C^{(2)}, \dots\}$ with associated costs $w_e(C_e)$, select link capacities $C_e$ to:
   - **Minimize total network cost** $\sum_{e \in E} w_e(C_e)$ subject to average packet delay $T \le T_{\max}$ (e.g., Kleinrock's $M/M/1$ delay model), *or*
   - **Minimize average packet delay** subject to a fixed budget $\sum_{e \in E} w_e(C_e) \le B$.
