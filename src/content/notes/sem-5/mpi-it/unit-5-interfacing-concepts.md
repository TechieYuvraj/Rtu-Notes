---
title: "Unit 5: Interfacing Concepts"
subject: "MPI_IT"
semester: 5
year: 3
unitNumber: 5
description: "I/O ports and device interfacing, 8085 interrupts (hardware/software, SIM/RIM), Programmable Interrupt Controller 8259A, and Programmable Peripheral Interface 8255A (modes, control word, BSR)."
topics:
  - "I/O Ports & Device Interfacing"
  - "Interrupts in 8085 (Hardware, Software, SIM & RIM)"
  - "Programmable Interrupt Controller (8259A)"
  - "Programmable Peripheral Interface (8255A)"
  - "8255A Operating Modes & Control Word Format"
status: "published"
updatedAt: "2026-12-24"
---

# Unit 5: Interfacing Concepts

> **RTU Syllabus (`5IT3-01: Microprocessor And Interfaces` — SN 6, 05 Hours):**  
> *Interfacing Concepts: Ports, Interfacing Of I/O Devices, Interrupts In 8085, Programmable Interrupt Controller 8259A, Programmable Peripheral Interface 8255A.*

---

## 1. I/O Ports & Interfacing of I/O Devices

An **I/O Port** is a hardware interface (buffer or latch) assigned a unique address that connects external peripheral devices (keyboards, LEDs, ADCs, printers) to the microprocessor's system bus.

### 1.1 Basic Input & Output Port Hardware
1. **Input Port (Tri-State Buffer — e.g., `74LS244`):**
   - Keeps peripheral signals isolated from the data bus (`Hi-Z`) until selected.
   - When the CPU executes `IN port`, the address decoder + $\overline{\text{IOR}}$ enable the buffer (`OE` low), placing the 8-bit input data onto $D_0 - D_7$ for the Accumulator to read.
2. **Output Port (Octal D-Latch — e.g., `74LS373` / `74LS374`):**
   - Because data on $D_0 - D_7$ is valid only for a few hundred nanoseconds during `OUT port`, an output port **latches** (holds) the data for slow devices like LEDs or relays.
   - Enabled by the address decoder + $\overline{\text{IOW}}$.

### 1.2 Data Transfer Schemes
- **Programmed I/O (Polling):** CPU continuously checks a status bit in a loop until the I/O device is ready (wastes CPU cycles).
- **Interrupt-Driven I/O:** Peripheral asserts an interrupt pin only when ready; CPU pauses its main task to run an ISR (high CPU efficiency).
- **Direct Memory Access (DMA):** A dedicated DMA controller (e.g., `8257`/`8237`) asserts `HOLD`, receives `HLDA`, and transfers bulk data directly between I/O and RAM without CPU intervention.

---

## 2. Interrupts in 8085

An **interrupt** is a signal that temporarily suspends the normal execution of the main program so the microprocessor can execute an **Interrupt Service Routine (ISR)** and then resume via `RET`.

### 2.1 Hardware Interrupts (5 Pins, Highest to Lowest Priority)

| Interrupt | Priority | Maskable? | Vectored? | Vector Address | Triggering |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **`TRAP` (`RST 4.5`)** | 1 (Highest) | **No** (NMI) | Yes | `0024H` | Edge & Level (both) |
| **`RST 7.5`** | 2 | Yes | Yes | `003CH` | Positive-edge triggered |
| **`RST 6.5`** | 3 | Yes | Yes | `0034H` | High-level sensitive |
| **`RST 5.5`** | 4 | Yes | Yes | `002CH` | High-level sensitive |
| **`INTR`** | 5 (Lowest) | Yes | **No** | Provided via $\overline{\text{INTA}}$ | High-level sensitive |

### 2.2 Software Interrupts (`RST 0` – `RST 7`)
Eight 1-byte instructions (`RST 0` through `RST 7`) that act like `CALL` to fixed vector addresses:

$$\text{Vector Address} = n \times 8 \quad (\text{in Hex})$$

- `RST 0`: `0000H`, `RST 1`: `0008H`, `RST 2`: `0010H`, ..., `RST 7`: `0038H`.

### 2.3 Interrupt Control Instructions (`EI`, `DI`, `SIM`, `RIM`)
- **`EI` (Enable Interrupts):** Sets the internal Interrupt Enable flip-flop (`IE = 1`), enabling maskable interrupts.
- **`DI` (Disable Interrupts):** Resets `IE = 0`, disabling all maskable interrupts (`TRAP` cannot be disabled).
- **`SIM` (Set Interrupt Mask):** Writes Accumulator bits $D_7 - D_0$ to mask/unmask `RST 7.5/6.5/5.5`, reset the `RST 7.5` flip-flop (`R7.5`), and output serial data on `SOD`:

| $D_7$ | $D_6$ | $D_5$ | $D_4$ | $D_3$ | $D_2$ | $D_1$ | $D_0$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `SOD` | `SDE` | `X` | `R7.5` | `MSE` | `M7.5` | `M6.5` | `M5.5` |

  *(Set `MSE = 1` to apply masks `M7.5, M6.5, M5.5`, where `1` = masked/disabled and `0` = enabled.)*
- **`RIM` (Read Interrupt Mask):** Reads `SID`, pending interrupts (`I7.5, I6.5, I5.5`), `IE` status, and current mask bits into `A`.

---

## 3. Programmable Interrupt Controller — Intel `8259A`

Because 8085 has only one general-purpose `INTR` pin, the **Intel `8259A` PIC** expands a single `INTR` line to **8 prioritized vectored interrupts** (`IR0–IR7`)—and up to **64 interrupts** by cascading one master `8259A` with up to 8 slave `8259A`s.

### 3.1 Internal Architecture of `8259A`
1. **Interrupt Request Register (`IRR`):** 8-bit register storing all currently active incoming interrupt requests (`IR0–IR7`).
2. **Interrupt Mask Register (`IMR`):** 8-bit register storing mask bits (`1` = masked, `0` = unmasked) for each `IR` line.
3. **In-Service Register (`ISR`):** 8-bit register recording which interrupt levels are currently being serviced.
4. **Priority Resolver:** Evaluates `IRR`, `IMR`, and `ISR` to select the highest-priority unmasked pending request and assert `INT` to the CPU.
5. **Control Logic & Data Bus Buffer:** Interfaces to `D0–D7`, $\overline{\text{RD}}$, $\overline{\text{WR}}$, $\overline{\text{CS}}$, $A_0$, `INT`, and $\overline{\text{INTA}}$.
6. **Cascade Buffer / Comparator (`CAS0–CAS2`, $\overline{\text{SP}}/\overline{\text{EN}}$):** Coordinates master–slave `8259A` chips.

### 3.2 Interrupt Sequence with 8085
1. Peripheral asserts `IRi`; if unmasked and higher priority than `ISR`, `8259A` asserts `INT` $\to$ 8085 `INTR`.
2. 8085 finishes current instruction and sends **first $\overline{\text{INTA}}$ pulse**; `8259A` places `CALL` opcode (`CDH`) on the data bus.
3. 8085 sends **second and third $\overline{\text{INTA}}$ pulses**; `8259A` places the 16-bit ISR vector address (low byte, then high byte) onto the data bus, and sets the corresponding `ISR` bit.
4. At the end of the ISR, an **End of Interrupt (`EOI`)** command clears the `ISR` bit.

### 3.3 Priority & Command Words
- **Priority Modes:** Fully Nested Mode (default: `IR0` highest, `IR7` lowest), Automatic Rotation, Specific Rotation, Special Mask Mode, and Polled Mode.
- **Command Words:**
  - **`ICW1 – ICW4` (Initialization Command Words):** Programmed at startup to set trigger mode (edge/level), single vs. cascade, 8085 vs. 8086 mode, and base vector address.
  - **`OCW1 – OCW3` (Operational Command Words):** Programmed during runtime to set/read `IMR` (`OCW1`), issue `EOI` / rotate priority (`OCW2`), and read `IRR`/`ISR` (`OCW3`).

---

## 4. Programmable Peripheral Interface — Intel `8255A`

The **Intel `8255A` PPI** is a general-purpose programmable I/O chip with **24 I/O pins** organized into three 8-bit ports:
- **Port A (`PA0–PA7`)**
- **Port B (`PB0–PB7`)**
- **Port C (`PC0–PC7`)**, split into **Port C Upper (`PC4–PC7`)** and **Port C Lower (`PC0–PC3`)**.

Internally, ports are grouped into:
- **Group A:** Port A + Port C Upper (`PC4–PC7`)
- **Group B:** Port B + Port C Lower (`PC0–PC3`)

### 4.1 Port Addressing ($A_1, A_0$)

| $\overline{\text{CS}}$ | $A_1$ | $A_0$ | Selected Register / Port |
| :---: | :---: | :---: | :--- |
| `0` | `0` | `0` | **Port A** |
| `0` | `0` | `1` | **Port B** |
| `0` | `1` | `0` | **Port C** |
| `0` | `1` | `1` | **Control Word Register (CWR)** (Write-only) |
| `1` | `X` | `X` | Chip deselected (Data bus `Hi-Z`) |

### 4.2 Operating Modes of `8255A`
1. **Mode 0 (Basic / Simple I/O):** Ports A, B, C-upper, and C-lower can be independently configured as simple latched outputs or unlatched inputs (no handshaking).
2. **Mode 1 (Strobed I/O):** Port A and/or Port B transfer data with **handshaking signals** ($\overline{\text{STB}}$, `IBF`, $\overline{\text{OBF}}$, $\overline{\text{ACK}}$, `INTR`) provided by Port C pins.
3. **Mode 2 (Strobed Bidirectional Bus I/O):** **Port A only** acts as an 8-bit bidirectional data bus with 5 Port C pins (`PC3–PC7`) providing handshaking; Port B operates in Mode 0 or 1.

### 4.3 Control Word Register (CWR) Format

#### A. I/O Mode Format ($D_7 = 1$)
| $D_7$ | $D_6$ | $D_5$ | $D_4$ | $D_3$ | $D_2$ | $D_1$ | $D_0$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`1`** (I/O Mode) | **Mode A** (`00`=M0, `01`=M1, `1X`=M2) | **Port A** (`1`=In, `0`=Out) | **PC Upper** (`1`=In, `0`=Out) | **Mode B** (`0`=M0, `1`=M1) | **Port B** (`1`=In, `0`=Out) | **PC Lower** (`1`=In, `0`=Out) |

#### B. Bit Set/Reset (BSR) Mode Format ($D_7 = 0$)
Used to **set (`1`) or reset (`0`) any single bit (`PC0–PC7`) of Port C** without disturbing the other bits (ideal for toggling control/LED lines):
- $D_7 = 0$, $D_6 - D_4 = \text{XXX}$ (don't care, usually `000`), $D_3 - D_1$ = Bit select (`000` for `PC0` to `111` for `PC7`), $D_0$ = `1` (Set) or `0` (Reset).

### 4.4 Solved Example: `8255A` Control Word & Initialization
**Problem:** Configure `8255A` in Mode 0 with **Port A = Output**, **Port B = Input**, **Port C Upper = Input**, and **Port C Lower = Output**. Assume CWR address is `83H`. Find the Control Word and write the 8085 initialization code.

**Solution:**
- $D_7 = 1$ (I/O Mode)
- $D_6 D_5 = 00$ (Port A Mode 0)
- $D_4 = 0$ (Port A = Output)
- $D_3 = 1$ (PC Upper = Input)
- $D_2 = 0$ (Port B Mode 0)
- $D_1 = 1$ (Port B = Input)
- $D_0 = 0$ (PC Lower = Output)
- Control Word = `1000 1010`$_2$ = **`8AH`**.

```asm
MVI A, 8AH      ; Load Control Word 8AH
OUT 83H         ; Write to 8255A Control Word Register (83H)
```

---

## 5. Important RTU Exam Questions (Unit 5)

1. **Explain the 5 hardware interrupts of 8085 in order of priority with their vector addresses and trigger types.**
2. **Explain the `SIM` and `RIM` instructions of 8085 with their bit formats.**
3. **Draw and explain the block diagram of the `8259A` Programmable Interrupt Controller. Explain `IRR`, `ISR`, `IMR`, and the `ICW`/`OCW` sequence.**
4. **Draw and explain the internal architecture of the `8255A` PPI and its operating modes (Mode 0, Mode 1, Mode 2, and BSR mode).**
5. **Find the `8255A` control word for a given port configuration and write an 8085 routine to initialize it and set/reset `PC4` using BSR mode.**
