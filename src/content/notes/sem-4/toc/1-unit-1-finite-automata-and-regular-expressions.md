---
title: "Unit 1: Finite Automata & Regular Expressions"
subject: "TOC"
semester: 4
year: 2
unitNumber: 1
description: "Complete RTU 4th Sem (4CS4-06) TOC Unit 1 notes: Alphabets & Words, Finite State Machines, Transition Graph & Matrix, DFA vs NFA, Subset Construction, DFA Minimization, Mealy & Moore Machines, Regular Expressions, Arden's Theorem, Closure & Decision Properties, Pumping Lemma, and Myhill-Nerode Theorem."
topics:
  - "Alphabets, Words & Operations"
  - "DFA, NFA & Equivalence"
  - "Minimization & Mealy/Moore"
  - "Regular Expressions & Arden's Theorem"
  - "Closure & Decision Properties"
  - "Pumping Lemma & Myhill-Nerode"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Alphabets, Words, Operations & Power of Languages

- **Alphabet ($\Sigma$)**: A finite, non-empty set of symbols (e.g., $\Sigma = \{0, 1\}$ or $\{a, b\}$).
- **Word / String ($w$)**: A finite sequence of symbols from $\Sigma$. The **empty string** is denoted by $\varepsilon$ ($|\varepsilon| = 0$).
- **Power of Alphabet ($\Sigma^k$)**: Set of all strings of length $k$ over $\Sigma$ ($\Sigma^0 = \{\varepsilon\}$).
- **Kleene Star ($\Sigma^*$)**: $\Sigma^* = \Sigma^0 \cup \Sigma^1 \cup \Sigma^2 \cup \dots$ (all strings including $\varepsilon$).
- **Positive Closure ($\Sigma^+$)**: $\Sigma^+ = \Sigma^1 \cup \Sigma^2 \cup \dots = \Sigma^* - \{\varepsilon\}$.
- **Language ($L$)**: Any subset of $\Sigma^*$. Operations on languages include **Union ($L_1 \cup L_2$)**, **Concatenation ($L_1 L_2$)**, **Kleene Closure ($L^*$)**, **Complement ($\overline{L} = \Sigma^* - L$)**, and **Reversal ($L^R$)**.

---

## 2. Basic Machine, FSM, Transition Graph & Matrix

A **Finite State Machine (FSM)** is an abstract mathematical model of a **basic machine** with finite memory (states) that reads input symbols one by one and changes state according to a transition rule:
- **Transition Graph (State Diagram)**: Directed graph where circles represent **states**, double circles represent **final (accepting) states**, an incoming arrow marks the **start state**, and labeled edges represent **transitions**.
- **Transition Matrix (Transition Table)**: Tabular representation where rows = states ($Q$), columns = input symbols ($\Sigma$), and cells = next state(s).

---

## 3. DFA vs. NFA and Equivalence

### 1. Deterministic Finite Automaton (DFA)
Defined as a 5-tuple $M = (Q, \Sigma, \delta, q_0, F)$:
- $Q$: Finite non-empty set of states; $\Sigma$: Input alphabet; $q_0 \in Q$: Initial state; $F \subseteq Q$: Set of final states.
- $\delta: Q \times \Sigma \to Q$: For every state and input symbol, there is **exactly one** next state (no $\varepsilon$-transitions).

### 2. Non-Deterministic Finite Automaton (NFA / NDFA)
Defined as $M = (Q, \Sigma, \delta, q_0, F)$ where:
$$\delta: Q \times (\Sigma \cup \{\varepsilon\}) \to 2^Q$$
From a state on an input symbol (or $\varepsilon$), the machine can transition to **zero, one, or multiple** states simultaneously. A string is accepted if *at least one* path ends in $F$.

### Equivalence of DFA and NFA (Subset Construction)
**Theorem**: Every NFA has an equivalent DFA (both recognize the exact same class of **Regular Languages**).
- **Subset Construction**: Each state of the equivalent DFA corresponds to a **subset of NFA states** (at most $2^{|Q|}$ states). Compute $\varepsilon$-closure for $\varepsilon$-NFAs, then trace transitions $\delta_{\text{DFA}}(S, a) = \bigcup_{q \in S} \varepsilon\text{-closure}(\delta_{\text{NFA}}(q, a))$.

---

## 4. Minimization of Finite Automata

**DFA Minimization** finds the unique **minimum-state DFA** equivalent to a given DFA (removing unreachable states first):

### Partitioning (Equivalence Classes) Method
1. **Remove unreachable states** from $q_0$.
2. **Initial Partition ($\Pi_0$)**: Split $Q$ into two groups: **Final states ($F$)** and **Non-final states ($Q - F$)**.
3. **Refine ($\Pi_{k+1}$)**: Two states $p, q$ in the same group remain together iff for every $a \in \Sigma$, $\delta(p, a)$ and $\delta(q, a)$ fall in the **same group** of $\Pi_k$.
4. Repeat until $\Pi_{k+1} = \Pi_k$; each final group becomes one state in the minimized DFA.

---

## 5. Mealy and Moore Machines

Unlike DFAs (acceptors), **Mealy and Moore machines** are **transducers** (FSMs that produce an **output** string):

| Feature | Moore Machine | Mealy Machine |
| :--- | :--- | :--- |
| **Output Depends On** | **Present State only**: $\lambda(q)$ | **Present State + Input**: $\lambda(q, a)$ |
| **Output Length** ($|w| = n$) | $n + 1$ (outputs $\lambda(q_0)$ before first input) | $n$ |
| **Number of States** | Generally **more** states | Generally **fewer** states |
| **Conversion** | Moore $\to$ Mealy: push state output onto incoming/outgoing edges | Mealy $\to$ Moore: split states having multiple distinct incoming outputs |

---

## 6. Regular Expressions, Regular Sets & FA Conversion

A **Regular Expression (RE)** algebraically describes a **Regular Set** using Union ($+$ or $\cup$), Concatenation ($\cdot$), and Kleene Star ($^*$).
- **Examples**:
  - Strings over $\{a, b\}$ ending with `ab`: $(a + b)^*ab$
  - Strings over $\{0, 1\}$ with even number of `0`s: $(1^*01^*01^*)^*$

### Conversion: RE $\leftrightarrow$ Finite Automata
1. **RE $\to$ $\varepsilon$-NFA (Thompson's Construction)**: Build small $\varepsilon$-NFAs for $\varepsilon$, $a \in \Sigma$, union ($+$), concatenation, and Kleene star ($^*$), then convert $\varepsilon$-NFA $\to$ DFA if needed.
2. **DFA $\to$ RE (Arden's Theorem)**:
   - **Arden's Theorem**: If $P$ and $Q$ are regular expressions over $\Sigma$ and $P$ does **not** contain $\varepsilon$, then the equation $R = Q + RP$ has a **unique solution**:
     $$R = Q P^*$$
   - Write one state equation per state (for incoming transitions), solve them using Arden's Theorem, and substitute into the equation of the final state(s).

---

## 7. Closure & Decision Properties of Regular Sets

### Closure Properties
Regular languages are **closed** under:
- **Union** ($L_1 \cup L_2$), **Concatenation** ($L_1 L_2$), **Kleene Star** ($L^*$)
- **Complement** ($\overline{L}$ — swap final & non-final states of a complete DFA)
- **Intersection** ($L_1 \cap L_2 = \overline{\overline{L_1} \cup \overline{L_2}}$ — or product DFA)
- **Set Difference** ($L_1 - L_2 = L_1 \cap \overline{L_2}$), **Reversal** ($L^R$), **Homomorphism** & **Inverse Homomorphism**.

### Decision Properties (All Decidable for Regular Languages)
1. **Membership** ($w \in L$?): Simulate the DFA on $w$ in $O(|w|)$ time.
2. **Emptiness** ($L = \emptyset$?): Check if any final state is reachable from $q_0$ (BFS/DFS).
3. **Finiteness** ($L$ infinite?): $L$ is infinite iff the minimized DFA has a **cycle** on a path from $q_0$ to a final state.
4. **Equivalence** ($L_1 = L_2$?): Check if $(L_1 \cap \overline{L_2}) \cup (\overline{L_1} \cap L_2) = \emptyset$.

---

## 8. Pumping Lemma & Myhill–Nerode Theorem

### Pumping Lemma for Regular Languages
If $L$ is a regular language, there exists a **pumping length $p \ge 1$** such that every string $w \in L$ with $|w| \ge p$ can be split into $w = xyz$ satisfying:
1. $|xy| \le p$
2. $|y| \ge 1$ ($y \neq \varepsilon$)
3. For all $i \ge 0$, $x y^i z \in L$.

**Application (Proving Non-Regularity)**: Used via **contradiction** to prove languages are *not* regular—e.g., $L = \{a^n b^n \mid n \ge 0\}$ (pick $w = a^p b^p$; then $y = a^k$ with $k \ge 1$, so pumping $xy^2z = a^{p+k}b^p \notin L$) or $L = \{a^p \mid p\text{ is prime}\}$.

### Myhill–Nerode Theorem
Defines the **indistinguishability relation $\equiv_L$**: two strings $x, y \in \Sigma^*$ are equivalent ($x \equiv_L y$) iff for every suffix $z \in \Sigma^*$, $xz \in L \iff yz \in L$.
- **Theorem**: A language $L$ is **regular** if and only if $\equiv_L$ has a **finite number of equivalence classes** (the **index** of $\equiv_L$).
- Moreover, the **number of equivalence classes** equals the exact number of states in the **minimum-state DFA** for $L$.

---

## 9. RTU Exam Important Questions (Unit 1)

1. Compare **DFA and NFA**. Convert a given NFA (with $\varepsilon$-moves) to an equivalent **DFA** using Subset Construction.
2. **Minimize** a given DFA using the equivalence partitioning method.
3. Differentiate between **Mealy and Moore Machines** and convert a given Mealy machine to Moore (and vice versa).
4. State and prove **Arden's Theorem**. Find the Regular Expression for a given DFA using Arden's Theorem.
5. State the **Pumping Lemma** for regular languages and prove that $L = \{a^n b^n \mid n \ge 0\}$ is not regular.
6. State the **Myhill–Nerode Theorem** and list the **Closure & Decision Properties** of regular languages.
