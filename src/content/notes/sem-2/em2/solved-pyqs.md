---
title: "Solved PYQs"
subject: "EM2"
semester: 2
year: 1
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Engineering Mathematics-II (2FY2-01 / 2FY1-01) — 2026, May/June 2025, 2023-24, and 2023."
topics: ["Solved PYQs", "RTU Exam Papers", "Matrices", "Differential Equations", "Partial Differential Equations", "Vector Calculus"]
status: "published"
updatedAt: "2026-12-26"
---

## Overview

Complete, step-by-step solutions to **RTU B.Tech II Semester** Previous Year Question Papers for **Engineering Mathematics-II (2FY2-01 / 2FY1-01)**, arranged in **descending order of exam date**:

1. **2026** (`2E3201` — II Sem Main/Back)
2. **May/June 2025** (`2E3201` — II Sem Main/Back)
3. **2023–24** (`21N501` — II Sem Main/Back, Vector Calculus & 3D Geometry Syllabus)
4. **2023** (`2E3201` — II Sem Main/Back)

---

## 2026 — II Sem (Main / Back) (`2E3201`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 What is an orthogonal matrix? Give one property.**
- A square matrix $A$ is **orthogonal** if $A^T A = A A^T = I$, i.e., $A^{-1} = A^T$.
- **Property:** $\det(A) = \pm 1$ (and its rows/columns form an orthonormal set of vectors).

**Q.2 Define the Rank-Nullity Theorem.**
- For an $m \times n$ matrix $A$, the sum of its rank and nullity equals the number of columns $n$:
  $$\text{rank}(A) + \text{nullity}(A) = n$$

**Q.3 Find the general solution of $y = xp - p^2$.**
- This is **Clairaut's equation** ($y = xp + f(p)$). Replacing $p$ by an arbitrary constant $c$:
  $$y = cx - c^2$$

**Q.4 Define an exact differential equation.**
- A first-order ODE $M(x,y)\,dx + N(x,y)\,dy = 0$ is **exact** if $M\,dx + N\,dy$ is the exact differential $du$ of some function $u(x,y)$, which holds iff $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$.

**Q.5 What is the Cauchy-Euler theorem (equation)?**
- A linear ODE with variable coefficients of the form $x^n \frac{d^n y}{dx^n} + a_1 x^{n-1} \frac{d^{n-1} y}{dx^{n-1}} + \dots + a_n y = f(x)$, which reduces to a constant-coefficient ODE via the substitution $x = e^t$ ($t = \ln x$).

**Q.6 Solve: $y''' - y = 0$.**
- Auxiliary equation: $m^3 - 1 = 0 \Rightarrow (m - 1)(m^2 + m + 1) = 0 \Rightarrow m = 1, -\frac{1}{2} \pm i\frac{\sqrt{3}}{2}$.
  $$y = c_1 e^x + e^{-x/2}\left(c_2 \cos\frac{\sqrt{3}}{2}x + c_3 \sin\frac{\sqrt{3}}{2}x\right)$$

**Q.7 Find the order and degree of $p^2 z - q^2 p y = 0$.**
- **Order = 1** (highest partial derivatives are $p = \partial z/\partial x$ and $q = \partial z/\partial y$).
- **Degree = 3** (the term $q^2 p$ has total power $2 + 1 = 3$ in first-order derivatives).

**Q.8 Give examples of linear and non-linear PDE.**
- **Linear PDE:** $\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0$ (or $p + q = z$).
- **Non-linear PDE:** $p^2 + q^2 = 1$ (or $pq = z$).

**Q.9 Classify the PDE: $y u_{xx} + 2x u_{xy} + y u_{yy} = 0$.**
- Here $A = y$, $B = 2x$, $C = y$. Discriminant $\Delta = B^2 - 4AC = 4x^2 - 4y^2 = 4(x^2 - y^2)$.
  - **Hyperbolic** if $x^2 > y^2$
  - **Parabolic** if $x^2 = y^2$
  - **Elliptic** if $x^2 < y^2$

**Q.10 Define the wave equation.**
- The 1D **wave equation** is $\frac{\partial^2 u}{\partial t^2} = c^2 \frac{\partial^2 u}{\partial x^2}$, a hyperbolic PDE modeling transverse vibrations of a stretched string (where $c^2 = T/\rho$).

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Verify the Cayley-Hamilton theorem for the matrix $A = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}$.**
- Characteristic equation: $|A - \lambda I| = (1-\lambda)(4-\lambda) - 6 = \lambda^2 - 5\lambda - 2 = 0$.
- Compute $A^2$:
  $$A^2 = \begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 2 & 4 \end{bmatrix} = \begin{bmatrix} 7 & 15 \\ 10 & 22 \end{bmatrix}$$
- Substitute into $A^2 - 5A - 2I$:
  $$A^2 - 5A - 2I = \begin{bmatrix} 7 & 15 \\ 10 & 22 \end{bmatrix} - \begin{bmatrix} 5 & 15 \\ 10 & 20 \end{bmatrix} - \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$$
  Hence, Cayley-Hamilton theorem is verified.

**Q.2 Find the eigenvalues and the eigenvectors of the matrix $A = \begin{bmatrix} 2 & 4 \\ 3 & 1 \end{bmatrix}$.**
- Characteristic equation: $(2-\lambda)(1-\lambda) - 12 = \lambda^2 - 3\lambda - 10 = (\lambda - 5)(\lambda + 2) = 0$.
  - **Eigenvalues:** $\lambda_1 = 5$, $\lambda_2 = -2$.
- **For $\lambda_1 = 5$:**
  $$\begin{bmatrix} -3 & 4 \\ 3 & -4 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \Rightarrow 3x = 4y \Rightarrow v_1 = \begin{bmatrix} 4 \\ 3 \end{bmatrix}$$
- **For $\lambda_2 = -2$:**
  $$\begin{bmatrix} 4 & 4 \\ 3 & 3 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \Rightarrow x + y = 0 \Rightarrow v_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$$

**Q.3 Solve: $\frac{dy}{dx} = \frac{x + y\cos x}{\sin x}$.**
- Rewrite in linear form: $\frac{dy}{dx} - (\cot x)y = x\csc x$.
- $\text{IF} = e^{-\int \cot x\,dx} = e^{-\ln|\sin x|} = \csc x$.
- Solution:
  $$y\csc x = \int x\csc^2 x\,dx = -x\cot x + \int \cot x\,dx = -x\cot x + \ln|\sin x| + C$$
  $$y = -x\cos x + \sin x \ln|\sin x| + C\sin x$$

**Q.4 Solve: $y'' + y = \sin x$.**
- **CF:** $m^2 + 1 = 0 \Rightarrow m = \pm i \Rightarrow y_c = c_1\cos x + c_2\sin x$.
- **PI:** $\frac{1}{D^2+1}\sin x$ (case of failure since $-1^2 + 1 = 0$). Differentiate denominator wrt $D$:
  $$y_p = \frac{x}{2D}\sin x = -\frac{x}{2}\cos x$$
- **General Solution:** $y = c_1\cos x + c_2\sin x - \frac{x}{2}\cos x$.

**Q.5 Solve the Lagrange equation: $x(y - z)p + y(z - x)q = z(x - y)$.**
- Auxiliary equations: $\frac{dx}{x(y-z)} = \frac{dy}{y(z-x)} = \frac{dz}{z(x-y)}$.
- Using multipliers $(1, 1, 1)$: $dx + dy + dz = 0 \Rightarrow x + y + z = c_1$.
- Using multipliers $(1/x, 1/y, 1/z)$: $\frac{dx}{x} + \frac{dy}{y} + \frac{dz}{z} = 0 \Rightarrow xyz = c_2$.
- **General Solution:** $\phi(x + y + z, xyz) = 0$.

**Q.6 Formulate the PDE by eliminating arbitrary functions: $z = f(x + ct) + g(x - ct)$.**
- Differentiating twice wrt $x$ and $t$:
  $$\frac{\partial^2 z}{\partial x^2} = f''(x+ct) + g''(x-ct), \quad \frac{\partial^2 z}{\partial t^2} = c^2 f''(x+ct) + c^2 g''(x-ct)$$
- Eliminating $f'' + g''$:
  $$\frac{\partial^2 z}{\partial t^2} = c^2 \frac{\partial^2 z}{\partial x^2}$$

**Q.7 Solve the PDE using separation of variables: $u_x + u_y = 0$ with $u(0, y) = 5e^{2y}$.**
- Let $u(x,y) = X(x)Y(y)$:
  $$X'Y + XY' = 0 \Rightarrow \frac{X'}{X} = -\frac{Y'}{Y} = k$$
  $$X = c_1 e^{kx}, \quad Y = c_2 e^{-ky} \Rightarrow u(x,y) = A e^{k(x-y)}$$
- Apply $u(0, y) = A e^{-ky} = 5e^{2y} \Rightarrow A = 5, k = -2$.
- **Solution:** $u(x, y) = 5e^{2y - 2x}$.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 For what values of $\lambda$ and $\mu$ do the system of equations $x + y + z = 6$, $x + 2y + 3z = 10$, $x + 2y + \lambda z = \mu$ have (i) no solution, (ii) unique solution, (iii) infinite solutions.**
- Augmented matrix:
  $$[A|B] = \begin{bmatrix} 1 & 1 & 1 & 6 \\ 1 & 2 & 3 & 10 \\ 1 & 2 & \lambda & \mu \end{bmatrix} \xrightarrow{R_2 - R_1,\ R_3 - R_2} \begin{bmatrix} 1 & 1 & 1 & 6 \\ 0 & 1 & 2 & 4 \\ 0 & 0 & \lambda - 3 & \mu - 10 \end{bmatrix}$$
- **(i) No solution:** $\text{rank}(A) < \text{rank}([A|B]) \Rightarrow \lambda = 3$ and $\mu \ne 10$.
- **(ii) Unique solution:** $\text{rank}(A) = \text{rank}([A|B]) = 3 \Rightarrow \lambda \ne 3$ (for any $\mu$).
- **(iii) Infinite solutions:** $\text{rank}(A) = \text{rank}([A|B]) = 2 < 3 \Rightarrow \lambda = 3$ and $\mu = 10$.

**Q.2 Solve the Bernoulli differential equation $y^2 + x^2\frac{dy}{dx} = xy\frac{dy}{dx}$.**
- Rearrange for $\frac{dx}{dy}$:
  $$(x^2 - xy)\frac{dy}{dx} = -y^2 \Rightarrow \frac{dx}{dy} = \frac{xy - x^2}{y^2} \Rightarrow \frac{dx}{dy} - \frac{1}{y}x = -\frac{1}{y^2}x^2$$
- Divide by $x^2$ and set $v = x^{-1}$ ($\frac{dv}{dy} = -x^{-2}\frac{dx}{dy}$):
  $$\frac{dv}{dy} + \frac{1}{y}v = \frac{1}{y^2}$$
- $\text{IF} = e^{\int \frac{1}{y}dy} = y$. Solution:
  $$v \cdot y = \int y \cdot \frac{1}{y^2}\,dy = \ln|y| + C \Rightarrow \frac{y}{x} = \ln|y| + C$$

**Q.3 Solve using variation of parameters: $y'' + y = \tan x$.**
- **CF:** $y_c = c_1\cos x + c_2\sin x$, so $y_1 = \cos x, y_2 = \sin x$.
- **Wronskian:** $W = y_1 y_2' - y_2 y_1' = \cos^2 x + \sin^2 x = 1$.
- **Parameters:** $y_p = u_1 y_1 + u_2 y_2$:
  $$u_1 = -\int \frac{\sin x \tan x}{1}\,dx = -\int (\sec x - \cos x)\,dx = -\ln|\sec x + \tan x| + \sin x$$
  $$u_2 = \int \frac{\cos x \tan x}{1}\,dx = \int \sin x\,dx = -\cos x$$
- **PI:** $y_p = (-\ln|\sec x + \tan x| + \sin x)\cos x - \cos x\sin x = -\cos x \ln|\sec x + \tan x|$.
- **General Solution:** $y = c_1\cos x + c_2\sin x - \cos x \ln|\sec x + \tan x|$.

**Q.4 Solve the PDE $(p + q)(px + qy) = 1$.**
- Let $f(x,y,z,p,q) = (p+q)(px+qy) - 1 = 0$.
- By Charpit's equations: $f_x = p(p+q)$, $f_y = q(p+q)$, $f_z = 0$:
  $$\frac{dp}{p(p+q)} = \frac{dq}{q(p+q)} \Rightarrow \frac{dp}{p} = \frac{dq}{q} \Rightarrow q = ap$$
- Substitute $q = ap$ into the PDE:
  $$p(1+a) \cdot p(x+ay) = 1 \Rightarrow p = \frac{1}{\sqrt{(1+a)(x+ay)}}, \quad q = \frac{a}{\sqrt{(1+a)(x+ay)}}$$
- Integrate $dz = p\,dx + q\,dy = \frac{dx + a\,dy}{\sqrt{(1+a)(x+ay)}}$:
  $$z = 2\sqrt{\frac{x + ay}{1 + a}} + b$$

**Q.5 A rod of length $l$ with insulated sides is initially at uniform temperature $K^\circ\text{C}$. Its ends are kept at $0^\circ\text{C}$. Find the temperature distribution.**
- Heat equation: $\frac{\partial u}{\partial t} = c^2 \frac{\partial^2 u}{\partial x^2}$, with $u(0,t)=0$, $u(l,t)=0$, and $u(x,0)=K$.
- Separated solution satisfying boundary conditions:
  $$u(x,t) = \sum_{n=1}^{\infty} b_n \sin\left(\frac{n\pi x}{l}\right) e^{-c^2 n^2 \pi^2 t / l^2}$$
- Fourier half-range sine coefficient:
  $$b_n = \frac{2}{l}\int_0^l K \sin\left(\frac{n\pi x}{l}\right) dx = \frac{2K}{n\pi}\left[1 - (-1)^n\right] = \begin{cases} \frac{4K}{n\pi}, & n \text{ odd} \\ 0, & n \text{ even} \end{cases}$$
- **Temperature distribution:**
  $$u(x,t) = \frac{4K}{\pi}\sum_{m=0}^{\infty} \frac{1}{2m+1}\sin\left(\frac{(2m+1)\pi x}{l}\right) e^{-c^2 (2m+1)^2 \pi^2 t / l^2}$$

---

## May/June 2025 — II Sem (Main / Back) (`2E3201`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Find the solution of $(D - 3)^3 y = 0$, where $D = \frac{d}{dx}$.**
- Auxiliary equation $(m - 3)^3 = 0 \Rightarrow m = 3, 3, 3$.
  $$y = (c_1 + c_2 x + c_3 x^2)e^{3x}$$

**Q.2 The nullity of matrix $A = \begin{bmatrix} 1 & 2 & 4 \\ 2 & 4 & 8 \\ 4 & 8 & 16 \end{bmatrix}$ is?**
- $R_2 = 2R_1$ and $R_3 = 4R_1 \Rightarrow \text{rank}(A) = 1$. Since $n = 3$, $\text{nullity}(A) = 3 - 1 = \mathbf{2}$.

**Q.3 Write an example of Bernoulli's differential equation.**
- $\frac{dy}{dx} + P(x)y = Q(x)y^n$ ($n \ne 0, 1$), for example: $\frac{dy}{dx} + \frac{y}{x} = x^2 y^2$.

**Q.4 Write the degree of $\left(\frac{d^2 y}{dx^2}\right)^2 - \left[4x + \left(\frac{dy}{dx}\right)^2\right]^4 = 0$.**
- Highest-order derivative is $\frac{d^2 y}{dx^2}$ with power **2**, so **Degree = 2**.

**Q.5 Check whether $(x^2 - 2y)\,dx - (2x - y^2)\,dy = 0$ is exact or not.**
- $M = x^2 - 2y$, $N = -2x + y^2$.
- $\frac{\partial M}{\partial y} = -2$ and $\frac{\partial N}{\partial x} = -2$. Since $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$, it is **exact**.

**Q.6 Classify the PDE: $x\frac{\partial^2 z}{\partial x^2} + 5\frac{\partial^2 z}{\partial x \partial y} + y\frac{\partial^2 z}{\partial y^2} + 5\frac{\partial z}{\partial y} = 0$.**
- $A = x, B = 5, C = y \Rightarrow B^2 - 4AC = 25 - 4xy$.
- **Hyperbolic** if $xy < \frac{25}{4}$; **Parabolic** if $xy = \frac{25}{4}$; **Elliptic** if $xy > \frac{25}{4}$.

**Q.7 Find the solution of DE $y = px + \csc(1 + 2p)$.**
- Clairaut's equation $\Rightarrow y = cx + \csc(1 + 2c)$.

**Q.8 Find the solution of $\frac{dx}{y} = \frac{dy}{x} = \frac{dz}{z}$.**
- From first two: $x\,dx - y\,dy = 0 \Rightarrow x^2 - y^2 = c_1$.
- From $\frac{dx + dy}{x + y} = \frac{dz}{z} \Rightarrow \frac{x + y}{z} = c_2$.

**Q.9 State Cayley-Hamilton Theorem.**
- Every square matrix satisfies its own characteristic equation $|A - \lambda I| = 0$.

**Q.10 Write Charpit's Auxiliary equation for first-order PDE $f(x,y,z,p,q) = 0$.**
$$\frac{dp}{f_x + p f_z} = \frac{dq}{f_y + q f_z} = \frac{dz}{-p f_p - q f_q} = \frac{dx}{-f_p} = \frac{dy}{-f_q}$$

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Demonstrate the rank of matrix $A = \begin{bmatrix} 1 & 2 & 8 & 5 \\ 0 & 4 & 6 & 3 \\ 0 & 0 & -1 & 0 \\ 1 & 2 & 2 & 2 \end{bmatrix}$.**
- $R_4 \leftarrow R_4 - R_1$: $\begin{bmatrix} 1 & 2 & 8 & 5 \\ 0 & 4 & 6 & 3 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & -6 & -3 \end{bmatrix} \xrightarrow{R_4 - 6R_3} \begin{bmatrix} 1 & 2 & 8 & 5 \\ 0 & 4 & 6 & 3 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -3 \end{bmatrix}$.
- Four non-zero rows in echelon form $\Rightarrow \text{rank}(A) = \mathbf{4}$.

**Q.2 Identify the consistency of $x + y + z = 0$, $2x + y + z = 0$, $3x + 2y = 4$.**
- $\det(A) = \begin{vmatrix} 1 & 1 & 1 \\ 2 & 1 & 1 \\ 3 & 2 & 0 \end{vmatrix} = 1(-2) - 1(-3) + 1(1) = 2 \ne 0$.
- Since $\text{rank}(A) = \text{rank}([A|B]) = 3$, the system is **consistent with a unique solution**: $x = 0, y = 2, z = -2$.

**Q.3 Find the solution of $(x^2 D^2 - xD - 2)y = 0$.**
- Cauchy-Euler equation: put $x = e^t$, $\theta = d/dt$:
  $$[\theta(\theta - 1) - \theta - 2]y = (\theta^2 - 2\theta - 2)y = 0 \Rightarrow \theta = 1 \pm \sqrt{3}$$
  $$y = c_1 x^{1 + \sqrt{3}} + c_2 x^{1 - \sqrt{3}}$$

**Q.4 Solve $(x^2 y^2 + xy + 1)y\,dx + (x^2 y^2 - xy + 1)x\,dy = 0$.**
- Here $Mx - Ny = 2x^2 y^2 \ne 0$, so $\text{IF} = \frac{1}{x^2 y^2}$.
- Multiplying through gives the exact equation:
  $$\left(y + \frac{1}{x} + \frac{1}{x^2 y}\right)dx + \left(x - \frac{1}{y} + \frac{1}{x y^2}\right)dy = 0$$
- Integrating: $xy + \ln\left|\frac{x}{y}\right| - \frac{1}{xy} = C$.

**Q.5 Find the solution of $(xy - zx)p + (yz - xy)q = (xz - yz)$.**
- Rewrite: $x(y - z)p + y(z - x)q = z(x - y)$.
- Same as 2026 Part B Q.5 $\Rightarrow \phi(x + y + z, xyz) = 0$.

**Q.6 Using separation of variables, solve $\frac{\partial z}{\partial x} = 2\frac{\partial z}{\partial y}$ where $z(x, 0) = 6e^{-3x}$.**
- Let $z = X(x)Y(y)$: $\frac{X'}{X} = 2\frac{Y'}{Y} = k \Rightarrow z(x,y) = A e^{k(x + y/2)}$.
- Using $z(x,0) = A e^{kx} = 6e^{-3x} \Rightarrow A = 6, k = -3$.
  $$z(x,y) = 6e^{-3x - \frac{3}{2}y}$$

**Q.7 Find the C.F. of $\frac{d^4 y}{dx^4} - 81y = \cosh 3x$.**
- Auxiliary equation: $m^4 - 81 = 0 \Rightarrow (m^2 - 9)(m^2 + 9) = 0 \Rightarrow m = \pm 3, \pm 3i$.
  $$\text{CF} = c_1 e^{3x} + c_2 e^{-3x} + c_3\cos 3x + c_4\sin 3x$$

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Diagonalize the matrix $A = \begin{bmatrix} 2 & 0 & 1 \\ 0 & 2 & 0 \\ 1 & 0 & 2 \end{bmatrix}$.**
- Characteristic equation: $(2-\lambda)[(2-\lambda)^2 - 1] = 0 \Rightarrow \lambda = 1, 2, 3$.
- Eigenvectors: $v_1 = (1, 0, -1)^T$ ($\lambda=1$), $v_2 = (0, 1, 0)^T$ ($\lambda=2$), $v_3 = (1, 0, 1)^T$ ($\lambda=3$).
- Modal matrix $P = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 1 \end{bmatrix} \Rightarrow P^{-1} A P = D = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix}$.

**Q.2 Find the solution of $xp^2 - 2yp + x = 0$.**
- Solve for $y$: $y = \frac{x}{2}\left(p + \frac{1}{p}\right)$.
- Differentiate wrt $x$:
  $$p = \frac{1}{2}\left(p + \frac{1}{p}\right) + \frac{x}{2}\left(1 - \frac{1}{p^2}\right)\frac{dp}{dx} \Rightarrow \left(p - \frac{1}{p}\right)\left(1 - \frac{x}{p}\frac{dp}{dx}\right) = 0$$
- From $1 - \frac{x}{p}\frac{dp}{dx} = 0 \Rightarrow p = cx$. Eliminating $p$ gives $2cy = c^2 x^2 + 1$.

**Q.3 Find the complete integral of $px + qy = pq$ by Charpit's method.**
- $f_x = p, f_y = q, f_z = 0 \Rightarrow \frac{dp}{p} = \frac{dq}{q} \Rightarrow q = ap$.
- Substitute into PDE: $px + apy = ap^2 \Rightarrow p = \frac{x + ay}{a}$, $q = x + ay$.
- Integrate $dz = \frac{x+ay}{a}(dx + a\,dy)$:
  $$z = \frac{(x + ay)^2}{2a} + b$$

**Q.4 Find the solution of $(D^2 - 3D + 2)y = \sin 3x + x^2 + x + e^{4x}$.**
- **CF:** $m^2 - 3m + 2 = 0 \Rightarrow y_c = c_1 e^x + c_2 e^{2x}$.
- **PI:**
  - $\frac{1}{D^2 - 3D + 2}\sin 3x = \frac{1}{-7 - 3D}\sin 3x = \frac{3D - 7}{9D^2 - 49}(-1)\sin 3x = \frac{9\cos 3x - 7\sin 3x}{130}$
  - $\frac{1}{2}\left(1 - \frac{3D - D^2}{2}\right)^{-1}(x^2 + x) = \frac{1}{2}x^2 + 2x + \frac{5}{2}$
  - $\frac{1}{16 - 12 + 2}e^{4x} = \frac{1}{6}e^{4x}$
- **General Solution:** $y = c_1 e^x + c_2 e^{2x} + \frac{9\cos 3x - 7\sin 3x}{130} + \frac{1}{2}x^2 + 2x + \frac{5}{2} + \frac{1}{6}e^{4x}$.

**Q.5 Solve $\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0$ satisfying $u(0,y) = u(l,y) = u(x,0) = 0$ and $u(x,a) = \sin\frac{n\pi x}{l}$.**
- Separated solution satisfying $u(0,y) = u(l,y) = u(x,0) = 0$ is $u(x,y) = B_n \sin\left(\frac{n\pi x}{l}\right)\sinh\left(\frac{n\pi y}{l}\right)$.
- Apply $u(x,a) = \sin\frac{n\pi x}{l} \Rightarrow B_n = \frac{1}{\sinh(n\pi a / l)}$:
  $$u(x,y) = \frac{\sin\left(\frac{n\pi x}{l}\right)\sinh\left(\frac{n\pi y}{l}\right)}{\sinh\left(\frac{n\pi a}{l}\right)}$$

---

## 2023–24 — II Sem (New Scheme) (`21N501`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Evaluate $I = \int_0^{\pi/2} \sin^5 x \cos^6 x\,dx$.**
- By Wallis' / Beta-Gamma formula:
  $$I = \frac{4 \times 2 \times 5 \times 3 \times 1}{11 \times 9 \times 7 \times 5 \times 3 \times 1} = \frac{8}{693}$$

**Q.2 Change the order of integration: $\int_0^1 \int_x^1 e^{y^2}\,dy\,dx$.**
- Region $0 \le x \le y \le 1$:
  $$\int_0^1 \int_0^y e^{y^2}\,dx\,dy = \int_0^1 y e^{y^2}\,dy = \frac{1}{2}(e - 1)$$

**Q.3 If $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$, show that $\nabla\left(\frac{1}{r}\right) = -\frac{\vec{r}}{r^3}$.**
- $\frac{\partial}{\partial x}(r^{-1}) = -r^{-2}\frac{\partial r}{\partial x} = -\frac{x}{r^3}$, and similarly for $y, z \Rightarrow \nabla\left(\frac{1}{r}\right) = -\frac{x\hat{i} + y\hat{j} + z\hat{k}}{r^3} = -\frac{\vec{r}}{r^3}$.

**Q.4 State the Gauss divergence theorem.**
- $\iint_S \vec{F}\cdot\hat{n}\,dS = \iiint_V (\nabla\cdot\vec{F})\,dV$, where $S$ is a closed surface enclosing volume $V$.

**Q.5 Given $\vec{a} = 12\cos 2t\hat{i} - 8\sin 2t\hat{j} + 16t\hat{k}$, $\vec{v}(0)=0$, find $\vec{v}(t)$.**
- $\vec{v}(t) = \int \vec{a}\,dt = 6\sin 2t\hat{i} + 4\cos 2t\hat{j} + 8t^2\hat{k} + \vec{C}$. Using $\vec{v}(0) = 0 \Rightarrow \vec{C} = -4\hat{j}$:
  $$\vec{v}(t) = 6\sin 2t\hat{i} + (4\cos 2t - 4)\hat{j} + 8t^2\hat{k}$$

**Q.6 Show that $\vec{a} = (x^2 + xy^2)\hat{i} + (y^2 + x^2 y)\hat{j}$ is irrotational.**
- $\nabla \times \vec{a} = \left(\frac{\partial}{\partial x}(y^2 + x^2 y) - \frac{\partial}{\partial y}(x^2 + xy^2)\right)\hat{k} = (2xy - 2xy)\hat{k} = \vec{0}$. Hence irrotational.

**Q.7 Find the centre and radius of the sphere $2x^2 + 2y^2 + 2z^2 - 3x + 5y - 4z = 13$.**
- Divide by 2: $x^2 + y^2 + z^2 - \frac{3}{2}x + \frac{5}{2}y - 2z - \frac{13}{2} = 0$.
- **Centre:** $\left(\frac{3}{4}, -\frac{5}{4}, 1\right)$; **Radius:** $\sqrt{\frac{9}{16} + \frac{25}{16} + 1 + \frac{13}{2}} = \frac{\sqrt{154}}{4}$.

**Q.8 Define Cone and Right Circular Cone.**
- **Cone:** Surface generated by a moving straight line (generator) passing through a fixed point (vertex) and intersecting a given curve (guiding curve).
- **Right Circular Cone:** A cone whose guiding curve is a circle and whose vertex lies on the line perpendicular to the circle's plane through its center.

**Q.9 Find the rank of $\begin{bmatrix} 1 & 2 & 3 \\ 2 & 1 & 0 \\ 0 & 1 & 2 \end{bmatrix}$.**
- $\det = 1(2) - 2(4) + 3(2) = 0$, while $2\times 2$ minor $\begin{vmatrix} 1 & 2 \\ 2 & 1 \end{vmatrix} = -3 \ne 0 \Rightarrow \text{rank} = \mathbf{2}$.

**Q.10 Write the statement of Cayley-Hamilton's theorem.**
- Every square matrix satisfies its own characteristic equation $|A - \lambda I| = 0$.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Find the surface of the solid generated by the revolution of the astroid $x^{2/3} + y^{2/3} = a^{2/3}$ about the $x$-axis.**
- Using parametric form $x = a\cos^3 t, y = a\sin^3 t$, $ds = 3a\sin t\cos t\,dt$:
  $$S = 2\int_0^{\pi/2} 2\pi (a\sin^3 t)(3a\sin t\cos t)\,dt = 12\pi a^2 \int_0^{\pi/2} \sin^4 t\cos t\,dt = \frac{12}{5}\pi a^2$$

**Q.2 Find the volume in the first octant bounded by the parabolic cylinders $z = 9 - x^2$ and $x = 3 - y^2$.**
- $V = \int_0^{\sqrt{3}} \int_0^{3-y^2} (9 - x^2)\,dx\,dy = \int_0^{\sqrt{3}} \left[9(3-y^2) - \frac{(3-y^2)^3}{3}\right] dy = \frac{486\sqrt{3}}{35}$.

**Q.3 Evaluate $\int_C [(x^2 + xy)\,dx - (x^2 - y^2)\,dy]$ where $C$ is the square $x = \pm 1, y = \pm 1$.**
- By Green's theorem:
  $$\iint_R \left(\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y}\right) dx\,dy = \int_{-1}^1 \int_{-1}^1 (-2x - x)\,dx\,dy = \int_{-1}^1 \int_{-1}^1 (-3x)\,dx\,dy = \mathbf{0}$$

**Q.4 Using Green's theorem, evaluate $\oint_C x^2 y\,dx + x^2\,dy$ around the triangle $(0,0), (1,0), (1,1)$.**
- $\iint_R (2x - x^2)\,dx\,dy = \int_0^1 \int_0^x (2x - x^2)\,dy\,dx = \int_0^1 (2x^2 - x^3)\,dx = \frac{2}{3} - \frac{1}{4} = \frac{5}{12}$.

**Q.5 Find the equation of the cone whose vertex is $(3, 1, 2)$ and base is the circle $2x^2 + 2y^2 = 1, z = 1$.**
- Line from $(3,1,2)$ through $(x,y,z)$ meets $z=1$ at $X = 3 - \frac{x-3}{z-2} = \frac{3z-x-3}{z-2}$, $Y = 1 - \frac{y-1}{z-2} = \frac{z-y-1}{z-2}$.
- Substitute into $2X^2 + 2Y^2 = 1$:
  $$2(3z - x - 3)^2 + 2(z - y - 1)^2 = (z - 2)^2$$

**Q.6 Reduce $A = \begin{bmatrix} 0 & 1 & -3 & -1 \\ 1 & 0 & 1 & 1 \\ 3 & 1 & 0 & 2 \\ 1 & 1 & -2 & 0 \end{bmatrix}$ to normal form.**
- Swapping $R_1 \leftrightarrow R_2$ and eliminating below gives rows 3 and 4 zero; clearing columns 3 and 4 yields $\begin{bmatrix} I_2 & 0 \\ 0 & 0 \end{bmatrix}$, so **rank = 2**.

**Q.7 Investigate $\lambda$ and $\mu$ so that $2x + 3y + 5z = 9$, $7x + 3y - 2z = 8$, $2x + 3y + \lambda z = \mu$ have (1) No solution, (2) Unique solution.**
- Subtracting eq. 1 from eq. 3 gives $(\lambda - 5)z = \mu - 9$.
  1. **No solution:** $\lambda = 5, \mu \ne 9$.
  2. **Unique solution:** $\lambda \ne 5$ (any $\mu$).

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Evaluate $\int_0^1 \int_x^{\sqrt{2-x^2}} (x^2 + y^2)\,dy\,dx$ by changing to polar coordinates.**
- The region is the sector $0 \le r \le \sqrt{2}$, $\frac{\pi}{4} \le \theta \le \frac{\pi}{2}$:
  $$\int_{\pi/4}^{\pi/2} \int_0^{\sqrt{2}} r^2 \cdot r\,dr\,d\theta = \left(\frac{\pi}{4}\right)\left[\frac{r^4}{4}\right]_0^{\sqrt{2}} = \frac{\pi}{4}$$

**Q.2 Find $a, b, c$ so that $\vec{A} = (x+2y+az)\hat{i} + (bx-3y-z)\hat{j} + (4x+cy+2z)\hat{k}$ is irrotational, and find its scalar potential.**
- $\nabla \times \vec{A} = (c+1)\hat{i} + (a-4)\hat{j} + (b-2)\hat{k} = \vec{0} \Rightarrow a = 4, b = 2, c = -1$.
- Scalar potential $\phi$:
  $$\phi = \frac{x^2}{2} - \frac{3y^2}{2} + z^2 + 2xy + 4xz - yz + C$$

**Q.3 Verify Stokes' theorem for $\vec{F} = (x^2 + y^2)\hat{i} - 2xy\hat{j}$ around the rectangle $x = \pm a, y = 0, y = b$.**
- $\nabla \times \vec{F} = -4y\hat{k} \Rightarrow \iint_S (\nabla\times\vec{F})\cdot\hat{k}\,dS = \int_0^b \int_{-a}^a (-4y)\,dx\,dy = -4ab^2$.
- Line integral along the 4 edges: $y=0$ gives $0$; $x=a$ gives $-2ab^2$; $y=b$ gives $-2ab^2$? Actually $\int_a^{-a}(x^2+b^2)dx = -\frac{2a^3}{3}-2ab^2$; $x=-a$ gives $\int_b^0 2ay\,dy = -ab^2$ and $x=a$ gives $\int_0^b -2ay\,dy = -ab^2$; bottom $\int_{-a}^a x^2 dx = +\frac{2a^3}{3}$. Sum $= -4ab^2$. Verified!

**Q.4 Find the sphere touching $3x + 2y - z + 2 = 0$ at $(1, -2, 1)$ and orthogonal to $x^2 + y^2 + z^2 - 4x + 6y + 4 = 0$.**
- Sphere family: $(x-1)^2 + (y+2)^2 + (z-1)^2 + \lambda(3x + 2y - z + 2) = 0$.
- Orthogonality condition $2u_1 u_2 + 2v_1 v_2 + 2w_1 w_2 = d_1 + d_2$ gives $\lambda = 3$.
- **Sphere:** $x^2 + y^2 + z^2 + 7x + 10y - 5z + 12 = 0$.

**Q.5 Verify Cayley-Hamilton theorem for $A = \begin{bmatrix} 2 & 1 & 1 \\ -1 & 2 & -1 \\ 1 & -1 & 2 \end{bmatrix}$ and find $A^{-1}$.**
- Characteristic equation: $\lambda^3 - 6\lambda^2 + 11\lambda - 6 = 0$.
- Verify $A^3 - 6A^2 + 11A - 6I = 0$.
- $A^{-1} = \frac{1}{6}(A^2 - 6A + 11I)$.

---

## 2023 — II Sem (Main / Back) (`2E3201`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Determine the rank of $\begin{bmatrix} 1 & 2 & 3 \\ 1 & 4 & 2 \\ 1 & 6 & 5 \end{bmatrix}$.**
- Determinant $= 1(20-12) - 2(5-2) + 3(6-4) = 8 - 6 + 6 = 8 \ne 0 \Rightarrow \text{rank} = \mathbf{3}$.

**Q.2 State the Cayley-Hamilton Theorem.**
- Every square matrix satisfies its own characteristic equation $|A - \lambda I| = 0$.

**Q.3 Write the Integrating Factor of $(x + 2y^3)\,dy = y\,dx$.**
- $\frac{dx}{dy} - \frac{1}{y}x = 2y^2 \Rightarrow \text{IF} = e^{-\int \frac{1}{y}dy} = \frac{1}{y}$.

**Q.4 Write the condition of exactness of $M\,dx + N\,dy = 0$.**
- $\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}$.

**Q.5 Solve $(D^3 - 3D^2 + 4)y = 0$.**
- $(m + 1)(m - 2)^2 = 0 \Rightarrow y = c_1 e^{-x} + (c_2 + c_3 x)e^{2x}$.

**Q.6 Write the Legendre differential equation.**
- $(1 - x^2)\frac{d^2 y}{dx^2} - 2x\frac{dy}{dx} + n(n + 1)y = 0$.

**Q.7 Find the PDE from $z = ax + by + ab$.**
- $p = a, q = b \Rightarrow z = px + qy + pq$.

**Q.8 Write the Lagrange form.**
- $Pp + Qq = R$, where $P, Q, R$ are functions of $x, y, z$.

**Q.9 Classify $\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0$.**
- $A=1, B=0, C=1 \Rightarrow B^2 - 4AC = -4 < 0 \Rightarrow$ **Elliptic**.

**Q.10 Write the one-dimensional heat equation.**
- $\frac{\partial u}{\partial t} = c^2 \frac{\partial^2 u}{\partial x^2}$.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Reduce $A = \begin{bmatrix} 0 & 1 & -3 & -1 \\ 1 & 0 & 1 & 1 \\ 3 & 1 & 0 & 2 \\ 1 & 1 & -2 & 0 \end{bmatrix}$ to normal form and find its rank.**
- Normal form: $\begin{bmatrix} I_2 & 0 \\ 0 & 0 \end{bmatrix} \Rightarrow \text{rank}(A) = \mathbf{2}$.

**Q.2 For what values of $k$ do $x+y+z=1$, $2x+y+4z=k$, $4x+y+10z=k^2$ have a solution, and solve in each case.**
- Reducing gives $0 = k^2 - 3k + 2 = (k - 1)(k - 2)$, so consistent for **$k = 1$** and **$k = 2$**:
  - **$k = 1$:** $x = -3t, y = 2t + 1, z = t$.
  - **$k = 2$:** $x = 1 - 3t, y = 2t, z = t$.

**Q.3 Solve $y = 2px - p^2$.**
- Differentiating wrt $x$ gives $\frac{dx}{dp} + \frac{2}{p}x = 2 \Rightarrow x = \frac{2}{3}p + \frac{c}{p^2}$, $y = \frac{1}{3}p^2 + \frac{2c}{p}$.

**Q.4 Solve $(D^2 + 2D + 1)y = e^x + x^2 - \sin x$.**
- **CF:** $(c_1 + c_2 x)e^{-x}$.
- **PI:** $\frac{1}{4}e^x + x^2 - 4x + 6 + \frac{1}{2}\cos x$.

**Q.5 Solve $\frac{d^2 y}{dx^2} - 2\tan x \frac{dy}{dx} + 5y = e^x \sec x$ by changing the dependent variable.**
- $u = e^{-\frac{1}{2}\int (-2\tan x)\,dx} = \sec x$.
- $Q_1 = 5 - \tan^2 x + \sec^2 x = 6$, $R_1 = e^x$.
- $v'' + 6v = e^x \Rightarrow v = c_1\cos\sqrt{6}x + c_2\sin\sqrt{6}x + \frac{1}{7}e^x \Rightarrow y = v\sec x$.

**Q.6 Solve $x^2(y - z)p + y^2(z - x)q = z^2(x - y)$.**
- Multipliers $(1/x^2, 1/y^2, 1/z^2)$ give $\frac{1}{x} + \frac{1}{y} + \frac{1}{z} = c_1$.
- Multipliers $(1/x, 1/y, 1/z)$ give $xyz = c_2$.
- **Solution:** $\phi\left(\frac{1}{x} + \frac{1}{y} + \frac{1}{z}, xyz\right) = 0$.

**Q.7 Describe the method of separation of variables.**
- Assumes a product solution $u(x,y) = X(x)Y(y)$, substitutes into the PDE, and separates variables onto opposite sides equal to a separation constant $k$, reducing the PDE into two independent ODEs solved using boundary/initial conditions.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Verify Cayley-Hamilton theorem for $A = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 2 & 3 \\ 3 & 1 & 1 \end{bmatrix}$ and find $A^{-1}$.**
- Characteristic equation: $\lambda^3 - 3\lambda^2 - 8\lambda - 2 = 0$.
- Verify $A^3 - 3A^2 - 8A - 2I = 0$.
- $A^{-1} = \frac{1}{2}(A^2 - 3A - 8I) = \frac{1}{2}\begin{bmatrix} -1 & 1 & -1 \\ 8 & -6 & 2 \\ -5 & 3 & -1 \end{bmatrix}$.

**Q.2 Solve $(x^4 y^4 + x^2 y^2 + xy)y\,dx + (x^4 y^4 - x^2 y^2 + xy)x\,dy = 0$.**
- $\text{IF} = \frac{1}{Mx - Ny} = \frac{1}{2x^3 y^3}$.
- Dividing by $x^3 y^3$ and integrating gives:
  $$\frac{x^2 y^2}{2} + \ln\left|\frac{x}{y}\right| - \frac{1}{xy} = C$$

**Q.3 Solve $x^2 \frac{d^2 y}{dx^2} + x\frac{dy}{dx} - y = x^2 e^x$ by variation of parameters.**
- $y_c = c_1 x + \frac{c_2}{x}$, $R(x) = e^x$, $W = -\frac{2}{x}$.
- $u_1 = \frac{1}{2}e^x$, $u_2 = -\frac{1}{2}(x^2 - 2x + 2)e^x$.
- $y = c_1 x + \frac{c_2}{x} + \left(1 - \frac{1}{x}\right)e^x$.

**Q.4 Solve by Charpit's method: $px + qy = pq$.**
- *(See May/June 2025 Part C Q.3)*: $z = \frac{(x + ay)^2}{2a} + b$.

**Q.5 Solve the Laplace equation $\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0$ by separation of variables.**
- Let $u(x,y) = X(x)Y(y) \Rightarrow \frac{X''}{X} = -\frac{Y''}{Y} = k$.
  - For $k = -p^2 < 0$: $u(x,y) = (c_1\cos px + c_2\sin px)(c_3 e^{py} + c_4 e^{-py})$.
  - For $k = +p^2 > 0$: $u(x,y) = (c_1 e^{px} + c_2 e^{-px})(c_3\cos py + c_4\sin py)$.
  - For $k = 0$: $u(x,y) = (c_1 x + c_2)(c_3 y + c_4)$.
