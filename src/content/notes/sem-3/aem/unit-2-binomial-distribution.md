---
title: "Unit 2: Probability Distributions, Correlation & Regression"
subject: "AEM"
semester: 3
year: 2
unitNumber: 2
description: "Complete RTU 3rd Sem (3CS2-01) AEM Unit 2 notes: Binomial, Poisson, Normal, Uniform & Exponential Distributions and their relations, Karl Pearson's & Spearman's Rank Correlation, Curve Fitting (Least Squares), and Lines of Regression."
topics:
  - "Binomial, Poisson & Normal Distributions"
  - "Uniform & Exponential Distributions"
  - "Karl Pearson & Rank Correlation"
  - "Curve Fitting (Least Squares)"
  - "Lines of Regression"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Standard Probability Distributions & Their Relations

| Distribution | PMF / PDF | Mean ($\mu$) | Variance ($\sigma^2$) | MGF $M_X(t)$ |
| :--- | :--- | :---: | :---: | :---: |
| **Binomial** $B(n, p)$ | $P(X=r) = \binom{n}{r} p^r q^{n-r}$ ($q=1-p$) | $np$ | $npq$ | $(q + pe^t)^n$ |
| **Poisson** $P(\lambda)$ | $P(X=r) = \frac{e^{-\lambda}\lambda^r}{r!}$ ($r=0,1,2,\dots$) | $\lambda$ | $\lambda$ | $e^{\lambda(e^t - 1)}$ |
| **Normal** $N(\mu, \sigma^2)$ | $f(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ | $e^{\mu t + \frac{1}{2}\sigma^2 t^2}$ |
| **Uniform** $U(a, b)$ | $f(x) = \frac{1}{b-a}$ ($a \le x \le b$) | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ | $\frac{e^{bt} - e^{at}}{t(b-a)}$ |
| **Exponential** $\text{Exp}(\lambda)$ | $f(x) = \lambda e^{-\lambda x}$ ($x \ge 0$) | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ | $\frac{\lambda}{\lambda - t}$ ($t < \lambda$) |

### Key Properties & Relations Between Distributions
1. **Binomial $\to$ Poisson**: When $n$ is large ($n \to \infty$) and $p$ is very small ($p \to 0$) such that $\lambda = np$ is finite, Binomial approaches **Poisson($\lambda$)**.
2. **Binomial / Poisson $\to$ Normal**: When $n$ is large and neither $p$ nor $q$ is too small (or $\lambda \to \infty$ in Poisson), the distribution approaches **Normal($\mu = np, \sigma^2 = npq$)**.
3. **Standard Normal Variate**: $Z = \frac{X - \mu}{\sigma} \sim N(0, 1)$. Empirical Rule: $68.27\%$ within $\mu \pm \sigma$, $95.45\%$ within $\mu \pm 2\sigma$, $99.73\%$ within $\mu \pm 3\sigma$.
4. **Exponential Memoryless Property**: $P(X > s + t \mid X > s) = P(X > t)$.

---

## 2. Correlation: Karl Pearson & Rank Correlation

### A. Karl Pearson's Coefficient of Correlation ($r$)
Measures the strength and direction of **linear** relationship between $X$ and $Y$:
$$r = \frac{\text{Cov}(X, Y)}{\sigma_X \sigma_Y} = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum (x_i - \bar{x})^2 \sum (y_i - \bar{y})^2}} = \frac{n\sum xy - (\sum x)(\sum y)}{\sqrt{\left[n\sum x^2 - (\sum x)^2\right]\left[n\sum y^2 - (\sum y)^2\right]}}$$
- **Properties**: $-1 \le r \le 1$; symmetric ($r_{xy} = r_{yx}$); **independent of change of origin and scale**.

### B. Spearman's Rank Correlation Coefficient ($\rho$)
Used for ordinal/ranked data or non-linear monotonic relationships:
$$\rho = 1 - \frac{6\sum d_i^2}{n(n^2 - 1)}$$
where $d_i = R_x - R_y$ is the rank difference. *(If ranks are tied with multiplicity $m$, add $\frac{m(m^2 - 1)}{12}$ to $\sum d_i^2$ for each tie.)*

---

## 3. Curve Fitting (Method of Least Squares)

Minimizes the sum of squared vertical residuals $S = \sum (y_i - \hat{y}_i)^2$:

1. **Straight Line ($y = a + bx$)**: Solve the two Normal Equations:
   $$\sum y = na + b\sum x, \qquad \sum xy = a\sum x + b\sum x^2$$
2. **Second-Degree Parabola ($y = a + bx + cx^2$)**: Solve:
   $$\sum y = na + b\sum x + c\sum x^2$$
   $$\sum xy = a\sum x + b\sum x^2 + c\sum x^3$$
   $$\sum x^2 y = a\sum x^2 + b\sum x^3 + c\sum x^4$$
3. **Exponential / Power Curves**: Linearize via logarithms (e.g., $y = ae^{bx} \implies \ln y = \ln a + bx$).

---

## 4. Lines of Regression

Regression predicts the average value of one variable from the known value of another:

- **Regression Line of $Y$ on $X$** *(predicts $Y$ from $X$)*:
  $$y - \bar{y} = b_{yx}(x - \bar{x}), \qquad b_{yx} = r\frac{\sigma_y}{\sigma_x} = \frac{\text{Cov}(X, Y)}{\sigma_x^2}$$
- **Regression Line of $X$ on $Y$** *(predicts $X$ from $Y$)*:
  $$x - \bar{x} = b_{xy}(y - \bar{y}), \qquad b_{xy} = r\frac{\sigma_x}{\sigma_y} = \frac{\text{Cov}(X, Y)}{\sigma_y^2}$$

### Key Properties of Regression Coefficients
1. Both regression lines always **intersect at the mean point $(\bar{x}, \bar{y})$**.
2. $r^2 = b_{yx} \cdot b_{xy} \implies r = \pm\sqrt{b_{yx} \cdot b_{xy}}$ (sign of $r$ matches sign of $b_{yx}$ and $b_{xy}$).
3. If $|b_{yx}| > 1$, then $|b_{xy}| < 1$ (since $b_{yx} b_{xy} = r^2 \le 1$).
4. **Angle between the two lines**: $\tan\theta = \frac{1 - r^2}{|r|}\cdot \frac{\sigma_x \sigma_y}{\sigma_x^2 + \sigma_y^2}$ (when $r = \pm 1$, lines coincide; when $r = 0$, lines are perpendicular).

---

## Important RTU Exam Questions

1. Derive the **Mean and Variance of Binomial and Poisson distributions**, and show how Poisson arises as a limiting case of Binomial.
2. Solve Normal distribution probability problems using Standard Normal $Z$-tables.
3. Define **Uniform and Exponential distributions**; derive their mean, variance, and prove the **memoryless property** of the Exponential distribution.
4. Calculate **Karl Pearson's correlation coefficient ($r$)** and **Spearman's rank correlation ($\rho$)** for given bivariate data.
5. Fit a **straight line ($y = a + bx$)** or **parabola ($y = a + bx + cx^2$)** using the Method of Least Squares.
6. Given two regression equations (e.g., $8x - 10y + 66 = 0$ and $40x - 18y = 214$), find $\bar{x}, \bar{y}$, $b_{yx}, b_{xy}$, and $r$.
