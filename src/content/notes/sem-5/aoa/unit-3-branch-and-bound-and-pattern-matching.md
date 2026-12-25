---
title: "Unit 3: Branch And Bound and Pattern Matching Algorithms"
subject: "AOA"
semester: 5
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (5IT4-05) Analysis of Algorithms Unit 3 notes: Branch and Bound (FIFO, LIFO, Least-Cost), Traveling Salesman Problem (Reduced Cost Matrix), Lower Bound Theory, Backtracking & N-Queens Problem, and Pattern Matching Algorithms (Naive, Rabin-Karp, KMP, Boyer-Moore)."
topics:
  - "Branch and Bound Paradigm (FIFO, LIFO, LC)"
  - "Traveling Salesman Problem (TSP) via Branch & Bound"
  - "Lower Bound Theory (Decision Tree, Adversary & Reduction)"
  - "Backtracking Algorithms & N-Queens Problem"
  - "Naive & Rabin-Karp String Matching"
  - "Knuth-Morris-Pratt (KMP) & Boyer-Moore Algorithms"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 3: Branch and Bound & Pattern Matching Algorithms

> **RTU Syllabus (`5IT4-05: Analysis of Algorithms` — SN 4, 08 Hours):**  
> *Branch And Bound: Traveling Salesman Problem and Lower Bound Theory. Backtracking Algorithms and queens problem. Pattern Matching Algorithms: Naïve and Rabin Karp string matching algorithms, KMP Matcher and Boyer Moore Algorithms.*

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
- **Row Reduction**: Subtract $10, 4, 2, 6$ from rows $1..4$ ($R_{\text{row}} = 22$).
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

---

## 5. Pattern Matching Algorithms: Naïve & Rabin–Karp

Given a **text** $T[1 \dots n]$ of length $n$ and a **pattern** $P[1 \dots m]$ of length $m$ ($m \le n$) over an alphabet $\Sigma$ ($|\Sigma| = d$), find all **valid shifts** $s$ ($0 \le s \le n - m$) such that:
$$T[s + 1 \dots s + m] = P[1 \dots m]$$

### 5.1 Naïve String Matching Algorithm
Checks every possible shift $s = 0, 1, \dots, n - m$ by comparing $P[1 \dots m]$ with $T[s + 1 \dots s + m]$ left-to-right:
```text
for s = 0 to n - m:
    if P[1..m] == T[s+1 .. s+m]:
        print "Pattern occurs at shift", s
```
- **Preprocessing**: None ($O(1)$).
- **Time Complexity**: **Best Case** $O(n)$ (first char mismatches every time); **Worst Case** **$O((n - m + 1)m) = O(nm)$** (e.g., $T = \text{AAAA...A}$, $P = \text{AAAB}$).
- **Space Complexity**: $O(1)$.

### 5.2 Rabin–Karp Algorithm
Uses **hashing** to compare the pattern hash $p$ with the current $m$-character text window hash $t_s$ in $O(1)$ time, verifying character-by-character only when hashes match.

#### Rolling Hash (Horner's Rule)
Treat characters as digits in base $d = |\Sigma|$ modulo a large prime $q$:
- Initial hashes ($O(m)$):
  $$p = \left(\sum_{i=1}^{m} P[i]\,d^{m-i}\right) \bmod q, \qquad t_0 = \left(\sum_{i=1}^{m} T[i]\,d^{m-i}\right) \bmod q$$
- **Rolling Hash Update** from shift $s$ to $s + 1$ in **$O(1)$**:
  $$t_{s+1} = \Big(d\big(t_s - T[s + 1]\,h\big) + T[s + m + 1]\Big) \bmod q, \qquad h = d^{m-1} \bmod q$$
- **Spurious Hit**: When $t_s \equiv p \pmod q$ but $T[s+1 \dots s+m] \ne P[1 \dots m]$. Choosing a larger prime $q$ minimizes spurious hits.
- **Complexity**: **Preprocessing** $\Theta(m)$ | **Average/Best** **$O(n + m)$** | **Worst** **$O(nm)$**.
- **Worked Example**: $T = \text{`31415926535`}$, $P = \text{`26`}$, $d = 10$, $q = 11$:
  - $p = 26 \bmod 11 = \mathbf{4}$.
  - Rolling window hashes mod $11$: `31` $\to 9$, `14` $\to 3$, `41` $\to 8$, `15` $\to 4$ (**spurious hit!**), `59` $\to 4$ (**spurious hit!**), `92` $\to 4$ (**spurious hit!**), **`26`** $\to \mathbf{4}$ (**valid match at shift $s = 6$!**).

---

## 6. KMP Matcher & Boyer–Moore Algorithm

### 6.1 Knuth–Morris–Pratt (KMP) Matcher
The KMP algorithm achieves guaranteed **$\Theta(n + m)$** worst-case time by **never backtracking** in the text $T$. On a mismatch, it uses a precomputed **Prefix Function ($\pi$ / LPS array)** to shift $P$ by the maximum safe amount.

$$\pi[q] = \max\{k : k < q \text{ and } P[1 \dots k] \text{ is a suffix of } P[1 \dots q]\}$$

**Example LPS Table** for $P = \text{`ABABCABAB`}$ ($m = 9$):

| Index $q$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$P[q]$** | `A` | `B` | `A` | `B` | `C` | `A` | `B` | `A` | `B` |
| **$\pi[q]$** | `0` | `0` | `1` | `2` | `0` | `1` | `2` | `3` | `4` |

- **Preprocessing**: **$\Theta(m)$** | **Matching**: **$\Theta(n)$** | **Total**: **$\Theta(n + m)$** | **Space**: $\Theta(m)$.

### 6.2 Boyer–Moore Algorithm
Often the **fastest in practice** for large alphabets because it compares characters **right-to-left** ($j = m$ down to $1$) and shifts by $\max(\text{Bad-Char Shift},\; \text{Good-Suffix Shift})$:
1. **Bad-Character Heuristic**: If $T[s + j] = c$ mismatches $P[j]$, align the last occurrence of $c$ in $P$ (at index $k < j$) with $T[s + j]$, or shift past $T[s + j]$ if $c \notin P$.
2. **Good-Suffix Heuristic**: If a suffix $t$ of $P$ matched before the mismatch, shift $P$ right to align another occurrence of $t$ in $P$ (preceded by a different character), or the longest prefix of $P$ matching a suffix of $t$.
- **Best Case (Sublinear)**: **$O(n / m)$** | **Worst Case**: $O(nm)$ ($O(n + m)$ with Galil rule).

### 6.3 Comparison of Pattern Matching Algorithms

| Algorithm | Preprocessing | Best / Average Time | Worst-Case Time | Space |
| :--- | :---: | :---: | :---: | :---: |
| **Naïve** | $0$ | $O(n)$ | $O(nm)$ | $O(1)$ |
| **Rabin–Karp** | $\Theta(m)$ | $O(n + m)$ | $O(nm)$ | $O(1)$ |
| **KMP Matcher** | $\Theta(m)$ | $\Theta(n + m)$ | **$\Theta(n + m)$** | $\Theta(m)$ |
| **Boyer–Moore** | $O(m + |\Sigma|)$ | **$O(n / m)$** (sublinear) | $O(nm)$ | $O(m + |\Sigma|)$ |
