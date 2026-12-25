---
title: "Unit 5: Problem Classes P, NP, NP-Hard & NP-Complete"
subject: "AOA"
semester: 5
year: 3
unitNumber: 5
description: "Complete RTU B.Tech (5IT4-05) Analysis of Algorithms Unit 5 notes: Definitions of P, NP, NP-Hard and NP-Complete, Decision Problems, Cook's Theorem, Proving NP-Completeness (SAT & Vertex Cover), and Approximation Algorithms for Vertex Cover and Set Cover."
topics:
  - "Problem Classes: P, NP, NP-Hard & NP-Complete"
  - "Decision Problems & Polynomial-Time Reductions"
  - "Cook's Theorem"
  - "Proving NP-Completeness: SAT & Vertex Cover"
  - "Approximation Algorithms: Vertex Cover & Set Cover"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 5: Problem Classes P, NP, NP-Hard & NP-Complete

> **RTU Syllabus (`5IT4-05: Analysis of Algorithms` — SN 6, 08 Hours):**  
> *Problem Classes NP, NP-Hard And NP-Complete: Definitions of P, NP-Hard and NP-Complete Problems. Decision Problems. Cook's Theorem. Proving NP-Complete Problems – Satisfiability problem and Vertex Cover Problem. Approximation Algorithms for Vertex Cover and Set Cover Problem.*

---

## 1. Decision Problems vs. Optimization Problems

- **Decision Problem:** A problem whose answer is strictly **YES** or **NO** (e.g., *"Does graph $G$ have a vertex cover of size $\le k$?"*). Complexity classes **P**, **NP**, and **NP-Complete** are formally defined for decision problems.
- **Optimization Problem:** Seeks the minimum or maximum value (e.g., *"Find the smallest vertex cover of $G$"*). Every optimization problem has a corresponding decision version (by introducing a bound parameter $k$); if the decision version is hard, the optimization version is at least as hard.

---

## 2. Definitions of P, NP, NP-Hard & NP-Complete

### 2.1 Class **P** (Polynomial Time)
- The set of all **decision problems** solvable by a **deterministic Turing machine** in **polynomial time** $O(n^k)$ for some constant $k \ge 0$ (e.g., Sorting, Shortest Path, MST, 2-SAT, Matrix Multiplication).
- Considered **tractable** (efficiently solvable).

### 2.2 Class **NP** (Nondeterministic Polynomial Time)
- The set of all **decision problems** solvable by a **nondeterministic Turing machine** in polynomial time—equivalently, decision problems whose **"YES" answer can be verified in polynomial time** given a candidate certificate/witness (e.g., 3-SAT, Hamiltonian Cycle, Clique, Vertex Cover).
- Clearly, **$P \subseteq NP$**. Whether **$P = NP$** is the most famous open problem in computer science.

### 2.3 Polynomial-Time Reduction ($A \le_p B$)
Problem $A$ is **polynomial-time reducible** to problem $B$ ($A \le_p B$) if there exists a polynomial-time computable function $f$ that maps every instance $x$ of $A$ to an instance $f(x)$ of $B$ such that:

$$x \in A \iff f(x) \in B$$

- Meaning: **$B$ is at least as hard as $A$** (if $B \in P$, then $A \in P$).

### 2.4 **NP-Hard**
- A problem $H$ (not necessarily a decision problem, and not necessarily in NP) is **NP-Hard** if **every problem $L \in \text{NP}$ reduces to $H$ in polynomial time**:
  $$\forall L \in \text{NP}, \quad L \le_p H$$
- Examples: Halting Problem (undecidable!), TSP Optimization, 0/1 Knapsack Optimization.

### 2.5 **NP-Complete (NPC)**
- A problem $C$ is **NP-Complete** if it satisfies **both**:
  1. **$C \in \text{NP}$** (verifiable in polynomial time), **AND**
  2. **$C$ is NP-Hard** ($\forall L \in \text{NP},\; L \le_p C$).
- **Significance:** NP-Complete problems are the **hardest problems in NP**. If *any* single NP-Complete problem is solved in polynomial time, then **$P = NP$**.

```
      +-----------------------------------+
      |             NP-Hard               |
      |   +---------------------------+   |
      |   |       NP-Complete         |   |
      +---+---------------------------+---+
          |            NP             |
          |      +-------------+      |
          |      |      P      |      |
          |      +-------------+      |
          +---------------------------+
                  (Assuming P != NP)
```

---

## 3. Cook's Theorem (1971)

**Statement (Cook–Levin Theorem):**  
> **The Boolean Satisfiability Problem (SAT) is NP-Complete.**

### Significance & Proof Idea
- Before Cook's Theorem, no problem was known to be NP-Complete because proving $\forall L \in \text{NP},\; L \le_p C$ directly is difficult without an existing NPC starting point.
- Stephen Cook proved directly that **any nondeterministic Turing machine** running in polynomial time $p(n)$ on an input $x$ can be encoded as a **Boolean formula $\phi$** of polynomial size $O(p(n)^2)$ (using variables for tape cell contents, head position, and machine state at each time step) such that:
  $$M \text{ accepts } x \iff \phi \text{ is satisfiable}$$
- Once **SAT** was proven NP-Complete, thousands of other problems could be proven NP-Complete simply by showing:
  1. $B \in \text{NP}$, and
  2. $A \le_p B$ for **one known NP-Complete problem $A$** (transitivity of $\le_p$).

---

## 4. Proving NP-Complete Problems

### 4.1 Satisfiability Problem (SAT / 3-SAT)
**Problem:** Given a Boolean formula in Conjunctive Normal Form (CNF), is there a truth assignment to variables that makes the formula **TRUE**?
1. **$\text{SAT} \in \text{NP}$:** Given a truth assignment (certificate), we can evaluate all clauses in $O(|\phi|)$ polynomial time.
2. **$\text{SAT}$ is NP-Hard:** By **Cook's Theorem**.
- **3-SAT** (each clause has at most 3 literals) is also NP-Complete via a polynomial-time clause-splitting reduction from SAT.

### 4.2 Vertex Cover Problem (`VERTEX-COVER`)
**Decision Problem:** Given an undirected graph $G = (V, E)$ and integer $k$, does $G$ have a **vertex cover** $V' \subseteq V$ of size $|V'| \le k$ such that every edge $(u, v) \in E$ has at least one endpoint in $V'$?

**Proof that `VERTEX-COVER` is NP-Complete:**
1. **$\text{VERTEX-COVER} \in \text{NP}$:**  
   Given a candidate subset $V' \subseteq V$, verify in $O(|V| + |E|)$ time that $|V'| \le k$ and for every edge $(u, v) \in E$, either $u \in V'$ or $v \in V'$.
2. **Reduction from `CLIQUE` (or `3-SAT`) — $\text{CLIQUE} \le_p \text{VERTEX-COVER}$:**  
   Let $\langle G = (V, E), k \rangle$ be an instance of `CLIQUE` (which is NP-Complete via reduction from 3-SAT). Construct the **complement graph** $\overline{G} = (V, \overline{E})$, where $(u, v) \in \overline{E} \iff (u, v) \notin E$, and set $k' = |V| - k$.
   - **Correctness:** $G$ has a clique $K$ of size $k$ $\iff$ no two vertices in $V \setminus K$ have an edge in $\overline{G}$ missing from $K$? More precisely: every edge $(u, v) \in \overline{E}$ cannot have both $u \in K$ and $v \in K$ (since $K$ is a clique in $G$), so at least one of $u, v$ must belong to $V \setminus K$.
   - Therefore, $K$ is a clique of size $k$ in $G$ $\iff$ **$V \setminus K$ is a vertex cover of size $|V| - k$ in $\overline{G}$**.
   - Complement graph construction takes $O(|V|^2)$ polynomial time. Hence, **`VERTEX-COVER` is NP-Complete**.

---

## 5. Approximation Algorithms

Since NP-Complete optimization problems likely have no polynomial-time exact algorithms, **Approximation Algorithms** run in **polynomial time** and guarantee a solution within a proven **approximation ratio $\rho(n)$** of the optimal cost $C^*$:
$$\max\left(\frac{C}{C^*}, \frac{C^*}{C}\right) \le \rho(n)$$

### 5.1 2-Approximation Algorithm for Vertex Cover
```text
APPROX-VERTEX-COVER(G = (V, E)):
1. C = empty set
2. E' = E
3. while E' is not empty:
4.     pick any arbitrary edge (u, v) in E'
5.     C = C U {u, v}          // add BOTH endpoints
6.     remove from E' every edge incident on either u or v
7. return C
```
- **Time Complexity:** **$O(V + E)$** using adjacency lists.
- **Approximation Ratio ($\rho = 2$):**
  - Let $A$ be the set of edges picked in Step 4. No two edges in $A$ share an endpoint (since incident edges are deleted in Step 6).
  - Any optimal vertex cover $C^*$ must include **at least one** endpoint of every edge in $A$, so $|C^*| \ge |A|$.
  - Our algorithm adds **both** endpoints of each edge in $A$, so $|C| = 2|A| \le 2|C^*|$.
  - Thus, `APPROX-VERTEX-COVER` is a **polynomial-time 2-approximation algorithm**.

### 5.2 Greedy Approximation Algorithm for Set Cover
**Problem:** Given a universe $U$ of $n$ elements and a family $\mathcal{S} = \{S_1, \dots, S_m\}$ of subsets covering $U$, find the **minimum number of subsets** whose union equals $U$.

```text
GREEDY-SET-COVER(U, S):
1. X = U, C = empty set
2. while X is not empty:
3.     select S_i in S that maximizes |S_i intersect X|
4.     X = X \ S_i
5.     C = C U {S_i}
6. return C
```
- **Time Complexity:** Polynomial — $O(|U| \cdot |\mathcal{S}| \cdot \min(|U|, |\mathcal{S}|))$.
- **Approximation Ratio:** Let $H(d) = \sum_{k=1}^{d} \frac{1}{k} \le \ln d + 1$ be the $d$-th harmonic number, where $d = \max_{S_i \in \mathcal{S}} |S_i|$. Then:
  $$|C| \le H(d) \cdot |C^*| \le (\ln n + 1) \cdot |C^*|$$
  Hence, Greedy Set Cover is an **$O(\ln n)$-approximation algorithm** (which is asymptotically tight unless $P = NP$).

---

## 6. Important RTU Exam Questions (Unit 5)

1. **Define P, NP, NP-Hard, and NP-Complete problems with suitable examples and a Venn diagram.**
2. **State Cook's Theorem and explain its role in proving NP-Completeness.**
3. **Prove that the Vertex Cover problem is NP-Complete using polynomial-time reduction from Clique / 3-SAT.**
4. **Write and analyze the 2-approximation algorithm for the Vertex Cover problem.**
5. **Write the greedy approximation algorithm for the Set Cover problem and state its approximation ratio.**
