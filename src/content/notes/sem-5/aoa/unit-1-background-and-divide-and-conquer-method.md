---
title: "Unit 1: Background and Divide And Conquer Method"
subject: "AOA"
semester: 5
year: 3
unitNumber: 1
description: "Complete RTU B.Tech (5IT4-05) Analysis of Algorithms Unit 1 notes: Algorithm Review, Asymptotic Notations (Big-O, Omega, Theta), Master Theorem, and Divide & Conquer (Binary Search, Merge Sort, Quick Sort, Strassen's Matrix Multiplication)."
topics:
  - "Algorithm Review & Complexity Order Notations"
  - "Calculating Complexity & Master Theorem"
  - "Divide and Conquer: Binary Search"
  - "Merge Sort & Quick Sort"
  - "Strassen's Matrix Multiplication"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Review of Algorithms & Complexity Order Notations

An **algorithm** is a finite, unambiguous step-by-step procedure that transforms valid inputs into desired outputs, satisfying five properties: **Input**, **Output**, **Definiteness**, **Finiteness**, and **Effectiveness**.

### Asymptotic Notations
Asymptotic notations describe the growth rate of an algorithm's running time $f(n)$ as input size $n \to \infty$ (ignoring machine-dependent constants and lower-order terms):

| Notation | Meaning | Formal Definition ($\exists\, c, c_1, c_2 > 0,\; n_0 \ge 1$) |
| :--- | :--- | :--- |
| **$O(g(n))$** *(Big-O)* | **Asymptotic Upper Bound** (Worst-case) | $0 \le f(n) \le c \cdot g(n) \quad \forall\, n \ge n_0$ |
| **$\Omega(g(n))$** *(Big-Omega)* | **Asymptotic Lower Bound** (Best-case) | $0 \le c \cdot g(n) \le f(n) \quad \forall\, n \ge n_0$ |
| **$\Theta(g(n))$** *(Big-Theta)* | **Asymptotic Tight Bound** (Exact order) | $0 \le c_1 g(n) \le f(n) \le c_2 g(n) \quad \forall\, n \ge n_0$ |
| **$o(g(n))$** *(Little-o)* | Strict Upper Bound (not tight) | $\lim_{n \to \infty} \frac{f(n)}{g(n)} = 0$ |
| **$\omega(g(n))$** *(Little-omega)* | Strict Lower Bound (not tight) | $\lim_{n \to \infty} \frac{f(n)}{g(n)} = \infty$ |

**Growth Hierarchy**:
$$O(1) < O(\log n) < O(\sqrt{n}) < O(n) < O(n\log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$$

### Calculating Complexity & The Master Theorem
For iterative code, sum loop bounds (e.g., nested loops $i=1..n$, $j=1..i$ give $\frac{n(n+1)}{2} = \Theta(n^2)$; halving loop $i \leftarrow i/2$ gives $\Theta(\log n)$). For recursive algorithms with $T(n) = a T(n/b) + f(n)$ ($a \ge 1, b > 1$):

Let $c_{\text{crit}} = \log_b a$:
1. **Case 1**: If $f(n) = O(n^{c_{\text{crit}} - \epsilon})$ for some $\epsilon > 0$, then $T(n) = \Theta(n^{\log_b a})$.
2. **Case 2**: If $f(n) = \Theta(n^{c_{\text{crit}}} \log^k n)$ ($k \ge 0$), then $T(n) = \Theta(n^{\log_b a} \log^{k+1} n)$.
3. **Case 3**: If $f(n) = \Omega(n^{c_{\text{crit}} + \epsilon})$ for some $\epsilon > 0$ and $a f(n/b) \le c f(n)$ ($c < 1$), then $T(n) = \Theta(f(n))$.

---

## 2. Divide and Conquer Method

Divide and Conquer solves a problem of size $n$ in three steps:
1. **Divide**: Break the problem into $a$ smaller subproblems of size $n/b$.
2. **Conquer**: Solve the subproblems recursively (base case solved directly).
3. **Combine**: Merge subproblem solutions into the final solution.

---

## 3. Binary Search

Searches for `key` in a **sorted** array $A[0 \dots n-1]$ by comparing `key` with the middle element `A[mid]`:
- If `A[mid] == key`, return `mid`.
- If `key < A[mid]`, search left half `A[low .. mid - 1]`; else search right half `A[mid + 1 .. high]`.

**Complexity**:
- Recurrence: $T(n) = T(n/2) + \Theta(1)$ (Master Theorem Case 2 with $a=1, b=2, \log_2 1 = 0$).
- **Best Case**: $O(1)$ | **Average & Worst Case**: $\Theta(\log n)$ | **Space**: $O(1)$ iterative, $O(\log n)$ recursive.

---

## 4. Merge Sort

1. **Divide**: Split $A[low \dots high]$ at `mid = (low + high) / 2`.
2. **Conquer**: Recursively sort $A[low \dots mid]$ and $A[mid+1 \dots high]$.
3. **Combine**: Merge the two sorted halves in $\Theta(n)$ time using a temporary array.

**Complexity**:
- Recurrence: $T(n) = 2T(n/2) + \Theta(n)$ (Master Theorem Case 2: $a=2, b=2 \implies n^{\log_2 2} = n$).
- **Best, Average & Worst Case**: $\mathbf{\Theta(n \log n)}$ | **Auxiliary Space**: $O(n)$ | **Stable**: Yes.

---

## 5. Quick Sort

1. **Divide (Partition)**: Pick a **pivot** (e.g., last/random element) and rearrange elements so all $\le \text{pivot}$ precede it and all $> \text{pivot}$ follow it in $\Theta(n)$ time.
2. **Conquer**: Recursively sort the left and right subarrays around the pivot's final index.
3. **Combine**: None required (sorted **in-place**).

**Complexity**:
- **Best & Average Case** (balanced split): $T(n) = 2T(n/2) + \Theta(n) \implies \mathbf{\Theta(n \log n)}$.
- **Worst Case** (already sorted / reverse sorted with extreme pivot):
  $$T(n) = T(n - 1) + \Theta(n) \implies \mathbf{\Theta(n^2)}$$
  *(Mitigated by **Randomized Quick Sort** or median-of-three pivot selection.)*
- **Auxiliary Space**: $O(\log n)$ avg call stack, $O(n)$ worst | **Stable**: No (standard in-place).

---

## 6. Strassen's Matrix Multiplication

Multiplying two $n \times n$ matrices $C = A \cdot B$ by partitioning into $(n/2) \times (n/2)$ blocks:
- **Standard Divide & Conquer**: Requires **$8$ recursive multiplications** and $4$ additions:
  $$T(n) = 8T(n/2) + \Theta(n^2) \implies \Theta(n^3)$$
- **Strassen's Algorithm (1969)**: Reduces recursive multiplications from $8$ to **$7$** (with $18$ matrix additions/subtractions):
  $$P_1 = A_{11}(B_{12} - B_{22}), \quad P_2 = (A_{11} + A_{12})B_{22}, \quad P_3 = (A_{21} + A_{22})B_{11}$$
  $$P_4 = A_{22}(B_{21} - B_{11}), \quad P_5 = (A_{11} + A_{22})(B_{11} + B_{22})$$
  $$P_6 = (A_{12} - A_{22})(B_{21} + B_{22}), \quad P_7 = (A_{11} - A_{21})(B_{11} + B_{12})$$
  $$
  \begin{aligned}
  C_{11} &= P_5 + P_4 - P_2 + P_6, & C_{12} &= P_1 + P_2 \\
  C_{21} &= P_3 + P_4, & C_{22} &= P_5 + P_1 - P_3 - P_7
  \end{aligned}
  $$
- **Complexity** (Master Theorem Case 1 with $a = 7, b = 2$):
  $$T(n) = 7T(n/2) + \Theta(n^2) \implies \mathbf{\Theta(n^{\log_2 7})} \approx \mathbf{\Theta(n^{2.81})}$$

---

## 7. Algorithm Comparison Summary

| Algorithm | Recurrence | Best Case | Average Case | Worst Case | Space |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Binary Search** | $T(n/2) + O(1)$ | $O(1)$ | $\Theta(\log n)$ | $\Theta(\log n)$ | $O(1)$ |
| **Merge Sort** | $2T(n/2) + \Theta(n)$ | $\Theta(n\log n)$ | $\Theta(n\log n)$ | $\Theta(n\log n)$ | $O(n)$ |
| **Quick Sort** | $2T(n/2) + \Theta(n)$ (avg) | $\Theta(n\log n)$ | $\Theta(n\log n)$ | $\Theta(n^2)$ | $O(\log n)$ |
| **Strassen's Mult.** | $7T(n/2) + \Theta(n^2)$ | $\Theta(n^{2.81})$ | $\Theta(n^{2.81})$ | $\Theta(n^{2.81})$ | $O(n^2)$ |
