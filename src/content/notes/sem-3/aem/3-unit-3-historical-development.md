---
title: "Unit 3: Introduction to Optimization & Problem Formulation"
subject: "AEM"
semester: 3
year: 2
unitNumber: 3
description: "Complete RTU 3rd Sem (3CS2-01) AEM Unit 3 notes: Historical Development of Optimization, Engineering Applications of Optimization, Formulation of Design Problems as Mathematical Programming Problems (Design Vector, Objective, Constraints), and Classification of Optimization Problems."
topics:
  - "Historical Development of Optimization"
  - "Engineering Applications of Optimization"
  - "Formulation of Mathematical Programming Problems"
  - "Classification of Optimization Problems"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Historical Development of Optimization

**Optimization** is the process of finding the **best** (minimum cost/weight or maximum profit/efficiency) solution from all feasible alternatives under given constraints.

### Key Milestones
1. **Classical Era (17th–18th Century)**:
   - **Newton & Leibniz**: Differential calculus for unconstrained extrema ($f'(x) = 0$).
   - **Euler & Lagrange**: Calculus of variations and **Lagrange Multipliers** (1788) for equality-constrained problems.
   - **Cauchy (1847)**: Steepest Descent (gradient) method for unconstrained minimization.
2. **Modern Mathematical Programming (1940s–1960s)**:
   - **George Dantzig (1947)**: **Simplex Method** for Linear Programming (born out of WWII Operations Research).
   - **Kuhn & Tucker (1951)**: **KKT Conditions** extending Lagrange multipliers to inequality constraints.
   - **Richard Bellman (1957)**: **Dynamic Programming** and the Principle of Optimality.
3. **Metaheuristic & AI Era (1970s–Present)**:
   - Genetic Algorithms (Holland), Simulated Annealing, Particle Swarm Optimization, and large-scale convex/stochastic gradient optimization in Machine Learning.

---

## 2. Engineering Applications of Optimization

- **Computer Science & IT**: Network packet routing, CPU/cloud task scheduling, VLSI floorplanning, compiler register allocation, and minimizing loss functions in Machine Learning.
- **Mechanical & Structural Engineering**: Minimum-weight design of trusses, beams, gears, and aircraft wings subject to stress/deflection limits.
- **Electrical & Control Engineering**: Economic load dispatch, optimal power flow, filter design, and minimum-energy trajectory control.
- **Industrial & Manufacturing**: Production planning, inventory control, transportation/assignment routing, and supply-chain cost minimization.

---

## 3. Formulation of Design Problems as MPPs

A general **Mathematical Programming Problem (MPP)** is stated in standard form as:

$$\text{Find } \mathbf{X} = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix} \text{ that minimizes } f(\mathbf{X})$$
$$\text{subject to: } \quad g_j(\mathbf{X}) \le 0 \;\;(j = 1, \dots, m), \qquad l_k(\mathbf{X}) = 0 \;\;(k = 1, \dots, p)$$

### Core Components
1. **Design Variables (Vector $\mathbf{X}$)**: Independent quantities varied during optimization (e.g., dimensions, quantities, rates).
2. **Objective Function ($f(\mathbf{X})$)**: Quantitative measure to minimize (cost, weight, time) or maximize (profit, efficiency). *(Note: $\max f(\mathbf{X}) \equiv -\min(-f(\mathbf{X}))$.)*
3. **Design Constraints**:
   - *Behavior (Functional) Constraints*: Physical/performance limits (e.g., stress $\le \sigma_{\max}$, budget $\le B$).
   - *Side (Geometric) Constraints*: Direct bounds on variables ($x_i^{\min} \le x_i \le x_i^{\max}$, $x_i \ge 0$).
4. **Feasible Region**: Set of all $\mathbf{X}$ satisfying every constraint; any point in it yielding the best $f(\mathbf{X})$ is the **Optimal Solution ($\mathbf{X}^*$)**.

### 5-Step Formulation Procedure & Example
1. Identify the problem and define **Design Variables**.
2. Formulate the **Objective Function**.
3. Identify **Equality & Inequality Constraints** (including non-negativity).
4. Express everything mathematically in standard MPP form.
5. Select an appropriate optimization solver.

*Example (Minimum-Surface Cylindrical Tank)*: Design a closed cylindrical tank of radius $r$ and height $h$ to hold at least $V_0$ volume with minimum sheet-metal surface area:
- **Design Vector**: $\mathbf{X} = [r, h]^T$
- **Minimize**: $f(r, h) = 2\pi r^2 + 2\pi r h$
- **Subject to**: $V_0 - \pi r^2 h \le 0$ *(capacity)*, $r \ge 0, \; h \ge 0$ *(side constraints)*.

---

## 4. Classification of Optimization Problems

| Classification Criterion | Categories & Meaning |
| :--- | :--- |
| **1. Existence of Constraints** | **Constrained** (has $g_j \le 0$ or $l_k = 0$) vs. **Unconstrained** (no constraints) |
| **2. Nature of Equations** | **Linear Programming (LP)**: $f, g_j, l_k$ all linear.<br>**Non-Linear Programming (NLP)**: any nonlinear term.<br>**Geometric / Quadratic Programming (QP)** |
| **3. Permissible Variable Values** | **Continuous (Real-valued)** vs. **Integer Programming (IP / MILP)** (discrete/integer choices) |
| **4. Deterministic Nature** | **Deterministic** (parameters known with certainty) vs. **Stochastic** (probabilistic parameters) |
| **5. Number of Objectives** | **Single-Objective** vs. **Multi-Objective** (trade-offs solved via **Pareto Optimality**) |
| **6. Physical Structure** | **Static (Parameter)** (optimal vector $\mathbf{X}^*$) vs. **Dynamic (Optimal Control)** (optimal trajectory $\mathbf{X}(t)$) |

---

## Important RTU Exam Questions

1. Trace the **historical development of optimization** from classical calculus to modern mathematical programming.
2. List key **engineering applications of optimization** across CS/IT, Mechanical, Electrical, and Industrial domains.
3. Define **Design Vector, Objective Function, Behavior Constraints, Side Constraints, and Feasible Region** in a Mathematical Programming Problem.
4. Formulate a real-world engineering design problem (e.g., **minimum-cost cylindrical container** or **product-mix problem**) as a standard MPP.
5. Classify optimization problems based on **constraints, linearity, variable types, determinism, and number of objectives**.
