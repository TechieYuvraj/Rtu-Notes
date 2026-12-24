---
title: "Unit 2: Sequences and Series"
subject: "EM1"
semester: 1
year: 1
unitNumber: 2
description: "Complete RTU 1st Year (1FY2-01) Engineering Mathematics-I Unit 2 notes: Convergence of Sequences and Series, Tests for Convergence (Comparison, p-Series, Ratio, Root, Raabe's, Integral, Leibnitz), Power Series (Radius & Interval of Convergence), Taylor's & Maclaurin's Series, and Standard Exponential, Trigonometric & Logarithmic Expansions."
topics:
  - "Convergence of Sequences & Series"
  - "Tests for Convergence (Comparison, Ratio, Root, Raabe's, Leibnitz)"
  - "Power Series & Radius of Convergence"
  - "Taylor's & Maclaurin's Series"
  - "Exponential, Trigonometric & Logarithmic Series"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Sequences and Infinite Series

### Sequences
A **Sequence** $\{a_n\}$ is a function $f: \mathbb{N} \to \mathbb{R}$ written as $a_1, a_2, a_3, \dots, a_n, \dots$
- **Convergent**: $\lim_{n \to \infty} a_n = L$ (finite and unique).
- **Divergent**: $\lim_{n \to \infty} a_n = +\infty$ or $-\infty$.
- **Oscillatory**: Does not approach a unique limit (e.g., $\{(-1)^n\}$ oscillates finitely; $\{(-1)^n n\}$ oscillates infinitely).
- **Monotone Convergence Theorem**: Every bounded, monotonic (non-decreasing or non-increasing) sequence converges.

### Infinite Series
Given a sequence $\{u_n\}$, the sum $\sum_{n=1}^{\infty} u_n = u_1 + u_2 + u_3 + \cdots$ is an **Infinite Series** with $n$-th partial sum $S_n = \sum_{k=1}^n u_k$.
- The series converges if $\lim_{n \to \infty} S_n = S$ (finite).
- **Necessary Condition ($n$-th Term Test)**: If $\sum u_n$ converges, then $\lim_{n \to \infty} u_n = 0$.
  *(Note: If $\lim_{n \to \infty} u_n \neq 0$, the series **definitely diverges**. However, $\lim_{n \to \infty} u_n = 0$ alone does **not** guarantee convergence, e.g., the Harmonic Series $\sum \frac{1}{n}$ diverges.)*

### Two Fundamental Benchmark Series
1. **Geometric Series** $\sum_{n=0}^\infty a r^n$ ($a \neq 0$):
   - **Converges** to $\frac{a}{1-r}$ if $|r| < 1$.
   - **Diverges** if $|r| \ge 1$.
2. **$p$-Series** $\sum_{n=1}^\infty \frac{1}{n^p}$:
   - **Converges** if **$p > 1$**.
   - **Diverges** if **$p \le 1$**.

---

## 2. Tests for Convergence of Series

### Summary of Positive-Term Series Tests ($\sum u_n,\ u_n > 0$)

| Test | Condition / Limit Computed | Converges if | Diverges if | Inconclusive |
| :--- | :--- | :---: | :---: | :---: |
| **Limit Comparison** | Choose auxiliary $\sum v_n$ (usually $p$-series); find $L = \lim_{n\to\infty} \frac{u_n}{v_n}$ ($0 < L < \infty$) | $\sum v_n$ converges | $\sum v_n$ diverges | $L = 0$ or $\infty$ |
| **D'Alembert's Ratio** | $L = \lim_{n \to \infty} \frac{u_n}{u_{n+1}}$ | **$L > 1$** | **$L < 1$** | $L = 1$ |
| **Raabe's Test** | Used when Ratio Test gives $L = 1$: $L = \lim_{n \to \infty} n\left(\frac{u_n}{u_{n+1}} - 1\right)$ | **$L > 1$** | **$L < 1$** | $L = 1$ |
| **Cauchy's Root** | $L = \lim_{n \to \infty} (u_n)^{1/n}$ | **$L < 1$** | **$L > 1$** | $L = 1$ |
| **Cauchy's Integral** | $f(n) = u_n$ positive, continuous, decreasing for $x \ge 1$ | $\int_1^\infty f(x)\,dx$ finite | $\int_1^\infty f(x)\,dx = \infty$ | — |

### Alternating Series — Leibnitz's Test
For an alternating series $\sum_{n=1}^\infty (-1)^{n-1} u_n$ ($u_n > 0$), it **converges** if both conditions hold:
1. $u_{n+1} \le u_n$ for all $n$ (monotonically decreasing), and
2. $\lim_{n \to \infty} u_n = 0$.

- **Absolute Convergence**: $\sum u_n$ is *absolutely convergent* if $\sum |u_n|$ converges (every absolutely convergent series is convergent).
- **Conditional Convergence**: $\sum u_n$ converges, but $\sum |u_n|$ diverges (e.g., $\sum \frac{(-1)^{n-1}}{n}$).

### Solved Examples (Convergence Tests)
- **Example 1 (Comparison Test)**: Test $\sum_{n=1}^\infty \frac{1}{\sqrt{n^3 + 1}}$.
  Take $v_n = \frac{1}{n^{3/2}}$. Then $\lim_{n\to\infty} \frac{u_n}{v_n} = \lim_{n\to\infty} \frac{1}{\sqrt{1 + 1/n^3}} = 1 \neq 0, \infty$.
  Since $\sum v_n$ is a $p$-series with $p = \frac{3}{2} > 1$, $\sum u_n$ **converges**.
- **Example 2 (D'Alembert's Ratio Test)**: Test $\sum_{n=1}^\infty \frac{n!}{n^n}$.
  $$\frac{u_n}{u_{n+1}} = \frac{n!}{n^n} \cdot \frac{(n+1)^{n+1}}{(n+1)!} = \left(1 + \frac{1}{n}\right)^n \xrightarrow{n\to\infty} e \approx 2.718 > 1$$
  Hence, the series **converges**.
- **Example 3 (Cauchy's Root Test)**: Test $\sum_{n=1}^\infty \left(\frac{n}{2n+1}\right)^n$.
  $$\lim_{n\to\infty} (u_n)^{1/n} = \lim_{n\to\infty} \frac{n}{2n+1} = \frac{1}{2} < 1$$
  Hence, the series **converges**.

---

## 3. Power Series

A **Power Series** centered at $x = x_0$ has the form:
$$\sum_{n=0}^\infty a_n (x - x_0)^n = a_0 + a_1(x - x_0) + a_2(x - x_0)^2 + \cdots$$

- **Radius of Convergence ($R$)**:
  $$R = \lim_{n \to \infty} \left|\frac{a_n}{a_{n+1}}\right| \quad \text{or} \quad \frac{1}{R} = \lim_{n \to \infty} |a_n|^{1/n}$$
- **Interval of Convergence**: The series converges absolutely for $|x - x_0| < R$, diverges for $|x - x_0| > R$, and the endpoints $x = x_0 \pm R$ must be tested separately.
- *Example*: For $\sum_{n=1}^\infty \frac{x^n}{n}$, $R = \lim_{n\to\infty} \frac{n+1}{n} = 1$. At $x = 1$, $\sum \frac{1}{n}$ diverges; at $x = -1$, $\sum \frac{(-1)^n}{n}$ converges (Leibnitz). Thus, the interval of convergence is **$[-1, 1)$**.

---

## 4. Taylor's and Maclaurin's Series

### Taylor's Series (Expansion about $x = a$)
If $f(x)$ is infinitely differentiable in a neighborhood of $x = a$:
$$f(x) = f(a) + (x-a)f'(a) + \frac{(x-a)^2}{2!}f''(a) + \frac{(x-a)^3}{3!}f'''(a) + \cdots + \frac{(x-a)^n}{n!}f^{(n)}(a) + \cdots$$
*(In shift form: $f(a+h) = f(a) + h f'(a) + \frac{h^2}{2!}f''(a) + \cdots$)*

### Maclaurin's Series (Expansion about $x = 0$)
Setting $a = 0$ in Taylor's series gives:
$$f(x) = f(0) + x f'(0) + \frac{x^2}{2!}f''(0) + \frac{x^3}{3!}f'''(0) + \cdots$$

---

## 5. Standard Series Expansions

| Function | Maclaurin Series Expansion | Validity |
| :--- | :--- | :--- |
| **$e^x$** | $1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} + \cdots$ | All $x \in \mathbb{R}$ |
| **$a^x$** | $1 + x\ln a + \frac{(x\ln a)^2}{2!} + \frac{(x\ln a)^3}{3!} + \cdots$ | All $x \in \mathbb{R}$ |
| **$\sin x$** | $x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots$ | All $x \in \mathbb{R}$ |
| **$\cos x$** | $1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \cdots$ | All $x \in \mathbb{R}$ |
| **$\tan x$** | $x + \frac{x^3}{3} + \frac{2x^5}{15} + \frac{17x^7}{315} + \cdots$ | $|x| < \frac{\pi}{2}$ |
| **$\sinh x$** | $x + \frac{x^3}{3!} + \frac{x^5}{5!} + \cdots$ | All $x \in \mathbb{R}$ |
| **$\cosh x$** | $1 + \frac{x^2}{2!} + \frac{x^4}{4!} + \cdots$ | All $x \in \mathbb{R}$ |
| **$\ln(1+x)$** | $x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \cdots$ | $-1 < x \le 1$ |
| **$\ln(1-x)$** | $-\left(x + \frac{x^2}{2} + \frac{x^3}{3} + \frac{x^4}{4} + \cdots\right)$ | $-1 \le x < 1$ |
| **$(1+x)^n$** | $1 + nx + \frac{n(n-1)}{2!}x^2 + \frac{n(n-1)(n-2)}{3!}x^3 + \cdots$ | $|x| < 1$ (if $n \notin \mathbb{Z}_{\ge 0}$) |

### Solved Example (Taylor's Series)
*Expand $\sin x$ in powers of $\left(x - \frac{\pi}{2}\right)$.*
- Let $a = \frac{\pi}{2}$, $h = x - \frac{\pi}{2}$:
  $f(a) = \sin(\pi/2) = 1$, $f'(a) = \cos(\pi/2) = 0$, $f''(a) = -\sin(\pi/2) = -1$, $f'''(a) = 0$, $f^{(4)}(a) = 1$.
- Substituting into Taylor's series:
  $$\sin x = 1 - \frac{(x - \pi/2)^2}{2!} + \frac{(x - \pi/2)^4}{4!} - \cdots$$

---

## Quick Exam Revision Checklist

- **$p$-Series**: $\sum \frac{1}{n^p}$ converges for $p > 1$, diverges for $p \le 1$.
- **Ratio vs Root**: Ratio uses $\lim \frac{u_n}{u_{n+1}}$ ($>1$ conv); Root uses $\lim (u_n)^{1/n}$ ($<1$ conv). If Ratio fails at $1$, use **Raabe's Test**.
- **Leibnitz's Test**: Alternating series converges if $u_{n+1} \le u_n$ and $\lim u_n = 0$.
- **Power Series**: $R = \lim \left|\frac{a_n}{a_{n+1}}\right|$; always check both endpoints!
- **Maclaurin Expansions**: Know $e^x$, $\sin x$, $\cos x$, $\tan x$, $\ln(1+x)$, and $(1+x)^n$.
