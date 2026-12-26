---
title: "Solved PYQs"
subject: "CAO"
semester: 6
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Computer Architecture and Organization (RTU Semester 6 — 6AID4-04 / 6CAI4-04, Code 6E7104) for April/May 2026, May 2025, and 2024."
topics:
  - "Register Transfer, Micro-Operations, Bus Systems & ALU Design"
  - "RISC vs. CISC, Instruction Cycle, Instruction Formats & Control Unit"
  - "Computer Arithmetic (Multiplication, Booth's Algorithm & Integer Division)"
  - "Memory Hierarchy, RAM/ROM Design & Cache Mapping / Coherence"
  - "I/O Organization, DMA, Priority Interrupts & Serial Communication"
  - "Pipelining, Vector Processing, Flynn's Taxonomy & Multiprocessors"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 6 Computer Architecture and Organization** (`6AID4-04` / `6CAI4-04`, Paper Code `6E7104`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. VI-Sem. (Main/Back) Examination, April/May 2026 (`6E7104`)

- **Course / Subject:** `6AID4-04` Computer Architecture and Organization (`CS, IT, AID, CAI, CDS, CCS, CIT, CSD, CSR`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is a cache coherence?
**Answer:**  
**Cache coherence** ensures that when multiple processor cores hold copies of the same shared memory location in their private caches, any write by one core is consistently reflected or invalidated in all other caches so no core reads stale data.

---

#### Q.2 What is meant by instruction cycle?
**Answer:**  
An **instruction cycle** is the complete sequence of steps—**Fetch, Decode, Effective Address calculation (if indirect), and Execute**—required by the CPU to process a single machine instruction.

---

#### Q.3 What is meant by micro-operation?
**Answer:**  
A **micro-operation** is an elementary, single-clock-cycle operation performed on data stored in CPU registers (e.g., `R1 <- R2 + R3`, shift, clear, or load).

---

#### Q.4 Why do you need instruction format?
**Answer:**  
An **instruction format** defines the bit-level layout of an instruction (opcode, addressing mode, and operand/address fields) so the Control Unit can unambiguously decode *what* operation to perform and *where* to find the operands.

---

#### Q.5 What do you understand by RISC?
**Answer:**  
**RISC (Reduced Instruction Set Computer)** is a CPU design philosophy using a small set of simple, fixed-length, single-cycle instructions, load/store memory architecture, large register files, and hardwired control.

---

#### Q.6 What do you mean by control memory?
**Answer:**  
**Control memory** is a fast internal ROM (or writable control store) inside a **microprogrammed control unit** that stores **microinstructions** (microprograms) used to generate control signals for executing machine instructions.

---

#### Q.7 What is meant by pipelining?
**Answer:**  
**Pipelining** is an instruction-level parallelism technique that overlaps the execution of multiple instructions by dividing processing into sequential stages (Fetch, Decode, Execute, Memory, Write-back), increasing instruction throughput.

---

#### Q.8 What is auxiliary memory?
**Answer:**  
**Auxiliary (secondary) memory** is non-volatile, high-capacity, lower-cost storage external to main RAM—such as HDDs, SSDs, and magnetic tapes—used for long-term data and program retention.

---

#### Q.9 Define vector processing.
**Answer:**  
**Vector processing** executes a single instruction simultaneously on an entire 1D array (**vector**) of data elements using pipelined vector functional units and vector registers, ideal for scientific/matrix computations.

---

#### Q.10 What do you mean by DMA?
**Answer:**  
**DMA (Direct Memory Access)** is an I/O data-transfer mechanism where a dedicated **DMA controller** transfers blocks of data directly between an I/O device and main memory without CPU intervention per byte.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 State the differences MAR and MBR.
**Answer:**

| Feature | MAR (Memory Address Register) | MBR / MDR (Memory Buffer/Data Register) |
| :--- | :--- | :--- |
| **Function** | Holds the **memory address** to be read from or written to | Holds the **data/instruction** being transferred to or from memory |
| **Bus Connection** | Connected to the **unidirectional Address Bus** | Connected to the **bidirectional Data Bus** |
| **Size** | Equal to address bus width (e.g., 16-bit / 32-bit) | Equal to word/data bus width (e.g., 8-bit / 32-bit / 64-bit) |
| **Direction** | Always sends address *out* from CPU to memory | Bidirectional (receives on Read, sends on Write) |

---

#### Q.2 Design a $4 \times 4$ ROM.
**Answer:**  
A **$4 \times 4$ ROM** stores **4 words** of **4 bits** each:
- **Address Inputs:** $4 = 2^2 \implies$ **2 address lines** ($A_1, A_0$).
- **Decoder:** A **$2\text{-to-}4$ line decoder** produces 4 word lines ($W_0, W_1, W_2, W_3$).
- **OR Matrix (4 output lines $D_3, D_2, D_1, D_0$):** Crosspoint fuses/diodes connect word lines to OR-gates to store fixed 4-bit words.

```text
  A1, A0 ---> [ 2-to-4 Decoder ] ---> W0, W1, W2, W3
                                        |   |   |   |   (Fixed Diode/Fuse Matrix)
                                        v   v   v   v
                                       [ OR Gates ] ---> D3, D2, D1, D0
```

---

#### Q.3 Design a $4 \times 3$ RAM.
**Answer:**  
A **$4 \times 3$ RAM** has **4 words** of **3 bits** each ($12$ binary storage cells, e.g., SR/D latches with `Select`, `R/W'`, `Data In`, `Data Out`):
- **Address Lines:** 2 lines ($A_1, A_0$) fed into a **$2\text{-to-}4$ decoder** to select one of 4 word rows.
- **Data Lines:** 3 input lines ($I_2, I_1, I_0$) and 3 output lines ($O_2, O_1, O_0$).
- **Control Signals:** `Memory Enable (CS)` and `Read/Write'`.

```text
  A1, A0 ---> [ 2-to-4 Decoder ] ---> Word 0..3 (3 BC cells per word)
  I2..I0 --------------------------> [ Data Input ]
  R/W', CS ------------------------> [ Control Logic ] ---> O2..O0 (via OR/Tristate)
```

---

#### Q.4 Explain Memory transfer?
**Answer:**  
**Memory transfer** moves data between main memory ($M$) and CPU registers using two fundamental micro-operations:
1. **Memory Read:** Transfers the content of memory word addressed by `AR` (Address Register) into `DR` (Data Register):
   $$\text{Read: } DR \leftarrow M[AR]$$
2. **Memory Write:** Transfers the content of register `R1` (or `DR`) into the memory word addressed by `AR`:
   $$\text{Write: } M[AR] \leftarrow R_1$$

---

#### Q.5 Is there any difference among PROM, EPROM and PLA? Explain.
**Answer:**

| Feature | PROM | EPROM | PLA (Programmable Logic Array) |
| :--- | :--- | :--- | :--- |
| **Type** | Non-volatile memory | Non-volatile memory | Combinational PLD (logic) |
| **AND Array** | Fixed (decoder) | Fixed (decoder) | **Programmable** |
| **OR Array** | Programmable (one-time) | Programmable (reprogrammable) | **Programmable** |
| **Erasability** | One-Time Programmable (OTP) | Erasable via **UV light** | Field/mask programmable |
| **Use** | Permanent firmware/lookup | Reusable firmware development | Implementing arbitrary SOP logic functions |

---

#### Q.6 Show propagation of multiple data processing in a pipeline.
**Answer:**  
Consider a **4-segment arithmetic/instruction pipeline** ($S_1$: Fetch, $S_2$: Decode, $S_3$: Execute, $S_4$: Write-back) processing 4 tasks ($T_1, T_2, T_3, T_4$):

| Clock Cycle | $S_1$ (Fetch) | $S_2$ (Decode) | $S_3$ (Execute) | $S_4$ (Write) |
| :---: | :---: | :---: | :---: | :---: |
| **1** | $T_1$ | — | — | — |
| **2** | $T_2$ | $T_1$ | — | — |
| **3** | $T_3$ | $T_2$ | $T_1$ | — |
| **4** | $T_4$ | $T_3$ | $T_2$ | **$T_1$ done** |
| **5** | — | $T_4$ | $T_3$ | **$T_2$ done** |
| **6** | — | — | $T_4$ | **$T_3$ done** |
| **7** | — | — | — | **$T_4$ done** |

- Total time $= k + (n - 1) = 4 + 3 = 7$ cycles (vs. $4 \times 4 = 16$ cycles without pipelining).

---

#### Q.7 Design a bus system for 4 registers.
**Answer:**  
A **common bus system for 4 registers** ($R_0, R_1, R_2, R_3$, each $n$-bit) uses **$n$ `4×1` Multiplexers** (one per bit position) and **2 selection lines ($S_1, S_0$)**:
- $S_1 S_0 = 00 \to R_0$ on bus
- $S_1 S_0 = 01 \to R_1$ on bus
- $S_1 S_0 = 10 \to R_2$ on bus
- $S_1 S_0 = 11 \to R_3$ on bus

```text
  [Reg 0] [Reg 1] [Reg 2] [Reg 3]
     |       |       |       |
     +---+---+---+---+---+---+
         |   |   |   |
         v   v   v   v
     [  4 x 1 MUX Array  ] <--- S1, S0 (Select Lines)
               |
               v
       ( Common Bus Lines )
```

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 What are the arithmetic operations and how it can be implemented? Explain with diagram.
**Answer:**  
Basic **arithmetic micro-operations** in a digital computer are:
- **Addition:** $R_3 \leftarrow R_1 + R_2$
- **Subtraction:** $R_3 \leftarrow R_1 + \overline{R_2} + 1$ (via 2's complement)
- **Increment:** $R_1 \leftarrow R_1 + 1$
- **Decrement:** $R_1 \leftarrow R_1 - 1$
- **Negate:** $R_1 \leftarrow \overline{R_1} + 1$

**Hardware Implementation (4-Bit Binary Adder–Subtractor):**  
Uses 4 cascaded **Full Adders (FA)** and 4 **XOR gates** controlled by a mode input $M$:
- When $M = 0$: $B_i \oplus 0 = B_i$ and $C_0 = 0 \implies S = A + B$ (**Addition**).
- When $M = 1$: $B_i \oplus 1 = \overline{B_i}$ and $C_0 = 1 \implies S = A + \overline{B} + 1 = A - B$ (**Subtraction**).

```text
   A3  B3       A2  B2       A1  B1       A0  B0
   |   |        |   |        |   |        |   |
   |  (XOR)<-M  |  (XOR)<-M  |  (XOR)<-M  |  (XOR)<-M
   |   |        |   |        |   |        |   |
  [ FA3 ]<--C3-[ FA2 ]<--C2-[ FA1 ]<--C1-[ FA0 ]<--- M (C0)
     |            |            |            |
     S3           S2           S1           S0
```

---

#### Q.2 Design a stage of Arithmetic Unit and Logic Unit.
**Answer:**  
One bit-slice stage ($i$-th bit) of a combined **Arithmetic and Logic Unit (ALU)** has:
1. **Arithmetic Circuit Stage:** A Full Adder (`FA`) with input $A_i$, carry $C_i$, and $Y_i$ selected by a `4×1` MUX (controlled by $S_1, S_0$):
   - $00$: $Y_i = B_i$ ($D = A + B$ if $C_{\text{in}}=0$, $A+B+1$ if $C_{\text{in}}=1$)
   - $01$: $Y_i = \overline{B_i}$ ($D = A - B - 1$ or $A - B$)
   - $10$: $Y_i = 0$ ($D = A$ or $A + 1$)
   - $11$: $Y_i = 1$ ($D = A - 1$ or $A$)
2. **Logic Circuit Stage:** Four gates (`AND`, `OR`, `XOR`, `NOT`) operating on $A_i, B_i$ feeding a `4×1` MUX controlled by $S_1, S_0$:
   - $00$: $A_i \land B_i$, $01$: $A_i \lor B_i$, $10$: $A_i \oplus B_i$, $11$: $\overline{A_i}$.
3. **Final `2×1` MUX (controlled by $S_2$):** Selects Arithmetic output ($S_2=0$) or Logic output ($S_2=1$) to produce $F_i$.

---

#### Q.3 Show the steps of multiplication algorithm for $22 \times 19$.
**Solution (Unsigned Binary Shift-and-Add Multiplication):**  
- Multiplicand $B = 22_{10} = 10110_2$ (5-bit)
- Multiplier $Q = 19_{10} = 10011_2$ (5-bit)
- Initialize: $E = 0$, $A = 00000$, $Q = 10011$, Sequence Counter $\text{SC} = 5$.

| Step | Action | $E$ | $A$ | $Q$ | $\text{SC}$ |
| :---: | :--- | :---: | :---: | :---: | :---: |
| Init | — | 0 | `00000` | `10011` | 5 |
| 1 | $Q_0=1 \implies A \leftarrow A + B$ (`10110`) | 0 | `10110` | `10011` | |
| | Shift Right $(E, A, Q)$ | 0 | `01011` | `01001` | 4 |
| 2 | $Q_0=1 \implies A \leftarrow A + B$ (`01011+10110`) | 1 | `00001` | `01001` | |
| | Shift Right $(E, A, Q)$ | 0 | `10000` | `10100` | 3 |
| 3 | $Q_0=0 \implies$ No add, Shift Right $(E, A, Q)$ | 0 | `01000` | `01010` | 2 |
| 4 | $Q_0=0 \implies$ No add, Shift Right $(E, A, Q)$ | 0 | `00100` | `00101` | 1 |
| 5 | $Q_0=1 \implies A \leftarrow A + B$ (`00100+10110`) | 0 | `11010` | `00101` | |
| | Shift Right $(E, A, Q)$ | 0 | `01101` | `00010` | 0 |

- **Final Product ($A Q$):** `0110100010`$_2 = 256 + 128 + 32 + 2 = \mathbf{418_{10}}$ ($22 \times 19 = 418$).

---

#### Q.4 Is there any difference associative and set associative mapping related to cache memory?
**Answer:**

| Feature | Associative (Fully Associative) Mapping | Set-Associative Mapping ($k$-Way) |
| :--- | :--- | :--- |
| **Placement Rule** | Any memory block can be placed in **any** cache line | Memory block maps to **1 specific set** (`Block mod S`), and can go into any of the $k$ lines in that set |
| **Address Split** | `Tag` \| `Word Offset` (no Index field) | `Tag` \| `Set Index` \| `Word Offset` |
| **Hardware Cost** | Very high (requires $N$ parallel tag comparators for all lines) | Moderate (requires only $k$ comparators, e.g., $k=2, 4, 8$) |
| **Conflict Misses** | Zero conflict misses | Very low conflict misses (balanced trade-off) |

---

#### Q.5 Apply Booth's algorithm for $10100 \times 01101$.
**Solution:**  
In 5-bit 2's complement:
- Multiplicand $M = 10100_2 = -12_{10}$, so $-M = 01100_2$ ($+12_{10}$).
- Multiplier $Q = 01101_2 = +13_{10}$.
- Initialize: $\text{AC} = 00000$, $Q = 01101$, $Q_{n+1} = 0$, $\text{SC} = 5$.

| Step | $Q_0 Q_{n+1}$ | Operation | $\text{AC}$ | $Q$ | $Q_{n+1}$ |
| :---: | :---: | :--- | :---: | :---: | :---: |
| Init | — | — | `00000` | `01101` | 0 |
| 1 | `10` | $\text{AC} \leftarrow \text{AC} - M$ (`01100`) | `01100` | `01101` | 0 |
| | | Arithmetic Shift Right (ASR) | `00110` | `00110` | 1 |
| 2 | `01` | $\text{AC} \leftarrow \text{AC} + M$ (`00110+10100=11010`) | `11010` | `00110` | 1 |
| | | ASR | `11101` | `00011` | 0 |
| 3 | `10` | $\text{AC} \leftarrow \text{AC} - M$ (`11101+01100=01001`) | `01001` | `00011` | 0 |
| | | ASR | `00100` | `10001` | 1 |
| 4 | `11` | No-op, ASR | `00010` | `01000` | 1 |
| 5 | `01` | $\text{AC} \leftarrow \text{AC} + M$ (`00010+10100=10110`) | `10110` | `01000` | 1 |
| | | ASR | `11011` | `00100` | 0 |

- **Final Product ($\text{AC}\,Q$):** **`1101100100`**$_2 = \mathbf{-156_{10}}$ ($-12 \times 13 = -156$).

---

## Paper 2: B.Tech. VI-Sem. (Main/Back) Exam. May 2025 (`6E7104`)

- **Course / Subject:** `6AID4-04` Computer Architecture and Organization (`CS, IT, AID, CAI, CDS, CCS, CIT, CSD`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is a priority interrupt?
**Answer:**  
A **priority interrupt** is a system that establishes priority among multiple simultaneous interrupt sources (via software polling, daisy-chaining, or parallel priority encoders) so the highest-priority device is serviced first.

---

#### Q.2 What are the most common fields of an Instruction format?
**Answer:**  
1. **Mode field** (addressing mode)
2. **Opcode field** (operation to perform)
3. **Address / Operand field(s)** (registers or memory addresses)

---

#### Q.3 What is immediate addressing mode?
**Answer:**  
In **Immediate Addressing Mode**, the operand value itself is embedded directly inside the instruction's address field (e.g., `MVI A, 25H` or `ADDI R1, R2, #5`).

---

#### Q.4 What are the major characteristics of a pipeline?
**Answer:**  
Divides execution into independent stages separated by latches, increases instruction **throughput** (ideal speedup $k$), has initial fill/drain latency, and faces structural, data, and control hazards.

---

#### Q.5 Define latency time.
**Answer:**  
**Latency time** is the total time elapsed from the moment a request (instruction or memory read) is issued until its first response or output is produced.

---

#### Q.6 Explain fixed point representation.
**Answer:**  
**Fixed-point representation** stores signed numbers with a fixed, implicit radix point position (e.g., integers or scaled fractions) using Sign-Magnitude, 1's complement, or **2's complement** format.

---

#### Q.7 Define multi-processing.
**Answer:**  
**Multiprocessing** is the simultaneous execution of two or more programs or threads on a single computer system equipped with **two or more CPUs/cores** sharing main memory and I/O.

---

#### Q.8 Represent $(70)_{10}$ in a signed magnitude format and one's complement form.
**Answer:**  
$70_{10} = 64 + 4 + 2 = 1000110_2$. Using 8 bits (since $+70$ is positive, sign bit $= 0$):
- **Signed-Magnitude:** **`01000110`**
- **1's Complement:** **`01000110`**

---

#### Q.9 Write a quick note on subroutine.
**Answer:**  
A **subroutine** is a reusable self-contained sequence of instructions invoked via `CALL` (which pushes the return `PC` onto the stack) and exited via `RET` (which pops `PC` to resume the caller).

---

#### Q.10 Define superscalar processor.
**Answer:**  
A **superscalar processor** contains multiple parallel execution pipelines and issues **more than one instruction per clock cycle** dynamically using hardware instruction scheduling.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain the functional units of an architecture of computer with diagram.
**Answer:**  
A Von Neumann computer consists of **5 functional units**:
1. **Input Unit:** Accepts data/programs from outside (keyboard, sensors).
2. **Memory Unit:** Stores instructions and data (Primary RAM + Secondary storage).
3. **ALU (Arithmetic Logic Unit):** Executes arithmetic and logical operations.
4. **Control Unit (CU):** Fetches, decodes instructions, and coordinates all units via control signals.
5. **Output Unit:** Delivers processed results to the user (display, printer).

```text
  [ Input ] ---> [ Memory Unit ] ---> [ Output ]
                      ^    |
                      |    v
                 [ ALU ] <---> [ Control Unit ]
```

---

#### Q.2 Why interprocess synchronization needed? Explain.
**Answer:**  
In multiprocessor/multithreaded systems sharing memory or I/O, **interprocess synchronization** is needed to:
1. **Prevent Race Conditions:** Ensure concurrent processes do not corrupt shared variables (`counter++`) by enforcing **mutual exclusion** in critical sections.
2. **Coordinate Execution Order:** Ensure a consumer process waits until a producer process writes valid data (implemented via hardware primitives like `Test-and-Set`, `Compare-and-Swap`, semaphores, and barriers).

---

#### Q.3 What are logical microoperations? Explain about applications of logical microoperation.
**Answer:**  
**Logical micro-operations** perform bitwise binary logic (`AND`, `OR`, `XOR`, `NOT`) on bits stored in registers.  
**Applications (Bit Manipulation):**
1. **Selective Set (`OR`):** Set specific bits to `1` (`R1 <- R1 OR mask`).
2. **Selective Clear (`AND` with complement):** Clear specific bits to `0` (`R1 <- R1 AND ~mask`).
3. **Selective Complement (`XOR`):** Toggle specific bits (`R1 <- R1 XOR mask`).
4. **Masking & Comparison:** Isolate bit fields (`AND`) or check equality (`XOR` = 0).

---

#### Q.4 Differentiate between hardwired and microprogrammed control unit.
**Answer:**

| Feature | Hardwired Control Unit | Microprogrammed Control Unit |
| :--- | :--- | :--- |
| **Implementation** | Fixed combinational logic gates & flip-flops | Control Memory (ROM) storing microprograms |
| **Speed** | **Very fast** | Slightly slower (ROM fetch overhead) |
| **Flexibility** | Rigid; hard to modify after fabrication | **Flexible**; easy to update/debug microcode |
| **Best Suited For** | **RISC** architectures | **CISC** architectures |

---

#### Q.5 Explain about serial communication.
**Answer:**  
**Serial communication** transmits data **one bit at a time** sequentially over a single communication channel (using a UART/USART shift register), reducing wiring cost and crosstalk over long distances:
- **Asynchronous:** Uses `Start` and `Stop` bits per byte without a shared clock (e.g., RS-232).
- **Synchronous:** Shares a common clock signal for continuous high-speed blocks (e.g., SPI, I2C).

---

#### Q.6 Explain the need of cache memory. Also explain Hit Ratio.
**Answer:**  
**Need for Cache Memory:** Bridges the massive speed gap between fast CPU registers and slower main DRAM by exploiting **temporal and spatial locality of reference**, keeping frequently accessed instructions/data close to the CPU.

**Hit Ratio ($H$):**  
If $N_{\text{hit}}$ is the number of cache hits and $N_{\text{miss}}$ is the number of misses:
$$\text{Hit Ratio } (H) = \frac{N_{\text{hit}}}{N_{\text{hit}} + N_{\text{miss}}}, \quad \text{Average Access Time } T_{\text{avg}} = H \cdot T_{\text{cache}} + (1 - H) \cdot (T_{\text{cache}} + T_{\text{main}})$$

---

#### Q.7 Describe the algorithm for integer division with suitable example.
**Answer (Restoring Division Algorithm for Unsigned Integers):**  
To divide $Q$ (dividend) by $M$ (divisor) in $n$ steps ($A = 0$ initially):
1. Shift $(A, Q)$ left by 1 bit.
2. Subtract $M$: $A \leftarrow A - M$.
3. If $A < 0$ (MSB of $A$ is `1`): set $Q_0 = 0$ and **restore** $A \leftarrow A + M$; else set $Q_0 = 1$.
4. Repeat $n$ times; quotient is in $Q$ and remainder is in $A$.

*Example ($7 \div 3$, 4-bit):* $Q = 0111$, $M = 0011$: after 4 shift-subtract-restore cycles, $Q = 0010$ (**Quotient = 2**) and $A = 0001$ (**Remainder = 1**).

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Define parallel processing and explain Flynn's classification of computer with suitable diagram.
**Answer:**  
**Parallel processing** performs multiple data-processing tasks simultaneously to reduce execution time and increase throughput.

**Flynn's Classification (based on Instruction & Data streams):**
1. **SISD (Single Instruction, Single Data):** Sequential uniprocessor (1 CU, 1 PU).
2. **SIMD (Single Instruction, Multiple Data):** One CU broadcasts the same instruction to multiple PUs operating on different data elements (GPUs, Vector processors).
3. **MISD (Multiple Instruction, Single Data):** Multiple PUs execute different instructions on the same data stream (theoretical / fault-tolerant systolic arrays).
4. **MIMD (Multiple Instruction, Multiple Data):** Multiple autonomous processors execute independent instructions on separate data (modern multi-core CPUs, clusters).

---

#### Q.2 Explain different types of computer registers with common bus system with a neat diagram.
**Answer:**  
In a Basic Computer (Mano's architecture), **8 registers** share a **16-bit Common Bus** controlled by `S2 S1 S0` (selecting `AR, PC, DR, AC, INPR, TR, OUTR`, or `Memory`):
- **`PC` (Program Counter, 12-bit):** Holds address of next instruction.
- **`AR` (Address Register, 12-bit):** Holds memory address.
- **`IR` (Instruction Register, 16-bit):** Holds current instruction opcode.
- **`DR` (Data Register, 16-bit):** Holds memory operand.
- **`AC` (Accumulator, 16-bit):** General-purpose ALU register.
- **`TR` (Temporary Register, 16-bit):** Holds temporary data.
- **`INPR` / `OUTR` (8-bit):** Input/Output character registers.

---

#### Q.3 Explain the Booth Algorithm with its flowchart. Perform multiplication of $(-13)$ and $(+9)$ using Booth Algorithm.
**Solution:**  
Booth's algorithm multiplies signed 2's complement numbers by inspecting adjacent multiplier bits $(Q_0, Q_{n+1})$:
- `00` or `11`: Arithmetic Shift Right (`ASR`) only.
- `10`: $\text{AC} \leftarrow \text{AC} - M$, then `ASR`.
- `01`: $\text{AC} \leftarrow \text{AC} + M$, then `ASR`.

**Trace for $(-13) \times (+9)$ in 5-bit 2's complement:**  
$M = -13 = 10011_2$, $-M = +13 = 01101_2$, $Q = +9 = 01001_2$, $Q_{n+1} = 0$, $\text{SC} = 5$.

| Step | $Q_0 Q_{n+1}$ | Operation | $\text{AC}$ | $Q$ | $Q_{n+1}$ |
| :---: | :---: | :--- | :---: | :---: | :---: |
| Init | — | — | `00000` | `01001` | 0 |
| 1 | `10` | $\text{AC} \leftarrow \text{AC} - M$, then ASR | `00110` | `10100` | 1 |
| 2 | `01` | $\text{AC} \leftarrow \text{AC} + M$, then ASR | `11100` | `11010` | 0 |
| 3 | `00` | No-op, ASR | `11110` | `01101` | 0 |
| 4 | `10` | $\text{AC} \leftarrow \text{AC} - M$, then ASR | `00101` | `10110` | 1 |
| 5 | `01` | $\text{AC} \leftarrow \text{AC} + M$, then ASR | `11100` | `01011` | 0 |

- **Result ($\text{AC}\,Q$):** **`1110001011`**$_2 = \mathbf{-117_{10}}$ ($-13 \times 9 = -117$).

---

#### Q.4 What is DMA? Draw the Block diagram of DMA controller and explain it.
**Answer:**  
**DMA (Direct Memory Access)** transfers bulk I/O data directly to/from RAM without CPU per-word involvement.  
**DMA Controller Registers & Signals:**
- **Address Register (AR):** Holds current RAM address (auto-increments).
- **Word Count Register (WC):** Tracks remaining bytes/words (auto-decrements).
- **Control Register:** Specifies transfer direction (Read/Write) and mode (Burst / Cycle Stealing).
- **CPU Handshake:** DMA asserts **`BR` (Bus Request)** $\to$ CPU floats buses and asserts **`BG` (Bus Grant)** $\to$ DMA transfers data directly and raises **`INT`** when `WC = 0`.

---

#### Q.5 Memory Chip Interfacing Numerical (`2048` bytes using `128 × 8` RAM)
**Solution:**
- **(i) Number of `128 × 8` RAM chips needed:**
  $$\text{Chips} = \frac{2048\text{ bytes}}{128\text{ bytes/chip}} = \mathbf{16\text{ chips}}$$
- **(ii) Total address bus lines & common lines:**
  - Total address lines for $2048 = 2^{11}$ bytes: **$\mathbf{11\text{ address lines}}$** ($A_0$–$A_{10}$).
  - Common address lines to each $128 = 2^7$ chip: **$\mathbf{7\text{ lines}}$** ($A_0$–$A_6$).
- **(iii) Lines decoded for chip select:**
  $$11 - 7 = \mathbf{4\text{ lines}} \quad (A_7\text{–}A_{10})$$
- **(iv) Size of the decoder:**  
  A **$4\text{-to-}16$ line decoder** (or two $3\text{-to-}8$ decoders) to select 1 of the 16 RAM chips.

---

## Paper 3: B.Tech. VI-Sem. (Main/Back) Exam. 2024 (`6E7104`)

- **Course / Subject:** `6CAI4-04` Computer Architecture and Organization (`CS, IT, AID, CAI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is meant by RISC?
**Answer:**  
**RISC (Reduced Instruction Set Computer)** uses a small, uniform set of simple single-cycle instructions, load/store memory access, and hardwired control.

---

#### Q.2 What do you mean by ALU?
**Answer:**  
The **Arithmetic Logic Unit (ALU)** is the combinational digital circuit inside the CPU that performs arithmetic (`+, -`) and logical (`AND, OR, XOR, NOT`) operations.

---

#### Q.3 What is a control memory?
**Answer:**  
**Control memory** is high-speed internal ROM in a microprogrammed control unit storing microinstructions that generate control signals.

---

#### Q.4 What is an instruction cycle?
**Answer:**  
The sequence of Fetch, Decode, and Execute phases required to complete one machine instruction.

---

#### Q.5 Define a bus.
**Answer:**  
A **bus** is a shared group of parallel electrical conductors/wires (Data, Address, and Control buses) used to transfer signals between CPU, memory, and I/O.

---

#### Q.6 What is a micro-operation?
**Answer:**  
An elementary single-clock operation executed on register contents (e.g., `AC <- AC + DR`).

---

#### Q.7 What do you mean by multicomputer?
**Answer:**  
A **multicomputer** is a distributed-memory parallel system of independent computers (each with its own CPU and private local memory) interconnected via a message-passing network.

---

#### Q.8 What is parallel processing?
**Answer:**  
Concurrent execution of multiple instructions or data operations across multiple functional units or processors to boost throughput.

---

#### Q.9 What is a register?
**Answer:**  
A **register** is a small, ultra-fast group of flip-flops inside the CPU used to temporarily hold operands, addresses, or instructions.

---

#### Q.10 What is auxiliary memory?
**Answer:**  
Non-volatile, high-capacity secondary storage (SSDs, HDDs) used for permanent retention of data and programs.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Design a $4 \times 3$ RAM.
*(See Paper 1, Part B, Q.3 above.)*

---

#### Q.2 Explain set-associative mapping with a suitable example.
**Answer:**  
In **$k$-way set-associative mapping**, the cache is divided into $S$ sets of $k$ lines each. Memory block $B$ maps to set $B \bmod S$, and can occupy any of the $k$ lines in that set.  
*Example:* A 64-line cache organized as **2-way set-associative** has $S = 32$ sets (5-bit Set Index). Main memory block `35` maps to set $35 \bmod 32 = 3$, and can be placed in either of the 2 lines in Set 3.

---

#### Q.3 Design a $4 \times 3$ ROM for a table of contents of your choice.
**Answer:**  
Uses a **$2\text{-to-}4$ decoder** ($A_1, A_0 \to W_0..W_3$) and 3 OR gates ($D_2, D_1, D_0$). For example, storing binary squares/patterns: `00 -> 001`, `01 -> 010`, `10 -> 100`, `11 -> 111` by placing diode connections at `(W0,D0)`, `(W1,D1)`, `(W2,D2)`, and `(W3, D2/D1/D0)`.

---

#### Q.4 Write 4 logic micro-operations.
**Answer:**
1. **AND:** $F \leftarrow A \land B$ (Bitwise masking)
2. **OR:** $F \leftarrow A \lor B$ (Selective set)
3. **XOR:** $F \leftarrow A \oplus B$ (Selective complement / equality check)
4. **Complement:** $F \leftarrow \overline{A}$ (1's complement)

---

#### Q.5 Explain memory hierarchy.
**Answer:**  
The **memory hierarchy** balances **speed, cost, and capacity**:  
`CPU Registers` (fastest, smallest, costliest) $\to$ `L1/L2/L3 Cache (SRAM)` $\to$ `Main Memory (DRAM)` $\to$ `Auxiliary Storage (SSD/HDD)` $\to$ `Archival Tape/Optical` (slowest, largest, cheapest per bit).

---

#### Q.6 Explain serial communication with an example.
*(See Paper 2, Part B, Q.5 above; e.g., RS-232 UART sending 1 start bit, 8 data bits, and 1 stop bit sequentially at 9600 bps.)*

---

#### Q.7 Explain arithmetic pipeline with an example.
**Answer:**  
An **arithmetic pipeline** breaks complex arithmetic (like floating-point addition $A \times 2^a + B \times 2^b$) into 4 sequential stages:
1. **Stage 1:** Compare exponents ($a - b$).
2. **Stage 2:** Align mantissas (shift smaller mantissa right).
3. **Stage 3:** Add or subtract aligned mantissas.
4. **Stage 4:** Normalize result and adjust exponent.  
After 4 cycles, one floating-point sum completes every clock cycle.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain DMA with suitable example.
*(See Paper 2, Part C, Q.4 above; e.g., transferring a 4 KB disk sector directly into RAM buffer `0x2000` via DMA controller while the CPU executes other tasks.)*

---

#### Q.2 Show the steps of Booth's algorithm for $8 \times (-8)$.
**Solution:**  
In 5-bit 2's complement: $M = +8 = 01000_2$, $-M = -8 = 11000_2$, $Q = -8 = 11000_2$, $Q_{n+1} = 0$, $\text{SC} = 5$.

| Step | $Q_0 Q_{n+1}$ | Operation | $\text{AC}$ | $Q$ | $Q_{n+1}$ |
| :---: | :---: | :--- | :---: | :---: | :---: |
| Init | — | — | `00000` | `11000` | 0 |
| 1 | `00` | No-op, ASR | `00000` | `01100` | 0 |
| 2 | `00` | No-op, ASR | `00000` | `00110` | 0 |
| 3 | `00` | No-op, ASR | `00000` | `00011` | 0 |
| 4 | `10` | $\text{AC} \leftarrow \text{AC} - M$ (`11000`), ASR | `11100` | `00001` | 1 |
| 5 | `11` | No-op, ASR | `11110` | `00000` | 1 |

- **Final Product ($\text{AC}\,Q$):** **`1111000000`**$_2 = \mathbf{-64_{10}}$ ($8 \times (-8) = -64$).

---

#### Q.3 Describe Flynn's taxonomy.
*(See Paper 2, Part C, Q.1 above for SISD, SIMD, MISD, and MIMD.)*

---

#### Q.4 Explain the design of a vector processor.
**Answer:**  
A **vector processor** (e.g., Cray-1) extends a scalar CPU with:
1. **Vector Registers ($V_0$–$V_7$):** Hold entire arrays (e.g., 64 elements of 64 bits each).
2. **Pipelined Vector Functional Units:** Dedicated pipelines for vector add, multiply, load/store, and logical ops.
3. **Vector Chaining:** Feeds the output of one vector pipeline directly into the next without waiting for the entire vector to finish.
4. **Memory Interleaving:** Multiple independent memory banks supply one vector element per clock cycle.

---

#### Q.5 Explain cache coherence with a suitable example.
**Answer:**  
**Cache coherence** prevents inconsistent views of shared memory in multiprocessors.  
*Example:* Core 1 and Core 2 both cache `X = 10` (`Shared` state). Core 1 updates `X = 20` in its write-back cache. Without coherence, Core 2 would still read stale `X = 10`.  
**Solutions:**
- **Snooping Protocols (e.g., MESI):** Core 1 broadcasts an *Invalidate* signal on the shared bus when writing `X`, marking Core 2's copy `Invalid` so Core 2 fetches `20` on its next read.
- **Directory-Based Protocols:** A central directory tracks which cores cache each block for scalable multi-socket systems.
