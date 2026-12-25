---
title: "Unit 3: Central Processing Unit"
subject: "CAO"
semester: 6
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (6IT4-04) Computer Architecture & Organization Unit 3 notes: General register & stack organization, instruction formats, addressing modes, data transfer/manipulation, program control, RISC vs CISC, Flynn's taxonomy, pipelining (arithmetic, instruction, RISC, hazards), vector processing, and array processors."
topics:
  - "General Register & Stack Organization"
  - "Instruction Formats & Addressing Modes"
  - "Data Transfer, Manipulation & Program Control"
  - "RISC vs. CISC & Overlapping Register Windows"
  - "Flynn's Taxonomy & Parallel Processing"
  - "Pipelining (Arithmetic, Instruction, RISC & Hazards)"
  - "Vector Processing & Array Processors"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 3: Central Processing Unit

> **RTU Syllabus (`6IT4-04: Computer Architecture and Organization` — SN 4, 08 Hours):**  
> *Central Processing Unit: Introduction, General Register Organization, Stack Organization, Instruction format, Addressing Modes, data transfer and manipulation, Program Control, Reduced Instruction Set Computer (RISC). Pipeline And Vector Processing: Flynn's taxonomy, Parallel Processing, Pipelining, Arithmetic Pipeline, Instruction Pipeline, RISC Pipeline, Vector Processing, Array Processors.*

---

## 1. CPU Organizations: General Register & Stack

### 1.1 General Register Organization
Instead of routing everything through a single Accumulator (`AC`), modern CPUs use multiple general-purpose registers (`R1`–`R7`) connected via two multiplexers (`MUX A`, `MUX B`) to an ALU and a destination decoder (`SELD`).
- **Control Word (14 bits):** `SELA (3)` | `SELB (3)` | `SELD (3)` | `OPR (5)`
  - `SELA`, `SELB`: Select two source registers for ALU inputs `A` and `B`.
  - `SELD`: Selects destination register via a $3\times 8$ decoder.
  - `OPR`: Selects the ALU operation (e.g., `ADD`, `SUB`, `AND`, `SHLA`).

### 1.2 Stack Organization
A **Stack** is a LIFO storage structure.
- **Register Stack:** Fixed-size fast hardware stack ($64$ words), using 6-bit Stack Pointer `SP` and 1-bit flags `FULL` and `EMTY`:
  - `PUSH`: `SP <- SP + 1; M[SP] <- DR; if (SP == 0) FULL <- 1; EMTY <- 0`
  - `POP`: `DR <- M[SP]; SP <- SP - 1; if (SP == 0) EMTY <- 1; FULL <- 0`
- **Memory Stack:** Implemented in RAM (grows downward toward lower addresses); `SP` is initialized to the top of the stack segment.
- **Reverse Polish Notation (RPN / Postfix):** Stack CPUs evaluate arithmetic expressions without parentheses (e.g., `(3 * 4) + (5 * 6)` $\to$ `3 4 * 5 6 * +`).

---

## 2. Instruction Formats & Addressing Modes

### 2.1 Instruction Formats (by Number of Address Fields)
Evaluating $X = (A + B) \times (C + D)$ across the four formats:

| Format | Example Instructions | Key Characteristic |
| :--- | :--- | :--- |
| **3-Address** | `ADD R1, A, B` / `ADD R2, C, D` / `MUL X, R1, R2` | Shortest program, longest instruction word |
| **2-Address** | `MOV R1, A` / `ADD R1, B` / `MOV R2, C` / `ADD R2, D` / `MUL R1, R2` / `MOV X, R1` | Most common in CISC (`x86`) |
| **1-Address** | `LOAD A` / `ADD B` / `STORE T` / `LOAD C` / `ADD D` / `MUL T` / `STORE X` | Uses implicit Accumulator (`AC`) |
| **0-Address** | `PUSH A` / `PUSH B` / `ADD` / `PUSH C` / `PUSH D` / `ADD` / `MUL` / `POP X` | Stack-based; shortest instructions |

### 2.2 Addressing Modes
Specifies how the **Effective Address (`EA`)** of an operand is calculated:

| Addressing Mode | Operand / Effective Address (`EA`) | Typical Use |
| :--- | :--- | :--- |
| **Implied** | Operand is implicit in opcode (`CMA`, `HLT`) | Zero-address / flag ops |
| **Immediate** | Operand is inside the instruction (`MVI A, 05H`) | Constants |
| **Register** | Operand is in a CPU register (`ADD R1, R2`) | Fast local variables |
| **Register Indirect** | `EA = (R)` (register holds memory address) | Pointers |
| **Autoincrement / Decrement** | `EA = (R)`, then `R <- R + 1` (or `R <- R - 1` first) | Arrays, stack ops |
| **Direct (Absolute)** | `EA = Address field` (`LDA 2050H`) | Global variables |
| **Indirect** | `EA = M[Address field]` | Dynamic pointers |
| **Relative** | `EA = PC + Address field` | Position-independent branches |
| **Indexed** | `EA = Index Reg (XR) + Address field` | Array indexing |
| **Base Register** | `EA = Base Reg (BR) + Address field` | Memory relocation |

---

## 3. Data Transfer, Manipulation & Program Control

1. **Data Transfer Instructions:** Move data without altering it (`LD`, `ST`, `MOV`, `XCH`, `IN`, `OUT`, `PUSH`, `POP`).
2. **Data Manipulation Instructions:**
   - *Arithmetic:* `INC, DEC, ADD, SUB, MUL, DIV, ADDC, SUBB`.
   - *Logical & Bit Manipulation:* `AND, OR, XOR, COM, CLR, SET, Clear/Set Carry`.
   - *Shift:* Logical (`SHL, SHR`), Arithmetic (`SHLA, SHRA`), Rotate (`ROL, ROR, ROLC, RORC`).
3. **Program Control Instructions:** Alter sequential flow (`JMP/BR`, `SKP`, `CALL`, `RET`, `CMP`, `TST`).
   - **Status Bits (Condition Codes):** `C` (Carry), `S` (Sign), `Z` (Zero), `V` (Overflow: $V = C_{n-1} \oplus C_n$).
   - **Program Interrupts:**
     - *External Interrupts:* From I/O devices, timers, power failure.
     - *Internal Interrupts (Traps):* Illegal opcode, divide by zero, stack overflow.
     - *Software Interrupts:* Executed by an instruction (`INT`, `RST`, `SVC`) to invoke OS system calls.

---

## 4. Reduced Instruction Set Computer (RISC)

| Feature | CISC (Complex) | RISC (Reduced) |
| :--- | :--- | :--- |
| **Instruction Set** | Large ($100 - 250+$ instructions), variable length | Small ($< 100$), **fixed length** (32-bit) |
| **Memory Access** | Many instructions access memory directly | **Load/Store architecture** (only `LD`/`ST` access memory) |
| **Control Unit** | Microprogrammed control | **Hardwired control** (single-cycle execution) |
| **Registers** | Few ($8 - 16$) | Many ($32 - 128+$) with **Overlapping Register Windows** |

### Overlapping Register Windows (RISC)
To eliminate memory `PUSH`/`POP` overhead during procedure calls, RISC organizes a large register file into overlapping windows:
- **Global Registers ($G$):** Shared by all procedures (e.g., `10`).
- **Local Registers ($L$):** Private to each procedure (e.g., `10`).
- **Input ($I$) & Output ($O$) Registers:** Overlap between caller and callee (`Out` of caller = `In` of callee, e.g., `6` each) to pass parameters in registers!
- **Total Registers Formula:** For $W$ windows of size $L + 2C + G$:
  $$\text{Total Registers} = G + W \times (L + C)$$
  *(where $C$ = common/overlapping registers per window boundary).*

---

## 5. Flynn's Taxonomy & Parallel Processing

Michael Flynn (1966) classified computer architectures by the multiplicity of **Instruction Streams (IS)** and **Data Streams (DS)**:

| Class | Full Name | Description | Example |
| :--- | :--- | :--- | :--- |
| **SISD** | Single Instruction, Single Data | Conventional sequential uniprocessor | 8085, single-core CPU |
| **SIMD** | Single Instruction, Multiple Data | One control unit broadcasts same instruction to many PEs on different data | **Array processors, GPUs, Vector units** |
| **MISD** | Multiple Instruction, Single Data | Multiple units execute different instructions on the same data stream | Systolic arrays (rare; fault-tolerant TMR) |
| **MIMD** | Multiple Instruction, Multiple Data | Multiple autonomous processors executing independent programs on own data | **Multi-core CPUs, Multiprocessors, Clusters** |

---

## 6. Pipelining: Arithmetic, Instruction, RISC & Hazards

**Pipelining** decomposes a sequential task into **$k$ independent stages (segments)** separated by clocked **interface registers (latches)**. While stage $i$ processes task $T_m$, stage $i-1$ processes $T_{m+1}$ concurrently.

### 6.1 Pipeline Performance Metrics
Suppose a $k$-stage pipeline has stage cycle time $t_p$, and a non-pipelined unit takes $t_n = k \cdot t_p$ per task. To complete **$n$ tasks**:
- Non-pipelined time: $T_1 = n \cdot t_n = n \cdot k \cdot t_p$
- Pipelined time: $T_k = (k + n - 1) t_p$
- **Speedup ($S$):**
  $$S = \frac{n \cdot k \cdot t_p}{(k + n - 1)t_p} = \frac{n \cdot k}{k + n - 1} \xrightarrow{n \to \infty} k$$
- **Throughput:** $H = \frac{n}{(k + n - 1)t_p} \to \frac{1}{t_p}$ tasks/sec.
- **Efficiency:** $\eta = \frac{S}{k} = \frac{n}{k + n - 1}$.

### 6.2 Arithmetic Pipeline
Divides complex arithmetic (e.g., **floating-point addition/subtraction** $A \times 2^a + B \times 2^b$) into stages:
1. **Segment 1:** Compare exponents ($a - b$).
2. **Segment 2:** Align mantissas (shift smaller mantissa right by $|a - b|$).
3. **Segment 3:** Add or subtract mantissas.
4. **Segment 4:** Normalize result and adjust exponent.

### 6.3 Instruction Pipeline & Hazards
A typical 4-stage instruction pipeline has: **`FI`** (Fetch Instruction) $\to$ **`DA`** (Decode & Effective Address) $\to$ **`FO`** (Fetch Operand) $\to$ **`EX`** (Execute).

#### Three Pipeline Hazards (Conflicts)
1. **Structural (Resource) Hazard:** Two instructions need the same hardware resource simultaneously (e.g., single memory for instruction fetch and data read). *Solution:* Separate I-cache and D-cache (Harvard architecture) or stall.
2. **Data Hazard:** An instruction depends on the result of a previous in-flight instruction:
   - **RAW (Read-After-Write — True Dependency):** `ADD R1, R2, R3` followed by `SUB R4, R1, R5`.
   - **WAR (Write-After-Read — Anti-dependency)** & **WAW (Write-After-Write — Output dependency)**.
   - *Solutions:* **Operand Forwarding (Data Bypassing)** directly from ALU output latch to ALU input, Hardware **Interlocks (Stall/Bubble)**, or Compiler **Instruction Scheduling**.
3. **Control (Branch) Hazard:** Conditional/unconditional branches change `PC`, invalidating already-fetched sequential instructions.
   - *Solutions:* **Branch Prediction** (static/dynamic), **Branch Target Buffer (BTB)**, **Prefetch Target Instruction**, and **Delayed Branch** (compiler places a useful independent instruction in the **delay slot** after the branch).

### 6.4 RISC Pipeline
Uses a uniform **3-stage (`I: Fetch`, `A: ALU`, `E: Execute/Mem`)** or **5-stage (`IF, ID, EX, MEM, WB`)** pipeline where every instruction completes in 1 clock cycle, using **Delayed Load** and **Delayed Branch** to eliminate stalls without complex interlocks.

---

## 7. Vector Processing & Array Processors

### 7.1 Vector Processing
Applications like weather forecasting, CFD, finite-element analysis, and AI/ML perform identical operations on huge arrays (**vectors**).
- A **Vector Processor** provides vector registers ($V_1, V_2, \dots$) and vector instructions (e.g., `ADDV V3, V1, V2`), computing `C[i] = A[i] + B[i]` in a single pipelined instruction without loop-overhead instructions!
- **Matrix Multiplication** and **Strip Mining** (breaking long vectors into hardware vector-register chunks of length $64$) achieve near-peak pipeline throughput.

### 7.2 Array Processors (SIMD)
An **Array Processor** performs computations on large arrays of data using multiple **Processing Elements (PEs)** in parallel:
1. **Attached Array Processor:** Auxiliary processor attached to a general-purpose host computer to accelerate vector/matrix math.
2. **SIMD Array Processor:** Consists of $N$ identical **Processing Elements ($\text{PE}_0 \dots \text{PE}_{N-1}$)**, each with its own ALU, registers, and **local memory**, all driven synchronously by a single **Master Control Unit (MCU)** broadcasting one instruction stream over a shared interconnection network.

---

## 8. Solved Numerical: Pipeline Speedup & Efficiency

**Problem:** A non-pipelined processor takes $t_n = 50\text{ ns}$ to process a task. The same task is divided into a $k = 5$-stage pipeline with stage clock cycle $t_p = 12\text{ ns}$ (including latch delay). Find the **speedup** and **efficiency** for executing $n = 100$ tasks.

**Solution:**
1. Non-pipelined time for $100$ tasks: $T_1 = 100 \times 50\text{ ns} = 5000\text{ ns}$.
2. Pipelined time for $100$ tasks: $T_5 = (k + n - 1)t_p = (5 + 100 - 1) \times 12\text{ ns} = 104 \times 12 = 1248\text{ ns}$.
3. **Speedup:**
   $$S = \frac{5000}{1248} \approx \mathbf{4.01}$$
4. **Efficiency:**
   $$\eta = \frac{S}{k} \times 100\% = \frac{4.01}{5} \times 100\% = \mathbf{80.13\%}$$

---

## 9. Important RTU Exam Questions (Unit 3)

1. **Explain General Register Organization with a block diagram and control word format.**
2. **Evaluate $X = (A + B) \times (C + D)$ using 3-address, 2-address, 1-address, and 0-address instructions.**
3. **Define Addressing Modes and explain any 6 addressing modes with examples.**
4. **Compare RISC and CISC architectures. Explain Overlapping Register Windows in RISC.**
5. **Explain Flynn's Taxonomy (SISD, SIMD, MISD, MIMD) with diagrams.**
6. **What is pipelining? Explain arithmetic and instruction pipelines, and discuss structural, data, and control hazards with their solutions.**
7. **Differentiate between Vector Processors and SIMD Array Processors.**
