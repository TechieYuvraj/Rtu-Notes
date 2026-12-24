---
title: "Unit 3: Pushdown Automata & Properties of CFLs"
subject: "TOC"
semester: 4
year: 2
unitNumber: 3
description: "Complete RTU 4th Sem (4CS4-06) TOC Unit 3 notes: Nondeterministic PDA (NPDA), Final State vs Empty Stack Acceptance, Equivalence of PDA & CFG, Deterministic PDA & DCFL, Pumping Lemma for CFLs, Closure Properties, and Decidable/Undecidable Properties of CFLs."
topics:
  - "NPDA & Instantaneous Descriptions"
  - "PDA & CFG Equivalence"
  - "Deterministic PDA & DCFL"
  - "Pumping Lemma for CFLs"
  - "Closure Properties of CFLs"
  - "Decision Properties of CFLs"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Nondeterministic Pushdown Automata (NPDA)

A **Pushdown Automaton (PDA)** is a Finite Automaton equipped with an unbounded **Stack** (LIFO memory), enabling it to recognize **Context-Free Languages (CFLs)**.

### Formal Definition (7-Tuple)
$$M = (Q, \Sigma, \Gamma, \delta, q_0, Z_0, F)$$
- **$Q$**: Finite set of states.
- **$\Sigma$**: Input alphabet.
- **$\Gamma$**: Stack alphabet.
- **$\delta$**: Transition function $\delta: Q \times (\Sigma \cup \{\varepsilon\}) \times \Gamma \to \text{finite subsets of } Q \times \Gamma^*$.
- **$q_0 \in Q$**: Start state.
- **$Z_0 \in \Gamma$**: Initial stack symbol (bottom-of-stack marker).
- **$F \subseteq Q$**: Set of accepting (final) states.

### Instantaneous Description (ID) & Acceptance Modes
An **ID** is a triple $(q, w, \gamma)$ representing current state $q$, remaining input $w$, and current stack contents $\gamma$ (top on the left). One step is written $\vdash$, and zero or more steps $\vdash^*$.

1. **Acceptance by Final State**: $L(M) = \{ w \in \Sigma^* \mid (q_0, w, Z_0) \vdash^* (q_f, \varepsilon, \gamma),\; q_f \in F \}$.
2. **Acceptance by Empty Stack**: $N(M) = \{ w \in \Sigma^* \mid (q_0, w, Z_0) \vdash^* (q, \varepsilon, \varepsilon),\; q \in Q \}$.

*(For NPDAs, both acceptance modes are **equivalent in power** and can be converted into each other.)*

### Example: NPDA for $L = \{a^n b^n \mid n \ge 1\}$
- In $q_0$: On reading `a`, push `A` onto stack ($\delta(q_0, a, Z_0) = \{(q_0, AZ_0)\}$, $\delta(q_0, a, A) = \{(q_0, AA)\}$).
- On reading `b` with `A` on top, pop `A` and move to $q_1$ ($\delta(q_0, b, A) = \{(q_1, \varepsilon)\}$).
- In $q_1$: On `b` with `A` on top, pop `A`. When input is exhausted ($\varepsilon$) and $Z_0$ is on top, move to final state $q_f$ (or pop $Z_0$ for empty stack).

---

## 2. Equivalence of PDA and CFL (CFG $\leftrightarrow$ PDA)

**Fundamental Theorem**: A language $L$ is Context-Free if and only if there exists an NPDA that accepts $L$.

1. **CFG $\to$ PDA (Constructing PDA from CFG)**:
   - Use a single-state PDA $\{q\}$ accepting by empty stack, starting with $S$ on the stack:
     - For every production $A \to \alpha$, add transition $\delta(q, \varepsilon, A) \ni (q, \alpha)$ (replace $A$ on stack with $\alpha$).
     - For every terminal $a \in T$, add transition $\delta(q, a, a) \ni (q, \varepsilon)$ (match & pop $a$).
2. **PDA $\to$ CFG (Constructing CFG for PDA)**:
   - Given an empty-stack PDA $M$, create non-terminals of the form **$[p, A, q]$** representing all input strings that take $M$ from state $p$ to state $q$ while popping $A$ from the stack:
     - Start rules: $S \to [q_0, Z_0, q]$ for every $q \in Q$.
     - For each transition $\delta(p, a, A) \ni (r, B_1 B_2 \dots B_k)$, add rules $[p, A, q_k] \to a\,[r, B_1, q_1][q_1, B_2, q_2]\dots[q_{k-1}, B_k, q_k]$ across all state choices.

---

## 3. Deterministic PDA (DPDA) & Deterministic CFL (DCFL)

A PDA $M$ is **Deterministic (DPDA)** if:
1. $|\delta(q, a, X)| + |\delta(q, \varepsilon, X)| \le 1$ for all $q \in Q, a \in \Sigma, X \in \Gamma$.
2. If $\delta(q, \varepsilon, X) \neq \emptyset$, then $\delta(q, a, X) = \emptyset$ for all $a \in \Sigma$ (no choice between consuming input and $\varepsilon$-move).

### DPDA vs. NPDA & DCFL vs. CFL
- Unlike Finite Automata ($\text{DFA} \equiv \text{NFA}$), **DPDA is strictly weaker than NPDA**:
  $$\text{Regular} \subsetneq \text{DCFL} \subsetneq \text{CFL}$$
- *Examples of CFLs that are NOT DCFLs*:
  - Even palindromes $L = \{ w w^R \mid w \in \{a, b\}^* \}$ (without a center marker `$c$`, the PDA must *guess* the midpoint).
  - $L = \{ a^n b^n \mid n \ge 1 \} \cup \{ a^n b^{2n} \mid n \ge 1 \}$.
- **Acceptance Modes in DPDA**: Final-state acceptance is **strictly more powerful** than empty-stack acceptance for DPDAs (empty-stack DPDAs only recognize *prefix-free* DCFLs).
- **Important Closure**: **DCFLs are closed under Complement**, whereas general CFLs are **not**!

---

## 4. The Pumping Lemma for CFLs

If $L$ is a Context-Free Language, there exists a **pumping length $p \ge 1$** such that every string $w \in L$ with $|w| \ge p$ can be split into **five parts** $w = u v x y z$ satisfying:
1. $|v x y| \le p$
2. $|v y| \ge 1$ (at least one of $v$ or $y$ is non-empty)
3. For all $i \ge 0$, $u v^i x y^i z \in L$.

### Application: Proving $L = \{a^n b^n c^n \mid n \ge 0\}$ is NOT Context-Free
1. Assume $L$ is a CFL with pumping length $p$. Choose $w = a^p b^p c^p \in L$ ($|w| = 3p \ge p$).
2. By condition $|vxy| \le p$, the substring $vxy$ can contain **at most two distinct symbols** (either $a$'s and $b$'s, OR $b$'s and $c$'s—it cannot span from $a$ to $c$).
3. Pumping $i = 2$ ($u v^2 x y^2 z$) increases at most two of the symbols while leaving the third symbol's count at $p$, so the counts of $a, b, c$ are no longer equal $\implies u v^2 x y^2 z \notin L$.
4. **Contradiction!** Hence $L = \{a^n b^n c^n\}$ is **not** a CFL.

*(Similarly, $L = \{ww \mid w \in \{a, b\}^*\}$ is also not context-free.)*

---

## 5. Closure Properties of CFLs

| Operation | Closed for CFL? | Closed for DCFL? | Notes |
| :--- | :--- | :--- | :--- |
| **Union ($L_1 \cup L_2$)** | **Yes** | No | $S \to S_1 \mid S_2$ |
| **Concatenation ($L_1 L_2$)** | **Yes** | No | $S \to S_1 S_2$ |
| **Kleene Star ($L^*$)** | **Yes** | No | $S \to S_1 S \mid \varepsilon$ |
| **Reversal ($L^R$)** | **Yes** | No | Reverse every production RHS |
| **Intersection ($L_1 \cap L_2$)** | **No** | No | $\{a^n b^n c^m\} \cap \{a^m b^n c^n\} = \{a^n b^n c^n\} \notin \text{CFL}$ |
| **Complement ($\overline{L}$)** | **No** | **Yes** | If closed under $\cup$ and complement, it would be closed under $\cap$ |
| **Intersection with Regular** | **Yes** | **Yes** | $L_{\text{CFL}} \cap L_{\text{Reg}}$ is always a CFL |

---

## 6. Decision Properties of CFLs

- **Decidable Properties** (algorithms exist that always halt with Yes/No):
  1. **Emptiness ($L(G) = \emptyset$?)**: Check if start symbol $S$ is generating ($O(|G|)$).
  2. **Finiteness ($L(G)$ infinite?)**: Simplify CFG to CNF and check for a cycle in the variable dependency graph.
  3. **Membership ($w \in L(G)$?)**: **CYK Algorithm** on CNF grammar in $O(n^3 \cdot |G|)$ time.
- **Undecidable Properties** (no general algorithm exists):
  1. **Equivalence**: Is $L(G_1) = L(G_2)$? *(Decidable for DCFLs, undecidable for general CFLs!)*
  2. **Ambiguity**: Is a given CFG $G$ ambiguous?
  3. **Totality / Universality**: Is $L(G) = \Sigma^*$?
  4. **Disjointness**: Is $L(G_1) \cap L(G_2) = \emptyset$?

---

## 7. RTU Exam Important Questions (Unit 3)

1. Define an **NPDA** formally and design a PDA for $L = \{a^n b^n \mid n \ge 1\}$ and $L = \{w w^R \mid w \in \{a, b\}^*\}$.
2. Explain acceptance by **Final State** vs. **Empty Stack** in a PDA and show how to convert one to the other.
3. Explain how to convert a **CFG to a PDA** and a **PDA to a CFG** with an example.
4. Differentiate between **DPDA and NPDA**. Show that $\text{DCFL} \subsetneq \text{CFL}$.
5. State the **Pumping Lemma for CFLs** and prove that $L = \{a^n b^n c^n \mid n \ge 1\}$ is not context-free.
6. List the **Closure Properties** and **Decidable/Undecidable Properties** of Context-Free Languages.
