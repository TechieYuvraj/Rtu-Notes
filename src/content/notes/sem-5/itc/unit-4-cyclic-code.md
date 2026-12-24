---
title: "Unit 4: Cyclic Code"
subject: "ITC"
semester: 5
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (6IT5-11) Information Theory & Coding Unit 4 notes: Code Algebra, Galois Fields (GF(2) & GF(2^m)), Polynomial Operations, Generator Polynomial g(x), Parity-Check Polynomial h(x), Systematic & Non-Systematic Encoding, and Cyclic Encoder & Syndrome Decoder Circuits."
topics:
  - "Code Algebra & Galois Fields (GF)"
  - "Polynomial Operations over GF(2)"
  - "Generator Polynomial g(x) & Encoding"
  - "Parity-Check Polynomial h(x)"
  - "Cyclic Encoder & Syndrome Decoder Circuits"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Code Algebra & Basic Properties of Galois Fields ($GF$)

A **cyclic code** is a linear block code with an additional algebraic structure: **any cyclic shift of a valid codeword is also a valid codeword**.
- If $\mathbf{c} = (c_0, c_1, \dots, c_{n-1})$ is a codeword, its $i$-step right cyclic shift $\mathbf{c}^{(i)} = (c_{n-i}, \dots, c_{n-1}, c_0, \dots, c_{n-i-1})$ is also in the code.
- **Polynomial Representation**: Each $n$-bit vector $\mathbf{c}$ corresponds to a polynomial of degree $\le n - 1$ over $GF(2)$:
  $$c(x) = c_0 + c_1 x + c_2 x^2 + \dots + c_{n-1} x^{n-1}$$
  A right cyclic shift by $i$ positions corresponds to multiplying by $x^i$ modulo $(x^n + 1)$:
  $$c^{(i)}(x) = x^i c(x) \bmod (x^n + 1)$$

### Galois Fields ($GF$)
A **Galois Field** $GF(q)$ is a **finite field** containing $q = p^m$ elements (where $p$ is prime and $m \ge 1$) closed under addition and multiplication:
1. **Closure & Associativity** under $+$ and $\times$.
2. **Additive Identity ($0$)** and **Multiplicative Identity ($1$)**.
3. **Additive Inverse ($-a$)** for every $a$, and **Multiplicative Inverse ($a^{-1}$)** for every $a \ne 0$.
4. **Commutativity** and **Distributivity** ($a(b + c) = ab + ac$).

- **$GF(2)$ (Binary Field)**: Elements $\{0, 1\}$, addition $=$ XOR ($\oplus$, so $+1 \equiv -1$), multiplication $=$ AND.
- **Extension Field $GF(2^m)$**: Constructed using an **irreducible / primitive polynomial** $p(x)$ of degree $m$ over $GF(2)$ (e.g., $GF(2^3)$ with $p(x) = x^3 + x + 1$, where $\alpha^3 = \alpha + 1$ generates all $7$ non-zero elements $\alpha^0, \alpha^1, \dots, \alpha^6$).

---

## 2. Polynomial Operations over Galois Fields

Over $GF(2)$, polynomial coefficients belong to $\{0, 1\}$:
- **Addition & Subtraction (Identical)**: Add/subtract coefficients modulo $2$ (XOR). Example:
  $$(x^3 + x^2 + 1) + (x^2 + x + 1) = x^3 + x$$
- **Multiplication**: Standard polynomial expansion with modulo-2 coefficient reduction. Example:
  $$(x + 1)(x^2 + x + 1) = x^3 + 2x^2 + 2x + 1 \equiv x^3 + 1 \pmod 2$$
- **Division (Euclidean Algorithm)**: Dividing $a(x)$ by $g(x)$ yields unique quotient $q(x)$ and remainder $r(x)$ with $\deg r(x) < \deg g(x)$:
  $$a(x) = q(x)g(x) + r(x)$$

---

## 3. Generating Cyclic Code by Generator Polynomial $g(x)$

### Fundamental Theorem of Cyclic Codes
In an $(n, k)$ binary cyclic code $C$:
1. There exists a unique non-zero polynomial of minimum degree $r = n - k$, called the **Generator Polynomial $g(x)$**:
   $$g(x) = 1 + g_1 x + g_2 x^2 + \dots + g_{n-k-1} x^{n-k-1} + x^{n-k}$$
2. Every valid codeword polynomial $c(x)$ is a **multiple of $g(x)$**.
3. $g(x)$ must be a **factor of $x^n + 1$**:
   $$x^n + 1 = g(x)\,h(x)$$

### Encoding Methods
Let the $k$-bit message polynomial be $m(x) = m_0 + m_1 x + \dots + m_{k-1} x^{k-1}$.

1. **Non-Systematic Encoding**:
   $$c(x) = m(x) \cdot g(x)$$

2. **Systematic Encoding** (Message bits appear intact in the upper $k$ positions):
   - **Step 1**: Multiply $m(x)$ by $x^{n-k}$ (shifts message left by $n - k$ bits).
   - **Step 2**: Divide $x^{n-k} m(x)$ by $g(x)$ to obtain the parity remainder $b(x)$ ($\deg b(x) < n - k$):
     $$b(x) = \text{Rem}\left[\frac{x^{n-k} m(x)}{g(x)}\right]$$
   - **Step 3**: Form the systematic codeword polynomial:
     $$c(x) = b(x) + x^{n-k} m(x)$$
     *(Since $x^{n-k} m(x) = q(x)g(x) + b(x)$, adding $b(x)$ mod 2 gives $c(x) = q(x)g(x)$, which is divisible by $g(x)$!)*

---

## 4. Parity-Check Polynomial $h(x)$

The **Parity-Check Polynomial $h(x)$** of degree $k$ is defined by:
$$h(x) = \frac{x^n + 1}{g(x)} = h_0 + h_1 x + \dots + h_k x^k$$
- **Orthogonality Property**: Since $c(x) = m(x)g(x)$:
  $$c(x)\,h(x) = m(x)\,g(x)\,h(x) = m(x)(x^n + 1) \equiv 0 \pmod{x^n + 1}$$
- **Dual Code**: The reciprocal polynomial $h^*(x) = x^k h(x^{-1})$ generates the $(n, n-k)$ **dual cyclic code**, and its cyclic shifts form the rows of the parity-check matrix $H$.

---

## 5. Encoder & Decoder for Cyclic Codes

### Systematic $(n, k)$ Cyclic Encoder (LFSR Division Circuit)
```text
Message m(x) ----+----------------------------------------->(+)---> Output c(x)
                 |                                           ^
                 v                                           | (Switch: Gate B)
             [Gate A] -->(+)-->[ r0 ]-->(+)-->[ r1 ]--> ... -->[ r_{n-k-1} ]
                          ^              ^                         |
                          |---- g1 ------|----- g_{n-k-1} <--------+
```
**Operation**:
1. **First $k$ clock cycles** (*Gate A ON, Gate B at message*): Message bits enter both the output channel and the $(n-k)$-stage LFSR feedback loop. After $k$ shifts, the registers hold the parity remainder $b(x)$.
2. **Next $n - k$ clock cycles** (*Gate A OFF, Gate B at registers*): Feedback is disabled and the $n - k$ parity bits are shifted out to complete the $n$-bit codeword.

### Cyclic Decoder (Syndrome Calculator & Meggitt Decoder)
Given received polynomial $r(x) = c(x) + e(x)$:
1. **Syndrome Calculation**: Shift $r(x)$ into an $(n-k)$-stage LFSR division circuit dividing by $g(x)$:
   $$s(x) = \text{Rem}\left[\frac{r(x)}{g(x)}\right] = \text{Rem}\left[\frac{e(x)}{g(x)}\right]$$
   - If $s(x) = 0$: No error detected.
   - If $s(x) \ne 0$: Error detected.
2. **Meggitt Error-Trapping Decoder**: Because of cyclic symmetry, the syndrome of a cyclically shifted error is the cyclic shift of the syndrome. As $r(x)$ is shifted out bit-by-bit, whenever the syndrome register matches the syndrome of an error at the highest bit position $x^{n-1}$ (e.g., $s(x) = \text{Rem}[x^{n-1}/g(x)]$), the decoder outputs a `1` to flip (correct) that bit and resets the syndrome.

---

## 6. Worked Numerical Example: $(7, 4)$ Cyclic Code

For $n = 7, k = 4, n - k = 3$, factor $x^7 + 1$ over $GF(2)$:
$$x^7 + 1 = (1 + x)(1 + x + x^3)(1 + x^2 + x^3)$$
Choose $g(x) = 1 + x + x^3$ ($\deg = 3 = n - k$). Then:
$$h(x) = \frac{x^7 + 1}{g(x)} = (1 + x)(1 + x^2 + x^3) = 1 + x + x^2 + x^4$$

**Encode message $\mathbf{m} = (1, 0, 1, 1)$ i.e., $m(x) = 1 + x^2 + x^3$ systematically**:
1. $x^{n-k} m(x) = x^3(1 + x^2 + x^3) = x^3 + x^5 + x^6$.
2. Divide $x^6 + x^5 + x^3$ by $g(x) = x^3 + x + 1$ (mod 2):
   - $(x^3 + x + 1)(x^3) = x^6 + x^4 + x^3 \implies \text{rem}_1 = x^5 + x^4$
   - $(x^3 + x + 1)(x^2) = x^5 + x^3 + x^2 \implies \text{rem}_2 = x^4 + x^3 + x^2$
   - $(x^3 + x + 1)(x) = x^4 + x^2 + x \implies \text{rem}_3 = x^3 + x$
   - $(x^3 + x + 1)(1) = x^3 + x + 1 \implies \text{rem}_4 = \mathbf{1}$
   - Remainder: $b(x) = 1 \implies (1, 0, 0)$.
3. **Systematic Codeword**:
   $$c(x) = b(x) + x^3 m(x) = 1 + x^3 + x^5 + x^6 \implies \mathbf{c} = (1, 0, 0, 1, 0, 1, 1)$$
4. **Verification**: $c(x) = (x^3 + x^2 + x + 1)(x^3 + x + 1) \equiv 0 \pmod{g(x)}$, so syndrome $s(x) = 0$.
