---
title: "Unit 2: 8085 Microprocessor Architecture"
subject: "MPI_IT"
semester: 5
year: 3
unitNumber: 2
description: "8085 architecture, pin functions, demultiplexing of AD0-AD7, control signal generation, instruction cycle, machine cycles, T-states, memory interfacing, addressing modes, instruction formats, and assembly programming basics."
topics:
  - "8085 Internal Architecture & Flag Register"
  - "8085 Pin Functions & Buses"
  - "Demultiplexing of Buses & Control Signal Generation"
  - "Instruction Cycle, Machine Cycles & T-States"
  - "Memory Interfacing & Address Decoding"
  - "Addressing Modes & Instruction Formats"
  - "8085 Instruction Set & Program Debugging"
status: "published"
updatedAt: "2026-12-24"
---

# Unit 2: 8085 Microprocessor Architecture

> **RTU Syllabus (`5IT3-01: Microprocessor And Interfaces` — SN 3, 07 Hours):**  
> *8085 Microprocessor Architecture: Address, Data And Control Buses, 8085 Pin Functions, Demultiplexing of Buses, Generation Of Control Signals, Instruction Cycle, Machine Cycles, T-States, Memory Interfacing. Assembly Language Programming Basics, Classification of Instructions, Addressing Modes, 8085 Instruction Set, Instruction And Data Formats, Writing, Assembling & Executing A Program, Debugging The Programs.*

---

## 1. 8085 Microprocessor Overview & Internal Architecture

The **Intel 8085** ("8085A") is an **8-bit NMOS microprocessor** introduced in 1976. Key specifications:
- **Data Bus:** 8-bit ($D_0 - D_7$), **Address Bus:** 16-bit ($A_0 - A_{15}$, addressing $64\text{ KB}$ memory).
- **Power Supply:** Single $+5\text{ V}$ DC; **Clock:** $3\text{ MHz}$ typical (on-chip oscillator uses a $6\text{ MHz}$ crystal, divided by 2 internally).
- **Package:** 40-pin DIP (Dual In-line Package); **Instructions:** $74$ opcodes, $246$ instruction patterns.

### 1.1 Functional Blocks of 8085 Architecture
1. **Registers:**
   - **Accumulator ($A$):** 8-bit primary register for ALU operations and I/O (`IN`/`OUT`).
   - **General-Purpose Registers:** Six 8-bit registers **$B, C, D, E, H, L$**, which can be paired into three 16-bit register pairs: **$BC, DE, HL$** ($HL$ acts as the default memory pointer `M`).
   - **Temporary Registers ($W, Z$):** Two 8-bit internal registers used by CPU during `CALL`, `JMP`, `XCHG`, etc. (not user-accessible).
   - **Program Counter (PC):** 16-bit register holding the address of the next instruction to fetch.
   - **Stack Pointer (SP):** 16-bit register holding the address of the top of the stack in RAM.
2. **ALU & Flag Register:**
   - Performs 8-bit arithmetic/logic operations and updates five flags in the **8-bit Flag Register**:

| $D_7$ | $D_6$ | $D_5$ | $D_4$ | $D_3$ | $D_2$ | $D_1$ | $D_0$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **S** | **Z** | X | **AC** | X | **P** | X | **CY** |

   - **S (Sign):** Set (`1`) if MSB ($D_7$) of result is `1` (negative in 2's complement).
   - **Z (Zero):** Set (`1`) if ALU result is `00H`.
   - **AC (Auxiliary Carry):** Set (`1`) if carry is generated from bit $D_3$ to $D_4$ (used in BCD arithmetic `DAA`).
   - **P (Parity):** Set (`1`) if result has **even** number of `1`s.
   - **CY (Carry):** Set (`1`) if an arithmetic operation produces a carry/borrow out of bit $D_7$.
3. **Instruction Register (IR) & Decoder:** Holds the fetched 8-bit opcode and decodes it for the Timing & Control Unit.
4. **Timing & Control Unit:** Synchronizes all internal and external operations using the clock.
5. **Interrupt Control:** Manages 5 hardware interrupts (`TRAP`, `RST 7.5`, `RST 6.5`, `RST 5.5`, `INTR`) and `INTA`.
6. **Serial I/O Control:** Implements bit-by-bit serial data transfer via `SID` (Serial Input Data) and `SOD` (Serial Output Data).

---

## 2. 8085 Pin Functions & System Buses

The 40 pins of 8085 are grouped into six functional categories:

| Pin Group | Pins | Direction | Function |
| :--- | :--- | :---: | :--- |
| **High-Order Address** | $A_8 - A_{15}$ | Out | Upper 8 bits of 16-bit memory address |
| **Multiplexed Address/Data** | $AD_0 - AD_7$ | Bi-dir | Lower 8-bit address during $T_1$; 8-bit data during $T_2, T_3$ |
| **Control & Status** | `ALE` | Out | Address Latch Enable; high during $T_1$ to latch $A_0 - A_7$ |
| | $\overline{\text{RD}}$, $\overline{\text{WR}}$ | Out | Active-low Read and Write strobes |
| | $\text{IO}/\overline{\text{M}}$ | Out | High (`1`) = I/O operation; Low (`0`) = Memory operation |
| | $S_1, S_0$ | Out | Status signals identifying the current machine cycle |
| | `READY` | In | High = peripheral ready; Low = inserts Wait states ($T_w$) |
| **Interrupts** | `TRAP`, `RST 7.5/6.5/5.5`, `INTR` | In | Hardware interrupt requests (highest to lowest priority) |
| | $\overline{\text{INTA}}$ | Out | Interrupt Acknowledge for `INTR` |
| **DMA (Externally Initiated)** | `HOLD` | In | External DMA controller requests system bus control |
| | `HLDA` | Out | Hold Acknowledge; CPU tri-states buses |
| **Serial I/O** | `SID`, `SOD` | In / Out | Serial Input Data (`RIM`) and Serial Output Data (`SIM`) |
| **Clock, Reset & Power** | $X_1, X_2$, `CLK OUT` | In / Out | Crystal oscillator inputs ($6\text{ MHz}$) and system clock ($3\text{ MHz}$) |
| | $\overline{\text{RESET IN}}$, `RESET OUT` | In / Out | Resets PC to `0000H` and resets peripherals |
| | $V_{cc}$, $V_{ss}$ | Power | $+5\text{ V}$ (Pin 40) and Ground (Pin 20) |

### Machine Cycle Status Encoding ($IO/\overline{M}, S_1, S_0$)

| $\text{IO}/\overline{\text{M}}$ | $S_1$ | $S_0$ | Machine Cycle |
| :---: | :---: | :---: | :--- |
| `0` | `1` | `1` | **Opcode Fetch (OF)** |
| `0` | `1` | `0` | **Memory Read (MR)** |
| `0` | `0` | `1` | **Memory Write (MW)** |
| `1` | `1` | `0` | **I/O Read (IOR)** |
| `1` | `0` | `1` | **I/O Write (IOW)** |
| `1` | `1` | `1` | **Interrupt Acknowledge (INTA)** |
| `Z` (Tri-state) | `0` | `0` | **Halt / Hold / Reset** |

---

## 3. Demultiplexing of Buses ($AD_0 - AD_7$)

To save 8 pins on the 40-pin package, Intel multiplexed the lower address byte ($A_0 - A_7$) with the data byte ($D_0 - D_7$) on pins **$AD_0 - AD_7$**.
- During **$T_1$** of every machine cycle, 8085 outputs $A_0 - A_7$ on $AD_0 - AD_7$ and asserts **`ALE` = 1**.
- An external **8-bit D-latch (`74LS373`)** captures $A_0 - A_7$ when `ALE` goes high and **latches (holds) it** on the falling edge of `ALE`, providing a stable $A_0 - A_7$ bus for $T_2$ and $T_3$ while $AD_0 - AD_7$ switches to carry data $D_0 - D_7$.

```
AD0-AD7 ----------------+----------------------> Data Bus (D0-D7)
                        |
                        v
                   +---------+
   ALE ----------> | 74LS373 | ================> Latched Address (A0-A7)
   (G / Enable)    |  Latch  |
                   +---------+
```

---

## 4. Generation of Control Signals

The 8085 outputs $\text{IO}/\overline{\text{M}}$, $\overline{\text{RD}}$, and $\overline{\text{WR}}$ rather than separate memory/I/O strobes. Four distinct active-low control signals are generated using OR gates (or `74LS32` / `74LS138`):

1. **$\overline{\text{MEMR}} = \text{IO}/\overline{\text{M}} + \overline{\text{RD}}$** (active low when $\text{IO}/\overline{\text{M}} = 0$ and $\overline{\text{RD}} = 0$)
2. **$\overline{\text{MEMW}} = \text{IO}/\overline{\text{M}} + \overline{\text{WR}}$** (active low when $\text{IO}/\overline{\text{M}} = 0$ and $\overline{\text{WR}} = 0$)
3. **$\overline{\text{IOR}} = \overline{\text{IO}/\overline{\text{M}}} + \overline{\text{RD}}$** (active low when $\text{IO}/\overline{\text{M}} = 1$ and $\overline{\text{RD}} = 0$)
4. **$\overline{\text{IOW}} = \overline{\text{IO}/\overline{\text{M}}} + \overline{\text{WR}}$** (active low when $\text{IO}/\overline{\text{M}} = 1$ and $\overline{\text{WR}} = 0$)

---

## 5. Instruction Cycle, Machine Cycles & T-States

- **T-State:** One subdivision of an operation performed in **one clock period** ($T = 1/f_{\text{clk}}$; at $3\text{ MHz}$, $1\text{ T-state} \approx 333\text{ ns}$).
- **Machine Cycle (MC):** Time required to complete one basic external bus operation (accessing memory or I/O once). Consists of **$3$ to $6$ T-states**.
- **Instruction Cycle (IC):** Total time required to **fetch and execute** one complete instruction. Consists of **$1$ to $5$ Machine Cycles**.

### 5.1 Machine Cycles of 8085
1. **Opcode Fetch (OF):** $4$ T-states (or $6$ T-states for `CALL`, `RET`, `INX`, `DCX`, `SPHL`, `PCHL`).
   - $T_1$: PC placed on $A_{15}-A_8$ and $AD_7-AD_0$; `ALE` pulses high; $\text{IO}/\overline{\text{M}}=0, S_1=1, S_0=1$.
   - $T_2$: $\overline{\text{RD}}$ goes low; memory places opcode on $D_7-D_0$; PC increments.
   - $T_3$: Opcode transferred to IR; $\overline{\text{RD}}$ goes high.
   - $T_4$: Opcode is decoded and executed (if 1-byte internal instruction).
2. **Memory Read (MR):** $3$ T-states ($T_1 - T_3$). Reads an operand byte or address byte from memory.
3. **Memory Write (MW):** $3$ T-states ($T_1 - T_3$). Writes data to memory using $\overline{\text{WR}} = 0$.
4. **I/O Read (IOR) & I/O Write (IOW):** $3$ T-states each, with $\text{IO}/\overline{\text{M}} = 1$.
5. **Interrupt Acknowledge (INTA):** $6$ or $12$ T-states.
6. **Bus Idle:** $2$ or $3$ T-states (e.g., `DAD` instruction).

> **Example (`MVI A, 32H` — 2 bytes):** Requires **2 Machine Cycles**: Opcode Fetch ($4T$) + Memory Read ($3T$) = **$7$ T-states**.

---

## 6. Memory Interfacing

Interfacing memory chips (EPROM/RAM) to 8085 requires:
1. Connecting lower address lines ($A_0 - A_{k-1}$) directly to the chip (for a $2^k$-byte chip).
2. Connecting $D_0 - D_7$ to the chip's data pins.
3. Connecting $\overline{\text{MEMR}}$ to $\overline{\text{OE}}$ (Output Enable) and $\overline{\text{MEMW}}$ to $\overline{\text{WE}}$ (Write Enable, RAM only).
4. **Address Decoding:** Using upper address lines ($A_k - A_{15}$) with a **`74LS138` (3-to-8 decoder)** or NAND gates to generate the active-low **Chip Select ($\overline{\text{CS}}$)** signal.
   - **Absolute (Full) Decoding:** Every unused upper address line is decoded $\implies$ each memory location has a **unique** address (no foldback).
   - **Partial (Linear) Decoding:** Some upper lines are ignored ("don't care") $\implies$ simpler hardware, but causes **memory foldback (aliasing)**.

### Solved Example: Memory Address Range
**Problem:** A $4\text{ KB}$ EPROM chip is interfaced to 8085 such that its $\overline{\text{CS}}$ is active when $A_{15} = 0, A_{14} = 0, A_{13} = 0, A_{12} = 0$. Find its address range.

**Solution:**
- $4\text{ KB} = 2^{12}\text{ bytes} \implies$ uses $A_{11} - A_0$.
- Fixed upper nibble: $A_{15}A_{14}A_{13}A_{12} = `0000` = `0H`$.
- Start address ($A_{11}-A_0$ all `0`): **`0000H`**.
- End address ($A_{11}-A_0$ all `1`): **`0FFFH`**.

---

## 7. Assembly Language Programming Basics

### 7.1 Instruction & Data Formats
- **1-Byte Instructions:** Opcode and operands fit in 1 byte (e.g., `MOV A, B`, `ADD C`, `CMA`).
- **2-Byte Instructions:** Byte 1 = Opcode, Byte 2 = 8-bit data or port address (e.g., `MVI A, 45H`, `IN 01H`).
- **3-Byte Instructions:** Byte 1 = Opcode, Byte 2 = Low-order address/data, Byte 3 = High-order address/data (e.g., `LXI H, 2050H`, `JMP 3000H`, `LDA 2500H`).

### 7.2 Classification of 8085 Instructions
1. **Data Transfer Group:** `MOV`, `MVI`, `LDA`, `STA`, `LXI`, `LHLD`, `SHLD`, `XCHG`, `IN`, `OUT`. (Flags unaffected)
2. **Arithmetic Group:** `ADD`, `ADI`, `ADC`, `SUB`, `SUI`, `INR`, `DCR`, `INX`, `DCX`, `DAD`, `DAA`.
3. **Logical Group:** `ANA`, `ANI`, `ORA`, `ORI`, `XRA`, `XRI`, `CMP`, `CPI`, `RLC`, `RRC`, `RAL`, `RAR`, `CMA`, `CMC`, `STC`.
4. **Branching Group:** `JMP`, conditional jumps (`JZ`, `JNZ`, `JC`, `JNC`), `CALL`, `RET`, `RST n`, `PCHL`.
5. **Stack, I/O & Machine Control:** `PUSH`, `POP`, `XTHL`, `SPHL`, `EI`, `DI`, `RIM`, `SIM`, `NOP`, `HLT`.

### 7.3 Addressing Modes of 8085
1. **Immediate Addressing:** 8-bit or 16-bit data is specified directly in the instruction (`MVI B, 05H`, `LXI H, 2500H`, `ADI 10H`).
2. **Register Addressing:** Operands are in internal registers (`MOV A, B`, `ADD D`, `SUB C`).
3. **Direct Addressing:** 16-bit memory address (or 8-bit I/O port) is given directly in the instruction (`LDA 2050H`, `STA 3000H`, `IN 02H`).
4. **Register Indirect Addressing:** Memory address is held in a register pair (`MOV A, M` uses `HL`; `LDAX B` uses `BC`; `STAX D` uses `DE`).
5. **Implied (Implicit) Addressing:** Operand is implicitly the Accumulator or a flag (`CMA`, `RLC`, `STC`, `HLT`, `DAA`).

### 7.4 Writing, Assembling, Executing & Debugging Programs
- **Writing:** Express logic as an algorithm/flowchart, then write mnemonics in Assembly Language.
- **Assembling:** Convert mnemonics into hexadecimal machine code (manually via lookup table or automatically using an **Assembler**).
- **Executing:** Load machine code into RAM (e.g., `2000H`), set PC to `2000H`, and press `GO/EXEC`.
- **Debugging Techniques:**
  - **Single-Stepping:** Executes one instruction at a time, letting you inspect registers and flags after every step.
  - **Breakpoints (`RST`):** Halts execution at a specific address to inspect intermediate memory/register states.
  - **Register / Memory Examine:** Verifies expected values in `A, B-L, PC, SP` and RAM locations.

---

## 8. Important RTU Exam Questions (Unit 2)

1. **Draw and explain the internal architecture of the 8085 microprocessor, including the Flag Register bit format.**
2. **Explain how $AD_0 - AD_7$ are demultiplexed using `ALE` and `74LS373`, and how $\overline{\text{MEMR}}, \overline{\text{MEMW}}, \overline{\text{IOR}}, \overline{\text{IOW}}$ are generated.**
3. **Define Instruction Cycle, Machine Cycle, and T-State. Draw the timing diagram for Opcode Fetch (`MOV A, B`) or `MVI A, 32H`.**
4. **Explain the 5 addressing modes of 8085 with two examples each.**
5. **Interface a $4\text{ KB}$ EPROM and $2\text{ KB}$ RAM with the 8085 microprocessor and show their address maps.**
