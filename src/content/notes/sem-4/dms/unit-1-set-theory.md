---
title: "Unit 1: Set Theory, Relations, Functions & Proof Techniques"
subject: "DMS"
semester: 4
year: 2
unitNumber: 1
description: "Complete RTU 4th Sem (4CS2-01) DMS Unit 1 notes: Countable & Uncountable Sets, Set Operations, Partition, Inclusion-Exclusion, Set Identities, Relations (Equivalence, Partial Order, Job-Scheduling), Functions (Injective, Surjective, Inverse, Composition, Recursive), Pigeonhole Principle, Mathematical Induction & Proof by Contradiction."
topics:
  - "Sets, Countability & Partitions"
  - "Inclusion-Exclusion & Set Proofs"
  - "Relations, Equivalence & POSET"
  - "Functions & Recursive Definitions"
  - "Pigeonhole Principle"
  - "Mathematical Induction & Contradiction"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Set Theory

A **Set** is an unordered collection of distinct objects (elements).

### Countable and Uncountable Sets
- **Finite Set**: Has a finite number of elements ($|A| = n$).
- **Countably Infinite Set**: Has the same cardinality as the natural numbers $\mathbb{N}$ (there exists a bijection $f: \mathbb{N} \to A$)—e.g., $\mathbb{N}$, $\mathbb{Z}$, and $\mathbb{Q}$.
- **Countable Set**: Either finite or countably infinite.
- **Uncountable Set**: Infinite set that cannot be put in 1-to-1 correspondence with $\mathbb{N}$—e.g., Real numbers $\mathbb{R}$ and interval $(0, 1)$ (proved via **Cantor's Diagonalization**).

### Set Operations, Partitions & Venn Diagrams
- **Operations**: Union ($A \cup B$), Intersection ($A \cap B$), Difference ($A - B$), Symmetric Difference ($A \oplus B = (A-B) \cup (B-A)$), Complement ($\overline{A}$), Power Set ($\mathcal{P}(A)$, $|\mathcal{P}(A)| = 2^{|A|}$), and Cartesian Product ($A \times B$).
- **Partition of a Set**: A collection of non-empty subsets $\{A_1, A_2, \dots, A_k\}$ of $A$ such that:
  1. They are **pairwise disjoint**: $A_i \cap A_j = \emptyset$ for $i \neq j$.
  2. Their union is $A$: $\bigcup_{i=1}^k A_i = A$.

### Cardinality: Addition & Inclusion–Exclusion Principles
- **Addition Principle** (disjoint sets): $|A \cup B| = |A| + |B|$ when $A \cap B = \emptyset$.
- **Inclusion–Exclusion Principle**:
  - Two sets: $|A \cup B| = |A| + |B| - |A \cap B|$
  - Three sets: $|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |B \cap C| - |A \cap C| + |A \cap B \cap C|$.

### Proof of Set Identities (Example: De Morgan's Law)
To prove $\overline{A \cup B} = \overline{A} \cap \overline{B}$:
$$x \in \overline{A \cup B} \iff x \notin (A \cup B) \iff (x \notin A) \land (x \notin B) \iff x \in \overline{A} \cap \overline{B}$$

---

## 2. Relations

A **Binary Relation $R$** from set $A$ to $B$ is a subset $R \subseteq A \times B$. Represented pictorially using **Directed Graphs (Digraphs)** or **Zero–One Matrices**.

### Types of Relations on Set $A$
- **Reflexive**: $(a, a) \in R$ for all $a \in A$.
- **Irreflexive**: $(a, a) \notin R$ for all $a \in A$.
- **Symmetric**: $(a, b) \in R \implies (b, a) \in R$.
- **Antisymmetric**: $(a, b) \in R \land (b, a) \in R \implies a = b$.
- **Transitive**: $(a, b) \in R \land (b, c) \in R \implies (a, c) \in R$.

### Composition, Equivalence & Partial Ordering
- **Composition ($S \circ R$)**: $(a, c) \in S \circ R$ iff there exists $b$ such that $(a, b) \in R$ and $(b, c) \in S$.
- **Equivalence Relation**: **Reflexive + Symmetric + Transitive**. Partitions $A$ into disjoint **Equivalence Classes** $[a] = \{x \in A \mid (a, x) \in R\}$.
- **Partial Ordering Relation (POSET)**: **Reflexive + Antisymmetric + Transitive** (written $(A, \preceq)$).
  - **Job-Scheduling Problem**: Models task prerequisites as a partial order $(T, \preceq)$ where $t_1 \preceq t_2$ means task $t_1$ must finish before $t_2$ starts. **Topological Sorting** produces a valid total execution order of jobs.

---

## 3. Functions

A **Function** $f: A \to B$ assigns **exactly one** element $f(a) \in B$ to every element $a \in A$.

### Types of Functions
1. **One-to-One (Injective)**: $f(a_1) = f(a_2) \implies a_1 = a_2$ (distinct inputs map to distinct outputs).
2. **Onto (Surjective)**: Every $b \in B$ has at least one $a \in A$ with $f(a) = b$ ($\text{Range} = B$).
3. **Into**: $\text{Range}(f) \subsetneq B$ (not onto).
4. **Bijective**: Both **One-to-One and Onto**.

### Inverse, Composition & Recursive Functions
- **Inverse Function ($f^{-1}: B \to A$)**: Exists if and only if $f$ is **bijective**.
- **Composition ($(g \circ f)(a)$)**: Defined as $g(f(a))$ for $f: A \to B$ and $g: B \to C$.
- **Recursively Defined Functions**: Defined by a **base case** and a **recursive step**—e.g., Factorial ($0! = 1$, $n! = n \cdot (n-1)!$) and Fibonacci ($F_0 = 0, F_1 = 1, F_n = F_{n-1} + F_{n-2}$).

---

## 4. Pigeonhole & Generalized Pigeonhole Principles

- **Pigeonhole Principle**: If $k + 1$ or more objects (pigeons) are placed into $k$ boxes (pigeonholes), then **at least one box contains two or more objects**.
- **Generalized Pigeonhole Principle**: If $N$ objects are placed into $k$ boxes, then at least one box contains at least **$\lceil N / k \rceil$** objects.
  - *Example*: Among any $100$ people, at least $\lceil 100 / 12 \rceil = 9$ people were born in the same month.

---

## 5. Theorem Proving Techniques

### 1. Mathematical Induction
To prove $P(n)$ holds for all integers $n \ge n_0$:
1. **Basis Step**: Show $P(n_0)$ is true.
2. **Inductive Hypothesis**: Assume $P(k)$ is true for an arbitrary $k \ge n_0$.
3. **Inductive Step**: Prove $P(k + 1)$ is true using $P(k)$.

*Example*: Prove $1 + 2 + \dots + n = \frac{n(n+1)}{2}$.
- Base ($n=1$): $1 = \frac{1(2)}{2} = 1$ (True).
- Step: Assume $\sum_{i=1}^k i = \frac{k(k+1)}{2}$. Then $\sum_{i=1}^{k+1} i = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2}$ (True).

### 2. Proof by Contradiction
To prove statement $P$, assume $\neg P$ is true and derive a logical contradiction ($Q \land \neg Q$).
- *Example ($\sqrt{2}$ is irrational)*: Assume $\sqrt{2} = a/b$ in lowest terms ($\gcd(a,b)=1$). Then $2b^2 = a^2 \implies a$ is even ($a = 2c$) $\implies 2b^2 = 4c^2 \implies b$ is also even, contradicting $\gcd(a,b) = 1$.

---

## 6. RTU Exam Important Questions (Unit 1)

1. Differentiate between **Countable** and **Uncountable** sets with examples.
2. State and apply the **Inclusion–Exclusion Principle** for 3 sets.
3. Define **Equivalence Relation** and **Partial Ordering Relation (POSET)**. Explain the **Job-Scheduling Problem**.
4. Define **Injective, Surjective, Bijective, and Inverse** functions with examples.
5. State the **Generalized Pigeonhole Principle** and solve a numerical problem using it.
6. Prove identities using **Mathematical Induction** and **Proof by Contradiction**.
