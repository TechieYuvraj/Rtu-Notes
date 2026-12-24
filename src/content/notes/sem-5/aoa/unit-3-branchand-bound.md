---
title: "Unit 3: Branch and Bound & Backtracking"
subject: "AOA"
semester: 5
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (5IT4-05) Analysis of Algorithms Unit 3 notes: Branch and Bound (FIFO, LIFO, Least-Cost), Traveling Salesman Problem (Reduced Cost Matrix), Lower Bound Theory (Decision Trees, Adversary Argument, Reduction), and Backtracking & N-Queens Problem."
topics:
  - "Branch and Bound Paradigm (FIFO, LIFO, LC)"
  - "Traveling Salesman Problem (TSP) via Branch & Bound"
  - "Lower Bound Theory (Decision Tree, Adversary & Reduction)"
  - "Backtracking Algorithms & N-Queens Problem"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Branch and Bound (B&B) Paradigm

**Branch and Bound** is an algorithmic technique for solving combinatorial **optimization problems** (minimization/maximization) by exploring a **state-space tree** and using **bounding functions** to prune branches that cannot beat the best solution found so far (**Upper Bound $U$** for minimization).

### Search Strategies
1. **FIFO Branch & Bound**: Uses a **Queue** (Breadth-First exploration).
2. **LIFO Branch & Bound**: Uses a **Stack** (Depth-First exploration).
3. **Least-Cost (LC) Branch & Bound**: Uses a **Min-Heap / Priority Queue** to always expand the live node with the **smallest estimated lower-bound cost $\hat{c}(X)$** first.

| Feature | Backtracking | Branch and Bound |
| :--- | :--- | :--- |
| **Primary Goal** | Find **feasible** solution(s) (satisfaction) | Find **optimal** solution (min/max optimization) |
| **Traversal Order** | Strictly **Depth-First Search (DFS)** | **BFS (FIFO)**, **DFS (LIFO)**, or **Best-First (LC)** |
| **Pruning Criterion** | Constraint violation (feasibility) | Bound worse than current best ($\hat{c} \ge U$) |

---

## 2. Traveling Salesman Problem (TSP) using Branch & Bound

**Problem**: Given $n$ cities and cost matrix $M[i, j]$ ($M[i, i] = \infty$), find a minimum-cost tour visiting every city exactly once and returning to the starting city.

### Reduced Cost Matrix Method (LC B&B)
A matrix is **reduced** if every row and every column contains at least one `0` (or all $\infty$).
1. **Initial Reduction (Root Node)**:
   - Subtract the minimum of each row from all entries in that row; sum these row minimums ($R_{\text{row}}$).
   - Subtract the minimum of each column from all entries in that column; sum these column minimums ($R_{\text{col}}$).
   - Initial Lower Bound: $\hat{c}(\text{root}) = R_{\text{row}} + R_{\text{col}}$.
2. **Branching from Node $i$ to City $j$**:
   - Start with parent's reduced matrix $A$.
   - Set **row $i$** and **column $j$** to $\infty$, and set **$A[j, \text{start}] = \infty$** (prevents premature subtour back to start).
   - Reduce the resulting matrix; let the new reduction cost be $r$.
   - Cost of child node $j$:
     $$\hat{c}(j) = \hat{c}(i) + A_{\text{parent}}[i, j] + r$$
3. **Expansion & Pruning**: Expand the live node with minimum $\hat{c}$. Once a complete tour of cost $U$ is found, prune all live nodes with $\hat{c} \ge U$.

### Worked 4-City TSP Example
Cost matrix $M$ (cities $1, 2, 3, 4$, start at $1$):
$$M = \begin{bmatrix} \infty & 20 & 30 & 10 \\ 15 & \infty & 16 & 4 \\ 3 & 5 & \infty & 2 \\ 19 & 6 & 18 & \infty \end{bmatrix}$$
- **Row Reduction**: Subtract $10, 4, 2, 6$ from rows $1..4$ ($R_{\text{row}} = 22$):
  $$\begin{bmatrix} \infty & 10 & 20 & 0 \\ 11 & \infty & 12 & 0 \\ 1 & 3 & \infty & 0 \\ 13 & 0 & 12 & \infty \end{bmatrix}$$
- **Column Reduction**: Cols $1, 2, 3, 4$ have minimums $1, 0, 12, 0$ ($R_{\text{col}} = 13$). Subtracting gives initial reduced matrix $A_1$ with **$\hat{c}(1) = 22 + 13 = \mathbf{35}$**:
  $$A_1 = \begin{bmatrix} \infty & 10 & 8 & 0 \\ 10 & \infty & 0 & 0 \\ 0 & 3 & \infty & 0 \\ 12 & 0 & 0 & \infty \end{bmatrix}$$
- **Branch from City $1$**:
  - $1 \to 4$: $A_1[1, 4] = 0$, set row $1$, col $4$, and $[4, 1]$ to $\infty$, reduce $\implies r = 0 \implies \hat{c}(4) = 35 + 0 + 0 = \mathbf{35}$ (lowest cost!).
  - $1 \to 3$: $\hat{c}(3) = 35 + 8 + 10 = 53$.
  - $1 \to 2$: $\hat{c}(2) = 35 + 10 + 0 = 45$.
- Expanding $4$ ($4 \to 2 \to 3 \to 1$) yields tour **$1 \to 4 \to 2 \to 3 \to 1$** with cost $M[1,4] + M[4,2] + M[2,3] + M[3,1] = 10 + 6 + 16 + 3 = \mathbf{35}$, which equals $\hat{c}(4) = 35$. All remaining nodes with $\hat{c} \ge 35$ are pruned, proving **$35$ is optimal**!

---

## 3. Lower Bound Theory

A **Lower Bound $L(n)$** for a problem proves that **no algorithm** (within a specified model, e.g., comparison model) can solve every instance of size $n$ in fewer than $\Omega(L(n))$ operations.

### Techniques for Establishing Lower Bounds
1. **Trivial Lower Bounds**: Count minimum inputs that must be read or outputs written (e.g., summing $n$ numbers requires $\Omega(n)$).
2. **Decision Tree Method** *(for comparison-based algorithms)*:
   - Represent every comparison as an internal node in a binary tree; each possible output is a **leaf**.
   - **Sorting $n$ elements**: There are $n!$ distinct permutations (leaves), so tree height $h$ satisfies:
     $$2^h \ge n! \implies h \ge \lceil \log_2(n!) \rceil = \mathbf{\Omega(n \log n)}$$
   - **Searching $n$ sorted elements**: $n + 1$ outcomes $\implies h = \mathbf{\Omega(\log n)}$.
3. **Adversary Argument**: An imaginary adversary constructs the worst-case input dynamically in response to each algorithm query to force maximum work (e.g., finding both $\min$ and $\max$ of $n$ elements requires at least $\lceil 3n/2 \rceil - 2$ comparisons).
4. **Problem Reduction**: If problem $A$ (known lower bound $\Omega(L(n))$) reduces to problem $B$ in $o(L(n))$ time, then $B$ also has lower bound $\Omega(L(n))$ (e.g., *Element Uniqueness* $\le_p$ *Closest Pair* $\implies \Omega(n \log n)$).

---

## 4. Backtracking Algorithms & $N$-Queens Problem

**Backtracking** constructs solutions incrementally one component at a time and immediately **abandons ("backtracks")** a partial candidate $(x_1, \dots, x_k)$ as soon as it violates a constraint, pruning the entire subtree below it.

### $N$-Queens Problem
Place $N$ queens on an $N \times N$ chessboard so that no two queens attack each other (no two in the same row, column, or diagonal).
- Represent solution as vector $(x_1, x_2, \dots, x_N)$ where $x_k$ is the column of the queen in row $k$.
- **Explicit Constraint**: $x_k \in \{1, 2, \dots, N\}$.
- **Implicit Constraint (Bounding Function `Place(k, i)`)**: Queen at $(k, i)$ is safe from previously placed queens $(j, x_j)$ ($1 \le j < k$) iff:
  1. $x_j \ne i$ (not in same column)
  2. $|x_j - i| \ne |j - k|$ (not on same diagonal)

### 4-Queens Solutions & Complexity
- For $N = 4$, backtracking prunes invalid branches early and finds **$2$ valid solutions**: **`(2, 4, 1, 3)`** and **`(3, 1, 4, 2)`**.
- For $N = 8$, there are $92$ distinct solutions ($12$ fundamental up to symmetry).
- **Worst-Case Time Complexity**: **$O(N!)$**, **Space Complexity**: **$O(N)$** (recursion stack + column array).
