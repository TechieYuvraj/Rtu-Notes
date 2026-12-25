---
title: "Unit 2: Software Architecture, Registers, Signals & Instructions"
subject: "MPI_CSE"
semester: 4
year: 2
unitNumber: 2
description: "Complete RTU 4th Sem (4CS3-04) MPI Unit 2 notes: 8085 Software Architecture, Classification of Instructions, Instruction Set, Instruction Formats (1/2/3-byte), Addressing Modes, Assembly Language Programming & Debugging, and Instruction Timing Diagrams."
topics:
  - "Software Architecture & Signals"
  - "Classification & Instruction Set"
  - "Instruction Formats (1/2/3-Byte)"
  - "Addressing Modes"
  - "Assembly Programming & Debugging"
  - "Machine Cycles & Timing Diagrams"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Software Architecture: Registers & Signals

The **Software Architecture (Programmer's Model)** consists of the registers and flags directly accessible to assembly programmers:
- **Accumulator (`A`, 8-bit)** & **Flag Register (`F`, 8-bit)**: `S, Z, AC, P, CY`.
- **Six General-Purpose Registers**: `B, C, D, E, H, L` (8-bit) or 16-bit pairs `BC`, `DE`, `HL` (`M` denotes memory addressed by `HL`).
- **16-bit Special Registers**: **Program Counter (`PC`)** and **Stack Pointer (`SP`)**.

### Signals Used During Instruction Execution
- **`IO/`$\overline{\text{M}}$**, **$S_1, S_0$**: Identify the current machine cycle (`1,1` Opcode Fetch, `1,0` Read, `0,1` Write).
- **`ALE`**: Latches lower address $A_7-A_0$ during $T_1$.
- **$\overline{\text{RD}}$ / $\overline{\text{WR}}$**: Active-low read/write strobes during $T_2-T_3$.

---

## 2. Classification of 8085 Instruction Set

8085 has 74 opcodes (246 instructions) grouped into **five functional categories**:

1. **Data Transfer Group** *(No flags affected)*:
   - `MOV Rd, Rs` / `MOV Rd, M` / `MVI R, 8-bit`
   - `LXI Rp, 16-bit` (load register pair), `LDA addr`, `STA addr`, `LHLD addr`, `SHLD addr`, `LDAX Rp`, `STAX Rp`, `XCHG` (swap `HL` $\leftrightarrow$ `DE`).
2. **Arithmetic Group**:
   - `ADD R/M`, `ADI 8-bit`, `ADC R/M`, `SUB R/M`, `SUI 8-bit`, `SBB R/M`
   - `INR R/M`, `DCR R/M` *(affect all flags **except `CY`**)*
   - `INX Rp`, `DCX Rp` *(affect **no flags**)*, `DAD Rp` (16-bit add to `HL`, affects `CY` only), `DAA` (Decimal Adjust Accumulator for BCD).
3. **Logical & Rotate Group**:
   - `ANA R/M`, `ANI`, `ORA R/M`, `ORI`, `XRA R/M`, `XRI`
   - `CMP R/M`, `CPI 8-bit` (compares with `A` via `A - operand`, sets `Z`/`CY` without modifying `A`)
   - `CMA` (complement `A`), `CMC`, `STC`, `RLC`, `RRC`, `RAL`, `RAR`.
4. **Branching Group**:
   - Unconditional: `JMP addr`, `CALL addr`, `RET`, `PCHL`
   - Conditional: `JC, JNC, JZ, JNZ, JP, JM, JPE, JPO` (and `CC/CNC/CZ...`, `RC/RNC/RZ...`)
   - Restart: `RST 0` to `RST 7` (1-byte software interrupts jumping to `0000H`–`0038H`).
5. **Stack, I/O & Machine Control Group**:
   - `PUSH Rp/PSW`, `POP Rp/PSW`, `XTHL`, `SPHL`
   - `IN 8-bit port`, `OUT 8-bit port`
   - `EI`, `DI`, `SIM`, `RIM`, `NOP`, `HLT`.

---

## 3. Instruction Formats (1-Byte, 2-Byte, 3-Byte)

| Format | Length | Structure | Examples |
| :--- | :--- | :--- | :--- |
| **1-Byte** | 1 Byte | `[Opcode]` (register operands encoded inside opcode) | `MOV A, B`, `ADD C`, `CMA`, `HLT` |
| **2-Byte** | 2 Bytes | `[Opcode]` + `[8-bit Data/Port]` | `MVI A, 32H`, `ADI 05H`, `IN 80H` |
| **3-Byte** | 3 Bytes | `[Opcode]` + `[Low Byte]` + `[High Byte]` *(little-endian)* | `LXI H, 2050H`, `JMP 3000H`, `LDA 2500H` |

---

## 4. Addressing Modes of 8085

The **Addressing Mode** specifies how the operand's location is indicated in the instruction:

1. **Immediate Addressing**: The 8-bit or 16-bit operand is given directly inside the instruction.
   - *Examples*: `MVI A, 45H`, `LXI H, 2050H`, `ADI 10H`.
2. **Register Addressing**: Operands are in general-purpose registers.
   - *Examples*: `MOV A, B`, `ADD C`, `SUB D`.
3. **Direct Addressing**: The 16-bit memory address (or 8-bit I/O port) is explicitly specified in the instruction.
   - *Examples*: `LDA 2500H`, `STA 3000H`, `IN 01H`, `OUT 02H`.
4. **Register Indirect Addressing**: The memory address of the operand is held in a **register pair** (`HL`, `BC`, or `DE`).
   - *Examples*: `MOV A, M` (reads from `[HL]`), `LDAX B` (reads from `[BC]`), `STAX D` (writes to `[DE]`).
5. **Implied / Implicit Addressing**: The operand is fixed/implied by the opcode itself (usually Accumulator).
   - *Examples*: `CMA`, `RAL`, `STC`, `DAA`, `HLT`.

---

## 5. Assembly Language Programming & Debugging

### Programming Techniques
- **Looping & Counting**: Load a count into `C` or `B`, perform the operation, decrement with `DCR C`, and loop back with `JNZ LOOP`.
- **Indexing**: Point `HL` to the start of an array (`LXI H, 2000H`) and advance with `INX H`.

### Worked Example: Find the Largest Number in an Array
*(Array size at `2000H`, elements starting at `2001H`, store max at `2100H`.)*
```asm
      LXI H, 2000H   ; HL points to count
      MOV C, M       ; C = count of elements
      INX H          ; HL points to first element
      MOV A, M       ; A = current max
      DCR C          ; Remaining elements = count - 1
LOOP: INX H          ; Next element
      CMP M          ; Compare A with M (A - M)
      JNC SKIP       ; If A >= M (CY = 0), keep A
      MOV A, M       ; Else update max A = M
SKIP: DCR C
      JNZ LOOP
      STA 2100H      ; Store largest number
      HLT
```

### Debugging Techniques
- **Static Debugging**: Desk-checking the assembly code, verifying hex opcodes, jump addresses, and flag behavior before execution.
- **Dynamic Debugging**: Using **Single-Step** (execute 1 instruction at a time), **Breakpoints** (stop at a target address), and **Register/Memory Inspect** to locate logic errors.

---

## 6. Instruction Format & Timing Diagrams

- **T-State**: One clock period ($1 / f_{\text{clk}}$, e.g., $0.33\;\mu\text{s}$ at $3\text{ MHz}$).
- **Machine Cycle**: Time required to complete one memory or I/O access:
  - **Opcode Fetch (OF)**: **4 T-states** (or 6T for `CALL`, `PUSH`, `INX`, etc.)
  - **Memory Read (MR)** / **Memory Write (MW)**: **3 T-states** each
  - **I/O Read (IOR)** / **I/O Write (IOW)**: **3 T-states** each
- **Instruction Cycle**: Total time to fetch, decode, and execute one complete instruction.

### Timing Examples
- **`MVI A, 32H`** (2-byte): Opcode Fetch (4T) + Memory Read (3T) = **7 T-states**.
- **`LDA 2050H`** (3-byte): Opcode Fetch (4T) + Memory Read for `50H` (3T) + Memory Read for `20H` (3T) + Memory Read from `2050H` (3T) = **13 T-states**.

---

## 7. RTU Exam Important Questions (Unit 2)

1. Classify the **8085 Instruction Set** into 5 groups with examples and explain which flags each group affects.
2. Explain all **5 Addressing Modes** of 8085 with two examples each.
3. Explain **1-byte, 2-byte, and 3-byte** instruction formats with examples.
4. Write an 8085 assembly program to **find the largest/smallest number** in an array (or sort an array).
5. Define **T-State, Machine Cycle, and Instruction Cycle**. Draw the **Timing Diagram** for `MVI A, 32H` or `STA 2050H`.
