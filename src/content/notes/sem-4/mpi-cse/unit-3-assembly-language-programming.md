---
title: "Unit 3: Advanced Assembly Language Programming, Interrupts & Stack"
subject: "MPI_CSE"
semester: 4
year: 2
unitNumber: 3
description: "Complete RTU 4th Sem (4CS3-04) MPI Unit 3 notes: Counters & Time Delays, 8085 Interrupts & RST Instructions, SIM/RIM, 8259 Programmable Interrupt Controller (PIC), Stack & Subroutines, Macros vs Subroutines, and Memory Interfacing."
topics:
  - "Counters & Time Delays"
  - "8085 Interrupts & RST Instructions"
  - "8259 PIC Architecture & ICW/OCW"
  - "Stack, Subroutines & Macros"
  - "Memory Interfacing (74LS138)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Counters and Time Delays

- **Counter**: Uses a register (`MVI C, N`) or 16-bit register pair (`LXI B, N`) as a down-counter with `DCR`/`DCX` and `JNZ` to repeat a task $N$ times.
- **Time Delay**: Deliberately wastes a known number of T-states in a loop to synchronize the $\mu$P with slower peripherals (e.g., LED blinking, debouncing).

### Delay Calculation Example (8-Bit Loop)
```asm
      MVI C, FFH     ; 7 T-states (executed once)
LOOP: DCR C          ; 4 T-states (executed N times)
      JNZ LOOP       ; 10 T-states when true, 7 T-states on final exit
```
- **Total Delay**: $T_{\text{total}} = 7 + (N \times 14) - 3\text{ T-states}$ (multiplied by clock period $T_{\text{clk}}$, e.g., $0.33\;\mu\text{s}$ at $3\text{ MHz}$).
- For longer delays, use a **16-bit register pair** (`LXI B, count` + `DCX B` + `MOV A, B` + `ORA C` + `JNZ`) or **nested loops**.

---

## 2. 8085 Interrupts & RST Instructions

An **Interrupt** is a signal that temporarily suspends the main program so the $\mu$P can execute an **Interrupt Service Routine (ISR)**, then resume the main program.

### Hardware Interrupts in 8085
| Interrupt | Vector Address | Maskable? | Triggering | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **`TRAP`** | `0024H` | **Non-Maskable** | Edge + Level | 1 (Highest) |
| **`RST 7.5`** | `003CH` | Maskable | Rising Edge | 2 |
| **`RST 6.5`** | `0034H` | Maskable | High Level | 3 |
| **`RST 5.5`** | `002CH` | Maskable | High Level | 4 |
| **`INTR`** | External (via $\overline{\text{INTA}}$) | Maskable | High Level | 5 (Lowest) |

### Software Interrupts (`RST 0` – `RST 7`)
- **`RST n`** ($n = 0$ to $7$) are **1-byte** software interrupt instructions that push `PC` onto the stack and jump to vector address **$n \times 8$**:
  - `RST 0` $\to$ `0000H`, `RST 1` $\to$ `0008H`, ..., `RST 7` $\to$ `0038H`.
- Used in **debugging breakpoints**, system calls, and in response to `INTR` (where external hardware places an `RST n` opcode on the data bus during $\overline{\text{INTA}}$).

### Interrupt Control Instructions (`EI`, `DI`, `SIM`, `RIM`)
- **`EI` / `DI`**: Enable / Disable all maskable interrupts globally.
- **`SIM` (Set Interrupt Mask)**: Masks/unmasks `RST 7.5, 6.5, 5.5`, resets `RST 7.5` flip-flop, and outputs serial data on `SOD`.
- **`RIM` (Read Interrupt Mask)**: Reads current masks, pending interrupts, global `IE` flag, and `SID` pin.

---

## 3. 8259 Programmable Interrupt Controller (PIC)

Because 8085 has only one general-purpose `INTR` pin, the **Intel 8259A PIC** manages up to **8 vectored, prioritized interrupts (`IR0–IR7`)**—and up to **64 interrupts** when cascaded (1 Master + 8 Slaves via `CAS0–CAS2`).

### Internal Blocks of 8259A
1. **IRR (Interrupt Request Register)**: Stores all pending `IR0–IR7` requests.
2. **IMR (Interrupt Mask Register)**: Masks/disables selected `IR` lines (`1` = masked).
3. **Priority Resolver**: Determines the highest-priority unmasked request in IRR and compares it against ISR.
4. **ISR (In-Service Register)**: Tracks which interrupt levels are currently being serviced.
5. **Control Logic**: Sends `INT` to 8085 and receives $\overline{\text{INTA}}$ pulses to place the 3-byte `CALL addr` opcode onto the data bus.

### Programming 8259A
- **ICWs (Initialization Command Words, `ICW1–ICW4`)**: Sent once at startup to configure edge/level trigger, single vs. cascade mode, and base vector address.
- **OCWs (Operation Command Words, `OCW1–OCW3`)**: Sent during runtime to update IMR masks (`OCW1`), issue **End of Interrupt (EOI)** / rotate priority (`OCW2`), and read IRR/ISR (`OCW3`).

---

## 4. Stack, Subroutines & Macros

### Stack Implementation & Uses
The **Stack** is a **LIFO (Last-In, First-Out)** region of RAM pointed to by the 16-bit **Stack Pointer (`SP`)**. In 8085, the stack grows **downward** (toward lower addresses):
- **`PUSH Rp`** (or `PUSH PSW`): Decrements `SP` by 1, stores high byte; decrements `SP` by 1, stores low byte.
- **`POP Rp`** (or `POP PSW`): Reads low byte, increments `SP` by 1; reads high byte, increments `SP` by 1.
- *Uses*: Saving registers before subroutines/ISRs, automatically saving `PC` return addresses during `CALL` and interrupts.

### Subroutines (`CALL` & `RET`)
A **Subroutine** is a reusable block of code stored once in memory:
```asm
MAIN:  LXI SP, 4000H   ; Initialize Stack Pointer
       MVI A, 05H
       CALL DELAY      ; Pushes return address onto stack, jumps to DELAY
       HLT

DELAY: MVI C, 10H
WAIT:  DCR C
       JNZ WAIT
       RET             ; Pops return address into PC
```

### Macros vs. Subroutines
| Feature | Macro | Subroutine |
| :--- | :--- | :--- |
| **Expansion** | Code is **copied inline** at every call site during assembly | Code is stored **once** in memory and jumped to at runtime |
| **Memory Usage** | Larger program size (repeated code) | Smaller program size |
| **Execution Speed** | **Faster** (no `CALL`/`RET` overhead) | Slightly slower (`CALL`/`RET` + stack access) |
| **Stack Required?** | No | **Yes** |

---

## 5. Memory Interfacing

To interface a memory chip (RAM or EPROM) of size $2^k$ bytes with the 8085:
1. **Address Lines**: Connect the lower $k$ demultiplexed address lines ($A_{k-1}-A_0$) directly to the memory chip's address pins.
2. **Data Lines**: Connect $D_7-D_0$ to the memory chip's data pins.
3. **Control Signals**: Connect $\overline{\text{RD}}$ to $\overline{\text{OE}}$ (Output Enable) and $\overline{\text{WR}}$ to $\overline{\text{WE}}$ (Write Enable, for RAM only).
4. **Chip Select ($\overline{\text{CS}}$) Decoding**: Combine the remaining upper address lines ($A_{15}-A_k$) with `IO/`$\overline{\text{M}}$ (`= 0`) using NAND gates or a **3-to-8 Decoder (`74LS138`)** to activate $\overline{\text{CS}}$ only within the assigned address range.

*Example*: For an **$8\text{ KB}$ ($2^{13}$) RAM** at **`2000H–3FFFH`**, $A_{12}-A_0$ go to the chip, while $A_{15}, A_{14}, A_{13}$ (`001` binary) + `IO/`$\overline{\text{M}} = 0$ drive output `Y1` of a `74LS138` to enable $\overline{\text{CS}}$.

---

## 6. RTU Exam Important Questions (Unit 3)

1. Write a delay subroutine using a 16-bit register pair and calculate its exact **Time Delay** in T-states.
2. List all **8085 Hardware and Software (`RST`) Interrupts** with their vector addresses and explain **`SIM` and `RIM`**.
3. Draw the block diagram of the **8259 Programmable Interrupt Controller** and explain **IRR, ISR, IMR, ICWs, and OCWs**.
4. Explain **Stack implementation** in 8085 (`PUSH`, `POP`, `CALL`, `RET`) and compare **Macros vs. Subroutines**.
5. Design a **Memory Interfacing** circuit to connect an $8\text{ KB}$ EPROM (`0000H–1FFFH`) and $8\text{ KB}$ RAM (`2000H–3FFFH`) to 8085 using `74LS138`.
