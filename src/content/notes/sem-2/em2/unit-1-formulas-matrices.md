---
title: "Unit 1: Matrices"
subject: "EM2"
semester: 2
year: 1
unitNumber: 1
description: "Complete RTU 1st Year (2FY2-01) Engineering Mathematics-II Unit 1 notes: Rank of a Matrix & Rank-Nullity Theorem, System of Linear Equations, Symmetric, Skew-Symmetric & Orthogonal Matrices, Eigenvalues & Eigenvectors, Cayley-Hamilton Theorem, Diagonalization, and Orthogonal Transformation."
topics:
  - "Rank of a Matrix & Rank-Nullity Theorem"
  - "System of Linear Equations (Consistency)"
  - "Symmetric, Skew-Symmetric & Orthogonal Matrices"
  - "Eigenvalues & Eigenvectors"
  - "Cayley-Hamilton Theorem"
  - "Diagonalization & Orthogonal Transformation"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Rank of a Matrix & Rank-Nullity Theorem

### Rank of a Matrix ($\rho(A)$)
The **Rank** of a matrix $A$ is:
- The order of the largest non-zero minor of $A$, **or**
- Equivalently, the number of **non-zero rows** in its **Row-Echelon Form (REF)** obtained via elementary row operations.

### Normal (Canonical) Form
Using elementary row and column operations, any non-zero matrix $A_{m \times n}$ of rank $r$ can be reduced to one of the normal forms:
$$I_r, \quad \begin{bmatrix} I_r & 0 \end{bmatrix}, \quad \begin{bmatrix} I_r \\ 0 \end{bmatrix}, \quad \begin{bmatrix} I_r & 0 \\ 0 & 0 \end{bmatrix}$$

### Rank-Nullity Theorem
For any $m \times n$ matrix $A$ (representing a linear transformation $T: \mathbb{R}^n \to \mathbb{R}^m$):
$$\operatorname{rank}(A) + \operatorname{nullity}(A) = n \quad (\text{number of columns})$$
where $\operatorname{nullity}(A) = \dim(\ker A)$ is the dimension of the solution space of $AX = 0$ (number of free variables).

---

## 2. System of Linear Equations

### A. Non-Homogeneous System ($AX = B$, $n$ unknowns)
Form the augmented matrix $[A \mid B]$ and reduce to Row-Echelon Form:

| Condition (Rouché–Capelli Theorem) | Nature of Solution |
| :--- | :--- |
| $\rho(A) \neq \rho([A \mid B])$ | **Inconsistent** (No solution) |
| $\rho(A) = \rho([A \mid B]) = n$ | **Consistent & Unique Solution** |
| $\rho(A) = \rho([A \mid B]) = r < n$ | **Consistent & Infinitely Many Solutions** ($n - r$ free parameters) |

### B. Homogeneous System ($AX = 0$, $n$ unknowns)
Always consistent ($X = 0$ is always a solution, called the **trivial solution**):
- $\rho(A) = n \implies$ **Only Trivial Solution** ($X = 0$).
- $\rho(A) = r < n \implies$ **Non-Trivial (Infinitely Many) Solutions** with $n - r$ linearly independent solutions.

### Solved Example (Consistency)
*Test consistency of $x + y + z = 6$, $x + 2y + 3z = 14$, $x + 4y + 7z = 30$.*
$$[A \mid B] = \begin{bmatrix} 1 & 1 & 1 & 6 \\ 1 & 2 & 3 & 14 \\ 1 & 4 & 7 & 30 \end{bmatrix} \xrightarrow{R_2-R_1,\ R_3-R_1} \begin{bmatrix} 1 & 1 & 1 & 6 \\ 0 & 1 & 2 & 8 \\ 0 & 3 & 6 & 24 \end{bmatrix} \xrightarrow{R_3 - 3R_2} \begin{bmatrix} 1 & 1 & 1 & 6 \\ 0 & 1 & 2 & 8 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$
Here $\rho(A) = \rho([A \mid B]) = 2 < 3$, so the system is **consistent with infinitely many solutions**: $z = k,\ y = 8 - 2k,\ x = k - 2$.

---

## 3. Symmetric, Skew-Symmetric & Orthogonal Matrices

| Matrix Type | Defining Condition | Key Properties |
| :--- | :---: | :--- |
| **Symmetric** | $A^T = A$ ($a_{ij} = a_{ji}$) | Eigenvalues are **always real**; eigenvectors of distinct eigenvalues are orthogonal. |
| **Skew-Symmetric** | $A^T = -A$ ($a_{ij} = -a_{ji}$) | All diagonal elements are **$0$**; eigenvalues are $0$ or purely imaginary; odd-order determinant is $0$. |
| **Orthogonal** | $A^T A = A A^T = I$ ($\iff A^{-1} = A^T$) | $\det(A) = \pm 1$; rows & columns are orthonormal unit vectors; $|\lambda| = 1$. |

*(Every square matrix $A$ is uniquely expressible as $A = \frac{1}{2}(A + A^T) + \frac{1}{2}(A - A^T)$, a sum of a symmetric and a skew-symmetric matrix.)*

---

## 4. Eigenvalues and Eigenvectors

For an $n \times n$ matrix $A$, a scalar $\lambda$ is an **eigenvalue** and a non-zero vector $X$ is its **eigenvector** if:
$$AX = \lambda X \iff (A - \lambda I)X = 0$$
- **Characteristic Equation**: $\det(A - \lambda I) = |A - \lambda I| = 0$.
- **Trace & Determinant Properties**:
  $$\sum_{i=1}^n \lambda_i = \operatorname{tr}(A) = \sum a_{ii}, \qquad \prod_{i=1}^n \lambda_i = \det(A)$$
- If $\lambda$ is an eigenvalue of $A$, then:
  - $k\lambda$ is an eigenvalue of $kA$; $\lambda^m$ is an eigenvalue of $A^m$; $\lambda + k$ is an eigenvalue of $A + kI$.
  - $\frac{1}{\lambda}$ is an eigenvalue of $A^{-1}$ (if $|A| \neq 0$); $\frac{|A|}{\lambda}$ is an eigenvalue of $\operatorname{adj}(A)$.

### Solved Example (Eigenvalues & Eigenvectors)
*Find the eigenvalues and eigenvectors of $A = \begin{bmatrix} 5 & 4 \\ 1 & 2 \end{bmatrix}$.*
- $|A - \lambda I| = (5 - \lambda)(2 - \lambda) - 4 = \lambda^2 - 7\lambda + 6 = (\lambda - 6)(\lambda - 1) = 0 \implies \mathbf{\lambda = 6, 1}$.
- For $\lambda = 6$: $(A - 6I)X = \begin{bmatrix} -1 & 4 \\ 1 & -4 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = 0 \implies x_1 = 4x_2 \implies X_1 = \begin{bmatrix} 4 \\ 1 \end{bmatrix}$.
- For $\lambda = 1$: $(A - I)X = \begin{bmatrix} 4 & 4 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = 0 \implies x_1 = -x_2 \implies X_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$.

---

## 5. Cayley–Hamilton Theorem

**Statement**: *Every square matrix satisfies its own characteristic equation.*
If $|A - \lambda I| = (-1)^n(\lambda^n + c_1 \lambda^{n-1} + \cdots + c_n) = 0$, then:
$$A^n + c_1 A^{n-1} + \cdots + c_n I = 0$$

### Applications
1. **Finding $A^{-1}$**: Multiply the matrix equation by $A^{-1}$ (when $c_n \neq 0$):
   $$A^{-1} = -\frac{1}{c_n}\left(A^{n-1} + c_1 A^{n-2} + \cdots + c_{n-1} I\right)$$
2. **Evaluating Higher Powers ($A^3, A^4, \dots$)**: Express $A^n$ in terms of lower powers of $A$ and $I$.

**Example**: For $A = \begin{bmatrix} 5 & 4 \\ 1 & 2 \end{bmatrix}$, characteristic equation is $\lambda^2 - 7\lambda + 6 = 0 \implies A^2 - 7A + 6I = 0$.
Multiplying by $A^{-1}$: $A - 7I + 6A^{-1} = 0 \implies A^{-1} = \frac{1}{6}(7I - A) = \frac{1}{6}\begin{bmatrix} 2 & -4 \\ -1 & 5 \end{bmatrix}$.

---

## 6. Diagonalization & Orthogonal Transformation

### A. Diagonalization of a Matrix
A square matrix $A$ ($n \times n$) is **diagonalizable** if it has $n$ linearly independent eigenvectors. Forming the **modal matrix** $P = \begin{bmatrix} X_1 & X_2 & \cdots & X_n \end{bmatrix}$:
$$P^{-1} A P = D = \operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n)$$
- **Application**: $A^k = P D^k P^{-1}$, where $D^k = \operatorname{diag}(\lambda_1^k, \lambda_2^k, \dots, \lambda_n^k)$.

### B. Orthogonal Transformation (Quadratic Forms)
A **Quadratic Form** $Q = X^T A X$ (where $A$ is real symmetric) can be reduced to **canonical form** (sum of squares only, no cross-product terms $x_i x_j$) via an **orthogonal transformation** $X = P Y$:
1. Find eigenvalues $\lambda_1, \lambda_2, \lambda_3$ and pairwise orthogonal eigenvectors of $A$.
2. **Normalize** each eigenvector ($\hat{X}_i = \frac{X_i}{|X_i|}$) to form the **orthogonal modal matrix** $P$ ($P^{-1} = P^T$).
3. Then $P^T A P = D \implies Q = Y^T D Y = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \lambda_3 y_3^2$.

- **Classification of Quadratic Form**:
  - *Positive Definite*: All $\lambda_i > 0$.
  - *Negative Definite*: All $\lambda_i < 0$.
  - *Positive Semi-Definite*: All $\lambda_i \ge 0$ (at least one $0$).
  - *Indefinite*: Both positive and negative eigenvalues.

---

## Quick Exam Revision Checklist

- **Rank-Nullity**: $\operatorname{rank}(A) + \operatorname{nullity}(A) = \text{number of columns } n$.
- **Consistency**: $\rho(A) = \rho([A \mid B]) = n$ (unique); $< n$ (infinite); $\rho(A) \neq \rho([A \mid B])$ (inconsistent).
- **Orthogonal Matrix**: $A^T = A^{-1}$, $|A| = \pm 1$.
- **Eigenvalues**: $\sum \lambda_i = \operatorname{tr}(A)$, $\prod \lambda_i = |A|$.
- **Cayley–Hamilton**: Matrix satisfies its own characteristic equation $\to$ fast $A^{-1}$ and $A^k$.
- **Diagonalization**: $P^{-1} A P = D$; for symmetric $A$, normalized eigenvectors give orthogonal $P$ ($P^T A P = D$).
