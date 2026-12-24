---
title: "Unit 4: Partial Differential Equations - First Order"
subject: "EM2"
semester: 2
year: 1
unitNumber: 4
description: "Complete RTU 1st Year (2FY2-01) Engineering Mathematics-II Unit 4 notes: Order & Degree of PDEs, Formation by Eliminating Constants and Functions, Linear First-Order PDEs (Lagrange's Form & Multipliers), Non-Linear First-Order PDEs (Four Standard Forms), and Charpit's Method."
topics:
  - "Order, Degree & Formation of PDEs"
  - "Lagrange's Linear PDE (Grouping & Multipliers)"
  - "Non-Linear PDEs: Four Standard Forms"
  - "Charpit's Method"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Introduction: Notation, Order & Degree

For a dependent variable $z = z(x, y)$ with independent variables $x, y$:
$$p = \frac{\partial z}{\partial x}, \quad q = \frac{\partial z}{\partial y}, \quad r = \frac{\partial^2 z}{\partial x^2}, \quad s = \frac{\partial^2 z}{\partial x\,\partial y}, \quad t = \frac{\partial^2 z}{\partial y^2}$$
- **Order**: Order of the highest partial derivative appearing in the PDE.
- **Degree**: Highest power of the highest-order partial derivative after clearing radicals and fractions.

---

## 2. Formation of Partial Differential Equations

### Method 1: By Eliminating Arbitrary Constants
Differentiate the given relation partially w.r.t. $x$ and $y$, and eliminate the arbitrary constants. *(If number of constants = number of independent variables, a 1st-order PDE is obtained.)*

**Example**: *Form a PDE by eliminating $a, b$ from $z = (x - a)^2 + (y - b)^2$.*
- $p = 2(x - a) \implies (x - a) = \frac{p}{2}$; $q = 2(y - b) \implies (y - b) = \frac{q}{2}$.
- Substituting back: $z = \frac{p^2}{4} + \frac{q^2}{4} \implies \mathbf{p^2 + q^2 = 4z}$.

### Method 2: By Eliminating Arbitrary Functions
Differentiate partially w.r.t. $x$ and $y$ and eliminate the arbitrary function $f$ or $\phi$.

**Example**: *Eliminate $f$ from $z = f(x^2 - y^2)$.*
- $p = f'(x^2 - y^2)\cdot 2x$ and $q = f'(x^2 - y^2)\cdot (-2y)$.
- Dividing: $\frac{p}{q} = -\frac{x}{y} \implies \mathbf{yp + xq = 0}$.

---

## 3. Linear First-Order PDEs: Lagrange's Form

A quasi-linear first-order PDE has **Lagrange's Form**:
$$P(x, y, z)\,p + Q(x, y, z)\,q = R(x, y, z)$$

### Solution Method
1. Write **Lagrange's Auxiliary (Subsidiary) Equations**:
   $$\frac{dx}{P} = \frac{dy}{Q} = \frac{dz}{R}$$
2. Find **two independent solutions** $u(x, y, z) = c_1$ and $v(x, y, z) = c_2$ using:
   - **Method of Grouping**: Pair any two fractions (where the third variable cancels) and integrate directly.
   - **Method of Multipliers**: Choose multipliers $l, m, n$ (constants or functions) such that $lP + mQ + nR = 0$; then $l\,dx + m\,dy + n\,dz = 0 \implies$ integrate!
3. **General Solution**:
   $$\phi(u, v) = 0 \quad \text{or} \quad u = f(v)$$

### Solved Example (Lagrange's Multipliers)
*Solve $x(y^2 - z^2)p + y(z^2 - x^2)q = z(x^2 - y^2)$.*
- Auxiliary equations: $\frac{dx}{x(y^2 - z^2)} = \frac{dy}{y(z^2 - x^2)} = \frac{dz}{z(x^2 - y^2)}$.
- **Multipliers $x, y, z$**: $x^2(y^2-z^2) + y^2(z^2-x^2) + z^2(x^2-y^2) = 0$.
  $\implies x\,dx + y\,dy + z\,dz = 0 \implies \mathbf{x^2 + y^2 + z^2 = c_1}$.
- **Multipliers $\frac{1}{x}, \frac{1}{y}, \frac{1}{z}$**: $(y^2 - z^2) + (z^2 - x^2) + (x^2 - y^2) = 0$.
  $\implies \frac{dx}{x} + \frac{dy}{y} + \frac{dz}{z} = 0 \implies \mathbf{xyz = c_2}$.
- General Solution: $\mathbf{\phi(x^2 + y^2 + z^2,\ xyz) = 0}$.

---

## 4. Non-Linear PDEs of First Order: Four Standard Forms

| Standard Form | Equation Type | Substitution / Complete Integral |
| :--- | :--- | :--- |
| **Form I** | $f(p, q) = 0$ (only $p, q$) | $z = ax + by + c$, where **$f(a, b) = 0$** (so $b = g(a)$) |
| **Form II (Clairaut's PDE)** | $z = px + qy + f(p, q)$ | **$z = ax + by + f(a, b)$** |
| **Form III** | $f(z, p, q) = 0$ (no $x, y$) | Put $u = x + ay \implies p = \frac{dz}{du},\ q = a\frac{dz}{du}$; solve $f\left(z, \frac{dz}{du}, a\frac{dz}{du}\right) = 0$ |
| **Form IV (Separable)** | $f_1(x, p) = f_2(y, q)$ | Equate both sides to $a$: find $p = g_1(x, a),\ q = g_2(y, a)$, then integrate $dz = p\,dx + q\,dy$ |

### Solved Examples (Standard Forms)
- **Form I**: *Solve $p^2 + q^2 = 1$.*
  Put $p = a,\ q = b \implies a^2 + b^2 = 1 \implies b = \sqrt{1 - a^2}$.
  Complete integral: $\mathbf{z = ax + \sqrt{1 - a^2}\,y + c}$.
- **Form III**: *Solve $z = p^2 + q^2$.*
  Put $u = x + ay \implies p = \frac{dz}{du},\ q = a\frac{dz}{du}$:
  $$z = (1 + a^2)\left(\frac{dz}{du}\right)^2 \implies \frac{dz}{\sqrt{z}} = \frac{du}{\sqrt{1 + a^2}} \implies \mathbf{2\sqrt{z} = \frac{x + ay}{\sqrt{1 + a^2}} + c}$$
- **Form IV**: *Solve $p^2 + q^2 = x + y$.*
  Separate: $p^2 - x = y - q^2 = a \implies p = \sqrt{x + a},\ q = \sqrt{y - a}$.
  Integrate $dz = \sqrt{x + a}\,dx + \sqrt{y - a}\,dy \implies \mathbf{z = \frac{2}{3}(x + a)^{3/2} + \frac{2}{3}(y - a)^{3/2} + c}$.

---

## 5. Charpit's Method

Used to find the complete integral of a **general non-linear first-order PDE** $f(x, y, z, p, q) = 0$:

### Charpit's Auxiliary Equations
$$\frac{dp}{f_x + p f_z} = \frac{dq}{f_y + q f_z} = \frac{dz}{-p f_p - q f_q} = \frac{dx}{-f_p} = \frac{dy}{-f_q}$$

### Working Steps
1. Compute $f_x, f_y, f_z, f_p, f_q$ and substitute into Charpit's equations.
2. Solve any convenient ratio to obtain a second relation $g(x, y, z, p, q, a) = 0$ containing $p$ or $q$.
3. Solve $f = 0$ and $g = 0$ simultaneously to express **$p$ and $q$ in terms of $x, y, z, a$**.
4. Substitute $p, q$ into **$dz = p\,dx + q\,dy$** and integrate to get the complete integral.

### Solved Example (Charpit's Method)
*Solve $(p^2 + q^2)y = qz$.*
- $f(x, y, z, p, q) = (p^2 + q^2)y - qz = 0$.
- $f_x = 0,\ f_y = p^2 + q^2,\ f_z = -q,\ f_p = 2py,\ f_q = 2qy - z$.
- From the first two Charpit ratios:
  $$\frac{dp}{0 + p(-q)} = \frac{dq}{(p^2 + q^2) + q(-q)} \implies \frac{dp}{-pq} = \frac{dq}{p^2} \implies p\,dp + q\,dq = 0 \implies p^2 + q^2 = a^2$$
- Substitute $p^2 + q^2 = a^2$ into $f = 0$: $a^2 y = qz \implies q = \frac{a^2 y}{z}$, and $p = \sqrt{a^2 - q^2} = \frac{a\sqrt{z^2 - a^2 y^2}}{z}$.
- Substitute into $dz = p\,dx + q\,dy$:
  $$z\,dz - a^2 y\,dy = a\sqrt{z^2 - a^2 y^2}\,dx \implies \frac{d(z^2 - a^2 y^2)}{2\sqrt{z^2 - a^2 y^2}} = a\,dx$$
  Integrating: $\mathbf{\sqrt{z^2 - a^2 y^2} = ax + b}$ (or $z^2 = (ax + b)^2 + a^2 y^2$).

---

## Quick Exam Revision Checklist

- **Formation**: Eliminate $n$ constants (differentiate) or arbitrary functions ($p, q$).
- **Lagrange's Form**: $\frac{dx}{P} = \frac{dy}{Q} = \frac{dz}{R}$; use grouping or multipliers ($lP + mQ + nR = 0$).
- **Four Standard Forms**: $f(p,q)=0$, Clairaut $z = px + qy + f(p,q)$, $f(z,p,q)=0$ ($u=x+ay$), Separable $f_1(x,p)=f_2(y,q)=a$.
- **Charpit's Equations**: Memorize $\frac{dp}{f_x + p f_z} = \frac{dq}{f_y + q f_z} = \frac{dx}{-f_p} = \frac{dy}{-f_q} = \frac{dz}{-p f_p - q f_q}$.
