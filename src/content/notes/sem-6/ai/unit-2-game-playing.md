---
title: "Unit 2: Game Playing"
subject: "AI"
semester: 6
year: 3
unitNumber: 2
description: "Complete RTU B.Tech (6IT4-05) Artificial Intelligence Unit 2 notes: Adversarial Search, Minimax Algorithm, Alpha-Beta Pruning with worked examples, Water Jug Problem, Chess Problem, and 8-Puzzle (Tiles Problem)."
topics:
  - "Adversarial Search & Game Formulation"
  - "Minimax Algorithm & Heuristic Cutoff"
  - "Alpha-Beta Pruning (Worked Example & Complexity)"
  - "Water Jug Problem (Production Rules & Solution)"
  - "Chess Problem in AI (Evaluation & Techniques)"
  - "Tiles Problem / 8-Puzzle (Heuristics & Solvability)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 2: Game Playing & Classic AI Problems

> **RTU Syllabus (`6IT4-05: Artificial Intelligence` - SN 3, 07 Hours):**  
> *Game Playing: Minimax, alpha-beta pruning, jug problem, chess problem, tiles problem.*

---

## 1. Adversarial Search & Game Formulation

In **Adversarial Search** (competitive multi-agent environments), two or more agents have conflicting goals. Most classical AI games (Chess, Tic-Tac-Toe, Checkers) are **deterministic, turn-taking, two-player, zero-sum** games of **perfect information**.

A game is formally defined by:
- **$S_0$ (Initial State):** Starting board configuration.
- **$\text{Player}(s)$:** Which player has the move in state $s$ (**MAX** or **MIN**).
- **$\text{Actions}(s)$:** Set of legal moves in state $s$.
- **$\text{Result}(s, a)$:** Transition model defining the state resulting from action $a$.
- **$\text{Terminal-Test}(s)$:** True when the game is over.
- **$\text{Utility}(s, p)$:** Final numeric payoff for player $p$ at terminal state $s$ (e.g., $+1$ win, $-1$ loss, $0$ draw for MAX).

---

## 2. Minimax Algorithm

**MAX** aims to maximize the utility value, while **MIN** aims to minimize it (assuming MIN plays optimally).

### 2.1 Minimax Recursive Definition
$$\text{Minimax}(s) = \begin{cases} \text{Utility}(s) & \text{if } \text{Terminal-Test}(s) \\ \max_{a \in \text{Actions}(s)} \text{Minimax}(\text{Result}(s, a)) & \text{if } \text{Player}(s) = \text{MAX} \\ \min_{a \in \text{Actions}(s)} \text{Minimax}(\text{Result}(s, a)) & \text{if } \text{Player}(s) = \text{MIN} \end{cases}$$

### 2.2 Worked Minimax Example
```
                   [MAX: Root]  = max(3, 2) = 3
                   /         \
          [MIN: A] = 3      [MIN: B] = 2
           /     \           /     \
         (3)     (12)      (2)     (8)   <- Terminal / Leaf Utilities
```
- **MIN node A:** $\min(3, 12) = 3$.
- **MIN node B:** $\min(2, 8) = 2$.
- **MAX root:** $\max(3, 2) = 3$ $\implies$ MAX chooses move **A**.

### 2.3 Properties & Heuristic Cutoff
- **Complete:** Yes (if game tree is finite).
- **Optimal:** Yes (against an optimal opponent).
- **Time Complexity:** $O(b^m)$, **Space Complexity:** $O(bm)$ (DFS traversal).
- **Cutoff Search:** For deep games like Chess, Minimax stops at a fixed depth limit $d$ and replaces `Utility(s)` with a **Heuristic Evaluation Function** $\text{Eval}(s)$.

---

## 3. Alpha-Beta Pruning

**Alpha-Beta Pruning** computes the **exact same optimal move as Minimax** while pruning away subtrees that cannot possibly influence the final decision.

### 3.1 Alpha ($\alpha$) and Beta ($\beta$) Parameters
- **$\alpha$:** Best (highest) value found so far along the path for **MAX** (initialized to $-\infty$).
- **$\beta$:** Best (lowest) value found so far along the path for **MIN** (initialized to $+\infty$).
- **Pruning Rule:** Prune the remaining branches of a node whenever:
  $$\alpha \ge \beta$$

### 3.2 Worked Alpha-Beta Pruning Example
Consider the same tree from left to right (DFS):
```
                   [MAX: Root]  (alpha=-inf, beta=+inf)
                   /         \
          [MIN: A]            [MIN: B]
           /     \             /     \
         (3)     (12)        (2)     (8)  <- (8) is PRUNED!
```
1. At **Root (MAX):** $\alpha = -\infty, \beta = +\infty$. Visit **A (MIN)**.
2. At **A (MIN):** Visit left leaf `3` $\to$ $\beta_A = 3$. Visit right leaf `12` $\to$ $\min(3, 12) = 3$. Return `3` to Root.
3. At **Root (MAX):** Update $\alpha = \max(-\infty, 3) = 3$. Pass $(\alpha = 3, \beta = +\infty)$ to **B (MIN)**.
4. At **B (MIN):** Visit left leaf `2` $\to$ $\beta_B = \min(+\infty, 2) = 2$.
5. Now at **B**: $\alpha = 3 \ge \beta = 2$! Since MIN at B will return $\le 2$ and MAX at Root already has $3$, **prune leaf `(8)`** without evaluating it!

### 3.3 Minimax vs. Alpha-Beta Pruning

| Feature | Minimax | Alpha-Beta Pruning |
| :--- | :--- | :--- |
| **Nodes Evaluated** | Explores **all** $b^m$ nodes | Prunes irrelevant subtrees |
| **Resulting Move** | Optimal | Identical to Minimax |
| **Worst-Case Time** | $O(b^m)$ | $O(b^m)$ (poor move ordering) |
| **Best-Case Time** | $O(b^m)$ | **$O(b^{m/2})$** (perfect move ordering — doubles searchable depth) |

---

## 4. Water Jug Problem

A classic **state-space search** problem in AI.

### 4.1 Problem Statement
You are given two ungraduated jugs: a **$4\text{-litre}$ jug** and a **$3\text{-litre}$ jug**, with an unlimited water supply. How can you get **exactly $2\text{ litres}$** of water in the $4\text{-litre}$ jug?

- **State Representation:** $(x, y)$, where $x \in \{0, 1, 2, 3, 4\}$ is water in the 4L jug and $y \in \{0, 1, 2, 3\}$ is water in the 3L jug.
- **Initial State:** $(0, 0)$
- **Goal State:** $(2, y)$ for any $y$.

### 4.2 Production Rules
1. $(x, y) \to (4, y)$ if $x < 4$ *(Fill 4L jug)*
2. $(x, y) \to (x, 3)$ if $y < 3$ *(Fill 3L jug)*
3. $(x, y) \to (0, y)$ if $x > 0$ *(Empty 4L jug)*
4. $(x, y) \to (x, 0)$ if $y > 0$ *(Empty 3L jug)*
5. $(x, y) \to (4, y - (4 - x))$ if $x + y \ge 4$ and $y > 0$ *(Pour 3L into 4L until 4L is full)*
6. $(x, y) \to (x - (3 - y), 3)$ if $x + y \ge 3$ and $x > 0$ *(Pour 4L into 3L until 3L is full)*
7. $(x, y) \to (x + y, 0)$ if $x + y \le 4$ and $y > 0$ *(Pour all from 3L into 4L)*
8. $(x, y) \to (0, x + y)$ if $x + y \le 3$ and $x > 0$ *(Pour all from 4L into 3L)*

### 4.3 Step-by-Step Solution Path
| Step | State $(x, y)$ | Rule Applied |
| :---: | :---: | :--- |
| 0 | $(0, 0)$ | Initial State |
| 1 | $(0, 3)$ | Rule 2: Fill 3L jug |
| 2 | $(3, 0)$ | Rule 7: Pour 3L into 4L |
| 3 | $(3, 3)$ | Rule 2: Fill 3L jug |
| 4 | $(4, 2)$ | Rule 5: Pour 3L into 4L until full |
| 5 | $(0, 2)$ | Rule 3: Empty 4L jug |
| 6 | **$(2, 0)$** | Rule 7: Pour 3L into 4L (**Goal Reached!**) |

---

## 5. Chess Problem in AI

Chess is a foundational benchmark for adversarial search due to its enormous state space:
- **Branching Factor ($b$):** $\approx 35$ legal moves per position.
- **Average Game Depth ($m$):** $\approx 80$–$100$ plies (half-moves).
- **Game-Tree Complexity:** $\approx 10^{120}$ (**Shannon Number**), making exhaustive Minimax impossible.

### Key AI Techniques Used in Chess
1. **Heuristic Evaluation Function:** Weighted linear sum of features:
   $$\text{Eval}(s) = \sum_{i} w_i f_i(s)$$
   - *Material Value:* Pawn $= 1$, Knight $= 3$, Bishop $= 3$, Rook $= 5$, Queen $= 9$.
   - *Positional Features:* Center control, king safety, pawn structure, piece mobility.
2. **Alpha-Beta Pruning + Iterative Deepening + Move Ordering:** Searches captures, checks, and killer moves first to approach $O(b^{m/2})$.
3. **Quiescence Search & Horizon Effect:**
   - **Horizon Effect:** Pushing an inevitable loss (e.g., losing a Queen) beyond the fixed search depth $d$ via delaying moves.
   - **Quiescence Search:** Extends search past depth $d$ for unstable ("non-quiet") positions such as captures/checks.
4. **Opening Books & Endgame Tablebases:** Precomputed databases for the start and $\le 7$-piece endgames.
5. **Milestones:** IBM **Deep Blue** (1997, alpha-beta + specialized hardware) defeated Garry Kasparov; DeepMind **AlphaZero** (2017, MCTS + deep reinforcement learning) mastered chess via self-play.

*(Note: Another classic chessboard AI problem is the **N-Queens / 8-Queens Problem**, formulated as a Constraint Satisfaction or Local Search problem to place 8 queens with no mutual attacks.)*

---

## 6. Tiles Problem (8-Puzzle / 15-Puzzle)

The **8-Puzzle** consists of a $3 \times 3$ board with 8 numbered tiles ($1$–$8$) and one blank space (`0`). A tile adjacent to the blank can slide into it.

### 6.1 Problem Formulation
- **State:** $3 \times 3$ configuration of tiles.
- **Actions:** Move blank **Up, Down, Left, Right**.
- **Path Cost:** $1$ per move.
- **Goal State:** Standard ordered arrangement (e.g., `1 2 3 / 4 5 6 / 7 8 0`).

### 6.2 Admissible Heuristics for 8-Puzzle
1. **$h_1(n)$ — Misplaced Tiles (Hamming Distance):** Number of tiles not in their goal position (excluding the blank).
2. **$h_2(n)$ — Manhattan Distance (City-Block Distance):** Sum of horizontal and vertical distances of each tile from its goal position:
   $$h_2(n) = \sum_{i=1}^{8} \big( |x_i - x_i^{\text{goal}}| + |y_i - y_i^{\text{goal}}| \big)$$
- **Dominance:** $h_2(n) \ge h_1(n)$ for every state $n$, and both are **admissible**. Therefore, **$h_2$ dominates $h_1$** and A\* using $h_2$ expands significantly fewer nodes.

### 6.3 Worked Heuristic Example
```
Current State:       Goal State:
  7  2  4              1  2  3
  5  0  6              4  5  6
  8  3  1              7  8  0
```
- **$h_1$ (Misplaced Tiles):** Tiles `2` and `6` are in place; `7, 4, 5, 8, 3, 1` are misplaced $\implies h_1 = 6$.
- **$h_2$ (Manhattan Distance):** `7`(2) + `2`(0) + `4`(2) + `5`(1) + `6`(0) + `8`(1) + `3`(2) + `1`(4) $= 12$ (or sum of each tile's $| \Delta x | + | \Delta y |$).

### 6.4 Solvability (Inversion Count)
For the $3 \times 3$ 8-Puzzle, an **inversion** is a pair of tiles $(a, b)$ where $a > b$ appears before $b$ in row-major order (ignoring blank `0`). A state is reachable from the goal state **iff both states have the same inversion parity** (both even or both odd — only half of the $9! = 362,880$ states are solvable!).

---

## 7. RTU Exam Practice Questions

1. **Long Answer:** Explain the **Minimax Algorithm** and **Alpha-Beta Pruning** with a worked game tree example showing pruned branches.
2. **Short Answer:** What is the time complexity of Alpha-Beta pruning in the best and worst cases? Why is move ordering important?
3. **Long Answer:** Formulate the **Water Jug Problem** (4L and 3L jugs, goal 2L in 4L jug) with state space, production rules, and step-by-step solution.
4. **Medium Answer:** Discuss the **Chess Problem** in AI. Explain evaluation functions, the Horizon Effect, and Quiescence Search.
5. **Long Answer:** Formulate the **8-Puzzle (Tiles Problem)**. Define $h_1$ (Misplaced Tiles) and $h_2$ (Manhattan Distance), explain why $h_2$ dominates $h_1$, and state the solvability condition.
