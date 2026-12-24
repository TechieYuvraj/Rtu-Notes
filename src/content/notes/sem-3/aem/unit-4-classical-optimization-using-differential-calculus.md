---
title: "Unit 4: Classical Optimization using Differential Calculus"
subject: "AEM"
semester: 3
year: 2
unitNumber: 4
description: "Complete RTU 3rd Sem (3CS2-01) AEM Unit 4 notes: Single-Variable Optimization, Multivariable Optimization without Constraints (Gradient & Hessian Matrix / rt-s^2 Test), Equality Constraints (Lagrange Multipliers / Lagrangian Theory), and Inequality Constraints (Kuhn-Tucker / KKT Conditions)."
topics:
  - "Single-Variable Optimization"
  - "Multivariable Unconstrained Optimization"
  - "Lagrangian Theory (Equality Constraints)"
  - "Kuhn-Tucker (KKT) Conditions"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Single-Variable Optimization (Unconstrained)

For a twice-differentiable function $f(x)$:
- **Necessary Condition**: $f'(x^*) = 0$ (identifies **stationary points**).
- **Sufficient Condition**: Evaluate $f''(x^*)$:
  - $f''(x^*) > 0 \implies$ **Local Minimum**
  - $f''(x^*) < 0 \implies$ **Local Maximum**
  - $f''(x^*) = 0 \implies$ Use the **Higher-Derivative Test**: find the first non-zero derivative $f^{(n)}(x^*) \ne 0$:
    - If $n$ is **even**: $f^{(n)}(x^*) > 0 \implies$ Min; $f^{(n)}(x^*) < 0 \implies$ Max.
    - If $n$ is **odd**: $x^*$ is an **Inflection (Saddle) Point**.

---

## 2. Multivariable Optimization Without Constraints

For $f(\mathbf{X}) = f(x_1, x_2, \dots, x_n)$:

1. **Necessary Condition**: The **Gradient** vanishes at $\mathbf{X}^*$:
   $$\nabla f(\mathbf{X}^*) = \begin{bmatrix} \frac{\partial f}{\partial x_1} & \frac{\partial f}{\partial x_2} & \dots & \frac{\partial f}{\partial x_n} \end{bmatrix}^T = \mathbf{0}$$
2. **Sufficient Condition (Hessian Matrix $H$)**: Form the $n \times n$ symmetric **Hessian Matrix** $H_{ij} = \frac{\partial^2 f}{\partial x_i \partial x_j}$ with leading principal minors $\Delta_1, \Delta_2, \dots, \Delta_n$:
   - **$H$ Positive Definite** ($\Delta_1 > 0, \Delta_2 > 0, \dots, \Delta_n > 0$) $\implies$ **Local Minimum**.
   - **$H$ Negative Definite** ($\Delta_1 < 0, \Delta_2 > 0, \Delta_3 < 0, \dots$) $\implies$ **Local Maximum**.
   - **$H$ Indefinite** $\implies$ **Saddle Point**.

### Special Case: 2-Variable ($rt - s^2$) Test
At a stationary point $(x^*, y^*)$ where $f_x = 0, f_y = 0$, let $r = f_{xx}$, $s = f_{xy}$, $t = f_{yy}$:
- $rt - s^2 > 0$ and $r > 0 \implies$ **Minimum**
- $rt - s^2 > 0$ and $r < 0 \implies$ **Maximum**
- $rt - s^2 < 0 \implies$ **Saddle Point**
- $rt - s^2 = 0 \implies$ Inconclusive (further investigation needed).

---

## 3. Lagrangian Theory (Equality Constraints)

**Problem**: Minimize $f(\mathbf{X})$ subject to $m$ equality constraints $g_j(\mathbf{X}) = 0$ ($j = 1, \dots, m$ where $m < n$).

### Method of Lagrange Multipliers
1. Construct the **Lagrangian Function** with unknown multipliers $\lambda_1, \dots, \lambda_m$:
   $$L(\mathbf{X}, \boldsymbol{\lambda}) = f(\mathbf{X}) + \sum_{j=1}^{m} \lambda_j g_j(\mathbf{X})$$
2. **Necessary Conditions** (solve $n + m$ equations):
   $$\frac{\partial L}{\partial x_i} = 0 \;\;(i = 1, \dots, n), \qquad \frac{\partial L}{\partial \lambda_j} = g_j(\mathbf{X}) = 0 \;\;(j = 1, \dots, m)$$
3. **Sufficient Condition**: Checked via the signs of **Bordered Hessian** determinant minors.

*Example*: Minimize $f(x, y) = x^2 + y^2$ subject to $x + y - 4 = 0$.
- $L = x^2 + y^2 + \lambda(x + y - 4)$
- $L_x = 2x + \lambda = 0$, $L_y = 2y + \lambda = 0$, $L_\lambda = x + y - 4 = 0 \implies x^* = 2, y^* = 2, \lambda = -4$, $f_{\min} = 8$.

---

## 4. Kuhn–Tucker (KKT) Conditions (Inequality Constraints)

**Problem**: Minimize $f(\mathbf{X})$ subject to inequality constraints $g_j(\mathbf{X}) \le 0$ ($j = 1, \dots, m$).

Form the Lagrangian $L(\mathbf{X}, \boldsymbol{\lambda}) = f(\mathbf{X}) + \sum_{j=1}^{m} \lambda_j g_j(\mathbf{X})$. At an optimal point $\mathbf{X}^*$, the **4 Kuhn–Tucker (KKT) Necessary Conditions** are:

1. **Stationarity**:
   $$\nabla f(\mathbf{X}^*) + \sum_{j=1}^{m} \lambda_j \nabla g_j(\mathbf{X}^*) = \mathbf{0}$$
2. **Primal Feasibility**: $g_j(\mathbf{X}^*) \le 0$ for all $j = 1, \dots, m$.
3. **Complementary Slackness**:
   $$\lambda_j g_j(\mathbf{X}^*) = 0 \quad \forall j$$
   *(For each constraint, either $\lambda_j = 0$ [inactive] or $g_j(\mathbf{X}^*) = 0$ [active/binding].)*
4. **Dual Feasibility (Sign of Multipliers)**:
   - For **Minimization** with $g_j(\mathbf{X}) \le 0$: **$\lambda_j \ge 0$**.
   - *(For **Maximization** with $g_j(\mathbf{X}) \le 0$: $\lambda_j \le 0$.)*

*(For **Convex Programming**—convex $f$ and convex $g_j$—KKT conditions are both **necessary and sufficient** for a global optimum.)*

### Worked KKT Example
Minimize $f(x_1, x_2) = (x_1 - 3)^2 + (x_2 - 2)^2$ subject to $g_1: x_1 + x_2 - 4 \le 0$.
- $L = (x_1 - 3)^2 + (x_2 - 2)^2 + \lambda(x_1 + x_2 - 4)$
- **Case 1 ($\lambda = 0$, inactive)**: $x_1 = 3, x_2 = 2 \implies g_1 = 3 + 2 - 4 = 1 \not\le 0$ (**infeasible**).
- **Case 2 ($g_1 = 0$, active)**: $2(x_1 - 3) + \lambda = 0$, $2(x_2 - 2) + \lambda = 0$, $x_1 + x_2 = 4 \implies x_1^* = 2.5, x_2^* = 1.5, \lambda = 1 \ge 0$ (**valid KKT optimum**, $f_{\min} = 0.5$).

---

## Important RTU Exam Questions

1. Find and classify the stationary points (maxima, minima, saddle points) of a 2-variable or 3-variable function using the **Hessian Matrix / $rt - s^2$ test**.
2. State the **Lagrange Multiplier Method** and solve a constrained optimization problem (e.g., $\min x^2 + y^2 + z^2$ subject to $x + 2y + 3z = 14$).
3. State all four **Kuhn–Tucker (KKT) conditions** for inequality-constrained optimization (both minimization and maximization forms).
4. Solve a nonlinear programming problem with $2$ variables and $1\text{-}2$ inequality constraints using **Kuhn–Tucker conditions**.
