---
title: "Unit 2: Programming The Basic Computer"
subject: "CAO"
semester: 6
year: 3
unitNumber: 2
description: "Complete RTU B.Tech (6IT4-04) Computer Architecture & Organization Unit 2 notes: Machine & assembly language, two-pass assembler, program loops, arithmetic & logic programming, subroutines (BSA), I/O programming, and microprogrammed control (control memory, address sequencing, microprogram example & control unit design)."
topics:
  - "Machine Language, Assembly Language & Two-Pass Assembler"
  - "Program Loops & Arithmetic/Logic Programming"
  - "Subroutines & Input-Output Programming"
  - "Microprogrammed Control & Control Memory"
  - "Address Sequencing & Microprogram Example"
  - "Design of Microprogrammed Control Unit"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 2: Programming The Basic Computer

> **RTU Syllabus (`6IT4-04: Computer Architecture and Organization` — SN 3, 07 Hours):**  
> *Programming The Basic Computer: Introduction, Machine Language, Assembly Language, assembler, Program loops, Programming Arithmetic and logic operations, subroutines, I-O Programming. Micro programmed Control: Control Memory, Address sequencing, Microprogram Example, design of control Unit.*

---

## 1. Machine Language, Assembly Language & Assembler

### 1.1 Programming Levels
- **Machine Language:** Binary (or hexadecimal) 16-bit instruction codes directly executed by the hardware (e.g., `0010 0000 0000 0100` = `2004H` for `LDA 004`). Difficult to write and debug.
- **Assembly Language:** Uses human-readable **mnemonics** (`LDA`, `ADD`, `STA`), symbolic addresses (`NUM1`), and **pseudo-instructions** (assembler directives not translated into machine instructions):
  - `ORG N`: Sets starting memory address (`LC = N`).
  - `END`: Marks end of source program.
  - `DEC N` / `HEX N`: Reserves a word initialized with signed decimal or hexadecimal data.

### 1.2 Two-Pass Assembler
An **assembler** translates assembly source code into binary machine code. Because forward-reference labels (e.g., `BUN EXIT` before `EXIT` is defined) cannot be resolved in one scan, Mano's Basic Computer uses a **Two-Pass Assembler** with a **Location Counter (`LC`)**:

1. **First Pass (Builds Address Symbol Table):**
   - Initialize `LC = 0`.
   - Scan each line: if a **label** (`SYM,`) is present, store `(SYM, LC)` in the **Address Symbol Table**.
   - If `ORG N`, set `LC = N`. If `END`, proceed to Pass 2. Otherwise increment `LC = LC + 1`.
2. **Second Pass (Generates Machine Code):**
   - Reset `LC = 0`.
   - Look up each instruction in three tables: **Pseudo-Instruction Table**, **MRI Table** (Memory-Reference), and **Non-MRI Table** (Register/I/O).
   - Resolve symbolic operand addresses from the **Address Symbol Table**, set bit 15 (`I = 1`) if indirect, and output the 16-bit binary word.

---

## 2. Program Loops, Arithmetic & Logic Programming

### 2.1 Program Loops (Using `ISZ`)
In Mano's Basic Computer, loops use a **negative count** (e.g., `-10`) incremented by **`ISZ` (Increment and Skip if Zero)** until it reaches `0`.

*Example: Sum 10 numbers stored from `150H` onward and store sum at `SUM`.*
```text
        ORG 100
        LDA ADS      / Load pointer (150H) into AC
        STA PTR      / Store in PTR
        LDA NBR      / Load -10 into AC
        STA CTR      / Store in counter CTR
        CLA          / Clear AC (running sum = 0)
LOP,    ADD PTR I    / AC <- AC + M[M[PTR]] (indirect)
        ISZ PTR      / Increment pointer
        ISZ CTR      / Increment counter; skip next if CTR == 0
        BUN LOP      / Repeat loop
        STA SUM      / Store final sum
        HLT
ADS,    HEX 150
PTR,    HEX 0
NBR,    DEC -10
CTR,    HEX 0
SUM,    HEX 0
        END
```

### 2.2 Programming Arithmetic & Logic Operations
Mano's Basic Computer has `ADD` and `AND`, but **no `SUB`, `MUL`, or `OR`** instructions—they are programmed in software:

1. **Subtraction ($A - B$ using 2's Complement):**
   ```text
   LDA B        / AC <- B
   CMA          / AC <- B' (1's complement)
   INC          / AC <- B' + 1 (2's complement = -B)
   ADD A        / AC <- A + (-B)
   STA DIFF     / Store A - B
   ```
2. **Logical OR ($A \lor B$ using De Morgan's Law $\overline{\overline{A} \land \overline{B}}$):**
   ```text
   LDA A
   CMA          / AC <- A'
   STA TMP      / TMP <- A'
   LDA B
   CMA          / AC <- B'
   AND TMP      / AC <- A' AND B'
   CMA          / AC <- (A' AND B')' = A OR B
   ```
3. **Multiplication:** Implemented via a **shift-and-add loop** (`CLE`, `CIR` to test LSB in `E`, `SZE` to skip addition if `E = 0`, `CIL` to shift multiplicand left, and `ISZ CTR` for $16$ iterations).

---

## 3. Subroutines & I/O Programming

### 3.1 Subroutines (`BSA` & Indirect `BUN`)
- **`BSA SUB`** (Branch and Save Return Address): Stores `PC` (return address) at `M[SUB]` and jumps to `SUB + 1`.
- **Returning from Subroutine:** Execute **`BUN SUB I`** (indirect branch), which loads `M[SUB]` back into `PC`.
```text
        LDA X
        BSA SH4      / Call 4-bit left-shift subroutine
        STA Y
        HLT

SH4,    HEX 0        / Return address stored here by BSA
        CIL          / Circular shift left 4 times (with CLE if logical)
        CIL
        CIL
        CIL
        AND MSK      / Mask lower 4 bits
        BUN SH4 I    / Return to caller
MSK,    HEX FFF0
```

### 3.2 Input–Output Programming
1. **Programmed I/O (Polling):**
   ```text
   CIF, SKI         / Skip next instruction if input flag FGI == 1
        BUN CIF     / Wait in loop
        INP         / Read character into AC(0-7)
   ```
   *(Output uses `SKO` and `OUT` similarly.)*
2. **Interrupt-Driven I/O:** Enable interrupts with `ION`. When an interrupt occurs, the hardware saves `PC` at address `0` and jumps to `1` (`BUN SRV`). The service routine `SRV` must **save `AC` and `E`** (`STA SAC`, `CIR`, `STA SE`), service I/O (`SKI`/`INP`, `SKO`/`OUT`), **restore `E` and `AC`**, execute `ION`, and return via `BUN 0 I`.

---

## 4. Microprogrammed Control

In a **Hardwired Control Unit**, control signals are generated by fixed combinational logic gates (fast, but inflexible). In a **Microprogrammed Control Unit** (Maurice Wilkes, 1951), control signals are stored as **microinstructions** in a special high-speed **Control Memory (ROM)**.

| Feature | Hardwired Control | Microprogrammed Control |
| :--- | :--- | :--- |
| **Signal Generation** | Logic gates, flip-flops, decoders | Binary words in **Control Memory (ROM)** |
| **Speed** | **Very fast** (gate delay only) | Slightly slower (ROM read time) |
| **Flexibility** | Hard to modify (requires rewiring) | **Easy to update** (change microcode) |
| **Best Suited For** | **RISC** processors | **CISC** processors with complex instructions |

### 4.1 Microinstruction Format (20-bit Example)
A typical microinstruction word contains:

| `F1` (3 bits) | `F2` (3 bits) | `F3` (3 bits) | `CD` (2 bits) | `BR` (2 bits) | `AD` (7 bits) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| Micro-op 1 | Micro-op 2 | Micro-op 3 | Condition | Branch | Next Address |

- **`F1, F2, F3`:** Three 3-bit fields, each encoding up to $7$ mutually exclusive micro-operations (`000` = `NOP`), allowing up to $3$ simultaneous micro-operations per clock cycle.
- **`CD` (Condition, 2 bits):** Selects status bit to test (`00` = `U` unconditional `1`, `01` = `I` indirect bit, `10` = `S` sign bit `AC(15)`, `11` = `Z` zero `AC == 0`).
- **`BR` (Branch, 2 bits):** Specifies how the next address in `CAR` is chosen.
- **`AD` (Address, 7 bits):** Target address in $128$-word Control Memory.

---

## 5. Address Sequencing & Microprogram Example

### 5.1 Address Sequencing
The **Next-Address Generator (Sequencer)** loads the **Control Address Register (`CAR`)** from one of four sources:
1. **Incrementer:** `CAR <- CAR + 1` (sequential execution).
2. **Branch (`AD` field):** Conditional/unconditional jump (`CAR <- AD` if condition `CD` is true, else `CAR + 1`).
3. **Subroutine Call/Return (`SBR`):** `BR = 01` pushes `CAR + 1` into the **Subroutine Register (`SBR`)** and jumps to `AD`; `BR = 10` returns (`CAR <- SBR`).
4. **Mapping Process (`BR = 11`):** Converts a 4-bit machine instruction opcode `XXXX` into a 7-bit Control Memory starting address **`0 XXXX 00`** (allowing $4$ microinstructions per opcode routine).

```
Instruction Opcode ----> [ Mapping Logic ] ----+
Control Memory (AD) ---------------------------+--> [ MUX ] --> [ CAR ] --> [ Control Memory ]
Incrementer (CAR + 1) -------------------------+       ^
Subroutine Reg (SBR) --------------------------+       |
                                              [ Branch Logic (BR, CD, Flags) ]
```

### 5.2 Microprogram Example: Fetch Routine
Located at Control Memory addresses `64, 65, 66` (`1000000`$_2$):
```text
        ORG 64
FETCH:  PCTAR           U   JMP NEXT    / AR <- PC
        READ, INCPC     U   JMP NEXT    / DR <- M[AR], PC <- PC + 1
        DRTAR           U   MAP         / AR <- DR(0-11), CAR <- Map(DR(11-14))
```

---

## 6. Design of Microprogrammed Control Unit

The hardware of a microprogrammed control unit consists of:
1. **Control Memory ($128 \times 20$ ROM):** Outputs the 20-bit microinstruction addressed by `CAR`.
2. **Control Data Register (`CDR`)** *(optional pipeline register)*: Holds the current microinstruction.
3. **Three $3\times 8$ Decoders:** Decode `F1`, `F2`, and `F3` into individual control lines (`ADD`, `DRTAC`, `PCTAR`, `READ`, `WRITE`, etc.) connected to the CPU's registers and ALU.
4. **Branch Logic & `MUX1` / `MUX2`:**
   - `MUX1` selects the next `CAR` source (`CAR+1`, `AD`, `SBR`, or `Mapping`).
   - `MUX2` tests the selected condition (`1`, `I`, `S`, `Z`) to enable branching.

---

## 7. Important RTU Exam Questions (Unit 2)

1. **Explain the working of a Two-Pass Assembler with a flowchart.**
2. **Write a Basic Computer assembly program to (a) subtract two numbers, (b) compute logical OR, and (c) sum an array of $N$ numbers using `ISZ`.**
3. **Explain subroutines (`BSA`, `BUN I`) and interrupt-driven I/O programming in Mano's Basic Computer.**
4. **Compare Hardwired Control Unit and Microprogrammed Control Unit.**
5. **Draw and explain the Microprogram Sequencer (Address Sequencing) and the 20-bit Microinstruction format (`F1, F2, F3, CD, BR, AD`).**
