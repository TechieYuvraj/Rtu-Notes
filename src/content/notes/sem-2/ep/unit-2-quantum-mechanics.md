---
title: "Unit 2: Quantum Mechanics"
subject: "EP"
semester: 2
year: 1
unitNumber: 2
description: "Complete RTU 1st Year (1FY2-02/2FY2-02) Engineering Physics Unit 2 notes: Wave-Particle Duality & de Broglie Matter Waves, Wave Function & Postulates of Quantum Mechanics, Time-Dependent & Time-Independent Schrodinger Wave Equations, and Particle in 1D and 3D Potential Boxes (Degeneracy)."
topics:
  - "Wave-Particle Duality & de Broglie Matter Waves"
  - "Wave Function, Physical Interpretation & Postulates"
  - "Time-Dependent & Time-Independent Schrodinger Equations"
  - "Particle in a 1D Potential Box"
  - "Particle in a 3D Potential Box & Degeneracy"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Introduction, Wave–Particle Duality & Matter Waves

Classical mechanics fails at atomic/subatomic scales (blackbody radiation, photoelectric effect, Compton scattering, discrete atomic spectra). **Quantum Mechanics** describes matter and radiation at microscopic scales.

### Wave–Particle Duality & de Broglie Matter Waves
Louis de Broglie (1924) proposed that every moving particle of momentum $p = mv$ is associated with a **matter wave** of wavelength:
$$\lambda = \frac{h}{p} = \frac{h}{mv} = \frac{h}{\sqrt{2mE}} = \frac{h}{\sqrt{2mqV}}$$
where $h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s}$, $E$ is kinetic energy, and $V$ is accelerating potential.
- For an **electron** accelerated through $V$ volts:
  $$\lambda_e \approx \frac{12.27}{\sqrt{V}}\text{ \AA}$$

### Heisenberg's Uncertainty Principle
It is impossible to simultaneously measure exact position and exact momentum of a particle:
$$\Delta x \cdot \Delta p_x \ge \frac{\hbar}{2}, \qquad \Delta E \cdot \Delta t \ge \frac{\hbar}{2} \qquad \left(\hbar = \frac{h}{2\pi}\right)$$

---

## 2. Wave Function, Physical Interpretation & Basic Postulates

### Physical Interpretation of Wave Function ($\psi$)
- **Max Born's Statistical Interpretation**: The wave function $\psi(\mathbf{r}, t)$ itself has no direct physical meaning, but $|\psi(\mathbf{r}, t)|^2 = \psi^*\psi$ represents the **probability density** (probability per unit volume of finding the particle at $\mathbf{r}$ at time $t$).
- **Normalization Condition**: Total probability of finding the particle somewhere in space is $1$:
  $$\int_{-\infty}^{\infty} |\psi|^2\,d\tau = 1$$

### Properties of a Physically Acceptable (Well-Behaved) Wave Function
1. **Single-valued** everywhere.
2. **Finite** everywhere (must vanish as $r \to \pm\infty$).
3. **Continuous** everywhere.
4. Its first spatial derivatives ($\frac{\partial\psi}{\partial x}, \dots$) must be **continuous** (except at infinite potential jumps).

### Basic Postulates of Quantum Mechanics
1. **State**: The state of a quantum system is completely specified by a normalized wave function $\psi(\mathbf{r}, t)$.
2. **Operators**: Every physical observable corresponds to a **linear Hermitian operator** ($\hat{x} = x$, $\hat{p} = -i\hbar\nabla$, $\hat{E} = i\hbar\frac{\partial}{\partial t}$, Hamiltonian $\hat{H} = -\frac{\hbar^2}{2m}\nabla^2 + V$).
3. **Eigenvalues**: The only possible outcomes of measuring observable $A$ are the eigenvalues $a$ of $\hat{A}\psi = a\psi$.
4. **Expectation Value**: $\langle A \rangle = \int \psi^* \hat{A}\psi\,d\tau$.
5. **Time Evolution**: Governed by the Time-Dependent Schrödinger Equation.

---

## 3. Schrödinger's Wave Equations

### A. Time-Dependent Schrödinger Equation (TDSE)
Replacing $E \to i\hbar\frac{\partial}{\partial t}$ and $\mathbf{p} \to -i\hbar\nabla$ in $E = \frac{p^2}{2m} + V$:
$$i\hbar \frac{\partial\Psi(\mathbf{r}, t)}{\partial t} = \left[-\frac{\hbar^2}{2m}\nabla^2 + V(\mathbf{r}, t)\right]\Psi(\mathbf{r}, t)$$

### B. Time-Independent Schrödinger Equation (TISE)
For a time-independent potential $V(\mathbf{r})$, substitute $\Psi(\mathbf{r}, t) = \psi(\mathbf{r})\,e^{-iEt/\hbar}$ into TDSE:
$$\nabla^2\psi + \frac{2m}{\hbar^2}\big(E - V(\mathbf{r})\big)\psi = 0$$
In **1D**:
$$\frac{d^2\psi}{dx^2} + \frac{2m}{\hbar^2}\big(E - V(x)\big)\psi = 0$$

---

## 4. Application: Particle in a 1D Potential Box

Consider a particle of mass $m$ confined in a 1D rigid box of width $L$:
$$V(x) = \begin{cases} 0, & 0 < x < L \\ \infty, & x \le 0 \text{ or } x \ge L \end{cases}$$

### Solution
- Inside ($0 < x < L$): $\frac{d^2\psi}{dx^2} + k^2\psi = 0$, where $k^2 = \frac{2mE}{\hbar^2} \implies \psi(x) = A\sin kx + B\cos kx$.
- **Boundary Conditions**:
  1. $\psi(0) = 0 \implies B = 0$.
  2. $\psi(L) = 0 \implies A\sin(kL) = 0 \implies kL = n\pi \implies k = \frac{n\pi}{L}$ ($n = 1, 2, 3, \dots$).
- **Normalized Eigenfunctions**: Using $\int_0^L A^2 \sin^2\left(\frac{n\pi x}{L}\right)dx = 1 \implies A = \sqrt{\frac{2}{L}}$:
  $$\psi_n(x) = \sqrt{\frac{2}{L}}\sin\left(\frac{n\pi x}{L}\right)$$
- **Quantized Energy Eigenvalues**:
  $$E_n = \frac{n^2 h^2}{8 m L^2} = n^2 E_1 \qquad (n = 1, 2, 3, \dots)$$
  *(Note: The lowest energy $E_1 = \frac{h^2}{8mL^2} > 0$ is the **zero-point energy**; a confined particle cannot have zero energy, consistent with Heisenberg's uncertainty principle.)*

**Solved Example**: *Calculate the ground-state energy (in eV) of an electron in a 1D box of width $1\text{ \AA}$.*
$$E_1 = \frac{(6.626 \times 10^{-34})^2}{8(9.11 \times 10^{-31})(10^{-10})^2} = 6.02 \times 10^{-18}\text{ J} = \frac{6.02 \times 10^{-18}}{1.6 \times 10^{-19}} \approx \mathbf{37.6\text{ eV}}$$

---

## 5. Application: Particle in a 3D Potential Box

For a particle in a rectangular box of dimensions $L_x \times L_y \times L_z$ ($V = 0$ inside, $\infty$ outside), separating $\psi(x, y, z) = X(x)\,Y(y)\,Z(z)$ gives:

- **Normalized Eigenfunctions**:
  $$\psi_{n_x, n_y, n_z}(x, y, z) = \sqrt{\frac{8}{L_x L_y L_z}}\sin\left(\frac{n_x\pi x}{L_x}\right)\sin\left(\frac{n_y\pi y}{L_y}\right)\sin\left(\frac{n_z\pi z}{L_z}\right)$$
- **Quantized Energy Eigenvalues**:
  $$E_{n_x, n_y, n_z} = \frac{h^2}{8m}\left(\frac{n_x^2}{L_x^2} + \frac{n_y^2}{L_y^2} + \frac{n_z^2}{L_z^2}\right) \qquad (n_x, n_y, n_z = 1, 2, 3, \dots)$$

### Degeneracy in a Cubic Box ($L_x = L_y = L_z = a$)
$$E_{n_x, n_y, n_z} = (n_x^2 + n_y^2 + n_z^2)\frac{h^2}{8ma^2} = (n_x^2 + n_y^2 + n_z^2)E_0$$
Different quantum state combinations $(n_x, n_y, n_z)$ sharing the **same energy** are called **degenerate states**:

| Energy Level | Quantum States $(n_x, n_y, n_z)$ | Degeneracy |
| :---: | :--- | :---: |
| **$3 E_0$** (Ground) | $(1, 1, 1)$ | $1$ (Non-degenerate) |
| **$6 E_0$** (1st Excited) | $(2, 1, 1),\ (1, 2, 1),\ (1, 1, 2)$ | $3$-fold degenerate |
| **$9 E_0$** (2nd Excited) | $(2, 2, 1),\ (2, 1, 2),\ (1, 2, 2)$ | $3$-fold degenerate |
| **$11 E_0$** (3rd Excited) | $(3, 1, 1),\ (1, 3, 1),\ (1, 1, 3)$ | $3$-fold degenerate |
| **$12 E_0$** (4th Excited) | $(2, 2, 2)$ | $1$ (Non-degenerate) |

---

## Quick Exam Revision Checklist

- **de Broglie Wavelength**: $\lambda = \frac{h}{p} = \frac{h}{\sqrt{2mE}}$; electron $\lambda_e \approx \frac{12.27}{\sqrt{V}}\text{ \AA}$.
- **Wave Function**: $|\psi|^2$ = probability density; $\int |\psi|^2\,d\tau = 1$; must be finite, single-valued, continuous.
- **1D Box**: $\psi_n = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}$, $E_n = \frac{n^2 h^2}{8mL^2}$.
- **3D Cubic Box**: $E = (n_x^2 + n_y^2 + n_z^2)\frac{h^2}{8ma^2}$; ground state $3E_0$ (non-degenerate), 1st excited $6E_0$ (3-fold degenerate).
