---
title: "Unit 3: Posets, Lattices, Combinatorics & Recurrence Relations"
subject: "DMS"
semester: 4
year: 2
unitNumber: 3
description: "Complete RTU 4th Sem (4CS2-01) DMS Unit 3 notes: Posets, Hasse Diagrams, Isomorphic & Well-Ordered Sets, Lattices (Properties, Bounded & Complemented), Combinatorics (Permutations, Combinations, Binomial & Multinomial Theorems), Recurrence Relations (Homogeneous, Particular & Total Solutions), and Generating Functions."
topics:
  - "Posets & Hasse Diagrams"
  - "Lattices (Bounded & Complemented)"
  - "Combinatorics, Binomial & Multinomial"
  - "Linear Recurrence Relations"
  - "Generating Functions"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Posets, Hasse Diagrams & Ordered Sets

- **Partially Ordered Set (POSET)**: A pair $(S, \preceq)$ where $\preceq$ is **Reflexive, Antisymmetric, and Transitive**.
- **Comparable vs. Incomparable**: Elements $a, b \in S$ are *comparable* if $a \preceq b$ or $b \preceq a$. If every pair in $S$ is comparable, $(S, \preceq)$ is a **Totally Ordered Set (Chain)**.
- **Isomorphic Ordered Sets**: Two posets $(A, \preceq_A)$ and $(B, \preceq_B)$ are **order-isomorphic** if there exists a bijection $f: A \to B$ such that:
  $$x \preceq_A y \iff f(x) \preceq_B f(y)$$
- **Well-Ordered Set**: A **totally ordered set** in which **every non-empty subset has a least element** (e.g., $(\mathbb{N}, \le)$ is well-ordered; $(\mathbb{Z}, \le)$ is *not*).

### Hasse Diagram
A simplified diagram of a finite poset $(S, \preceq)$ constructed in 3 steps:
1. Draw vertices with smaller elements below larger elements (all edges point upward, so arrowheads are omitted).
2. **Remove all self-loops** (reflexivity is implied).
3. **Remove all transitive edges** ($a \to c$ if $a \to b \to c$ exists).

**Extremal Elements in a Hasse Diagram**:
- **Maximal / Minimal**: Elements with no elements above / below them.
- **Greatest / Least**: Unique element $\ge$ / $\le$ *every* other element.
- **LUB (Join, $a \lor b$)** & **GLB (Meet, $a \land b$)**: Smallest upper bound and largest lower bound of $\{a, b\}$.

---

## 2. Lattices

A **Lattice** $(L, \preceq)$ is a POSET in which **every pair of elements** $\{a, b\}$ has both a **Join (LUB, $a \lor b$)** and a **Meet (GLB, $a \land b$)**.

### Properties of Lattices
For all $a, b, c \in L$:
1. **Idempotent**: $a \lor a = a$, $\;a \land a = a$
2. **Commutative**: $a \lor b = b \lor a$, $\;a \land b = b \land a$
3. **Associative**: $(a \lor b) \lor c = a \lor (b \lor c)$, $\;(a \land b) \land c = a \land (b \land c)$
4. **Absorption**: $a \lor (a \land b) = a$, $\;a \land (a \lor b) = a$

### Bounded & Complemented Lattices
- **Bounded Lattice**: Has both a **greatest element ($1$)** and a **least element ($0$)** such that $0 \preceq x \preceq 1$ for all $x \in L$. *(Every finite lattice is bounded.)*
- **Complemented Lattice**: A bounded lattice in which every element $a \in L$ has at least one **complement $a' \in L$** satisfying:
  $$a \lor a' = 1 \quad \text{and} \quad a \land a' = 0$$
  *(Example: Power set $(\mathcal{P}(S), \subseteq)$ is a bounded, distributive, and complemented lattice—a Boolean Algebra.)*

---

## 3. Combinatorics

- **Permutations** *(Order matters)*: Number of $r$-arrangements of $n$ distinct items:
  $$P(n, r) = \frac{n!}{(n - r)!}$$
- **Combinations** *(Order does NOT matter)*: Number of $r$-subsets of $n$ distinct items:
  $$C(n, r) = \binom{n}{r} = \frac{n!}{r!\,(n - r)!}$$
- **Binomial Theorem**:
  $$(x + y)^n = \sum_{k=0}^{n} \binom{n}{k} x^{n-k} y^k$$
- **Multinomial Coefficients**: In $(x_1 + x_2 + \dots + x_m)^n$, the coefficient of $x_1^{n_1} x_2^{n_2} \dots x_m^{n_m}$ (where $\sum n_i = n$) is:
  $$\binom{n}{n_1, n_2, \dots, n_m} = \frac{n!}{n_1!\,n_2!\,\cdots\,n_m!}$$
  *(Also gives the number of permutations of $n$ objects with $n_1$ identical of type 1, $n_2$ of type 2, etc.—e.g., `"MISSISSIPPI"` has $\frac{11!}{1!4!4!2!}$ arrangements.)*

---

## 4. Recurrence Relations

A **Recurrence Relation** defines the $n$-th term $a_n$ of a sequence as a function of previous terms (naturally modeling **recursive algorithms**, e.g., Tower of Hanoi $T(n) = 2T(n-1) + 1$).

### Linear Recurrence Relations with Constant Coefficients
General form of order $k$:
$$a_n + c_1 a_{n-1} + c_2 a_{n-2} + \dots + c_k a_{n-k} = f(n)$$

1. **Homogeneous Solution ($a_n^{(h)}$)** (when $f(n) = 0$):
   - Form the **Characteristic Equation**: $r^k + c_1 r^{k-1} + \dots + c_k = 0$.
   - *Distinct roots* $r_1, r_2$: $a_n^{(h)} = A r_1^n + B r_2^n$.
   - *Repeated root* $r$ (multiplicity 2): $a_n^{(h)} = (A + Bn) r^n$.
2. **Particular Solution ($a_n^{(p)}$)** (when $f(n) \neq 0$):
   - Use **Method of Undetermined Coefficients**:
     - If $f(n) = c \cdot s^n$ and $s$ is not a characteristic root, try $a_n^{(p)} = C s^n$ (if $s$ is a root of multiplicity $m$, try $C n^m s^n$).
     - If $f(n)$ is a polynomial of degree $d$, try a degree-$d$ polynomial.
3. **Total Solution**:
   $$a_n = a_n^{(h)} + a_n^{(p)}$$
   Determine constants $A, B, \dots$ using initial conditions ($a_0, a_1, \dots$).

---

## 5. Generating Functions

The **Ordinary Generating Function (OGF)** of a sequence $\{a_n\}_{n \ge 0}$ is the formal power series:
$$G(x) = \sum_{n=0}^{\infty} a_n x^n = a_0 + a_1 x + a_2 x^2 + \dots$$

### Common Generating Functions
- $\frac{1}{1 - x} = \sum_{n=0}^{\infty} x^n$ ($a_n = 1$)
- $\frac{1}{1 - ax} = \sum_{n=0}^{\infty} a^n x^n$ ($a_n = a^n$)
- $\frac{1}{(1 - x)^2} = \sum_{n=0}^{\infty} (n + 1) x^n$ ($a_n = n + 1$)

### Solution by Method of Generating Functions (Example)
Solve $a_n - 3a_{n-1} = 0$ for $n \ge 1$, with $a_0 = 2$:
1. Multiply by $x^n$ and sum from $n = 1$ to $\infty$:
   $$\sum_{n=1}^{\infty} a_n x^n - 3x \sum_{n=1}^{\infty} a_{n-1} x^{n-1} = 0$$
2. Substitute $G(x) - a_0 - 3x\,G(x) = 0 \implies G(x)(1 - 3x) = 2 \implies G(x) = \frac{2}{1 - 3x}$.
3. Extract the coefficient of $x^n$: **$a_n = 2 \cdot 3^n$**.

---

## 6. RTU Exam Important Questions (Unit 3)

1. Draw the **Hasse Diagram** for $(D_{36}, \mid)$ or $(\mathcal{P}(\{a,b,c\}), \subseteq)$ and check whether it is a **Lattice**.
2. Define **Bounded, Distributive, and Complemented Lattices** with examples.
3. State the **Binomial Theorem** and find the coefficient of a term using **Multinomial Coefficients**.
4. Solve a second-order **Linear Non-Homogeneous Recurrence Relation** by finding Homogeneous, Particular, and Total solutions.
5. Solve a given recurrence relation using the **Method of Generating Functions**.
