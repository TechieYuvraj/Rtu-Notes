---
title: "Unit 3: Fourier Series"
subject: "EM1"
semester: 1
year: 1
unitNumber: 3
description: "Complete RTU 1st Year (1FY2-01) Engineering Mathematics-I Unit 3 notes: Periodic Functions, Dirichlet's Conditions, Fourier Series & Euler's Formulas, Even & Odd Functions, Change of Intervals ([-L, L]), Half-Range Sine & Cosine Series, and Parseval's Theorem with Solved Examples."
topics:
  - "Periodic Functions & Dirichlet's Conditions"
  - "Fourier Series & Euler's Formulas"
  - "Even & Odd Functions"
  - "Change of Intervals"
  - "Half-Range Sine & Cosine Series"
  - "Parseval's Theorem"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Periodic Functions

A function $f(x)$ is **periodic** with period $T > 0$ if:
$$f(x + T) = f(x) \quad \forall x$$
The smallest such positive $T$ is the **fundamental period**.
- $\sin x, \cos x$ have period $2\pi$; $\sin(nx), \cos(nx)$ have period $\frac{2\pi}{n}$; $\tan x$ has period $\pi$.
- A constant function is periodic with any positive period (no fundamental period).

### Orthogonality of Trigonometric Functions
Over any interval $[c, c + 2\pi]$ (for integers $m, n \ge 1$):
$$\int_c^{c+2\pi} \sin(mx)\cos(nx)\,dx = 0$$
$$\int_c^{c+2\pi} \cos(mx)\cos(nx)\,dx = \begin{cases} 0, & m \neq n \\ \pi, & m = n \end{cases}, \qquad \int_c^{c+2\pi} \sin(mx)\sin(nx)\,dx = \begin{cases} 0, & m \neq n \\ \pi, & m = n \end{cases}$$

---

## 2. Fourier Series & Euler's Formulas

### Dirichlet's Conditions
A periodic function $f(x)$ on $[c, c+2\pi]$ can be expanded as a convergent Fourier series if:
1. $f(x)$ is single-valued and well-defined (except at finitely many points).
2. $f(x)$ has at most a **finite number of finite discontinuities** in one period.
3. $f(x)$ has at most a **finite number of maxima and minima** in one period.

*(At a point of jump discontinuity $x_0$, the Fourier series converges to the average $\frac{f(x_0^+) + f(x_0^-)}{2}$.)*

### Fourier Series on $[c, c + 2\pi]$ (e.g., $[-\pi, \pi]$ or $[0, 2\pi]$)
$$f(x) = \frac{a_0}{2} + \sum_{n=1}^\infty \left(a_n \cos nx + b_n \sin nx\right)$$

**Euler's Formulas**:
$$a_0 = \frac{1}{\pi}\int_c^{c+2\pi} f(x)\,dx, \qquad a_n = \frac{1}{\pi}\int_c^{c+2\pi} f(x)\cos nx\,dx, \qquad b_n = \frac{1}{\pi}\int_c^{c+2\pi} f(x)\sin nx\,dx$$

### Even and Odd Functions on $[-\pi, \pi]$

| Function Type | Condition | Coefficients | Fourier Series |
| :--- | :--- | :--- | :--- |
| **Even** | $f(-x) = f(x)$ | $a_0 = \frac{2}{\pi}\int_0^\pi f(x)\,dx$, $a_n = \frac{2}{\pi}\int_0^\pi f(x)\cos nx\,dx$, **$b_n = 0$** | Cosine terms only |
| **Odd** | $f(-x) = -f(x)$ | **$a_0 = 0,\ a_n = 0$**, $b_n = \frac{2}{\pi}\int_0^\pi f(x)\sin nx\,dx$ | Sine terms only |

### Solved Example (Even Function on $[-\pi, \pi]$)
*Find the Fourier series of $f(x) = x^2$ on $[-\pi, \pi]$ and deduce $\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$.*
- Since $f(-x) = (-x)^2 = x^2 = f(x)$, $f(x)$ is **even**, so **$b_n = 0$**.
- $a_0 = \frac{2}{\pi}\int_0^\pi x^2\,dx = \frac{2}{\pi}\left[\frac{x^3}{3}\right]_0^\pi = \frac{2\pi^2}{3}$.
- $a_n = \frac{2}{\pi}\int_0^\pi x^2 \cos nx\,dx = \frac{2}{\pi}\left[x^2\frac{\sin nx}{n} - 2x\left(-\frac{\cos nx}{n^2}\right) + 2\left(-\frac{\sin nx}{n^3}\right)\right]_0^\pi = \frac{4(-1)^n}{n^2}$.
- Thus:
  $$x^2 = \frac{\pi^2}{3} + 4\sum_{n=1}^\infty \frac{(-1)^n}{n^2}\cos nx$$
- Putting $x = \pi$ (continuous at $\pi$ since $f(-\pi) = f(\pi) = \pi^2$):
  $$\pi^2 = \frac{\pi^2}{3} + 4\sum_{n=1}^\infty \frac{(-1)^n(-1)^n}{n^2} \implies \sum_{n=1}^\infty \frac{1}{n^2} = \mathbf{\frac{\pi^2}{6}}$$

---

## 3. Change of Intervals ($[c, c + 2L]$ or $[-L, L]$)

For a periodic function $f(x)$ with arbitrary period $T = 2L$ on $[c, c + 2L]$:
$$f(x) = \frac{a_0}{2} + \sum_{n=1}^\infty \left(a_n \cos\frac{n\pi x}{L} + b_n \sin\frac{n\pi x}{L}\right)$$

**Euler's Formulas**:
$$a_0 = \frac{1}{L}\int_c^{c+2L} f(x)\,dx, \qquad a_n = \frac{1}{L}\int_c^{c+2L} f(x)\cos\frac{n\pi x}{L}\,dx, \qquad b_n = \frac{1}{L}\int_c^{c+2L} f(x)\sin\frac{n\pi x}{L}\,dx$$

- On $[-L, L]$: if $f(x)$ is **even**, $b_n = 0$; if $f(x)$ is **odd**, $a_0 = a_n = 0$.

### Solved Example (Change of Interval)
*Find the Fourier series of $f(x) = x$ on $(-2, 2)$.*
- Here $2L = 4 \implies L = 2$. Since $f(-x) = -x$, $f(x)$ is **odd**, so **$a_0 = a_n = 0$**.
- $b_n = \frac{2}{2}\int_0^2 x \sin\frac{n\pi x}{2}\,dx = \left[x\left(-\frac{2}{n\pi}\cos\frac{n\pi x}{2}\right) - 1\left(-\frac{4}{n^2\pi^2}\sin\frac{n\pi x}{2}\right)\right]_0^2 = -\frac{4}{n\pi}\cos(n\pi) = \frac{4(-1)^{n+1}}{n\pi}$.
- Thus:
  $$f(x) = \frac{4}{\pi}\sum_{n=1}^\infty \frac{(-1)^{n+1}}{n}\sin\frac{n\pi x}{2}$$

---

## 4. Half-Range Sine and Cosine Series

When $f(x)$ is defined only on the half-interval **$(0, L)$**, we can extend it to $(-L, L)$ as either an even or odd function:

### 1. Half-Range Cosine Series (Even Extension)
$$f(x) = \frac{a_0}{2} + \sum_{n=1}^\infty a_n \cos\frac{n\pi x}{L}$$
$$a_0 = \frac{2}{L}\int_0^L f(x)\,dx, \qquad a_n = \frac{2}{L}\int_0^L f(x)\cos\frac{n\pi x}{L}\,dx$$

### 2. Half-Range Sine Series (Odd Extension)
$$f(x) = \sum_{n=1}^\infty b_n \sin\frac{n\pi x}{L}$$
$$b_n = \frac{2}{L}\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx$$

### Solved Example (Half-Range Sine Series)
*Find the half-range sine series for $f(x) = x(\pi - x)$ on $(0, \pi)$.*
- Here $L = \pi$:
  $$b_n = \frac{2}{\pi}\int_0^\pi (\pi x - x^2)\sin nx\,dx$$
  Integrating by parts (Bernoulli's rule):
  $$b_n = \frac{2}{\pi}\left[(\pi x - x^2)\left(-\frac{\cos nx}{n}\right) - (\pi - 2x)\left(-\frac{\sin nx}{n^2}\right) + (-2)\left(\frac{\cos nx}{n^3}\right)\right]_0^\pi$$
  $$b_n = \frac{2}{\pi}\cdot\frac{-2\cos(n\pi) + 2}{n^3} = \frac{4[1 - (-1)^n]}{\pi n^3} = \begin{cases} \frac{8}{\pi n^3}, & n \text{ odd} \\ 0, & n \text{ even} \end{cases}$$
- Thus:
  $$x(\pi - x) = \frac{8}{\pi}\left(\sin x + \frac{\sin 3x}{3^3} + \frac{\sin 5x}{5^3} + \cdots\right)$$

---

## 5. Parseval's Theorem

**Parseval's Identity** relates the average of $[f(x)]^2$ over one period to the sum of squares of its Fourier coefficients:

- **On $[c, c + 2L]$**:
  $$\frac{1}{L}\int_c^{c+2L} [f(x)]^2\,dx = \frac{a_0^2}{2} + \sum_{n=1}^\infty (a_n^2 + b_n^2)$$
- **On $[-\pi, \pi]$ or $[0, 2\pi]$** ($L = \pi$):
  $$\frac{1}{\pi}\int_c^{c+2\pi} [f(x)]^2\,dx = \frac{a_0^2}{2} + \sum_{n=1}^\infty (a_n^2 + b_n^2)$$
- **Half-Range Forms on $(0, L)$**:
  - Cosine series: $\frac{2}{L}\int_0^L [f(x)]^2\,dx = \frac{a_0^2}{2} + \sum_{n=1}^\infty a_n^2$
  - Sine series: $\frac{2}{L}\int_0^L [f(x)]^2\,dx = \sum_{n=1}^\infty b_n^2$

### Solved Example (Parseval's Theorem)
*Using the Fourier series of $f(x) = x^2$ on $[-\pi, \pi]$ ($a_0 = \frac{2\pi^2}{3},\ a_n = \frac{4(-1)^n}{n^2},\ b_n = 0$), show that $\sum_{n=1}^\infty \frac{1}{n^4} = \frac{\pi^4}{90}$.*
- Applying Parseval's theorem on $[-\pi, \pi]$:
  $$\frac{1}{\pi}\int_{-\pi}^\pi (x^2)^2\,dx = \frac{1}{2}\left(\frac{2\pi^2}{3}\right)^2 + \sum_{n=1}^\infty \left(\frac{4(-1)^n}{n^2}\right)^2$$
  $$\frac{2\pi^4}{5} = \frac{2\pi^4}{9} + 16\sum_{n=1}^\infty \frac{1}{n^4} \implies 16\sum_{n=1}^\infty \frac{1}{n^4} = \pi^4\left(\frac{2}{5} - \frac{2}{9}\right) = \frac{8\pi^4}{45}$$
  $$\implies \sum_{n=1}^\infty \frac{1}{n^4} = \mathbf{\frac{\pi^4}{90}}$$

---

## Quick Exam Revision Checklist

- **Euler's Formulas**: Remember the $\frac{a_0}{2}$ convention in $f(x) = \frac{a_0}{2} + \sum (a_n\cos + b_n\sin)$.
- **Symmetry on $[-L, L]$**: Even $\implies b_n = 0$; Odd $\implies a_0 = a_n = 0$.
- **Half-Range $(0, L)$**: Cosine = even extension ($a_0, a_n$ with $\frac{2}{L}$); Sine = odd extension ($b_n$ with $\frac{2}{L}$).
- **Parseval's Identity**: $\frac{1}{L}\int_c^{c+2L} [f(x)]^2\,dx = \frac{a_0^2}{2} + \sum_{n=1}^\infty (a_n^2 + b_n^2)$ — used to evaluate $\sum \frac{1}{n^4}, \sum \frac{1}{n^6}$, etc.
