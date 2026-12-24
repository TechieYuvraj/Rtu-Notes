---
title: "Unit 4: Multivariable Calculus (Differentiation)"
subject: "EM1"
semester: 1
year: 1
unitNumber: 4
description: "Complete RTU 1st Year (1FY2-01) Engineering Mathematics-I Unit 4 notes: Limit, Continuity & Partial Derivatives, Total Derivative, Gradient & Directional Derivatives, Tangent Plane & Normal Line, Maxima, Minima & Saddle Points, Method of Lagrange Multipliers, and Divergence & Curl."
topics:
  - "Limit, Continuity & Partial Derivatives"
  - "Total Derivative & Chain Rule"
  - "Gradient, Directional Derivative, Tangent Plane & Normal Line"
  - "Maxima, Minima & Saddle Points"
  - "Method of Lagrange Multipliers"
  - "Divergence & Curl of Vector Fields"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Limit, Continuity & Partial Derivatives

### Limit and Continuity
For a function of two variables $f(x, y)$, $\lim_{(x,y)\to(a,b)} f(x, y) = L$ exists if $f(x, y) \to L$ along **every possible path** approaching $(a, b)$.
- If two different paths (e.g., $y = mx$ or $y = mx^2$) give different limits, the limit **does not exist**.
- $f(x, y)$ is **continuous** at $(a, b)$ if $\lim_{(x,y)\to(a,b)} f(x, y) = f(a, b)$.

### Partial Derivatives & Euler's Theorem
- **First-Order Partial Derivatives**:
  $$f_x = \frac{\partial f}{\partial x} = \lim_{h \to 0} \frac{f(x+h, y) - f(x, y)}{h}, \qquad f_y = \frac{\partial f}{\partial y} = \lim_{k \to 0} \frac{f(x, y+k) - f(x, y)}{k}$$
- **Clairaut's (Mixed Derivative) Theorem**: If $f_{xy}$ and $f_{yx}$ are continuous, then $f_{xy} = f_{yx}$.
- **Euler's Theorem for Homogeneous Functions**: If $u(x, y)$ is homogeneous of degree $n$ (i.e., $u(tx, ty) = t^n u(x, y)$), then:
  $$x\frac{\partial u}{\partial x} + y\frac{\partial u}{\partial y} = n\,u$$

---

## 2. Total Derivative & Chain Rule

- **Total Differential ($dz$)**: If $z = f(x, y)$ is differentiable:
  $$dz = \frac{\partial z}{\partial x}\,dx + \frac{\partial z}{\partial y}\,dy$$
- **Total Derivative**: If $z = f(x, y)$ where $x = x(t)$ and $y = y(t)$:
  $$\frac{dz}{dt} = \frac{\partial z}{\partial x}\frac{dx}{dt} + \frac{\partial z}{\partial y}\frac{dy}{dt}$$
- **Implicit Function Differentiation**: If $F(x, y) = 0$:
  $$\frac{dy}{dx} = -\frac{\partial F / \partial x}{\partial F / \partial y} = -\frac{F_x}{F_y} \quad (F_y \neq 0)$$

---

## 3. Gradient, Directional Derivative, Tangent Plane & Normal Line

The vector differential operator **Del ($\nabla$)** is defined as:
$$\nabla = \hat{i}\frac{\partial}{\partial x} + \hat{j}\frac{\partial}{\partial y} + \hat{k}\frac{\partial}{\partial z}$$

### 1. Gradient ($\nabla f$ or $\operatorname{grad} f$)
For a scalar field $f(x, y, z)$:
$$\nabla f = \frac{\partial f}{\partial x}\hat{i} + \frac{\partial f}{\partial y}\hat{j} + \frac{\partial f}{\partial z}\hat{k}$$
- $\nabla f$ is a **vector normal (perpendicular)** to the level surface $f(x, y, z) = c$.
- **Maximum rate of change** of $f$ occurs in the direction of $\nabla f$ and equals $|\nabla f|$.

### 2. Directional Derivative
The **Directional Derivative** of $f(x, y, z)$ at $P$ in the direction of vector $\vec{v}$ is:
$$D_{\hat{u}} f = \nabla f \cdot \hat{u}, \qquad \text{where } \hat{u} = \frac{\vec{v}}{|\vec{v}|} \text{ (unit vector)}$$

### 3. Tangent Plane & Normal Line
For the surface $F(x, y, z) = c$ at point $P(x_0, y_0, z_0)$:
- **Tangent Plane Equation**:
  $$F_x(x_0, y_0, z_0)(x - x_0) + F_y(x_0, y_0, z_0)(y - y_0) + F_z(x_0, y_0, z_0)(z - z_0) = 0$$
- **Normal Line Equations**:
  $$\frac{x - x_0}{F_x(x_0, y_0, z_0)} = \frac{y - y_0}{F_y(x_0, y_0, z_0)} = \frac{z - z_0}{F_z(x_0, y_0, z_0)}$$

### Solved Example (Directional Derivative & Tangent Plane)
*Find the directional derivative of $f = x^2 y z + 4 x z^2$ at $(1, -2, -1)$ in the direction of $2\hat{i} - \hat{j} - 2\hat{k}$, and the tangent plane to $f = 2$ at $(1, -2, -1)$.*
- $\nabla f = (2xyz + 4z^2)\hat{i} + (x^2 z)\hat{j} + (x^2 y + 8xz)\hat{k}$.
- At $(1, -2, -1)$: $\nabla f = (4 + 4)\hat{i} + (-1)\hat{j} + (-2 - 8)\hat{k} = 8\hat{i} - \hat{j} - 10\hat{k}$.
- Unit vector $\hat{u} = \frac{2\hat{i} - \hat{j} - 2\hat{k}}{\sqrt{4+1+4}} = \frac{1}{3}(2\hat{i} - \hat{j} - 2\hat{k})$.
- **Directional Derivative**: $D_{\hat{u}}f = \frac{16 + 1 + 20}{3} = \mathbf{\frac{37}{3}}$.
- **Tangent Plane**: $8(x - 1) - 1(y + 2) - 10(z + 1) = 0 \implies \mathbf{8x - y - 10z = 20}$.

---

## 4. Maxima, Minima and Saddle Points

To classify extreme values of $z = f(x, y)$:
1. Find **stationary (critical) points** by solving $p = f_x = 0$ and $q = f_y = 0$.
2. Compute second-order derivatives at each critical point:
   $$r = f_{xx}, \qquad s = f_{xy}, \qquad t = f_{yy}, \qquad D = r t - s^2$$

| Condition on $D = rt - s^2$ and $r = f_{xx}$ | Classification |
| :--- | :--- |
| $D > 0$ and $r > 0$ | **Local Minimum** |
| $D > 0$ and $r < 0$ | **Local Maximum** |
| $D < 0$ | **Saddle Point** (neither max nor min) |
| $D = 0$ | Test inconclusive (further investigation needed) |

### Solved Example (Maxima/Minima)
*Find the extreme points of $f(x, y) = x^3 + y^3 - 3xy$.*
- $f_x = 3x^2 - 3y = 0 \implies y = x^2$; $f_y = 3y^2 - 3x = 0 \implies x = y^2$.
- Substituting: $x = x^4 \implies x(x^3 - 1) = 0 \implies (0, 0)$ and $(1, 1)$.
- $r = 6x,\ s = -3,\ t = 6y$:
  - At $(0, 0)$: $D = 0 - 9 = -9 < 0 \implies$ **Saddle Point**.
  - At $(1, 1)$: $D = 36 - 9 = 27 > 0$ and $r = 6 > 0 \implies$ **Local Minimum**, $f_{\min}(1, 1) = \mathbf{-1}$.

---

## 5. Method of Lagrange Multipliers

Used to find extrema of $f(x, y, z)$ subject to a constraint $g(x, y, z) = 0$:
1. Form the **Lagrangian**: $F(x, y, z, \lambda) = f(x, y, z) + \lambda\,g(x, y, z)$.
2. Solve the four equations simultaneously:
   $$\frac{\partial F}{\partial x} = 0, \quad \frac{\partial F}{\partial y} = 0, \quad \frac{\partial F}{\partial z} = 0, \quad g(x, y, z) = 0$$
   *(Geometrically, $\nabla f = -\lambda \nabla g$, meaning level surfaces of $f$ and $g$ are tangent at extrema.)*

### Solved Example (Lagrange Multipliers)
*Find the minimum value of $f(x, y, z) = x^2 + y^2 + z^2$ subject to $x + y + z = 3a$.*
- $F = x^2 + y^2 + z^2 + \lambda(x + y + z - 3a)$.
- $F_x = 2x + \lambda = 0$, $F_y = 2y + \lambda = 0$, $F_z = 2z + \lambda = 0 \implies x = y = z = -\frac{\lambda}{2}$.
- From $x + y + z = 3a$: $3x = 3a \implies x = y = z = a$.
- Thus, minimum value is $f_{\min} = a^2 + a^2 + a^2 = \mathbf{3a^2}$.

---

## 6. Gradient, Divergence and Curl

For a differentiable vector field $\vec{F}(x, y, z) = F_1\hat{i} + F_2\hat{j} + F_3\hat{k}$:

### 1. Divergence ($\operatorname{div}\vec{F} = \nabla \cdot \vec{F}$)
$$\nabla \cdot \vec{F} = \frac{\partial F_1}{\partial x} + \frac{\partial F_2}{\partial y} + \frac{\partial F_3}{\partial z} \quad (\text{Scalar quantity})$$
- Measures the net outward flux per unit volume at a point.
- If **$\nabla \cdot \vec{F} = 0$**, $\vec{F}$ is called **Solenoidal**.

### 2. Curl ($\operatorname{curl}\vec{F} = \nabla \times \vec{F}$)
$$\nabla \times \vec{F} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ F_1 & F_2 & F_3 \end{vmatrix} \quad (\text{Vector quantity})$$
- Measures local rotation/circulation of the field.
- If **$\nabla \times \vec{F} = \vec{0}$**, $\vec{F}$ is called **Irrotational (Conservative)**, and $\vec{F} = \nabla\phi$ for a scalar potential $\phi$.

### Important Vector Identities
- $\nabla \times (\nabla f) = \vec{0}$ (curl of a gradient is always zero).
- $\nabla \cdot (\nabla \times \vec{F}) = 0$ (divergence of a curl is always zero).
- $\nabla \cdot (f\vec{F}) = f(\nabla \cdot \vec{F}) + \nabla f \cdot \vec{F}$.

---

## Quick Exam Revision Checklist

- **Directional Derivative**: $D_{\hat{u}} f = \nabla f \cdot \hat{u}$ (always normalize the direction vector!).
- **Tangent Plane / Normal Line**: Use $\nabla F = (F_x, F_y, F_z)$ at $(x_0, y_0, z_0)$.
- **Maxima/Minima**: $D = rt - s^2 > 0$ ($r>0$ min, $r<0$ max); $D < 0$ saddle point.
- **Lagrange Multipliers**: Solve $\nabla f + \lambda \nabla g = \vec{0}$ with $g = 0$.
- **Solenoidal** $\iff \nabla \cdot \vec{F} = 0$; **Irrotational** $\iff \nabla \times \vec{F} = \vec{0}$.
