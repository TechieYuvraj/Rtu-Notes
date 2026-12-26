---
title: "Solved PYQs"
subject: "DE"
semester: 3
year: 2
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Digital Electronics (3CS3-04 / 3AID3-04) — 2025-26, Jan 2025, and Jan/Feb 2024."
topics: ["Solved PYQs", "RTU Exam Papers", "Number Systems & Codes", "Boolean Algebra & K-Map", "Quine-McCluskey", "Combinational Circuits", "Sequential Circuits", "Logic Families"]
status: "published"
updatedAt: "2026-12-26"
---

## Overview

Complete, exam-ready solutions to **RTU B.Tech III Semester** Previous Year Question Papers for **Digital Electronics (3CS3-04 / 3AID3-04)**, arranged in **descending order of exam date**:

1. **2025–26** (`3E1203` — III Sem Main & Back)
2. **January 2025** (`3E1203` — III Sem Main/Back)
3. **January/February 2024** (`3E1203` — III Sem Main & Back)

---

## 2025–26 — III Sem (Main & Back) (`3E1203`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Convert the binary number $(10110.11)_2$ to its decimal equivalent.**
$$(10110.11)_2 = 1\cdot 2^4 + 0\cdot 2^3 + 1\cdot 2^2 + 1\cdot 2^1 + 0\cdot 2^0 + 1\cdot 2^{-1} + 1\cdot 2^{-2} = 16 + 4 + 2 + 0.5 + 0.25 = \mathbf{(22.75)_{10}}$$

**Q.2 What is the 1's complement of $(11010100)_2$?**
- Invert every bit ($0 \leftrightarrow 1$): $\mathbf{(00101011)_2}$.

**Q.3 State De Morgan's Theorem for two variables $A$ and $B$.**
1. $(A + B)' = A' \cdot B'$
2. $(A \cdot B)' = A' + B'$

**Q.4 Define a minterm for a Boolean expression.**
- A **minterm** ($m_i$) is a standard product (AND) term containing **all** $n$ variables of a Boolean function in either true or complemented form, evaluating to `1` for exactly one input combination.

**Q.5 What is the purpose of a "Don't Care" condition in a Karnaugh Map?**
- A **Don't Care** (`X` / `d`) represents an input combination that never occurs or whose output doesn't matter; it can be treated as `1` or `0` to form **larger K-map groups**, yielding simpler logic circuits.

**Q.6 List two characteristics of TTL logic gates.**
1. Typical propagation delay $\approx 10\text{ ns}$ and power dissipation $\approx 10\text{ mW/gate}$.
2. Operates on a single $+5\text{ V}$ supply with fan-out $\approx 10$.

**Q.7 What is the main function of an encoder?**
- An **encoder** is a combinational circuit with $2^n$ (or fewer) input lines and $n$ output lines that converts an active input signal into its corresponding $n$-bit binary code.

**Q.8 Differentiate between a latch and a flip-flop.**
- A **latch** is **level-triggered** (transparent while enable is active), whereas a **flip-flop** is **edge-triggered** (changes state only on the rising or falling clock edge).

**Q.9 How many flip-flops are required to construct a MOD-12 counter?**
- $2^n \ge 12 \implies n = \mathbf{4}$ flip-flops (since $2^3 = 8 < 12 \le 16 = 2^4$).

**Q.10 What is a shift register?**
- A **shift register** is a sequential circuit of cascaded flip-flops sharing a common clock that stores and shifts binary data one bit per clock pulse (SISO, SIPO, PISO, PIPO).

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Discuss the types of Registers with suitable examples and diagrams.**
1. **SISO (Serial-In Serial-Out):** Data enters and exits one bit at a time (used as time-delay line, e.g., 4-bit D-FF chain).
2. **SIPO (Serial-In Parallel-Out):** Data enters serially and is read simultaneously from all FF outputs (serial-to-parallel converter, e.g., 74HC595).
3. **PISO (Parallel-In Serial-Out):** Data loaded simultaneously via preset/mux and shifted out serially (parallel-to-serial UART TX).
4. **PIPO (Parallel-In Parallel-Out):** Data loaded and read simultaneously on all lines (buffer/storage register).

**Q.2 Simplify using Boolean algebra theorems: $F(A,B,C) = A'B'C' + A'BC' + AB'C' + ABC'$.**
$$F = A'C'(B' + B) + AC'(B' + B) = A'C'(1) + AC'(1) = C'(A' + A) = \mathbf{C'}$$

**Q.3 Draw the circuit diagram of a 2-input TTL NAND gate and briefly explain its operation.**
- **Structure:** Multi-emitter input transistor $Q_1$ $\to$ phase splitter $Q_2$ $\to$ **totem-pole output stage** ($Q_3$ pull-up, diode $D$, $Q_4$ pull-down).
- **Operation:**
  - If **any input is LOW ($0\text{ V}$):** Emitter–base junction of $Q_1$ conducts, pulling $Q_2$ base low $\to$ $Q_2$ and $Q_4$ turn OFF, $Q_3$ turns ON $\to$ **Output is HIGH ($1$)**.
  - If **all inputs are HIGH ($+5\text{ V}$):** $Q_1$ base–collector forward biases, turning $Q_2$ and $Q_4$ ON while $Q_3$ turns OFF $\to$ **Output is LOW ($0$)**.

**Q.4 Design a half-adder circuit using basic logic gates and write its truth table.**
- **Truth Table:**

| $A$ | $B$ | Sum ($S = A \oplus B$) | Carry ($C = A \cdot B$) |
| :---: | :---: | :---: | :---: |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

- **Logic:** $S = A \oplus B$ (XOR gate, or $A'B + AB'$ using AND–OR–NOT), $C = A \cdot B$ (AND gate).

**Q.5 Explain the operation of a D flip-flop with its characteristic table.**
- A **D (Data/Delay) flip-flop** eliminates the invalid $S=R=1$ state by connecting $S = D$ and $R = D'$ (via an inverter). On an active clock edge, $Q_{n+1} = D$.

| Clock | $D$ | $Q_{n+1}$ | State |
| :---: | :---: | :---: | :--- |
| $\uparrow$ | 0 | 0 | Reset |
| $\uparrow$ | 1 | 1 | Set |

**Q.6 Convert SOP expression to POS form: $F(A,B,C) = \sum m(0, 1, 3, 7)$.**
- Missing minterms in 3-variable space ($0\text{--}7$) are $\{2, 4, 5, 6\}$:
  $$F(A,B,C) = \prod M(2, 4, 5, 6) = (A + B' + C)(A' + B + C)(A' + B + C')(A' + B' + C)$$

**Q.7 Explain the concept of "Fan-out" in digital logic families.**
- **Fan-out** is the maximum number of standard logic inputs of the same family that a gate output can reliably drive without its output voltage dropping below valid logic levels ($V_{OH(\min)}$ or rising above $V_{OL(\max)}$):
  $$\text{Fan-out} = \min\left(\frac{I_{OH(\max)}}{I_{IH}}, \frac{I_{OL(\max)}}{I_{IL}}\right)$$

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 (a) Explain working principle of a 4-to-1 Multiplexer with logic diagram.**
- Selects 1 of 4 data inputs ($I_0, I_1, I_2, I_3$) onto a single output $Y$ based on 2 select lines ($S_1, S_0$):
  $$Y = S_1' S_0' I_0 + S_1' S_0 I_1 + S_1 S_0' I_2 + S_1 S_0 I_3$$

**(b) Implement $F(A,B,C) = \sum m(1, 2, 5, 7)$ using a 4-to-1 Multiplexer.**
- Use $A, B$ as select lines ($S_1=A, S_0=B$) and $C$ as input variable:
  - $I_0\ (AB=00)$: $m_0=0, m_1=1 \implies \mathbf{C}$
  - $I_1\ (AB=01)$: $m_2=1, m_3=0 \implies \mathbf{C'}$
  - $I_2\ (AB=10)$: $m_4=0, m_5=1 \implies \mathbf{C}$
  - $I_3\ (AB=11)$: $m_6=0, m_7=1 \implies \mathbf{C}$

**Q.2 Discuss the counters with the state diagram, state table, and the final logic circuit.**
- *(Example: 3-bit Synchronous Up-Counter using JK/T Flip-Flops)*
  - **State Diagram:** $000 \to 001 \to 010 \to 011 \to 100 \to 101 \to 110 \to 111 \to 000$.
  - **State Table & Excitation ($T_2, T_1, T_0$):** $T_0 = 1$, $T_1 = Q_0$, $T_2 = Q_1 Q_0$.
  - **Final Circuit:** Connect common clock to all three FFs; $J_0=K_0=1$, $J_1=K_1=Q_0$, and $J_2=K_2=Q_1 Q_0$ via an AND gate.

**Q.3 Explain the Quine-McCluskey method for Boolean function minimization and its advantages over K-map.**
- **Steps:**
  1. List all minterms in binary and group by number of `1`s.
  2. Compare adjacent groups differing by 1 bit and replace that bit with `-` (dash). Repeat until no further combinations are possible to obtain **Prime Implicants (PIs)**.
  3. Construct a **Prime Implicant Chart** to select **Essential Prime Implicants (EPIs)** and cover remaining minterms minimally.
- **Advantages over K-map:** Systematic/tabular (ideal for software automation) and works easily for **more than 4 variables** ($5, 6, \dots$ variables) where K-maps become visually impractical.

**Q.4 Minimize using K-Map and draw using NAND gates only: $F(A,B,C,D) = \sum m(0, 2, 5, 7, 8, 10, 13, 15)$.**
- **K-Map Grouping:**
  - Group 1 (4 corners $\{0, 2, 8, 10\}$): $B'D'$
  - Group 2 (center 4 cells $\{5, 7, 13, 15\}$): $BD$
- **Minimal SOP:** $F = B'D' + BD$.
- **NAND-only Realization:**
  $$F = \overline{\overline{B'D'} \cdot \overline{BD}}$$
  (Use two 2-input NAND gates as inverters for $B'$ and $D'$, two 2-input NAND gates for $(B'D')'$ and $(BD)'$, and one final 2-input NAND gate).

**Q.5 Differentiate between RTL, DTL, and CMOS logic families.**

| Characteristic | RTL | DTL | CMOS |
| :--- | :--- | :--- | :--- |
| **Basic Elements** | Resistors & BJTs | Diodes & BJTs | Complementary PMOS & NMOS |
| **Power Dissipation** | High ($\sim 12\text{ mW}$) | Moderate ($\sim 8\text{ mW}$) | Extremely Low ($\sim \mu\text{W}$ static) |
| **Propagation Delay** | High ($\sim 12\text{--}25\text{ ns}$) | High ($\sim 30\text{ ns}$) | Moderate/Fast ($\sim 10\text{--}50\text{ ns}$, lower in 74HC) |
| **Noise Margin** | Poor ($\sim 0.2\text{ V}$) | Good ($\sim 0.7\text{ V}$) | Excellent ($\sim 30\%\text{--}45\%$ of $V_{DD}$) |

---

## January 2025 — III Sem (Main / Back) (`3E1203`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 State and prove De Morgan's theorem.** *(See 2025–26 Part A Q.3; proved via truth tables for all 4 combinations of $A, B$.)*
**Q.2 Convert:** (a) $(BC)_{16} = 11(16) + 12 = \mathbf{188_{10}}$; (b) $(1000011)_2 = 64 + 2 + 1 = \mathbf{67_{10}}$.
**Q.3 Subtract $54321 - 41245$ using 9's complement:**
- 9's complement of $41245 = 99999 - 41245 = 58754$.
- Add: $54321 + 58754 = 1\ 13075 \implies 13075 + 1 = \mathbf{13076}$.
**Q.4 Convert $(1111)_{16}$ to binary and then Gray code:**
- Binary: $(0001\ 0001\ 0001\ 0001)_2$.
- Gray ($G_i = B_i \oplus B_{i+1}$): $\mathbf{(0001\ 1001\ 1001\ 1001)_G}$.
**Q.5 Binary Codes:** Weighted (8421 BCD, 2421), Non-weighted (Excess-3, Gray), and Error-detecting/correcting (Parity, Hamming).
**Q.6 Types of counter:** Asynchronous (Ripple) vs Synchronous; Up, Down, Up/Down; Decade (MOD-10), Ring, and Johnson counters.
**Q.7 Flip-flop:** A 1-bit edge-triggered bistable memory element capable of storing `0` or `1`.
**Q.8 Gray to binary converter:** MSB $B_n = G_n$; subsequent bits $B_i = B_{i+1} \oplus G_i$ using XOR gates.
**Q.9 S-R flip-flop:** Has Set ($S$) and Reset ($R$) inputs; $S=1, R=0$ sets $Q=1$; $S=0, R=1$ resets $Q=0$; $S=R=0$ holds; $S=R=1$ is forbidden.
**Q.10 Comparison of logic families:** *(See 2025–26 Part C Q.5.)*

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Explain: (a) Encoder–Decoders, (b) BCD to 7-segment decoder.**
- **(a) Encoder vs Decoder:** Encoder converts $2^n$ active lines to $n$-bit binary code; Decoder converts $n$-bit binary code to $2^n$ distinct output lines.
- **(b) BCD to 7-segment decoder:** Takes a 4-bit BCD digit ($0\text{--}9$) and drives seven LED segments ($a\text{--}g$) to display decimal digits (e.g., IC 7447).

**Q.2 Digital system & characteristics:** Processes discrete binary values (`0`/`1`); key traits: high noise immunity, programmability, easy storage, high precision, and compact IC integration.

**Q.3 Half adder & Full adder using two half adders:**
- **Full Adder:** $\text{HA}_1$ computes $S_1 = A \oplus B, C_1 = AB$; $\text{HA}_2$ adds $S_1$ and $C_{\text{in}}$ to give $\text{Sum} = A \oplus B \oplus C_{\text{in}}$ and $C_2 = C_{\text{in}}(A \oplus B)$; final $C_{\text{out}} = C_1 + C_2$.

**Q.4 Master–Slave flip-flop & Race around problem:**
- **Race-around:** In a level-triggered JK FF when $J=K=1$ and clock pulse width $t_p > t_{pd}$, the output toggles repeatedly within one clock pulse.
- **Master–Slave JK FF:** Uses two cascaded FFs clocked on opposite phases (Master on `CLK=1`, Slave on `CLK=0`), isolating output from input during the pulse and eliminating race-around.

**Q.5 Implement $F(A,B,C,D) = \sum m(0, 1, 2, 5, 7, 8, 9, 14, 15)$ using 8:1 MUX (select $A, B, C$; input $D$).**
- $I_0 = 1,\ I_1 = D',\ I_2 = D,\ I_3 = D,\ I_4 = 1,\ I_5 = 0,\ I_6 = 0,\ I_7 = 1$.

**Q.6 Logic family parameters:**
- **(a) Noise Margin:** Maximum unwanted noise voltage tolerated without false switching ($NM_H = V_{OH} - V_{IH}$, $NM_L = V_{IL} - V_{OL}$).
- **(b) Propagation Delay:** Average time taken for output to respond to input transition ($t_{pd} = \frac{t_{PHL} + t_{PLH}}{2}$).
- **(c) Fan-in / Fan-out:** Fan-in is max inputs a gate can accept; Fan-out is max standard loads a gate output can drive.

**Q.7 4-bit Universal Shift Register:** Uses four D flip-flops each preceded by a 4:1 MUX controlled by mode lines $(S_1, S_0)$: `00` Hold, `01` Shift Right, `10` Shift Left, `11` Parallel Load.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Discuss Quine-McCluskey (Tabulation) method with example.** *(See 2025–26 Part C Q.3 & Jan/Feb 2024 Part C Q.1.)*

**Q.2 Simplify using K-map and implement using NAND gates: $F(A,B,C,D) = \sum m(0, 2, 3, 8, 10, 11, 12, 14)$.**
- **Groups:** $\{0, 2, 8, 10\} = B'D'$, $\{2, 3, 10, 11\} = B'C$, $\{8, 10, 12, 14\} = AD'$.
- **Minimal SOP:** $F = B'D' + B'C + AD' = \overline{\overline{B'D'}\cdot\overline{B'C}\cdot\overline{AD'}}$.

**Q.3 Design a Mod-10 Asynchronous (Ripple) counter using J-K FFs.**
- Connect 4 JK FFs ($Q_3 Q_2 Q_1 Q_0$) with $J=K=1$, each $Q_i$ clocking the next FF (negative-edge triggered).
- Detect state `10` ($1010_2 \implies Q_3 = 1, Q_1 = 1$) via a 2-input **NAND gate** ($Y = \overline{Q_3 Q_1}$) connected to the active-low $\overline{\text{CLR}}$ pins of all 4 FFs, resetting the count from `1010` immediately to `0000`.

**Q.4 Draw and explain (a) J-K, (b) D, and (c) T Flip-flops:**
- **J-K FF:** $Q_{n+1} = JQ_n' + K'Q_n$ (00 Hold, 01 Reset, 10 Set, 11 Toggle).
- **D FF:** $Q_{n+1} = D$ (transparent delay/data latch on clock edge).
- **T FF:** $Q_{n+1} = T \oplus Q_n$ ($T=0$ Hold, $T=1$ Toggle; built by tying $J=K=T$).

**Q.5 Short notes on: (a) TTL Logic** (multi-emitter BJT, totem-pole output, fast, $+5\text{ V}$), **(b) ECL** (Emitter-Coupled Logic, non-saturated BJTs, fastest $\sim 1\text{--}2\text{ ns}$ delay, high power), **(c) CMOS** (PMOS pull-up + NMOS pull-down, ultra-low static power, high noise immunity).

---

## January/February 2024 — III Sem (Main & Back) (`3E1203`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Types of flip-flops:** SR, JK, D, and T flip-flops.
**Q.2 Reflective codes:** Codes where the 9's complement of a decimal digit is obtained by complementing all 4 bits (e.g., **Excess-3** and **2421** codes).
**Q.3 State De Morgan's theorem.** *(See 2025–26 Part A Q.3.)*
**Q.4 Convert $(10101101)_B \to (?)_G$:** $\mathbf{(11111011)_G}$.
**Q.5 Race around condition in JK FF:** Rapid uncontrolled toggling when $J=K=1$ and clock pulse width exceeds gate propagation delay.
**Q.6 Excitation table of SR FF:**
$0\to 0: S=0, R=X$ | $0\to 1: S=1, R=0$ | $1\to 0: S=0, R=1$ | $1\to 1: S=X, R=0$.
**Q.7 Don't care condition:** *(See 2025–26 Part A Q.5.)*
**Q.8 Classification of digital logic families:** Bipolar (RTL, DTL, TTL, ECL, IIL) and Unipolar/MOS (PMOS, NMOS, CMOS).
**Q.9 Solve $(0100\ 1000.\ 0111\ 1101)_{\text{XS-3}} = (?)_{10}$:**
Subtract `0011` ($3$) from each nibble: `0100` $\to 1$, `1000` $\to 5$, `0111` $\to 4$ *(note: `1101` gives $13 - 3 = 10$, an invalid BCD digit—likely a print typo for `1100` $\to 9$, giving $15.49_{10}$)*.
**Q.10 Calculate $x$: $(23)_x + (12)_x = (101)_x$:**
$(2x + 3) + (x + 2) = x^2 + 1 \implies x^2 - 3x - 4 = 0 \implies \mathbf{x = 4}$.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Design 4:1 MUX using 2:1 MUX:** Use two 2:1 MUXes in stage 1 (select $S_0$) feeding $(I_0, I_1)$ and $(I_2, I_3)$, whose outputs feed a third 2:1 MUX in stage 2 (select $S_1$).
**Q.2 Canonical POS of $f = A + BC$:** $f = (A+B)(A+C) = (A+B+C)(A+B+C')(A+B'+C) = \mathbf{\prod M(0, 1, 2)}$.
**Q.3 Full adder using half adders.** *(See Jan 2025 Part B Q.3.)*
**Q.4 Construct CMOS NAND and CMOS NOR gates for two inputs:**
- **CMOS NAND:** Two **PMOS in parallel** (pull-up) + two **NMOS in series** (pull-down).
- **CMOS NOR:** Two **PMOS in series** (pull-up) + two **NMOS in parallel** (pull-down).
**Q.5 Prove:**
- (i) $AB + A'C + BC = AB + A'C + BC(A + A') = AB(1 + C) + A'C(1 + B) = \mathbf{AB + A'C}$ *(Consensus theorem)*.
- (ii) $(A + C)(A' + B) = AA' + AB + A'C + BC = AB + A'C + BC = \mathbf{AB + A'C}$.
**Q.6 $X = 1010100_2\ (84)$, $Y = 1000011_2\ (67)$, 2's complement subtraction:**
- (i) $X - Y = 1010100 + 0111101 = 1\ 0010001 \implies \mathbf{0010001_2}$ ($+17$).
- (ii) $Y - X = 1000011 + 0101100 = 1101111$ (negative, 2's comp $= \mathbf{-0010001_2} = -17$).
**Q.7 Implement $f(A,B,C) = \sum m(2, 4, 5, 7)$ using 3-to-8 decoder:** OR-gate outputs $Y_2, Y_4, Y_5, Y_7$ of a 3-to-8 decoder.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Simplify using Quine–McCluskey and verify with K-map: $F(A,B,C,D) = \sum m(1, 2, 3, 7, 8, 9, 10, 11, 14, 15)$.**
- **Prime Implicants:** $AB'$ $\{8,9,10,11\}$, $AC$ $\{10,11,14,15\}$, $CD$ $\{3,7,11,15\}$, $B'C$ $\{2,3,10,11\}$, $A'B'D$ $\{1,3\}$, $B'C'D$ $\{1,9\}$.
- **Essential PIs:** $AB'$ (covers $8$), $AC$ (covers $14$), $CD$ (covers $7$), $B'C$ (covers $2$). Remaining minterm $m_1$ is covered by $B'C'D$ (or $A'B'D$).
- **Minimal SOP:** $F = \mathbf{AB' + AC + CD + B'C + B'C'D}$.

**Q.2 Design a 3-bit synchronous counter using JK flip-flops.** *(See 2025–26 Part C Q.2: $J_0=K_0=1$, $J_1=K_1=Q_0$, $J_2=K_2=Q_1 Q_0$.)*
**Q.3 Explain: Noise Margin, Propagation Delay, Fan-In, Fan-Out, Power Dissipation.** *(See Jan 2025 Part B Q.6; Power Dissipation $= V_{CC} \times I_{CC(\text{avg})}$.)*
**Q.4 Design a 4-bit binary to gray code converter:** $G_3 = B_3,\ G_2 = B_3 \oplus B_2,\ G_1 = B_2 \oplus B_1,\ G_0 = B_1 \oplus B_0$ (three 2-input XOR gates).
**Q.5 4-bit Serial-In Parallel-Out (SIPO) shift register with waveform:** Four D FFs in cascade ($D_3 = \text{Serial In},\ Q_3 \to D_2,\ Q_2 \to D_1,\ Q_1 \to D_0$); each clock pulse shifts input 1 stage right, and after 4 clock pulses the full 4-bit word appears simultaneously at $Q_3 Q_2 Q_1 Q_0$.
