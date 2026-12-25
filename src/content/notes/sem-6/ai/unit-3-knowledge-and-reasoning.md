---
title: "Unit 3: Knowledge and Reasoning"
subject: "AI"
semester: 6
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (6IT4-05) Artificial Intelligence Unit 3 notes: Propositional Logic, First-Order Logic, Situation Calculus, Theorem Proving (Unification, Skolemization, Resolution), Planning & Partial Order Planning (POP), Probability, and Bayesian Networks."
topics:
  - "Knowledge Base, Propositional Logic & Resolution"
  - "First-Order Logic (FOL) & Situation Calculus"
  - "Theorem Proving in FOL (Unification, Chaining & Resolution)"
  - "Classical Planning & Partial Order Planning (POP)"
  - "Probability, Bayes' Theorem & Bayesian Networks"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 3: Knowledge, Reasoning & Planning Under Uncertainty

> **RTU Syllabus (`6IT4-05: Artificial Intelligence` - SN 4, 07 Hours):**  
> *Knowledge and Reasoning: Building a Knowledge Base: Propositional logic, first order logic, situation calculus. Theorem Proving in First Order Logic. Planning, partial order planning. Uncertain Knowledge and Reasoning, Probabilities, Bayesian Networks.*

---

## 1. Building a Knowledge Base & Propositional Logic

A **Knowledge-Based Agent** maintains a **Knowledge Base (KB)** — a set of sentences in a formal representation language — and uses an **Inference Engine** to derive new conclusions (`TELL` new facts, `ASK` queries).

- **Entailment ($KB \models \alpha$):** Sentence $\alpha$ is true in every model (world) where $KB$ is true.
- **Soundness:** Inference algorithm derives only entailed sentences.
- **Completeness:** Inference algorithm can derive *all* entailed sentences.

### 1.1 Propositional Logic (PL)
Deals with **propositions** (atomic statements that are either `True` or `False`) combined using logical connectives:
- **Negation ($\neg P$)**, **Conjunction ($P \land Q$)**, **Disjunction ($P \lor Q$)**
- **Implication ($P \implies Q \equiv \neg P \lor Q$)**, **Biconditional ($P \iff Q \equiv (P \implies Q) \land (Q \implies P)$)**

### 1.2 Inference & Resolution in Propositional Logic
- **Modus Ponens:** From $\alpha \implies \beta$ and $\alpha$, infer $\beta$.
- **Resolution Rule (for Clauses in CNF):**
  $$\frac{l_1 \lor \dots \lor l_k \lor m, \qquad \neg m \lor n_1 \lor \dots \lor n_j}{l_1 \lor \dots \lor l_k \lor n_1 \lor \dots \lor n_j}$$
- **Proof by Refutation:** To prove $KB \models \alpha$, convert $KB \land \neg \alpha$ into **Conjunctive Normal Form (CNF)** and repeatedly apply resolution until the **empty clause ($\square$)** (contradiction) is derived.

---

## 2. First-Order Logic (FOL) & Situation Calculus

Propositional logic cannot concisely express general rules over objects (e.g., "all humans are mortal"). **First-Order Logic (FOL)** models the world in terms of **Objects, Relations, and Functions**.

### 2.1 Syntax of FOL
- **Constants:** Specific objects (e.g., `John`, `2`, `RTU`).
- **Variables:** Placeholders ($x, y, z$).
- **Predicates:** Relations/properties returning True/False (e.g., $\text{Brother}(x, y)$, $\text{Mortal}(x)$).
- **Functions:** Return an object (e.g., $\text{FatherOf}(x)$).
- **Quantifiers:**
  - **Universal ($\forall x$):** "For all $x$" — typically paired with $\implies$: $\forall x \; (\text{Human}(x) \implies \text{Mortal}(x))$.
  - **Existential ($\exists x$):** "There exists at least one $x$" — typically paired with $\land$: $\exists x \; (\text{Student}(x) \land \text{Smart}(x))$.

### 2.2 Situation Calculus
**Situation Calculus** is a dialect of FOL used to represent **actions and dynamic (changing) worlds**:
- **Situations ($s$):** Discrete states of the world; $S_0$ is the initial situation, and $\text{Result}(a, s)$ denotes the situation after performing action $a$ in situation $s$.
- **Fluents:** Predicates/functions whose truth value varies across situations (situation $s$ is the last argument, e.g., $\text{Holding}(x, s)$).
- **Possibility (Precondition) Axioms:** When an action is legal, e.g., $\text{At}(Agent, x, s) \land \text{At}(Gold, x, s) \implies \text{Poss}(\text{Grab}(Gold), s)$.
- **Successor-State Axioms (Solving the Frame Problem):** Specify that a fluent is true in $\text{Result}(a, s)$ **iff** action $a$ made it true, OR it was already true in $s$ and $a$ did not make it false:
  $$\text{Poss}(a, s) \implies \Big( \text{Holding}(x, \text{Result}(a, s)) \iff \big(a = \text{Grab}(x) \lor (\text{Holding}(x, s) \land a \neq \text{Release}(x))\big) \Big)$$

---

## 3. Theorem Proving in First-Order Logic

### 3.1 Unification
**Unification** finds a substitution $\theta = \{v_1/t_1, v_2/t_2, \dots\}$ (**Most General Unifier — MGU**) that makes two FOL expressions identical:
- *Example:* $\text{Unify}(\text{Knows}(\text{John}, x), \text{Knows}(y, \text{Bill})) = \{y/\text{John}, x/\text{Bill}\}$.
- Variables must be standardized apart if two clauses share variable names.

### 3.2 Forward Chaining vs. Backward Chaining
- **Forward Chaining (Data-Driven):** Starts from known facts in $KB$, applies Modus Ponens to derive new facts until the goal is reached.
- **Backward Chaining (Goal-Driven):** Starts from the query/goal, works backward through rules to find supporting known facts (used in **Prolog**).

### 3.3 Resolution in FOL (Step-by-Step Conversion to CNF)
To prove $KB \models \alpha$ by refutation ($KB \land \neg \alpha \vdash \square$):
1. **Eliminate implications:** Replace $A \implies B$ with $\neg A \lor B$.
2. **Move $\neg$ inward:** Apply De Morgan's laws and $\neg \forall x \, P(x) \equiv \exists x \, \neg P(x)$, $\neg \exists x \, P(x) \equiv \forall x \, \neg P(x)$.
3. **Standardize variables:** Rename bound variables so each quantifier uses a unique variable.
4. **Skolemization:** Eliminate $\exists$ quantifiers:
   - If $\exists y$ is not inside any $\forall$, replace $y$ with a fresh **Skolem constant** $C$.
   - If $\exists y$ is inside $\forall x_1, \dots, \forall x_k$, replace $y$ with a **Skolem function** $F(x_1, \dots, x_k)$.
5. **Drop $\forall$ quantifiers** (all remaining variables are implicitly universally quantified) and **distribute $\lor$ over $\land$** to obtain CNF clauses.
6. **Apply Binary Resolution + Unification** until $\square$ is derived.

---

## 4. Planning & Partial Order Planning (POP)

### 4.1 Classical Planning (STRIPS Representation)
A planning problem consists of:
- **Initial State** (conjunction of positive ground literals).
- **Goal State** (conjunction of literals to achieve).
- **Action Schemas (Operators):** Defined by:
  - **Precondition:** Literals that must be true before executing the action.
  - **Effect (Add & Delete lists):** Positive literals added and negative literals deleted from the state.

### 4.2 Partial Order Planning (POP)
Unlike Total-Order (state-space) planners that commit to a strict sequence of actions from start to finish, **Partial Order Planning (Plan-Space Search)** follows the **least-commitment principle**: it only orders actions when strictly necessary.

A **Partial Plan** has 4 components:
1. **Steps (Actions):** Including dummy actions `Start` (no preconditions, effects = initial state) and `Finish` (preconditions = goal state, no effects).
2. **Ordering Constraints ($A \prec B$):** Action $A$ must execute before action $B$ (cycles are forbidden).
3. **Causal Links ($A \xrightarrow{p} B$):** Action $A$ achieves precondition $p$ for action $B$.
4. **Open Preconditions:** Preconditions of steps not yet supported by any causal link.

#### Resolving Threats (Clobbering)
A step $C$ **threatens** a causal link $A \xrightarrow{p} B$ if $C$ has effect $\neg p$ and can possibly occur between $A$ and $B$. Resolved by:
- **Promotion:** Force $C$ after $B$ ($B \prec C$).
- **Demotion:** Force $C$ before $A$ ($C \prec A$).

---

## 5. Uncertain Knowledge, Probability & Bayesian Networks

Agents often face **partial observability** and **non-determinism**, requiring **Probabilistic Reasoning**.

### 5.1 Probability Basics & Bayes' Theorem
- **Axioms:** $0 \le P(A) \le 1$, $P(\text{True}) = 1$, $P(A \lor B) = P(A) + P(B) - P(A \land B)$.
- **Conditional Probability:** $P(A \mid B) = \frac{P(A \land B)}{P(B)}$ (for $P(B) > 0$).
- **Bayes' Theorem:** Updates prior belief $P(H)$ given evidence $E$:
  $$P(H \mid E) = \frac{P(E \mid H) \cdot P(H)}{P(E)}$$
- **Conditional Independence:** $A$ and $B$ are conditionally independent given $C$ iff $P(A, B \mid C) = P(A \mid C) P(B \mid C)$.

### 5.2 Bayesian Networks (Belief Networks)
A **Bayesian Network** is a compact graphical representation of a full joint probability distribution:
1. **Structure:** A **Directed Acyclic Graph (DAG)** where nodes represent random variables and directed edges $X \to Y$ represent direct causal/probabilistic influence ($X$ is a parent of $Y$).
2. **Parameters:** Each node $X_i$ has a **Conditional Probability Table (CPT)** quantifying $P(X_i \mid \text{Parents}(X_i))$.

#### Full Joint Distribution Semantics
Using conditional independence, the joint probability of any assignment $(x_1, \dots, x_n)$ is simply:
$$P(X_1 = x_1, \dots, X_n = x_n) = \prod_{i=1}^{n} P\big(x_i \mid \text{Parents}(X_i)\big)$$
*(For $n$ binary variables with at most $k$ parents per node, space drops from $O(2^n)$ to $O(n \cdot 2^k)$!)*

#### Classic Example: Burglary-Earthquake-Alarm Network
```
  [Burglary (B)]       [Earthquake (E)]
         \                   /
          ▼                 ▼
              [Alarm (A)]
             /           \
            ▼             ▼
    [JohnCalls (J)]   [MaryCalls (M)]
```
The joint probability that the alarm sounds, both John and Mary call, with neither burglary nor earthquake is:
$$P(J, M, A, \neg B, \neg E) = P(J \mid A) \cdot P(M \mid A) \cdot P(A \mid \neg B, \neg E) \cdot P(\neg B) \cdot P(\neg E)$$

#### Inference in Bayesian Networks
- **Exact Inference:** Enumeration, **Variable Elimination** (reusing intermediate factors via dynamic programming).
- **Approximate Inference:** **Direct Sampling**, **Rejection Sampling**, **Likelihood Weighting**, and **Gibbs Sampling (MCMC)**.

---

## 6. RTU Exam Practice Questions

1. **Short Answer:** Differentiate between Propositional Logic and First-Order Logic. What is Entailment?
2. **Long Answer:** Explain **Situation Calculus** and show how **Successor-State Axioms** solve the Frame Problem.
3. **Long Answer:** Explain **Resolution in First-Order Logic** including Unification and Skolemization with an example proof by refutation.
4. **Medium Answer:** What is **Partial Order Planning (POP)**? Explain causal links, open preconditions, and threat resolution (promotion and demotion).
5. **Long Answer:** Define a **Bayesian Network**. State its full joint probability formula, illustrate with the Alarm-Burglary network, and briefly compare exact vs. approximate inference.
