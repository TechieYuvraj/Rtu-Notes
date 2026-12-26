---
title: "Solved PYQs"
subject: "AEM"
semester: 3
year: 2
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Advanced Engineering Mathematics (3CS2-01 / 3AID2-01) — 2025-26, Jan 2025, and Jan/Feb 2024."
topics: ["Solved PYQs", "RTU Exam Papers", "Probability & Random Variables", "Probability Distributions", "Correlation & Regression", "Optimization & LPP", "Transportation & Assignment"]
status: "published"
updatedAt: "2026-12-26"
---

## Overview

Complete, step-by-step solutions to **RTU B.Tech III Semester** Previous Year Question Papers for **Advanced Engineering Mathematics (3CS2-01 / 3AID2-01)**, arranged in **descending order of exam date**:

1. **2025–26** (`3E1201` — III Sem Main & Back)
2. **January 2025** (`3E1201` — III Sem Main/Back)
3. **January/February 2024** (`3E1201` — III Sem Main & Back)

---

## 2025–26 — III Sem (Main & Back) (`3E1201`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 What is the difference between discrete and continuous random variables?**
- **Discrete RV:** Takes a finite or countably infinite set of isolated values (e.g., Binomial, Poisson); described by a **PMF**.
- **Continuous RV:** Takes any value within an interval of real numbers (e.g., Normal, Exponential); described by a **PDF**.

**Q.2 Write Chebyshev's inequality.**
- For any random variable $X$ with finite mean $\mu$ and variance $\sigma^2$, and any $k > 0$:
  $$P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2} \quad \text{or} \quad P(|X - \mu| < \epsilon) \ge 1 - \frac{\sigma^2}{\epsilon^2}$$

**Q.3 Define Poisson distribution, and write its mean and variance.**
- PMF: $P(X = x) = \frac{e^{-\lambda}\lambda^x}{x!}$ ($x = 0, 1, 2, \dots$; $\lambda > 0$).
- **Mean $= \lambda$**, **Variance $= \lambda$**.

**Q.4 If $y = 3x + 10$ is the best fit for 5 pairs of values $(x, y)$ by least square method, and $\sum y = 200$; what is $\sum x$?**
- Summing $y_i = 3x_i + 10$ over $n = 5$:
  $$\sum y = 3\sum x + 5(10) \implies 200 = 3\sum x + 50 \implies \sum x = \mathbf{50}$$

**Q.5 What is the difference between linear and nonlinear programming problems?**
- In an **LPP**, both the objective function and all constraints are linear functions of decision variables; in an **NLPP**, either the objective function or at least one constraint is nonlinear.

**Q.6 Match the following:**
- **A. Geometric programming problem** $\to$ **II.** Objective and constraints are posynomials with positive coefficients
- **B. Quadratic programming problem** $\to$ **III.** Objective is quadratic and constraints are linear
- **C. Stochastic programming problem** $\to$ **IV.** Design variables are nondeterministic or probabilistic
- **D. Calculus of variations problem** $\to$ **I.** Classical Optimization problems

**Q.7 What is Lagrangian function?**
- For minimizing $f(X)$ subject to $g_j(X) = 0$ ($j=1\dots m$), the **Lagrangian function** is:
  $$L(X, \lambda) = f(X) + \sum_{j=1}^m \lambda_j g_j(X)$$

**Q.8 Minimize $z = f(X)$ subject to $g_j(X) \le 0$ ($j = 1,\dots,m$). Write Kuhn-Tucker conditions.**
1. $\nabla f(X^*) + \sum_{j=1}^m \lambda_j \nabla g_j(X^*) = 0$ *(Stationarity)*
2. $\lambda_j g_j(X^*) = 0$ for all $j$ *(Complementary slackness)*
3. $g_j(X^*) \le 0$ *(Primal feasibility)*
4. $\lambda_j \ge 0$ *(Dual feasibility)*

**Q.9 What is difference between a slack and surplus variable?**
- **Slack variable ($s \ge 0$):** Added to a **$\le$** constraint to convert it to equality ($a_1 x_1 + s = b$).
- **Surplus variable ($s \ge 0$):** Subtracted from a **$\ge$** constraint to convert it to equality ($a_1 x_1 - s = b$).

**Q.10 In an LPP with $m$ equations and $n$ decision variables, what happens when $m = n$?**
- If the $m \times n$ coefficient matrix is non-singular ($\text{rank} = m = n$), there is a **unique basic solution** (zero non-basic variables / zero degrees of freedom).

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Radio tube life density $f(x) = \frac{100}{x^2},\ x \ge 100$ ($0$ for $x < 100$). Find probability that (i) none of 3 tubes, (ii) all 3 tubes are replaced during first 150 hours.**
- For a single tube:
  $$P(X > 150) = \int_{150}^\infty \frac{100}{x^2}\,dx = \left[-\frac{100}{x}\right]_{150}^\infty = \frac{100}{150} = \frac{2}{3}, \quad P(X \le 150) = 1 - \frac{2}{3} = \frac{1}{3}$$
- **(i) None replaced in first 150 hrs:** $\left(\frac{2}{3}\right)^3 = \mathbf{\frac{8}{27}}$.
- **(ii) All 3 replaced in first 150 hrs:** $\left(\frac{1}{3}\right)^3 = \mathbf{\frac{1}{27}}$.

**Q.2 $X \sim N(\mu = 8, \sigma = 4)$. Find $P(X < 5)$ and $P(5 < X < 10)$, given $\phi(0.5) = 0.1915$, $\phi(0.75) = 0.2734$.**
- $P(X < 5) = P\left(Z < \frac{5 - 8}{4}\right) = P(Z < -0.75) = 0.5 - \phi(0.75) = 0.5 - 0.2734 = \mathbf{0.2266}$.
- $P(5 < X < 10) = P(-0.75 < Z < 0.5) = \phi(0.75) + \phi(0.5) = 0.2734 + 0.1915 = \mathbf{0.4649}$.

**Q.3 Discuss the rank correlation coefficient for $x = [78, 89, 97, 69, 59, 79, 68, 57]$, $y = [125, 137, 156, 112, 107, 136, 123, 108]$.**
- Descending ranks ($n = 8$):
  - $R_x = [4, 2, 1, 5, 7, 3, 6, 8]$
  - $R_y = [4, 2, 1, 6, 8, 3, 5, 7]$
  - $d = R_x - R_y = [0, 0, 0, -1, -1, 0, 1, 1] \implies \sum d_i^2 = 4$.
  $$\rho = 1 - \frac{6\sum d_i^2}{n(n^2 - 1)} = 1 - \frac{6(4)}{8(63)} = 1 - \frac{1}{21} = \frac{20}{21} \approx \mathbf{0.9524}$$
  (Strong positive rank correlation).

**Q.4 Formulate the LPP: Product A needs 2h machining, 1h assembly (profit Rs. 40); Product B needs 1h machining, 3h assembly (profit Rs. 50). Max 100h machining, 120h assembly.**
- Let $x_1, x_2$ be units of A and B:
  $$\text{Maximize } Z = 40x_1 + 50x_2$$
  $$\text{Subject to } 2x_1 + x_2 \le 100,\quad x_1 + 3x_2 \le 120,\quad x_1, x_2 \ge 0$$

**Q.5 Solve $\min f(x,y) = x^2 + y^2$ subject to $x + y = 1$.**
- Substitute $y = 1 - x$: $f(x) = x^2 + (1 - x)^2 = 2x^2 - 2x + 1$.
- $f'(x) = 4x - 2 = 0 \implies x = \frac{1}{2}, y = \frac{1}{2}$; $f''(x) = 4 > 0 \implies \mathbf{f_{\min} = \frac{1}{2}}$.

**Q.6 Write the dual of $\max z = x_1 + 4x_2 + 3x_3$ s.t. $2x_1 + 3x_2 - 5x_3 \le 2$, $3x_1 - x_2 + 6x_3 \ge 1$, $x_1 + x_2 + x_3 = 4$, $x_i \ge 0$.**
- Convert 2nd constraint to $\le$: $-3x_1 + x_2 - 6x_3 \le -1$.
- **Dual:**
  $$\text{Minimize } w = 2y_1 - y_2 + 4y_3$$
  $$\text{Subject to } 2y_1 - 3y_2 + y_3 \ge 1,\quad 3y_1 + y_2 + y_3 \ge 4,\quad -5y_1 - 6y_2 + y_3 \ge 3$$
  $$y_1, y_2 \ge 0,\quad y_3 \text{ unrestricted in sign}$$

**Q.7 Using North-West Corner Rule, find IBFS:**
- Allocations: $(O_1, D_1)=6$, $(O_1, D_2)=8$, $(O_2, D_2)=2$, $(O_2, D_3)=14$, $(O_3, D_3)=1$, $(O_3, D_4)=4$.
- **Total Transportation Cost** $= 6(6) + 8(4) + 2(9) + 14(2) + 1(6) + 4(2) = 36 + 32 + 18 + 28 + 6 + 8 = \mathbf{128}$.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 (a) Derive MGF for exponential distribution $f(x) = \lambda e^{-\lambda x}$ ($x \ge 0$), and find mean and variance.**
- $M_X(t) = E[e^{tx}] = \int_0^\infty e^{tx} \lambda e^{-\lambda x}\,dx = \lambda \int_0^\infty e^{-(\lambda - t)x}\,dx = \frac{\lambda}{\lambda - t} = \left(1 - \frac{t}{\lambda}\right)^{-1}$ ($t < \lambda$).
- Expand: $M_X(t) = 1 + \frac{t}{\lambda} + \frac{t^2}{\lambda^2} + \dots \implies E[X] = \mathbf{\frac{1}{\lambda}}$, $E[X^2] = \frac{2}{\lambda^2}$.
- **Variance** $= E[X^2] - (E[X])^2 = \frac{2}{\lambda^2} - \frac{1}{\lambda^2} = \mathbf{\frac{1}{\lambda^2}}$.

**(b) Subway trains run every 30 min; probability a random passenger waits at least 20 min?**
- Waiting time $W \sim U(0, 30) \implies P(W \ge 20) = \frac{30 - 20}{30} = \mathbf{\frac{1}{3}}$.

**Q.2 Fit simple linear regression of $Y$ on $X$: $X = [10, 20, 30, 40, 50]$, $Y = [25, 45, 65, 70, 95]$, estimate sales at Rs. 35,000 ($X = 35$).**
- $\bar{X} = 30$, $\bar{Y} = 60$.
- $\sum (X_i - \bar{X})^2 = 400 + 100 + 0 + 100 + 400 = 1000$.
- $\sum (X_i - \bar{X})(Y_i - \bar{Y}) = (-20)(-35) + (-10)(-15) + 0 + (10)(10) + (20)(35) = 1650$.
- $b_{YX} = \frac{1650}{1000} = 1.65 \implies Y - 60 = 1.65(X - 30) \implies \mathbf{Y = 1.65X + 10.5}$.
- At $X = 35$: $Y = 1.65(35) + 10.5 = \mathbf{68.25}$ (i.e., Rs. 68,250).

**Q.3 (a) What is optimization? Standard formulation:** Finding decision variables $X$ that minimize/maximize $f(X)$ subject to inequality constraints $g_j(X) \le 0$, equality constraints $h_k(X) = 0$, and bounds.
**(b) Five CS/IT applications:** ML loss minimization (gradient descent), network routing/shortest path, CPU/cloud task scheduling, database query optimization, and compiler register allocation.

**Q.4 Using Lagrange's multipliers, $\max Z = 4x_1 - x_1^2 + 8x_2 - x_2^2$ s.t. $x_1 + x_2 = 4$, $x_1, x_2 \ge 0$.**
- $L = 4x_1 - x_1^2 + 8x_2 - x_2^2 - \lambda(x_1 + x_2 - 4)$.
- $L_{x_1} = 4 - 2x_1 - \lambda = 0$ and $L_{x_2} = 8 - 2x_2 - \lambda = 0 \implies x_2 - x_1 = 2$.
- With $x_1 + x_2 = 4 \implies x_1 = 1, x_2 = 3 \implies Z_{\max} = 4(1) - 1 + 8(3) - 9 = \mathbf{18}$.

**Q.5 Solve using simplex method: $\min z = 2x_1 + x_2$ s.t. $3x_1 + x_2 = 3$, $4x_1 + 3x_2 \ge 6$, $x_1 + 2x_2 \le 3$, $x_1, x_2 \ge 0$.**
- Using Two-Phase / Big-$M$ simplex with artificial variables $A_1, A_2$, surplus $s_1$, slack $s_2$:
  - Notice from $3x_1 + x_2 = 3$ ($x_2 = 3 - 3x_1$), the two inequalities require $4x_1 + 3(3 - 3x_1) \ge 6 \implies x_1 \le \frac{3}{5}$ and $x_1 + 2(3 - 3x_1) \le 3 \implies x_1 \ge \frac{3}{5}$.
- Thus the unique feasible point is **$x_1 = \frac{3}{5},\ x_2 = \frac{6}{5}$**, giving $\mathbf{z_{\min} = 2\left(\frac{3}{5}\right) + \frac{6}{5} = \frac{12}{5} = 2.4}$.

---

## January 2025 — III Sem (Main / Back) (`3E1201`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 $\text{Var}(X) = 5 \implies \text{Var}(2X + 10) = 2^2 \text{Var}(X) = \mathbf{20}$.**
**Q.2 State Chebyshev's inequality.** *(See 2025–26 Part A Q.2.)*
**Q.3 Binomial distribution:** $P(X = r) = \binom{n}{r} p^r (1-p)^{n-r}$. Symmetrical when **$p = 0.5$**.
**Q.4 Normal equations for fitting degree $2m$ polynomial:** **$2m + 1$** normal equations.
**Q.5 Modified Spearman's rank correlation for repeated ranks:**
$$\rho = 1 - \frac{6\left[\sum d_i^2 + \sum \frac{m(m^2 - 1)}{12}\right]}{n(n^2 - 1)}$$
**Q.6 Linear vs Nonlinear programming:** *(See 2025–26 Part A Q.5.)*
**Q.7 Necessary and sufficient conditions for minimum of $f(x)$:** $f'(x) = 0$ and $f''(x) > 0$.
**Q.8 Kuhn–Tucker conditions:** *(See 2025–26 Part A Q.8.)*
**Q.9 In LPP, what happens when $m = n$?** *(See 2025–26 Part A Q.10.)*
**Q.10 Unbalanced transportation problem:** Total supply $\sum a_i \ne$ total demand $\sum b_j$; balanced by adding a dummy source or dummy destination with zero cost.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Probability of NOT getting a 7 or 11 total on either of two tosses of a pair of fair dice:**
- On one toss: $P(7 \text{ or } 11) = \frac{6 + 2}{36} = \frac{2}{9} \implies P(\text{not } 7 \text{ or } 11) = \frac{7}{9}$.
- On two independent tosses: $\left(\frac{7}{9}\right)^2 = \mathbf{\frac{49}{81}}$.

**Q.2 $f(x) = c(4x - 2x^2),\ 0 < x < 2$. Find (a) $c$, (b) $P(X > 1)$.**
- (a) $\int_0^2 c(4x - 2x^2)\,dx = c\left[2x^2 - \frac{2}{3}x^3\right]_0^2 = \frac{8}{3}c = 1 \implies \mathbf{c = \frac{3}{8}}$.
- (b) $P(X > 1) = \frac{3}{8}\int_1^2 (4x - 2x^2)\,dx = \frac{3}{8}\left(\frac{8}{3} - \frac{4}{3}\right) = \mathbf{\frac{1}{2}}$.

**Q.3 Define exponential distribution and show variance = $(\text{mean})^2$.**
- *(See 2025–26 Part C Q.1(a): Mean $= \frac{1}{\lambda}$, Variance $= \frac{1}{\lambda^2} = (\text{Mean})^2$.)*

**Q.4 Calcutta ($\bar{X}=65, \sigma_x=2.5$), Bombay ($\bar{Y}=67, \sigma_y=3.5$), $r = 0.8$. Find Bombay price when Calcutta is Rs. 70.**
$$Y - 67 = 0.8\left(\frac{3.5}{2.5}\right)(70 - 65) = 1.12(5) = 5.6 \implies Y = \mathbf{\text{Rs. } 72.60}$$

**Q.5 Formulate LPP: 200 kg mixture of A (Rs. 3/kg, $\le 80$ kg) and B (Rs. 8/kg, $\ge 60$ kg).**
$$\text{Minimize } Z = 3x_1 + 8x_2 \quad \text{s.t. } x_1 + x_2 = 200,\ x_1 \le 80,\ x_2 \ge 60,\ x_1, x_2 \ge 0$$

**Q.6 Using direct substitution, minimize $x^2 + y^2 + z^2$ when $ax + by + cz = p$.**
- Substitute $z = \frac{p - ax - by}{c}$; setting partial derivatives wrt $x, y$ to zero yields $\frac{x}{a} = \frac{y}{b} = \frac{z}{c} = \frac{p}{a^2 + b^2 + c^2}$, giving minimum value $\mathbf{\frac{p^2}{a^2 + b^2 + c^2}}$.

**Q.7 Write the dual of $\min z = 2x_1 + x_2$ s.t. $3x_1 + x_2 \ge 3$, $4x_1 + 3x_2 \ge 6$, $x_1 + 2x_2 \ge 2$, $x_1, x_2 \ge 0$.**
$$\text{Maximize } w = 3y_1 + 6y_2 + 2y_3 \quad \text{s.t. } 3y_1 + 4y_2 + y_3 \le 2,\ y_1 + 3y_2 + 2y_3 \le 1,\ y_1, y_2, y_3 \ge 0$$

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 $X \sim N(30, 5^2)$, given $P(0 < Z < 0.8) = 0.2881$. Find:**
- **(a) $P(26 \le X \le 40)$:** $P(-0.8 \le Z \le 2) = 0.2881 + 0.4772 = \mathbf{0.7653}$.
- **(b) $P(X \ge 45)$:** $P(Z \ge 3) = 0.5 - 0.4987 = \mathbf{0.0013}$.
- **(c) $P(|X - 30| > 5)$:** $P(|Z| > 1) = 2(0.5 - 0.3413) = \mathbf{0.3174}$.

**Q.2 Correlation coefficient for $x = [65, 66, 67, 67, 68, 69, 70, 72]$, $y = [67, 68, 65, 68, 72, 72, 69, 71]$.**
- $\bar{x} = 68$, $\bar{y} = 69$.
- $\sum (x - \bar{x})^2 = 36$, $\sum (y - \bar{y})^2 = 44$, $\sum (x - \bar{x})(y - \bar{y}) = 24$.
  $$r = \frac{24}{\sqrt{36 \times 44}} = \frac{2}{\sqrt{11}} \approx \mathbf{0.603}$$

**Q.3 Optimization & classification:** Classification by constraints (constrained/unconstrained), linearity (LPP/NLPP), variable nature (deterministic/stochastic, continuous/integer), and number of objectives (single/multi-objective).

**Q.4 Minimize $f(X) = \frac{1}{2}(x_1^2 + x_2^2 + x_3^2)$ s.t. $x_1 - x_2 = 0$, $x_1 + x_2 + x_3 - 1 = 0$ by Lagrange's multipliers.**
- Stationarity gives $x_1 = x_2 = x_3 = \mathbf{\frac{1}{3}}$, and $f_{\min} = \frac{1}{2}\left(\frac{3}{9}\right) = \mathbf{\frac{1}{6}}$.

**Q.5 Using Big-$M$ method, $\max z = -2x_1 - x_2$ s.t. $3x_1 + 4x_2 = 3$, $4x_1 + x_2 \ge 6$, $x_1 + 2x_2 \le 4$, $x_1, x_2 \ge 0$.**
- From $3x_1 + 4x_2 = 3$ and $x_1, x_2 \ge 0$, we have $x_1 \le 1$ and $x_2 \le 0.75$, so $4x_1 + x_2 \le 4 < 6$.
- In Big-$M$ simplex, optimality is reached with an **artificial variable still in the basis at a positive level**, proving the LPP has **no feasible solution (Infeasible)**.

---

## January/February 2024 — III Sem (Main & Back) (`3E1201`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Linear vs Nonlinear programming:** *(See 2025–26 Part A Q.5.)*
**Q.2 Optimization technique:** Mathematical method to find best (min/max) values of an objective under constraints (e.g., Simplex method, Lagrange multipliers).
**Q.3 Uniform $U(a,b)$:** Mean $= \frac{a+b}{2}$, Var $= \frac{(b-a)^2}{12}$, SD $= \frac{b-a}{\sqrt{12}}$. **Exponential ($\lambda$):** Mean $= \frac{1}{\lambda}$, Var $= \frac{1}{\lambda^2}$, SD $= \frac{1}{\lambda}$.
**Q.4 Fit straight line for $(1,2),(2,4),(3,6),(4,8),(5,10)$:** Exact fit $\mathbf{y = 2x}$.
**Q.5 Spearman rank correlation:** Non-parametric measure of monotonic relationship between ranked variables: $\rho = 1 - \frac{6\sum d_i^2}{n(n^2-1)}$.
**Q.6 Dual of $\max z = x_1 + 3x_2$ s.t. $3x_1 + 2x_2 \le 6,\ 3x_1 + x_2 = 4$:**
$\min w = 6y_1 + 4y_2$ s.t. $3y_1 + 3y_2 \ge 1$, $2y_1 + y_2 \ge 3$, $y_1 \ge 0$, $y_2$ unrestricted.
**Q.7 Extrema of $x_1^3 + x_2^3 + 9x_1^2 + 18x_2^2 + 144$:** Stationary points $(0,0), (0,-12), (-6,0), (-6,-12)$; **Local Min** at $(0,0)$ ($144$); **Local Max** at $(-6,-12)$ ($144 + 108 + 864 = 1116$); saddle points at $(0,-12)$ and $(-6,0)$.
**Q.8 Basic solutions of $2x + y - z = 2,\ 3x + 2y + z = 3$:**
- Set $z = 0$: $x = 1, y = 0 \implies (1, 0, 0)$.
- Set $y = 0$: $x = 1, z = 0 \implies (1, 0, 0)$.
- Set $x = 0$: $y = \frac{5}{3}, z = -\frac{1}{3} \implies (0, 5/3, -1/3)$.
**Q.9 Skewness vs Kurtosis:** **Skewness** measures asymmetry of a distribution; **Kurtosis** measures its peakedness/tailedness relative to a normal curve.
**Q.10 Optimal assignment (Hungarian method):** $A \to \text{III}\ (1)$, $B \to \text{IV}\ (6)$, $C \to \text{II}\ (4)$, $D \to \text{I}\ (5) \implies \text{Min Cost} = 1 + 6 + 4 + 5 = \mathbf{16}$.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Define Poisson distribution and derive as limiting case of Binomial ($n\to\infty, p\to 0, np = \lambda$):**
- $\lim_{n\to\infty} \binom{n}{x} \left(\frac{\lambda}{n}\right)^x \left(1 - \frac{\lambda}{n}\right)^{n-x} = \frac{\lambda^x}{x!} e^{-\lambda}$. Mean $= \lambda$, Variance $= \lambda$.

**Q.2 Joint PMF $P_{XY}(x_i, y_j) = \lambda x_i^2 y_j$ ($i=1,2;\ j=1,2,3$):**
- Assuming $x_i = i$ ($1, 2$) and $y_j = j$ ($1, 2, 3$): $\sum \lambda x_i^2 y_j = \lambda (1 + 4)(1 + 2 + 3) = 30\lambda = 1 \implies \mathbf{\lambda = \frac{1}{30}}$.
- Marginal PMFs: $P_X(1) = \frac{6}{30} = \frac{1}{5}$, $P_X(2) = \frac{24}{30} = \frac{4}{5}$; $P_Y(1) = \frac{5}{30} = \frac{1}{6}$, $P_Y(2) = \frac{10}{30} = \frac{1}{3}$, $P_Y(3) = \frac{15}{30} = \frac{1}{2}$.

**Q.3 LPP (Hens): Old hen Rs. 2 (3 eggs/wk), Young hen Rs. 5 (5 eggs/wk), egg 30 paise, feed Re. 1/hen/wk; budget Rs. 80, max 20 hens.**
- Weekly profit: Old $= 3(0.30) - 1 = -0.10$; Young $= 5(0.30) - 1 = +0.50$.
- Maximize $Z = -0.10x_1 + 0.50x_2$ s.t. $2x_1 + 5x_2 \le 80$, $x_1 + x_2 \le 20 \implies$ **0 old hens, 16 young hens**, max profit **Rs. 8/week**.

**Q.4 Optimize $Z = x^2 + y^2 + z^2$ subject to $4x + y^2 + 2z = 14$.**
- $L_x = 2x - 4\lambda = 0 \implies x = 2\lambda$; $L_z = 2z - 2\lambda = 0 \implies z = \lambda$; $L_y = 2y(1 - \lambda) = 0 \implies y = 0$ or $\lambda = 1$.
  - If $y = 0$: $4(2\lambda) + 2\lambda = 14 \implies \lambda = 1.4 \implies (2.8, 0, 1.4),\ Z = 9.8$.
  - If $\lambda = 1$: $x = 2, z = 1 \implies y^2 = 14 - 8 - 2 = 4 \implies y = \pm 2 \implies (2, \pm 2, 1),\ Z_{\min} = 4 + 4 + 1 = \mathbf{9}$.

**Q.5 Simplex: $\max Z = 4x_1 + 3x_2$ s.t. $2x_1 + x_2 \le 10$, $3x_1 + 2x_2 \le 16$, $x_1, x_2 \ge 0$.**
- Corner points: $(0,0) \to 0$; $(5,0) \to 20$; $(0,8) \to 24$; intersection $(4, 2) \to 16 + 6 = 22$.
- **Maximum $Z = 24$** at **$x_1 = 0, x_2 = 8$**.

**Q.6 Optimal transportation plan:** Total supply $= 200$, Total demand $= 185 \implies$ add dummy market $M_5$ (demand $15$, cost $0$). Applying VAM + MODI gives optimal cost **1410**.

**Q.7 Correlation & regression lines for $x = [1..9]$, $y = [9, 8, 10, 12, 11, 13, 14, 16, 15]$:**
- $\bar{x} = 5$, $\bar{y} = 12$; $\sum (x-5)^2 = 60$, $\sum (y-12)^2 = 60$, $\sum (x-5)(y-12) = 54$.
- **$r = \frac{54}{60} = 0.9$**.
- Regression lines: $y - 12 = 0.9(x - 5) \implies y = 0.9x + 7.5$; $x - 5 = 0.9(y - 12) \implies x = 0.9y - 5.8$.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Acute angle between regression lines:** $\tan\theta = \frac{1 - r^2}{|r|}\frac{\sigma_x \sigma_y}{\sigma_x^2 + \sigma_y^2}$. When $r = 0$, lines are perpendicular ($\theta = 90^\circ$, no linear correlation); when $r = \pm 1$, $\theta = 0^\circ$ (lines coincide, perfect correlation).

**Q.2 Discrete RV $P(X)$:**
- (i) $\sum P(x) = 1 \implies 10k^2 + 9k - 1 = 0 \implies (10k - 1)(k + 1) = 0 \implies \mathbf{k = 0.1}$.
- (ii) $P(X < 6) = 8k + k^2 = \mathbf{0.81}$; $P(X \ge 6) = 1 - 0.81 = \mathbf{0.19}$; $P(0 < X < 5) = 8k = \mathbf{0.80}$.
- (iii) CDF $F(x)$: cumulative sums $[0, 0.1, 0.3, 0.5, 0.8, 0.81, 0.83, 1.0]$.
- (iv) $P(1.5 < X < 4.5 \mid X > 2) = \frac{P(X=3) + P(X=4)}{P(X \ge 3)} = \frac{0.5}{0.7} = \mathbf{\frac{5}{7}}$.

**Q.3 Minimize $f = x_1^2 + x_2^2 + x_3^2$ s.t. $2x_1 + x_2 - 5 \le 0$, $x_1 + x_2 - 2 \le 0$? (Note: $1-x_1 \le 0 \implies x_1 \ge 1$, $2-x_2 \le 0 \implies x_2 \ge 2$, $-x_3 \le 0 \implies x_3 \ge 0$):**
- Note: $x_1 \ge 1, x_2 \ge 2 \implies x_1 + x_2 \ge 3$, which cannot satisfy $x_1 + x_2 - 2 \le 0$ simultaneously, so the constraint set as printed is infeasible.

**Q.4 Engineering applications & classification of optimization.** *(See 2025–26 Part C Q.3 & Jan 2025 Part C Q.3.)*

**Q.5 Two-phase simplex:** $\max z = 5x_1 + 8x_2$ s.t. $3x_1 + 2x_2 \ge 3$, $x_1 + 4x_2 \ge 4$, $x_1 + x_2 \le 5$, $x_1, x_2 \ge 0$.
- Corner points of feasible region: $(0, 1.5), (0, 5), (5, 0), (1, 0), (4/10, 9/10)$.
- Evaluating $z = 5x_1 + 8x_2$: at $(0, 5)$, $\mathbf{z_{\max} = 40}$.
