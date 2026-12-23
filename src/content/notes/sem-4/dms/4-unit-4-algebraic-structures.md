---
title: "Unit 4: Algebraic Structures"
subject: "DMS"
semester: 4
year: 2
unitNumber: 4
description: "Complete RTU 4th Sem (4CS2-01) DMS Unit 4 notes: Algebraic Structures, Semigroups, Monoids, Groups & Abelian Groups, Subgroups, Cyclic Groups, Cosets & Lagrange's Theorem, Normal Subgroups & Factor Groups, Permutation Groups, Group Homomorphism & Isomorphism, and Rings & Fields."
topics:
  - "Semigroups, Monoids & Groups"
  - "Subgroups & Cyclic Groups"
  - "Cosets, Normal Subgroups & Factor Groups"
  - "Permutation Groups"
  - "Homomorphism & Isomorphism"
  - "Rings & Fields"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Algebraic Structures: Definition & Hierarchy

An **Algebraic Structure** (or algebraic system) is a non-empty set $S$ equipped with one or more binary operations $*_1, *_2, \dots$: written as $(S, *_1, *_2, \dots)$.

### Core Binary Operation Properties (for all $a, b, c \in S$)
1. **Closure**: $a * b \in S$
2. **Associativity**: $(a * b) * c = a * (b * c)$
3. **Identity Element ($e \in S$)**: $a * e = e * a = a$
4. **Inverse Element ($a^{-1} \in S$)**: $a * a^{-1} = a^{-1} * a = e$
5. **Commutativity**: $a * b = b * a$

### Types of Algebraic Structures (1 Binary Operation)

| Structure | Closure | Associative | Identity | Inverse | Commutative | Example |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Groupoid** | Yes | — | — | — | — | $(\mathbb{Z}, -)$ |
| **Semigroup** | Yes | Yes | — | — | — | $(\mathbb{Z}^+, +)$, $(\mathbb{N}, \cdot)$ |
| **Monoid** | Yes | Yes | Yes | — | — | $(\mathbb{N}_0, +)$ ($e=0$), $(\mathbb{Z}, \cdot)$ ($e=1$) |
| **Group** $(G, *)$ | Yes | Yes | Yes | Yes | — | $(GL_n(\mathbb{R}), \cdot)$ |
| **Abelian Group** | Yes | Yes | Yes | Yes | Yes | $(\mathbb{Z}, +)$, $(\mathbb{Z}_n, +_n)$ |

---

## 2. Groups & Properties of Groups

A **Group** $(G, *)$ satisfies Closure, Associativity, Identity, and Inverse. If it also satisfies Commutativity, it is an **Abelian (Commutative) Group**.

- **Order of a Group $|G|$**: Number of elements in $G$ (finite or infinite).
- **Order of an Element $o(a)$**: Smallest positive integer $n$ such that $a^n = e$ (or $n \cdot a = 0$ under addition). If no such $n$ exists, $o(a) = \infty$.

### Standard Properties of Groups
For any group $(G, *)$ and $a, b, c \in G$:
1. **Uniqueness of Identity**: The identity element $e$ is unique.
2. **Uniqueness of Inverse**: Each element $a \in G$ has a unique inverse $a^{-1}$.
3. **Double Inverse**: $(a^{-1})^{-1} = a$.
4. **Socks-and-Shoes Property**: $(a * b)^{-1} = b^{-1} * a^{-1}$.
5. **Cancellation Laws**:
   - Left cancellation: $a * b = a * c \implies b = c$
   - Right cancellation: $b * a = c * a \implies b = c$
6. **Unique Linear Solutions**: Equations $a * x = b$ and $y * a = b$ have unique solutions $x = a^{-1} * b$ and $y = b * a^{-1}$.
7. **Abelian Criterion**: If $(a * b)^2 = a^2 * b^2$ for all $a, b \in G$, or if $a^2 = e$ for all $a \in G$, then $G$ is Abelian.

---

## 3. Subgroups & Cyclic Groups

### Subgroups
A non-empty subset $H \subseteq G$ is a **Subgroup** of $(G, *)$, written $H \le G$, if $(H, *)$ itself forms a group under the same operation $*$.
- **Trivial Subgroups**: $\{e\}$ and $G$ itself. All other subgroups are **proper subgroups**.
- **One-Step Subgroup Test**: A non-empty subset $H \subseteq G$ is a subgroup iff:
  $$\forall a, b \in H, \quad a * b^{-1} \in H$$
- **Finite Subgroup Test**: A non-empty *finite* subset $H \subseteq G$ is a subgroup iff $H$ is closed under $*$ ($a * b \in H$).
- **Intersection**: The intersection of any two subgroups $H_1 \cap H_2$ is always a subgroup. *(The union $H_1 \cup H_2$ is a subgroup iff $H_1 \subseteq H_2$ or $H_2 \subseteq H_1$.)*

### Cyclic Groups
A group $G$ is **Cyclic** if there exists an element $a \in G$ (called a **generator**) such that every element of $G$ is a power (or multiple) of $a$:
$$G = \langle a \rangle = \{a^n \mid n \in \mathbb{Z}\}$$

**Standard Results on Cyclic Groups**:
1. Every cyclic group is **Abelian** (converse is false, e.g., Klein 4-group $V_4$).
2. Every subgroup of a cyclic group is **cyclic**.
3. If $|G| = n$ and $G = \langle a \rangle$, then $a^k$ is also a generator iff $\gcd(k, n) = 1$. Thus, the number of generators of $G$ is **Euler's totient function $\phi(n)$**.
   - *Example*: $(\mathbb{Z}_6, +_6)$ has generators $\{1, 5\}$ since $\phi(6) = 2$.
4. Every group of **prime order** $p$ is cyclic and has no proper non-trivial subgroups.

---

## 4. Cosets, Normal Subgroups & Factor Groups

### Cosets & Lagrange's Theorem
Let $H \le G$ and $a \in G$:
- **Left Coset**: $aH = \{a * h \mid h \in H\}$
- **Right Coset**: $Ha = \{h * a \mid h \in H\}$
- Cosets of $H$ either coincide or are completely disjoint, and every coset has the same size $|H|$, so they **partition $G$**.
- **Index of $H$ in $G$**: $[G : H] =$ number of distinct left (or right) cosets of $H$ in $G$.

> **Lagrange's Theorem**: If $G$ is a finite group and $H \le G$, then the order of $H$ divides the order of $G$:
> $$|G| = [G : H] \cdot |H| \implies |H| \mid |G|$$
> **Corollaries**:
> - For any $a \in G$, $o(a) \mid |G|$ and $a^{|G|} = e$.
> - Every group of prime order $p$ is cyclic.

### Normal Subgroups
A subgroup $N \le G$ is a **Normal Subgroup** (written $N \trianglelefteq G$) if its left and right cosets are identical for all $g \in G$:
$$gN = Ng \quad \iff \quad gng^{-1} \in N \;\;\forall g \in G, n \in N$$
- Every subgroup of an **Abelian group** is normal.
- Any subgroup of **index $2$** ($[G:N] = 2$) is always normal.
- The **Center** $Z(G) = \{z \in G \mid zg = gz \;\forall g \in G\}$ is a normal subgroup of $G$.

### Factor (Quotient) Group
If $N \trianglelefteq G$, the set of all cosets $G/N = \{gN \mid g \in G\}$ forms a group called the **Factor (Quotient) Group** under coset multiplication:
$$(aN)(bN) = (ab)N$$
- Identity is $eN = N$, inverse of $aN$ is $a^{-1}N$, and $|G/N| = \frac{|G|}{|N|} = [G : N]$.

---

## 5. Permutation Groups

A **Permutation** of a set $A$ is a bijection $f: A \to A$.
- The set of all permutations on $n$ elements $\{1, 2, \dots, n\}$ under function composition forms the **Symmetric Group $S_n$**, with order $|S_n| = n!$.
- For $n \ge 3$, $S_n$ is **non-Abelian**.
- **Cycles & Transpositions**: Every permutation can be decomposed into disjoint cycles, and every cycle can be written as a product of **transpositions** (2-cycles).
  - **Even Permutation**: Product of an even number of transpositions (e.g., 3-cycle $(1\;2\;3) = (1\;3)(1\;2)$).
  - **Odd Permutation**: Product of an odd number of transpositions.
- **Alternating Group ($A_n$)**: The set of all even permutations in $S_n$ forms a normal subgroup $A_n \trianglelefteq S_n$ of order $|A_n| = \frac{n!}{2}$ (for $n \ge 2$).

> **Cayley's Theorem**: Every group $G$ is isomorphic to a subgroup of a permutation group (specifically, a subgroup of $\text{Sym}(G)$, or $S_n$ when $|G|=n$).

---

## 6. Homomorphism & Isomorphism of Groups

Let $(G, *)$ and $(G', \circ)$ be two groups. A mapping $f: G \to G'$ is a **Group Homomorphism** if it preserves the group operation:
$$f(a * b) = f(a) \circ f(b) \quad \forall a, b \in G$$

### Classification of Homomorphisms
- **Monomorphism**: Injective (1-1) homomorphism.
- **Epimorphism**: Surjective (onto) homomorphism.
- **Isomorphism ($G \cong G'$)**: Bijective (1-1 and onto) homomorphism. Isomorphic groups share identical algebraic structure (same order, Abelianness, number of elements of each order).
- **Endomorphism**: Homomorphism from $G$ to itself ($f: G \to G$).
- **Automorphism**: Isomorphism from $G$ to itself.

### Kernel & Standard Results
- **Kernel of $f$**: $\ker(f) = \{g \in G \mid f(g) = e'\}$ where $e'$ is the identity in $G'$.
- **Properties of Homomorphism**:
  1. $f(e) = e'$ (maps identity to identity).
  2. $f(a^{-1}) = (f(a))^{-1}$ (maps inverses to inverses).
  3. $\ker(f)$ is always a **Normal Subgroup** of $G$ ($\ker(f) \trianglelefteq G$).
  4. $f$ is **injective (1-1)** $\iff \ker(f) = \{e\}$.
  5. Image $\text{Im}(f) = f(G)$ is a subgroup of $G'$.
- **First Isomorphism Theorem (Fundamental Theorem of Homomorphism)**:
  If $f: G \to G'$ is a homomorphism, then:
  $$G / \ker(f) \cong \text{Im}(f)$$

*Example*: Let $f: (\mathbb{Z}, +) \to (\mathbb{Z}_n, +_n)$ defined by $f(k) = k \bmod n$. Then $f$ is a surjective homomorphism with $\ker(f) = n\mathbb{Z}$, so $\mathbb{Z}/n\mathbb{Z} \cong \mathbb{Z}_n$.

---

## 7. Rings and Fields

### Rings
An algebraic structure $(R, +, \cdot)$ with two binary operations (addition $+$ and multiplication $\cdot$) is a **Ring** if:
1. $(R, +)$ is an **Abelian group** (identity $0$, additive inverse $-a$).
2. $(R, \cdot)$ is a **Semigroup** (closure and associativity).
3. **Distributive Laws** hold: $a \cdot (b + c) = a \cdot b + a \cdot c$ and $(b + c) \cdot a = b \cdot a + c \cdot a$.

**Types of Rings**:
- **Commutative Ring**: $a \cdot b = b \cdot a$ for all $a, b \in R$.
- **Ring with Unity**: Contains multiplicative identity $1 \in R$ ($a \cdot 1 = 1 \cdot a = a$).
- **Zero Divisors**: Non-zero elements $a, b \in R$ ($a \ne 0, b \ne 0$) such that $a \cdot b = 0$ (e.g., $2 \cdot_6 3 = 0$ in $\mathbb{Z}_6$).
- **Integral Domain**: A **commutative ring with unity ($1 \ne 0$)** having **no zero divisors** (e.g., $(\mathbb{Z}, +, \cdot)$).

### Fields
A **Field** $(F, +, \cdot)$ is a **commutative ring with unity ($1 \ne 0$)** in which **every non-zero element has a multiplicative inverse** ($a^{-1} \in F$ for all $a \ne 0$). Equivalently:
- $(F, +)$ is an Abelian group.
- $(F \setminus \{0\}, \cdot)$ is an Abelian group.
- Multiplication distributes over addition.

**Standard Results on Rings & Fields**:
1. In any ring $R$: $a \cdot 0 = 0 \cdot a = 0$, $a(-b) = (-a)b = -(ab)$, and $(-a)(-b) = ab$.
2. Every **Field** is an **Integral Domain** (converse is false in general, e.g., $\mathbb{Z}$ is an integral domain but not a field).
3. Every **finite Integral Domain is a Field** (Wedderburn's / finite domain theorem).
4. $(\mathbb{Z}_n, +_n, \times_n)$ is a **Field** (and an Integral Domain) **iff $n$ is prime** (e.g., $\mathbb{Z}_5$ is a field; $\mathbb{Z}_6$ is not).
5. Characteristic of a field is either $0$ (e.g., $\mathbb{Q}, \mathbb{R}, \mathbb{C}$) or a prime $p$ (e.g., $\mathbb{Z}_p$).

---

## Important RTU Exam Questions

1. Define Group, Abelian group, Semigroup, and Monoid with suitable examples. Show that the set of $n$-th roots of unity forms a finite Abelian group under multiplication.
2. State and prove **Lagrange's Theorem**. Deduce that every group of prime order is cyclic.
3. Define **Normal Subgroup** and **Factor Group**. Prove that a subgroup $H$ of $G$ is normal iff $gHg^{-1} = H$ for all $g \in G$.
4. Define **Group Homomorphism** and **Kernel**. Prove that $\ker(f)$ is a normal subgroup of $G$ and $f$ is one-to-one iff $\ker(f) = \{e\}$.
5. State and explain **Cayley's Theorem** and **First Isomorphism Theorem** with an example.
6. Define **Ring**, **Integral Domain**, and **Field**. Prove that every finite integral domain is a field, and verify whether $(\mathbb{Z}_6, +_6, \times_6)$ is an integral domain or field.
