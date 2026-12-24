---
title: "Unit 3: Ordinary Differential Equations of Higher Orders"
subject: "EM2"
semester: 2
year: 1
unitNumber: 3
description: "Complete RTU 1st Year (2FY2-01) Engineering Mathematics-II Unit 3 notes: Higher-Order Linear ODEs with Constant Coefficients (CF & PI), Simultaneous Linear ODEs, Variable-Coefficient 2nd-Order ODEs (Cauchy-Euler, Exact, One Part of CF Known, Normal Form, Change of Independent Variable, Variation of Parameters), and Power Series Solutions (Legendre & Bessel Equations)."
topics:
  - "Linear ODEs with Constant Coefficients (CF & PI)"
  - "Simultaneous Linear Differential Equations"
  - "Cauchy-Euler & Exact 2nd-Order ODEs"
  - "Variable-Coefficient Methods & Variation of Parameters"
  - "Power Series: Legendre & Bessel Equations"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Linear ODEs with Constant Coefficients

Standard operator form ($D \equiv \frac{d}{dx}$):
$$f(D)\,y = (D^n + a_1 D^{n-1} + \cdots + a_n)y = Q(x)$$
The general solution is **$y = \text{C.F.} + \text{P.I.}$**

### A. Complementary Function (C.F.)
Solve the **Auxiliary Equation (A.E.)** $f(m) = 0$:

| Nature of Roots of $f(m) = 0$ | Complementary Function ($\text{C.F.}$) |
| :--- | :--- |
| Distinct real roots $m_1, m_2, \dots$ | $c_1 e^{m_1 x} + c_2 e^{m_2 x} + \cdots$ |
| Repeated real root $m$ ($k$ times) | $(c_1 + c_2 x + \cdots + c_k x^{k-1}) e^{mx}$ |
| Complex conjugate pair $\alpha \pm i\beta$ | $e^{\alpha x}(c_1 \cos\beta x + c_2 \sin\beta x)$ |

### B. Particular Integral ($\text{P.I.} = \frac{1}{f(D)}Q(x)$)

| Form of $Q(x)$ | Rule for $\text{P.I.}$ | Failure Case ($f(a) = 0$ or $f(-a^2) = 0$) |
| :--- | :--- | :--- |
| **$e^{ax}$** | $\frac{1}{f(a)}e^{ax}$ | $x\frac{1}{f'(a)}e^{ax}$ (repeat if $f'(a)=0$) |
| **$\sin(ax+b)$ / $\cos(ax+b)$** | Replace $D^2 \to -a^2$ in $f(D^2)$ | $x\frac{1}{f'(D)}Q(x)$ (or use $\operatorname{Im}/\operatorname{Re}$ of $e^{i(ax+b)}$) |
| **$x^m$** ($m \in \mathbb{Z}_{\ge 0}$) | Expand $[f(D)]^{-1}$ in ascending powers of $D$ up to $D^m$ | Factor out lowest power of $D$ first |
| **$e^{ax} V(x)$** | $e^{ax}\frac{1}{f(D+a)}V(x)$ | — |
| **$x V(x)$** | $\left[x - \frac{f'(D)}{f(D)}\right]\frac{1}{f(D)}V(x)$ | — |

**Solved Example**: *Solve $(D^2 - 4D + 4)y = e^{2x} + \cos 2x$.*
- A.E.: $(m - 2)^2 = 0 \implies m = 2, 2 \implies \text{C.F.} = (c_1 + c_2 x)e^{2x}$.
- $\text{P.I.}_1 = \frac{1}{(D-2)^2}e^{2x} = \frac{x^2}{2!}e^{2x}$.
- $\text{P.I.}_2 = \frac{1}{D^2 - 4D + 4}\cos 2x = \frac{1}{-4 - 4D + 4}\cos 2x = -\frac{1}{4D}\cos 2x = -\frac{\sin 2x}{8}$.
- General Solution: $\mathbf{y = (c_1 + c_2 x)e^{2x} + \frac{x^2}{2}e^{2x} - \frac{1}{8}\sin 2x}$.

---

## 2. Simultaneous Linear Differential Equations

Systems of two linear ODEs in dependent variables $x(t), y(t)$ with $D = \frac{d}{dt}$ are solved by **elimination** (like algebraic simultaneous equations).

**Example**: *Solve $\frac{dx}{dt} + 2y = 0,\ \frac{dy}{dt} - 2x = 0$.*
- $(D)x + 2y = 0$ and $-2x + (D)y = 0$.
- Eliminating $y$: $(D^2 + 4)x = 0 \implies x(t) = c_1 \cos 2t + c_2 \sin 2t$.
- From $y = -\frac{1}{2}\frac{dx}{dt}$: $y(t) = c_1 \sin 2t - c_2 \cos 2t$.

---

## 3. Second-Order Linear ODEs with Variable Coefficients

Standard form:
$$\frac{d^2y}{dx^2} + P(x)\frac{dy}{dx} + Q(x)y = R(x)$$

### A. Cauchy–Euler Homogeneous Linear Equation
$$x^n \frac{d^n y}{dx^n} + a_1 x^{n-1} \frac{d^{n-1}y}{dx^{n-1}} + \cdots + a_n y = Q(x)$$
Substitute **$x = e^z$** ($z = \ln x$) and denote $\theta = \frac{d}{dz}$:
$$xD = \theta, \qquad x^2 D^2 = \theta(\theta - 1), \qquad x^3 D^3 = \theta(\theta - 1)(\theta - 2)$$
This reduces the equation to constant-coefficient form in $z$.

### B. Exact Second-Order Equation
$P_0(x)y'' + P_1(x)y' + P_2(x)y = R(x)$ is **exact** if **$P_2 - P_1' + P_0'' = 0$**.

### C. Method 1: When One Part of C.F. ($u(x)$) is Known
Quick checks for $u(x)$ in $y'' + P y' + Q y = 0$:
- $1 + P + Q = 0 \implies u = e^x$
- $1 - P + Q = 0 \implies u = e^{-x}$
- $P + Qx = 0 \implies u = x$
- $m(m - 1) + mPx + Qx^2 = 0 \implies u = x^m$

Substitute **$y = u(x)\,v(x)$**:
$$\frac{d^2v}{dx^2} + \left(P + \frac{2u'}{u}\right)\frac{dv}{dx} = \frac{R}{u}$$
Let $p = \frac{dv}{dx}$ (first-order linear ODE in $p$), solve for $p$, and integrate to get $v$.

### D. Method 2: Change of Dependent Variable (Normal Form)
To eliminate the first derivative $y'$, put **$y = u\,v$** where $u = e^{-\frac{1}{2}\int P\,dx}$:
$$\frac{d^2v}{dx^2} + I\,v = S, \qquad I = Q - \frac{1}{4}P^2 - \frac{1}{2}\frac{dP}{dx}, \qquad S = \frac{R}{u}$$
*(Easily solvable if $I$ is a constant or $\frac{k}{x^2}$.)*

### E. Method 3: Change of Independent Variable
Transform $x \to z(x)$ to obtain $\frac{d^2y}{dz^2} + P_1 \frac{dy}{dz} + Q_1 y = R_1$, where:
$$P_1 = \frac{z'' + P z'}{(z')^2}, \qquad Q_1 = \frac{Q}{(z')^2}, \qquad R_1 = \frac{R}{(z')^2}$$
Choose $z$ such that $Q_1 = \text{constant}$ (i.e., $(z')^2 = |Q|$) and check if $P_1$ also becomes constant.

### F. Method 4: Method of Variation of Parameters
Given $\text{C.F.} = c_1 y_1(x) + c_2 y_2(x)$, compute the **Wronskian**:
$$W(y_1, y_2) = \begin{vmatrix} y_1 & y_2 \\ y_1' & y_2' \end{vmatrix} = y_1 y_2' - y_2 y_1'$$
Then $\text{P.I.} = u_1(x)y_1(x) + u_2(x)y_2(x)$, where:
$$u_1 = -\int \frac{y_2\,R(x)}{W}\,dx, \qquad u_2 = \int \frac{y_1\,R(x)}{W}\,dx$$

**Solved Example**: *Find P.I. of $y'' + y = \sec x$ by Variation of Parameters.*
- $y_1 = \cos x,\ y_2 = \sin x \implies W = \cos^2 x + \sin^2 x = 1$.
- $u_1 = -\int \sin x \sec x\,dx = -\int \tan x\,dx = \ln|\cos x|$.
- $u_2 = \int \cos x \sec x\,dx = \int 1\,dx = x$.
- $\text{P.I.} = \cos x \ln|\cos x| + x\sin x$.

---

## 4. Power Series Solutions: Legendre & Bessel Equations

For $y'' + P(x)y' + Q(x)y = 0$:
- $x = 0$ is an **ordinary point** if $P, Q$ are analytic at $0$ (use $y = \sum_{r=0}^\infty a_r x^r$).
- $x = 0$ is a **regular singular point** if $x P(x)$ and $x^2 Q(x)$ are analytic at $0$ (use **Frobenius Method**: $y = \sum_{r=0}^\infty a_r x^{m+r}$).

### A. Legendre Differential Equation
$$(1 - x^2)y'' - 2x y' + n(n + 1)y = 0$$
- **Legendre Polynomial $P_n(x)$** (for $n \in \mathbb{Z}_{\ge 0}$, Rodrigues' Formula):
  $$P_n(x) = \frac{1}{2^n n!}\frac{d^n}{dx^n}(x^2 - 1)^n$$
- First few polynomials: $P_0(x) = 1$, $P_1(x) = x$, $P_2(x) = \frac{1}{2}(3x^2 - 1)$, $P_3(x) = \frac{1}{2}(5x^3 - 3x)$.
- **Orthogonality**: $\int_{-1}^1 P_m(x) P_n(x)\,dx = \begin{cases} 0, & m \neq n \\ \frac{2}{2n+1}, & m = n \end{cases}$.

### B. Bessel Differential Equation
$$x^2 y'' + x y' + (x^2 - n^2)y = 0$$
- **Bessel Function of the First Kind ($J_n(x)$)**:
  $$J_n(x) = \sum_{r=0}^\infty \frac{(-1)^r}{r!\,\Gamma(n + r + 1)}\left(\frac{x}{2}\right)^{n + 2r}$$
- **General Solution**:
  - If $n \notin \mathbb{Z}$: $y = c_1 J_n(x) + c_2 J_{-n}(x)$.
  - If $n \in \mathbb{Z}$: $J_{-n}(x) = (-1)^n J_n(x)$ (dependent), so $y = c_1 J_n(x) + c_2 Y_n(x)$ (Bessel function of second kind).
- **Key Recurrence Relations**:
  $$\frac{d}{dx}[x^n J_n(x)] = x^n J_{n-1}(x), \qquad J_{n-1}(x) + J_{n+1}(x) = \frac{2n}{x}J_n(x)$$

---

## Quick Exam Revision Checklist

- **Constant Coefficients**: Memorize failure rules for $e^{ax}$, $\sin ax$, and $e^{ax}V(x)$.
- **Cauchy–Euler**: Put $x = e^z \implies xD = \theta,\ x^2 D^2 = \theta(\theta - 1)$.
- **Variation of Parameters**: $u_1 = -\int \frac{y_2 R}{W}\,dx,\ u_2 = \int \frac{y_1 R}{W}\,dx$.
- **Normal Form**: $u = e^{-\frac{1}{2}\int P\,dx}$, $I = Q - \frac{1}{4}P^2 - \frac{1}{2}P'$.
- **Legendre & Bessel**: Know Rodrigues' formula for $P_n(x)$, orthogonality $\frac{2}{2n+1}$, and $J_n(x)$ series.
