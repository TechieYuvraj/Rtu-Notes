---
title: "Unit 4: Combinational Circuits"
subject: "DE"
semester: 3
year: 2
unitNumber: 4
description: "Complete RTU 3rd Sem (3CS3-04) DE Unit 4 notes: Combinational Logic Design, Half & Full Adders, Carry Look-Ahead Adder, Half & Full Subtractors, BCD Adder, Encoders, Priority Encoders, Decoders, BCD to 7-Segment Decoder, Multiplexers (MUX), and Demultiplexers (DEMUX)."
topics:
  - "Combinational Design & Adders"
  - "Subtractors & Adder-Subtractor"
  - "BCD Adder"
  - "Encoders, Decoders & 7-Segment"
  - "Multiplexers & Demultiplexers"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Combinational Logic Circuit Design

A **Combinational Circuit** is a memoryless digital circuit whose outputs at any instant depend **only on the present combination of inputs** (unlike sequential circuits, which use feedback/memory).

**Standard 4-Step Design Procedure**:
1. Identify the number of inputs and outputs from the problem statement.
2. Construct the **Truth Table** relating all input combinations to outputs.
3. Simplify each output Boolean function using **K-Maps** or algebraic reduction.
4. Draw the **logic gate diagram** and verify.

---

## 2. Adders (Half, Full & Carry Look-Ahead)

### Half Adder (HA) & Full Adder (FA)

| Circuit | Inputs | Outputs | Boolean Expressions | Implementation |
| :--- | :---: | :---: | :--- | :--- |
| **Half Adder** | $A, B$ | Sum ($S$), Carry ($C$) | $S = A \oplus B$, $\;C = A \cdot B$ | $1$ XOR + $1$ AND |
| **Full Adder** | $A, B, C_{in}$ | Sum ($S$), Carry ($C_{out}$) | $S = A \oplus B \oplus C_{in}$<br>$C_{out} = AB + C_{in}(A \oplus B)$ | **$2$ Half Adders + $1$ OR gate** |

### Ripple-Carry vs. Carry Look-Ahead Adder (CLA)
- **Ripple-Carry Adder**: Cascades $n$ Full Adders; carry ripples sequentially from LSB to MSB, causing $O(n)$ propagation delay.
- **Carry Look-Ahead Adder (CLA)**: Eliminates ripple delay by computing carries in parallel using **Carry Generate ($G_i = A_i B_i$)** and **Carry Propagate ($P_i = A_i \oplus B_i$)**:
  $$C_{i+1} = G_i + P_i C_i$$

---

## 3. Subtractors & 4-Bit Adder/Subtractor

### Half Subtractor (HS) & Full Subtractor (FS)

| Circuit | Inputs | Outputs | Boolean Expressions |
| :--- | :---: | :---: | :--- |
| **Half Subtractor** | $A, B$ | Difference ($D$), Borrow ($B_{out}$) | $D = A \oplus B$, $\;B_{out} = \overline{A} \cdot B$ |
| **Full Subtractor** | $A, B, B_{in}$ | Difference ($D$), Borrow ($B_{out}$) | $D = A \oplus B \oplus B_{in}$<br>$B_{out} = \overline{A}B + B_{in}(\overline{A \oplus B})$ |

*(A **Full Subtractor** can be built using **$2$ Half Subtractors + $1$ OR gate**.)*

### 4-Bit Binary Adder/Subtractor
Uses 4 Full Adders with XOR gates on each $B_i$ input controlled by a Mode bit $M$:
- **$M = 0$ (Addition)**: $B_i \oplus 0 = B_i$, $C_0 = 0 \implies$ computes $A + B$.
- **$M = 1$ (Subtraction)**: $B_i \oplus 1 = \overline{B_i}$, $C_0 = 1 \implies$ computes $A + \overline{B} + 1 = A - B$ (2's complement subtraction).

---

## 4. BCD Adder

A **BCD Adder** adds two 4-bit BCD digits ($0000_2\text{–}1001_2$) plus a carry-in $C_{in}$ and produces a valid 4-bit BCD sum ($0\text{–}9$) and a decimal carry-out $C_{out}$.

- **Stage 1**: Add the two BCD inputs using a 4-bit binary adder to get intermediate sum $Z_8 Z_4 Z_2 Z_1$ and binary carry $K$.
- **Correction Condition**: A correction is needed if the sum exceeds $9$ ($1010\text{–}1111$) **or** if $K = 1$:
  $$C_{out} = K + Z_8 Z_4 + Z_8 Z_2$$
- **Stage 2**: Feed $C_{out}$ to a second 4-bit binary adder to add **$0110_2$ ($6$)** when $C_{out} = 1$ (or $0000_2$ when $C_{out} = 0$).

---

## 5. Encoders, Decoders & BCD to 7-Segment Decoder

### Decoder ($n$-to-$2^n$)
Converts an $n$-bit binary code into $2^n$ mutually exclusive active output lines (each output corresponds to one **minterm** $m_i$).
- *Examples*: $2\times4$ decoder, $3\times8$ decoder (IC 74138).
- **Implementing Boolean Functions**: Any $n$-variable function $F = \sum m(\dots)$ can be realized by ORing the corresponding minterm outputs of an $n$-to-$2^n$ decoder.

### Encoder ($2^n$-to-$n$) & Priority Encoder
Performs the inverse of a decoder: converts $2^n$ active input lines into an $n$-bit binary code (e.g., $8\times3$ Octal-to-Binary encoder).
- **Priority Encoder**: Resolves ambiguity when multiple inputs are `1` simultaneously by encoding the **highest-priority active input**, and outputs a **Valid bit ($V$)** indicating at least one input is active.

### BCD to 7-Segment Decoder (IC 7447 / 7448)
Converts a 4-bit BCD digit ($0\text{–}9$) into 7 output signals ($a, b, c, d, e, f, g$) to drive a 7-segment LED display:
- **Common Cathode (CC, e.g., 7448)**: Cathodes tied to GND; segments turn ON with **active-HIGH (`1`)**.
- **Common Anode (CA, e.g., 7447)**: Anodes tied to $+V_{CC}$; segments turn ON with **active-LOW (`0`)**.

| BCD Digit | Active Segments ($a\text{–}g$) | BCD Digit | Active Segments ($a\text{–}g$) |
| :---: | :--- | :---: | :--- |
| **0** | $a, b, c, d, e, f$ | **5** | $a, c, d, f, g$ |
| **1** | $b, c$ | **6** | $a, c, d, e, f, g$ |
| **2** | $a, b, d, e, g$ | **7** | $a, b, c$ |
| **3** | $a, b, c, d, g$ | **8** | $a, b, c, d, e, f, g$ |
| **4** | $b, c, f, g$ | **9** | $a, b, c, d, f, g$ |

---

## 6. Multiplexers (MUX) & Demultiplexers (DEMUX)

### Multiplexer ($2^n$-to-$1$ Data Selector)
Selects **one of $2^n$ data inputs** ($I_0, \dots, I_{2^n-1}$) and routes it to a single output $Y$ based on **$n$ select lines** ($S_{n-1}, \dots, S_0$).
- **$4\times1$ MUX Equation**:
  $$Y = \overline{S_1}\overline{S_0}I_0 + \overline{S_1}S_0 I_1 + S_1\overline{S_0}I_2 + S_1 S_0 I_3$$
- **Universal Logic Implementation**: An **$n$-variable** Boolean function can be implemented using a **$2^{n-1}\times1$ MUX** by connecting $n-1$ variables to the select lines and feeding `{0, 1, A, \overline{A}}` (of the remaining variable) to the data inputs.

### Demultiplexer ($1$-to-$2^n$ Data Distributor)
Takes **one data input** $D$ and routes it to **one of $2^n$ output lines** based on $n$ select lines.
- *(A $1$-to-$2^n$ DEMUX is functionally identical to an $n$-to-$2^n$ **Decoder with Enable**, where the Enable pin acts as the data input $D$.)*

---

## Important RTU Exam Questions

1. Design a **Full Adder** and **Full Subtractor** using truth tables, K-Maps, and two Half Adders / Half Subtractors.
2. Draw and explain a **4-bit BCD Adder** with the carry-correction logic ($C_{out} = K + Z_8 Z_4 + Z_8 Z_2$).
3. Explain the working of a **4-bit Parallel Adder/Subtractor** using XOR gates.
4. Design a **BCD to 7-Segment Decoder** (truth table and K-Map simplification for segments $a$ and $b$).
5. Implement $F(A,B,C,D) = \sum m(0, 1, 3, 4, 8, 9, 15)$ using an **$8\times1$ Multiplexer** and a **$3\times8$ Decoder** (with external gates).
6. Differentiate between **Encoder vs. Priority Encoder** and **Multiplexer vs. Demultiplexer**.
