---
title: "Solved PYQs"
subject: "AOA"
semester: 5
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Analysis of Algorithms (RTU Semester 5 — 5CS4-05 / 5AID4-05, Paper Code 5E1755) for 2026, Nov/Dec 2025, and Jan/Feb 2024."
topics:
  - "Divide & Conquer, Asymptotic Notation & Recurrences (Master Method)"
  - "Greedy Algorithms & Dynamic Programming (Knapsack, Matrix Chain, LCS)"
  - "Pattern Matching (KMP, Rabin-Karp, Boyer-Moore)"
  - "Backtracking & Branch-and-Bound (N-Queens, TSP)"
  - "Randomized & Approximation Algorithms (Las Vegas, Monte Carlo)"
  - "NP-Completeness & Reductions (Cook's Theorem, Vertex Cover, 3-SAT)"
  - "Network Flow & Assignment Problems (Ford-Fulkerson, Multicommodity Flow)"
status: "published"
updatedAt: "2026-12-27"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 5 Analysis of Algorithms** (`5CS4-05` / `5AID4-05`, Paper Code `5E1755`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. V-Sem (Main/Back) Exam 2026 (`5E1755`)

- **Course / Subject:** `5CS4-05` Analysis of Algorithms (`Artificial Intelligence`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Define Divide and Conquer.
**Answer:**  
**Divide and Conquer** is an algorithm paradigm that **divides** a problem into smaller subproblems of the same type, **conquers** (solves) them recursively, and **combines** their results to solve the original problem (e.g., Merge Sort, Quick Sort).

---

#### Q.2 What is the difference between polynomial and exponential time?
**Answer:**  
**Polynomial time** runs in $O(n^k)$ for a constant $k$ (e.g., $n^2$) and is considered efficient/tractable. **Exponential time** runs in $O(c^n)$ for $c > 1$ (e.g., $2^n$) and grows far faster, becoming intractable for large $n$.

---

#### Q.3 What is the difference between 0/1 and fractional knapsack?
**Answer:**  
In **0/1 knapsack**, each item is either taken whole or left (no fractions); it is solved by dynamic programming. In **fractional knapsack**, items may be broken into fractions, and a greedy choice by value/weight ratio gives the optimal solution.

---

#### Q.4 State Bellman's principle of optimality.
**Answer:**  
**Bellman's Principle of Optimality:** An optimal solution to a problem contains within it optimal solutions to its subproblems. Hence the optimal policy from any state depends only on the current state, not the path taken to reach it.

---

#### Q.5 What is backtracking?
**Answer:**  
**Backtracking** is an algorithmic technique that builds a solution incrementally and abandons ("backtracks" from) a partial candidate as soon as it determines the candidate cannot lead to a valid complete solution (e.g., N-Queens, graph coloring).

---

#### Q.6 Define pruning in branch and bound.
**Answer:**  
**Pruning** is the elimination of a node (subtree) in the state-space tree whose **bound** (optimistic cost estimate) is worse than the best solution found so far, so it cannot yield a better answer and need not be explored.

---

#### Q.7 Define a randomized algorithm.
**Answer:**  
A **randomized algorithm** uses random numbers (coin flips) during execution to make decisions, so its behavior (running time and/or output) depends on the random choices in addition to the input (e.g., Randomized Quick Sort).

---

#### Q.8 What is a quadratic Assignment problem?
**Answer:**  
The **Quadratic Assignment Problem (QAP)** assigns $n$ facilities to $n$ locations to minimize the total cost, where cost is the sum of products of flows between facilities and distances between their locations. It is NP-hard.

---

#### Q.9 What is a decision problem?
**Answer:**  
A **decision problem** is a problem whose answer is a single **"Yes" or "No"** (e.g., "Does graph $G$ have a Hamiltonian cycle?"). The classes P, NP, and NP-complete are defined in terms of decision problems.

---

#### Q.10 What is Cook's theorem?
**Answer:**  
**Cook's Theorem (1971)** states that the **Boolean Satisfiability Problem (SAT)** is NP-complete, i.e., every problem in NP can be reduced to SAT in polynomial time. It was the first problem proven NP-complete.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain the asymptotic notations with example (O, Ω, Θ).
**Answer:**  
Asymptotic notations describe the growth rate of an algorithm's running time for large $n$.

1. **Big-O ($O$) — Upper Bound:** $f(n) = O(g(n))$ if $\exists\, c, n_0 > 0$ such that $0 \le f(n) \le c\,g(n)$ for all $n \ge n_0$. *Example:* $3n + 2 = O(n)$.
2. **Big-Omega ($\Omega$) — Lower Bound:** $f(n) = \Omega(g(n))$ if $\exists\, c, n_0 > 0$ such that $0 \le c\,g(n) \le f(n)$ for all $n \ge n_0$. *Example:* $3n + 2 = \Omega(n)$.
3. **Big-Theta ($\Theta$) — Tight Bound:** $f(n) = \Theta(g(n))$ if $f(n) = O(g(n))$ **and** $f(n) = \Omega(g(n))$. *Example:* $3n + 2 = \Theta(n)$.

---

#### Q.2 Give the difference between greedy and dynamic programming approaches.
**Answer:**

| Aspect | Greedy Method | Dynamic Programming |
| :--- | :--- | :--- |
| **Choice** | Makes a locally optimal choice at each step | Explores all choices, keeps the best |
| **Subproblems** | Solves one subproblem per step | Solves overlapping subproblems once, stores results |
| **Optimality** | Optimal only if greedy-choice property holds | Always optimal (uses principle of optimality) |
| **Technique** | No table; irrevocable choices | Memoization / tabulation |
| **Example** | Fractional Knapsack, Prim's, Kruskal's | 0/1 Knapsack, Matrix Chain, LCS |

Greedy is faster but not always correct; DP is more general but uses more memory.

---

#### Q.3 Explain the failure function in the KMP algorithm.
**Answer:**  
The **failure function** (also called the prefix / LPS array) $\pi[i]$ of a pattern stores, for each position $i$, the length of the **longest proper prefix** of the pattern that is also a **suffix** of the substring ending at $i$.

On a mismatch while matching the pattern against text, instead of restarting, KMP shifts the pattern so that the next comparison resumes at index $\pi[i-1]$, avoiding re-comparison of already-matched characters. This gives linear $O(n + m)$ matching.

*Example:* For pattern `ABAB`, $\pi = [0, 0, 1, 2]$. A mismatch after matching `ABAB` falls back to length 2 (`AB`), not to the start.

---

#### Q.4 Explain the difference between Las-Vegas and Monte Carlo algorithm with example.
**Answer:**

| Aspect | Las Vegas | Monte Carlo |
| :--- | :--- | :--- |
| **Correctness** | **Always correct** | May be **incorrect** (bounded error probability) |
| **Running time** | Random (varies) | Usually fixed/bounded |
| **Trade-off** | Gambles on time | Gambles on correctness |
| **Example** | Randomized Quick Sort | Randomized primality test (Miller-Rabin) |

A **Las Vegas** algorithm never returns a wrong answer; its runtime is a random variable. A **Monte Carlo** algorithm runs in bounded time but may occasionally err; the error can be reduced by repeated independent runs.

---

#### Q.5 Prove that vertex cover is NP-complete.
**Answer:**  
A **Vertex Cover (VC)** of size $k$ is a set of $\le k$ vertices covering every edge.

**Step 1 — VC $\in$ NP:** Given a candidate set $S$, verify $|S| \le k$ and that every edge has at least one endpoint in $S$. This check is $O(V + E)$, i.e., polynomial. So VC $\in$ NP.

**Step 2 — NP-hard (reduce Clique $\to$ VC):** A graph $G = (V, E)$ has a **clique** of size $k$ **iff** its complement graph $\bar{G}$ has a **vertex cover** of size $|V| - k$. This is because $S$ is a clique in $G$ iff $V - S$ is a vertex cover in $\bar{G}$. The complement is built in polynomial time.

Since Clique is NP-complete and reduces to VC in polynomial time, **VC is NP-hard**. Combined with Step 1, **Vertex Cover is NP-complete**. $\blacksquare$

---

#### Q.6 Explain the binary search with a suitable example.
**Answer:**  
**Binary Search** finds a key in a **sorted** array by repeatedly comparing the key with the middle element and discarding half the search space. Time complexity $O(\log n)$.

**Recurrence:** $T(n) = T(n/2) + O(1) = O(\log n)$.

*Example:* Search for key $= 23$ in `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]` (indices 0–9).

| Step | low | high | mid | A[mid] | Action |
| :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | 0 | 9 | 4 | 16 | $23 > 16 \Rightarrow$ go right |
| 2 | 5 | 9 | 7 | 56 | $23 < 56 \Rightarrow$ go left |
| 3 | 5 | 6 | 5 | 23 | **Found at index 5** |

**Key found at index 5** in 3 comparisons.

---

#### Q.7 Implement quick sort on the array: 7, 2, 1, 6, 8, 5, 3, 4. Show all steps.
**Solution:** Using the **last element as pivot** (Lomuto partition).

**Partition 1** — array `[7, 2, 1, 6, 8, 5, 3, 4]`, pivot $= 4$:  
Elements $\le 4$ move left. After partition:
$$[2, 1, 3, \mathbf{4}, 8, 5, 7, 6]$$
Pivot 4 is placed at index 3. Left $= [2, 1, 3]$, Right $= [8, 5, 7, 6]$.

**Left `[2, 1, 3]`**, pivot $= 3$: $\to [2, 1, \mathbf{3}]$; sub-left `[2, 1]`, pivot $= 1 \to [\mathbf{1}, 2]$. Sorted left $= [1, 2, 3]$.

**Right `[8, 5, 7, 6]`**, pivot $= 6$: $\to [5, \mathbf{6}, 7, 8]$; left `[5]` sorted, right `[7, 8]`, pivot $= 8 \to [\mathbf{7}, 8]$... giving $[7, 8]$. Sorted right $= [5, 6, 7, 8]$.

**Final sorted array:**
$$\mathbf{[1, 2, 3, 4, 5, 6, 7, 8]}$$

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain the working of Strassen's matrix multiplication algorithm with divide and conquer approach.
**Answer:**  
The ordinary method of multiplying two $n \times n$ matrices performs $n^3$ scalar multiplications, i.e., $\Theta(n^3)$.

**Divide-and-conquer idea:** Split each $n \times n$ matrix into four $\tfrac{n}{2} \times \tfrac{n}{2}$ submatrices:

$$
A = \begin{bmatrix} A_{11} & A_{12} \\ A_{21} & A_{22} \end{bmatrix}, \quad B = \begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix}
$$

A naive recursive split needs **8** multiplications, giving $T(n) = 8T(n/2) + \Theta(n^2) = \Theta(n^3)$ — no gain.

**Strassen's insight:** Compute the product using only **7** multiplications (plus extra additions/subtractions):

$$
\begin{aligned}
P_1 &= A_{11}(B_{12} - B_{22}) \\
P_2 &= (A_{11} + A_{12})B_{22} \\
P_3 &= (A_{21} + A_{22})B_{11} \\
P_4 &= A_{22}(B_{21} - B_{11}) \\
P_5 &= (A_{11} + A_{22})(B_{11} + B_{22}) \\
P_6 &= (A_{12} - A_{22})(B_{21} + B_{22}) \\
P_7 &= (A_{11} - A_{21})(B_{11} + B_{12})
\end{aligned}
$$

The result blocks are:

$$
\begin{aligned}
C_{11} &= P_5 + P_4 - P_2 + P_6 \\
C_{12} &= P_1 + P_2 \\
C_{21} &= P_3 + P_4 \\
C_{22} &= P_5 + P_1 - P_3 - P_7
\end{aligned}
$$

**Complexity:** With 7 recursive multiplications of half-size matrices and $\Theta(n^2)$ additions:

$$
T(n) = 7\,T\!\left(\frac{n}{2}\right) + \Theta(n^2) = \Theta\!\left(n^{\log_2 7}\right) \approx \Theta(n^{2.807})
$$

**Conclusion:** Strassen's algorithm runs in about $n^{2.81}$, beating the classical $n^3$ method for large $n$, at the cost of more additions and reduced numerical stability.

---

#### Q.2 Write the dynamic programming solution for matrix chain multiplication with an example.
**Answer:**  
**Problem:** Given matrices $A_1, A_2, \dots, A_n$ with dimensions $p_0 \times p_1, p_1 \times p_2, \dots$, find the parenthesization that minimizes scalar multiplications.

**Recurrence:** Let $m[i][j]$ be the minimum cost to multiply $A_i \cdots A_j$:

$$
m[i][j] = \begin{cases} 0 & i = j \\ \min\limits_{i \le k < j}\{\, m[i][k] + m[k+1][j] + p_{i-1}\,p_k\,p_j \,\} & i < j \end{cases}
$$

**Example:** Matrices with dimensions $p = \langle 10, 20, 30, 40, 30 \rangle$, i.e. $A_1(10{\times}20),\, A_2(20{\times}30),\, A_3(30{\times}40),\, A_4(40{\times}30)$.

**Chains of length 2:**

$$
\begin{aligned}
m[1][2] &= 10 \cdot 20 \cdot 30 = 6000 \\
m[2][3] &= 20 \cdot 30 \cdot 40 = 24000 \\
m[3][4] &= 30 \cdot 40 \cdot 30 = 36000
\end{aligned}
$$

**Chains of length 3:**

$$
\begin{aligned}
m[1][3] &= \min\begin{cases} m[1][1]+m[2][3]+10{\cdot}20{\cdot}40 = 24000 + 8000 = 32000 \\ m[1][2]+m[3][3]+10{\cdot}30{\cdot}40 = 6000 + 12000 = \mathbf{18000}\;(k=2) \end{cases} \\
m[2][4] &= \min\begin{cases} m[2][2]+m[3][4]+20{\cdot}30{\cdot}30 = 36000 + 18000 = 54000 \\ m[2][3]+m[4][4]+20{\cdot}40{\cdot}30 = 24000 + 24000 = \mathbf{48000}\;(k=3) \end{cases}
\end{aligned}
$$

**Full chain (length 4):**

$$
m[1][4] = \min\begin{cases} m[1][1]+m[2][4]+10{\cdot}20{\cdot}30 = 48000 + 6000 = 54000 \\ m[1][2]+m[3][4]+10{\cdot}30{\cdot}30 = 42000 + 9000 = 51000 \\ m[1][3]+m[4][4]+10{\cdot}40{\cdot}30 = 18000 + 12000 = \mathbf{30000}\;(k=3) \end{cases}
$$

**`m[ ]` table (cost in scalar multiplications):**

| $i \backslash j$ | 1 | 2 | 3 | 4 |
| :---: | :---: | :---: | :---: | :---: |
| **1** | 0 | 6000 | 18000 | **30000** |
| **2** | | 0 | 24000 | 48000 |
| **3** | | | 0 | 36000 |
| **4** | | | | 0 |

**`s[ ]` table (optimal split $k$):** $s[1][4] = 3$, $s[1][3] = 2$.

**Optimal parenthesization:** $s[1][4]=3 \Rightarrow (A_1A_2A_3)(A_4)$; $s[1][3]=2 \Rightarrow ((A_1A_2)A_3)$. Hence:

$$\mathbf{(((A_1 A_2) A_3) A_4)} \text{ with minimum cost } \mathbf{30000} \text{ multiplications.}$$

**Complexity:** $O(n^3)$ time, $O(n^2)$ space.

---

#### Q.3 Describe in detail the working of the Boyer-Moore algorithm with bad character and good suffix rules.
**Answer:**  
**Boyer-Moore** is a pattern-matching algorithm that compares the pattern with the text **from right to left** and, on a mismatch, uses two heuristics to shift the pattern by large amounts, often skipping many characters. Its best case is sublinear, about $O(n/m)$.

**Setup:** Pattern $P$ of length $m$, text $T$ of length $n$. Align $P$ under $T$; compare $P[m-1]$ down to $P[0]$.

**1. Bad Character Rule:**  
On a mismatch at text character $c$, shift the pattern so that the **last occurrence** of $c$ in $P$ (to the left of the mismatch) aligns with the mismatched text position. If $c$ does not occur in $P$, shift the whole pattern past $c$.

$$
\text{shift} = \max\big(1,\; j - \text{lastOcc}[c]\big)
$$

where $j$ is the mismatch index in $P$.

**2. Good Suffix Rule:**  
When a suffix $t$ of $P$ has matched before the mismatch, shift $P$ so that:
- another occurrence of $t$ inside $P$ aligns with the matched text, **or**
- if no full re-occurrence exists, the longest prefix of $P$ that is a suffix of $t$ aligns.

**Combining:** At each mismatch, take the **maximum** of the two shifts to move the pattern as far right as safely possible.

**Example:** $T = $ `AABAACAADAABAABA`, $P = $ `AABA`.  
Align at start, compare right-to-left: `A` matches, `B` matches, `A` matches, `A` matches — occurrence found at index 0. After a match, shift by the good-suffix shift. Later, at a mismatched character not in $P$ (e.g., `C` or `D`), the **bad character rule** shifts the pattern fully past it, skipping comparisons.

**Summary:** Preprocessing of the two tables takes $O(m + |\Sigma|)$; matching is $O(nm)$ worst case but typically **sublinear** in practice, which is why Boyer-Moore is the standard in text editors and `grep`.

---

#### Q.4 Explain how to prove a problem is NP complete using reduction. Use example.
**Answer:**  
A problem $X$ is proven **NP-complete** in **two steps**:

**Step 1 — Show $X \in$ NP:** Give a *certificate* (candidate solution) that can be *verified* in polynomial time.

**Step 2 — Show $X$ is NP-hard:** Pick a **known NP-complete** problem $Y$ and build a **polynomial-time reduction** $Y \le_p X$: transform any instance of $Y$ into an instance of $X$ such that
$$Y \text{ is a "yes" instance} \iff X \text{ is a "yes" instance}.$$

Because $Y$ is NP-complete and $Y \le_p X$, every problem in NP reduces to $X$ (via $Y$), so $X$ is NP-hard. NP-hard $+$ in NP $\Rightarrow$ **NP-complete**.

**Example — Independent Set (IS) is NP-complete via Clique:**

1. **IS $\in$ NP:** Given a set $S$ of vertices, verify $|S| \ge k$ and that no two vertices in $S$ are adjacent — $O(V + E)$, polynomial.
2. **Reduction (Clique $\le_p$ IS):** Given graph $G$ and integer $k$ for Clique, construct the **complement** graph $\bar{G}$ (built in polynomial time). Then:
$$G \text{ has a clique of size } k \iff \bar{G} \text{ has an independent set of size } k,$$
because a set of vertices mutually adjacent in $G$ is mutually non-adjacent in $\bar{G}$.

Since Clique is NP-complete and reduces to IS, **Independent Set is NP-complete**. $\blacksquare$

The key is that the reduction must run in polynomial time and preserve "yes"/"no" answers in both directions.

---

#### Q.5 Write short notes on any two: (i) Multicommodity flow, (ii) Flow shop scheduling, (iii) Network capacity assignment.
**Answer:**

**(i) Multicommodity Flow:**  
A generalization of the max-flow problem where **several distinct commodities** (each with its own source $s_i$, sink $t_i$, and demand $d_i$) share the **same network**. Each edge has a single capacity shared across all commodities. Constraints:
- **Capacity:** For each edge, the sum of flows of all commodities $\le$ edge capacity.
- **Conservation:** For each commodity, flow is conserved at every node except its own source/sink.

The feasibility version (meet all demands) can be solved in polynomial time by **linear programming**, but the integer version is NP-hard. It models telecom routing, traffic, and logistics where multiple flows compete for shared links.

**(ii) Flow Shop Scheduling:**  
A scheduling problem with $n$ jobs to be processed on $m$ machines in the **same fixed order** (machine 1, then 2, …, then $m$). Each job has a known processing time on each machine. The goal is to find a job sequence minimizing the **makespan** (total completion time of the last job).
- For **2 machines**, **Johnson's Rule** gives the optimal sequence in $O(n \log n)$: schedule jobs with smaller time on machine 1 first (ascending), and jobs with smaller time on machine 2 last.
- For **3 or more machines**, flow shop scheduling is **NP-hard**, solved by branch-and-bound or heuristics.

---

## Paper 2: B.Tech. V-Sem (Main & Back) Exam Nov/Dec 2025 (`5E1755`)

- **Course / Subject:** `5CS4-05` Analysis of Algorithms (`CS, IT, AID, CAI, CCS, CDS, CIT`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is the time complexity of Merge Sort and why?
**Answer:**  
Merge Sort runs in $\Theta(n \log n)$ in all cases. It recursively splits the array into two halves ($\log n$ levels) and merges each level in $\Theta(n)$ time: $T(n) = 2T(n/2) + \Theta(n) = \Theta(n \log n)$.

---

#### Q.2 Define Big-O notation with examples and graphs.
**Answer:**  
$f(n) = O(g(n))$ means $\exists\, c, n_0 > 0$ such that $0 \le f(n) \le c\,g(n)$ for all $n \ge n_0$ — an **asymptotic upper bound**. *Example:* $2n^2 + 3n = O(n^2)$. Graphically, $c\,g(n)$ lies above $f(n)$ for all $n \ge n_0$.

---

#### Q.3 What is the basic idea of the Divide and Conquer method?
**Answer:**  
**Divide** the problem into independent subproblems, **conquer** each by solving recursively (base case solved directly), and **combine** the subsolutions into the overall solution (e.g., Merge Sort, Binary Search).

---

#### Q.4 How does the Greedy method differ from Dynamic Programming?
**Answer:**  
Greedy makes a single **locally optimal** choice at each step and never reconsiders; DP explores **all overlapping subproblems**, stores their results, and combines them for a **globally optimal** solution. Greedy is faster but not always correct.

---

#### Q.5 What is the time complexity of the 0/1 Knapsack using DP?
**Answer:**  
$O(nW)$ time and $O(nW)$ space, where $n$ is the number of items and $W$ the capacity. This is **pseudo-polynomial**, since it depends on the numeric value $W$, not just the input size.

---

#### Q.6 What is the principle behind the Rabin-Karp algorithm?
**Answer:**  
Rabin-Karp uses **hashing**: it computes a rolling hash of the pattern and of each text window. Windows whose hash matches the pattern's hash are then verified character-by-character. The rolling hash updates in $O(1)$, giving average $O(n + m)$.

---

#### Q.7 What makes a problem NP-Complete?
**Answer:**  
A problem is **NP-complete** if (1) it is in **NP** (a solution is verifiable in polynomial time) and (2) it is **NP-hard** (every NP problem reduces to it in polynomial time). It is among the hardest problems in NP.

---

#### Q.8 State Cook's Theorem in brief.
**Answer:**  
**Cook's Theorem:** The **Boolean Satisfiability problem (SAT)** is NP-complete. It was the first problem shown to be NP-complete, establishing that every NP problem reduces to SAT in polynomial time.

---

#### Q.9 Give one example each of Las Vegas and Monte Carlo algorithms.
**Answer:**  
- **Las Vegas:** Randomized Quick Sort — always sorts correctly; running time is random.
- **Monte Carlo:** Miller-Rabin primality test — fast, fixed time, but may wrongly declare a composite "prime" with small probability.

---

#### Q.10 What is the approximation ratio for the Vertex Cover problem using greedy algorithm?
**Answer:**  
The standard **2-approximation** algorithm (repeatedly pick both endpoints of an uncovered edge) gives a vertex cover at most **twice** the optimal size, i.e., approximation ratio $= \mathbf{2}$.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Trace the steps of Merge Sort on the array: [38, 27, 43, 3, 9, 82, 10].
**Solution:**

**Divide phase** (split until single elements):
```text
[38, 27, 43, 3, 9, 82, 10]
   /                  \
[38, 27, 43, 3]     [9, 82, 10]
   /       \          /      \
[38,27]  [43,3]    [9,82]   [10]
  / \      / \      / \
[38][27] [43][3]  [9][82]
```

**Conquer (merge) phase:**

$$
\begin{aligned}
[38],[27] &\to [27, 38] \\
[43],[3] &\to [3, 43] \\
[27,38],[3,43] &\to [3, 27, 38, 43] \\
[9],[82] &\to [9, 82] \\
[9,82],[10] &\to [9, 10, 82] \\
[3,27,38,43],[9,10,82] &\to [3, 9, 10, 27, 38, 43, 82]
\end{aligned}
$$

**Sorted array:** $\mathbf{[3, 9, 10, 27, 38, 43, 82]}$.

---

#### Q.2 Solve the 0/1 Knapsack problem with weights = [2, 3, 4, 5], Values = [3, 4, 5, 6], capacity = 5 using dynamic programming.
**Solution:** Items: $I_1(w{=}2, v{=}3),\, I_2(3,4),\, I_3(4,5),\, I_4(5,6)$; capacity $W = 5$.

DP: $K[i][w] = \max\big(K[i-1][w],\; v_i + K[i-1][w - w_i]\big)$.

| Item $\backslash$ w | 0 | 1 | 2 | 3 | 4 | 5 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **0 (none)** | 0 | 0 | 0 | 0 | 0 | 0 |
| **$I_1$ (2,3)** | 0 | 0 | 3 | 3 | 3 | 3 |
| **$I_2$ (3,4)** | 0 | 0 | 3 | 4 | 4 | **7** |
| **$I_3$ (4,5)** | 0 | 0 | 3 | 4 | 5 | 7 |
| **$I_4$ (5,6)** | 0 | 0 | 3 | 4 | 5 | 7 |

**Maximum value** $= K[4][5] = \mathbf{7}$.

**Items chosen (traceback):** Value 7 at capacity 5 comes from $I_1 + I_2$ (weights $2 + 3 = 5$, values $3 + 4 = 7$).

**Answer:** Select items **$I_1$ and $I_2$**, total weight $= 5$, maximum value $= \mathbf{7}$.

---

#### Q.3 Find the optimal job sequence for maximum profit from: Jobs = [(J1,100,2), (J2,19,1), (J3,27,2), (J4,25,1), (J5,15,3)] where each tuple is (job ID, profit, deadline).
**Solution:** Each job takes 1 unit of time; schedule to maximize profit before deadlines.

**Step 1 — Sort by profit (descending):** $J_1(100, d{=}2),\, J_3(27, d{=}2),\, J_4(25, d{=}1),\, J_2(19, d{=}1),\, J_5(15, d{=}3)$.

Maximum deadline $= 3 \Rightarrow$ time slots $[1], [2], [3]$.

**Step 2 — Assign each job to the latest free slot $\le$ its deadline:**

| Job | Profit | Deadline | Slot assigned |
| :---: | :---: | :---: | :--- |
| $J_1$ | 100 | 2 | Slot 2 |
| $J_3$ | 27 | 2 | Slot 1 (slot 2 taken) |
| $J_4$ | 25 | 1 | — rejected (slot 1 taken) |
| $J_2$ | 19 | 1 | — rejected (slot 1 taken) |
| $J_5$ | 15 | 3 | Slot 3 |

**Final schedule:** Slot 1 $= J_3$, Slot 2 $= J_1$, Slot 3 $= J_5$.

**Optimal sequence:** $\mathbf{J_3 \to J_1 \to J_5}$, **maximum profit** $= 27 + 100 + 15 = \mathbf{142}$.

---

#### Q.4 Construct the prefix table (LPS array) for the KMP pattern ABABAC.
**Solution:** Pattern $P = $ `A B A B A C` (indices 0–5). $\text{lps}[i] = $ length of longest proper prefix that is also a suffix of $P[0\ldots i]$.

| $i$ | $P[i]$ | Comparison | $\text{lps}[i]$ |
| :---: | :---: | :--- | :---: |
| 0 | A | base case | 0 |
| 1 | B | $B \ne A$ | 0 |
| 2 | A | $A = P[0]$ | 1 |
| 3 | B | $B = P[1]$ | 2 |
| 4 | A | $A = P[2]$ | 3 |
| 5 | C | $C \ne P[3], \ne P[2], \ne P[1], \ne P[0]$ | 0 |

**LPS array** $= \mathbf{[0,\, 0,\, 1,\, 2,\, 3,\, 0]}$.

---

#### Q.5 Demonstrate the NP-Completeness of the Vertex Cover problem through reduction from SAT or another NP-Complete problem.
**Solution:**

**(1) VC $\in$ NP:** Given a candidate set $S$, check $|S| \le k$ and that every edge has an endpoint in $S$ — verifiable in $O(V + E)$, polynomial time.

**(2) NP-hard — reduce 3-SAT $\to$ VC:** Given a 3-CNF formula with $n$ variables and $m$ clauses, build graph $G$:
- **Variable gadget:** for each variable $x_i$, an edge between vertices $x_i$ and $\bar{x_i}$ (forces $\ge 1$ vertex per edge, i.e., choosing a truth value).
- **Clause gadget:** for each clause, a triangle on its 3 literals (forces $\ge 2$ vertices per triangle).
- **Connecting edges:** join each clause-triangle vertex to the matching literal vertex.

Set $k = n + 2m$. Then $G$ has a vertex cover of size $k$ **iff** the formula is satisfiable: the $n$ vertices from variable edges encode a satisfying assignment, and the $2m$ clause vertices cover each triangle while the one uncovered literal per clause corresponds to a true literal satisfying that clause.

The construction is polynomial. Since 3-SAT is NP-complete, **Vertex Cover is NP-hard**, and with (1), **Vertex Cover is NP-complete**. $\blacksquare$

---

#### Q.6 Apply Strassen's algorithm to multiply: A = [[1,2],[3,4]], B = [[5,6],[7,8]].
**Solution:** With $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$, $B = \begin{bmatrix} 5 & 6 \\ 7 & 8 \end{bmatrix}$:

$$
\begin{aligned}
P_1 &= A_{11}(B_{12}-B_{22}) = 1(6-8) = -2 \\
P_2 &= (A_{11}+A_{12})B_{22} = (1+2)(8) = 24 \\
P_3 &= (A_{21}+A_{22})B_{11} = (3+4)(5) = 35 \\
P_4 &= A_{22}(B_{21}-B_{11}) = 4(7-5) = 8 \\
P_5 &= (A_{11}+A_{22})(B_{11}+B_{22}) = (5)(13) = 65 \\
P_6 &= (A_{12}-A_{22})(B_{21}+B_{22}) = (-2)(15) = -30 \\
P_7 &= (A_{11}-A_{21})(B_{11}+B_{12}) = (-2)(11) = -22
\end{aligned}
$$

$$
\begin{aligned}
C_{11} &= P_5 + P_4 - P_2 + P_6 = 65 + 8 - 24 - 30 = 19 \\
C_{12} &= P_1 + P_2 = -2 + 24 = 22 \\
C_{21} &= P_3 + P_4 = 35 + 8 = 43 \\
C_{22} &= P_5 + P_1 - P_3 - P_7 = 65 - 2 - 35 + 22 = 50
\end{aligned}
$$

$$
\mathbf{AB = \begin{bmatrix} 19 & 22 \\ 43 & 50 \end{bmatrix}}
$$

(Verified against direct multiplication.)

---

#### Q.7 Find the minimal spanning tree (MST) for the weighted graph using Kruskal's algorithm.
**Solution:** Vertices $\{A, B, C, D, E\}$; Edges: $(A{-}B, 1), (A{-}C, 2), (B{-}C, 3), (C{-}D, 4), (D{-}E, 5), (B{-}E, 6)$.

**Step 1 — Sort edges by weight:** $AB(1), AC(2), BC(3), CD(4), DE(5), BE(6)$.

**Step 2 — Add edges, skipping any that form a cycle (union-find):**

| Edge | Weight | Action | Reason |
| :---: | :---: | :--- | :--- |
| $A{-}B$ | 1 | **Add** | No cycle |
| $A{-}C$ | 2 | **Add** | No cycle |
| $B{-}C$ | 3 | Skip | B, C already connected |
| $C{-}D$ | 4 | **Add** | No cycle |
| $D{-}E$ | 5 | **Add** | No cycle — all 5 vertices joined |
| $B{-}E$ | 6 | Skip | Already spanning (4 edges) |

**MST edges:** $A{-}B, A{-}C, C{-}D, D{-}E$.

**Total MST weight** $= 1 + 2 + 4 + 5 = \mathbf{12}$.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Design a hybrid sorting algorithm combining Merge Sort and Insertion Sort and analyze its time complexity.
**Answer:**  
Merge Sort is $\Theta(n \log n)$ but incurs recursion and merging overhead, which is costly for **small** subarrays. Insertion Sort is $\Theta(n^2)$ overall but very fast on small or nearly-sorted inputs due to low constants and cache-friendliness. A **hybrid** (used in real libraries such as Timsort) exploits both.

**Idea:** Run Merge Sort recursively, but when a subarray's size drops to a threshold $k$ (typically 16–32), sort that subarray with **Insertion Sort** instead of recursing further.

**Algorithm:**
```text
HYBRID_SORT(A, left, right, k):
    if (right - left + 1) <= k:
        INSERTION_SORT(A, left, right)
    else:
        mid = (left + right) / 2
        HYBRID_SORT(A, left, mid, k)
        HYBRID_SORT(A, mid+1, right, k)
        MERGE(A, left, mid, right)
```

**Complexity analysis:**
- There are $n/k$ blocks of size $k$, each sorted by Insertion Sort in $O(k^2)$: total leaf cost $= \dfrac{n}{k}\cdot O(k^2) = O(nk)$.
- The merge tree now has height $\log(n/k)$, and each level merges in $O(n)$: merge cost $= O\!\big(n \log(n/k)\big)$.

$$
T(n) = O(nk) + O\!\left(n \log \frac{n}{k}\right)
$$

For a **constant** $k$, this simplifies to $O(n \log n)$ asymptotically, identical to Merge Sort, but with **smaller constant factors** and fewer recursive calls — so it is faster in practice.

**Conclusion:** The hybrid keeps the $\Theta(n \log n)$ worst case while reducing overhead on small subarrays; choosing $k \approx 16\text{–}32$ typically gives the best measured performance.

---

#### Q.2 Evaluate the suitability of Greedy vs Dynamic Programming approaches for solving the 0/1 Knapsack problem.
**Answer:**

**Greedy approach for 0/1 Knapsack:** A greedy strategy (e.g., pick items by highest value/weight ratio) **does not guarantee optimality** for 0/1 knapsack, because items cannot be fractioned — a locally best item may block a better combination.

*Counterexample:* Items $A(v{=}60, w{=}10),\, B(v{=}100, w{=}20),\, C(v{=}120, w{=}30)$; capacity $W = 50$.
- Ratios: $A = 6,\ B = 5,\ C = 4$. Greedy picks $A$ then $B$ (weight 30, value 160); $C$ no longer fits fully. Greedy value $= \mathbf{160}$.
- Optimal (DP): pick $B + C$ (weight 50, value $\mathbf{220}$). **Greedy fails.**

(Greedy *is* optimal for the **fractional** knapsack, where $C$ could be partially taken.)

**Dynamic Programming approach:** DP builds a table $K[i][w]$ considering, for each item, "include" vs "exclude," and always finds the optimal subset:

$$
K[i][w] = \max\big(K[i-1][w],\; v_i + K[i-1][w - w_i]\big)
$$

- **Time:** $O(nW)$, **Space:** $O(nW)$ (reducible to $O(W)$).
- **Guarantee:** Always optimal.

**Evaluation table:**

| Criterion | Greedy | Dynamic Programming |
| :--- | :--- | :--- |
| Optimality for 0/1 | **Not guaranteed** | **Always optimal** |
| Time complexity | $O(n \log n)$ | $O(nW)$ |
| Space | $O(1)$ | $O(nW)$ |
| Best suited for | Fractional knapsack | 0/1 knapsack |

**Conclusion:** For **0/1 knapsack, Dynamic Programming is the suitable choice** because it guarantees the optimal answer, whereas greedy can be wrong. Greedy is preferable only for the fractional variant or when a fast approximate answer suffices.

---

#### Q.3 Propose a randomized algorithm for prime number detection and classify it as Las Vegas or Monte Carlo.
**Answer:**  
A practical randomized primality test is the **Miller-Rabin test**, based on Fermat's little theorem and the properties of square roots of unity modulo a prime.

**Algorithm (Miller-Rabin):** To test odd $n > 2$:
1. Write $n - 1 = 2^s \cdot d$ with $d$ odd.
2. Repeat $k$ times (each a "witness" round):
   - Pick a random base $a \in [2,\, n-2]$.
   - Compute $x = a^d \bmod n$.
   - If $x = 1$ or $x = n - 1$, this round passes (go to next round).
   - Otherwise square $x$ up to $s - 1$ times; if it ever equals $n - 1$, the round passes.
   - If no pass occurs, **return "COMPOSITE"** (definitely composite).
3. If all $k$ rounds pass, **return "PROBABLY PRIME."**

**Analysis / error:** If $n$ is prime, the test always says "probably prime" (no false negatives). If $n$ is composite, each round fails to detect it with probability $\le \tfrac14$; after $k$ independent rounds, the error probability is $\le (1/4)^k$, which can be made negligibly small.

**Classification:** Because the algorithm runs in **fixed/bounded time** but may **err** (declaring a composite "probably prime" with small probability), it is a **Monte Carlo algorithm** — specifically a *one-sided-error* (co-RP) test: "COMPOSITE" is always correct, "PRIME" is correct with high probability.

*(Running it repeatedly until an answer is certain would instead give a Las Vegas style, but the standard Miller-Rabin is Monte Carlo.)*

---

#### Q.4 Evaluate the efficiency of different pattern matching algorithms for varying pattern lengths and repetitions.
**Answer:** Let $n = $ text length, $m = $ pattern length, $|\Sigma| = $ alphabet size.

| Algorithm | Preprocessing | Best Case | Worst Case | Extra Space |
| :--- | :---: | :---: | :---: | :---: |
| **Naive (Brute Force)** | — | $O(n)$ | $O(nm)$ | $O(1)$ |
| **KMP** | $O(m)$ | $O(n)$ | $O(n + m)$ | $O(m)$ |
| **Rabin-Karp** | $O(m)$ | $O(n + m)$ | $O(nm)$ | $O(1)$ |
| **Boyer-Moore** | $O(m + |\Sigma|)$ | $O(n/m)$ | $O(nm)$ | $O(m + |\Sigma|)$ |

**Evaluation by scenario:**

1. **Short patterns, few repetitions:** The naive method is acceptable; overhead of preprocessing is not justified.
2. **Patterns with many repeated sub-patterns (e.g., `AAAA`, `ABAB`):** Naive and Boyer-Moore degrade toward $O(nm)$; **KMP** is best because its failure function guarantees linear $O(n + m)$ regardless of repetitions.
3. **Long patterns over large alphabets (natural text):** **Boyer-Moore** excels — its bad-character rule skips large chunks, giving near $O(n/m)$ behavior; this is why editors and `grep` use it.
4. **Multiple-pattern or numeric/plagiarism search:** **Rabin-Karp** is attractive because hashing extends naturally to many patterns, though a poor hash causes spurious collisions and worst case $O(nm)$.

**Conclusion:** No single algorithm dominates — **KMP** is the safe linear choice (strong with repetitions), **Boyer-Moore** is fastest in practice for long patterns on large alphabets, **Rabin-Karp** suits multi-pattern search, and **naive** suffices only for tiny inputs.

---

#### Q.5 Construct a reduction from 3-SAT to Vertex Cover to demonstrate NP-Completeness.
**Answer:**  
**Goal:** Show 3-SAT $\le_p$ Vertex Cover, establishing VC is NP-hard (hence NP-complete, since VC $\in$ NP).

**Given:** A 3-CNF formula $\phi$ with $n$ variables $x_1, \dots, x_n$ and $m$ clauses $C_1, \dots, C_m$.

**Construction of graph $G$:**

1. **Variable gadgets:** For each variable $x_i$, create two vertices $x_i$ and $\bar{x_i}$ joined by an edge. Covering this edge forces picking at least one of $\{x_i, \bar{x_i}\}$ — this encodes the truth assignment of $x_i$.

2. **Clause gadgets:** For each clause $C_j = (\ell_1 \lor \ell_2 \lor \ell_3)$, create a **triangle** on three vertices $c_{j1}, c_{j2}, c_{j3}$. Covering all edges of a triangle needs at least **2** of its 3 vertices.

3. **Connecting edges:** Connect each clause-vertex $c_{jp}$ to the variable-gadget vertex corresponding to its literal $\ell_p$.

**Budget:** Set $k = n + 2m$.

**Correctness (both directions):**
- **($\phi$ satisfiable $\Rightarrow$ VC of size $k$):** From a satisfying assignment, put the true literal of each variable gadget into the cover ($n$ vertices). In each clause, at least one literal is true; put the **other two** clause-vertices into the cover ($2m$ vertices). The true literal's connecting edge is already covered by the chosen variable vertex. Total $= n + 2m = k$.
- **(VC of size $k \Rightarrow \phi$ satisfiable):** Any cover must use $\ge 1$ vertex per variable edge ($n$) and $\ge 2$ per triangle ($2m$); with budget exactly $k = n + 2m$, it uses *exactly* one per variable (a consistent assignment) and two per triangle. The uncovered clause-vertex forces its connecting literal to be chosen "true" in the assignment, so every clause has a satisfied literal — $\phi$ is satisfiable.

**Polynomial time:** $G$ has $2n + 3m$ vertices and is built in $O(n + m)$ time.

**Conclusion:** 3-SAT $\le_p$ Vertex Cover; since 3-SAT is NP-complete, **Vertex Cover is NP-complete**. $\blacksquare$

---

## Paper 3: B.Tech. V-Sem (Main/Back) Exam Jan/Feb 2024 (`5E1755`)

- **Course / Subject:** `5AID4-05` Analysis of Algorithms (`CS, IT, AID, CAI, CIT, CDS, CSD, CCS`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is knapsack problem? Define two variants of Knapsack problem.
**Answer:**  
The **knapsack problem** selects items (each with a weight and value) to maximize total value without exceeding a weight capacity. **Variants:** (i) **0/1 Knapsack** — each item taken whole or not at all (solved by DP); (ii) **Fractional Knapsack** — items may be split (solved greedily).

---

#### Q.2 Difference between Dynamic Programming and Greedy Method.
**Answer:**  
**Greedy** makes one locally optimal choice per step and never revisits it; it is fast but not always optimal. **Dynamic Programming** solves all overlapping subproblems, stores results, and combines them, guaranteeing a globally optimal solution at higher space cost.

---

#### Q.3 What do you understand by Approximation Algorithm? Give two examples.
**Answer:**  
An **approximation algorithm** finds a near-optimal solution to an (often NP-hard) optimization problem in polynomial time, with a provable bound (ratio) on how far it is from optimal. **Examples:** 2-approximation for **Vertex Cover**; nearest-neighbor / MST-based approximation for **TSP**.

---

#### Q.4 Give recurrence relation for Merge Sort and solve the recurrence to find its time complexity.
**Answer:**  
Recurrence: $T(n) = 2T(n/2) + \Theta(n)$. By the Master Method, $a = 2, b = 2 \Rightarrow n^{\log_2 2} = n$; since $f(n) = \Theta(n)$ matches (Case 2):
$$T(n) = \Theta(n \log n).$$

---

#### Q.5 What do you mean by Pattern Matching? Name any two pattern matching Algorithms.
**Answer:**  
**Pattern matching** is finding all occurrences of a pattern string within a larger text string. **Two algorithms:** **Knuth-Morris-Pratt (KMP)** and **Rabin-Karp** (also Boyer-Moore).

---

#### Q.6 State Cook's Theorem.
**Answer:**  
**Cook's Theorem:** The Boolean Satisfiability problem (**SAT**) is NP-complete — every problem in NP can be reduced to SAT in polynomial time. It was the first NP-complete problem identified.

---

#### Q.7 What is Minimum Spanning Tree? Name any two algorithms used to find it.
**Answer:**  
A **Minimum Spanning Tree (MST)** of a connected weighted graph is a spanning tree (connects all vertices, no cycles) with minimum total edge weight. **Algorithms:** **Kruskal's** and **Prim's**.

---

#### Q.8 Define Time complexity with its Notation.
**Answer:**  
**Time complexity** measures the amount of time an algorithm takes as a function of input size $n$. It is expressed with asymptotic notations: **$O$** (upper bound), **$\Omega$** (lower bound), and **$\Theta$** (tight bound).

---

#### Q.9 Order the following time complexities in increasing order: n, 2^n, log₂n, 1, 3^n, n log₂n, n³.
**Answer:**
$$1 < \log_2 n < n < n \log_2 n < n^3 < 2^n < 3^n$$

---

#### Q.10 Define lower Bound Theory.
**Answer:**  
**Lower bound theory** determines the minimum amount of work (comparisons, operations) that *any* algorithm must perform to solve a problem. For example, any comparison-based sort needs $\Omega(n \log n)$ comparisons, proving sorts like Merge Sort are asymptotically optimal.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Solve the following recurrence relations using Master's method: (a) T(n) = 4T(√n) + lg⁵ n; (b) T(n) = T(9n/10) + n.
**Solution:**

**(a) $T(n) = 4T(\sqrt{n}) + \lg^5 n$** (where $\lg = \log_2$):  
Substitute $n = 2^k \Rightarrow k = \lg n$, and let $S(k) = T(2^k)$. Then $\sqrt{n} = 2^{k/2}$, so:
$$S(k) = 4\,S(k/2) + k^5$$
Apply the Master Method with $a = 4,\, b = 2$: $k^{\log_2 4} = k^2$. Here $f(k) = k^5 = \Omega(k^{2 + \varepsilon})$ (Case 3), and regularity holds ($4(k/2)^5 = k^5/8 \le c\,k^5$). Hence $S(k) = \Theta(k^5)$, and back-substituting $k = \lg n$:
$$\boxed{T(n) = \Theta(\lg^5 n)}$$

**(b) $T(n) = T(9n/10) + n$:**  
Here $a = 1,\, b = 10/9$: $n^{\log_b a} = n^0 = 1$. Since $f(n) = n = \Omega(n^{0 + \varepsilon})$ (Case 3), and regularity holds ($1 \cdot (9n/10) = 0.9\,n \le c\,n$):
$$\boxed{T(n) = \Theta(n)}$$

---

#### Q.2 A = <a c b a e d>, B = <a b c a d f>. If D is an LCS of A and B then find D using dynamic programming (show the LCS table).
**Solution:** $A = \langle a, c, b, a, e, d \rangle$, $B = \langle a, b, c, a, d, f \rangle$. Build $c[i][j] = $ length of LCS of prefixes.

| | $\varnothing$ | a | b | c | a | d | f |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$\varnothing$** | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **a** | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| **c** | 0 | 1 | 1 | 2 | 2 | 2 | 2 |
| **b** | 0 | 1 | 2 | 2 | 2 | 2 | 2 |
| **a** | 0 | 1 | 2 | 2 | 3 | 3 | 3 |
| **e** | 0 | 1 | 2 | 2 | 3 | 3 | 3 |
| **d** | 0 | 1 | 2 | 2 | 3 | 4 | 4 |

**LCS length** $= c[6][6] = 4$. **Traceback** (diagonal on matches): $d \to a \to c \to a$ (collected in reverse).

**LCS** $D = \mathbf{\langle a, c, a, d \rangle}$ (length **4**).

*Check:* `a c a d` is a subsequence of both $A$ (positions 1,2,4,6) and $B$ (positions 1,3,4,5). ✓

---

#### Q.3 Explain Best case, Average case and Worst case running time of Quick Sort.
**Answer:** Quick Sort's performance depends on how balanced the pivot partitions are.

1. **Best Case — $\Theta(n \log n)$:** The pivot splits the array into two equal halves each time:
$$T(n) = 2T(n/2) + \Theta(n) = \Theta(n \log n).$$

2. **Average Case — $\Theta(n \log n)$:** Over all input permutations, partitions are "reasonably" balanced on average. Expected comparisons $\approx 1.39\,n \log_2 n$, so still $\Theta(n \log n)$.

3. **Worst Case — $\Theta(n^2)$:** The pivot is always the smallest/largest element (e.g., already sorted input with first/last element as pivot), giving partitions of sizes $0$ and $n-1$:
$$T(n) = T(n-1) + \Theta(n) = \Theta(n^2).$$

**Mitigation:** Randomized pivot selection or median-of-three makes the worst case highly unlikely, so Quick Sort runs in $\Theta(n \log n)$ in practice.

---

#### Q.4 Use Strassen's Matrix multiplication to compute the product: A = [[1,2],[6,3]], B = [[5,7],[3,1]].
**Solution:** $A = \begin{bmatrix} 1 & 2 \\ 6 & 3 \end{bmatrix}$, $B = \begin{bmatrix} 5 & 7 \\ 3 & 1 \end{bmatrix}$.

$$
\begin{aligned}
P_1 &= A_{11}(B_{12}-B_{22}) = 1(7-1) = 6 \\
P_2 &= (A_{11}+A_{12})B_{22} = (3)(1) = 3 \\
P_3 &= (A_{21}+A_{22})B_{11} = (9)(5) = 45 \\
P_4 &= A_{22}(B_{21}-B_{11}) = 3(3-5) = -6 \\
P_5 &= (A_{11}+A_{22})(B_{11}+B_{22}) = (4)(6) = 24 \\
P_6 &= (A_{12}-A_{22})(B_{21}+B_{22}) = (-1)(4) = -4 \\
P_7 &= (A_{11}-A_{21})(B_{11}+B_{12}) = (-5)(12) = -60
\end{aligned}
$$

$$
\begin{aligned}
C_{11} &= P_5 + P_4 - P_2 + P_6 = 24 - 6 - 3 - 4 = 11 \\
C_{12} &= P_1 + P_2 = 6 + 3 = 9 \\
C_{21} &= P_3 + P_4 = 45 - 6 = 39 \\
C_{22} &= P_5 + P_1 - P_3 - P_7 = 24 + 6 - 45 + 60 = 45
\end{aligned}
$$

$$
\mathbf{AB = \begin{bmatrix} 11 & 9 \\ 39 & 45 \end{bmatrix}}
$$

(Verified against direct multiplication.)

---

#### Q.5 What do you understand by Randomized Algorithm? Explain Las Vegas and Monte Carlo Algorithm.
**Answer:**  
A **randomized algorithm** makes random choices during execution, so its running time and/or output depend on a random source in addition to the input. Randomization often simplifies algorithms and avoids worst-case inputs.

1. **Las Vegas Algorithm:**  
   **Always produces a correct result**; only the **running time** is random.  
   *Example:* **Randomized Quick Sort** — a random pivot gives expected $O(n \log n)$ time, and the output is always correctly sorted.

2. **Monte Carlo Algorithm:**  
   Runs in **bounded (fixed) time** but may produce an **incorrect result** with some small probability; the error can be reduced by repeated independent runs.  
   *Example:* **Miller-Rabin primality test** — fast, but may wrongly declare a composite "prime" with probability $\le (1/4)^k$ after $k$ rounds.

**Summary:** Las Vegas gambles on **time** (never on correctness); Monte Carlo gambles on **correctness** (never on time).

---

#### Q.6 Why is Huffman code better than fixed length code? Find Huffman code for: a:37, b:18, c:29, d:13, e:30, f:17, g:6 (also compute average code length).
**Solution:**  
**Why Huffman is better:** A fixed-length code assigns the same number of bits to every symbol ($\lceil \log_2 7 \rceil = 3$ bits here). Huffman is a **variable-length prefix code** that assigns **shorter codes to frequent symbols** and longer codes to rare ones, minimizing the total/average bits — it is **optimal** among prefix codes.

**Building the Huffman tree** (repeatedly merge the two smallest frequencies):

$$
\begin{aligned}
g(6) + d(13) &\to 19 \\
f(17) + b(18) &\to 35 \\
19 + c(29) &\to 48 \\
e(30) + 35 &\to 65 \\
a(37) + 48 &\to 85 \\
65 + 85 &\to 150 \text{ (root)}
\end{aligned}
$$

**Resulting codes** (left $= 0$, right $= 1$):

| Symbol | Frequency | Code | Length |
| :---: | :---: | :---: | :---: |
| a | 37 | `10` | 2 |
| b | 18 | `011` | 3 |
| c | 29 | `111` | 3 |
| d | 13 | `1101` | 4 |
| e | 30 | `00` | 2 |
| f | 17 | `010` | 3 |
| g | 6 | `1100` | 4 |

**Average code length:** Total frequency $= 150$.

$$
\begin{aligned}
\text{Total bits} &= 37(2) + 18(3) + 29(3) + 13(4) + 30(2) + 17(3) + 6(4) \\
&= 74 + 54 + 87 + 52 + 60 + 51 + 24 = 402 \\
\text{Average length} &= \frac{402}{150} = \mathbf{2.68 \text{ bits/symbol}}
\end{aligned}
$$

Since $2.68 < 3$ (fixed-length), Huffman saves about **10.7%** of bits. ✓

---

#### Q.7 Explain use of prefix function in KMP string matching algorithm with an example.
**Answer:**  
The **prefix function** $\pi$ (LPS array) of a pattern $P$ gives, for each index, the length of the longest proper prefix of $P$ that is also a suffix ending at that index. Its use: on a mismatch during matching, instead of shifting the pattern by one and restarting, KMP shifts so comparison resumes at $\pi[j-1]$, **reusing already-matched characters** and avoiding backtracking in the text. This yields linear $O(n + m)$ matching.

**Example — prefix function of $P = $ `ABABCABAB`:**

| $i$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $P[i]$ | A | B | A | B | C | A | B | A | B |
| $\pi[i]$ | 0 | 0 | 1 | 2 | 0 | 1 | 2 | 3 | 4 |

**Matching use:** Suppose the text and pattern match up to `ABAB` (length 4) and then mismatch at `C`. Instead of restarting, KMP falls back to $\pi[3] = 2$, realigning the already-matched prefix `AB` and continuing comparison — no character of the text is re-read. This is why KMP runs in $O(n + m)$.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Find the optimal parenthesization of matrix chain product whose sequence of dimensions is (30, 1, 40, 10, 25). Show the m[] and s[] tables.
**Solution:** Matrices: $A_1(30{\times}1),\, A_2(1{\times}40),\, A_3(40{\times}10),\, A_4(10{\times}25)$. Dimensions $p = \langle 30, 1, 40, 10, 25 \rangle$.

**Chains of length 2:**

$$
\begin{aligned}
m[1][2] &= 30 \cdot 1 \cdot 40 = 1200 \\
m[2][3] &= 1 \cdot 40 \cdot 10 = 400 \\
m[3][4] &= 40 \cdot 10 \cdot 25 = 10000
\end{aligned}
$$

**Chains of length 3:**

$$
\begin{aligned}
m[1][3] &= \min\begin{cases} m[1][1]+m[2][3]+30{\cdot}1{\cdot}10 = 400 + 300 = \mathbf{700}\;(k=1) \\ m[1][2]+m[3][3]+30{\cdot}40{\cdot}10 = 1200 + 12000 = 13200 \end{cases} \\
m[2][4] &= \min\begin{cases} m[2][2]+m[3][4]+1{\cdot}40{\cdot}25 = 10000 + 1000 = 11000 \\ m[2][3]+m[4][4]+1{\cdot}10{\cdot}25 = 400 + 250 = \mathbf{650}\;(k=3) \end{cases}
\end{aligned}
$$

**Full chain (length 4):**

$$
m[1][4] = \min\begin{cases} m[1][1]+m[2][4]+30{\cdot}1{\cdot}25 = 650 + 750 = \mathbf{1400}\;(k=1) \\ m[1][2]+m[3][4]+30{\cdot}40{\cdot}25 = 11200 + 30000 = 41200 \\ m[1][3]+m[4][4]+30{\cdot}10{\cdot}25 = 700 + 7500 = 8200 \end{cases}
$$

**`m[ ]` table (minimum multiplications):**

| $i \backslash j$ | 1 | 2 | 3 | 4 |
| :---: | :---: | :---: | :---: | :---: |
| **1** | 0 | 1200 | 700 | **1400** |
| **2** | | 0 | 400 | 650 |
| **3** | | | 0 | 10000 |
| **4** | | | | 0 |

**`s[ ]` table (optimal split $k$):**

| $i \backslash j$ | 2 | 3 | 4 |
| :---: | :---: | :---: | :---: |
| **1** | 1 | 1 | **1** |
| **2** | | 2 | 3 |
| **3** | | | 3 |

**Optimal parenthesization:** $s[1][4] = 1 \Rightarrow (A_1)(A_2 A_3 A_4)$; $s[2][4] = 3 \Rightarrow (A_2 A_3)(A_4)$; $s[2][3] = 2$. Hence:

$$\mathbf{(A_1 ((A_2 A_3) A_4))} \text{ with minimum cost } \mathbf{1400} \text{ scalar multiplications.}$$

---

#### Q.2 What is backtracking? Write an algorithm for solving the n-queen problem.
**Answer:**  
**Backtracking** builds a solution one component at a time and abandons a partial candidate ("backtracks") as soon as it cannot be completed into a valid solution. For the **N-Queens** problem, place $N$ queens on an $N \times N$ board so that no two attack each other (no shared row, column, or diagonal).

**Algorithm:**
```text
SOLVE_NQUEENS(board, col, N):
    if col == N:
        record solution; return true
    for row = 0 to N-1:
        if IS_SAFE(board, row, col, N):
            place queen at (row, col)
            if SOLVE_NQUEENS(board, col+1, N): return true   # (for all solutions, continue)
            remove queen from (row, col)        # backtrack
    return false

IS_SAFE(board, row, col, N):
    check no queen in the same row to the left
    check no queen on the upper-left diagonal
    check no queen on the lower-left diagonal
    return true if all clear
```

**Trace for N = 4** (columns filled left to right; `Q` marks a queen):

- Col 0: place at row 1.
- Col 1: row 0, 1, 2 unsafe; place at row 3.
- Col 2: all rows conflict $\Rightarrow$ **backtrack** to col 1, which has no further option $\Rightarrow$ backtrack to col 0; move queen to row 2.
- Col 1: place at row 0.
- Col 2: place at row 3.
- Col 3: place at row 1. **Solution found.**

```text
. Q . .      (row0)
. . . Q      (row1)
Q . . .      (row2)
. . Q .      (row3)
```
Positions (row, col): $(2,0), (0,1), (3,2), (1,3)$. N=4 has **2** solutions (this one and its mirror).

**N = 6 case:** The 6-Queens problem has exactly **4** solutions. One valid placement (row index per column 0–5):
$$\text{columns} = [1,\ 3,\ 5,\ 0,\ 2,\ 4]$$
i.e. queens at $(1,0), (3,1), (5,2), (0,3), (2,4), (4,5)$ — no two share a row, column, or diagonal.

The same backtracking method generalizes to any $N$: at each column try every safe row, recurse, and backtrack on dead ends.

---

#### Q.3 Solve the Travelling Salesman Problem (TSP) using the branch and bound method for the complete graph on 4 vertices {A,B,C,D} with edge costs: A-B=10, A-C=50, A-D=45, B-C=25, B-D=25, C-D=40.
**Solution:**

**Step 1 — Cost matrix** ($\infty$ on the diagonal):

| | A | B | C | D |
| :---: | :---: | :---: | :---: | :---: |
| **A** | $\infty$ | 10 | 50 | 45 |
| **B** | 10 | $\infty$ | 25 | 25 |
| **C** | 50 | 25 | $\infty$ | 40 |
| **D** | 45 | 25 | 40 | $\infty$ |

**Step 2 — Row reduction** (subtract each row's minimum):

Row mins: A $=10$, B $=10$, C $=25$, D $=25$.

| | A | B | C | D |
| :---: | :---: | :---: | :---: | :---: |
| **A** | $\infty$ | 0 | 40 | 35 |
| **B** | 0 | $\infty$ | 15 | 15 |
| **C** | 25 | 0 | $\infty$ | 15 |
| **D** | 20 | 0 | 15 | $\infty$ |

Row reduction cost $= 10 + 10 + 25 + 25 = 70$.

**Step 3 — Column reduction** (subtract each column's minimum):

Column mins: A $=0$, B $=0$, C $=15$, D $=15$.

| | A | B | C | D |
| :---: | :---: | :---: | :---: | :---: |
| **A** | $\infty$ | 0 | 25 | 20 |
| **B** | 0 | $\infty$ | 0 | 0 |
| **C** | 25 | 0 | $\infty$ | 0 |
| **D** | 20 | 0 | 0 | $\infty$ |

Column reduction cost $= 0 + 0 + 15 + 15 = 30$.

**Root lower bound** $= 70 + 30 = \mathbf{100}$.

**Step 4 — Branch and bound / enumerate tours from A** (symmetric graph):

| Tour | Cost |
| :--- | :---: |
| A→B→C→D→A | $10 + 25 + 40 + 45 = \mathbf{120}$ |
| A→B→D→C→A | $10 + 25 + 40 + 50 = 125$ |
| A→C→B→D→A | $50 + 25 + 25 + 45 = 145$ |
| A→C→D→B→A | $50 + 40 + 25 + 10 = 125$ |
| A→D→B→C→A | $45 + 25 + 25 + 50 = 145$ |
| A→D→C→B→A | $45 + 40 + 25 + 10 = 120$ |

Branch-and-bound prunes any partial path whose reduced-cost bound exceeds the best found (120); the search confirms the minimum.

**Optimal tour:** $\mathbf{A \to B \to C \to D \to A}$ (or its reverse) with **minimum cost = 120** (lower bound was 100).

---

#### Q.4 Explain the multicommodity flow problem, and solve the following flow network for maximum flow.
**Answer:**

**Multicommodity flow problem:** A generalization of max-flow where **multiple commodities**, each with its own source–sink pair $(s_i, t_i)$ and demand, must be routed through **one shared network**. Each edge's capacity is shared by all commodities (sum of all flows on an edge $\le$ its capacity), while flow conservation holds separately for each commodity. The feasibility/optimization LP is solvable in polynomial time, but the integer version is NP-hard; it models telecom, traffic, and logistics routing.

**Max-flow computation (Ford-Fulkerson / Edmonds-Karp):** Source $s$, sink $t$. Capacities:
$s\to v_1=16,\ s\to v_2=13,\ v_1\to v_2=10,\ v_2\to v_1=4,\ v_1\to v_3=12,\ v_3\to v_2=9,\ v_2\to v_4=14,\ v_4\to v_3=7,\ v_3\to t=20,\ v_4\to t=4.$

**Augmenting paths:**

| Path | Bottleneck | Cumulative flow |
| :--- | :---: | :---: |
| $s \to v_1 \to v_3 \to t$ | $\min(16, 12, 20) = 12$ | 12 |
| $s \to v_2 \to v_4 \to t$ | $\min(13, 14, 4) = 4$ | 16 |
| $s \to v_2 \to v_4 \to v_3 \to t$ | $\min(9, 10, 7, 8) = 7$ | 23 |
| $s \to v_1 \to v_2 \to v_4 \to v_3 \to t$ (via residuals) | further paths saturate the cut | 23 |

No further augmenting path exists once the cut is saturated.

**Maximum flow** $= \mathbf{23}$.

**Minimum cut:** $S = \{s, v_1, v_2, v_4\}$, $T = \{v_3, t\}$. The forward edges crossing the cut are:
$$v_1 \to v_3\ (12),\quad v_4 \to v_3\ (7),\quad v_4 \to t\ (4)$$
$$\text{Min-cut capacity} = 12 + 7 + 4 = \mathbf{23}$$

By the **Max-Flow Min-Cut Theorem**, max flow $=$ min cut $= \mathbf{23}$. ✓

---

#### Q.5 Define the terms P, NP, NP-complete and NP-hard. Prove that 3-SAT is NP-complete.
**Answer:**

**Definitions:**
- **P (Polynomial time):** The class of decision problems **solvable** by a deterministic algorithm in polynomial time, $O(n^k)$ (e.g., sorting, shortest path).
- **NP (Nondeterministic Polynomial time):** The class of decision problems whose "yes" answer can be **verified** given a certificate in polynomial time (e.g., Hamiltonian cycle, SAT).
- **NP-hard:** A problem $X$ is NP-hard if **every** problem in NP reduces to it in polynomial time; $X$ need not be in NP (and may not even be a decision problem).
- **NP-complete:** A problem that is **both in NP and NP-hard** — the hardest problems in NP. If any one is in P, then P $=$ NP.

**Relationship:** $\text{P} \subseteq \text{NP}$; NP-complete $= \text{NP} \cap \text{NP-hard}$.

**Proof that 3-SAT is NP-complete:**

**Step 1 — 3-SAT $\in$ NP:** A certificate is a truth assignment to the variables. Given it, evaluate every clause (each has 3 literals) and check all are satisfied — this takes $O(m)$ time for $m$ clauses, polynomial. So 3-SAT $\in$ NP.

**Step 2 — 3-SAT is NP-hard (reduce SAT $\to$ 3-SAT):** By **Cook's Theorem**, general SAT is NP-complete. We reduce any SAT (CNF) instance to 3-SAT by rewriting each clause to have **exactly 3 literals**:

- **1 literal** $(x)$: replace with $(x \lor y_1 \lor y_2) \land (x \lor \bar{y_1} \lor y_2) \land (x \lor y_1 \lor \bar{y_2}) \land (x \lor \bar{y_1} \lor \bar{y_2})$ using new variables $y_1, y_2$.
- **2 literals** $(x \lor z)$: replace with $(x \lor z \lor y) \land (x \lor z \lor \bar{y})$ using a new variable $y$.
- **3 literals:** keep as is.
- **$k > 3$ literals** $(\ell_1 \lor \cdots \lor \ell_k)$: split using new variables $z_i$ into a chain:
$$(\ell_1 \lor \ell_2 \lor z_1) \land (\bar{z_1} \lor \ell_3 \lor z_2) \land \cdots \land (\bar{z_{k-3}} \lor \ell_{k-1} \lor \ell_k).$$

Each transformation preserves satisfiability (the original clause is satisfiable **iff** the new clauses are jointly satisfiable) and increases the formula size only polynomially, so the reduction runs in polynomial time.

Since SAT is NP-complete and SAT $\le_p$ 3-SAT, **3-SAT is NP-hard**. Combined with Step 1, **3-SAT is NP-complete**. $\blacksquare$
