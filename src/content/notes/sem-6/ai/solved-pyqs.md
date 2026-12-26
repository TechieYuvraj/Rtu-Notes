---
title: "Solved PYQs"
subject: "AI"
semester: 6
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Principles of Artificial Intelligence (RTU Semester 6 — 6AID4-05 / 6CAI4-05, Code 6E7105) for April/May 2026, May 2025, and 2024."
topics:
  - "Intelligent Agents, Water Jug Problem & Uninformed Search (BFS, DFS)"
  - "Informed Search (A* Optimality, Hill Climbing, 8-Puzzle) & CSP (Map Coloring)"
  - "Adversarial Search (Minimax & Alpha-Beta Pruning)"
  - "Knowledge Representation (Propositional Logic, FOL, Unification, Resolution, Situation Calculus, Planning)"
  - "Uncertainty (Probability Theory, Bayes' Theorem, Bayesian Networks)"
  - "Machine Learning (Decision Trees, SVM, Neural Networks), NLP, Robotics & Expert Systems"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 6 Principles of Artificial Intelligence** (`6AID4-05` / `6CAI4-05`, Paper Code `6E7105`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. VI-Sem. (Main/Back) Examination, April/May 2026 (`6E7105`)

- **Course / Subject:** `6AID4-05` Principles of Artificial Intelligence (`CS, IT, AID, CAI, CCS, CIT, CSD, CSR`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What do you understand by Artificial Intelligence?
**Answer:**  
**Artificial Intelligence (AI)** is the branch of computer science concerned with designing systems capable of performing tasks that normally require human intelligence—such as reasoning, learning, perception, planning, and natural language understanding.

---

#### Q.2 What is an Intelligent Agent? Name any two.
**Answer:**  
An **Intelligent Agent** is an autonomous entity that perceives its environment through **sensors** and acts upon it through **actuators** to achieve its goals rationally.  
**Examples:** Simple Reflex Agent (e.g., thermostat) and Goal-Based / Learning Agent (e.g., autonomous self-driving car).

---

#### Q.3 What do you mean by Searching?
**Answer:**  
**Searching** is the systematic process of exploring a state space from an initial state through valid transitions/actions to find a sequence of steps leading to a desired **goal state**.

---

#### Q.4 What is Constraint Satisfaction Problem?
**Answer:**  
A **Constraint Satisfaction Problem (CSP)** consists of a set of **Variables** $X$, each with a **Domain** $D_i$ of allowed values, and a set of **Constraints** $C$ specifying allowable combinations of values (e.g., Map Coloring, Sudoku).

---

#### Q.5 Define and write a heuristic function.
**Answer:**  
A **heuristic function $h(n)$** estimates the cheapest cost of a path from node $n$ to a goal node, guiding informed search algorithms (like Greedy Best-First and A*) toward the goal.  
*Example:* Straight-line (Euclidean) distance or Manhattan distance $h(n) = |x_n - x_g| + |y_n - y_g|$ in grid pathfinding.

---

#### Q.6 What is Partial Order Planning?
**Answer:**  
**Partial-Order Planning (POP)** is a planning approach that searches through the space of plans rather than states, adding actions and ordering constraints only when strictly necessary (**least-commitment**), allowing independent actions to remain unordered.

---

#### Q.7 What is Propositional Logic?
**Answer:**  
**Propositional Logic** is a formal boolean logic system in which atomic propositions (statements that are either True or False) are combined using logical connectives ($\neg, \land, \lor, \rightarrow, \leftrightarrow$) to represent and infer facts.

---

#### Q.8 What do you mean by Situation Calculus?
**Answer:**  
**Situation Calculus** is a First-Order Logic formalism for representing dynamic worlds, where actions transform one **situation** $s$ into a new situation $\text{Result}(a, s)$, and **fluents** represent properties that can change across situations.

---

#### Q.9 What are different forms of Learning?
**Answer:**  
1. **Supervised Learning** (labeled input–output pairs)
2. **Unsupervised Learning** (unlabeled pattern discovery/clustering)
3. **Reinforcement Learning** (learning from rewards/penalties via trial and error)

---

#### Q.10 What is Natural Language Processing (NLP)?
**Answer:**  
**NLP** is a subfield of AI that enables computers to understand, interpret, translate, and generate human languages (text and speech) using techniques like tokenization, parsing, POS tagging, and transformers.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 What do you understand by AI Intelligent Agents? Explain Rule of AI agents with Example.
**Answer:**  
An **Intelligent Agent** maps a percept sequence to an action ($f: P^* \to A$) to maximize its performance measure (**PEAS**: Performance, Environment, Actuators, Sensors).

**Rules of AI Agents:**
1. **Perceive:** Must continuously observe the environment via sensors.
2. **Rationality:** Must choose the action expected to maximize performance given current percepts and prior knowledge.
3. **Autonomy:** Should learn and adapt from experience rather than relying solely on hardcoded rules.

*Example (Automated Vacuum Cleaner):* Sensors = dirt & bump sensors; Actuators = wheels & suction motor; Rule: `if Dirty -> Suck; else if Location == A -> Move Right; else Move Left`.

---

#### Q.2 Explain the Hill Climbing algorithm. Discuss its different variants and limitations.
**Answer:**  
**Hill Climbing** is a greedy local search algorithm that continuously moves in the direction of increasing heuristic value (like climbing uphill) until a peak is reached where no neighbor has a better value.

**Variants:**
1. **Simple Hill Climbing:** Moves to the *first* neighbor found that is better than the current state.
2. **Steepest-Ascent Hill Climbing:** Evaluates *all* neighbors and selects the one with the highest improvement.
3. **Stochastic Hill Climbing:** Randomly selects among uphill moves.
4. **Random-Restart Hill Climbing:** Restarts from random initial states to overcome local traps.

**Limitations:**
- **Local Maxima:** Peaks lower than the global maximum where all neighbors are worse.
- **Plateaus:** Flat regions where all neighbors have the same value (search wanders aimlessly).
- **Ridges:** Narrow sloping paths where single-step axis-aligned moves go downhill.

---

#### Q.3 Enumerate classical "Water Jug Problem". Describe the state space and solve it by giving its operation sequence.
**Answer:**  
**Problem:** Given two jugs of capacity **4 liters** and **3 liters** (no measuring markings) and an unlimited water supply, measure exactly **2 liters** in the 4-liter jug.

- **State Space:** Ordered pair $(x, y)$ where $x \in \{0,1,2,3,4\}$ (4L jug) and $y \in \{0,1,2,3\}$ (3L jug).
- **Initial State:** $(0, 0)$ | **Goal State:** $(2, y)$ (e.g., $(2, 0)$).
- **Operations:** Fill 4L, Fill 3L, Empty 4L, Empty 3L, Pour 3L$\to$4L, Pour 4L$\to$3L.

**Operation Sequence (6 Steps):**
1. $(0, 0) \xrightarrow{\text{Fill 3L}} (0, 3)$
2. $(0, 3) \xrightarrow{\text{Pour 3L}\to\text{4L}} (3, 0)$
3. $(3, 0) \xrightarrow{\text{Fill 3L}} (3, 3)$
4. $(3, 3) \xrightarrow{\text{Pour 3L}\to\text{4L until full}} (4, 2)$
5. $(4, 2) \xrightarrow{\text{Empty 4L}} (0, 2)$
6. $(0, 2) \xrightarrow{\text{Pour 3L}\to\text{4L}} \mathbf{(2, 0)}$ *(Goal reached!)*

---

#### Q.4 Explain Building a Knowledge Base using Propositional Logic and convert the given sentences.
**Answer:**  
A **Knowledge Base (KB)** in Propositional Logic stores domain facts and rules as propositional sentences, allowing an inference engine (`Modus Ponens`, `Resolution`) to derive new conclusions.

**Propositional Logic Translations:**
1. *"If the thief runs, the dog barks, else not"*  
   Let $R$: "thief runs", $B$: "dog barks":  
   $$(R \rightarrow B) \land (\neg R \rightarrow \neg B) \quad \text{or} \quad (R \leftrightarrow B)$$
2. *"Today is Sunday and nice weather, we go for walk"*  
   Let $S$: "Today is Sunday", $N$: "nice weather", $W$: "we go for walk":  
   $$(S \land N) \rightarrow W$$
3. *"Ram eats orange Biscuits"*  
   Let $E$: "Ram eats orange biscuits":  
   $$E$$
4. *"If Raihan buys mobile then colour is pink"*  
   Let $M$: "Raihan buys mobile", $P$: "colour is pink":  
   $$M \rightarrow P$$

---

#### Q.5 Explain the role of Probability Theory in handling uncertainty in Artificial Intelligence.
**Answer:**  
Real-world AI agents face **partial observability, noisy sensors, and non-deterministic actions**, making pure True/False logic insufficient. **Probability Theory** assigns a degree of belief $P(A) \in [0, 1]$ to propositions, enabling agents to:
- Quantify uncertainty via **Bayes' Theorem** and **Bayesian Networks**.
- Combine prior knowledge with noisy sensor evidence.
- Make rational choices under uncertainty by maximizing **Expected Utility** (Decision Theory).

---

#### Q.6 What is a Decision Tree? Explain the working of a Decision Tree.
**Answer:**  
A **Decision Tree** is a supervised ML model structured as an upside-down tree that classifies or predicts outcomes via sequential feature tests.
- **Working:**
  1. Start with the full dataset at the root node.
  2. Compute **Entropy** and **Information Gain** (or **Gini Impurity**) for every attribute.
  3. Split the dataset on the attribute with the **highest Information Gain**.
  4. Repeat recursively for each branch until nodes are pure (all same class) or stopping criteria are met, labeling leaves with class predictions.

---

#### Q.7 Explain different Phases of Natural Language Processing with suitable examples.
**Answer:**
1. **Lexical / Morphological Analysis:** Splits text into tokens and stems/lemmas (e.g., `"playing"` $\to$ `"play" + "-ing"`).
2. **Syntactic Analysis (Parsing):** Checks grammar and builds a parse tree (e.g., `"The cat sleeps"` $\to$ `NP + VP`).
3. **Semantic Analysis:** Extracts literal meaning and resolves word sense (e.g., `"bank"` = river bank vs. financial bank).
4. **Discourse Integration:** Resolves references across sentences (e.g., `"John arrived. He smiled."` $\to$ `"He"` = John).
5. **Pragmatic Analysis:** Interprets real-world intent and context (e.g., `"Can you open the window?"` = polite request, not a yes/no ability question).

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Describe Uninformed Search techniques. Explain BFS and DFS algorithms with examples and compare them.
**Answer:**  
**Uninformed (Blind) Search** explores the state space without any domain-specific heuristic knowledge—using only the problem definition.

1. **Breadth-First Search (BFS):** Uses a **FIFO Queue** to expand the shallowest unexpanded node level-by-level.
   - *Properties:* Complete (if finite branching $b$), **Optimal** (for uniform step cost), Time & Space $O(b^d)$.
2. **Depth-First Search (DFS):** Uses a **LIFO Stack** (or recursion) to expand the deepest node first until a dead end, then backtracks.
   - *Properties:* Not complete in infinite-depth spaces, **Not optimal**, Time $O(b^m)$, Space **$O(b \cdot m)$** (linear memory).

| Feature | BFS | DFS |
| :--- | :--- | :--- |
| **Data Structure** | Queue (FIFO) | Stack (LIFO) |
| **Completeness** | Complete | Incomplete (infinite loops) |
| **Optimality** | Optimal (unit cost) | Not optimal |
| **Space Complexity** | $O(b^d)$ (exponential) | $O(b \cdot m)$ (linear) |

---

#### Q.2 What do you mean by "Tile Problem"? Solve the given 8-puzzle problem.
**Answer:**  
The **8-Puzzle (Tile Problem)** is a $3 \times 3$ sliding-tile puzzle with 8 numbered tiles (`1–8`) and one blank space (`_`). A tile adjacent to the blank can slide into it.

- **Initial State:** `1 2 3 / _ 4 6 / 7 5 8`
- **Goal State:** `1 2 3 / 4 5 6 / 7 8 _`

**Optimal Solution (3 Moves using Manhattan Distance $h(n)$):**
1. **Move Blank Right** (slide `4` Left):  
   `1 2 3 / 4 _ 6 / 7 5 8` ($h = 2$)
2. **Move Blank Down** (slide `5` Up):  
   `1 2 3 / 4 5 6 / 7 _ 8` ($h = 1$)
3. **Move Blank Right** (slide `8` Left):  
   `1 2 3 / 4 5 6 / 7 8 _` ($h = 0$ — **Goal Reached!**)

---

#### Q.3 What is Theorem Proving in First Order Logic? Explain resolution, unification proofs with a suitable example.
**Answer:**  
**Theorem Proving in FOL** derives new logical conclusions from a Knowledge Base (KB) using inference rules like **Unification** and **Resolution (Proof by Refutation)**.
- **Unification (`UNIFY(p, q)`):** Finds a substitution $\theta$ that makes two FOL literals identical (e.g., $\text{UNIFY}(\text{Knows}(\text{John}, x), \text{Knows}(y, \text{Bill})) = \{x/\text{Bill}, y/\text{John}\}$).
- **Resolution:** Converts KB and $\neg\text{Goal}$ into **Conjunctive Normal Form (CNF)** (dropping quantifiers via Skolemization), then repeatedly resolves complementary literals ($P \lor Q$ and $\neg P \lor R \implies Q \lor R$) until an **empty clause ($\square$)** is derived.

*Example:* Given $\forall x\,(\text{Human}(x) \to \text{Mortal}(x))$ (CNF: $\neg\text{Human}(x) \lor \text{Mortal}(x)$) and $\text{Human}(\text{Socrates})$, negate goal $\neg\text{Mortal}(\text{Socrates})$. Unifying $\{x/\text{Socrates}\}$ resolves $\text{Mortal}(\text{Socrates})$ with $\neg\text{Mortal}(\text{Socrates})$ to produce $\square$ (**Proved!**).

---

#### Q.4 What is SVM? Explain its advantages, concept with diagram, and real-life applications.
**Answer:**  
A **Support Vector Machine (SVM)** is a supervised classifier that finds the **Maximum Marginal Hyperplane (MMH)** separating classes with the widest possible margin, defined by the closest points (**Support Vectors**). For non-linearly separable data, the **Kernel Trick** (RBF, Polynomial) maps inputs to higher-dimensional spaces.

```text
   Class + :  +   +  |<- margin ->|
                (+)  |    MMH     |  (-)   <-- Support Vectors
                     |<- margin ->|   -   - : Class -
```
- **Advantages:** Effective in high-dimensional spaces, memory-efficient (uses only support vectors), and robust against overfitting.
- **Applications:** Face detection, spam/text classification, bioinformatics (cancer/gene classification), and handwriting recognition.

---

#### Q.5 What do you understand by Robotics? Explain different Components of Expert System with example.
**Answer:**  
**Robotics** integrates AI perception, planning, and control with mechanical/electronic actuators to build physical machines capable of autonomous tasks in the real world.

**Components of an Expert System:**
1. **Knowledge Base:** Stores domain facts and `IF–THEN` heuristic rules from human experts.
2. **Inference Engine:** Applies Forward or Backward Chaining to derive conclusions from the Knowledge Base.
3. **Working Memory:** Stores current user inputs and intermediate facts for the active session.
4. **Explanation Facility:** Explains *why* a question is asked and *how* a conclusion was reached.
5. **User Interface & Knowledge Acquisition Module:** Allows non-experts to query the system and experts to update rules.
*Example:* **MYCIN** (diagnoses bacterial blood infections and recommends antibiotics).

---

## Paper 2: B.Tech. VI-Sem. (Main/Back) Exam. May 2025 (`6E7105`)

- **Course / Subject:** `6AID4-05` Principles of Artificial Intelligence (`CS, IT, AID, CAI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Define Rational Agent and Intelligent Agent.
**Answer:**  
- **Intelligent Agent:** Perceives its environment via sensors and acts via actuators.
- **Rational Agent:** Chooses the action that maximizes its expected performance measure given its percept history and built-in knowledge.

#### Q.2 What is the role of Heuristic function in informed search?
**Answer:**  
A heuristic function $h(n)$ estimates the remaining cost from node $n$ to the goal, pruning unpromising paths and dramatically speeding up search compared to blind search.

#### Q.3 List the three main components of a Constraint satisfaction problem.
**Answer:**  
1. **Variables** ($X_1, \dots, X_n$), 2. **Domains** ($D_1, \dots, D_n$), 3. **Constraints** ($C_1, \dots, C_m$).

#### Q.4 What is rule based knowledge base?
**Answer:**  
A knowledge base storing domain expertise as modular **`IF <condition> THEN <action/conclusion>`** production rules.

#### Q.5 Construct a truth table for $(p \to q) \to (q \to p)$.
**Answer:**

| $p$ | $q$ | $p \to q$ | $q \to p$ | $(p \to q) \to (q \to p)$ |
| :-: | :-: | :-: | :-: | :-: |
| T | T | T | T | **T** |
| T | F | F | T | **T** |
| F | T | T | F | **F** |
| F | F | T | T | **T** |

#### Q.6 What are support vectors in SVM?
**Answer:**  
**Support vectors** are the critical training data points lying closest to the separating hyperplane; they define the margin boundaries and determine the position of the MMH.

#### Q.7 What are Neural Networks?
**Answer:**  
Computing models composed of interconnected layers of artificial neurons with learnable weights that recognize patterns and approximate non-linear functions.

#### Q.8 Define Universal and Existential quantifiers in FOL with examples.
**Answer:**
- **Universal ($\forall x$):** Holds for *all* objects ($\forall x\,\text{Cat}(x) \to \text{Mammal}(x)$).
- **Existential ($\exists x$):** Holds for *at least one* object ($\exists x\,\text{Student}(x) \land \text{Smart}(x)$).

#### Q.9 What is initial and goal state in water jug problem?
**Answer:**  
For 4L and 3L jugs measuring 2L: **Initial State:** `(0, 0)` (both empty); **Goal State:** `(2, y)` (2 liters in the 4L jug, e.g., `(2, 0)`).

#### Q.10 Define uncertainty and list the causes of uncertainty.
**Answer:**  
**Uncertainty** occurs when an agent cannot determine the exact state of the world with 100% certainty. **Causes:** Partial observability, noisy sensors, incomplete domain knowledge, and non-deterministic actions.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain the differences between Breadth First Search and Depth First Search algorithms with the help of an example.
*(See Paper 1, Part C, Q.1 above.)*

#### Q.2 Compare forward chaining and backward chaining used in expert systems.
**Answer:**

| Feature | Forward Chaining | Backward Chaining |
| :--- | :--- | :--- |
| **Direction** | **Data-driven** (facts $\to$ new conclusions) | **Goal-driven** (hypothesis $\to$ supporting facts) |
| **Starting Point** | Known initial facts in Working Memory | Target goal/query to prove |
| **Best Suited For** | Monitoring, planning, control systems | Diagnosis, troubleshooting, theorem proving |
| **Efficiency** | May derive many irrelevant facts | Explores only goal-relevant rules |

#### Q.3 State Bayes' theorem and explain its significance in probability estimation.
**Answer:**  
$$P(H \mid E) = \frac{P(E \mid H)\, P(H)}{P(E)}$$
where $P(H \mid E)$ is **Posterior probability**, $P(E \mid H)$ is **Likelihood**, $P(H)$ is **Prior**, and $P(E)$ is **Evidence**.  
**Significance:** Allows AI systems to dynamically update belief in a hypothesis $H$ as new noisy evidence $E$ arrives (e.g., medical diagnosis: computing $P(\text{Disease} \mid \text{Positive Test})$).

#### Q.4 What is Robotics? Mention two real-world applications of robots.
**Answer:**  
**Robotics** combines AI, sensors, and mechanical actuators to build autonomous physical machines.  
**Applications:** (1) **Autonomous Mobile Robots** in warehouse logistics (e.g., Amazon fulfillment), (2) **Surgical Robots** (e.g., Da Vinci system) and autonomous vehicles.

#### Q.5 What is Market Basket analysis and how it is used in recommendation systems?
**Answer:**  
**Market Basket Analysis** uses association-rule mining (Apriori / FP-Growth) on transaction logs to find items frequently bought together (measured by *Support*, *Confidence*, and *Lift*). Recommendation systems use these rules to suggest complementary products (*"Customers who bought X also bought Y"*).

#### Q.6 Explain constants, variables, predicates, and functions in FOL. Convert `"all humans are mortal"`.
**Answer:**
- **Constants:** Specific objects (`Tom`, `2`).
- **Variables:** Placeholders ranging over objects (`x`, `y`).
- **Predicates:** Relations/properties returning True/False (`Human(x)`).
- **Functions:** Mappings returning an object (`FatherOf(x)`).
- **FOL Translation of `"all humans are mortal"`:**  
  $$\forall x\,\big(\text{Human}(x) \rightarrow \text{Mortal}(x)\big)$$

#### Q.7 Solve the $3 \times 3$ sliding puzzle (`Initial: 1 2 3 / 8 _ 4 / 7 6 5`, `Goal: 1 2 3 / 4 5 6 / 7 8 _`).
**Analysis & Parity Proof:**  
Count **inversions** (pairs $(a, b)$ with $a > b$ appearing before $b$, ignoring blank `_`):
- **Initial State `[1, 2, 3, 8, 4, 7, 6, 5]`:**  
  Pairs out of order: `(8,4), (8,7), (8,6), (8,5), (7,6), (7,5), (6,5)` $\implies$ **7 inversions (Odd)**.
- **Goal State `[1, 2, 3, 4, 5, 6, 7, 8]`:**  
  **0 inversions (Even)**.

Because every legal horizontal/vertical slide in a $3 \times 3$ 8-puzzle preserves the **parity** (even/odd) of the inversion count, **no sequence of moves can transform an odd-inversion state into an even-inversion state**. Thus, the puzzle as printed is **unsolvable**. *(If the goal state were the standard spiral `1 2 3 / 8 _ 4 / 7 6 5`, it is already solved; if initial were `1 2 3 / 4 8 _ / 7 6 5`, A* solves it via Manhattan distance.)*

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Write the algorithm for A* search. Explain how A* is more effective than Greedy Best-First Search.
**Answer:**  
**A\* Search** evaluates nodes using $f(n) = g(n) + h(n)$, where $g(n)$ is actual path cost from start to $n$ and $h(n)$ is estimated cost to goal:
1. Push `start` into a priority queue ordered by lowest $f(n)$.
2. Pop node $n$ with smallest $f(n)$. If $n$ is Goal, return path.
3. Expand neighbors $n'$, update $g(n') = g(n) + c(n, n')$, compute $f(n') = g(n') + h(n')$, and push/update in queue.

**Why A* is more effective than Greedy Best-First Search:**  
Greedy Best-First uses only $f(n) = h(n)$, ignoring path cost already spent $g(n)$—so it can get trapped in loops or return suboptimal paths. A* balances $g(n) + h(n)$: when $h(n)$ is **admissible** ($h(n) \le h^*(n)$), A* is **both complete and guaranteed optimal**.

#### Q.2 Explain Supervised and Unsupervised Learning with differences, examples, advantages, and limitations.
**Answer:**
- **Supervised Learning:** Learns from labeled $(x, y)$ pairs (e.g., Email Spam Detection, House Price Regression). *Advantage:* High accuracy, clear evaluation. *Limitation:* Expensive labeled data.
- **Unsupervised Learning:** Discovers hidden structure in unlabeled data (e.g., K-Means Customer Segmentation, PCA). *Advantage:* No labeling cost. *Limitation:* Harder to evaluate objectively.

#### Q.3 Apply Minimax and Alpha-Beta Pruning to the given game tree.
**Tree:** Root `A` (Max) $\to$ `B` (Min), `C` (Min). `B` $\to$ `D(H=-1, I=4)`, `E(J=2, K=6)`. `C` $\to$ `F(L=-3, M=-5)`, `G(N=0, O=7)`.

**1. Minimax Evaluation (All 8 terminal nodes evaluated):**
- $D = \max(-1, 4) = 4$, $E = \max(2, 6) = 6 \implies B = \min(4, 6) = \mathbf{4}$.
- $F = \max(-3, -5) = -3$, $G = \max(0, 7) = 7 \implies C = \min(-3, 7) = \mathbf{-3}$.
- $A = \max(4, -3) = \mathbf{4}$.

**2. Alpha-Beta Pruning (Left-to-Right):**
- Evaluates `H(-1), I(4)` $\implies D = 4$, `B` sets $\beta = 4$.
- Evaluates `J(2), K(6)` $\implies E = 6 \implies B = 4$. Root `A` sets **$\alpha = 4$**.
- Moves to `C` ($\alpha = 4, \beta = +\infty$): evaluates `L(-3), M(-5)` $\implies F = -3$.
- `C` (Min) updates **$\beta = \min(+\infty, -3) = -3$**.
- Since **$\beta (-3) \le \alpha (4)$**, **cutoff occurs!** Subtree **`G` (nodes `N` and `O`) is PRUNED**.

**Comparison:** Minimax evaluates **8** leaf nodes; Alpha-Beta evaluates only **6** leaf nodes (saving 25% of leaf evaluations while guaranteeing the exact same optimal value `4`).

#### Q.4 Explain the steps involved in Natural Language Processing (NLP) with examples.
*(See Paper 1 Part B Q.7 above, covering Tokenization, POS Tagging, Named Entity Recognition (`"Apple"` = ORG, `"London"` = LOC), and Sentiment Analysis in real-world customer-review pipelines.)*

#### Q.5 Theorem Proving in FOL: Prove `Pet(Tom)`
**Given KB:**
1. $\forall x\,(\text{Cat}(x) \to \text{Animal}(x))$
2. $\forall x\,(\text{Animal}(x) \to \text{Living}(x))$
3. $\forall x\,(\text{Living}(x) \land \text{Friendly}(x) \to \text{Pet}(x))$
4. $\text{Cat}(\text{Tom})$
5. $\text{Friendly}(\text{Tom})$

**Proof (Forward Chaining / Modus Ponens with Unification $\{x/\text{Tom}\}$):**
1. From (1) and (4) with $\{x/\text{Tom}\}$: $\text{Cat}(\text{Tom}) \to \text{Animal}(\text{Tom}) \implies \mathbf{\text{Animal}(\text{Tom})}$.
2. From (2) and $\text{Animal}(\text{Tom})$ with $\{x/\text{Tom}\}$: $\text{Animal}(\text{Tom}) \to \text{Living}(\text{Tom}) \implies \mathbf{\text{Living}(\text{Tom})}$.
3. Combine $\text{Living}(\text{Tom})$ and (5) $\text{Friendly}(\text{Tom})$: $\text{Living}(\text{Tom}) \land \text{Friendly}(\text{Tom})$.
4. From (3) with $\{x/\text{Tom}\}$: $\mathbf{\text{Pet}(\text{Tom})}$. $\blacksquare$

---

## Paper 3: B.Tech. VI-Sem. (Main/Back) Exam. 2024 (`6E7105`)

- **Course / Subject:** `6CAI4-05` Principles of Artificial Intelligence (`CS, IT, AID, CAI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Define atomic sentence and complex sentence.
**Answer:**  
An **atomic sentence** is an indivisible proposition or predicate (e.g., `Sunny`, `Cat(Tom)`). A **complex sentence** combines atomic sentences using logical connectives ($\neg, \land, \lor, \to, \leftrightarrow$).

#### Q.2 Define the terms 'syntax' and 'semantics'.
**Answer:**  
**Syntax** defines the formal grammatical rules for constructing valid sentences; **Semantics** defines the truth/meaning of those sentences in possible worlds.

#### Q.3 What are the different types of machine learning?
**Answer:**  
Supervised Learning, Unsupervised Learning, Semi-Supervised Learning, and Reinforcement Learning.

#### Q.4 What is an expert system?
**Answer:**  
An AI program that emulates the decision-making ability of a human domain expert using a Knowledge Base and Inference Engine (e.g., MYCIN).

#### Q.5 What is the need for probability theory in uncertainty?
**Answer:**  
It enables AI agents to reason mathematically with incomplete, noisy, or non-deterministic information by assigning degrees of belief in $[0, 1]$.

#### Q.6 Define Modus Ponens rule in propositional logic.
**Answer:**  
If $P \to Q$ is True and $P$ is True, we can infer that $Q$ is True: $\frac{P \to Q,\; P}{\therefore\; Q}$.

#### Q.7 What is heuristic function?
**Answer:**  
A function $h(n)$ estimating the cost of the cheapest path from state $n$ to a goal state.

#### Q.8 Define supervised and unsupervised learning.
**Answer:**  
**Supervised:** Learns from labeled $(x, y)$ pairs. **Unsupervised:** Finds hidden patterns/clusters in unlabeled data.

#### Q.9 What is the main condition required for alpha-beta pruning?
**Answer:**  
Prune a branch whenever **$\alpha \ge \beta$** (where $\alpha$ is the best value for MAX so far, and $\beta$ is the best value for MIN so far).

#### Q.10 Define Neural Networks.
**Answer:**  
Interconnected networks of artificial neurons with adjustable weights that learn complex mappings from data.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 What are Quantifiers? Discuss about different types of quantifiers.
**Answer:**  
Quantifiers specify how many objects in a domain satisfy a predicate in FOL:
1. **Universal Quantifier ($\forall x$):** Means "for all $x$" (usually paired with $\to$).
2. **Existential Quantifier ($\exists x$):** Means "there exists at least one $x$" (usually paired with $\land$).

#### Q.2 Differentiate propositional logic from first-order logic.
**Answer:**
- **Propositional Logic:** Represents atomic facts (`P, Q`) with no internal structure, objects, or quantifiers.
- **First-Order Logic (FOL):** Models objects, relations/predicates, functions, and quantifiers ($\forall, \exists$), giving far greater expressive power.

#### Q.3 What reasoning direction is a more suitable heuristic in the game of chess: forward or backward? Justify your answer.
**Answer:**  
**Forward reasoning** (from current board state toward future states) is more suitable in chess.  
*Justification:* In chess, there is a **single known initial board state**, whereas the number of possible **goal (checkmate) states is enormous** and unpredictable. Expanding backward from millions of arbitrary checkmate configurations is intractable compared to searching forward from the current board with alpha-beta pruning.

#### Q.4 Explain Bayesian networks with examples.
**Answer:**  
A **Bayesian Network (Belief Network)** is a Directed Acyclic Graph (DAG) representing joint probability distributions via conditional dependencies:
- **Nodes** = Random variables; **Edges** = Direct causal influence; each node holds a **Conditional Probability Table (CPT)**.
- *Example (Alarm Network):* `Burglary` and `Earthquake` $\to$ `Alarm` $\to$ `JohnCalls` and `MaryCalls`.

#### Q.5 Write short note on artificial neural networks.
**Answer:**  
An **ANN** consists of an Input Layer, Hidden Layer(s), and an Output Layer. Each neuron computes $y = \sigma(\sum w_i x_i + b)$ and learns optimal weights via **Backpropagation** and Gradient Descent.

#### Q.6 Explain Bayesian network and conditional independence with example.
**Answer:**  
In a Bayesian Network, a node is **conditionally independent** of its non-descendants given its parents (Markov property):
$$P(X_1, \dots, X_n) = \prod_{i=1}^n P(X_i \mid \text{Parents}(X_i))$$
*Example:* In `Alarm -> JohnCalls` and `Alarm -> MaryCalls`, once we know whether `Alarm` rang, `JohnCalls` and `MaryCalls` are conditionally independent.

#### Q.7 Minimax & Alpha-Beta Pruning on Game Tree
**Leaves (4 Min subtrees under Max root):**
- Subtree 1 (Min): `[3, 10, 5, 4]` $\implies \min = \mathbf{3}$
- Subtree 2 (Min): `[15, 6, 2, 1]` $\implies \min = \mathbf{1}$
- Subtree 3 (Min): `[6, 2, 8, 5]` $\implies \min = \mathbf{2}$
- Subtree 4 (Min): `[11, 5, 7, 6]` $\implies \min = \mathbf{5}$
- **Root (Max) Minimax Value:** $\max(3, 1, 2, 5) = \mathbf{5}$.

**(b) Alpha-Beta Pruning (Left-to-Right):**
1. Subtree 1: Evaluates `3, 10, 5, 4` $\to$ Min $= 3$. Root sets **$\alpha = 3$**.
2. Subtree 2: Evaluates `15`, `6`, `2` ($\beta = 2 \le \alpha = 3$) $\implies$ **Prunes `1`**.
3. Subtree 3: Evaluates `6`, `2` ($\beta = 2 \le \alpha = 3$) $\implies$ **Prunes `8` and `5`**.
4. Subtree 4: Evaluates `11, 5, 7, 6` $\to$ Min $= 5$. Root updates $\alpha = \mathbf{5}$.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain the A* search algorithm and give the proof of optimality of A*.
*(See Paper 2, Part C, Q.1 for algorithm.)*  
**Proof of Optimality (Admissible $h(n)$):**  
Suppose A* selects a suboptimal goal $G_2$ with $f(G_2) = g(G_2) > C^*$ (where $C^*$ is the optimal cost to goal $G^*$). Consider any unexpanded node $n$ on the optimal path to $G^*$ currently in the priority queue. Because $h$ is admissible ($h(n) \le h^*(n)$):
$$f(n) = g(n) + h(n) \le g(n) + h^*(n) = C^* < g(G_2) = f(G_2)$$
Since $f(n) < f(G_2)$, A* would have popped $n$ before $G_2$—a contradiction! Hence A* always returns an optimal path. $\blacksquare$

#### Q.2 Define CSP, its elements, and formulate Map Coloring as a CSP.
**Answer:**  
A **CSP** is defined by Variables $X$, Domains $D$, and Constraints $C$.  
**Map Coloring (Australia: `WA, NT, Q, NSW, V, SA, T`):**
- **Variables:** $\{WA, NT, Q, NSW, V, SA, T\}$
- **Domains:** $D_i = \{\text{Red}, \text{Green}, \text{Blue}\}$
- **Constraints:** Adjacent regions must have different colors ($SA \neq WA,\; SA \neq NT,\; SA \neq Q,\; SA \neq NSW,\; SA \neq V,\; WA \neq NT$, etc.).

#### Q.3 Enumerate classical water Jug problem, state space, and solution sequence.
*(See Paper 1, Part B, Q.3 above.)*

#### Q.4 What is NLP? Explain steps followed and issues in NLP.
*(See Paper 1, Part B, Q.7 for the 5 steps.)*  
**Major Issues in NLP:** Lexical/syntactic ambiguity (*"I saw the man with the telescope"*), sarcasm/idioms, context dependence, out-of-vocabulary words, and low-resource languages.

#### Q.5 Explain in detail the differences between supervised and unsupervised learning with examples.
*(See Paper 2, Part C, Q.2 above.)*
