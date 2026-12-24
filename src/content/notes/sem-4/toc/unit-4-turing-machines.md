---
title: "Unit 4: Turing Machines & Chomsky Hierarchy"
subject: "TOC"
semester: 4
year: 2
unitNumber: 4
description: "Complete RTU 4th Sem (4CS4-06) TOC Unit 4 notes: Turing Machine Definition, TM as Acceptors & Transducers, Computable Functions, Universal TM, Multi-Track & Multi-Tape TMs, Recursive & Recursively Enumerable Languages, Context-Sensitive Grammars (LBA), and the Chomsky Hierarchy."
topics:
  - "Turing Machine Definition"
  - "Acceptors, Transducers & Computability"
  - "Universal TM & Modifications"
  - "Recursive vs Recursively Enumerable"
  - "Context-Sensitive Grammars (LBA)"
  - "The Chomsky Hierarchy"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction & Definition of Turing Machine

A **Turing Machine (TM)**, introduced by Alan Turing (1936), is the most general mathematical model of computation. Unlike Finite Automata (no external memory) or PDAs (LIFO stack only), a TM has an **infinite read/write tape** and a **movable tape head**.

### Formal Definition (7-Tuple)
$$M = (Q, \Sigma, \Gamma, \delta, q_0, B, F)$$
- **$Q$**: Finite set of states.
- **$\Sigma$**: Input alphabet ($B \notin \Sigma$).
- **$\Gamma$**: Tape alphabet ($\Sigma \subset \Gamma$).
- **$B \in \Gamma - \Sigma$**: Blank symbol filling all unused tape cells.
- **$\delta$**: Transition function $\delta: Q \times \Gamma \to Q \times \Gamma \times \{L, R\}$ (reads a symbol, writes a new symbol, and moves head Left or Right).
- **$q_0 \in Q$**: Start state; **$F \subseteq Q$**: Set of accepting (halting) states.

### Instantaneous Description (ID)
Written as $\alpha_1\,q\,\alpha_2$, where $q$ is the current state, $\alpha_1 \alpha_2$ is the non-blank tape string, and the tape head points to the **first symbol of $\alpha_2$**.

---

## 2. TM as Language Acceptors & Transducers

1. **TM as a Language Acceptor**:
   - Input $w$ is placed on the tape; $M$ starts in $q_0$.
   - $w$ is **accepted** if $M$ reaches a state in $F$ and halts.
   - If $M$ halts in a non-final state or **loops forever**, $w$ is not accepted.
   - *Example*: TM for $L = \{a^n b^n c^n \mid n \ge 1\}$ marks one `a` as `X`, scans right to mark one `b` as `Y`, scans right to mark one `c` as `Z`, returns left, and repeats until all symbols are marked.
2. **TM as a Transducer (Computable Functions)**:
   - Computes a function $f: \Sigma^* \to \Sigma^*$ by starting with $x$ on the tape and halting with $f(x)$ left on the tape (e.g., unary addition $1^m 0 1^n \to 1^{m+n}$, binary increment, or 2's complement).
   - **Church–Turing Thesis**: Any function that is intuitively/algorithmically computable can be computed by a Turing Machine.

---

## 3. Universal TM & Modifications of Turing Machine

### Universal Turing Machine (UTM)
A standard TM is hardwired for one specific task. A **Universal Turing Machine ($U$)** takes an encoded description $\langle M, w \rangle$ of *any* Turing machine $M$ and its input $w$, and **simulates $M$ on $w$**.
- This is the theoretical foundation of **stored-program computers** (software stored in memory alongside data).

### Modifications of TM (All Equivalent in Power)
Every variant below recognizes the **exact same class of languages** as a standard single-tape deterministic TM:
1. **Multi-Track Turing Machine**: Has a **single tape** divided into $k$ parallel tracks and **one shared read/write head** scanning a $k$-tuple $(a_1, a_2, \dots, a_k)$ at each cell.
2. **Multi-Tape Turing Machine**: Has $k$ independent tapes, each with its own read/write head. *(Simulated by a 1-tape TM using $2k$ tracks in $O(T(n)^2)$ time.)*
3. **Non-Deterministic TM (NTM)**: $\delta: Q \times \Gamma \to 2^{Q \times \Gamma \times \{L, R\}}$. Equivalent in computability to a deterministic TM (though potentially exponentially slower to simulate).
4. **Two-Way Infinite Tape TM** & **Stay-Option ($\{L, R, S\}$) TM**.

---

## 4. Recursive & Recursively Enumerable Languages

| Property | Recursive Language (Decidable) | Recursively Enumerable (REL / Turing-Recognizable) |
| :--- | :--- | :--- |
| **TM Behavior on $w \in L$** | Halts & Accepts | Halts & Accepts |
| **TM Behavior on $w \notin L$** | **Always Halts & Rejects** (Total TM / Decider) | Halts & Rejects **OR loops forever** |
| **Union ($L_1 \cup L_2$)** | Closed | Closed |
| **Intersection ($L_1 \cap L_2$)** | Closed | Closed |
| **Concatenation & Kleene Star** | Closed | Closed |
| **Complement ($\overline{L}$)** | **Closed** | **NOT Closed** |

> **Key Theorem:** A language $L$ is **Recursive** if and only if **both $L$ and its complement $\overline{L}$ are Recursively Enumerable**. *(Proof idea: Run the recognizers for $L$ and $\overline{L}$ in parallel; one must halt and accept!)*

---

## 5. Context-Sensitive Grammars & The Chomsky Hierarchy

### Context-Sensitive Grammars (CSG) & Languages (CSL)
- A grammar $G = (V, T, P, S)$ is **Context-Sensitive (Type 1)** if every production $\alpha \to \beta$ satisfies **$|\alpha| \le |\beta|$** (non-contracting), or is written as $u A v \to u \gamma v$ ($|\gamma| \ge 1$).
- **Automaton**: **Linear Bounded Automaton (LBA)** — a non-deterministic TM whose tape head is restricted to the $n$ cells holding the input.
- *Example*: $L = \{a^n b^n c^n \mid n \ge 1\}$ is a CSL.

### The Chomsky Hierarchy (1956)
$$\text{Type 3 (Regular)} \subsetneq \text{Type 2 (CFL)} \subsetneq \text{Type 1 (CSL)} \subsetneq \text{Recursive} \subsetneq \text{Type 0 (REL)}$$

| Type | Language Class | Grammar Productions | Recognizing Automaton | Example |
| :--- | :--- | :--- | :--- | :--- |
| **Type 3** | **Regular** | $A \to aB \mid a$ (Right/Left-linear) | Finite Automaton (DFA/NFA) | $(a+b)^*ab$ |
| **Type 2** | **Context-Free (CFL)** | $A \to \alpha$ ($\alpha \in (V \cup T)^*$) | Pushdown Automaton (NPDA) | $\{a^n b^n\}$ |
| **Type 1** | **Context-Sensitive (CSL)** | $\alpha \to \beta$ ($|\alpha| \le |\beta|$) | Linear Bounded Automaton (LBA) | $\{a^n b^n c^n\}$ |
| **Type 0** | **Recursively Enumerable (REL)** | $\alpha \to \beta$ (unrestricted, $\alpha \neq \varepsilon$) | Turing Machine (TM) | Halting Problem ($HALT$) |

---

## 6. RTU Exam Important Questions (Unit 4)

1. Define a **Turing Machine** formally and design a TM for $L = \{a^n b^n c^n \mid n \ge 1\}$ or unary addition.
2. Explain **TM as an Acceptor** and **TM as a Transducer**. State the **Church–Turing Thesis**.
3. What is a **Universal Turing Machine (UTM)**? Explain **Multi-Track** and **Multi-Tape** Turing Machines.
4. Differentiate between **Recursive** and **Recursively Enumerable** languages, and prove that $L$ is Recursive iff both $L$ and $\overline{L}$ are REL.
5. Explain **Context-Sensitive Grammars (LBA)** and draw **The Chomsky Hierarchy** with grammar rules and automata for each type.
