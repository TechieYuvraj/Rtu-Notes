---
title: "Unit 2: Minimization Techniques and Logic Gates"
subject: "DE"
semester: 3
year: 2
unitNumber: 2
description: "Complete RTU 3rd Sem (3CS3-04) DE Unit 2 notes: Principle of Duality, Algebraic Minimization, Minterms & Maxterms, Canonical & Minimal SOP and POS Forms, Karnaugh Map (K-Map) Minimization, Don't Care Conditions, and Quine-McCluskey Tabulation Method."
topics:
  - "Principle of Duality & Algebraic Minimization"
  - "Minterms, Maxterms, SOP & POS"
  - "Karnaugh Map (K-Map) Minimization"
  - "Don't Care Conditions"
  - "Quine-McCluskey Method"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Principle of Duality & Algebraic Minimization

- **Principle of Duality**: From any valid Boolean expression, its **dual** is obtained by interchanging:
  - OR ($+$) $\leftrightarrow$ AND ($\cdot$)
  - Identity elements $0 \leftrightarrow 1$
  - *(Variables and their complements remain unchanged.)*
  - *Example*: Dual of $A + \overline{A}B = A + B$ is $A(\overline{A} + B) = AB$.
- **Self-Dual Function**: A function $F$ is self-dual if $F = F^{\text{dual}}$ (for $n$ variables, it must have $2^{n-1}$ minterms with no mutually complementary pair $(m_i, m_{2^n-1-i})$ both present).
- **Algebraic Minimization**: Reduces gate count and literal count using Boolean laws (Absorption, Consensus, De Morgan's, Distributivity). While exact, algebraic reduction lacks a systematic guarantee of minimality for complex functions—motivating K-Maps and Quine–McCluskey.

---

## 2. Minterms, Maxterms, SOP & POS

For $n$ Boolean variables, there are $2^n$ possible input combinations.

| Concept | Minterm ($m_i$) | Maxterm ($M_i$) |
| :--- | :--- | :--- |
| **Form** | **Product (AND)** term containing all $n$ variables | **Sum (OR)** term containing all $n$ variables |
| **Variable Rule** | `1` $\to$ uncomplemented ($A$); `0` $\to$ complemented ($\overline{A}$) | `0` $\to$ uncomplemented ($A$); `1` $\to$ complemented ($\overline{A}$) |
| **Value** | Equals `1` for **exactly one** row $i$ | Equals `0` for **exactly one** row $i$ |
| **Example ($n=3, i=5 = 101_2$)** | $m_5 = A\overline{B}C$ | $M_5 = \overline{A} + B + \overline{C}$ |
| **Relation** | $\overline{m_i} = M_i$ | $\overline{M_i} = m_i$ |

### Canonical vs. Minimal Forms
- **Sum of Products (SOP)**: ORing of AND terms, e.g., $F = AB + \overline{B}C$.
  - **Canonical (Standard) SOP**: Sum of minterms, e.g., $F(A,B,C) = \sum m(1, 3, 5, 7)$.
  - Implemented as **2-level AND–OR** or **NAND–NAND** circuit.
- **Product of Sums (POS)**: ANDing of OR terms, e.g., $F = (A+B)(\overline{B}+C)$.
  - **Canonical (Standard) POS**: Product of maxterms, e.g., $F(A,B,C) = \prod M(0, 2, 4, 6)$.
  - Implemented as **2-level OR–AND** or **NOR–NOR** circuit.

**SOP $\leftrightarrow$ POS Conversion**:
$$F = \sum m(1, 3, 5, 7) \iff F = \prod M(0, 2, 4, 6)$$
*(Maxterm indices are simply the complement of the minterm indices in $\{0, \dots, 2^n - 1\}$.)*

---

## 3. Karnaugh Map (K-Map) Minimization

A **K-Map** is a graphical truth table arranged in **Gray code order** ($00, 01, 11, 10$) so that **adjacent cells** (horizontally, vertically, and wrapping around edges) differ by **exactly 1 bit**.

### 4-Variable K-Map Cell Layout ($F(A, B, C, D)$)

| $AB \backslash CD$ | $00$ ($\overline{C}\overline{D}$) | $01$ ($\overline{C}D$) | $11$ ($CD$) | $10$ ($C\overline{D}$) |
| :---: | :---: | :---: | :---: | :---: |
| **$00$ ($\overline{A}\overline{B}$)** | $m_0$ | $m_1$ | $m_3$ | $m_2$ |
| **$01$ ($\overline{A}B$)** | $m_4$ | $m_5$ | $m_7$ | $m_6$ |
| **$11$ ($AB$)** | $m_{12}$ | $m_{13}$ | $m_{15}$ | $m_{14}$ |
| **$10$ ($A\overline{B}$)** | $m_8$ | $m_9$ | $m_{11}$ | $m_{10}$ |

### K-Map Grouping Rules (for Minimal SOP)
1. Group `1`s in powers of 2: **$16, 8, 4, 2, 1$** (eliminating $4, 3, 2, 1, 0$ variables respectively).
2. Make every group **as large as possible**; opposite edges and four corners wrap around.
3. Every `1` must be covered at least once; overlapping is allowed if it yields larger groups.
4. **Prime Implicant (PI)**: A maximal group of `1`s that cannot be combined into a larger power-of-2 group.
5. **Essential Prime Implicant (EPI)**: A PI that covers at least one `1` not covered by any other PI (must be included in the final expression).
6. *(For **Minimal POS**: group `0`s instead of `1`s, and write sum terms using maxterm convention, OR group `1`s to get $\overline{F}$ and apply De Morgan's Law.)*

---

## 4. Don't Care Conditions ($d$ / $X$)

In many circuits (e.g., 4-bit BCD where inputs $1010\text{–}1111$ never occur), certain output values do not matter and are marked as **Don't Care ($d$ or $X$)**.

- **In SOP minimization**: Treat $d$ as `1` **only if** it helps form a larger group of `1`s; otherwise treat it as `0`.
- **In POS minimization**: Treat $d$ as `0` **only if** it helps form a larger group of `0`s; otherwise treat it as `1`.
- **Never** form a group consisting solely of don't cares.

*Example*: Simplify $F(A,B,C,D) = \sum m(1, 3, 7, 11, 15) + d(0, 2, 5)$:
- Combining $m_1, m_3, m_7, m_{15}, m_{11}$ with $d(0, 2, 5)$:
  - Group $\{m_0, m_1, m_2, m_3\} \implies \overline{A}\overline{B}$ (uses $d_0, d_2$)
  - Group $\{m_3, m_7, m_{15}, m_{11}\} \implies CD$
  - Minimal SOP: **$F = \overline{A}\overline{B} + CD$** (note $d_5$ is left unused).

---

## 5. Quine–McCluskey (Tabulation) Method

When the number of variables exceeds $4$ (or for automated CAD synthesis), K-Maps become impractical. The **Quine–McCluskey method** is a systematic two-phase tabular algorithm that guarantees a minimal expression.

### Step-by-Step Procedure
1. **Group by Ones Count**: Convert all minterms and don't cares to binary and group them by the number of `1`s in their binary representation.
2. **Iterative Pairwise Combination**: Compare adjacent groups; if two terms differ in **exactly one bit position**, combine them by replacing that bit with `-` (dash) and mark both source terms with a tick ($\checkmark$). Repeat on the newly formed column until no more combinations are possible.
3. **Collect Prime Implicants (PIs)**: All **unticked** terms across all columns are Prime Implicants.
4. **Prime Implicant (PI) Chart**:
   - Rows = Prime Implicants; Columns = **required minterms only** (*exclude don't cares!*).
   - Mark `X` under each minterm covered by a PI.
5. **Select Essential Prime Implicants (EPIs)**:
   - Any column with **only one `X`** identifies an **Essential PI** (must be selected).
   - Remove EPI rows and all columns they cover; select the fewest remaining PIs to cover any leftover minterms.

### Worked Example
Minimize $F(A,B,C,D) = \sum m(0, 1, 2, 8, 10, 11, 14, 15)$:
- **Phase 1 (Finding PIs)**:
  - $m(0,1)$: `000-` ($\overline{A}\overline{B}\overline{C}$)
  - $m(0,2,8,10)$: `-0-0` ($\overline{B}\overline{D}$)
  - $m(10,11,14,15)$: `1-1-` ($AC$)
  - All three are unticked PIs: $P_1 = \overline{A}\overline{B}\overline{C}$, $P_2 = \overline{B}\overline{D}$, $P_3 = AC$.
- **Phase 2 (PI Chart)**:
  - $P_1$ is the only PI covering $m_1$ $\implies$ **EPI**.
  - $P_2$ is the only PI covering $m_0, m_2, m_8$ $\implies$ **EPI**.
  - $P_3$ is the only PI covering $m_{11}, m_{14}, m_{15}$ $\implies$ **EPI**.
- **Minimal SOP**: **$F = \overline{A}\overline{B}\overline{C} + \overline{B}\overline{D} + AC$**.

---

## Important RTU Exam Questions

1. State the **Principle of Duality** and distinguish between **Canonical (Standard) SOP/POS** and **Minimal SOP/POS** forms.
2. Convert $F(A,B,C) = A + \overline{B}C$ into Canonical SOP and Canonical POS forms.
3. Minimize a 4-variable Boolean function using **K-Map** with **Don't Care conditions** in both SOP and POS forms, and implement it using **NAND-only** or **NOR-only** gates.
4. Explain **Prime Implicants** and **Essential Prime Implicants** with an example.
5. Minimize $F(A,B,C,D) = \sum m(0, 1, 3, 7, 8, 9, 11, 15)$ (or similar 4/5-variable function) using the **Quine–McCluskey Tabulation Method**.
