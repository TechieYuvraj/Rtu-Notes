---
title: "Unit 2: Context Free Grammars & Normal Forms"
subject: "TOC"
semester: 4
year: 2
unitNumber: 2
description: "Complete RTU 4th Sem (4CS4-06) TOC Unit 2 notes: Context-Free Grammars, Derivations (LMD & RMD), Parse Trees, Sentential Forms, Ambiguity, Simplification of CFG, Chomsky Normal Form (CNF), Greibach Normal Form (GNF), and the Membership Problem (CYK Algorithm)."
topics:
  - "CFG, Derivations & Sentential Forms"
  - "Parse Trees, LMD & RMD"
  - "Parsing & Ambiguity"
  - "Simplification of CFG"
  - "Chomsky Normal Form (CNF)"
  - "Greibach Normal Form (GNF) & CYK"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Context-Free Grammars (CFG) & Languages

A **Context-Free Grammar (CFG)** is a 4-tuple $G = (V, T, P, S)$:
- **$V$**: Finite set of **Variables (Non-terminals)** (uppercase: $S, A, B$).
- **$T$**: Finite set of **Terminals** (lowercase/symbols: $a, b, 0, 1$), with $V \cap T = \emptyset$.
- **$P$**: Finite set of **Productions** of the form $A \to \alpha$, where $A \in V$ and $\alpha \in (V \cup T)^*$.
- **$S \in V$**: **Start Symbol**.

- **Derivation ($\Rightarrow^*$)**: Replacing a non-terminal using a production rule.
- **Context-Free Language (CFL)**: $L(G) = \{ w \in T^* \mid S \Rightarrow^* w \}$.
- **Sentential Form**: Any string $\alpha \in (V \cup T)^*$ derivable from $S$ ($S \Rightarrow^* \alpha$). A sentential form with *only* terminals is a **sentence**.

---

## 2. LMD, RMD & Derivation (Parse) Trees

- **Leftmost Derivation (LMD)**: At every step, the **leftmost non-terminal** is expanded first (used in *Top-Down Parsing*).
- **Rightmost Derivation (RMD)**: At every step, the **rightmost non-terminal** is expanded first (used in *Bottom-Up Parsing*).
- **Derivation (Parse) Tree**: A rooted ordered tree representing a derivation:
  - Root is $S$; internal nodes are variables $A \in V$; leaves are terminals or $\varepsilon$.
  - Reading the leaves from left to right gives the **Yield** of the tree.
- **Relationship**: A parse tree ignores the *order* in which non-terminals were expanded—every parse tree corresponds to a **unique LMD** and a **unique RMD**.

---

## 3. Parsing and Ambiguity

**Parsing** determines whether a string $w \in L(G)$ and builds its parse tree (**Top-Down** like LL(1) vs. **Bottom-Up** like LR(1)).

### Ambiguity
A CFG $G$ is **Ambiguous** if there exists at least one string $w \in L(G)$ that has **two or more distinct Parse Trees** (equivalently, 2+ LMDs or 2+ RMDs).

*Example*: $E \to E + E \mid E * E \mid \text{id}$ is ambiguous for `id + id * id` (it can parse as `(id + id) * id` or `id + (id * id)`).
- **Disambiguation**: Rewrite the grammar to enforce operator **precedence** and **associativity**:
  $$E \to E + T \mid T, \quad T \to T * F \mid F, \quad F \to (E) \mid \text{id}$$
- **Inherently Ambiguous Language**: A CFL for which *every* possible CFG is ambiguous (e.g., $L = \{a^i b^j c^k \mid i=j \text{ or } j=k\}$).

---

## 4. Simplification of CFG

Before converting to normal forms, simplify $G$ in **three strict steps** (without changing $L(G) - \{\varepsilon\}$):

1. **Remove $\varepsilon$-Productions ($A \to \varepsilon$)**:
   - Find all **nullable** variables ($A \Rightarrow^* \varepsilon$).
   - For every rule $B \to X_1 X_2 \dots X_k$, add new rules for all combinations of keeping/omitting nullable $X_i$, then delete $A \to \varepsilon$.
2. **Remove Unit Productions ($A \to B$, where $B \in V$)**:
   - For every pair $(A, B)$ with $A \Rightarrow^* B$ via unit rules, add $A \to \alpha$ for each non-unit production $B \to \alpha$, then delete all unit rules.
3. **Remove Useless Symbols**:
   - *Step 3a*: Keep only **generating** symbols (symbols that can derive at least one terminal string).
   - *Step 3b*: Keep only **reachable** symbols (symbols reachable from $S$).

---

## 5. Normal Forms: CNF & GNF

### 1. Chomsky Normal Form (CNF)
A CFG is in **CNF** if every production has one of two forms:
$$A \to BC \quad (B, C \in V) \qquad \text{OR} \qquad A \to a \quad (a \in T)$$
*(Plus $S \to \varepsilon$ only if $\varepsilon \in L(G)$ and $S$ never appears on any RHS.)*

**Conversion to CNF (from simplified CFG)**:
1. For any rule of length $\ge 2$ containing terminals $a$, replace $a$ with a new variable $X_a$ and add $X_a \to a$.
2. Break any rule $A \to B_1 B_2 \dots B_k$ ($k \ge 3$) into binary rules using fresh variables: $A \to B_1 C_1,\; C_1 \to B_2 C_2, \dots$

### 2. Greibach Normal Form (GNF)
A CFG is in **GNF** if every production starts with **exactly one terminal** followed by zero or more non-terminals:
$$A \to a\alpha \qquad (a \in T,\; \alpha \in V^*)$$

**Key Step — Eliminating Left Recursion**:
If $A \to A\alpha \mid \beta$, rewrite using a new variable $A'$:
$$A \to \beta A' \mid \beta, \qquad A' \to \alpha A' \mid \alpha$$
Then order variables $A_1, A_2, \dots, A_m$ so every rule $A_i \to A_j \gamma$ has $j > i$, and back-substitute from $A_m$ up to $A_1$.

| Feature | Chomsky Normal Form (CNF) | Greibach Normal Form (GNF) |
| :--- | :--- | :--- |
| **Allowed Rules** | $A \to BC$ or $A \to a$ | $A \to a\alpha$ ($\alpha \in V^*$) |
| **Parse Tree Shape** | Binary tree | Arbitrary branching; leftmost leaf at each step |
| **Steps for String Length $n$** | **Exactly $2n - 1$ steps** | **Exactly $n$ steps** |
| **Primary Application** | **CYK Membership Algorithm** | Constructing **PDA** from CFG |

---

## 6. Problems Related to CNF, GNF & Membership Problem

1. **Derivation Length Bound**:
   - In **CNF**, every $A \to BC$ adds 1 variable and every $A \to a$ turns 1 variable into 1 terminal. Thus, deriving a string of length $n \ge 1$ requires **$n - 1$** binary steps + **$n$** terminal steps = **$2n - 1$ steps**.
   - In **GNF**, every step generates **1 terminal**, so deriving a string of length $n$ takes **exactly $n$ steps**.
2. **Membership Problem ($w \in L(G)$?) — CYK Algorithm**:
   - Uses **CNF** + **Dynamic Programming** to test if $w = a_1 a_2 \dots a_n$ belongs to $L(G)$ in **$O(n^3 \cdot |G|)$** time.
   - Builds a triangular table $V[i, j]$ storing all variables that can derive substring $a_i \dots a_j$:
     - Base case: $V[i, i] = \{A \mid A \to a_i \in P\}$.
     - Recurrence: $A \in V[i, j]$ if there exists split $k$ ($i \le k < j$) and rule $A \to BC$ such that $B \in V[i, k]$ and $C \in V[k+1, j]$.
     - $w \in L(G) \iff S \in V[1, n]$.

---

## 7. RTU Exam Important Questions (Unit 2)

1. Define **Leftmost Derivation, Rightmost Derivation, Sentential Form, and Parse Tree** with an example.
2. What is an **Ambiguous Grammar**? Prove that $E \to E + E \mid E * E \mid \text{id}$ is ambiguous and write an equivalent unambiguous grammar.
3. Explain the three steps for **Simplification of CFG** (removing useless symbols, $\varepsilon$-productions, and unit productions) with an example.
4. Convert a given CFG into **Chomsky Normal Form (CNF)** and **Greibach Normal Form (GNF)**.
5. Show that deriving a string of length $n$ in **CNF** takes **$2n - 1$** steps, and explain the **CYK Membership Algorithm**.
