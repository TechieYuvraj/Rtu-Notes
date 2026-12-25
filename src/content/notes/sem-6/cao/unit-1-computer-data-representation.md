---
title: "Unit 1: Computer Data Representation"
subject: "CAO"
semester: 6
year: 3
unitNumber: 1
description: "Complete RTU B.Tech (6IT4-04) Computer Architecture & Organization Unit 1 notes: Data types, complements, fixed/floating-point representation, Register Transfer Language (RTL), tri-state bus & memory transfers, arithmetic/logic/shift micro-operations, ALU, and Mano's Basic Computer organization & design."
topics:
  - "Data Types, Complements, Fixed & Floating-Point Representation"
  - "Register Transfer Language (RTL), Tri-State Bus & Memory Transfers"
  - "Arithmetic, Logic, Shift Micro-Operations & ALU"
  - "Instruction Codes, Computer Registers & Instructions"
  - "Timing & Control, Instruction Cycle & Memory-Reference Instructions"
  - "Input-Output, Interrupt Cycle & Accumulator Unit Design"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 1: Computer Data Representation

> **RTU Syllabus (`6IT4-04: Computer Architecture and Organization` — SN 2, 10 Hours):**  
> *Computer Data Representation: Basic computer data types, Complements, Fixed point representation, Register Transfer and Micro-operations: Floating point representation, Register Transfer language, Register Transfer, Bus and Memory Transfers (Three-State Bus Buffers, Memory Transfer), Arithmetic Micro-Operations, Logic Micro-Operations, Shift Micro-Operations, Arithmetic logical shift unit. Basic Computer Organization and Design: Instruction codes, Computer registers, computer instructions, Timing and Control, Instruction cycle, Memory-Reference Instructions, Input-output and interrupt, Complete computer description, Design of Basic computer, design of Accumulator Unit.*

---

## 1. Computer Data Representation

### 1.1 Basic Computer Data Types
Binary data stored in registers falls into three main categories:
1. **Numeric Data:** Fixed-point integers, floating-point real numbers, and Binary-Coded Decimal (BCD).
2. **Alphanumeric Data:** Characters represented using **ASCII** (7-bit/8-bit) or **EBCDIC** (8-bit).
3. **Control / Status Information:** Instruction opcodes, memory addresses, and processor status flags.

### 1.2 Complements
Complements simplify subtraction and logical manipulation in digital hardware. For a base-$r$ number $N$ with $n$ integer digits:
- **$(r - 1)$'s Complement (Diminished Radix):** $(r^n - 1) - N$
  - *1's Complement ($r=2$):* Invert every bit (`0 -> 1`, `1 -> 0`).
  - *9's Complement ($r=10$):* Subtract each digit from `9`.
- **$r$'s Complement (Radix):** $r^n - N = [(r - 1)\text{'s complement}] + 1$
  - *2's Complement ($r=2$):* Take 1's complement and add `1` to LSB (or copy bits from right up to first `1`, then flip remaining bits).
  - *10's Complement ($r=10$):* Add `1` to 9's complement.

#### Subtraction Using $r$'s Complement ($M - N$)
1. Compute $S = M + (r^n - N)$.
2. If **end-carry occurs** ($M \ge N$): discard the end-carry; $S$ is the positive result.
3. If **no end-carry** ($M < N$): take the $r$'s complement of $S$ and prefix a minus sign.

### 1.3 Fixed-Point Representation
An $n$-bit signed integer uses the leftmost bit (MSB) as the **sign bit** (`0` = positive, `1` = negative):

| Representation | $+0$ / $-0$ | $n$-bit Range | Key Property |
| :--- | :---: | :---: | :--- |
| **Sign-Magnitude** | Two zeros | $[-(2^{n-1}-1),\; +(2^{n-1}-1)]$ | Simple human reading; complex hardware |
| **Signed 1's Complement** | Two zeros | $[-(2^{n-1}-1),\; +(2^{n-1}-1)]$ | Requires end-around carry |
| **Signed 2's Complement** | **Unique `0`** | $[-2^{n-1},\; +(2^{n-1}-1)]$ | Standard in modern CPUs; single adder |

- **Overflow Detection:** In 2's complement addition of two numbers with the *same sign*, overflow occurs if the **carry into the sign bit $\ne$ carry out of the sign bit** ($C_{\text{in}} \oplus C_{\text{out}} = 1$).

### 1.4 Floating-Point Representation
Represents very large or very small real numbers in scientific form:

$$N = (-1)^S \times M \times r^E$$

where $S$ = Sign bit, $M$ = Mantissa (Significand), $E$ = Exponent, and $r$ = base ($2$). A number is **normalized** when the most significant digit of $M$ is non-zero (`1.xxxx` in binary).

#### IEEE 754 Standard Formats
| Format | Total Bits | Sign ($S$) | Biased Exponent ($E$) | Bias | Mantissa ($M$) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Single Precision** | 32 | 1 | 8 | $127$ | 23 (implicit `1.`) |
| **Double Precision** | 64 | 1 | 11 | $1023$ | 52 (implicit `1.`) |

---

## 2. Register Transfer Language (RTL) & Bus Transfers

### 2.1 Register Transfer Language
**RTL** is a symbolic notation describing micro-operations (elementary operations executed in one clock cycle on register data):
- **Unconditional Transfer:** `R2 <- R1` (copies contents of `R1` into `R2`).
- **Conditional Transfer (Control Function $P$):** `P: R2 <- R1` (transfers only when Boolean condition $P = 1$).

### 2.2 Bus & Memory Transfers
Connecting $k$ registers of $n$ bits each via a **Common Bus** avoids $k(k-1)$ point-to-point paths:
1. **Multiplexer-Based Bus:** Uses $n$ multiplexers (each $k \times 1$) controlled by selection lines.
2. **Three-State (Tri-State) Bus Buffers:** Each buffer has a data input, data output, and **control input (`C`)**. When `C = 1`, output follows input; when `C = 0`, output enters **High-Impedance (`Hi-Z`)** state, electrically disconnecting it from the bus. A decoder ensures at most one buffer drives each bus line at a time.

#### Memory Transfer Operations
- **Memory Read:** `DR <- M[AR]` (reads word at address in Address Register `AR` into Data Register `DR`).
- **Memory Write:** `M[AR] <- DR` (writes contents of `DR` into memory at address `AR`).

---

## 3. Micro-Operations & Arithmetic Logic Shift Unit (ALU)

### 3.1 Arithmetic Micro-Operations
- Add: `R3 <- R1 + R2`
- Subtract (via 2's complement): `R3 <- R1 + R2' + 1`
- Increment / Decrement: `R1 <- R1 + 1`, `R1 <- R1 - 1`
- Implemented using a **$n$-bit Binary Adder-Subtractor** with XOR gates controlled by mode bit $M$ ($M=0$ adds, $M=1$ takes 1's complement of $B$ with $C_0 = 1$ to subtract).

### 3.2 Logic Micro-Operations
Bitwise operations applied independently to each bit pair $(A_i, B_i)$:
- **Selective-Set:** `A <- A OR B` (sets bits in `A` where `B` has `1`s).
- **Selective-Complement:** `A <- A XOR B` (flips bits in `A` where `B` has `1`s).
- **Selective-Clear:** `A <- A AND B'` (clears bits in `A` where `B` has `1`s).
- **Mask:** `A <- A AND B` (clears bits in `A` where `B` has `0`s).
- **Clear:** `A <- A XOR A` (sets all bits to `0`).

### 3.3 Shift Micro-Operations
- **Logical Shift (`shl`, `shr`):** Shifts bits left/right, shifting in `0` at the vacated end.
- **Circular Shift (`cil`, `cir`):** Rotates bits around without losing any bit.
- **Arithmetic Shift (`ashl`, `ashr`):** Preserves the **sign bit** during right shift (`ashr` copies MSB into MSB) and checks for sign-bit change (overflow) on left shift (`ashl`).

### 3.4 Arithmetic Logic Shift Unit (ALU)
A single bit-slice $i$ of an **ALU** combines one stage of an arithmetic circuit, one stage of a logic circuit, and a $4\times 1$ multiplexer selected by $(S_3, S_2, S_1, S_0, C_{\text{in}})$ to output arithmetic, logic, or shifted results (`shr`/`shl`).

---

## 4. Basic Computer Organization and Design (Mano's Computer)

### 4.1 Instruction Codes & Registers
Mano's **Basic Computer** has a **$4096 \times 16$-bit memory** ($12$-bit address, $16$-bit word). Each instruction has:
- **Bits `0–11`:** 12-bit Address (or register/I/O micro-op)
- **Bits `12–14`:** 3-bit Opcode (`000` to `111`)
- **Bit `15` (`I`):** Mode bit (`I = 0` Direct Addressing, `I = 1` Indirect Addressing)

#### Eight Computer Registers
| Register | Bits | Name & Function |
| :--- | :---: | :--- |
| **`AR`** | 12 | Address Register — holds memory address |
| **`PC`** | 12 | Program Counter — holds address of next instruction |
| **`DR`** | 16 | Data Register — holds memory operand |
| **`AC`** | 16 | Accumulator — general-purpose processing register |
| **`IR`** | 16 | Instruction Register — holds current instruction |
| **`TR`** | 16 | Temporary Register — holds temporary data |
| **`INPR`** | 8 | Input Register — receives character from input device |
| **`OUTR`** | 8 | Output Register — sends character to output device |

### 4.2 Timing & Control and Instruction Cycle
- **Hardwired Control Unit:** Uses a 4-bit **Sequence Counter (`SC`)** generating timing signals $T_0, T_1, \dots, T_{15}$, and a $3\times 8$ decoder for `IR(12–14)` ($D_0 - D_7$).
- **Instruction Cycle Phases:**
  1. **Fetch ($T_0, T_1$):**
     - $T_0$: `AR <- PC`
     - $T_1$: `IR <- M[AR], PC <- PC + 1`
  2. **Decode ($T_2$):**
     - $D_0 \dots D_7 \leftarrow \text{Decode } IR(12\text{--}14)$, `AR <- IR(0-11)`, `I <- IR(15)`
  3. **Indirect ($T_3$, if $D_7' I = 1$):**
     - `AR <- M[AR]` (fetches effective address)
  4. **Execute ($T_4, T_5, T_6$):** Executes instruction, then resets `SC <- 0`.

### 4.3 Memory-Reference Instructions ($D_0 - D_6$)
| Instruction | Symbol | RTL Execution Sequence |
| :--- | :---: | :--- |
| **AND to AC** | `AND` ($D_0$) | $T_4$: `DR <- M[AR]`; $T_5$: `AC <- AC AND DR, SC <- 0` |
| **Add to AC** | `ADD` ($D_1$) | $T_4$: `DR <- M[AR]`; $T_5$: `AC <- AC + DR, E <- Cout, SC <- 0` |
| **Load to AC** | `LDA` ($D_2$) | $T_4$: `DR <- M[AR]`; $T_5$: `AC <- DR, SC <- 0` |
| **Store AC** | `STA` ($D_3$) | $T_4$: `M[AR] <- AC, SC <- 0` |
| **Branch Unconditionally** | `BUN` ($D_4$) | $T_4$: `PC <- AR, SC <- 0` |
| **Branch & Save Return Addr** | `BSA` ($D_5$) | $T_4$: `M[AR] <- PC, AR <- AR + 1`; $T_5$: `PC <- AR, SC <- 0` |
| **Increment & Skip if Zero** | `ISZ` ($D_6$) | $T_4$: `DR <- M[AR]`; $T_5$: `DR <- DR + 1`; $T_6$: `M[AR] <- DR, if (DR=0) PC <- PC + 1, SC <- 0` |

### 4.4 Input–Output & Interrupt Cycle
- **I/O Instructions ($D_7 I = 1$):** `INP` (`AC(0-7) <- INPR, FGI <- 0`), `OUT` (`OUTR <- AC(0-7), FGO <- 0`), `SKI`, `SKO`, `ION`, `IOF`.
- **Interrupt Cycle (when `R = 1`, set if `IEN = 1` and `(FGI = 1 or FGO = 1)`):**
  - $RT_0$: `AR <- 0, TR <- PC`
  - $RT_1$: `M[AR] <- TR, PC <- 0` (saves return address at `0`)
  - $RT_2$: `PC <- PC + 1, IEN <- 0, R <- 0, SC <- 0` (jumps to ISR at `1`)

### 4.5 Design of Accumulator (`AC`) Unit
The `AC` register is driven by an **Adder and Logic Circuit** receiving inputs from `DR`, `INPR`, and `AC` itself. Control signals (`AND`, `ADD`, `LDA`, `INP`, `CMA`, `SHR`, `SHL`, `INC`, `CLR`) are generated by OR-ing the exact $(D_i, T_j)$ terms from the RTL table above to drive `LD`, `INR`, and `CLR` inputs of `AC`.

---

## 5. Important RTU Exam Questions (Unit 1)

1. **Explain IEEE 754 single-precision and double-precision floating-point representations with a numerical example.**
2. **Design a Common Bus System using Three-State Bus Buffers and explain Memory Read/Write transfers in RTL.**
3. **Explain arithmetic, logic, and shift micro-operations, and draw one stage of an Arithmetic Logic Shift Unit (ALU).**
4. **List all 8 registers of Mano's Basic Computer and explain the Instruction Cycle (Fetch, Decode, Indirect, Execute) with RTL.**
5. **Explain the execution of Memory-Reference Instructions (`BSA`, `ISZ`, `ADD`, `LDA`) and the Interrupt Cycle in RTL.**
