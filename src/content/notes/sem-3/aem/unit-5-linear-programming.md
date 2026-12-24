---
title: "Unit 5: Linear Programming, Duality, Transportation & Assignment"
subject: "AEM"
semester: 3
year: 2
unitNumber: 5
description: "Complete RTU 3rd Sem (3CS2-01) AEM Unit 5 notes: Linear Programming Standard Form, Simplex Method, Two-Phase Method, Duality in LP (Primal-Dual Conversion & Theorems), Transportation Problem (NWCR, LCM, VAM, MODI Optimality Test), and Assignment Problem (Hungarian Method)."
topics:
  - "Simplex Method"
  - "Two-Phase Method"
  - "Duality in Linear Programming"
  - "Transportation Problem (VAM & MODI)"
  - "Assignment Problem (Hungarian Method)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Linear Programming & Standard Form

A **Linear Programming Problem (LPP)** optimizes a linear objective function subject to linear constraints and non-negativity ($x_j \ge 0$).

To solve via Simplex, convert inequalities to **Standard Form**:
- **`<=` constraint**: Add a **Slack variable** ($+s_i \ge 0$).
- **`>=` constraint**: Subtract a **Surplus variable** ($-s_i \ge 0$) and add an **Artificial variable** ($+A_i \ge 0$).
- **`=` constraint**: Add an **Artificial variable** ($+A_i \ge 0$).

---

## 2. Simplex Method

An iterative algebraic procedure moving from one **Basic Feasible Solution (BFS)** (corner point) to an adjacent better BFS until optimality.

### Simplex Algorithm (Maximization)
1. Set up the initial Simplex table with basic variables $C_B$, $X_B$, and coefficients.
2. Compute $Z_j = \sum C_{Bi} a_{ij}$ and net evaluation **$C_j - Z_j$**.
3. **Optimality Check**: If all $C_j - Z_j \le 0$, the current BFS is **optimal**.
4. **Entering Variable (Key Column)**: Select column $k$ with the **most positive $C_j - Z_j$**.
5. **Leaving Variable (Key Row)**: Compute minimum non-negative ratio $\theta_i = \frac{X_{Bi}}{a_{ik}}$ for $a_{ik} > 0$. The smallest $\theta_i$ gives the leaving variable and **Pivot Element**.
6. **Row Operations**: Divide pivot row by pivot element (making it $1$), eliminate all other entries in column $k$ (making them $0$), and repeat from Step 2.

**Special Cases**:
- **Unbounded Solution**: Entering column exists ($C_k - Z_k > 0$), but all $a_{ik} \le 0$ (no positive ratio).
- **Multiple (Alternative) Optima**: Optimal table has $C_j - Z_j = 0$ for a non-basic variable.
- **Degeneracy**: A basic variable equals $0$ (tie in minimum ratio $\theta_i$).

---

## 3. Two-Phase Method

Used when constraints contain `>=` or `=` requiring **Artificial Variables ($A_i$)**, avoiding numerical instability of Big-$M$.

- **Phase I**:
  - Replace the original objective with **Minimize $W = \sum A_i$** (i.e., Maximize $W^* = -\sum A_i$).
  - Run Simplex until optimal:
    - If **$W_{\min} > 0$** (an artificial variable remains positive in basis): **No feasible solution exists** (stop).
    - If **$W_{\min} = 0$**: All artificial variables have left the basis $\to$ proceed to Phase II.
- **Phase II**:
  - Drop all artificial variable columns, restore the original objective function $Z$, recompute $C_j - Z_j$, and run standard Simplex from the Phase I BFS to reach the optimal solution.

---

## 4. Duality in Linear Programming

Every LPP (**Primal**) has an associated twin problem (**Dual**):

| Primal (Maximization) | Dual (Minimization) |
| :--- | :--- |
| Maximize $Z = \mathbf{c}^T \mathbf{x}$ | Minimize $W = \mathbf{b}^T \mathbf{y}$ |
| Subject to $A\mathbf{x} \le \mathbf{b}$ | Subject to $A^T\mathbf{y} \ge \mathbf{c}$ |
| $x_j \ge 0$ | $y_i \ge 0$ |

### Primal–Dual Conversion Rules
- Objective coefficients $\mathbf{c} \leftrightarrow$ RHS constants $\mathbf{b}$, and constraint matrix $A \leftrightarrow A^T$.
- $i$-th `<=` constraint in Max Primal $\leftrightarrow$ $y_i \ge 0$ in Min Dual.
- $i$-th `=` constraint in Primal $\leftrightarrow$ **$y_i$ unrestricted in sign** in Dual.
- **Key Theorems**:
  1. **Dual of the Dual is the Primal**.
  2. **Weak Duality**: For any feasible $\mathbf{x}, \mathbf{y}$, $\mathbf{c}^T\mathbf{x} \le \mathbf{b}^T\mathbf{y}$.
  3. **Strong Duality**: If Primal has a finite optimum, Dual also has a finite optimum and **$Z_{\max} = W_{\min}$**.

---

## 5. Transportation Problem

Finds the minimum-cost shipping plan from $m$ sources (supply $a_i$) to $n$ destinations (demand $b_j$).
- **Balanced Check**: $\sum a_i = \sum b_j$. If unbalanced, add a **Dummy Row or Column** with $0$ unit cost.
- **Non-degeneracy Condition**: Number of allocated (basic) cells must equal **$m + n - 1$**.

### Step 1: Initial Basic Feasible Solution (IBFS)
1. **North-West Corner Rule (NWCR)**: Start at top-left cell $(1,1)$, allocate $\min(a_i, b_j)$, move right/down (ignores costs).
2. **Least Cost Method (LCM)**: Allocate to the cell with the **minimum unit cost $c_{ij}$** first.
3. **Vogel's Approximation Method (VAM)**: Compute **row & column penalties** (difference between two smallest costs in each row/column), pick the largest penalty, and allocate to the minimum-cost cell in that row/column (**best IBFS**, often already optimal).

### Step 2: Optimality Test (MODI / $u$-$v$ Method)
1. Set $u_1 = 0$ and solve **$c_{ij} = u_i + v_j$** for all $m + n - 1$ **occupied (basic)** cells.
2. Compute opportunity cost for every **unoccupied** cell: $\Delta_{ij} = c_{ij} - (u_i + v_j)$.
3. If all **$\Delta_{ij} \ge 0$**, the solution is **optimal**.
4. Otherwise, select the most negative $\Delta_{ij}$, form a **closed loop** of alternating `+` and `-` corners (using occupied cells), shift $\theta = \min(\text{`-` corner allocations})$, and repeat.

---

## 6. Assignment Problem (Hungarian Method)

A special $n \times n$ transportation problem where $a_i = b_j = 1$ (assigning $n$ workers to $n$ jobs one-to-one at minimum total cost).

### Hungarian Algorithm
1. **Row Reduction**: Subtract the minimum element of each row from all elements in that row.
2. **Column Reduction**: Subtract the minimum element of each column from all elements in that column.
3. **Line Cover Test**: Draw the **minimum number of horizontal and vertical lines** to cover all zeros:
   - If **lines $= n$**: Optimal assignment is possible—select $n$ independent zeros (one per row and column).
   - If **lines $< n$**: Find the smallest **uncovered** element $k$; subtract $k$ from all uncovered elements, add $k$ to elements at line intersections, leave single-covered elements unchanged, and repeat Step 3.
- **Variants**: *Unbalanced* (add dummy row/column of $0$s), *Maximization* (subtract every entry from the matrix's maximum element, then minimize), *Prohibited cell* (assign cost $\infty$).

---

## Important RTU Exam Questions

1. Solve an LPP using the **Simplex Method** and identify unboundedness or alternative optima.
2. Solve an LPP with `>=` and `=` constraints using the **Two-Phase Method**.
3. Write the **Dual** of a given Primal LPP (including `=` constraints and unrestricted variables) and state the **Strong Duality Theorem**.
4. Find the IBFS of a **Transportation Problem** using **NWCR, LCM, and VAM**, and test optimality using the **MODI ($u$-$v$) Method**.
5. Solve a $4\times4$ or $5\times5$ **Assignment Problem** (minimization or maximization) using the **Hungarian Method**.
