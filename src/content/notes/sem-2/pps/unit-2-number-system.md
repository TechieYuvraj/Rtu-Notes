---
title: "Unit 2: Number System"
subject: "PPS"
semester: 2
year: 1
unitNumber: 2
description: "Complete RTU 1st Year (1FY3-06/2FY3-06) Programming for Problem Solving Unit 2 notes: Data Representations, Radix r Systems (Binary, Octal, Decimal, Hexadecimal), Base Conversions, r's and (r-1)'s Complements, Binary Addition & Subtraction, and Alphabet Representations (ASCII, EBCDIC, Unicode)."
topics:
  - "Data Representations & Concept of Radix (r)"
  - "Binary, Octal, Decimal & Hexadecimal Systems"
  - "Conversion from Radix r1 to r2"
  - "r's and (r-1)'s Complements"
  - "Binary Addition & Binary Subtraction"
  - "Representation of Alphabets (ASCII, EBCDIC, Unicode)"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Data Representations & Concept of Radix ($r$)

Digital computers represent all data (numbers, characters, images, instructions) in **binary** using two voltage states (`0` and `1`).

### Positional Number System
In a positional number system with **radix (base) $r$**, there are $r$ distinct digits $\{0, 1, \dots, r-1\}$. A number with $n$ integer digits and $m$ fractional digits:
$$(d_{n-1}d_{n-2}\dots d_1 d_0 . d_{-1} d_{-2}\dots d_{-m})_r$$
has the decimal value:
$$V = \sum_{i=-m}^{n-1} d_i \cdot r^i$$

### Special Cases: $r = 2, 8, 10, 16$

| Number System | Radix ($r$) | Valid Digits | Example |
| :--- | :---: | :--- | :--- |
| **Binary** | $2$ | $0, 1$ | $(1011.01)_2$ |
| **Octal** | $8$ | $0, 1, 2, 3, 4, 5, 6, 7$ | $(73.4)_8$ |
| **Decimal** | $10$ | $0, 1, 2, 3, 4, 5, 6, 7, 8, 9$ | $(259.75)_{10}$ |
| **Hexadecimal** | $16$ | $0-9, A(10), B(11), C(12), D(13), E(14), F(15)$ | $(2F.A)_{16}$ |

### Quick Equivalence Table ($0$ to $15$)

| Decimal | Binary (4-bit) | Octal | Hex | Decimal | Binary (4-bit) | Octal | Hex |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $0$ | `0000` | $0$ | `0` | $8$ | `1000` | $10$ | `8` |
| $1$ | `0001` | $1$ | `1` | $9$ | `1001` | $11$ | `9` |
| $2$ | `0010` | $2$ | `2` | $10$ | `1010` | $12$ | `A` |
| $3$ | `0011` | $3$ | `3` | $11$ | `1011` | $13$ | `B` |
| $4$ | `0100` | $4$ | `4` | $12$ | `1100` | $14$ | `C` |
| $5$ | `0101` | $5$ | `5` | $13$ | `1101` | $15$ | `D` |
| $6$ | `0110` | $6$ | `6` | $14$ | `1110` | $16$ | `E` |
| $7$ | `0111` | $7$ | `7` | $15$ | `1111` | $17$ | `F` |

---

## 2. Conversion from Radix $r_1$ to Radix $r_2$

### A. Any Radix $r \to$ Decimal ($10$)
Multiply each digit by $r^i$ (where $i$ is its position relative to the radix point) and sum:
- **Example**: Convert $(1101.101)_2$ to decimal:
  $$1\times 2^3 + 1\times 2^2 + 0\times 2^1 + 1\times 2^0 + 1\times 2^{-1} + 0\times 2^{-2} + 1\times 2^{-3} = 8 + 4 + 0 + 1 + 0.5 + 0 + 0.125 = (13.625)_{10}$$
- **Example**: Convert $(2A.8)_{16}$ to decimal:
  $$2\times 16^1 + 10\times 16^0 + 8\times 16^{-1} = 32 + 10 + 0.5 = (42.5)_{10}$$

### B. Decimal ($10$) $\to$ Any Radix $r$
1. **Integer part**: Repeatedly divide by $r$ and record remainders; read remainders **bottom-to-top** (MSB to LSB).
2. **Fractional part**: Repeatedly multiply by $r$ and record the integer carry; read carries **top-to-bottom**.
- **Example**: Convert $(25.625)_{10}$ to binary ($r = 2$):
  - Integer $25$: $25 \div 2 = 12$ R $1$; $12 \div 2 = 6$ R $0$; $6 \div 2 = 3$ R $0$; $3 \div 2 = 1$ R $1$; $1 \div 2 = 0$ R $1 \implies (11001)_2$.
  - Fraction $0.625$: $0.625 \times 2 = \mathbf{1}.25$; $0.25 \times 2 = \mathbf{0}.50$; $0.50 \times 2 = \mathbf{1}.00 \implies (.101)_2$.
  - Result: $(25.625)_{10} = (11001.101)_2$.

### C. Direct Shortcuts (Power-of-2 Bases)
- **Binary $\leftrightarrow$ Octal ($8 = 2^3$)**: Group bits in **3s** from the binary point (pad with `0`s if needed).
  - $(101110.11)_2 = (\underline{101}\,\underline{110}\,.\,\underline{110})_2 = (56.6)_8$.
- **Binary $\leftrightarrow$ Hexadecimal ($16 = 2^4$)**: Group bits in **4s** from the binary point.
  - $(101110.11)_2 = (\underline{0010}\,\underline{1110}\,.\,\underline{1100})_2 = (2E.C)_{16}$.

### D. General Conversion ($r_1 \to r_2$)
Convert $r_1 \to \text{Decimal} \to r_2$ (or $r_1 \to \text{Binary} \to r_2$ when both $r_1, r_2 \in \{2, 4, 8, 16\}$).
- **Example**: $(37)_8 \to (\text{?})_{16}$:
  $$(37)_8 \to (011\,111)_2 = (0001\,1111)_2 = (1F)_{16}$$

---

## 3. $r$'s and $(r - 1)$'s Complements

Complements simplify subtraction and allow computers to represent negative numbers using addition hardware. For an $n$-digit integer $N$ in base $r$:

1. **$(r - 1)$'s Complement (Diminished Radix Complement)**:
   $$N_{r-1}' = (r^n - 1) - N$$
   *(Subtract each digit of $N$ from $r - 1$.)*
   - **1's Complement ($r = 2$)**: Flip every bit (`0` $\leftrightarrow$ `1`). Example: 1's complement of `10110` is `01001`.
   - **9's Complement ($r = 10$)**: Subtract each digit from $9$. Example: 9's complement of `374` is `999 - 374 = 625`.

2. **$r$'s Complement (Radix Complement)**:
   $$N_r' = r^n - N = \left[(r - 1)\text{'s complement of } N\right] + 1$$
   - **2's Complement ($r = 2$)**: Take 1's complement and add `1` to LSB (shortcut: copy bits from right up to and including the first `1`, then flip all remaining bits to the left).
     - Example: 2's complement of `10110` $= \text{`01001`} + 1 = \text{`01010`}$.
   - **10's Complement ($r = 10$)**: Take 9's complement and add $1$.
     - Example: 10's complement of `374` $= 625 + 1 = 626$.

### Signed Binary Representations ($n$ bits)
- **Sign-Magnitude**: MSB is sign (`0` = $+$, `1` = $-$); range $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$. Has two zeros ($+0, -0$).
- **1's Complement**: Negative numbers are 1's complement of positive; range $-(2^{n-1}-1)$ to $+(2^{n-1}-1)$. Has two zeros.
- **2's Complement (Standard in modern CPUs)**: Negative numbers are 2's complement of positive; **unique zero**; range $-2^{n-1}$ to $+(2^{n-1}-1)$ (for 8-bit: $-128$ to $+127$).

---

## 4. Binary Addition & Binary Subtraction

### Binary Addition Rules
| $A$ | $B$ | Sum | Carry |
| :---: | :---: | :---: | :---: |
| $0$ | $0$ | $0$ | $0$ |
| $0$ | $1$ | $1$ | $0$ |
| $1$ | $0$ | $1$ | $0$ |
| $1$ | $1$ | $0$ | $1$ |

*(Note: $1 + 1 + 1 = 11_2$, i.e., Sum $= 1$, Carry $= 1$.)*
- **Example**: `1011` ($11$) $+$ `0110` ($6$) $=$ `10001` ($17$).

### Binary Subtraction
**Method 1: Direct Borrow Method** ($0 - 1 = 1$ with borrow $1$ from next higher bit):
- `1101` ($13$) $-$ `0110` ($6$) $=$ `0111` ($7$).

**Method 2: Subtraction using 2's Complement ($A - B = A + \text{2's comp}(B)$)**
1. Equalize bit-widths of $A$ and $B$.
2. Find 2's complement of subtrahend $B$ and add to $A$.
3. **If end-carry $= 1$**: Discard the carry; the remaining bits give the **positive** result.
4. **If end-carry $= 0$**: The result is **negative** in 2's complement form; take its 2's complement and prefix a minus sign (`-`).

- **Example ($A > B$): $13 - 6$ (`1101 - 0110`)**:
  - 2's complement of `0110` is `1010`.
  - `1101 + 1010 = 1 0111`. End-carry $= 1$ (discard) $\implies$ **`0111` ($+7$)**.
- **Example ($A < B$): $6 - 13$ (`0110 - 1101`)**:
  - 2's complement of `1101` is `0011`.
  - `0110 + 0011 = 1001`. End-carry $= 0$ $\implies$ negative; 2's comp of `1001` is `0111` $\implies$ **`-0111` ($-7$)**.

**Method 3: Subtraction using 1's Complement ($A - B = A + \text{1's comp}(B)$)**
- **If end-carry $= 1$**: Add the end-around carry to the LSB to get the positive result.
- **If end-carry $= 0$**: Result is negative; take 1's complement and prefix `-`.

---

## 5. Representation of Alphabets (Character Encoding)

Computers store letters, digits, and punctuation as binary integer codes using standardized character encodings:

1. **ASCII (American Standard Code for Information Interchange)**:
   - Standard **7-bit** code representing $2^7 = 128$ characters ($0-127$), usually stored in an 8-bit byte (Extended ASCII uses 8 bits for $256$ characters).
   - **Key ASCII Ranges**:
     - Control characters: $0-31$ and $127$
     - Digits `'0'`–`'9'`: $48-57$ (`0x30`–`0x39`)
     - Uppercase `'A'`–`'Z'`: $65-90$ (`0x41`–`0x5A`)
     - Lowercase `'a'`–`'z'`: $97-122$ (`0x61`–`0x7A`)
   - *(Notice `'a' - 'A' = 32` — toggling bit 5 converts between uppercase and lowercase.)*

2. **EBCDIC (Extended Binary Coded Decimal Interchange Code)**:
   - **8-bit** character encoding developed by IBM for mainframes, supporting $2^8 = 256$ characters.

3. **Unicode (UTF-8, UTF-16, UTF-32)**:
   - Universal character standard supporting **over $1.1\text{ million}$ code points** across all world languages, mathematical symbols, and emojis.
   - **UTF-8** is variable-length ($1$ to $4$ bytes) and **backward-compatible with 7-bit ASCII** (dominant on the web and modern OSes).
