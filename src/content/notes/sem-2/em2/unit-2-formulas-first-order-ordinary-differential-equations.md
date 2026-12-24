---
title: "Unit 2: First Order Ordinary Differential Equations"
subject: "EM2"
semester: 2
year: 1
unitNumber: 2
description: "Complete RTU 1st Year (2FY2-01) Engineering Mathematics-II Unit 2 notes: Linear and Bernoulli's Equations, Exact Equations & Integrating Factors, Equations Not of First Degree (Solvable for p, Solvable for y, Solvable for x), and Clairaut's Equation with Solved Examples."
topics:
  - "Linear Differential Equations"
  - "Bernoulli's Differential Equation"
  - "Exact Equations & Integrating Factors"
  - "Equations Solvable for p, y, and x"
  - "Clairaut's Equation & Singular Solutions"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Linear Differential Equations

A first-order ODE is **linear** if the dependent variable and its derivative appear only in the first degree and are not multiplied together.

### Form 1 (Linear in $y$)
$$\frac{dy}{dx} + P(x)\,y = Q(x)$$
- **Integrating Factor ($\text{I.F.}$)**: $\text{I.F.} = e^{\int P(x)\,dx}$
- **General Solution**:
  $$y \cdot (\text{I.F.}) = \int Q(x) \cdot (\text{I.F.})\,dx + C$$

### Form 2 (Linear in $x$)
$$\frac{dx}{dy} + P(y)\,x = Q(y)$$
- **Integrating Factor ($\text{I.F.}$)**: $\text{I.F.} = e^{\int P(y)\,dy}$
- **General Solution**:
  $$x \cdot (\text{I.F.}) = \int Q(y) \cdot (\text{I.F.})\,dy + C$$

**Solved Example**: *Solve $(1 + x^2)\frac{dy}{dx} + 2xy = \cos x$.*
- Divide by $(1 + x^2)$: $\frac{dy}{dx} + \frac{2x}{1+x^2}y = \frac{\cos x}{1+x^2}$.
- $\text{I.F.} = e^{\int \frac{2x}{1+x^2}\,dx} = e^{\ln(1+x^2)} = 1 + x^2$.
- Solution: $y(1 + x^2) = \int \frac{\cos x}{1+x^2}(1+x^2)\,dx + C \implies \mathbf{y(1 + x^2) = \sin x + C}$.

---

## 2. Bernoulli's Differential Equation

An equation reducible to linear form:
$$\frac{dy}{dx} + P(x)\,y = Q(x)\,y^n \quad (n \neq 0, 1)$$

### Solution Method
1. Divide throughout by $y^n$: $y^{-n}\frac{dy}{dx} + P(x)y^{1-n} = Q(x)$.
2. Substitute **$v = y^{1-n}$**, so $\frac{dv}{dx} = (1 - n)y^{-n}\frac{dy}{dx}$.
3. The equation becomes linear in $v$:
   $$\frac{dv}{dx} + (1 - n)P(x)\,v = (1 - n)Q(x)$$

**Solved Example**: *Solve $\frac{dy}{dx} + \frac{y}{x} = y^2$.*
- Divide by $y^2$: $y^{-2}\frac{dy}{dx} + \frac{1}{x}y^{-1} = 1$.
- Put $v = y^{-1} \implies \frac{dv}{dx} = -y^{-2}\frac{dy}{dx} \implies \frac{dv}{dx} - \frac{1}{x}v = -1$.
- $\text{I.F.} = e^{-\int \frac{1}{x}\,dx} = \frac{1}{x}$.
- Solution: $v\cdot\frac{1}{x} = \int -\frac{1}{x}\,dx + C = -\ln x + C \implies \mathbf{\frac{1}{xy} = C - \ln x}$.

---

## 3. Exact Differential Equations & Integrating Factors

An equation $M(x, y)\,dx + N(x, y)\,dy = 0$ is **Exact** if and only if:
$$\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$$

**General Solution** (when exact):
$$\int_{y\text{ constant}} M\,dx + \int (\text{terms in } N \text{ not containing } x)\,dy = C$$

### Rules for Finding Integrating Factors (when $\frac{\partial M}{\partial y} \neq \frac{\partial N}{\partial x}$)

| Rule | Condition on $M\,dx + N\,dy = 0$ | Integrating Factor ($\text{I.F.}$) |
| :--- | :--- | :---: |
| **1. Homogeneous** | $M, N$ are homogeneous of same degree & $Mx + Ny \neq 0$ | $\frac{1}{Mx + Ny}$ |
| **2. $y f_1(xy), x f_2(xy)$** | $M = y f_1(xy),\ N = x f_2(xy)$ & $Mx - Ny \neq 0$ | $\frac{1}{Mx - Ny}$ |
| **3. Function of $x$ alone** | $\frac{1}{N}\left(\frac{\partial M}{\partial y} - \frac{\partial N}{\partial x}\right) = f(x)$ | $e^{\int f(x)\,dx}$ |
| **4. Function of $y$ alone** | $\frac{1}{M}\left(\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y}\right) = g(y)$ | $e^{\int g(y)\,dy}$ |

**Solved Example**: *Solve $(x^2 - 4xy - 2y^2)\,dx + (y^2 - 4xy - 2x^2)\,dy = 0$.*
- $\frac{\partial M}{\partial y} = -4x - 4y$ and $\frac{\partial N}{\partial x} = -4y - 4x$. Since $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$, it is **exact**.
- Solution: $\int (x^2 - 4xy - 2y^2)\,dx + \int y^2\,dy = C \implies \mathbf{\frac{x^3}{3} - 2x^2 y - 2xy^2 + \frac{y^3}{3} = C}$.

---

## 4. Equations Not of First Degree ($p = \frac{dy}{dx}$)

General form: $p^n + P_1(x, y)p^{n-1} + \cdots + P_n(x, y) = 0$.

### A. Equations Solvable for $p$
Factorize the equation into $n$ linear factors in $p$:
$$(p - f_1(x, y))(p - f_2(x, y))\cdots(p - f_n(x, y)) = 0$$
Solve each $p = f_i(x, y)$ to get $F_i(x, y, c) = 0$; the combined general solution is:
$$F_1(x, y, c)\,F_2(x, y, c)\cdots F_n(x, y, c) = 0$$

**Example**: *Solve $p^2 - 5p + 6 = 0$.*
- $(p - 2)(p - 3) = 0 \implies \frac{dy}{dx} = 2$ or $\frac{dy}{dx} = 3 \implies y = 2x + c$ or $y = 3x + c$.
- Combined solution: **$(y - 2x - c)(y - 3x - c) = 0$**.

### B. Equations Solvable for $y$
Form: **$y = f(x, p)$**.
1. Differentiate w.r.t. $x$ (replacing $\frac{dy}{dx}$ with $p$): $p = \phi\left(x, p, \frac{dp}{dx}\right)$.
2. Solve this first-order ODE in $x$ and $p$ to obtain $x = g(p, c)$.
3. Eliminate $p$ (or express parametrically as $x = g(p, c),\ y = f(g(p, c), p)$).

**Example**: *Solve $y = 2px + p^2 y$ (or $y = px + p^2$).*
For $y = px + p^2$: differentiating w.r.t. $x$ gives $p = p + (x + 2p)\frac{dp}{dx} \implies (x + 2p)\frac{dp}{dx} = 0$.
$\frac{dp}{dx} = 0 \implies p = c \implies y = cx + c^2$ (general); $x = -2p \implies y = -2p^2 + p^2 = -p^2 \implies x^2 = -4y$ (singular).

### C. Equations Solvable for $x$
Form: **$x = f(y, p)$**.
1. Differentiate w.r.t. $y$ (replacing $\frac{dx}{dy}$ with $\frac{1}{p}$): $\frac{1}{p} = \phi\left(y, p, \frac{dp}{dy}\right)$.
2. Solve to get $y = g(p, c)$, and combine with $x = f(y, p)$ as a parametric or eliminated solution.

**Example**: *Solve $x = y + p^2$.*
- Differentiate w.r.t. $y$: $\frac{1}{p} = 1 + 2p\frac{dp}{dy} \implies \frac{dy}{dp} = \frac{2p^2}{1 - p} = -2p - 2 + \frac{2}{1 - p}$.
- Integrating: $y = -p^2 - 2p - 2\ln|1 - p| + c$, and $x = -2p - 2\ln|1 - p| + c$.

---

## 5. Clairaut's Equation

An equation of the form:
$$y = p x + f(p) \qquad \left(p = \frac{dy}{dx}\right)$$
is called **Clairaut's Equation**.

1. **General Solution**: Simply replace $p$ with an arbitrary constant $c$:
   $$y = c x + f(c)$$
2. **Singular Solution** (envelope of the family of lines, contains no arbitrary constant):
   Differentiate $y = px + f(p)$ partially w.r.t. $p$ to get $x + f'(p) = 0$, and **eliminate $p$** between:
   $$y = p x + f(p) \quad \text{and} \quad x + f'(p) = 0$$

**Solved Example**: *Find the general and singular solutions of $y = px + \frac{a}{p}$.*
- **General Solution**: $\mathbf{y = cx + \frac{a}{c}}$.
- **Singular Solution**: Differentiating w.r.t. $p$: $x - \frac{a}{p^2} = 0 \implies p = \sqrt{\frac{a}{x}}$.
  Substituting into the equation: $y = x\sqrt{\frac{a}{x}} + a\sqrt{\frac{x}{a}} = 2\sqrt{ax} \implies \mathbf{y^2 = 4ax}$.

---

## Quick Exam Revision Checklist

- **Linear**: $\frac{dy}{dx} + Py = Q \implies \text{I.F.} = e^{\int P\,dx}$, $y(\text{I.F.}) = \int Q(\text{I.F.})\,dx + C$.
- **Bernoulli**: $\frac{dy}{dx} + Py = Qy^n \implies$ divide by $y^n$ and put $v = y^{1-n}$.
- **Exact**: $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$; check the 4 standard I.F. rules when not exact.
- **Solvable for $p, y, x$**: Factorize for $p$; differentiate $y = f(x, p)$ w.r.t. $x$; differentiate $x = f(y, p)$ w.r.t. $y$.
- **Clairaut**: $y = px + f(p) \implies y = cx + f(c)$ (general) and eliminate $p$ with $x + f'(p) = 0$ (singular).
