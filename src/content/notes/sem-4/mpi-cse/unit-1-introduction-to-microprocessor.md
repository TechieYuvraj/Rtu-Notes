---
title: "Unit 1: Introduction to Microprocessors & 8085 Architecture"
subject: "MPI_CSE"
semester: 4
year: 2
unitNumber: 1
description: "Complete RTU 4th Sem (4CS3-04) Microprocessor & Interfaces Unit 1 notes: Microprocessor vs Microcontroller, 8085 Architecture, Pin Description, Bus Organization, Multiplexing & De-multiplexing (ALE + 74LS373), Static vs Dynamic RAM, Types of ROM, and Memory Map."
topics:
  - "Microprocessor vs Microcontroller"
  - "8085 Architecture & Flag Register"
  - "8085 Pin Description"
  - "Bus Multiplexing & De-Multiplexing"
  - "SRAM vs DRAM & Types of ROM"
  - "Memory Map"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction to Microprocessors & Microcontrollers

- **Microprocessor ($\mu$P)**: A programmable, clock-driven VLSI silicon chip containing the **CPU** (ALU, registers, control unit). It requires external RAM, ROM, and I/O interfaces to form a working computer (e.g., **Intel 8085**, 8086, x86).
- **Microcontroller ($\mu$C)**: A complete single-chip embedded system integrating CPU + RAM + ROM/Flash + Timers + I/O ports on one IC (e.g., **8051**, AVR, ARM Cortex-M).

| Feature | Microprocessor (e.g., 8085) | Microcontroller (e.g., 8051) |
| :--- | :--- | :--- |
| **On-chip Memory & I/O** | None (must be connected externally) | Built-in RAM, ROM, Timers, and I/O ports |
| **Primary Use** | General-purpose computing | Dedicated embedded control |
| **System Cost & Size** | Higher (needs external support ICs) | Lower, compact single-chip design |
| **Power Consumption** | Higher | Lower (supports sleep modes) |

---

## 2. 8085 Microprocessor Architecture

The **Intel 8085** is an **8-bit** NMOS microprocessor (`8` = 8-bit data bus, `5` = single $+5\text{ V}$ power supply) housed in a **40-pin DIP** package with a **16-bit address bus** (addressing $2^{16} = \mathbf{64\text{ KB}}$ of memory) and ~$3\text{ MHz}$ clock.

### Functional Blocks of 8085
1. **Arithmetic & Logic Unit (ALU) + Accumulator (`A`)**:
   - Performs 8-bit arithmetic (`ADD`, `SUB`) and logic (`AND`, `OR`, `XOR`, rotate) operations.
   - **Accumulator (`A`)** is an 8-bit register holding one operand and storing the final ALU result.
2. **Flag Register (8-bit, 5 Active Flags)**:
   ```text
   | D7 | D6 | D5 | D4 | D3 | D2 | D1 | D0 |
   | S  | Z  | -  | AC | -  | P  | -  | CY |
   ```
   - **`S` (Sign)**: `1` if result MSB ($D_7$) is `1` (negative).
   - **`Z` (Zero)**: `1` if ALU result is `00H`.
   - **`AC` (Auxiliary Carry)**: `1` if carry passes from bit $D_3$ to $D_4$ (used in BCD `DAA`).
   - **`P` (Parity)**: `1` if result has even number of `1`s.
   - **`CY` (Carry)**: `1` if arithmetic generates a carry/borrow out of $D_7$.
3. **General-Purpose Registers**: Six 8-bit registers **`B, C, D, E, H, L`**, usable individually or as 16-bit pairs **`BC`, `DE`, `HL`** (`HL` acts as default memory pointer `M`).
4. **Special-Purpose Registers**:
   - **Program Counter (`PC`, 16-bit)**: Holds the memory address of the **next instruction** to be fetched.
   - **Stack Pointer (`SP`, 16-bit)**: Points to the **top of the stack** in RAM (grows downward).
   - **Instruction Register (`IR`) & Decoder**: Holds the fetched opcode and decodes it for the Timing & Control unit.
5. **Timing & Control Unit**: Generates internal/external synchronization signals (`ALE`, $\overline{\text{RD}}$, $\overline{\text{WR}}$, `IO/`$\overline{\text{M}}$, $S_1, S_0$).
6. **Interrupt Control & Serial I/O Control**: Handles 5 hardware interrupts (`TRAP`, `RST 7.5`, `RST 6.5`, `RST 5.5`, `INTR`) and serial pins (`SID`, `SOD`).

---

## 3. 8085 Pin Description (40-Pin DIP)

1. **Power & Clock**:
   - **$V_{CC}$ (Pin 40)** & **$V_{SS}$ (Pin 20)**: $+5\text{ V}$ supply and Ground.
   - **$X_1, X_2$ (Pins 1, 2)**: Crystal oscillator input (typically $6\text{ MHz}$ crystal $\div 2 = 3\text{ MHz}$ internal clock); **`CLK OUT` (Pin 37)**.
2. **Address & Data Buses**:
   - **$A_{15}-A_8$ (Pins 21–28)**: Unidirectional upper 8 bits of the 16-bit address bus.
   - **$AD_7-AD_0$ (Pins 12–19)**: **Multiplexed** lower 8 address bits ($A_7-A_0$) and bidirectional 8-bit data bus ($D_7-D_0$).
3. **Control & Status Signals**:
   - **`ALE` (Pin 30)**: Address Latch Enable (`1` during $T_1$ when $AD_7-AD_0$ carries address).
   - **$\overline{\text{RD}}$ (Pin 32)** & **$\overline{\text{WR}}$ (Pin 31)**: Active-low Read and Write strobes.
   - **`IO/`$\overline{\text{M}}$ (Pin 34)**: `1` = I/O operation; `0` = Memory operation.
   - **$S_1, S_0$ (Pins 33, 29)**: Status pins indicating machine cycle (`1,1`=Opcode Fetch, `1,0`=Read, `0,1`=Write, `0,0`=Halt).
   - **`READY` (Pin 35)**: Inserts Wait states if a slow peripheral pulls it low.
4. **Interrupts & DMA/Reset**:
   - **Interrupts**: `TRAP` (Pin 6, highest priority, non-maskable), `RST 7.5` (Pin 7), `RST 6.5` (Pin 8), `RST 5.5` (Pin 9), `INTR` (Pin 10), $\overline{\text{INTA}}$ (Pin 11).
   - **DMA**: `HOLD` (Pin 39) & `HLDA` (Pin 38).
   - **Reset**: $\overline{\text{RESET IN}}$ (Pin 36, resets `PC = 0000H`) & `RESET OUT` (Pin 3).
5. **Serial I/O**: `SID` (Pin 5, Serial Input Data) & `SOD` (Pin 4, Serial Output Data).

---

## 4. Bus Organization, Multiplexing & De-Multiplexing

### Bus Concept and Organization
The 8085 uses a three-bus architecture:
- **Address Bus (16-bit, Unidirectional)**: Carries memory/I/O addresses from $\mu$P to peripherals.
- **Data Bus (8-bit, Bidirectional)**: Transfers instructions and data between $\mu$P and memory/I/O.
- **Control Bus**: Carries timing/control signals (`ALE`, $\overline{\text{RD}}$, $\overline{\text{WR}}$, `IO/`$\overline{\text{M}}$).

### Why Multiplex & How to De-Multiplex ($AD_7-AD_0$)
To fit within a **40-pin** package, Intel multiplexed the lower address lines ($A_7-A_0$) and data lines ($D_7-D_0$) onto the same 8 pins ($AD_7-AD_0$):
- During clock cycle **$T_1$**: $AD_7-AD_0$ carries $A_7-A_0$ and **`ALE` goes HIGH (`1`)**.
- During **$T_2$ and $T_3$**: `ALE` goes LOW (`0`), and $AD_7-AD_0$ switches to carry data $D_7-D_0$.

**De-Multiplexing Circuit**: Connect $AD_7-AD_0$ to an **8-bit D-Latch (`74LS373`)** clocked by **`ALE`**:
- When `ALE = 1` ($T_1$), the latch is transparent and captures $A_7-A_0$.
- When `ALE = 0` ($T_2, T_3$), the latch holds $A_7-A_0$ steady on its outputs while $AD_7-AD_0$ transfers data.

---

## 5. Static vs. Dynamic RAM, Types of ROM & Memory Map

### Static RAM (SRAM) vs. Dynamic RAM (DRAM)
| Feature | Static RAM (SRAM) | Dynamic RAM (DRAM) |
| :--- | :--- | :--- |
| **Storage Cell** | 6-transistor **Flip-Flop** | 1 transistor + **1 capacitor** |
| **Refresh Needed?** | **No** (retains data while powered) | **Yes** (periodic refresh every few ms) |
| **Speed & Density** | **Faster**, lower density, costlier | Slower, **high density**, cheaper |
| **Typical Use** | CPU Cache | Main System Memory (RAM) |

### Types of ROM (Non-Volatile)
1. **Mask ROM**: Programmed permanently at the factory during IC fabrication.
2. **PROM (Programmable ROM)**: User-programmable **once** using a PROM burner (fusible links).
3. **EPROM (Erasable PROM)**: Erased by exposing the quartz window to **UV light** (~20 mins) and reprogrammed.
4. **EEPROM (Electrically Erasable PROM)**: Erased and rewritten **electrically** byte-by-byte in-circuit.
5. **Flash Memory**: High-density EEPROM erased in blocks/sectors (SSDs, USB drives, microcontroller firmware).

### Memory Map
The 8085 has a **$64\text{ KB}$** address space (**`0000H` to `FFFFH`**). A **Memory Map** allocates non-overlapping address ranges to ROM and RAM chips via address decoding:
- *Example*:
  - **`0000H – 1FFFH`** ($8\text{ KB}$): **EPROM** (Monitor / Boot program, starts at `0000H` on Reset)
  - **`2000H – 3FFFH`** ($8\text{ KB}$): **SRAM** (User programs, data, and stack)

---

## 6. RTU Exam Important Questions (Unit 1)

1. Differentiate between a **Microprocessor** and a **Microcontroller**.
2. Draw the neat **internal architecture of Intel 8085** and explain all **5 Flags** in the Flag Register.
3. Describe the **8085 pin diagram** and explain `ALE`, `IO/`$\overline{\text{M}}$, `READY`, `HOLD`/`HLDA`, and `TRAP`.
4. Explain **Multiplexing and De-multiplexing** of the $AD_7-AD_0$ bus using **`74LS373` and `ALE`**.
5. Compare **SRAM vs. DRAM**, list **types of ROM**, and explain how a **Memory Map** is designed for 8085.
