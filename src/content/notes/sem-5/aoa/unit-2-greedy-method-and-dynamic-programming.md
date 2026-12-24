---
title: "Unit 2: Greedy Method and Dynamic Programming"
subject: "AOA"
semester: 5
year: 3
unitNumber: 2
description: "Complete RTU B.Tech (5IT4-05) Analysis of Algorithms Unit 2 notes: Greedy Method (Fractional Knapsack, Job Sequencing with Deadlines, Optimal Merge Patterns, Kruskal's & Prim's MST) and Dynamic Programming (Matrix Chain Multiplication, Longest Common Subsequence, 0/1 Knapsack)."
topics:
  - "Greedy Method: Fractional Knapsack & Job Sequencing"
  - "Optimal Merge Patterns & Minimum Spanning Trees"
  - "Dynamic Programming: Matrix Chain Multiplication"
  - "Longest Common Subsequence (LCS)"
  - "0/1 Knapsack Problem"
status: "published"
updatedAt: "2026-12-24"
---

## 1. The Greedy Method

A **Greedy Algorithm** builds a solution step by step, making the **locally optimal choice** at each step in the hope of finding a **globally optimal** solution. It works when a problem exhibits:
1. **Greedy Choice Property**: A global optimum can be reached by making locally optimal choices without reconsidering prior decisions.
2. **Optimal Substructure**: An optimal solution contains optimal solutions to its subproblems.

### A. Fractional Knapsack Problem
Given $n$ items with profits $p_i$, weights $w_i$, and knapsack capacity $W$, maximize $\sum p_i x_i$ subject to $\sum w_i x_i \le W$ where $0 \le x_i \le 1$ (items can be broken).
- **Greedy Strategy**: Compute ratio $r_i = p_i / w_i$, sort items in **descending order of $p_i / w_i$**, greedily pack whole items while capacity permits, and take a fraction of the last item to fill remaining capacity.
- **Complexity**: **$O(n \log n)$** (for sorting).
- **Example**: $W = 50$, $(p, w) = \{(60, 10), (100, 20), (120, 30)\}$ $\implies$ ratios $\{6, 5, 4\}$. Take item 1 ($10$), item 2 ($20$), and $20/30 = 2/3$ of item 3 $\implies$ Total Profit $= 60 + 100 + 80 = \mathbf{240}$.

### B. Job Sequencing with Deadlines
Given $n$ unit-time jobs, each with deadline $d_i \ge 1$ and profit $p_i > 0$, schedule a subset on a single machine to maximize total profit.
- **Greedy Strategy**: Sort jobs in **descending order of profit $p_i$**. For each job, assign it to the **latest available time slot** $t \le d_i$ (if none free, skip).
- **Complexity**: **$O(n^2)$** standard ($O(n\log n)$ using Disjoint Set Union).
- **Example**: Jobs $(p, d) = \{(100, 2), (19, 1), (27, 2), (25, 1), (15, 3)\}$ $\implies$ sorted: `100(d=2)` $\to$ slot `[1-2]`; `27(d=2)` $\to$ slot `[0-1]`; `25, 19` skipped; `15(d=3)` $\to$ slot `[2-3]`. Max Profit $= 100 + 27 + 15 = \mathbf{142}$.

### C. Optimal Merge Patterns
Given $n$ sorted files of sizes $f_1, \dots, f_n$, merging two files of sizes $a$ and $b$ takes $a + b$ record moves. Minimize total merge cost.
- **Greedy Strategy**: Use a **Min-Heap**; repeatedly extract the **two smallest** files, merge them, and insert the merged size $(a + b)$ back into the heap until one file remains.
- **Complexity**: **$O(n \log n)$**.
- **Example**: Sizes $\{2, 3, 4, 5, 6\}$ $\to$ merge $(2,3)=5$ [cost $5$]; remaining $\{4,5,5,6\}$ $\to$ merge $(4,5)=9$ [cost $9$]; remaining $\{5,6,9\}$ $\to$ merge $(5,6)=11$ [cost $11$]; merge $(9,11)=20$ [cost $20$]. Total cost $= 5 + 9 + 11 + 20 = \mathbf{45}$.

### D. Minimum Spanning Trees (MST)
A **Spanning Tree** of a connected undirected weighted graph $G = (V, E)$ connects all $|V|$ vertices using $|V| - 1$ edges with no cycles; an **MST** has minimum total edge weight.
- **Kruskal's Algorithm**: Sort all edges in ascending order of weight; iterate and add edge $(u, v)$ if $u$ and $v$ belong to different components (checked via **Disjoint Set / Union-Find**). Time: **$O(E \log E)$**.
- **Prim's Algorithm**: Start from any vertex $r$; repeatedly add the minimum-weight edge connecting a visited vertex to an unvisited vertex. Time: **$O(E \log V)$** with Binary Min-Heap ($O(V^2)$ with adjacency matrix).

---

## 2. Dynamic Programming (DP)

**Dynamic Programming** solves problems with **Optimal Substructure** and **Overlapping Subproblems** by storing subproblem results (**Memoization** top-down or **Tabulation** bottom-up) so each subproblem is computed only once.

| Feature | Greedy Method | Dynamic Programming |
| :--- | :--- | :--- |
| **Decision Making** | Makes best local choice immediately | Evaluates all subproblem choices, picks global best |
| **Reconsideration** | Never reconsiders past choices | Bottom-up / memoized reuse of subproblems |
| **Optimality** | Optimal only if Greedy Choice Property holds | Guaranteed optimal whenever Optimal Substructure holds |

---

## 3. Matrix Chain Multiplication (MCM)

Given a chain of $n$ matrices $A_1 A_2 \dots A_n$ where $A_i$ has dimensions $p_{i-1} \times p_i$, find the parenthesization minimizing total scalar multiplications.
Let $m[i, j]$ be the minimum multiplications to compute $A_i \dots A_j$:
$$m[i, j] = \begin{cases} 0 & \text{if } i = j \\ \displaystyle\min_{i \le k < j} \left\{ m[i, k] + m[k+1, j] + p_{i-1}\,p_k\,p_j \right\} & \text{if } i < j \end{cases}$$
- **Complexity**: Time **$O(n^3)$**, Space **$O(n^2)$**.
- **Worked Example**: Dimensions $p = \langle 10, 30, 5, 60 \rangle$ ($A_1: 10\times 30$, $A_2: 30\times 5$, $A_3: 5\times 60$):
  - $m[1,1] = m[2,2] = m[3,3] = 0$.
  - $m[1,2] = 10\cdot 30\cdot 5 = 1500$, $\quad m[2,3] = 30\cdot 5\cdot 60 = 9000$.
  - $m[1,3] = \min\big(m[1,1]+m[2,3]+10\cdot 30\cdot 60 = 27000,\;\; m[1,2]+m[3,3]+10\cdot 5\cdot 60 = \mathbf{4500}\big) = \mathbf{4500}$ via $(A_1 A_2) A_3$.

---

## 4. Longest Common Subsequence (LCS)

Given two sequences $X = \langle x_1, \dots, x_m \rangle$ and $Y = \langle y_1, \dots, y_n \rangle$, find the longest subsequence present in both (not necessarily contiguous).
$$c[i, j] = \begin{cases} 0 & \text{if } i = 0 \text{ or } j = 0 \\ c[i-1, j-1] + 1 & \text{if } x_i = y_j \\ \max\big(c[i-1, j],\; c[i, j-1]\big) & \text{if } x_i \ne y_j \end{cases}$$
- **Complexity**: Time **$O(m \cdot n)$**, Space **$O(m \cdot n)$**.
- **Example**: $X =$ `ABCBDAB`, $Y =$ `BDCABA` $\implies$ LCS length $= \mathbf{4}$ (e.g., `BCBA` or `BDAB`).

---

## 5. 0/1 Knapsack Problem

Unlike Fractional Knapsack, each item $i$ must either be taken completely ($x_i = 1$) or left behind ($x_i = 0$). Greedy fails here; DP guarantees optimality.
Let $V[i, w]$ be the maximum profit using the first $i$ items with capacity $w$:
$$V[i, w] = \begin{cases} 0 & \text{if } i = 0 \text{ or } w = 0 \\ V[i-1, w] & \text{if } w_i > w \\ \max\big(V[i-1, w],\; p_i + V[i-1, w - w_i]\big) & \text{if } w_i \le w \end{cases}$$
- **Complexity**: Time **$O(nW)$** *(pseudo-polynomial)*, Space **$O(nW)$** (optimizable to $O(W)$ using a 1D array).
- **Example**: $W = 5$, $(p, w) = \{(6, 2), (10, 3), (12, 4)\}$:
  - Optimal subset: items $1$ and $2$ ($w = 2 + 3 = 5$) $\implies$ Max Profit $= 6 + 10 = \mathbf{16}$.
