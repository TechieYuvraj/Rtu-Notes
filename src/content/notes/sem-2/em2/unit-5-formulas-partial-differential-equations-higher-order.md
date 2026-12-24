---
title: "Unit 5: Partial Differential Equations - Higher Order"
subject: "EM2"
semester: 2
year: 1
unitNumber: 5
description: "Complete RTU 1st Year (2FY2-01) Engineering Mathematics-II Unit 5 notes: Classification of Second-Order PDEs (Elliptic, Parabolic, Hyperbolic), Method of Separation of Variables, 1D Wave Equation, 1D Heat Equation, and 2D Laplace Equation in Cartesian Coordinates with Solved Examples."
topics:
  - "Classification of Second-Order PDEs"
  - "Method of Separation of Variables"
  - "1D Wave Equation"
  - "1D Heat Equation"
  - "2D Laplace Equation (Steady-State Heat)"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Classification of Second-Order Linear PDEs

A general second-order linear PDE in two independent variables $(x, y)$ has the form:
$$A\frac{\partial^2 u}{\partial x^2} + B\frac{\partial^2 u}{\partial x\,\partial y} + C\frac{\partial^2 u}{\partial y^2} + D\frac{\partial u}{\partial x} + E\frac{\partial u}{\partial y} + F u = G$$
(or in $r, s, t$ notation: $R r + S s + T t + f(x, y, u, p, q) = 0$).

It is classified at a point $(x, y)$ using the **Discriminant $\Delta = B^2 - 4AC$** (or $S^2 - 4RT$):

| Discriminant | Classification | Canonical Physical Example |
| :---: | :--- | :--- |
| **$B^2 - 4AC < 0$** | **Elliptic** | **2D Laplace Equation**: $u_{xx} + u_{yy} = 0$ ($A=1, B=0, C=1 \implies \Delta = -4 < 0$) |
| **$B^2 - 4AC = 0$** | **Parabolic** | **1D Heat Equation**: $u_t = c^2 u_{xx}$ ($A=c^2, B=0, C=0 \implies \Delta = 0$) |
| **$B^2 - 4AC > 0$** | **Hyperbolic** | **1D Wave Equation**: $u_{tt} = c^2 u_{xx}$ ($A=c^2, B=0, C=-1 \implies \Delta = 4c^2 > 0$) |

**Example**: *Classify $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = 0$.*
- $\Delta = B^2 - 4AC = (2xy)^2 - 4(x^2)(y^2) = 0 \implies$ **Parabolic** everywhere.

---

## 2. Method of Separation of Variables

Used to solve homogeneous linear PDEs with homogeneous boundary conditions:
1. Assume a product solution **$u(x, t) = X(x)\,T(t)$** (or $u(x, y) = X(x)\,Y(y)$).
2. Substitute into the PDE and separate variables so one side depends only on $x$ and the other only on $t$ (or $y$).
3. Equate both sides to a **separation constant $k$** (testing $k = -\lambda^2,\ 0,\ +\lambda^2$).
4. Apply **Boundary Conditions (BCs)** to discard trivial/unphysical cases and find eigenvalues $\lambda_n$ and eigenfunctions.
5. Superpose all solutions ($\sum_{n=1}^\infty$) and use **Fourier Half-Range Series** to satisfy **Initial Conditions (ICs)**.

---

## 3. One-Dimensional Wave Equation

Models transverse vibrations $u(x, t)$ of a taut string of length $L$ ($c^2 = \frac{T}{\rho}$):
$$\frac{\partial^2 u}{\partial t^2} = c^2 \frac{\partial^2 u}{\partial x^2}$$

### Standard Fixed-Ends Problem
- **BCs**: $u(0, t) = 0$ and $u(L, t) = 0$ for all $t \ge 0$.
- **ICs**: $u(x, 0) = f(x)$ (initial shape) and $\frac{\partial u}{\partial t}(x, 0) = g(x)$ (initial velocity).

Setting $u(x, t) = X(x)T(t)$ gives $\frac{X''}{X} = \frac{T''}{c^2 T} = -\lambda^2$:
$$X(x) = c_1 \cos\lambda x + c_2 \sin\lambda x, \qquad T(t) = c_3 \cos(c\lambda t) + c_4 \sin(c\lambda t)$$
Applying $u(0, t) = 0 \implies c_1 = 0$, and $u(L, t) = 0 \implies \sin(\lambda L) = 0 \implies \lambda = \frac{n\pi}{L}$ ($n = 1, 2, 3, \dots$).

**General Solution**:
$$u(x, t) = \sum_{n=1}^\infty \left(A_n \cos\frac{n\pi c t}{L} + B_n \sin\frac{n\pi c t}{L}\right)\sin\frac{n\pi x}{L}$$
where:
$$A_n = \frac{2}{L}\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx, \qquad B_n = \frac{2}{n\pi c}\int_0^L g(x)\sin\frac{n\pi x}{L}\,dx$$

**Solved Example**: *A string of length $L$ is fixed at both ends and released from rest ($g(x) = 0$) with initial displacement $u(x, 0) = k\sin\left(\frac{3\pi x}{L}\right)$.*
- Since $g(x) = 0 \implies B_n = 0$.
- Comparing $u(x, 0) = \sum A_n \sin\frac{n\pi x}{L} = k\sin\frac{3\pi x}{L} \implies A_3 = k$ and all other $A_n = 0$.
- Thus, $\mathbf{u(x, t) = k \cos\left(\frac{3\pi c t}{L}\right)\sin\left(\frac{3\pi x}{L}\right)}$.

---

## 4. One-Dimensional Heat Equation

Models unsteady temperature $u(x, t)$ in a laterally insulated rod of length $L$ ($c^2 = \frac{k}{\rho s}$ = thermal diffusivity):
$$\frac{\partial u}{\partial t} = c^2 \frac{\partial^2 u}{\partial x^2}$$

### Standard Zero-Temperature Ends Problem
- **BCs**: $u(0, t) = 0$ and $u(L, t) = 0$ for all $t \ge 0$.
- **IC**: $u(x, 0) = f(x)$.

Setting $u(x, t) = X(x)T(t)$ gives $\frac{X''}{X} = \frac{T'}{c^2 T} = -\lambda^2$ (must be negative so temperature decays as $t \to \infty$):
$$X(x) = c_1 \cos\lambda x + c_2 \sin\lambda x, \qquad T(t) = c_3 e^{-c^2 \lambda^2 t}$$
Applying BCs gives $c_1 = 0$ and $\lambda = \frac{n\pi}{L}$:

**General Solution**:
$$u(x, t) = \sum_{n=1}^\infty B_n \sin\left(\frac{n\pi x}{L}\right) e^{-\left(\frac{n\pi c}{L}\right)^2 t}, \qquad B_n = \frac{2}{L}\int_0^L f(x)\sin\frac{n\pi x}{L}\,dx$$

> **Non-Zero End Temperatures** ($u(0, t) = T_1,\ u(L, t) = T_2$): Split $u(x, t) = u_s(x) + u_t(x, t)$, where the steady-state part $u_s(x) = T_1 + \frac{T_2 - T_1}{L}x$ satisfies $u_s'' = 0$, and the transient part $u_t(x, t)$ satisfies zero-end BCs with initial condition $f(x) - u_s(x)$.

---

## 5. Two-Dimensional Laplace Equation

Models steady-state temperature $u(x, y)$ in a thin rectangular plate ($0 \le x \le a,\ 0 \le y \le b$):
$$\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0$$

### Standard Rectangular Plate Problem
Suppose three edges are at $0^\circ\text{C}$ and one edge has a prescribed temperature:
- **BCs**: $u(0, y) = 0$, $u(a, y) = 0$, $u(x, b) = 0$ (or $u(x, \infty) = 0$ for semi-infinite plate), and $u(x, 0) = f(x)$.

Separating $u(x, y) = X(x)Y(y)$ gives $\frac{X''}{X} = -\frac{Y''}{Y} = -\lambda^2$:
$$X(x) = c_1 \cos\lambda x + c_2 \sin\lambda x, \qquad Y(y) = c_3 e^{\lambda y} + c_4 e^{-\lambda y} \quad (\text{or } c_3\cosh\lambda y + c_4\sinh\lambda y)$$
1. $u(0, y) = 0$ and $u(a, y) = 0 \implies c_1 = 0$ and $\lambda = \frac{n\pi}{a}$.
2. **For Semi-Infinite Plate** ($b \to \infty$, $u \to 0$ as $y \to \infty$): $c_3 = 0 \implies$
   $$u(x, y) = \sum_{n=1}^\infty B_n \sin\left(\frac{n\pi x}{a}\right) e^{-\frac{n\pi y}{a}}, \qquad B_n = \frac{2}{a}\int_0^a f(x)\sin\frac{n\pi x}{a}\,dx$$
3. **For Finite Plate** ($u(x, b) = 0$ and $u(x, 0) = f(x)$): write $Y(y) = C_n \sinh\frac{n\pi(b - y)}{a}$ so $Y(b) = 0$:
   $$u(x, y) = \sum_{n=1}^\infty B_n \sin\left(\frac{n\pi x}{a}\right) \frac{\sinh\left(\frac{n\pi(b-y)}{a}\right)}{\sinh\left(\frac{n\pi b}{a}\right)}, \qquad B_n = \frac{2}{a}\int_0^a f(x)\sin\frac{n\pi x}{a}\,dx$$

---

## Quick Exam Revision Checklist

- **Classification** ($\Delta = B^2 - 4AC$): $< 0$ Elliptic (Laplace), $= 0$ Parabolic (Heat), $> 0$ Hyperbolic (Wave).
- **1D Wave ($u_{tt} = c^2 u_{xx}$)**: Product of $\sin\frac{n\pi x}{L}$ and $(A_n\cos\frac{n\pi ct}{L} + B_n\sin\frac{n\pi ct}{L})$.
- **1D Heat ($u_t = c^2 u_{xx}$)**: Product of $\sin\frac{n\pi x}{L}$ and $e^{-(n\pi c / L)^2 t}$; split steady-state + transient if ends are non-zero.
- **2D Laplace ($u_{xx} + u_{yy} = 0$)**: Trigonometric in the bounded zero-end direction ($x$), exponential/hyperbolic in the other direction ($y$).
