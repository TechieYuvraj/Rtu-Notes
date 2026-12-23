---
title: "Unit 1: Random Variables & Mathematical Expectations"
subject: "AEM"
semester: 3
year: 2
unitNumber: 1
description: "Complete RTU 3rd Sem (3CS2-01) AEM Unit 1 notes: Discrete & Continuous Random Variables, PDF/PMF & CDF, Joint & Conditional Distributions, Mathematical Expectations, Moments, Moment Generating Functions (MGF), Variance & Correlation, Chebyshev's Inequality, Skewness and Kurtosis."
topics:
  - "Discrete & Continuous Random Variables"
  - "Joint & Conditional Distributions"
  - "Expectations, Moments & MGF"
  - "Variance, Correlation & Chebyshev's Inequality"
  - "Skewness & Kurtosis"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Random Variables & Probability Distribution Function

A **Random Variable (RV)** $X$ is a real-valued function assigning a numerical value to each outcome of a random experiment.

| Feature | Discrete Random Variable | Continuous Random Variable |
| :--- | :--- | :--- |
| **Values** | Countable / finite values $\{x_1, x_2, \dots\}$ | Uncountable values in an interval $[a, b]$ |
| **Probability Function** | **PMF**: $p(x_i) = P(X = x_i) \ge 0$ | **PDF**: $f(x) \ge 0$, $P(a \le X \le b) = \int_a^b f(x)\,dx$ |
| **Total Probability** | $\sum_i p(x_i) = 1$ | $\int_{-\infty}^{\infty} f(x)\,dx = 1$ *(Note: $P(X=c)=0$)* |

### Cumulative Distribution Function (CDF)
For any random variable $X$, the **CDF** is $F(x) = P(X \le x)$:
- $0 \le F(x) \le 1$, non-decreasing, $\lim_{x\to-\infty} F(x) = 0$, $\lim_{x\to\infty} F(x) = 1$.
- For continuous RVs: $F(x) = \int_{-\infty}^x f(t)\,dt \iff f(x) = \frac{d}{dx}F(x)$.

---

## 2. Joint & Conditional Distributions

For two continuous RVs $(X, Y)$ with **Joint PDF $f(x, y) \ge 0$** (or joint PMF $p(x, y)$ for discrete):
$$\int_{-\infty}^{\infty}\int_{-\infty}^{\infty} f(x, y)\,dx\,dy = 1$$

- **Marginal PDFs**:
  $$f_X(x) = \int_{-\infty}^{\infty} f(x, y)\,dy, \qquad f_Y(y) = \int_{-\infty}^{\infty} f(x, y)\,dx$$
- **Statistical Independence**: $X$ and $Y$ are independent **iff** $f(x, y) = f_X(x) \cdot f_Y(y)$ for all $(x, y)$.
- **Conditional Distributions**:
  $$f(x \mid y) = \frac{f(x, y)}{f_Y(y)} \quad (f_Y(y) > 0), \qquad f(y \mid x) = \frac{f(x, y)}{f_X(x)} \quad (f_X(x) > 0)$$

---

## 3. Mathematical Expectations, Moments & MGF

### Mathematical Expectation
- **Mean ($\mu = E[X]$)**: $\sum_i x_i p(x_i)$ (discrete) or $\int_{-\infty}^{\infty} x f(x)\,dx$ (continuous).
- **Linearity**: $E[aX + bY + c] = aE[X] + bE[Y] + c$ (always holds, even if dependent).
- For independent $X, Y$: $E[XY] = E[X] \cdot E[Y]$.

### Moments
- **$r$-th Raw Moment (about origin)**: $\mu'_r = E[X^r]$ ($\mu'_1 = \mu$).
- **$r$-th Central Moment (about mean $\mu$)**: $\mu_r = E[(X - \mu)^r]$ ($\mu_0 = 1$, $\mu_1 = 0$, $\mu_2 = \sigma^2$).
- **Key Conversions**:
  $$\mu_2 = \mu'_2 - (\mu'_1)^2, \qquad \mu_3 = \mu'_3 - 3\mu'_2\mu'_1 + 2(\mu'_1)^3$$
  $$\mu_4 = \mu'_4 - 4\mu'_3\mu'_1 + 6\mu'_2(\mu'_1)^2 - 3(\mu'_1)^4$$

### Moment Generating Function (MGF)
$$M_X(t) = E[e^{tX}] = \begin{cases} \sum_i e^{tx_i} p(x_i) & \text{(Discrete)} \\ \int_{-\infty}^{\infty} e^{tx} f(x)\,dx & \text{(Continuous)} \end{cases}$$
- **Generating Moments**: $\mu'_r = \left.\frac{d^r M_X(t)}{dt^r}\right|_{t=0}$
- **Properties**:
  1. $M_{aX + b}(t) = e^{bt} M_X(at)$
  2. If $X, Y$ are independent: $M_{X+Y}(t) = M_X(t) \cdot M_Y(t)$.

---

## 4. Variance, Correlation & Chebyshev's Inequality

- **Variance**: $\text{Var}(X) = \sigma^2 = E[(X - \mu)^2] = E[X^2] - (E[X])^2$.
  - $\text{Var}(aX + b) = a^2\text{Var}(X)$.
- **Covariance**: $\text{Cov}(X, Y) = E[(X - \mu_X)(Y - \mu_Y)] = E[XY] - E[X]E[Y]$.
- **Correlation Coefficient ($\rho$)**:
  $$\rho = \frac{\text{Cov}(X, Y)}{\sigma_X \sigma_Y}, \qquad -1 \le \rho \le 1$$
  *(Independent $\implies \rho = 0$, though $\rho = 0$ only implies no **linear** correlation.)*

### Chebyshev's Inequality
For *any* probability distribution with finite mean $\mu$ and variance $\sigma^2$, and any $k > 0$:
$$P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2} \quad \Longleftrightarrow \quad P(|X - \mu| < k\sigma) \ge 1 - \frac{1}{k^2}$$

---

## 5. Skewness & Kurtosis

- **Skewness** *(measures asymmetry)*:
  $$\beta_1 = \frac{\mu_3^2}{\mu_2^3}, \qquad \gamma_1 = \frac{\mu_3}{\sigma^3}$$
  - $\gamma_1 = 0$: Symmetric (e.g., Normal).
  - $\gamma_1 > 0$: Positively skewed (long right tail).
  - $\gamma_1 < 0$: Negatively skewed (long left tail).
- **Kurtosis** *(measures peakedness / tail heaviness)*:
  $$\beta_2 = \frac{\mu_4}{\mu_2^2}, \qquad \gamma_2 = \beta_2 - 3 \text{ (Excess Kurtosis)}$$
  - $\beta_2 = 3$ ($\gamma_2 = 0$): **Mesokurtic** (Normal curve).
  - $\beta_2 > 3$ ($\gamma_2 > 0$): **Leptokurtic** (sharper peak, heavy tails).
  - $\beta_2 < 3$ ($\gamma_2 < 0$): **Platykurtic** (flatter peak).

---

## Important RTU Exam Questions

1. Given a PDF $f(x)$ with an unknown constant $k$, find $k$, the CDF $F(x)$, $E[X]$, and $\text{Var}(X)$.
2. Given a **Joint PDF $f(x, y)$**, find **marginal PDFs** $f_X(x), f_Y(y)$, check independence, and compute **conditional distributions** $f(x \mid y)$ and $f(y \mid x)$.
3. Define **Moment Generating Function (MGF)** and prove $M_{X+Y}(t) = M_X(t) M_Y(t)$ for independent RVs.
4. State and prove **Chebyshev's Inequality** and use it to bound $P(|X - \mu| \ge 2\sigma)$.
5. Given the first four raw moments about a point (or origin), compute the **central moments**, **Skewness ($\beta_1$)**, and **Kurtosis ($\beta_2$)**.
