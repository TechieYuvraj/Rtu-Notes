---
title: "Unit 2: Propositional Logic, Predicate Logic & FSM"
subject: "DMS"
semester: 4
year: 2
unitNumber: 2
description: "Complete RTU 4th Sem (4CS2-01) DMS Unit 2 notes: Propositional Logic, Truth Tables, Tautologies & Contradictions, Algebra of Propositions, Normal Forms (DNF/CNF/PDNF/PCNF), First-Order Predicate Logic & Quantifiers, 2-Way Predicate Logic, and Finite State Machines (Equivalence & Language Recognizers)."
topics:
  - "Propositions & Truth Tables"
  - "Tautology, Equivalence & Algebra"
  - "Normal Forms (DNF, CNF, PDNF, PCNF)"
  - "First-Order Logic & Quantifiers"
  - "2-Way Predicate Logic"
  - "Finite State Machines (FSM)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Propositions & Basic Logical Operations

A **Proposition** is a declarative sentence that is either **True (`T` / `1`)** or **False (`F` / `0`)**, but not both. *(Questions, commands, and paradoxes are not propositions.)*

### Truth Table for Basic Logical Connectives
| $p$ | $q$ | $\neg p$ (NOT) | $p \land q$ (AND) | $p \lor q$ (OR) | $p \oplus q$ (XOR) | $p \to q$ (Implication) | $p \leftrightarrow q$ (Biconditional) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `T` | `T` | `F` | `T` | `T` | `F` | `T` | `T` |
| `T` | `F` | `F` | `F` | `T` | `T` | **`F`** | `F` |
| `F` | `T` | `T` | `F` | `T` | `T` | `T` | `F` |
| `F` | `F` | `T` | `F` | `F` | `F` | `T` | `T` |

- **Variants of Conditional ($p \to q$)**:
  - **Converse**: $q \to p$
  - **Inverse**: $\neg p \to \neg q$
  - **Contrapositive**: $\neg q \to \neg p$ *(Logically equivalent to $p \to q$!)*

---

## 2. Tautologies, Contradictions & Algebra of Propositions

- **Tautology**: A compound proposition that is **always `T`** regardless of truth values of its variables (e.g., $p \lor \neg p$).
- **Contradiction**: A compound proposition that is **always `F`** (e.g., $p \land \neg p$).
- **Contingency**: Neither a tautology nor a contradiction.
- **Logical Equivalence ($P \equiv Q$)**: $P \leftrightarrow Q$ is a tautology (same truth table).
- **Logical Implication ($P \Rightarrow Q$)**: $P \to Q$ is a tautology.

### Laws of Algebra of Propositions
1. **Identity**: $p \land T \equiv p$, $p \lor F \equiv p$
2. **Domination**: $p \lor T \equiv T$, $p \land F \equiv F$
3. **Idempotent**: $p \lor p \equiv p$, $p \land p \equiv p$
4. **Double Negation**: $\neg(\neg p) \equiv p$
5. **De Morgan's Laws**: $\neg(p \land q) \equiv \neg p \lor \neg q$, $\quad \neg(p \lor q) \equiv \neg p \land \neg q$
6. **Distributive**: $p \lor (q \land r) \equiv (p \lor q) \land (p \lor r)$, $\quad p \land (q \lor r) \equiv (p \land q) \lor (p \land r)$
7. **Absorption**: $p \lor (p \land q) \equiv p$, $\quad p \land (p \lor q) \equiv p$
8. **Implication Law**: $p \to q \equiv \neg p \lor q$

---

## 3. Normal Forms (DNF, CNF, PDNF, PCNF)

- **Disjunctive Normal Form (DNF)**: A **sum (OR) of products (AND)** of literals (e.g., $(p \land q) \lor (\neg p \land r)$).
- **Conjunctive Normal Form (CNF)**: A **product (AND) of sums (OR)** of literals (e.g., $(p \lor \neg q) \land (\neg p \lor r)$).
- **Principal DNF (PDNF)**: Disjunction of **minterms** (each minterm contains *every* variable either negated or unnegated; corresponds to `T` rows in the truth table).
- **Principal CNF (PCNF)**: Conjunction of **maxterms** (each maxterm contains *every* variable; corresponds to `F` rows in the truth table).

---

## 4. First-Order (Predicate) Logic & Quantifiers

A **Predicate** $P(x)$ is a statement containing variable $x$ over a **Domain of Discourse** $D$; it becomes a proposition once $x$ is assigned a value or bound by a quantifier.

### Universal & Existential Quantifiers
1. **Universal Quantifier ($\forall x\,P(x)$)**: *"For all $x$ in $D$, $P(x)$ is true."* False if there is even one **counterexample**.
2. **Existential Quantifier ($\exists x\,P(x)$)**: *"There exists at least one $x$ in $D$ such that $P(x)$ is true."*

### Negation of Quantifiers
$$\neg(\forall x\,P(x)) \equiv \exists x\,\neg P(x) \qquad \text{and} \qquad \neg(\exists x\,P(x)) \equiv \forall x\,\neg P(x)$$

### 2-Way (Nested) Predicate Logic
Uses two quantifiers over predicates with two variables $P(x, y)$:
- **$\forall x\,\exists y\,P(x, y)$**: *"For every $x$, there exists some $y$ (which may depend on $x$)."*
- **$\exists y\,\forall x\,P(x, y)$**: *"There is one single $y$ that works for every $x$."*
  *(Note: Order of $\forall$ and $\exists$ matters! $\exists y\,\forall x\,P(x, y) \implies \forall x\,\exists y\,P(x, y)$, not conversely.)*

---

## 5. Introduction to Finite State Machines (FSM)

A **Finite State Machine (FSM)** is an abstract discrete-time model with a finite number of states that transitions between states in response to inputs.

### 1. FSM as Models of Physical Systems (Mealy / Moore)
Defined as $(Q, \Sigma, O, \delta, \lambda, q_0)$ where $Q$ = states, $\Sigma$ = inputs, $O$ = outputs, $\delta$ = next-state function, $\lambda$ = output function, $q_0$ = start state. Models sequential circuits, traffic lights, vending machines, and parity checkers.

### 2. Equivalence of Machines
Two finite state machines $M_1$ and $M_2$ are **Equivalent** if, starting from their initial states, they produce the **exact same output sequence** for every possible input sequence.
- **Minimization**: Equivalent states (states producing identical outputs for all future inputs) are merged via **$k$-equivalence partitioning** to build the minimal equivalent machine.

### 3. FSM as Language Recognizers
When output is replaced by a set of **Accepting (Final) States ($F \subseteq Q$)**, the FSM acts as a **Language Recognizer** (Deterministic/Non-Deterministic Finite Automaton), accepting a string $w$ iff the machine ends in a state $q \in F$ (recognizing **Regular Languages**).

---

## 6. RTU Exam Important Questions (Unit 2)

1. Construct truth tables and verify **Logical Equivalences** using the **Algebra of Propositions**.
2. Convert a given propositional formula into **DNF, CNF, PDNF, and PCNF**.
3. Explain **Universal ($\forall$) and Existential ($\exists$) Quantifiers** and **2-Way Predicate Logic** with examples.
4. Explain **Finite State Machines** as **models of physical systems** and as **language recognizers**.
5. Define **Equivalence of Finite State Machines** and minimize a given state table.
