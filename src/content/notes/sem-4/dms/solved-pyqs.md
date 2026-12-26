---
title: "Solved PYQs"
subject: "DMS"
semester: 4
year: 2
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Discrete Mathematics Structure (RTU Semester 4 — 4AID2-01 / 4CCS2-01, Code 4E1301) for April–May 2026, 2025, and 2024."
topics:
  - "Sets, Relations, Functions, Posets, Hasse Diagrams & Lattices"
  - "Propositional Logic, Truth Tables, Quantifiers, DNF & Mathematical Induction"
  - "Combinatorics, Pigeonhole Principle, Recurrence Relations & Generating Functions"
  - "Algebraic Structures (Groups, Abelian/Cyclic Groups, Subgroups, Rings)"
  - "Graph Theory (Planar, Eulerian, Hamiltonian, Chromatic Polynomial & Dijkstra's Algorithm)"
  - "Finite State Machines & Equivalence"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 4 Discrete Mathematics Structure** (`4AID2-01` / `4CCS2-01`, Paper Code `4E1301`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. IV-Sem (Main/Back) Exam April–May 2026 (`4E1301`)

- **Course / Subject:** `4AID2-01` Discrete Mathematics Structure (`CS, IT, AID, CAI, CCS, CDS, CIT, CSR`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Define countable set.
**Answer:**  
A set $A$ is **countable** if it is either finite or has the same cardinality as the set of natural numbers $\mathbb{N}$ (i.e., there exists a bijection between $A$ and $\mathbb{N}$, called countably infinite).

---

#### Q.2 Define into and onto function.
**Answer:**  
For a function $f: A \to B$:
- **Into function:** There exists at least one element in codomain $B$ that has no pre-image in $A$ ($\text{Range}(f) \subset B$).
- **Onto (Surjective) function:** Every element in codomain $B$ has at least one pre-image in $A$ ($\text{Range}(f) = B$).

---

#### Q.3 What do you mean by "conjunction" connection ($p \land q$).
**Answer:**  
**Conjunction** ($p \land q$, read "$p$ and $q$") is a binary logical connective that evaluates to **True** if and only if both propositions $p$ and $q$ are True; otherwise it is False.

---

#### Q.4 Define finite state machine.
**Answer:**  
A **Finite State Machine (FSM)** is a 5-tuple $M = (S, I, O, f, g, s_0)$ consisting of a finite set of states $S$, input alphabet $I$, output alphabet $O$, next-state function $f: S \times I \to S$, output function $g$, and initial state $s_0$.

---

#### Q.5 Define well ordered set.
**Answer:**  
A totally ordered set $(S, \le)$ is **well-ordered** if every non-empty subset of $S$ has a **least (minimum) element** under $\le$ (e.g., $\mathbb{N}$ with $\le$).

---

#### Q.6 From 6 boys and 4 girls, 5 are to be selected for admission for a particular course. In how many ways can this be done if there must be exactly 2 girls.
**Answer:**  
To select 5 students with **exactly 2 girls**, we must select 2 girls from 4 and 3 boys from 6:
$$\text{Ways} = \binom{4}{2} \times \binom{6}{3} = 6 \times 20 = \mathbf{120}$$

---

#### Q.7 Define abelian group.
**Answer:**  
An **Abelian group** $(G, *)$ is a group in which the binary operation $*$ is also **commutative**, i.e., $a * b = b * a$ for all $a, b \in G$.

---

#### Q.8 Define Homomorphism of group.
**Answer:**  
A mapping $f: (G, *) \to (H, \circ)$ between two groups is a **group homomorphism** if it preserves the group operation:
$$f(a * b) = f(a) \circ f(b) \quad \forall\, a, b \in G$$

---

#### Q.9 Define planar graph.
**Answer:**  
A **planar graph** is a graph that can be embedded (drawn) in a 2D plane such that no two edges cross or intersect except at their shared endpoints.

---

#### Q.10 Define chromatic number.
**Answer:**  
The **chromatic number** $\chi(G)$ of a graph $G$ is the minimum number of colors required to properly color all vertices of $G$ so that no two adjacent vertices share the same color.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 The relation $R$ on the set $S$ of all real numbers is defined as: $a\, R\, b \iff 1 + ab > 0$. Show that this relation is reflexive and symmetric, not transitive.
**Solution:**
1. **Reflexive:** For any $a \in \mathbb{R}$, $1 + a \cdot a = 1 + a^2 \ge 1 > 0$ (since $a^2 \ge 0$). Hence $(a, a) \in R$, so $R$ is **reflexive**.
2. **Symmetric:** Suppose $(a, b) \in R \implies 1 + ab > 0$. Since multiplication in $\mathbb{R}$ is commutative, $1 + ba = 1 + ab > 0 \implies (b, a) \in R$. Thus, $R$ is **symmetric**.
3. **Not Transitive (Counterexample):** Let $a = 1$, $b = -\frac{1}{2}$, $c = -4$:
   - $1 + ab = 1 + (1)(-\tfrac{1}{2}) = \tfrac{1}{2} > 0 \implies (1, -\tfrac{1}{2}) \in R$.
   - $1 + bc = 1 + (-\tfrac{1}{2})(-4) = 3 > 0 \implies (-\tfrac{1}{2}, -4) \in R$.
   - However, $1 + ac = 1 + (1)(-4) = -3 \not> 0 \implies (1, -4) \notin R$.  
   Hence, $R$ is **not transitive**.

---

#### Q.2 In a group of 52 person, 16 drink tea but not coffee and 33 drink tea. Find: (i) How many drink tea and coffee both, (ii) How many drink coffee but not tea.
**Solution:**  
Let $T$ = set of persons who drink tea, $C$ = set of persons who drink coffee, and $|T \cup C| = 52$ (assuming each person drinks at least one).
- Given: $|T - C| = 16$ and $|T| = 33$.
- **(i) Drink both tea and coffee ($|T \cap C|$):**
  $$|T \cap C| = |T| - |T - C| = 33 - 16 = \mathbf{17}$$
- **(ii) Drink coffee but not tea ($|C - T|$):**
  $$|C - T| = |T \cup C| - |T| = 52 - 33 = \mathbf{19}$$

---

#### Q.3 Prove that $(p \Rightarrow q) \lor r \equiv (p \lor r) \Rightarrow (q \lor r)$.
**Proof (Algebraic / Equivalence Laws):**
$$\begin{aligned}
\text{LHS} &= (p \Rightarrow q) \lor r \\
&\equiv (\neg p \lor q) \lor r && \text{(Implication law)} \\
&\equiv (\neg p \lor q) \lor (r \lor \neg r \text{? No, idempotence: } r \equiv r \lor r) \\
&\equiv \neg p \lor \neg r \lor q \lor r && \text{Wait: use } (p \lor r) \Rightarrow (q \lor r)
\end{aligned}$$
Let's simplify the RHS directly:
$$\begin{aligned}
\text{RHS} &= (p \lor r) \Rightarrow (q \lor r) \\
&\equiv \neg(p \lor r) \lor (q \lor r) && \text{(Implication law)} \\
&\equiv (\neg p \land \neg r) \lor q \lor r && \text{(De Morgan's law)} \\
&\equiv ((\neg p \land \neg r) \lor r) \lor q && \text{(Associativity & Commutativity)} \\
&\equiv ((\neg p \lor r) \land (\neg r \lor r)) \lor q && \text{(Distributivity)} \\
&\equiv ((\neg p \lor r) \land \mathbf{T}) \lor q && \text{(Negation law)} \\
&\equiv \neg p \lor r \lor q \equiv (\neg p \lor q) \lor r \\
&\equiv (p \Rightarrow q) \lor r = \text{LHS} \quad \blacksquare
\end{aligned}$$

---

#### Q.4 Let $A = \{2, 3, 4, 6, 12, 36, 48\}$ be a non-empty set and $R$ be the partial order relation on divisibility ($a \mid b$). Draw the graph and Hasse diagram.
**Solution:**
- **Divisibility pairs (excluding reflexive/transitive edges for Hasse):**
  - $2 \mid 4$, $2 \mid 6$, $3 \mid 6$
  - $4 \mid 12$, $6 \mid 12$
  - $12 \mid 36$, $12 \mid 48$
- **Hasse Diagram** (all edges directed upward, omitting self-loops and transitive edges like $2 \mid 12$):
```text
      36       48
        \     /
         \   /
           12
          /  \
         4    6
         |   / \
         2 -/   3
```
*(In the full **digraph** of $R$, include self-loops at every node and all transitive directed edges such as $2 \to 12, 2 \to 36, 2 \to 48, 3 \to 12, 3 \to 36, 3 \to 48, 4 \to 36, 4 \to 48, 6 \to 36, 6 \to 48$.)*

---

#### Q.5 Explain bounded and complemented lattices.
**Answer:**
1. **Bounded Lattice:**  
   A lattice $(L, \le)$ is **bounded** if it has both a **greatest element** (upper bound $1$ or $I$, such that $a \le 1\;\forall a \in L$) and a **least element** (lower bound $0$ or $O$, such that $0 \le a\;\forall a \in L$). Every finite lattice is bounded.
2. **Complemented Lattice:**  
   A bounded lattice $(L, \land, \lor, 0, 1)$ is **complemented** if every element $a \in L$ has at least one **complement** $a' \in L$ satisfying:
   $$a \lor a' = 1 \quad \text{and} \quad a \land a' = 0$$
   *Example:* The power set lattice $(\mathcal{P}(S), \subseteq)$ is both bounded ($\emptyset, S$) and complemented ($A' = S - A$).

---

#### Q.6 Prove that every cyclic group is abelian.
**Proof:**  
Let $(G, *)$ be a cyclic group generated by element $a \in G$, i.e., $G = \langle a \rangle$.  
Take any two elements $x, y \in G$. By definition of a cyclic group, there exist integers $m, n \in \mathbb{Z}$ such that:
$$x = a^m \quad \text{and} \quad y = a^n$$
Now compute $x * y$:
$$x * y = a^m * a^n = a^{m+n} = a^{n+m} = a^n * a^m = y * x$$
Since $x * y = y * x$ for all $x, y \in G$, the group $G$ is **abelian**. $\blacksquare$

---

#### Q.7 Explain Eulerian and Hamiltonian graph.
**Answer:**
1. **Eulerian Graph:**  
   A connected graph $G$ is **Eulerian** if it contains an **Euler circuit**—a closed trail that visits **every edge** of $G$ exactly once.  
   - *Necessary & sufficient condition:* Every vertex in $G$ has **even degree**.
2. **Hamiltonian Graph:**  
   A graph $G$ is **Hamiltonian** if it contains a **Hamiltonian cycle**—a closed cycle that visits **every vertex** of $G$ exactly once (except returning to the start vertex).  
   - *Sufficient condition (Dirac's Theorem):* For $n \ge 3$ vertices, if $\deg(v) \ge n/2$ for every vertex $v$, then $G$ is Hamiltonian.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Prove by the principle of mathematical induction: $1^2 + 2^2 + 3^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}$.
**Proof:**  
Let $P(n)$ be the statement: $1^2 + 2^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}$ for $n \ge 1$.

1. **Base Case ($n = 1$):**
   $$\text{LHS} = 1^2 = 1, \quad \text{RHS} = \frac{1(1+1)(2(1)+1)}{6} = \frac{6}{6} = 1$$
   Hence $P(1)$ is true.

2. **Inductive Hypothesis:**  
   Assume $P(k)$ is true for some arbitrary $k \ge 1$:
   $$1^2 + 2^2 + \dots + k^2 = \frac{k(k+1)(2k+1)}{6}$$

3. **Inductive Step ($n = k+1$):**  
   Add $(k+1)^2$ to both sides:
   $$\begin{aligned}
   1^2 + 2^2 + \dots + k^2 + (k+1)^2 &= \frac{k(k+1)(2k+1)}{6} + (k+1)^2 \\
   &= \frac{(k+1)\left[k(2k+1) + 6(k+1)\right]}{6} \\
   &= \frac{(k+1)(2k^2 + 7k + 6)}{6} \\
   &= \frac{(k+1)(k+2)(2k+3)}{6} \\
   &= \frac{(k+1)((k+1)+1)(2(k+1)+1)}{6}
   \end{aligned}$$
   Thus $P(k+1)$ is true. By mathematical induction, $P(n)$ holds for all $n \ge 1$. $\blacksquare$

---

#### Q.2 Finite State Machine Analysis
**Given State Table:**
- $S_0 \xrightarrow{a} (S_1, x)$, $S_0 \xrightarrow{b} (S_2, x)$
- $S_1 \xrightarrow{a} (S_0, x)$, $S_1 \xrightarrow{b} (S_1, y)$
- $S_2 \xrightarrow{a} (S_1, y)$, $S_2 \xrightarrow{b} (S_2, x)$
- $S_3 \xrightarrow{a} (S_1, y)$, $S_3 \xrightarrow{b} (S_2, y)$

**(i) Components of $M$:**
- **Input set ($I$):** $\{a, b\}$
- **State set ($S$):** $\{S_0, S_1, S_2, S_3\}$
- **Output set ($O$):** $\{x, y\}$
- **Initial state ($s_0$):** $S_0$ (first state listed in the table)

**(ii) State Diagram of $M$:** *(Transitions labeled `input / output`)*
```text
        +--- a/x ---> [ S1 ] <--- b/y (self-loop)
        |              |  ^
      [ S0 ] <-- a/x --+  | a/y
        |                 |
        +--- b/x ---> [ S2 ] <--- b/x (self-loop)
                       ^
        [ S3 ] -- b/y -+
          |
          +---- a/y ---> (to S1)
```

---

#### Q.3 Solve the recurrence relation: $a_n - 8a_{n-1} + 16a_{n-2} = 0$ with $a_2 = 16, a_3 = 80$.
**Solution:**
1. **Characteristic Equation:**
   $$r^2 - 8r + 16 = 0 \implies (r - 4)^2 = 0 \implies r = 4, 4 \text{ (repeated root)}$$
2. **General Solution:**
   $$a_n = (A + Bn)4^n$$
3. **Apply Initial Conditions:**
   - For $n = 2$: $(A + 2B)4^2 = 16 \implies 16(A + 2B) = 16 \implies A + 2B = 1 \quad \text{---(1)}$
   - For $n = 3$: $(A + 3B)4^3 = 80 \implies 64(A + 3B) = 80 \implies A + 3B = \frac{5}{4} \quad \text{---(2)}$
4. **Solve (1) and (2):**  
   Subtracting (1) from (2):
   $$B = \frac{5}{4} - 1 = \frac{1}{4}$$
   Substitute $B = \frac{1}{4}$ into (1):
   $$A = 1 - 2\left(\frac{1}{4}\right) = \frac{1}{2}$$
5. **Final Solution:**
   $$a_n = \left(\frac{1}{2} + \frac{n}{4}\right) 4^n = \mathbf{(n + 2)\,4^{n-1}}$$

---

#### Q.4 Show that the set of all square matrices of order $(m \times m)$ under matrix addition and multiplication is a non-commutative ring.
**Proof:**  
Let $M_m(\mathbb{R})$ be the set of all $m \times m$ matrices over $\mathbb{R}$ (with $m \ge 2$).

1. **$(M_m(\mathbb{R}), +)$ is an Abelian Group:**
   - *Closure:* Sum of two $m \times m$ matrices is an $m \times m$ matrix.
   - *Associativity:* $(A + B) + C = A + (B + C)$.
   - *Additive Identity:* Zero matrix $O_{m \times m}$ satisfies $A + O = A$.
   - *Additive Inverse:* For every $A$, $-A \in M_m(\mathbb{R})$ satisfies $A + (-A) = O$.
   - *Commutativity:* $A + B = B + A$.

2. **$(M_m(\mathbb{R}), \cdot)$ is a Semigroup:**
   - *Closure:* Product of two $m \times m$ matrices is an $m \times m$ matrix.
   - *Associativity:* $(AB)C = A(BC)$.

3. **Distributive Laws hold:**
   - $A(B + C) = AB + AC$ and $(A + B)C = AC + BC$.  
   Thus $(M_m(\mathbb{R}), +, \cdot)$ is a **Ring** (with unity $I_m$).

4. **Non-Commutative under Multiplication (for $m \ge 2$):**  
   Let $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ (padded with zeros for $m > 2$). Then:
   $$AB = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \neq \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = BA$$
   Hence, it is a **non-commutative ring**. $\blacksquare$

---

#### Q.5 Find the shortest path and its length between vertices $a$ and $h$ in the weighted graph.
**Graph Edges:**  
$(a,b)=4$, $(a,c)=3$, $(b,c)=2$, $(b,d)=5$, $(c,d)=3$, $(c,e)=6$, $(d,e)=1$, $(d,f)=5$, $(e,g)=5$, $(f,g)=2$, $(f,h)=7$, $(g,h)=4$.

**Dijkstra's Algorithm Trace (from source $a$):**

| Step | Visited | $a$ | $b$ | $c$ | $d$ | $e$ | $f$ | $g$ | $h$ |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Init | $\emptyset$ | **0** | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| 1 | $\{a\}$ | 0 | $4(a)$ | **$3(a)$** | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| 2 | $\{a, c\}$ | 0 | **$4(a)$** | 3 | $6(c)$ | $9(c)$ | $\infty$ | $\infty$ | $\infty$ |
| 3 | $\{a, c, b\}$ | 0 | 4 | 3 | **$6(c)$** | $9(c)$ | $\infty$ | $\infty$ | $\infty$ |
| 4 | $\{a, c, b, d\}$ | 0 | 4 | 3 | 6 | **$7(d)$** | $11(d)$ | $\infty$ | $\infty$ |
| 5 | $\{a, c, b, d, e\}$ | 0 | 4 | 3 | 6 | 7 | **$11(d)$** | $12(e)$ | $\infty$ |
| 6 | $\{a, c, b, d, e, f\}$ | 0 | 4 | 3 | 6 | 7 | 11 | **$12(e)$** | $18(f)$ |
| 7 | $\{a, c, b, d, e, f, g\}$ | 0 | 4 | 3 | 6 | 7 | 11 | 12 | **$16(g)$** |

- **Shortest Path:** **$a \to c \to d \to e \to g \to h$**
- **Shortest Length:** $3 + 3 + 1 + 5 + 4 = \mathbf{16}$

---

## Paper 2: B.Tech. IV-Sem (Main / Back) Exam. 2025 (`4E1301`)

- **Course / Subject:** `4CCS2-01` Discrete Mathematics Structure (`CS, IT, AID, CAI, CCS, CDS, CIT`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 If $A = \{1, 2, 3\}$ and $B = \{a, b, c\}$, how many total possible relations can be formed from $A$ to $B$?
**Answer:**  
$|A \times B| = 3 \times 3 = 9$. Every subset of $A \times B$ is a relation, so total possible relations $= 2^9 = \mathbf{512}$.

---

#### Q.2 If $f, g: \mathbb{R} \to \mathbb{R}$ are defined as $f(x) = x^2$ and $g(x) = 5x + 1$. Find the composition $(f \circ g)(x)$ at $x = 2$.
**Answer:**  
$$g(2) = 5(2) + 1 = 11 \implies (f \circ g)(2) = f(g(2)) = f(11) = 11^2 = \mathbf{121}$$

---

#### Q.3 When are two finite state automata said to be equivalent?
**Answer:**  
Two finite state automata $M_1$ and $M_2$ are **equivalent** if they accept the **exact same language**, i.e., $L(M_1) = L(M_2)$.

---

#### Q.4 Define universal and existential quantifiers.
**Answer:**  
- **Universal Quantifier ($\forall x\, P(x)$):** States that predicate $P(x)$ is True for **all** elements $x$ in the domain.
- **Existential Quantifier ($\exists x\, P(x)$):** States that there exists **at least one** element $x$ in the domain for which $P(x)$ is True.

---

#### Q.5 What is a complemented lattice?
**Answer:**  
A bounded lattice $(L, \land, \lor, 0, 1)$ is **complemented** if every element $a \in L$ has at least one complement $a' \in L$ such that $a \lor a' = 1$ and $a \land a' = 0$.

---

#### Q.6 Find the middle term in the expansion of $(x^2 + 2/x^4)^{14}$.
**Answer:**  
Here $n = 14$ (even), so there are $15$ terms and the single middle term is $T_{\frac{14}{2}+1} = T_8$ ($r = 7$):
$$T_8 = \binom{14}{7} (x^2)^{14-7} \left(\frac{2}{x^4}\right)^7 = 3432 \cdot x^{14} \cdot \frac{128}{x^{28}} = \mathbf{439296\, x^{-14}}$$

---

#### Q.7 What is an Abelian Group? Give an example of an infinite Abelian group.
**Answer:**  
An **Abelian group** is a group $(G, *)$ satisfying commutativity ($a * b = b * a$ for all $a, b \in G$).  
*Example of an infinite Abelian group:* $(\mathbb{Z}, +)$ (the set of integers under addition).

---

#### Q.8 Define the cyclic group.
**Answer:**  
A group $G$ is **cyclic** if there exists an element $a \in G$ (called a **generator**) such that every element of $G$ can be written as $a^n$ for some $n \in \mathbb{Z}$, i.e., $G = \langle a \rangle$.

---

#### Q.9 What do you mean by a regular graph?
**Answer:**  
A **$k$-regular graph** is a graph in which **every vertex has the same degree $k$** (e.g., $C_n$ is 2-regular, $K_n$ is $(n-1)$-regular).

---

#### Q.10 Draw graph which is: (a) Eulerian but not Hamiltonian, (b) Hamiltonian but not Eulerian.
**Answer:**
- **(a) Eulerian but not Hamiltonian:** A "bowtie" graph (two triangles sharing one central vertex $v$). Every vertex has even degree ($2$ or $4$, so Eulerian), but removing $v$ disconnects the graph (so no Hamiltonian cycle).
- **(b) Hamiltonian but not Eulerian:** $K_4$ (complete graph on 4 vertices). It has a Hamiltonian cycle, but every vertex has odd degree $3$ (so not Eulerian).

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Among 50 students in a class, 26 got an A in the first examination and 21 got an A in the second examination. If 17 students did not get an A in either examination, how many students got A in both the examinations?
**Solution:**  
Let $|U| = 50$, $|A| = 26$, $|B| = 21$, and $|(A \cup B)'| = 17$.
$$|A \cup B| = |U| - |(A \cup B)'| = 50 - 17 = 33$$
By Inclusion–Exclusion:
$$|A \cap B| = |A| + |B| - |A \cup B| = 26 + 21 - 33 = \mathbf{14\text{ students}}$$

---

#### Q.2 Use mathematical induction to prove that for all $n \ge 1$, $10^n - 1$ is divisible by 9.
**Proof:**
1. **Base Case ($n = 1$):** $10^1 - 1 = 9$, which is divisible by $9$. True.
2. **Inductive Hypothesis:** Assume $10^k - 1 = 9m$ for some integer $m$ and $k \ge 1$.
3. **Inductive Step ($n = k+1$):**
   $$10^{k+1} - 1 = 10 \cdot 10^k - 1 = 10(9m + 1) - 1 = 90m + 9 = 9(10m + 1)$$
   Since $10m + 1 \in \mathbb{Z}$, $10^{k+1} - 1$ is divisible by $9$. By induction, true for all $n \ge 1$. $\blacksquare$

---

#### Q.3 Prove by constructing truth table: $P \to (Q \lor R) \equiv (P \to Q) \lor (P \to R)$.
**Truth Table:**

| $P$ | $Q$ | $R$ | $Q \lor R$ | $P \to (Q \lor R)$ | $P \to Q$ | $P \to R$ | $(P \to Q) \lor (P \to R)$ |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| T | T | T | T | **T** | T | T | **T** |
| T | T | F | T | **T** | T | F | **T** |
| T | F | T | T | **T** | F | T | **T** |
| T | F | F | F | **F** | F | F | **F** |
| F | T | T | T | **T** | T | T | **T** |
| F | T | F | T | **T** | T | T | **T** |
| F | F | T | T | **T** | T | T | **T** |
| F | F | F | F | **T** | T | T | **T** |

Since columns 5 and 8 are identical in all 8 rows, the equivalence holds. $\blacksquare$

---

#### Q.4 Let $B$ be the power set of $S = \{1, 2, 3\}$ and $(B, \le)$ be a poset defined by $X \le Y \iff X \subseteq Y$. Draw the Hasse diagram of $(B, \le)$.
**Answer:**  
$B = \{\emptyset, \{1\}, \{2\}, \{3\}, \{1,2\}, \{1,3\}, \{2,3\}, \{1,2,3\}\}$.

```text
               {1, 2, 3}
              /    |    \
          {1,2}  {1,3}  {2,3}
          |   \  /   \  /   |
          {1}  {2}    {3}   |
           \    |    /
            \   |   /
               { }
```
*(Edges go upward by adding one element at each level.)*

---

#### Q.5 How many words can be formed from the letters of the word "DAUGHTER" if the vowels always come together?
**Solution:**  
`"DAUGHTER"` has **8 distinct letters**: 3 vowels (`A, U, E`) and 5 consonants (`D, G, H, T, R`).  
Treat the 3 vowels as **1 single block** `[AUE]`. Now we arrange $5 + 1 = 6$ items:
- Ways to arrange the 6 items $= 6! = 720$.
- Ways to permute the 3 vowels inside the block $= 3! = 6$.
$$\text{Total words} = 6! \times 3! = 720 \times 6 = \mathbf{4320}$$

---

#### Q.6 Prove that the intersection of any two normal subgroups of a group $G$ is a normal subgroup of $G$.
**Proof:**  
Let $H$ and $K$ be normal subgroups of group $G$ ($H \trianglelefteq G$, $K \trianglelefteq G$).
1. **Subgroup:** Since $e \in H$ and $e \in K$, $H \cap K \neq \emptyset$. For any $a, b \in H \cap K$, $a, b \in H \implies ab^{-1} \in H$, and $a, b \in K \implies ab^{-1} \in K$, so $ab^{-1} \in H \cap K$. Thus $H \cap K$ is a subgroup of $G$.
2. **Normality:** Let $x \in H \cap K$ and $g \in G$.
   - Since $x \in H$ and $H \trianglelefteq G$, $g x g^{-1} \in H$.
   - Since $x \in K$ and $K \trianglelefteq G$, $g x g^{-1} \in K$.
   - Therefore, $g x g^{-1} \in H \cap K$ for all $g \in G, x \in H \cap K$.  
   Hence, $H \cap K$ is a **normal subgroup** of $G$. $\blacksquare$

---

#### Q.7 Determine whether the graph given by its adjacency matrix is connected or not.
$$A = \begin{pmatrix} 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{pmatrix}$$
**Solution:**  
Label the 4 vertices $v_1, v_2, v_3, v_4$. Reading the 1s in row 1 ($v_1$):
- $v_1$ is directly adjacent to **$v_2$, $v_3$, and $v_4$**!
Since every other vertex ($v_2, v_3, v_4$) has a direct edge to $v_1$, there is a path between every pair of vertices (via $v_1$ if not direct). Therefore, the graph is **connected**.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Let $R$ be a relation on $\mathbb{N} = \{1, 2, 3, \dots\}$ such that $a\, R\, b \iff a = b^k$ for some $k \in \{0, 1, 2, 3, \dots\}$ (or positive integer $k \ge 1$). Show that $R$ is a partial ordering relation on $\mathbb{N}$.
*(Note: For $R$ to be antisymmetric on $\mathbb{N}$, $k$ is taken as a positive integer $k \ge 1$, because $1 = b^0$ for all $b$ would violate antisymmetry with $(1,2)\in R$ and $(2,1)\notin R$, wait: if $a=b^k$ with $k \in \{1, 2, 3, \dots\}$:)*

**Proof (with $k \in \{1, 2, 3, \dots\}$):**
1. **Reflexive:** For any $a \in \mathbb{N}$, take $k = 1$: $a = a^1 \implies (a, a) \in R$.
2. **Antisymmetric:** Suppose $(a, b) \in R$ and $(b, a) \in R$. Then $a = b^k$ and $b = a^m$ for some $k, m \ge 1$. Substituting gives:
   $$a = (a^m)^k = a^{mk}$$
   - If $a = 1$, then $b = 1^m = 1 \implies a = b$.
   - If $a > 1$, then $mk = 1 \implies m = 1, k = 1 \implies a = b$.  
   Hence $a = b$, so $R$ is antisymmetric.
3. **Transitive:** Suppose $(a, b) \in R$ and $(b, c) \in R$. Then $a = b^k$ and $b = c^m$ for some $k, m \ge 1$. Thus:
   $$a = (c^m)^k = c^{mk}$$
   Since $mk \ge 1$ is an integer, $(a, c) \in R$.  
Since $R$ is reflexive, antisymmetric, and transitive, $R$ is a **partial ordering relation** on $\mathbb{N}$. $\blacksquare$

---

#### Q.2 (a) Find the DNF of $P \to ((P \to Q) \land \neg(\neg P \lor \neg P))$. (b) Show that $(P \to Q) \leftrightarrow (\neg P \lor Q)$ is a tautology.
**Solution:**

**(a) Disjunctive Normal Form (DNF):**
$$\begin{aligned}
&P \to ((P \to Q) \land \neg(\neg P \lor \neg P)) \\
&\equiv \neg P \lor ((\neg P \lor Q) \land \neg(\neg P)) && \text{(Idempotence: } \neg P \lor \neg P \equiv \neg P\text{)} \\
&\equiv \neg P \lor ((\neg P \lor Q) \land P) && \text{(Double negation)} \\
&\equiv \neg P \lor ((\neg P \land P) \lor (Q \land P)) && \text{(Distributivity)} \\
&\equiv \neg P \lor (\mathbf{F} \lor (P \land Q)) && \text{(Complement law)} \\
&\equiv \mathbf{\neg P \lor (P \land Q)} && \text{(DNF: sum of products)}
\end{aligned}$$

**(b) Tautology Proof:**
Since $P \to Q \equiv \neg P \lor Q$ by the Implication Law, $(P \to Q) \leftrightarrow (\neg P \lor Q)$ is a biconditional of two logically equivalent propositions, which is always **True**:

| $P$ | $Q$ | $P \to Q$ | $\neg P \lor Q$ | $(P \to Q) \leftrightarrow (\neg P \lor Q)$ |
| :-: | :-: | :-: | :-: | :-: |
| T | T | T | T | **T** |
| T | F | F | F | **T** |
| F | T | T | T | **T** |
| F | F | T | T | **T** |

All entries in the final column are **T**, so it is a **tautology**. $\blacksquare$

---

#### Q.3 Solve the linear homogeneous recurrence relation: $a_n = -4a_{n-1} - 3a_{n-2}$ ($n \ge 2$) with $a_0 = 4, a_1 = 8$.
**Solution:**
1. Rewrite: $a_n + 4a_{n-1} + 3a_{n-2} = 0$.
2. Characteristic equation:
   $$r^2 + 4r + 3 = 0 \implies (r + 1)(r + 3) = 0 \implies r_1 = -1,\; r_2 = -3$$
3. General solution: $a_n = A(-1)^n + B(-3)^n$.
4. Apply initial conditions:
   - $n = 0$: $A + B = 4$
   - $n = 1$: $-A - 3B = 8$
5. Add the two equations: $-2B = 12 \implies B = -6$, and $A = 4 - (-6) = 10$.
6. **Explicit Formula:**
   $$a_n = \mathbf{10(-1)^n - 6(-3)^n}$$

---

#### Q.4 Show that the set of all square matrices of order $(m \times m)$ under addition and multiplication is a non-commutative ring.
*(See Paper 1, Part C, Q.4 above for the complete step-by-step proof verifying $(M_m, +)$ as an abelian group, $(M_m, \cdot)$ as a semigroup, distributivity, and non-commutativity via a $2 \times 2$ counterexample.)*

---

#### Q.5 Using Dijkstra's algorithm, find the shortest path between vertices $A$ and $H$ in the weighted graph.
**Graph Edges:**  
$(A,B)=2$, $(A,F)=1$, $(B,C)=2$, $(B,D)=2$, $(B,E)=4$, $(C,E)=3$, $(C,H)=1$, $(D,E)=4$, $(D,F)=3$, $(E,G)=5$, $(F,G)=6$, $(G,H)=6$.

**Dijkstra's Trace (from source $A$):**

| Step | Visited | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ | $G$ | $H$ |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Init | $\emptyset$ | **0** | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ | $\infty$ |
| 1 | $\{A\}$ | 0 | $2(A)$ | $\infty$ | $\infty$ | $\infty$ | **$1(A)$** | $\infty$ | $\infty$ |
| 2 | $\{A, F\}$ | 0 | **$2(A)$** | $\infty$ | $4(F)$ | $\infty$ | 1 | $7(F)$ | $\infty$ |
| 3 | $\{A, F, B\}$ | 0 | 2 | **$4(B)$** | $4(F/B)$ | $6(B)$ | 1 | $7(F)$ | $\infty$ |
| 4 | $\{A, F, B, C\}$ | 0 | 2 | 4 | **$4(F/B)$** | $6(B)$ | 1 | $7(F)$ | **$5(C)$** |
| 5 | $\{A, F, B, C, D\}$ | 0 | 2 | 4 | 4 | $6(B)$ | 1 | $7(F)$ | **$5(C)$** |

- **Shortest Path:** **$A \to B \to C \to H$**
- **Shortest Path Length:** $2 + 2 + 1 = \mathbf{5}$

---

## Paper 3: B.Tech. IV-Sem (Main/Back) Exam. 2024 (`4E1301`)

- **Course / Subject:** `4AID2-01` Discrete Mathematics Structure (`CS / IT / AID / CAI / CCS / CDS / CIT`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Represent the symmetric difference of two sets by Venn diagram.
**Answer:**  
Symmetric difference $A \oplus B = (A - B) \cup (B - A)$ shades only the parts of $A$ and $B$ excluding $A \cap B$:
```text
   +-------+-------+-------+
   |  ///  |       |  ///  |
   |  A-B  | A ∩ B |  B-A  |
   |  ///  |       |  ///  |
   +-------+-------+-------+
```

---

#### Q.2 Define the properties of Partial Order Relation.
**Answer:**  
A relation $R$ on set $A$ is a **Partial Order Relation** if it is:
1. **Reflexive:** $(a, a) \in R\;\forall a \in A$.
2. **Antisymmetric:** $(a, b) \in R \land (b, a) \in R \implies a = b$.
3. **Transitive:** $(a, b) \in R \land (b, c) \in R \implies (a, c) \in R$.

---

#### Q.3 What is Pigeonhole Principle?
**Answer:**  
If $n$ items (pigeons) are placed into $m$ containers (pigeonholes) with $n > m$, then **at least one container must hold more than one item** (generalized: at least $\lceil n/m \rceil$ items).

---

#### Q.4 Obtain the DNF of the proposition $(p \to q) \land (\neg p \land q)$.
**Answer:**  
$$\begin{aligned}
(p \to q) \land (\neg p \land q) &\equiv (\neg p \lor q) \land (\neg p \land q) \\
&\equiv (\neg p \land \neg p \land q) \lor (q \land \neg p \land q) \\
&\equiv (\neg p \land q) \lor (\neg p \land q) \equiv \mathbf{\neg p \land q}
\end{aligned}$$

---

#### Q.5 Explain Quantifiers. Also write properties of quantifiers.
**Answer:**  
Quantifiers specify the scope of variables in predicate logic: **Universal ($\forall$)** and **Existential ($\exists$)**.  
**Properties:** $\neg(\forall x\, P(x)) \equiv \exists x\, \neg P(x)$, and $\neg(\exists x\, P(x)) \equiv \forall x\, \neg P(x)$ (De Morgan's laws for quantifiers).

---

#### Q.6 Find the LUB of $\{2, 9\}$ and GLB of $\{60, 72\}$, if it exists, of the poset $(\{2, 4, 6, 9, 12, 18, 27, 36, 48, 60, 72\}, /)$.
**Answer:**
- **LUB of $\{2, 9\}$:** Common multiples of $2$ and $9$ in the poset are $\{18, 36, 72\}$. The least is **$\mathbf{18}$**.
- **GLB of $\{60, 72\}$:** Common divisors of $60$ and $72$ in the poset are $\{2, 4, 6, 12\}$. The greatest is **$\mathbf{12}$**.

---

#### Q.7 What is a generating function? Give example.
**Answer:**  
The **ordinary generating function** of a sequence $\{a_n\}_{n=0}^\infty$ is the formal power series $G(x) = \sum_{n=0}^\infty a_n x^n$.  
*Example:* For $a_n = 1$ ($1, 1, 1, \dots$), $G(x) = 1 + x + x^2 + \dots = \frac{1}{1 - x}$.

---

#### Q.8 Show that the multiplicative group $G = \{1, -1, i, -i\}$ is cyclic. Find its generators.
**Answer:**  
$i^1 = i,\; i^2 = -1,\; i^3 = -i,\; i^4 = 1$, and $(-i)^1 = -i,\; (-i)^2 = -1,\; (-i)^3 = i,\; (-i)^4 = 1$. Since $i$ and $-i$ generate all elements of $G$, $G$ is **cyclic** with generators **$i$ and $-i$**.

---

#### Q.9 State Kuratowski's theorem.
**Answer:**  
**Kuratowski's Theorem:** A finite graph is **planar** if and only if it does **not** contain a subgraph that is a subdivision of **$K_5$** (complete graph on 5 vertices) or **$K_{3,3}$** (complete bipartite graph).

---

#### Q.10 What is the difference between path and circuit? Define Hamiltonian path and circuit.
**Answer:**  
- **Path:** An open walk with no repeated vertices; **Circuit:** A closed walk starting and ending at the same vertex.
- **Hamiltonian Path:** A path visiting every vertex of a graph exactly once. **Hamiltonian Circuit:** A closed cycle visiting every vertex exactly once.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Participation in sports is compulsory in a college. In a class of 80 students, 60 play football, 40 play basketball. Find: (i) how many play both the games, (ii) how many play football only.
**Solution:**  
$|F \cup B| = 80$, $|F| = 60$, $|B| = 40$.
- **(i) Both games:** $|F \cap B| = 60 + 40 - 80 = \mathbf{20}$
- **(ii) Football only:** $|F - B| = 60 - 20 = \mathbf{40}$

---

#### Q.2 Let $A = \{1, 2, 3, 4\}$ and consider the partition $P = \{\{1, 2, 3\}, \{4\}\}$ of $A$. Obtain the equivalence relation $R$ on $A$ determined by $P$.
**Solution:**  
An equivalence relation induced by partition $P$ is $\bigcup_{B_i \in P} (B_i \times B_i)$:
$$R = \{(1,1),(1,2),(1,3),(2,1),(2,2),(2,3),(3,1),(3,2),(3,3),(4,4)\}$$

---

#### Q.3 State the converse, inverse and contrapositive of "If today is Easter, then tomorrow is Monday". Also construct truth table.
**Solution:**  
Let $p$: "Today is Easter", $q$: "Tomorrow is Monday". Statement: $p \to q$.
- **Converse ($q \to p$):** *"If tomorrow is Monday, then today is Easter."*
- **Inverse ($\neg p \to \neg q$):** *"If today is not Easter, then tomorrow is not Monday."*
- **Contrapositive ($\neg q \to \neg p$):** *"If tomorrow is not Monday, then today is not Easter."*

| $p$ | $q$ | $p \to q$ | Converse ($q \to p$) | Inverse ($\neg p \to \neg q$) | Contrapositive ($\neg q \to \neg p$) |
| :-: | :-: | :-: | :-: | :-: | :-: |
| T | T | T | T | T | T |
| T | F | F | T | T | F |
| F | T | T | F | F | T |
| F | F | T | T | T | T |

---

#### Q.4 Solve the recurrence relation: $a_r = 2a_{r-1} - a_{r-2}$, $r \ge 2$, with $a_0 = 1, a_1 = 2$.
**Solution:**  
Characteristic equation: $x^2 - 2x + 1 = 0 \implies (x - 1)^2 = 0 \implies x = 1, 1$.  
General solution: $a_r = (A + Br)1^r = A + Br$.  
Using $a_0 = 1 \implies A = 1$; $a_1 = 2 \implies 1 + B = 2 \implies B = 1$.  
$$\mathbf{a_r = 1 + r}$$

---

#### Q.5 Define: (i) Permutation groups, (ii) Normal subgroup, (iii) Homomorphism group, (iv) Isomorphism group.
**Answer:**
1. **Permutation Group:** A group whose elements are bijections (permutations) from a set $S$ onto itself under function composition.
2. **Normal Subgroup:** A subgroup $N$ of $G$ such that $gN = Ng$ for all $g \in G$ (equivalently $gng^{-1} \in N\;\forall g \in G, n \in N$).
3. **Group Homomorphism:** A map $f: G \to H$ preserving the group operation: $f(ab) = f(a)f(b)$.
4. **Group Isomorphism:** A bijective (one-to-one and onto) group homomorphism, meaning $G$ and $H$ have identical algebraic structure ($G \cong H$).

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Out of 250 failed students, 128 failed in Maths ($M$), 87 in Physics ($P$) and 134 in aggregate ($A$), 31 failed in Maths and Physics, 54 failed in aggregate and Maths, 30 failed in aggregate and Physics. Find how many failed:
**Solution:**  
$|M \cup P \cup A| = 250$. By Inclusion–Exclusion:
$$250 = 128 + 87 + 134 - 31 - 54 - 30 + |M \cap P \cap A| = 234 + |M \cap P \cap A| \implies |M \cap P \cap A| = \mathbf{16}$$
- **(i) In all three subjects:** **$\mathbf{16}$**
- **(ii) In Maths not in Physics:** $|M| - |M \cap P| = 128 - 31 = \mathbf{97}$
- **(iii) In aggregate but not in Maths:** $|A| - |A \cap M| = 134 - 54 = \mathbf{80}$
- **(iv) In Physics but not in aggregate or Maths:** $|P| - |M \cap P| - |A \cap P| + |M \cap P \cap A| = 87 - 31 - 30 + 16 = \mathbf{42}$
- **(v) In aggregate or Maths, but not in Physics:** $|M \cup P \cup A| - |P| = 250 - 87 = \mathbf{163}$

---

#### Q.2 (a) Tautology $(p \to q) \to (\neg q \to \neg p)$. (b) Fallacy. (c) Logical Equivalences.
**Solution:**
- **(a) Tautology:** A compound proposition that is always True for all truth assignments.  
  Since $p \to q \equiv \neg q \to \neg p$ (contrapositive), $(p \to q) \to (\neg q \to \neg p)$ evaluates to $T \to T$ or $F \to F$, which is always **True** (tautology).
- **(b) Fallacy (Contradiction):** A compound proposition that is always False.  
  *(Note: $(p \land q) \lor \neg(p \land q)$ is actually a tautology by the Law of Excluded Middle; if the intended expression is $(p \land q) \land \neg(p \land q)$, it is always False—a fallacy. State this clearly in the exam.)*
- **(c) Proofs:**
  - **(i) $p \land (q \lor r) \equiv (p \land q) \lor (p \land r)$** (Distributive Law — note the printed RHS $\lor$ between $p, r$ is a standard typo for $\land$, or verify via truth table for the exact printed formula).
  - **(ii) $p \leftrightarrow q \equiv (p \to q) \land (q \to p)$** holds directly by definition of biconditional (both True only when $p$ and $q$ share the same truth value).

---

#### Q.3 Use generating functions to solve $a_r - 7a_{r-1} + 10a_{r-2} = 0$ ($r \ge 2$) where $a_0 = 10, a_1 = 41$.
**Solution:**  
Let $G(x) = \sum_{r=0}^\infty a_r x^r$. Multiply the recurrence by $x^r$ and sum from $r = 2$ to $\infty$:
$$(G(x) - a_0 - a_1 x) - 7x(G(x) - a_0) + 10x^2 G(x) = 0$$
Substitute $a_0 = 10, a_1 = 41$:
$$G(x)(1 - 7x + 10x^2) = 10 + 41x - 70x = 10 - 29x$$
$$G(x) = \frac{10 - 29x}{(1 - 2x)(1 - 5x)} = \frac{A}{1 - 2x} + \frac{B}{1 - 5x}$$
Solving $A(1 - 5x) + B(1 - 2x) = 10 - 29x$:
- Set $x = \frac{1}{2}$: $A(1 - \frac{5}{2}) = 10 - \frac{29}{2} \implies -\frac{3}{2}A = -\frac{9}{2} \implies A = 3$.
- Set $x = \frac{1}{5}$: $B(1 - \frac{2}{5}) = 10 - \frac{29}{5} \implies \frac{3}{5}B = \frac{21}{5} \implies B = 7$.
$$G(x) = \frac{3}{1 - 2x} + \frac{7}{1 - 5x} = \sum_{r=0}^\infty (3 \cdot 2^r + 7 \cdot 5^r) x^r$$
$$\implies \mathbf{a_r = 3 \cdot 2^r + 7 \cdot 5^r}$$

---

#### Q.4 Consider $(G, *)$ where $G = \mathbb{R} \setminus \{0\}$ and $a * b = \frac{ab}{4}$. Show that $(G, *)$ is an abelian group.
**Proof:**
1. **Closure:** If $a, b \neq 0$, then $\frac{ab}{4} \neq 0 \implies a * b \in G$.
2. **Associativity:** $(a * b) * c = \frac{ab}{4} * c = \frac{abc}{16} = a * \frac{bc}{4} = a * (b * c)$.
3. **Identity ($e$):** $a * e = a \implies \frac{ae}{4} = a \implies e = 4 \in G$.
4. **Inverse ($a^{-1}$):** $a * a^{-1} = 4 \implies \frac{a \cdot a^{-1}}{4} = 4 \implies a^{-1} = \frac{16}{a} \in G$ (since $a \neq 0$).
5. **Commutativity:** $a * b = \frac{ab}{4} = \frac{ba}{4} = b * a$.  
Hence, $(G, *)$ is an **Abelian group**. $\blacksquare$

---

#### Q.5 (a) Shortest path between $a$ and $h$. (b) Explain Graph Isomorphism and Planar Graphs.
**Solution:**
- **(a) Shortest path between $a$ and $h$:** *(Identical weighted graph to Paper 1, Part C, Q.5)* — Shortest path is **$a \to c \to d \to e \to g \to h$** with total length **$\mathbf{16}$**.
- **(b)(i) Graph Isomorphism:** Two graphs $G_1 = (V_1, E_1)$ and $G_2 = (V_2, E_2)$ are isomorphic if there exists a bijection $f: V_1 \to V_2$ preserving adjacency: $(u, v) \in E_1 \iff (f(u), f(v)) \in E_2$ (same number of vertices, edges, and degree sequence).
- **(b)(ii) Planar Graph:** A graph that can be drawn on a plane without any edge crossings (e.g., $K_4$, $C_n$, all trees). By Euler's formula for connected planar graphs, $v - e + r = 2$.
