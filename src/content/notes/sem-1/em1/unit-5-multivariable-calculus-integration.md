---
title: "Unit 5: Multivariable Calculus (Integration)"
subject: "EM1"
semester: 1
year: 1
unitNumber: 5
description: "Complete RTU 1st Year (1FY2-01) Engineering Mathematics-I Unit 5 notes: Double Integrals, Change of Order & Polar Coordinates, Area, Volume & Centre of Mass, Triple Integrals, Scalar & Vector Line and Surface Integrals, and Green's, Gauss's Divergence & Stokes' Theorems."
topics:
  - "Double Integrals, Change of Order & Polar Coordinates"
  - "Applications: Area, Volume & Centre of Mass"
  - "Triple Integrals (Cube, Parallelepiped, Sphere)"
  - "Scalar & Vector Line and Surface Integrals"
  - "Green's, Gauss's Divergence & Stokes' Theorems"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Double Integrals, Change of Order & Polar Form

### Double Integral in Cartesian Coordinates
$$\iint_R f(x, y)\,dx\,dy = \int_{x=a}^b \left(\int_{y=g_1(x)}^{g_2(x)} f(x, y)\,dy\right) dx$$
*(Integrate first with respect to the variable whose limits depend on the other variable, treating the outer variable as constant.)*

### Change of Order of Integration
When an inner integral is difficult to evaluate directly, reverse the order of integration ($dy\,dx \leftrightarrow dx\,dy$):
1. Sketch the region $R$ bounded by the given limits.
2. Switch from vertical strips ($y$ inner) to horizontal strips ($x$ inner) or vice versa.
3. Read off the new limits and integrate.

**Solved Example**: *Evaluate $\int_0^1 \int_x^1 \frac{\sin y}{y}\,dy\,dx$ by changing the order.*
- Region $R$: $y = x$ to $y = 1$, $x = 0$ to $x = 1$ (triangle above $y = x$).
- Horizontal strip: $x = 0$ to $x = y$, $y = 0$ to $y = 1$.
  $$I = \int_0^1 \int_0^y \frac{\sin y}{y}\,dx\,dy = \int_0^1 \frac{\sin y}{y} \cdot y\,dy = \int_0^1 \sin y\,dy = \mathbf{1 - \cos 1}$$

### Change of Variables (Cartesian to Polar)
Substitute $x = r\cos\theta$, $y = r\sin\theta$, $x^2 + y^2 = r^2$, with Jacobian $|J| = r$:
$$dx\,dy = r\,dr\,d\theta$$

**Solved Example**: *Evaluate $\int_0^a \int_0^{\sqrt{a^2 - x^2}} e^{-(x^2+y^2)}\,dy\,dx$.*
- Region is the first quadrant of the circle $x^2 + y^2 = a^2$: $r = 0$ to $a$, $\theta = 0$ to $\frac{\pi}{2}$.
  $$I = \int_0^{\pi/2} \int_0^a e^{-r^2} r\,dr\,d\theta = \frac{\pi}{2} \left[-\frac{1}{2}e^{-r^2}\right]_0^a = \mathbf{\frac{\pi}{4}(1 - e^{-a^2})}$$

---

## 2. Applications of Double Integrals

1. **Area of Region $R$**:
   $$A = \iint_R dx\,dy = \iint_R r\,dr\,d\theta$$
2. **Volume under Surface $z = f(x, y)$**:
   $$V = \iint_R z\,dx\,dy = \iint_R f(x, y)\,dx\,dy$$
3. **Centre of Mass / Centre of Gravity**:
   For a lamina of density $\rho(x, y)$ (constant $\rho$ cancels out for centroid):
   $$M = \iint_R \rho(x, y)\,dx\,dy, \qquad \bar{x} = \frac{1}{M}\iint_R x\,\rho(x, y)\,dx\,dy, \qquad \bar{y} = \frac{1}{M}\iint_R y\,\rho(x, y)\,dx\,dy$$

---

## 3. Triple Integrals (Cartesian)

$$I = \iiint_V f(x, y, z)\,dx\,dy\,dz, \qquad \text{Volume } V = \iiint_V dx\,dy\,dz$$

### Simple Applications
- **Cube** ($0 \le x, y, z \le a$): $V = \int_0^a \int_0^a \int_0^a dx\,dy\,dz = a^3$.
- **Rectangular Parallelepiped** ($0 \le x \le a,\ 0 \le y \le b,\ 0 \le z \le c$): $V = abc$.
- **Sphere** ($x^2 + y^2 + z^2 \le a^2$):
  $$V = 8 \int_0^a \int_0^{\sqrt{a^2-x^2}} \int_0^{\sqrt{a^2-x^2-y^2}} dz\,dy\,dx = \mathbf{\frac{4}{3}\pi a^3}$$
- **Dirichlet's Triple Integral** (over $x, y, z \ge 0,\ x + y + z \le 1$):
  $$\iiint x^{l-1} y^{m-1} z^{n-1}\,dx\,dy\,dz = \frac{\Gamma(l)\,\Gamma(m)\,\Gamma(n)}{\Gamma(l+m+n+1)}$$

---

## 4. Scalar & Vector Line and Surface Integrals

### 1. Line Integrals (along curve $C$: $\vec{r}(t) = x(t)\hat{i} + y(t)\hat{j} + z(t)\hat{k}$)
- **Scalar Line Integral**: $\int_C f(x, y, z)\,ds$, where $ds = \sqrt{(dx)^2 + (dy)^2 + (dz)^2}$.
- **Vector Line Integral (Work Done / Circulation)**:
  $$\int_C \vec{F}\cdot d\vec{r} = \int_C \left(F_1\,dx + F_2\,dy + F_3\,dz\right)$$
  *(If $\vec{F} = \nabla\phi$ is conservative, $\int_A^B \vec{F}\cdot d\vec{r} = \phi(B) - \phi(A)$, independent of path.)*

### 2. Surface Integrals (over surface $S$ with unit outward normal $\hat{n}$)
- **Scalar Surface Integral**: $\iint_S f(x, y, z)\,dS$.
- **Vector Surface Integral (Flux)**:
  $$\iint_S \vec{F}\cdot\hat{n}\,dS = \iint_R (\vec{F}\cdot\hat{n})\,\frac{dx\,dy}{|\hat{n}\cdot\hat{k}|}$$
  *(Project $S$ onto the $xy$-plane $R$; similarly use $|\hat{n}\cdot\hat{i}|\,dy\,dz$ or $|\hat{n}\cdot\hat{j}|\,dx\,dz$ for $yz$- or $xz$-planes.)*

---

## 5. Theorems of Green, Gauss, and Stokes

| Theorem | Dimension & Relates | Formula |
| :--- | :--- | :--- |
| **Green's Theorem** | **2D**: Closed curve $C$ $\leftrightarrow$ Plane region $R$ | $\oint_C (M\,dx + N\,dy) = \iint_R \left(\frac{\partial N}{\partial x} - \frac{\partial M}{\partial y}\right) dx\,dy$ |
| **Gauss's Divergence** | **3D**: Closed surface $S$ $\leftrightarrow$ Volume $V$ | $\iint_S \vec{F}\cdot\hat{n}\,dS = \iiint_V (\nabla \cdot \vec{F})\,dV$ |
| **Stokes' Theorem** | **3D**: Closed boundary $C$ $\leftrightarrow$ Open surface $S$ | $\oint_C \vec{F}\cdot d\vec{r} = \iint_S (\nabla \times \vec{F})\cdot\hat{n}\,dS$ |

### Solved Examples

#### Example 1 (Green's Theorem)
*Evaluate $\oint_C \left[(x^2 - y)\,dx + (x + y^2)\,dy\right]$ where $C$ is the unit circle $x^2 + y^2 = 1$.*
- $M = x^2 - y \implies \frac{\partial M}{\partial y} = -1$; $N = x + y^2 \implies \frac{\partial N}{\partial x} = 1$.
- By Green's theorem:
  $$\oint_C (M\,dx + N\,dy) = \iint_R (1 - (-1))\,dx\,dy = 2 \times (\text{Area of unit circle}) = \mathbf{2\pi}$$

#### Example 2 (Gauss's Divergence Theorem)
*Evaluate $\iint_S \vec{F}\cdot\hat{n}\,dS$ for $\vec{F} = 4x\hat{i} - 2y^2\hat{j} + z^2\hat{k}$ over the cylinder $x^2 + y^2 = 4,\ z = 0,\ z = 3$.*
- $\nabla \cdot \vec{F} = 4 - 4y + 2z$.
- By Divergence theorem:
  $$\iiint_V (4 - 4y + 2z)\,dV = \int_0^3 \int_0^{2\pi} \int_0^2 (4 - 4r\sin\theta + 2z)\,r\,dr\,d\theta\,dz$$
  Since $\int_0^{2\pi} \sin\theta\,d\theta = 0$:
  $$= 2\pi \int_0^3 (4 + 2z)\left[\frac{r^2}{2}\right]_0^2 dz = 4\pi \int_0^3 (4 + 2z)\,dz = 4\pi [4z + z^2]_0^3 = 4\pi(12 + 9) = \mathbf{84\pi}$$

#### Example 3 (Stokes' Theorem)
*Evaluate $\oint_C \vec{F}\cdot d\vec{r}$ where $\vec{F} = -y^3\hat{i} + x^3\hat{j}$ and $C$ is $x^2 + y^2 = 1,\ z = 0$.*
- $\nabla \times \vec{F} = (3x^2 + 3y^2)\hat{k}$, and $\hat{n} = \hat{k}$.
- By Stokes' theorem (converting to polar $r = 0$ to $1$, $\theta = 0$ to $2\pi$):
  $$\iint_S (\nabla\times\vec{F})\cdot\hat{k}\,dS = \int_0^{2\pi} \int_0^1 3r^2 \cdot r\,dr\,d\theta = 2\pi \cdot 3\left[\frac{r^4}{4}\right]_0^1 = \mathbf{\frac{3\pi}{2}}$$

---

## Quick Exam Revision Checklist

- **Double Integral**: Change of order $\to$ sketch region, flip horizontal/vertical strips; Polar $\to dx\,dy = r\,dr\,d\theta$.
- **Center of Mass**: $\bar{x} = \frac{\iint x\rho\,dA}{\iint \rho\,dA}$, $\bar{y} = \frac{\iint y\rho\,dA}{\iint \rho\,dA}$.
- **Surface Integral**: $dS = \frac{dx\,dy}{|\hat{n}\cdot\hat{k}|}$.
- **Three Big Theorems**:
  - **Green**: $\oint (M\,dx + N\,dy) = \iint (N_x - M_y)\,dA$
  - **Gauss**: $\iint_S \vec{F}\cdot\hat{n}\,dS = \iiint_V (\nabla\cdot\vec{F})\,dV$
  - **Stokes**: $\oint_C \vec{F}\cdot d\vec{r} = \iint_S (\nabla\times\vec{F})\cdot\hat{n}\,dS$
