---
title: "Unit 4: 8085 Peripheral Interfacing (8255, 8254, 8279)"
subject: "MPI_CSE"
semester: 4
year: 2
unitNumber: 4
description: "Complete RTU 4th Sem (4CS3-04) MPI Unit 4 notes: I/O Interfacing (I/O-Mapped vs Memory-Mapped), 8255 Programmable Peripheral Interface (PPI), 8254 Programmable Interval Timer (6 Modes), and 8279 Keyboard/Display Interface."
topics:
  - "I/O Interfacing (Isolated vs Memory-Mapped)"
  - "8255 PPI Architecture & Modes"
  - "8254 PIT & Operating Modes"
  - "8279 Keyboard & Display Interface"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Interfacing of Input/Output Devices

An 8085 communicates with I/O devices using either **I/O-Mapped I/O** or **Memory-Mapped I/O**:

| Feature | I/O-Mapped I/O (Isolated I/O) | Memory-Mapped I/O |
| :--- | :--- | :--- |
| **Address Width** | 8-bit (`00H–FFH`, max 256 ports) | 16-bit (`0000H–FFFFH`, shares 64 KB space) |
| **Control Signal** | `IO/`$\overline{\text{M}} = 1$ ($\overline{\text{IOR}}$, $\overline{\text{IOW}}$) | `IO/`$\overline{\text{M}} = 0$ ($\overline{\text{MEMR}}$, $\overline{\text{MEMW}}$) |
| **Instructions Used** | `IN port`, `OUT port` only | Any memory instruction (`LDA`, `STA`, `MOV A, M`, `ADD M`) |
| **Decoding Hardware** | Simpler (8 address lines) | Larger (16 address lines) |

- **Data Transfer Schemes**: *Programmed I/O* (CPU polls status), *Interrupt-Driven I/O* (peripheral interrupts CPU when ready), and *DMA* (peripheral transfers blocks directly to/from RAM via `HOLD`/`HLDA`).

---

## 2. 8255 Programmable Peripheral Interface (PPI)

The **Intel 8255A** is a general-purpose parallel I/O IC providing **24 programmable I/O pins** organized into three 8-bit ports: **Port A (`PA7–PA0`)**, **Port B (`PB7–PB0`)**, and **Port C (`PC7–PC0`, split into `PC_upper` and `PC_lower`)**.

### Port Addressing (`A1, A0`)
| `A1` | `A0` | Selected Register |
| :---: | :---: | :--- |
| `0` | `0` | **Port A** |
| `0` | `1` | **Port B** |
| `1` | `0` | **Port C** |
| `1` | `1` | **Control Word Register (CWR)** |

### Operating Modes of 8255
1. **BSR Mode (Bit Set/Reset, $D_7 = 0$)**: Used only for **Port C** to set or reset individual bits (`PC0–PC7`) without disturbing other bits (useful for control/handshake signals).
2. **I/O Mode ($D_7 = 1$)**:
   - **Mode 0 (Simple / Basic I/O)**: Each port (`A`, `B`, `C_upper`, `C_lower`) acts as a simple latched input or output port with no handshaking.
   - **Mode 1 (Strobed / Handshake I/O)**: Ports A and B transfer data using handshake signals (`STB`, `IBF`, `OBF`, `INTR`) borrowed from Port C.
   - **Mode 2 (Bidirectional Bus)**: Only **Port A** can both send and receive data on the same 8 lines using 5 handshake pins from Port C.

### Control Word Format (I/O Mode, $D_7 = 1$)
`[D7=1 | D6 D5: Mode A | D4: PA (1=In,0=Out) | D3: PCu | D2: Mode B | D1: PB | D0: PCl]`
- *Example*: Configure all ports as Output in Mode 0 $\implies$ Control Word = `1000 0000` = **`80H`**.
  ```asm
  MVI A, 80H
  OUT 83H      ; Write 80H to CWR (assuming CWR at port 83H)
  ```

---

## 3. 8254 Programmable Interval Timer (PIT)

The **Intel 8254** generates accurate hardware time delays, event counts, and square-wave clocks, relieving the CPU from software delay loops.

### Architecture & Addressing
- Contains **three independent 16-bit down-counters (`Counter 0`, `Counter 1`, `Counter 2`)**, each with **`CLK`**, **`GATE`** (enable/trigger), and **`OUT`** pins.
- **Addressing (`A1, A0`)**: `00` = Counter 0, `01` = Counter 1, `10` = Counter 2, `11` = Control Word Register.
- **Control Word Format**: `[SC1 SC0 (Select Counter) | RW1 RW0 (Read/Write) | M2 M1 M0 (Mode) | BCD (0=Bin, 1=BCD)]`.

### Six Operating Modes of 8254
1. **Mode 0 — Interrupt on Terminal Count**: `OUT` starts LOW; goes HIGH when counter reaches `0` (used as an event counter / one-shot interrupt).
2. **Mode 1 — Hardware Retriggerable One-Shot**: Rising edge on `GATE` pulls `OUT` LOW for $N$ clock cycles, then returns HIGH.
3. **Mode 2 — Rate Generator**: Periodic divide-by-$N$ pulse generator (`OUT` is HIGH for $N-1$ cycles, LOW for 1 cycle).
4. **Mode 3 — Square Wave Generator**: Produces a symmetric square wave (HIGH for $N/2$, LOW for $N/2$) — commonly used for **baud-rate generation**.
5. **Mode 4 — Software Triggered Strobe**: Loading count starts countdown; `OUT` pulses LOW for 1 clock cycle at terminal count.
6. **Mode 5 — Hardware Triggered Strobe**: Similar to Mode 4, but triggered by a rising edge on `GATE`.

---

## 4. 8279 Programmable Keyboard / Display Interface

The **Intel 8279** simultaneously interfaces a **matrix keyboard** and a **multiplexed LED display** to the 8085 without CPU polling overhead.

### Major Functional Sections
1. **Keyboard Section**:
   - Scans up to an **$8 \times 8$ (64-key) matrix** using scan lines `SL0–SL3` and return lines `RL0–RL7`.
   - Built-in hardware **key debouncing** (~10 ms).
   - **8-byte FIFO / Sensor RAM**: Stores pressed key codes and asserts **`IRQ`** to interrupt the 8085.
   - **2-Key Lockout** (ignores simultaneous second key until first is released) vs. **N-Key Rollover** (records multiple simultaneous key presses in FIFO order).
2. **Display Section**:
   - Drives up to **16 7-segment LEDs** (or 16 digits) via **16-byte Display RAM** and segment outputs `OUT A0–A3` and `OUT B0–B3`.
   - Supports **Left Entry** (typewriter style) and **Right Entry** (calculator style) display modes.

---

## 5. RTU Exam Important Questions (Unit 4)

1. Compare **I/O-Mapped I/O** and **Memory-Mapped I/O** in 8085.
2. Draw the internal block diagram of **8255 PPI**. Explain **BSR mode** and **Modes 0, 1, and 2** with control word format.
3. Draw the block diagram of **8254 PIT** and explain all **6 operating modes**.
4. Explain the architecture, keyboard scanning (**2-key lockout vs. N-key rollover**), and display section of **8279**.
