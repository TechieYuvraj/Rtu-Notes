---
title: "Unit 1: Calculus"
subject: "EM1"
semester: 1
year: 1
unitNumber: 1
description: "Complete RTU 1st Year (1FY2-01) Engineering Mathematics-I Unit 1 notes: Improper Integrals, Gamma and Beta Functions & Their Properties, Relation Between Beta & Gamma Functions, and Applications of Definite Integrals to Volumes and Surface Areas of Solids of Revolution."
topics:
  - "Improper Integrals"
  - "Gamma Function & Properties"
  - "Beta Function & Relation with Gamma"
  - "Volumes of Solids of Revolution"
  - "Surface Areas of Solids of Revolution"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Improper Integrals

A definite integral $\int_a^b f(x)\,dx$ is called an **Improper Integral** if either:
1. **Type I (Infinite Limits)**: $a = -\infty$, $b = \infty$, or both (e.g., $\int_0^\infty e^{-x}\,dx$).
   $$\int_a^\infty f(x)\,dx = \lim_{t \to \infty} \int_a^t f(x)\,dx$$
2. **Type II (Unbounded Integrand)**: $f(x)$ has an infinite discontinuity at $a$, $b$, or an interior point $c \in (a, b)$ (e.g., $\int_0^1 \frac{dx}{\sqrt{x}}$).

If the limit exists and is finite, the integral **converges**; otherwise, it **diverges**.

---

## 2. Gamma Function ($\Gamma(n)$)

The **Gamma Function** (Euler's integral of the second kind) is defined for $n > 0$ as:
$$\Gamma(n) = \int_0^\infty e^{-x} x^{n-1}\,dx$$

### Fundamental Properties of Gamma Function
1. **Base Value**: $\Gamma(1) = \int_0^\infty e^{-x}\,dx = 1$.
2. **Reduction Formula**:
   $$\Gamma(n+1) = n\,\Gamma(n) \quad (n > 0)$$
   For any non-negative integer $n$:
   $$\Gamma(n+1) = n!$$
3. **Half-Integer Value**:
   $$\Gamma\left(\frac{1}{2}\right) = \sqrt{\pi}$$
4. **Euler's Reflection Formula**:
   $$\Gamma(n)\,\Gamma(1-n) = \frac{\pi}{\sin(n\pi)} \quad (0 < n < 1)$$
5. **Legendre's Duplication Formula**:
   $$\Gamma(n)\,\Gamma\left(n + \frac{1}{2}\right) = \frac{\sqrt{\pi}}{2^{2n-1}}\,\Gamma(2n)$$
6. **Useful Transformation**: Putting $x = a t$ in the definition gives:
   $$\int_0^\infty e^{-at} t^{n-1}\,dt = \frac{\Gamma(n)}{a^n} \quad (a > 0, n > 0)$$

### Solved Examples (Gamma Function)
- **Example 1**: Evaluate $\int_0^\infty e^{-x^2}\,dx$.
  Put $x^2 = t \implies x = t^{1/2},\ dx = \frac{1}{2} t^{-1/2}\,dt$:
  $$I = \frac{1}{2} \int_0^\infty e^{-t} t^{\frac{1}{2}-1}\,dt = \frac{1}{2}\Gamma\left(\frac{1}{2}\right) = \mathbf{\frac{\sqrt{\pi}}{2}}$$
- **Example 2**: Evaluate $\int_0^\infty x^4 e^{-2x}\,dx$.
  Using $\int_0^\infty e^{-ax} x^{n-1}\,dx = \frac{\Gamma(n)}{a^n}$ with $n=5,\ a=2$:
  $$I = \frac{\Gamma(5)}{2^5} = \frac{4!}{32} = \frac{24}{32} = \mathbf{\frac{3}{4}}$$

---

## 3. Beta Function ($B(m, n)$)

The **Beta Function** (Euler's integral of the first kind) is defined for $m > 0, n > 0$ as:
$$B(m, n) = \int_0^1 x^{m-1} (1-x)^{n-1}\,dx$$

### Properties & Alternate Forms
1. **Symmetry**: $B(m, n) = B(n, m)$.
2. **Trigonometric Form** (put $x = \sin^2\theta \implies dx = 2\sin\theta\cos\theta\,d\theta$):
   $$B(m, n) = 2\int_0^{\pi/2} \sin^{2m-1}\theta \cos^{2n-1}\theta\,d\theta$$
3. **Infinite-Limit Form** (put $x = \frac{t}{1+t}$):
   $$B(m, n) = \int_0^\infty \frac{t^{m-1}}{(1+t)^{m+n}}\,dt = \int_0^\infty \frac{t^{n-1}}{(1+t)^{m+n}}\,dt$$
4. **Relation Between Beta and Gamma Functions**:
   $$B(m, n) = \frac{\Gamma(m)\,\Gamma(n)}{\Gamma(m+n)}$$
5. **Wallis-Type Trigonometric Integral** (putting $2m-1 = p,\ 2n-1 = q$):
   $$\int_0^{\pi/2} \sin^p\theta \cos^q\theta\,d\theta = \frac{\Gamma\left(\frac{p+1}{2}\right)\,\Gamma\left(\frac{q+1}{2}\right)}{2\,\Gamma\left(\frac{p+q+2}{2}\right)} \quad (p > -1, q > -1)$$

### Solved Examples (Beta & Gamma)
- **Example 1**: Evaluate $\int_0^{\pi/2} \sin^4\theta \cos^6\theta\,d\theta$.
  Using $p = 4,\ q = 6$:
  $$I = \frac{\Gamma(5/2)\,\Gamma(7/2)}{2\,\Gamma(6)} = \frac{\left(\frac{3}{2}\cdot\frac{1}{2}\sqrt{\pi}\right)\left(\frac{5}{2}\cdot\frac{3}{2}\cdot\frac{1}{2}\sqrt{\pi}\right)}{2 \times 5!} = \frac{\frac{45\pi}{32}}{240} = \mathbf{\frac{3\pi}{512}}$$
- **Example 2**: Evaluate $\int_0^1 \frac{dx}{\sqrt{1 - x^4}}$.
  Put $x^4 = t \implies x = t^{1/4},\ dx = \frac{1}{4} t^{-3/4}\,dt$:
  $$I = \frac{1}{4}\int_0^1 t^{\frac{1}{4}-1}(1-t)^{\frac{1}{2}-1}\,dt = \frac{1}{4} B\left(\frac{1}{4}, \frac{1}{2}\right) = \mathbf{\frac{\Gamma(1/4)\sqrt{\pi}}{4\,\Gamma(3/4)}}$$

---

## 4. Volumes of Solids of Revolution

When a plane area bounded by a curve is revolved completely ($2\pi$ radians) about a fixed axis in its plane, it generates a **solid of revolution**.

### Standard Formulas

| Curve Form | Axis of Revolution | Volume Formula |
| :--- | :--- | :--- |
| **Cartesian** $y = f(x)$ | $x$-axis ($x = a$ to $x = b$) | $V = \pi \int_a^b y^2\,dx$ |
| **Cartesian** $x = g(y)$ | $y$-axis ($y = c$ to $y = d$) | $V = \pi \int_c^d x^2\,dy$ |
| **Washer (Two Curves)** | $x$-axis ($y_{\text{outer}} \ge y_{\text{inner}}$) | $V = \pi \int_a^b \left(y_{\text{outer}}^2 - y_{\text{inner}}^2\right)\,dx$ |
| **Parametric** $x(t), y(t)$ | $x$-axis ($t = t_1$ to $t_2$) | $V = \pi \int_{t_1}^{t_2} y^2 \frac{dx}{dt}\,dt$ |
| **Polar** $r = f(\theta)$ | Initial line ($\theta = 0$) | $V = \frac{2}{3}\pi \int_{\theta_1}^{\theta_2} r^3 \sin\theta\,d\theta$ |

### Solved Examples (Volume)
- **Example 1 (Ellipsoid)**: Find the volume formed by revolving the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ about the $x$-axis.
  Since $y^2 = \frac{b^2}{a^2}(a^2 - x^2)$ and by symmetry ($x = -a$ to $a$):
  $$V = 2\pi \int_0^a \frac{b^2}{a^2}(a^2 - x^2)\,dx = \frac{2\pi b^2}{a^2}\left[a^2 x - \frac{x^3}{3}\right]_0^a = \mathbf{\frac{4}{3}\pi a b^2}$$
  *(Setting $a = b = r$ gives the sphere volume $\frac{4}{3}\pi r^3$.)*
- **Example 2 (Cardioid)**: Find the volume generated by revolving the cardioid $r = a(1 + \cos\theta)$ about the initial line ($\theta = 0$ to $\pi$).
  $$V = \frac{2}{3}\pi \int_0^\pi a^3 (1 + \cos\theta)^3 \sin\theta\,d\theta = \frac{2}{3}\pi a^3 \left[-\frac{(1+\cos\theta)^4}{4}\right]_0^\pi = \frac{2}{3}\pi a^3 \left(0 + \frac{16}{4}\right) = \mathbf{\frac{8}{3}\pi a^3}$$

---

## 5. Surface Areas of Solids of Revolution

The curved **Surface Area ($S$)** generated by revolving an arc of length $s$ about an axis is given by $S = 2\pi \int (\text{radius})\,ds$.

### Standard Formulas

| Curve Form | Arc Element $ds$ | Axis | Surface Area Formula |
| :--- | :--- | :--- | :--- |
| **Cartesian** $y = f(x)$ | $\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$ | $x$-axis | $S = 2\pi \int_a^b y\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$ |
| **Cartesian** $x = g(y)$ | $\sqrt{1 + \left(\frac{dx}{dy}\right)^2}\,dy$ | $y$-axis | $S = 2\pi \int_c^d x\sqrt{1 + \left(\frac{dx}{dy}\right)^2}\,dy$ |
| **Parametric** $x(t), y(t)$ | $\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$ | $x$-axis | $S = 2\pi \int_{t_1}^{t_2} y\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$ |
| **Polar** $r = f(\theta)$ | $\sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta$ | Initial line | $S = 2\pi \int_{\theta_1}^{\theta_2} (r\sin\theta)\sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta$ |

### Solved Examples (Surface Area)
- **Example 1 (Sphere)**: Find the surface area of a sphere of radius $a$ generated by revolving the upper semicircle $x^2 + y^2 = a^2$ ($x = -a$ to $a$) about the $x$-axis.
  Here $y = \sqrt{a^2 - x^2}$ and $\frac{dy}{dx} = -\frac{x}{\sqrt{a^2 - x^2}} \implies \sqrt{1 + (dy/dx)^2} = \frac{a}{\sqrt{a^2 - x^2}} = \frac{a}{y}$.
  $$S = 2\pi \int_{-a}^a y \cdot \frac{a}{y}\,dx = 2\pi a \int_{-a}^a dx = 2\pi a (2a) = \mathbf{4\pi a^2}$$
- **Example 2 (Astroid)**: Find the surface area generated by revolving the astroid $x = a\cos^3 t,\ y = a\sin^3 t$ about the $x$-axis.
  Here $\frac{dx}{dt} = -3a\cos^2 t \sin t,\ \frac{dy}{dt} = 3a\sin^2 t \cos t \implies ds = 3a\sin t \cos t\,dt$.
  By symmetry ($t = 0$ to $\pi/2$, doubled):
  $$S = 2 \cdot 2\pi \int_0^{\pi/2} (a\sin^3 t)(3a\sin t \cos t)\,dt = 12\pi a^2 \int_0^{\pi/2} \sin^4 t \cos t\,dt = 12\pi a^2 \left[\frac{\sin^5 t}{5}\right]_0^{\pi/2} = \mathbf{\frac{12\pi a^2}{5}}$$

---

## Quick Exam Revision Checklist

- **Gamma**: $\Gamma(n+1) = n\Gamma(n) = n!$, $\Gamma(1/2) = \sqrt{\pi}$, $\Gamma(n)\Gamma(1-n) = \frac{\pi}{\sin(n\pi)}$.
- **Beta–Gamma**: $B(m, n) = \frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}$; memorize $\int_0^{\pi/2} \sin^p\theta\cos^q\theta\,d\theta$.
- **Volume**: $\pi \int y^2\,dx$ (Cartesian), $\frac{2}{3}\pi \int r^3 \sin\theta\,d\theta$ (Polar).
- **Surface Area**: $2\pi \int y\,ds$ where $ds = \sqrt{1 + (y')^2}\,dx$ or $\sqrt{(x')^2 + (y')^2}\,dt$ or $\sqrt{r^2 + (r')^2}\,d\theta$.
