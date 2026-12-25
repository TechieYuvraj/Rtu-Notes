---
title: "Unit 1: AI and Intelligent agent"
subject: "AI"
semester: 6
year: 3
unitNumber: 1
description: "Complete RTU B.Tech (6IT4-05) Artificial Intelligence Unit 1 notes: Approaches to AI, Intelligent Agents (PEAS & Types), Uninformed Search (BFS, DFS, IDDFS, Bidirectional), Hill Climbing, Informed Search (Greedy, A*, AO*), and Constraint Satisfaction Problems (CSP)."
topics:
  - "Approaches to AI & Intelligent Agents (PEAS & Agent Types)"
  - "Problem Solving by Searching"
  - "Uninformed Search (BFS, DFS, IDDFS, Bidirectional)"
  - "Hill Climbing & Local Search Issues"
  - "Informed Search: Heuristics, Greedy, A* & AO*"
  - "Constraint Satisfaction Problems (CSP)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 1: Introduction to AI and Intelligent Agents

> **RTU Syllabus (`6IT4-05: Artificial Intelligence` - SN 2):**  
> *Introduction to AI and Intelligent agent: Different Approach of AI, Problem Solving: Solving Problems by Searching, Uninformed search, BFS, DFS, Iterative deepening, Bi directional search, Hill climbing, Informed search techniques: heuristic, Greedy search, A\* search, AO\* search, constraint satisfaction problems.*

---

## 1. Approaches to AI & Intelligent Agents

### 1.1 Four Approaches to Artificial Intelligence
Russell and Norvig categorize AI along two dimensions (**Thought vs. Behavior** and **Human-like vs. Rational**):

| | **Human-like** | **Rational (Ideal)** |
| :--- | :--- | :--- |
| **Thinking** | **Thinking Humanly** (Cognitive Modeling: simulating human thought processes) | **Thinking Rationally** (Laws of Thought: formal logic & inference) |
| **Acting** | **Acting Humanly** (Turing Test: NLP, knowledge representation, reasoning, ML) | **Acting Rationally** (Rational Agent: choosing actions that maximize expected performance) |

### 1.2 Intelligent Agents & PEAS
An **Agent** perceives its environment through **sensors** and acts upon it through **actuators**:
$$\text{Agent} = \text{Architecture} + \text{Agent Program}$$
- **Rational Agent:** Selects an action that maximizes its expected **performance measure** given its percept sequence and built-in knowledge.
- **PEAS Description** (example: *Automated Taxi*):
  - **P (Performance Measure):** Safe, fast, legal, comfortable trip, maximize profits.
  - **E (Environment):** Roads, traffic, pedestrians, weather, customers.
  - **A (Actuators):** Steering, accelerator, brake, signal, horn, display.
  - **S (Sensors):** Cameras, LiDAR, radar, GPS, speedometer, odometer.

### 1.3 Types of Intelligent Agents
1. **Simple Reflex Agent:** Acts solely on the current percept using condition-action (`if-then`) rules. Works only in **fully observable** environments.
2. **Model-Based Reflex Agent:** Maintains an internal **state** tracking unobservable parts of the world.
3. **Goal-Based Agent:** Uses goal information plus a world model to choose actions that reach a desired goal (uses search/planning).
4. **Utility-Based Agent:** Uses a **utility function** mapping states to real numbers to measure *how desirable* a state is (handles conflicting goals and uncertainty).
5. **Learning Agent:** Improves performance over time using a **Critic** (feedback), **Learning Element**, **Performance Element**, and **Problem Generator**.

### 1.4 Task Environment Properties
- **Fully vs. Partially Observable** | **Deterministic vs. Stochastic**
- **Episodic vs. Sequential** | **Static vs. Dynamic**
- **Discrete vs. Continuous** | **Single-Agent vs. Multi-Agent**

---

## 2. Problem Solving by Searching

A search problem is formally defined by 5 components:
1. **Initial State** ($S_0$)
2. **Actions** ($\text{Actions}(s)$)
3. **Transition Model** ($\text{Result}(s, a) \to s'$)
4. **Goal Test** (checks if state $s$ is a goal)
5. **Path Cost** (sum of step costs $c(s, a, s')$)

### Search Evaluation Metrics
Let $b$ = branching factor, $d$ = depth of shallowest goal, $m$ = maximum depth of state space:
- **Completeness:** Guaranteed to find a solution if one exists?
- **Optimality:** Guaranteed to find the lowest-cost solution?
- **Time Complexity:** Number of nodes generated.
- **Space Complexity:** Maximum number of nodes stored in memory.

---

## 3. Uninformed (Blind) Search Strategies

Uninformed search has **no domain-specific heuristic**—only the problem definition.

### 3.1 Breadth-First Search (BFS)
- Explores nodes level by level using a **FIFO Queue**.
- **Complete:** Yes (if $b$ is finite).
- **Optimal:** Yes (if all step costs are equal / unit cost).
- **Time & Space:** $O(b^d)$ — **memory is the main bottleneck**.

### 3.2 Depth-First Search (DFS)
- Expands the deepest unexpanded node using a **LIFO Stack** (or recursion).
- **Complete:** No (fails in infinite-depth spaces or graphs with cycles without visited tracking).
- **Optimal:** No (may find a deeper, costlier solution first).
- **Time:** $O(b^m)$ | **Space:** $O(bm)$ (linear in maximum depth — very memory efficient).

### 3.3 Iterative Deepening Depth-First Search (IDDFS)
Runs **Depth-Limited Search (DLS)** repeatedly with increasing depth limits $l = 0, 1, 2, \dots, d$:
- **Complete:** Yes (for finite $b$).
- **Optimal:** Yes (for unit step costs).
- **Time:** $O(b^d)$ (re-expanding upper levels adds only a small constant factor).
- **Space:** $O(bd)$ — combines **BFS's completeness & optimality** with **DFS's linear memory**!

### 3.4 Bidirectional Search
Runs two simultaneous searches: **forward** from Start and **backward** from Goal, stopping when the two frontiers meet.
- **Time & Space:** $O(b^{d/2})$ (drastically faster than $O(b^d)$, e.g., $2^{10}$ vs. $2^{20}$).
- Requires predecessors of Goal to be easily computable.

### 3.5 Uninformed Search Comparison

| Criterion | BFS | DFS | IDDFS | Bidirectional |
| :--- | :---: | :---: | :---: | :---: |
| **Data Structure** | FIFO Queue | LIFO Stack | Stack (DLS loop) | Two Queues |
| **Complete?** | Yes | No | Yes | Yes |
| **Optimal?** (unit cost) | Yes | No | Yes | Yes |
| **Time Complexity** | $O(b^d)$ | $O(b^m)$ | $O(b^d)$ | $O(b^{d/2})$ |
| **Space Complexity** | $O(b^d)$ | $O(bm)$ | $O(bd)$ | $O(b^{d/2})$ |

---

## 4. Local Search: Hill Climbing

**Hill Climbing** is a greedy local search algorithm that keeps track of only the current state and moves to a neighboring state with a better objective/heuristic value, terminating when no neighbor improves the current state.

### 4.1 Variants
- **Simple Hill Climbing:** Evaluates neighbors one by one and moves to the **first** better neighbor.
- **Steepest-Ascent Hill Climbing:** Evaluates **all** neighbors and moves to the **best** one.
- **Stochastic Hill Climbing:** Chooses randomly among uphill moves.

### 4.2 Problems in Hill Climbing (State-Space Landscape)
1. **Local Maxima:** A peak higher than all its immediate neighbors, but lower than the **global maximum**.
2. **Plateau (Flat Local Maximum / Shoulder):** A flat region where all neighbors have the same value, giving no uphill direction.
3. **Ridge:** A sequence of local maxima angled such that single-axis moves all go downhill.

*Remedies:* **Random-Restart Hill Climbing**, **Simulated Annealing** (occasionally accepting worse moves with decreasing probability $e^{\Delta E / T}$).

---

## 5. Informed (Heuristic) Search Techniques

Informed search uses a **heuristic function $h(n)$** estimating the cheapest cost from node $n$ to a goal state ($h(\text{goal}) = 0$).

- **Admissible Heuristic:** Never overestimates the true minimum cost $h^*(n)$ to reach the goal:
  $$0 \le h(n) \le h^*(n)$$
- **Consistent (Monotonic) Heuristic:** Satisfies triangle inequality for every edge $(n, n')$:
  $$h(n) \le c(n, a, n') + h(n')$$

### 5.1 Greedy Best-First Search
Expands the node closest to the goal according to the heuristic alone:
$$f(n) = h(n)$$
- **Complete:** No (can get stuck in loops without cycle checking).
- **Optimal:** No (ignores path cost $g(n)$ already spent).
- **Time & Space:** $O(b^m)$ worst case, often fast in practice.

### 5.2 A\* Search
Evaluates nodes by combining **actual cost so far** $g(n)$ and **estimated cost to goal** $h(n)$:
$$f(n) = g(n) + h(n)$$
- **Complete:** Yes (provided $b$ is finite and step costs $\ge \epsilon > 0$).
- **Optimal:** **Yes**, if $h(n)$ is **admissible** (for Tree Search) or **consistent** (for Graph Search).
- **Optimally Efficient:** No other optimal algorithm expands fewer nodes than A\* for a given consistent heuristic.

#### Worked A\* Mini-Example
Suppose Start $S$ has $h(S)=5$ and two paths to Goal $G$ ($h(G)=0$):
- Path 1: $S \xrightarrow{2} A \xrightarrow{4} G$ with $h(A)=3$.
  - $f(A) = g(A) + h(A) = 2 + 3 = 5$.
- Path 2: $S \xrightarrow{3} B \xrightarrow{1} G$ with $h(B)=1$.
  - $f(B) = g(B) + h(B) = 3 + 1 = 4$.
- A\* expands $B$ first ($f(B) = 4 < 5$), then reaches $G$ with optimal total cost $g(G) = 4$.

### 5.3 AO\* Search (AND-OR Graph Search)
Standard A\* searches OR-graphs (choose *one* branch). **AO\*** solves **AND-OR graphs** where a problem decomposes into subproblems that must **all** be solved (AND arcs, shown with a curved bar) or where alternatives exist (OR arcs).
- **Algorithm:**
  1. Start from the root and trace down the current best marked solution graph to an unexpanded leaf node.
  2. Expand the leaf, generating successors with heuristic estimates $h$.
  3. **Propagate costs bottom-up:**
     - **OR node:** $f(n) = \min_{i} \big( c(n, n_i) + f(n_i) \big)$
     - **AND node:** $f(n) = \sum_{i} \big( c(n, n_i) + f(n_i) \big)$
  4. Mark the minimum-cost connector(s) and mark nodes `SOLVED` when all required subproblems reach terminal/solved nodes. Repeat until the root is `SOLVED`.

---

## 6. Constraint Satisfaction Problems (CSPs)

A **CSP** is defined by three components $(X, D, C)$:
- **Variables ($X$):** $\{X_1, X_2, \dots, X_n\}$.
- **Domains ($D$):** $\{D_1, D_2, \dots, D_n\}$, allowed values for each variable.
- **Constraints ($C$):** Rules specifying allowable combinations of values (unary, binary, or higher-order).

**Classic Examples:** Map Coloring, $N$-Queens Problem, Sudoku, Cryptarithmetic (`SEND + MORE = MONEY`).

### Solving CSPs
1. **Backtracking Search:** DFS that assigns one variable at a time and backtracks immediately when a constraint is violated.
2. **Inference / Constraint Propagation:**
   - **Forward Checking:** When $X_i$ is assigned, delete inconsistent values from neighboring unassigned variables' domains.
   - **Arc Consistency (AC-3):** Ensures for every value in $D_i$, there exists a consistent value in $D_j$ for every binary constraint $(X_i, X_j)$.
3. **Variable & Value Ordering Heuristics:**
   - **MRV (Minimum Remaining Values):** Pick the variable with the fewest legal values left ("fail-first").
   - **Degree Heuristic:** Tie-breaker picking the variable involved in the most constraints on unassigned variables.
   - **LCV (Least Constraining Value):** Pick the value that rules out the fewest choices for neighboring variables.

---

## 7. RTU Exam Practice Questions

1. **Short Answer:** Define an Intelligent Agent and explain **PEAS** with an example. List the five types of agents.
2. **Medium Answer:** Compare **BFS, DFS, Iterative Deepening (IDDFS), and Bidirectional Search** in terms of completeness, optimality, time, and space complexity.
3. **Short Answer:** What is **Hill Climbing**? Explain Local Maxima, Plateau, and Ridge with diagrams/remedies.
4. **Long Answer:** Explain **A\* Search** and prove/discuss the role of **admissibility** and **consistency** of the heuristic $h(n)$. Trace A\* on a weighted graph.
5. **Long Answer:** Explain **AO\* Search** for AND-OR graphs and contrast it with A\* search.
6. **Medium Answer:** Define a **Constraint Satisfaction Problem (CSP)**. Explain Backtracking, Forward Checking, MRV, and Arc Consistency with the Map Coloring or $N$-Queens problem.
