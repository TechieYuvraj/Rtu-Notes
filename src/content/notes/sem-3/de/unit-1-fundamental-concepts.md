---
title: "Unit 1: Fundamental Concepts"
subject: "DE"
semester: 3
year: 2
unitNumber: 1
description: "Complete RTU 3rd Sem (3CS3-04) DE Unit 1 notes: Number Systems & Inter-conversions, Sign-Magnitude & Fixed-Point Representation, 1's & 2's Complement Arithmetic, Binary Codes (BCD, Excess-3, Gray, ASCII), Basic & Universal Logic Gates, and Boolean Algebra Postulates & Theorems."
topics:
  - "Number Systems & Conversions"
  - "Signed, Fixed-Point & Complements"
  - "Binary Codes & Code Arithmetic"
  - "Basic & Universal Logic Gates"
  - "Boolean Algebra Postulates & Theorems"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Number Systems & Inter-conversions

A positional number system with **radix (base) $r$** uses $r$ distinct digits $\{0, 1, \dots, r-1\}$.

| Number System | Base ($r$) | Digits Used | Example |
| :--- | :---: | :--- | :--- |
| **Binary** | $2$ | $0, 1$ | $(1011.1)_2$ |
| **Octal** | $8$ | $0\text{-}7$ | $(73.4)_8$ |
| **Decimal** | $10$ | $0\text{-}9$ | $(125.75)_{10}$ |
| **Hexadecimal** | $16$ | $0\text{-}9, A(10)\text{-}F(15)$ | $(2A.F)_{16}$ |

### Conversion Rules
1. **Any Base $r \to$ Decimal**: Multiply each digit by $r^i$ (where $i$ is position relative to the radix point) and sum:
   $$(1011.1)_2 = 1\cdot2^3 + 0\cdot2^2 + 1\cdot2^1 + 1\cdot2^0 + 1\cdot2^{-1} = (11.5)_{10}$$
2. **Decimal $\to$ Any Base $r$**:
   - *Integer part*: Repeatedly divide by $r$ and read remainders **bottom-to-top**.
   - *Fractional part*: Repeatedly multiply by $r$ and read integer carries **top-to-bottom**.
3. **Binary $\leftrightarrow$ Octal**: Group bits in **3s** from the radix point ($8 = 2^3$).
4. **Binary $\leftrightarrow$ Hexadecimal**: Group bits in **4s** from the radix point ($16 = 2^4$).

---

## 2. Sign-Magnitude, Fixed-Point & Complement Notation

### Fixed-Point Representation
Numbers are stored with a **fixed number of integer bits and fractional bits** (an implicit radix point), offering fast hardware arithmetic at the cost of a smaller dynamic range than floating-point.

### Signed Binary Representations ($n$-bit)

| Representation | Range ($n$ bits) | Zero Representations | Key Rule |
| :--- | :--- | :---: | :--- |
| **Sign & Magnitude** | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | Two ($+0, -0$) | MSB $= 0$ ($+$) or $1$ ($-$); remaining $n-1$ bits give magnitude |
| **1's Complement** | $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$ | Two ($00\dots0, 11\dots1$) | Invert all bits of positive number; **add end-around carry** in addition |
| **2's Complement** | $-2^{n-1}$ to $+(2^{n-1}-1)$ | **Unique ($00\dots0$)** | $(\text{1's complement}) + 1$; **discard carry-out** |

### Complement Arithmetic
In general, for base $r$ and $n$ integer digits:
- **$(r - 1)$'s Complement**: $(r^n - 1) - N$ *(9's complement in decimal, 1's in binary)*.
- **$r$'s Complement**: $r^n - N = (r-1)\text{'s complement} + 1$ *(10's complement in decimal, 2's in binary)*.
- **Subtraction using $r$'s Complement ($A - B$)**: Compute $A + (r^n - B)$.
  - If **carry-out $= 1$**: Discard carry; result is positive.
  - If **carry-out $= 0$**: Result is negative; take $r$'s complement of the sum and attach a minus sign.
- **2's Complement Overflow**: Occurs when adding two numbers of the *same sign* produces a result of the *opposite sign* ($\text{Carry into MSB} \ne \text{Carry out of MSB}$).

---

## 3. Binary Codes, Code Arithmetic & Inter-conversion

### Classification of Binary Codes
1. **Weighted Codes**: Each bit position has a fixed weight.
   - **BCD (8421)**: Each decimal digit ($0\text{-}9$) is represented by its 4-bit binary equivalent ($1010\text{-}1111$ are invalid).
   - **2421 & 5211 Codes**: Weighted self-complementing codes (9's complement = bitwise 1's complement).
2. **Non-Weighted Codes**:
   - **Excess-3 (XS-3)**: Obtained by adding $3$ ($0011_2$) to each 8421 BCD digit. It is **self-complementing** (9's complement of decimal digit = 1's complement of XS-3 code).
   - **Gray Code**: **Unit-distance (cyclic) code** where successive numbers differ in **only 1 bit**, minimizing switching/encoder errors.
3. **Alphanumeric & Error-Detecting Codes**:
   - **ASCII**: 7-bit (128 characters) standard code for text.
   - **Parity Bit**: Adds 1 extra bit so the total number of `1`s is even (even parity) or odd (odd parity) for single-bit error detection.

### Code Inter-conversions
- **Binary ($B_{n-1}\dots B_0$) $\to$ Gray ($G_{n-1}\dots G_0$)**:
  $$G_{n-1} = B_{n-1}, \quad G_i = B_{i+1} \oplus B_i \quad (i < n-1)$$
- **Gray $\to$ Binary**:
  $$B_{n-1} = G_{n-1}, \quad B_i = B_{i+1} \oplus G_i \quad (i < n-1)$$

### Arithmetic in BCD & Excess-3
- **BCD Addition**: Add two 4-bit BCD digits in binary. If the 4-bit sum is **$> 9$ ($1001_2$)** OR produces a **carry-out ($C = 1$)**, **add $0110_2$ ($6$)** to correct the result and propagate the carry to the next decimal digit.
- **Excess-3 Addition**: Add two XS-3 digits in binary. If there is **no carry-out**, subtract $0011_2$ ($3$); if there **is a carry-out**, add $0011_2$ ($3$).

---

## 4. Basic & Universal Logic Gates

| Gate | Expression | Truth Table Output ($A,B = 00, 01, 10, 11$) | Key Property |
| :--- | :--- | :---: | :--- |
| **AND** | $Y = A \cdot B$ | $0, 0, 0, 1$ | High only when all inputs are High |
| **OR** | $Y = A + B$ | $0, 1, 1, 1$ | High when at least one input is High |
| **NOT** | $Y = \overline{A}$ | $1$ (for $0$), $0$ (for $1$) | Inverts input |
| **NAND** | $Y = \overline{A \cdot B}$ | $1, 1, 1, 0$ | **Universal Gate** |
| **NOR** | $Y = \overline{A + B}$ | $1, 0, 0, 0$ | **Universal Gate** |
| **XOR** | $Y = A \oplus B = \overline{A}B + A\overline{B}$ | $0, 1, 1, 0$ | High when inputs **differ** (inequality detector) |
| **XNOR** | $Y = \overline{A \oplus B} = AB + \overline{A}\overline{B}$ | $1, 0, 0, 1$ | High when inputs are **equal** (equivalence gate) |

*(**Universal Gates**: Any Boolean function or basic gate—NOT, AND, OR—can be implemented using **only NAND** gates or **only NOR** gates.)*

---

## 5. Boolean Algebra: Features, Postulates & Theorems

### Features & Huntington's Postulates
Boolean algebra operates on two-valued logic variables $B = \{0, 1\}$ with operators AND ($\cdot$), OR ($+$), and NOT ($\overline{\phantom{a}}$).

1. **Closure**: $A + B \in B$ and $A \cdot B \in B$.
2. **Identity**: $A + 0 = A$ (additive identity $0$), $\;A \cdot 1 = A$ (multiplicative identity $1$).
3. **Commutative**: $A + B = B + A$, $\;A \cdot B = B \cdot A$.
4. **Distributive**: $A \cdot (B + C) = A \cdot B + A \cdot C$, $\;A + (B \cdot C) = (A + B)(A + C)$.
5. **Complement**: $A + \overline{A} = 1$, $\;A \cdot \overline{A} = 0$.

### Principle of Duality
Every valid Boolean identity remains valid if we interchange **$+ \leftrightarrow \cdot$** and **$0 \leftrightarrow 1$** (keeping variables and complements unchanged).

### Essential Theorems of Boolean Algebra

| Theorem | Form 1 | Dual Form |
| :--- | :--- | :--- |
| **Idempotent** | $A + A = A$ | $A \cdot A = A$ |
| **Null / Dominance** | $A + 1 = 1$ | $A \cdot 0 = 0$ |
| **Involution** | $\overline{\overline{A}} = A$ | — |
| **Absorption** | $A + AB = A$ | $A(A + B) = A$ |
| **Redundancy / Elimination** | $A + \overline{A}B = A + B$ | $A(\overline{A} + B) = AB$ |
| **Consensus Theorem** | $AB + \overline{A}C + BC = AB + \overline{A}C$ | $(A+B)(\overline{A}+C)(B+C) = (A+B)(\overline{A}+C)$ |
| **De Morgan's Laws** | $\overline{A + B} = \overline{A} \cdot \overline{B}$ | $\overline{A \cdot B} = \overline{A} + \overline{B}$ |

---

## Important RTU Exam Questions

1. Perform number system conversions between Decimal, Binary, Octal, and Hexadecimal (including fractional parts).
2. Perform subtraction using **1's complement** and **2's complement** arithmetic. Compare Sign-Magnitude, 1's Complement, and 2's Complement representations.
3. Explain **BCD, Excess-3, and Gray codes**. Convert Binary to Gray code and perform **BCD addition** (e.g., $68 + 47$ in BCD).
4. Why are **NAND and NOR** called **Universal Gates**? Realize AND, OR, NOT, and XOR gates using NAND gates only.
5. State **Huntington's Postulates** and the **Principle of Duality**.
6. State and prove **De Morgan's Laws**, **Absorption Law**, and **Consensus Theorem** using Boolean algebra / truth tables.
