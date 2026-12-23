---
title: "Unit 5: Tractable and Untractable Problems"
subject: "TOC"
semester: 4
year: 2
unitNumber: 5
description: "Complete RTU 4th Sem (4CS4-06) TOC Unit 5 notes: Tractable vs Intractable Problems, Complexity Classes P, NP, NP-Complete and NP-Hard, Cook-Levin Theorem, Undecidability (Halting Problem & PCP), Vertex Cover, Hamiltonian Path, and Traveling Salesman Problem (TSP)."
topics:
  - "Tractable vs Intractable Problems"
  - "P, NP, NP-Complete & NP-Hard"
  - "Vertex Cover, Hamiltonian Path & TSP"
  - "Undecidability & Halting Problem"
  - "Post Correspondence Problem (PCP)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Tractable vs. Intractable Problems

In complexity theory, problems are classified as **Decision Problems** (Yes/No answer) or **Optimization Problems** (find best value):
- **Tractable Problems**: Problems solvable in **polynomial time** $O(n^k)$ for some constant $k$ on a deterministic Turing Machine (e.g., Sorting in $O(n\log n)$, Dijkstra's Shortest Path in $O(V^2)$).
- **Intractable (Untractable) Problems**: Problems for which no polynomial-time algorithm is known—best-known solutions take **exponential** or **factorial** time ($O(2^n)$, $O(n!)$), becoming infeasible as $n$ grows.

---

## 2. P, NP, NP-Complete, and NP-Hard Problems

### 1. Class P (Polynomial Time)
The set of all decision problems that can be **solved** in polynomial time by a **Deterministic Turing Machine (DTM)**.

### 2. Class NP (Nondeterministic Polynomial Time)
The set of all decision problems that can be **verified** in polynomial time by a DTM (given a candidate solution/certificate), or equivalently **solved** in polynomial time by a **Nondeterministic Turing Machine (NTM)**.
- Clearly **$P \subseteq NP$** (if you can solve it in poly-time, you can verify it in poly-time). Whether **$P = NP$** remains the most famous open question in Computer Science.

### 3. Polynomial-Time Reduction ($A \le_p B$)
Problem $A$ is polynomial-time reducible to $B$ ($A \le_p B$) if there exists a polynomial-time computable function $f$ such that for every input $x$:
$$x \in A \iff f(x) \in B$$
*(Intuitively: $B$ is at least as hard as $A$.)*

### 4. NP-Hard & NP-Complete (NPC)
- **NP-Hard**: A problem $H$ is **NP-Hard** if **every** problem $L \in NP$ reduces to $H$ in polynomial time ($\forall L \in NP,\; L \le_p H$).
  - *Note*: An NP-Hard problem does **not** need to be in NP—it can even be **undecidable** (e.g., the Halting Problem).
- **NP-Complete (NPC)**: A problem $C$ is **NP-Complete** if:
  1. $C \in NP$ (verifiable in polynomial time), **AND**
  2. $C$ is **NP-Hard** ($\forall L \in NP,\; L \le_p C$).
- **Cook–Levin Theorem (1971)**: **SAT (Boolean Satisfiability)** was the first problem proved **NP-Complete**. If *any* NP-Complete problem is solved in polynomial time, then **$P = NP$**.

| Class | Solvable in Poly-Time (DTM)? | Verifiable in Poly-Time? | Hardest in NP? |
| :--- | :--- | :--- | :--- |
| **P** | **Yes** | Yes | No (unless $P = NP$) |
| **NP** | Unknown | **Yes** | Some (the NPC ones) |
| **NP-Complete** | Unknown | **Yes** | **Yes** |
| **NP-Hard** | No (unless $P = NP$) | Not necessarily | **Yes** (or harder) |

---

## 3. Classic NP-Complete & NP-Hard Examples

### 1. Vertex Cover Problem *(NP-Complete)*
- **Problem**: Given an undirected graph $G = (V, E)$ and an integer $k$, does $G$ contain a subset $V' \subseteq V$ with $|V'| \le k$ such that **every edge $(u, v) \in E$ has at least one endpoint in $V'$**?
- **Proof Idea**:
  - *In NP*: Given $V'$, verify $|V'| \le k$ and check every edge in $O(|V| + |E|)$ time.
  - *NP-Hard*: Reduced from **3-SAT** (or **Clique** via complement graph: $V'$ is a vertex cover of $G$ iff $V - V'$ is an independent set of $G$).

### 2. Hamiltonian Path Problem *(NP-Complete)*
- **Problem**: Given a graph $G = (V, E)$, does there exist a simple path that visits **every vertex exactly once**?
- **Proof Idea**:
  - *In NP*: Given a vertex sequence, verify in $O(|V|)$ time that it has all vertices once and consecutive vertices are connected by edges.
  - *NP-Hard*: Reduced from **3-SAT** (or Vertex Cover).
  - *(Contrast with **Eulerian Path**—visiting every **edge** once—which is in **P**!)*

### 3. Traveling Salesman Problem (TSP)
- **Decision Version *(NP-Complete)***: Given a complete weighted graph $G$ and budget $k$, is there a tour visiting every city exactly once and returning to the start with **total cost $\le k$**?
  - *In NP*: Sum the edge weights of a given tour in $O(|V|)$ time and check if $\le k$.
  - *NP-Hard*: Reduced from **Hamiltonian Cycle** (assign weight $1$ to edges in $G$, weight $2$ to non-edges, and set $k = |V|$).
- **Optimization Version *(NP-Hard)***: *"Find the minimum-cost tour."* Not a decision problem, so it is **NP-Hard** (not in NP).

---

## 4. Undecidability

A decision problem is **Undecidable** if **no Turing Machine** exists that halts on all inputs with the correct Yes/No answer.

### 1. The Halting Problem ($HALT_{TM}$)
- **Problem**: Given an arbitrary Turing Machine $M$ and input $w$, does $M$ eventually **halt** on $w$?
- **Proof of Undecidability (Diagonalization / Contradiction)**:
  1. Suppose a decider $H(\langle M, w \rangle)$ exists that always halts and outputs `ACCEPT` if $M$ halts on $w$, and `REJECT` if $M$ loops.
  2. Construct a diagonal TM $D(\langle M \rangle)$ that runs $H(\langle M, \langle M \rangle \rangle)$:
     - If $H$ outputs `ACCEPT`, $D$ **loops forever**.
     - If $H$ outputs `REJECT`, $D$ **halts**.
  3. Now run $D$ on its own description $\langle D \rangle$:
     - $D(\langle D \rangle)$ halts $\iff$ $H(\langle D, \langle D \rangle \rangle)$ rejects $\iff$ $D(\langle D \rangle)$ loops! **Contradiction!**
  4. Therefore, $H$ cannot exist; the Halting Problem is **undecidable** (though it is Recursively Enumerable).

### 2. Post Correspondence Problem (PCP) & Rice's Theorem
- **Post Correspondence Problem (PCP)**: Given two finite lists of strings $(x_1, \dots, x_k)$ and $(y_1, \dots, y_k)$ over $\Sigma$, does there exist a sequence of indices $i_1, \dots, i_m$ ($m \ge 1$) such that $x_{i_1}\dots x_{i_m} = y_{i_1}\dots y_{i_m}$? PCP is **undecidable** (often used to prove CFG ambiguity and intersection emptiness are undecidable).
- **Rice's Theorem**: Every non-trivial semantic property of the language $L(M)$ recognized by a Turing Machine is **undecidable**.

---

## 5. RTU Exam Important Questions (Unit 5)

1. Differentiate between **Tractable** and **Intractable** problems with examples.
2. Define complexity classes **P, NP, NP-Complete, and NP-Hard** with a Venn diagram (assuming $P \neq NP$). State **Cook's Theorem**.
3. Prove that the **Vertex Cover Problem** and **Hamiltonian Path Problem** are **NP-Complete**.
4. Explain the **Traveling Salesman Problem (TSP)**—why is its decision version **NP-Complete** while its optimization version is **NP-Hard**?
5. What is **Undecidability**? Prove that the **Halting Problem of a Turing Machine** is undecidable, and briefly explain **PCP**.
