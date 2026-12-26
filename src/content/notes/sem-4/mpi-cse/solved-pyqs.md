---
title: "Solved PYQs"
subject: "MPI_CSE"
semester: 4
year: 2
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Microprocessor & Interfaces (RTU Semester 4 — 4AID3-04 / 4CAI3-04, Code 4E1304) for April–May 2026, 2025, and 2024."
topics:
  - "8085 Architecture, Pinout, Bus De-multiplexing & Timing Diagrams"
  - "8085 Instruction Set, Addressing Modes & Assembly Programming"
  - "Interrupts (TRAP, RST 7.5/6.5/5.5, INTR), RIM/SIM & Time Delays"
  - "Memory Interfacing (EPROM/RAM) & Address Decoding"
  - "Peripheral ICs (8255 PPI, 8254 PIT, 8259 PIC, 8251 USART, 8279)"
  - "Serial & Parallel Interfaces (RS-232C, RS-422A, Centronics, IEEE-488, LCD)"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 4 Microprocessor & Interfaces** (`4AID3-04` / `4CAI3-04`, Paper Code `4E1304`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. IV-Sem (Main/Back) Exam April–May 2026 (`4E1304`)

- **Course / Subject:** `4AID3-04` Microprocessor & Interfaces (`CS, AID, CAI, CCS, CDS, CIT, CSR`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is a microprocessor based computer?
**Answer:**  
A **microprocessor-based computer** (microcomputer) is a digital computing system built around a microprocessor CPU (such as Intel 8085) connected via address, data, and control buses to external memory (RAM/ROM) and I/O devices.

---

#### Q.2 Explain de-multiplexing of buses.
**Answer:**  
In 8085, the lower 8 address lines ($A_0$–$A_7$) and data lines ($D_0$–$D_7$) are time-multiplexed on `AD0–AD7`. **De-multiplexing** uses an external 8-bit latch (`74LS373`) controlled by the **`ALE`** (Address Latch Enable) signal to separate $A_0$–$A_7$ during $T_1$ from $D_0$–$D_7$ during $T_2$–$T_3$.

---

#### Q.3 What is meant by liquid crystal display?
**Answer:**  
A **Liquid Crystal Display (LCD)** is a flat-panel, low-power alphanumeric/graphic display that modulates polarized light using liquid crystal molecules controlled by electric fields (e.g., 16×2 character LCD with HD44780 controller).

---

#### Q.4 Why do you need 8255 chip?
**Answer:**  
The **8255 Programmable Peripheral Interface (PPI)** provides **24 programmable parallel I/O pins** (Ports A, B, and C) to interface slow parallel peripherals (keyboards, LEDs, ADCs, printers) with the 8085 microprocessor.

---

#### Q.5 What are direct addressing modes?
**Answer:**  
In **Direct Addressing Mode**, the 16-bit memory address or 8-bit I/O port address of the operand is specified directly inside the instruction itself (e.g., `LDA 2500H`, `STA 3000H`, `IN 01H`).

---

#### Q.6 What is an instruction cycle?
**Answer:**  
An **instruction cycle** is the total time required by the microprocessor to **fetch, decode, and execute** one complete instruction, consisting of one to five machine cycles (typically 1–6 bytes/6–18 T-states).

---

#### Q.7 Is there a relation between T state, machine cycle & frequency?
**Answer:**  
Yes:
- One **T-state** $= 1 / f_{\text{clk}}$ (one clock period, where $f_{\text{clk}}$ is the operating frequency, e.g., $3\text{ MHz} \implies T = 0.333\;\mu\text{s}$).
- One **Machine Cycle** consists of **3 to 6 T-states**.

---

#### Q.8 What are serial/parallel interfaces?
**Answer:**  
- **Serial Interface:** Transfers data **1 bit at a time** over a single line (e.g., RS-232C, 8251 USART).
- **Parallel Interface:** Transfers **multiple bits (e.g., 8 bits) simultaneously** over parallel wires (e.g., Centronics, 8255 PPI).

---

#### Q.9 Define macro in microprocessor 8085.
**Answer:**  
A **macro** is a named block of assembly instructions defined once (`MACRO` ... `ENDM`) that is expanded inline by the assembler wherever its name is invoked, avoiding subroutine call/return overhead.

---

#### Q.10 What do you mean by machine language?
**Answer:**  
**Machine language** is the lowest-level programming language consisting purely of binary (`0` and `1`) or hexadecimal opcodes and operands that the microprocessor hardware executes directly without translation.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 State the difference between Trap and other interrupts.
**Answer:**

| Feature | `TRAP` | Other Interrupts (`RST 7.5, 6.5, 5.5, INTR`) |
| :--- | :--- | :--- |
| **Maskability** | **Non-maskable** (cannot be disabled by `DI` or `SIM`) | **Maskable** (disabled by `DI` or `SIM` mask) |
| **Priority** | **Highest priority** among all 8085 interrupts | Lower priority (`RST 7.5 > 6.5 > 5.5 > INTR`) |
| **Triggering** | Both **edge and level** triggered | `RST 7.5`: edge; `RST 6.5, 5.5, INTR`: level |
| **Vector Address** | Fixed vector **`0024H`** | `RST 7.5: 003CH`, `6.5: 0034H`, `5.5: 002CH`; `INTR`: non-vectored |
| **Use Case** | Critical emergencies (power failure, parity error) | Normal peripheral I/O requests |

---

#### Q.2 State the difference between Centronics and IEEE 488 parallel interfaces.
**Answer:**

| Feature | Centronics Parallel Interface | IEEE-488 (GPIB / HPIB) |
| :--- | :--- | :--- |
| **Primary Use** | Unidirectional host-to-**printer** interface | Bidirectional **instrumentation & test equipment** bus |
| **Connector** | 36-pin Centronics / 25-pin DB-25 | 24-pin IEEE-488 stackable connector |
| **Data Direction** | Primarily simplex (PC $\to$ Printer) | Bidirectional 8-bit parallel |
| **Device Support** | Point-to-point (1 device) | Multi-device bus (up to 15 devices: Talkers, Listeners, Controller) |
| **Handshaking** | `STROBE`, `ACK`, `BUSY` | 3-wire handshake (`DAV`, `NRFD`, `NDAC`) |

---

#### Q.3 Explain the classification of instructions in general.
**Answer:**  
8085 instructions are classified into **five functional groups** (and by byte length: 1-byte, 2-byte, 3-byte):
1. **Data Transfer Group:** Copies data without modifying flags (e.g., `MOV`, `MVI`, `LDA`, `STA`, `LXI`).
2. **Arithmetic Group:** Performs addition, subtraction, increment/decrement (e.g., `ADD`, `ADI`, `SUB`, `INR`, `DCR`).
3. **Logical Group:** Performs bitwise AND, OR, XOR, rotate, compare (e.g., `ANA`, `ORA`, `XRA`, `CMP`, `RLC`).
4. **Branching Group:** Alters sequential program flow (e.g., `JMP`, `JZ`, `CALL`, `RET`, `RST`).
5. **Machine Control Group:** Controls processor state, stack, and interrupts (e.g., `HLT`, `NOP`, `EI`, `DI`, `SIM`, `RIM`).

---

#### Q.4 Draw the Flag register format and explain the individual flags.
**Answer:**  
The 8085 has an **8-bit Flag Register** containing **5 active status flags**:

```text
  D7    D6    D5    D4    D3    D2    D1    D0
+-----+-----+-----+-----+-----+-----+-----+-----+
|  S  |  Z  |  X  | AC  |  X  |  P  |  X  | CY  |
+-----+-----+-----+-----+-----+-----+-----+-----+
  (X = Undefined / Don't care)
```

1. **Sign Flag (`S`, D7):** Set (`1`) if the MSB (D7) of the result is `1` (negative in 2's complement); otherwise `0`.
2. **Zero Flag (`Z`, D6):** Set (`1`) if the ALU result is `00H`; otherwise `0`.
3. **Auxiliary Carry (`AC`, D4):** Set (`1`) if there is a carry/borrow between bit D3 and bit D4 (used internally by `DAA` for BCD arithmetic).
4. **Parity Flag (`P`, D2):** Set (`1`) if the result has an **even** number of `1`s; `0` for odd parity.
5. **Carry Flag (`CY`, D0):** Set (`1`) if an addition produces a carry-out from D7 or subtraction requires a borrow.

---

#### Q.5 Explain memory interfacing in microprocessor 8085.
**Answer:**  
**Memory interfacing** connects external RAM/ROM chips to the 8085 so the CPU can read/write specific address ranges without bus contention:
1. **Address Bus Connection:** Lower address lines ($A_0$–$A_k$) connect directly to the memory chip's address pins to select a location inside the chip.
2. **Address Decoding:** Remaining upper address lines ($A_{k+1}$–$A_{15}$) are fed into a decoder (`74LS138`) or logic gates to generate the active-low **Chip Select ($\overline{\text{CS}}$)** signal for a unique address block.
3. **Control Signals:** $\overline{\text{MEMR}}$ (from `IO/M'` + `RD'`) connects to the chip's $\overline{\text{OE}}$ (Output Enable), and $\overline{\text{MEMW}}$ connects to $\overline{\text{WE}}$ (Write Enable, for RAM only).
4. **Data Bus:** De-multiplexed $D_0$–$D_7$ lines connect directly to the memory chip's data pins.

---

#### Q.6 Explain RIM format.
**Answer:**  
**`RIM` (Read Interrupt Mask)** is a 1-byte instruction that loads an 8-bit status word into the **Accumulator (`A`)** showing interrupt masks, pending interrupts, and serial input (`SID`):

```text
  D7     D6     D5     D4     D3     D2     D1     D0
+------+------+------+------+------+------+------+------+
| SID  | I7.5 | I6.5 | I5.5 |  IE  | M7.5 | M6.5 | M5.5 |
+------+------+------+------+------+------+------+------+
```
- **D7 (`SID`):** Serial Input Data pin state (`0` or `1`).
- **D6–D4 (`I7.5, I6.5, I5.5`):** Pending interrupt status (`1` = interrupt pending).
- **D3 (`IE`):** Interrupt Enable flag (`1` = interrupts enabled via `EI`).
- **D2–D0 (`M7.5, M6.5, M5.5`):** Interrupt mask bits (`1` = masked/disabled, `0` = unmasked).

---

#### Q.7 Write a program to subtract two 8-bit numbers.
**Answer:**
```assembly
; Subtract two 8-bit numbers (45H - 23H) and store result at 2500H
        MVI A, 45H      ; Load minuend into Accumulator
        MVI B, 23H      ; Load subtrahend into register B
        SUB B           ; A = A - B (45H - 23H = 22H)
        STA 2500H       ; Store difference at memory location 2500H
        HLT             ; Stop execution
```

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.18 Write a program to add seven 8-bit numbers located at `C020H` onwards. Place the result at location `C200H` onwards.
**Answer:**  
Since adding seven 8-bit numbers can exceed `FFH` (8 bits), we maintain a **16-bit sum** (`A` = lower byte, `B` = carry/upper byte) stored at `C200H` (LSB) and `C201H` (MSB):

```assembly
        LXI H, C020H    ; HL points to start of 7 numbers (C020H - C026H)
        MVI C, 07H      ; Counter C = 7
        MVI A, 00H      ; Clear Accumulator (LSB of sum)
        MVI B, 00H      ; Clear register B (MSB / carry count)
LOOP:   ADD M           ; A = A + [HL]
        JNC SKIP        ; If no carry, skip incrementing B
        INR B           ; Carry generated: B = B + 1
SKIP:   INX H           ; Point to next number
        DCR C           ; Decrement counter
        JNZ LOOP        ; Repeat until all 7 numbers are added
        STA C200H       ; Store LSB of sum at C200H
        MOV A, B        ; Move MSB (carry) to A
        STA C201H       ; Store MSB at C201H
        HLT             ; Halt
```

---

#### Q.19 Describe the working of 8279 chip.
**Answer:**  
The **Intel 8279** is a **Programmable Keyboard / Display Interface** IC designed to offload keyboard scanning and multiplexed 7-segment display refreshing from the CPU.

**Key Functional Blocks & Working:**
1. **Keyboard Section:**
   - **Scan Lines (`SL0–SL3`):** Continuously scan up to a $8 \times 8$ (64-key) matrix using an internal 4-bit scan counter and 4-to-16 decoder.
   - **Return Lines (`RL0–RL7`):** Detect key closures; built-in **debounce logic** waits ~10 ms to eliminate mechanical contact bounce.
   - **8-Byte FIFO / Sensor RAM:** Stores debounced keycodes (with 2-key lockout or N-key rollover) and asserts `IRQ` to interrupt the 8085 only when a valid key is pressed.
2. **Display Section:**
   - **16 × 8 Display RAM:** Stores display digits/segments written by the CPU.
   - **Output Lines (`OUT A0–A3`, `OUT B0–B3`):** Continuously multiplexes and refreshes up to 16 7-segment LED digits synchronized with `SL0–SL3`.
3. **CPU Interface:** Connects via `D0–D7`, `RD'`, `WR'`, `CS'`, `A0` (Control/Data select), and `IRQ`.

---

#### Q.20 Explain the different modes of working of 8259 chip.
**Answer:**  
The **Intel 8259A Programmable Interrupt Controller (PIC)** manages up to 8 vectored interrupts (`IR0–IR7`, expandable to 64 via cascading) and operates in the following modes:

1. **Fully Nested Mode (Default):**  
   `IR0` has highest priority and `IR7` has lowest. While servicing an interrupt, higher-priority requests can preempt it, whereas equal or lower-priority requests are blocked until `EOI` (End of Interrupt).
2. **Rotating Priority Mode:**  
   Equalizes priority among peripherals:
   - *Automatic Rotation:* After an `IR_x` is serviced, it becomes the lowest priority (`(x+1)` becomes highest).
   - *Specific Rotation:* Programmer explicitly sets the lowest-priority `IR` line via `OCW2`.
3. **Special Mask Mode:**  
   Allows lower-priority interrupts to be enabled while still inside a higher-priority ISR by masking only the current level in `IMR`.
4. **Polled Mode:**  
   Disables `INT` output; the CPU polls the 8259 status word to identify the highest-priority pending interrupt.
5. **Cascade Mode (Master–Slave):**  
   One Master 8259 connects to up to 8 Slave 8259s via `CAS0–CAS2` lines to handle up to 64 interrupts.
6. **Buffered Mode:**  
   Uses `SP'/EN'` as an enable signal for bidirectional bus buffers in large systems.

---

#### Q.21 What is the use of USART 8251? Explain its working.
**Answer:**  
The **Intel 8251A USART (Universal Synchronous/Asynchronous Receiver/Transmitter)** converts parallel data from the 8085 into serial bit streams for transmission (and vice versa for reception), supporting both asynchronous (UART) and synchronous serial communication.

**Working:**
1. **CPU Data Bus Buffer & Read/Write Control:** Connects to 8085 (`D0–D7`, `RD'`, `WR'`, `CS'`, `C/D'`). `C/D' = 1` selects Mode/Command/Status registers; `C/D' = 0` selects Data.
2. **Initialization:** CPU writes a **Mode Word** (baud factor, character length 5–8 bits, parity, stop bits) followed by a **Command Word** (`TxEN`, `RxEN`, error reset, `DTR`, `RTS`).
3. **Transmitter (`TxD`, `TxRDY`, `TxE`):** Accepts parallel byte from CPU into `Tx` buffer, adds start/parity/stop bits, and shifts out bits serially on `TxD` at `TxC'` clock rate.
4. **Receiver (`RxD`, `RxRDY`):** Samples incoming serial bits on `RxD` at `RxC'` clock, strips framing bits, checks parity/framing/overrun errors, and asserts `RxRDY` when a full byte is ready for CPU read.
5. **Modem Control:** Provides handshake signals `DTR'`, `DSR'`, `RTS'`, `CTS'`.

---

#### Q.22 Write a program to place a list of 6 data from location `C400H` onwards to `C700H` onwards.
**Answer:**
```assembly
        LXI H, C400H    ; HL = source block starting address (C400H)
        LXI D, C700H    ; DE = destination block starting address (C700H)
        MVI C, 06H      ; Counter C = 6 bytes
LOOP:   MOV A, M        ; Read byte from source [HL]
        STAX D          ; Store byte to destination [DE]
        INX H           ; Increment source pointer
        INX D           ; Increment destination pointer
        DCR C           ; Decrement byte counter
        JNZ LOOP        ; Repeat until all 6 bytes are copied
        HLT             ; Stop execution
```

---

## Paper 2: B.Tech. IV-Sem (Main / Back) Exam. 2025 (`4E1304`)

- **Course / Subject:** `4AID3-04` Microprocessor & Interfaces (`CS, AID, CAI, CCS, CDS, CIT`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Discuss the concept of static RAM.
**Answer:**  
**Static RAM (SRAM)** is volatile semiconductor memory that stores each bit using a **6-transistor flip-flop (bistable latch)**. Unlike DRAM, it retains data without periodic refreshing as long as power is supplied and offers faster access times.

---

#### Q.2 Differentiate between microprocessor and microcontroller.
**Answer:**
- **Microprocessor (e.g., 8085):** CPU on a single chip requiring external RAM, ROM, and I/O ports; used in general-purpose computing.
- **Microcontroller (e.g., 8051):** Integrates CPU, RAM, ROM, timers, and I/O ports on one chip; used in dedicated embedded systems.

---

#### Q.3 What do you mean by stack pointer?
**Answer:**  
The **Stack Pointer (SP)** is a 16-bit register in 8085 that holds the memory address of the **top of the stack** in RAM; it decrements on `PUSH`/`CALL` and increments on `POP`/`RET`.

---

#### Q.4 Define instruction cycle.
**Answer:**  
An **instruction cycle** is the complete sequence of steps (fetch, decode, and execute) required by the CPU to process one instruction, composed of one or more machine cycles.

---

#### Q.5 Explain the purpose of `READY` and `HOLD` pins of 8085 MP.
**Answer:**
- **`READY` (Input):** Synchronizes slower peripherals/memory with 8085; if `READY = 0`, 8085 inserts Wait states (`T_w`).
- **`HOLD` (Input):** Used by external DMA controllers to request control of the address, data, and control buses (`HLDA` acknowledges).

---

#### Q.6 Draw the flag register of 8085 and explain.
**Answer:**  
`[ D7: S | D6: Z | D5: X | D4: AC | D3: X | D2: P | D1: X | D0: CY ]`  
- `S`: Sign (1 if MSB=1), `Z`: Zero (1 if result=0), `AC`: Auxiliary Carry (D3$\to$D4), `P`: Parity (1 if even 1s), `CY`: Carry/Borrow.

---

#### Q.7 What is `WZ` pair in 8085 microprocessor?
**Answer:**  
The **`WZ` pair** consists of two internal 8-bit temporary registers (`W` and `Z`) not accessible to the programmer, used by 8085 internally to hold 16-bit addresses/operands during `JMP`, `CALL`, and `XTHL` execution.

---

#### Q.8 Discuss `XTHL` instruction of 8085 microprocessor.
**Answer:**  
**`XTHL` (Exchange Top of Stack with HL)** exchanges the contents of register `L` with the memory location pointed to by `SP`, and register `H` with `SP + 1` (`L <-> [SP]`, `H <-> [SP+1]`).

---

#### Q.9 What are the methods of passing parameters to subroutines?
**Answer:**  
Parameters are passed to 8085 subroutines via:
1. **CPU Registers** (fastest, limited count).
2. **Memory / Parameter Block** (passing base pointer in `HL`).
3. **Stack** (`PUSH`ing arguments before `CALL`).

---

#### Q.10 What is BSR command of 8255 PPI?
**Answer:**  
**BSR (Bit Set/Reset) mode** of 8255 (`D7 = 0` in Control Word) allows setting or resetting any individual bit (`PC0–PC7`) of **Port C** without affecting other pins—useful for handshake/control signals.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Discuss the concept of multiplexing and de-multiplexing of buses in 8085 MP.
**Answer:**  
To save IC pins, Intel 8085 **time-multiplexes** the lower 8 address bits ($A_0$–$A_7$) and 8 data bits ($D_0$–$D_7$) on pins `AD0–AD7`:
- During **$T_1$** of every machine cycle, `AD0–AD7` carries $A_0$–$A_7$ and **`ALE` goes HIGH**.
- During **$T_2$–$T_3$**, `AD0–AD7` carries data $D_0$–$D_7$.

**De-multiplexing using `74LS373` Latch:**
```text
  8085 [AD0-AD7] ---+---> [ 74LS373 Latch ] ---> A0 - A7 (Address Bus)
                    |             ^
  8085 [ALE] -------|-------------+ (LE / G pin)
                    |
                    +--------------------------> D0 - D7 (Data Bus)
```
On the falling edge of `ALE`, the latch captures $A_0$–$A_7$ and holds it stable for the remainder of the cycle while `AD0–AD7` becomes the bidirectional data bus.

---

#### Q.2 What are the different addressing modes in 8085 MP? Discuss each with suitable example.
**Answer:**  
1. **Immediate Addressing:** Operand is given inside the instruction (e.g., `MVI A, 25H`, `LXI H, 2050H`).
2. **Register Addressing:** Operand is in a general-purpose register (e.g., `MOV A, B`, `ADD C`).
3. **Direct Addressing:** 16-bit memory or 8-bit port address is specified directly (e.g., `LDA 3000H`, `STA 2500H`).
4. **Register Indirect Addressing:** Memory address of operand is held in a register pair (`HL`, `BC`, `DE`) (e.g., `MOV A, M`, `LDAX B`).
5. **Implied / Implicit Addressing:** Operand is fixed/implied by the opcode itself (e.g., `CMA`, `RLC`, `HLT`, `STC`).

---

#### Q.3 Calculate the total delay produced by using an 8-bit register.
**Answer:**  
Consider a standard 8-bit register delay loop in 8085 (assuming $f_{\text{clk}} = 3\text{ MHz}$, so $1\text{ T-state} = 0.333\;\mu\text{s}$) with maximum count $N = 255$ (`FFH`):
```assembly
        MVI B, FFH      ; 7 T-states (executed once)
LOOP:   DCR B           ; 4 T-states (executed N times)
        JNZ LOOP        ; 10 T-states (N-1 times) / 7 T-states (last iteration)
```
- **Total T-states:**
  $$T_{\text{total}} = 7 + (N \times 4) + (N - 1) \times 10 + 7 = 7 + 14N - 3 = 14N + 4$$
- For $N = 255$ (`FFH`):
  $$T_{\text{total}} = 14(255) + 4 = 3574\text{ T-states}$$
- **Total Delay:**
  $$T_d = 3574 \times 0.333\;\mu\text{s} \approx \mathbf{1.19\text{ ms}}$$

---

#### Q.4 Discuss the concept of RS232C and RS422A.
**Answer:**
1. **RS-232C:**
   - **Single-ended** (unbalanced) serial communication standard using voltage levels relative to common ground: Logic `1` (Mark) $= -3\text{ V}$ to $-15\text{ V}$; Logic `0` (Space) $= +3\text{ V}$ to $+15\text{ V}$.
   - Short distance ($\le 15\text{ m}$), low speed ($\le 20\text{ kbps}$), point-to-point.
2. **RS-422A:**
   - **Differential** (balanced) serial standard using a twisted pair per signal (`+` and `-` lines), rejecting common-mode noise.
   - Long distance (up to $1200\text{ m}$), high speed (up to $10\text{ Mbps}$), supports 1 driver and up to 10 receivers.

---

#### Q.5 Discuss the control word register command for 8254 PIT.
**Answer:**  
The **8254 Programmable Interval Timer (PIT)** has an 8-bit **Control Word Register** (`A1=1, A0=1`) used to configure Counters 0, 1, or 2:

```text
  D7    D6    D5    D4    D3    D2    D1    D0
+-----+-----+-----+-----+-----+-----+-----+-----+
| SC1 | SC0 | RW1 | RW0 | M2  | M1  | M0  | BCD |
+-----+-----+-----+-----+-----+-----+-----+-----+
```
- **`SC1, SC0` (Select Counter):** `00`=Counter 0, `01`=Counter 1, `10`=Counter 2, `11`=Read-Back Command.
- **`RW1, RW0` (Read/Write):** `00`=Latch count, `01`=LSB only, `10`=MSB only, `11`=LSB then MSB.
- **`M2, M1, M0` (Mode 0–5):** Mode 0 (Interrupt on Terminal Count), Mode 1 (Hardware Retriggerable One-Shot), Mode 2 (Rate Generator), Mode 3 (Square Wave), Mode 4/5 (Strobe).
- **`BCD`:** `0` = 16-bit Binary counter, `1` = 4-digit BCD counter.

---

#### Q.6 Discuss the different operating modes used in 8259 PIC.
*(See Paper 1, Part C, Q.20 above for all 6 operating modes: Fully Nested, Rotating Priority, Special Mask, Polled, Cascade, and Buffered modes.)*

---

#### Q.7 Write an assembly language program to add two 8-bit numbers.
**Answer:**
```assembly
; Add two 8-bit numbers at 2000H and 2001H, store sum at 2002H
        LXI H, 2000H    ; HL points to first number
        MOV A, M        ; A = first number
        INX H           ; HL points to second number
        ADD M           ; A = A + second number
        STA 2002H       ; Store 8-bit sum at 2002H
        HLT             ; Stop
```

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Draw the architecture of 8085 microprocessor and discuss each part of it.
**Answer:**  
```text
        +---------------------------------------------------------+
        |  Interrupt Control (TRAP, RST7.5, 6.5, 5.5, INTR, INTA) |
        |  Serial I/O Control (SID, SOD)                          |
        +---------------------------------------------------------+
                       | (8-bit Internal Data Bus) |
  +------------+-------+-------+-------------------+--------------+
  |            |               |                                  |
  v            v               v                                  v
+-----+   +---------+   +--------------+                 +-----------------+
|  A  |   |  Flags  |   | Instruction  |                 | Register Array  |
| (8) |   |   (5)   |   | Register (8) |                 | B, C, D, E, H, L|
+--+--+   +----+----+   +------+-------+                 | SP (16), PC (16)|
   |           |               |                         +--------+--------+
   v           v               v                                  |
  +-------------+       +--------------+                          |
  |     ALU     |       | Instruction  |                          v
  +-------------+       | Decoder &    |                 +-----------------+
                        | Timing/Ctrl  |                 | Addr/Data Buffer|
                        +--------------+                 | A8-A15, AD0-AD7 |
                                                         +-----------------+
```
**Main Functional Blocks:**
1. **ALU & Accumulator (`A`) + Flag Register:** Performs 8-bit arithmetic/logical operations and updates 5 flags (`S, Z, AC, P, CY`).
2. **Register Array:** Six 8-bit general-purpose registers (`B, C, D, E, H, L`, usable as pairs `BC, DE, HL`), plus 16-bit **`PC`** (Program Counter) and **`SP`** (Stack Pointer).
3. **Instruction Register & Decoder + Timing/Control Unit:** Fetches opcodes, decodes them, and generates control signals (`ALE`, `RD'`, `WR'`, `IO/M'`, `S0, S1`).
4. **Interrupt & Serial I/O Control:** Manages hardware interrupts (`TRAP`, `RST 7.5–5.5`, `INTR`) and serial pins (`SID`, `SOD`).
5. **Address & Data Buffers:** Drive `A8–A15` and multiplexed `AD0–AD7`.

---

#### Q.2 What are the vectored interrupts? How is the address of the interrupt service routine calculated in vectored interrupts? Explain with an example.
**Answer:**  
A **vectored interrupt** is an interrupt for which the microprocessor automatically knows the fixed memory address (**vector address**) of the Interrupt Service Routine (ISR) without needing external hardware to supply it (in 8085: `TRAP`, `RST 7.5`, `RST 6.5`, `RST 5.5`, and software `RST 0–7`).

**Vector Address Calculation Formula:**
$$\text{Vector Address} = \text{Interrupt Number } (n) \times 8 \text{ (in decimal, converted to 4-digit Hex)}$$
- For `RST 5.5`: $5.5 \times 8 = 44_{10} = \mathbf{002CH}$
- For `RST 6.5`: $6.5 \times 8 = 52_{10} = \mathbf{0034H}$
- For `RST 7.5`: $7.5 \times 8 = 60_{10} = \mathbf{003CH}$
- For `TRAP` (`RST 4.5`): $4.5 \times 8 = 36_{10} = \mathbf{0024H}$

*Example:* When `RST 6.5` occurs, 8085 pushes the current `PC` onto the stack and loads `PC = 0034H` automatically to execute the ISR.

---

#### Q.3 Draw the timing diagram of memory read machine cycle.
**Answer:**  
The **Memory Read Machine Cycle** takes **3 T-states ($T_1, T_2, T_3$)** with status signals `IO/M' = 0`, `S1 = 1`, `S0 = 0`:

```text
CLK     _|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_
         T1      T2      T3
A8-A15  ====[ High Byte Addr ]====
AD0-AD7 =[Low Addr]=[  Data In  ]=
ALE     _/‾\______________________
IO/M'   __________________________  (Low = 0 for Memory)
RD'     ‾‾‾‾‾‾‾\__________/‾‾‾‾‾‾‾  (Active Low in T2-T3)
```
- **$T_1$:** `A8–A15` outputs upper address, `AD0–AD7` outputs lower address, `ALE` pulses HIGH to latch $A_0$–$A_7$.
- **$T_2$:** `RD'` goes LOW; selected memory puts data onto `AD0–AD7`.
- **$T_3$:** 8085 reads data from `AD0–AD7` and `RD'` goes HIGH.

---

#### Q.4 Write technical note on: (i) IEEE 488, (ii) Liquid crystal display.
**Answer:**
- **(i) IEEE-488 (GPIB):** A 24-pin, 8-bit parallel instrumentation bus supporting up to 15 devices (Talkers, Listeners, Controller) over 20 m at up to 1 MB/s, using 8 data lines, 3 handshake lines (`DAV, NRFD, NDAC`), and 5 bus-management lines (`ATN, IFC, SRQ, REN, EOI`).
- **(ii) Liquid Crystal Display (LCD):** Low-power display using nematic liquid crystals sandwiched between polarized glass plates. In 8085 interfacing, a 16×2 LCD (HD44780) uses `D0–D7`, `RS` (Command=0/Data=1), `RW` (Write=0/Read=1), and `E` (Enable pulse).

---

#### Q.5 Write an assembly language program to find the square of a number.
**Answer:**  
Using repeated addition ($N^2 = N + N + \dots + N$, $N$ times) for an 8-bit number at `2000H`, storing the 16-bit square at `2001H` (LSB) and `2002H` (MSB):
```assembly
        LDA 2000H       ; Load number N into A
        CPI 00H         ; Check if N == 0
        JZ ZERO
        MOV B, A        ; B = N (multiplicand)
        MOV C, A        ; C = N (loop counter)
        MVI A, 00H      ; LSB of square = 0
        MVI D, 00H      ; MSB of square = 0
LOOP:   ADD B           ; A = A + N
        JNC NEXT
        INR D           ; Increment MSB on carry
NEXT:   DCR C           ; Decrement counter
        JNZ LOOP
        JMP STORE
ZERO:   MVI D, 00H
STORE:  STA 2001H       ; Store LSB of N^2
        MOV A, D
        STA 2002H       ; Store MSB of N^2
        HLT
```

---

## Paper 3: B.Tech. IV-Sem (Main/Back) Exam. 2024 (`4E1304`)

- **Course / Subject:** `4CAI3-04` Microprocessor and Interfaces (`CS, AID, CAI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Specify the size of data, address, memory word and memory capacity of 8085 microprocessor.
**Answer:**  
- **Data bus:** 8 bits
- **Address bus:** 16 bits
- **Memory word size:** 8 bits (1 byte)
- **Maximum memory capacity:** $2^{16} = 65,536\text{ bytes} = \mathbf{64\text{ KB}}$

---

#### Q.2 Draw the flag register configuration for 8085 microprocessor.
**Answer:**  
`[ D7: S | D6: Z | D5: X | D4: AC | D3: X | D2: P | D1: X | D0: CY ]`

---

#### Q.3 State the difference between direct and indirect addressing.
**Answer:**  
- **Direct Addressing:** Instruction contains the operand's 16-bit memory address directly (e.g., `LDA 2050H`).
- **Indirect Addressing:** Instruction specifies a register pair (`HL`, `BC`, `DE`) that holds the memory address of the operand (e.g., `MOV A, M`).

---

#### Q.4 What is the use of tristate devices in bus oriented system?
**Answer:**  
**Tristate buffers/devices** have three output states (`0`, `1`, and High-Impedance `Hi-Z`), allowing multiple devices to share a common bus without electrical contention—only one device drives the bus at a time while others stay in `Hi-Z`.

---

#### Q.5 Describe the use of `RIM` and `SIM` instruction.
**Answer:**  
- **`RIM` (Read Interrupt Mask):** Reads interrupt masks (`M7.5–M5.5`), pending interrupts (`I7.5–I5.5`), `IE` flag, and `SID` pin into `A`.
- **`SIM` (Set Interrupt Mask):** Sets interrupt masks, resets `RST 7.5` flip-flop, and outputs serial data onto `SOD`.

---

#### Q.6 Write a program to add `7BH` and `6AH` using `ADI` instruction.
**Answer:**
```assembly
        MVI A, 7BH      ; Load 7BH into Accumulator
        ADI 6AH         ; A = 7BH + 6AH = E5H (CY = 0)
        HLT             ; Stop
```

---

#### Q.7 What is the difference between delay and counter?
**Answer:**  
- **Counter:** Tracks the number of external events or loop iterations.
- **Delay:** Intentionally wastes a known number of CPU T-states using a counter loop to create a precise time interval.

---

#### Q.8 State the difference between `JUMP` and `CALL` instruction.
**Answer:**  
- **`JMP`:** Unconditionally/conditionally transfers control to a target address **without saving** the return address on the stack.
- **`CALL`:** Pushes the next `PC` (return address) onto the **stack** before transferring control to a subroutine, allowing `RET` to resume execution.

---

#### Q.9 What are different modes of 8255 PPI?
**Answer:**  
1. **BSR Mode:** Bit Set/Reset for Port C.
2. **I/O Mode 0:** Basic simple I/O (no handshaking).
3. **I/O Mode 1:** Strobed I/O (with handshaking via Port C).
4. **I/O Mode 2:** Bidirectional bus (Port A only).

---

#### Q.10 Mention the purpose of `HOLD` and `READY` pins of 8085 microprocessor.
**Answer:**  
- **`HOLD`:** Requests bus control for DMA transfer.
- **`READY`:** Inserts Wait states when low (`0`) to synchronize slow memory/I/O.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain the internal architecture of 8085 microprocessor using neat diagram.
*(See Paper 2, Part C, Q.1 above for the complete labeled 8085 architecture diagram and block descriptions.)*

---

#### Q.2 What are external initiated operations in 8085 microprocessor? Explain briefly.
**Answer:**  
External devices initiate **4 operations** in 8085 via dedicated input pins:
1. **`RESET` (`RESET IN'`):** Clears `PC = 0000H`, resets instruction/interrupt registers, and restarts execution from `0000H`.
2. **Interrupts (`TRAP, RST 7.5, 6.5, 5.5, INTR`):** Suspends main program execution to run an Interrupt Service Routine (ISR).
3. **`READY`:** Forces 8085 into Wait states (`T_w`) until a slow peripheral becomes ready.
4. **`HOLD`:** Causes 8085 to float (`Hi-Z`) its address, data, and control buses so a DMA controller can transfer data directly (`HLDA` sent).

---

#### Q.3 Compare the function of following instruction pairs:
**Answer:**
1. **`JMP` & `CALL`:** `JMP` transfers control permanently without saving `PC`; `CALL` pushes return `PC` onto the stack so `RET` can return.
2. **`STAX` & `LDAX`:** `STAX Rp` stores `A` into memory `[Rp]` (`BC` or `DE`); `LDAX Rp` loads `A` from memory `[Rp]`.
3. **`LHLD` & `LXI`:** `LHLD addr` loads `L` from `[addr]` and `H` from `[addr+1]` (16-bit memory read); `LXI Rp, data16` loads a 16-bit immediate constant directly into `Rp`.
4. **`ANA` & `ANI`:** `ANA R/M` ANDs `A` with a register/memory byte; `ANI data8` ANDs `A` with an 8-bit immediate value.

---

#### Q.4 What is the use of stack? Explain the `PUSH` & `POP` operations using suitable example.
**Answer:**  
The **Stack** is a LIFO (Last-In, First-Out) area in RAM pointed to by `SP`, used to save subroutine return addresses and temporarily preserve register pairs.

- **`PUSH Rp` (e.g., `PUSH B`):** Decrements `SP` by 1 and stores `B`; decrements `SP` by 1 again and stores `C`.
  *Example:* If `BC = 2050H` and `SP = 3000H`, `PUSH B` stores `20H` at `2FFFH`, `50H` at `2FFEH`, and sets `SP = 2FFEH`.
- **`POP Rp` (e.g., `POP B`):** Reads `C` from `[SP]`, increments `SP` by 1, reads `B` from `[SP]`, and increments `SP` by 1 (`SP = 3000H`).

---

#### Q.5 Explain the control word of 8254 programmable interval timer using suitable diagram.
*(See Paper 2, Part B, Q.5 above for the complete 8254 Control Word bit diagram and field descriptions.)*

---

#### Q.6 Write a program to do addition of two 8-bit numbers whose 16-bit result is stored at memory location `5080H`.
**Answer:**
```assembly
; Numbers at 5000H and 5001H; 16-bit sum stored at 5080H (LSB) & 5081H (MSB)
        LXI H, 5000H    ; HL points to first number
        MOV A, M        ; A = first 8-bit number
        INX H           ; HL points to second number
        MVI B, 00H      ; Clear carry register B
        ADD M           ; A = A + second number
        JNC SKIP        ; If no carry, B stays 00H
        INR B           ; Carry = 1 -> B = 01H
SKIP:   STA 5080H       ; Store lower 8 bits at 5080H
        MOV A, B
        STA 5081H       ; Store upper 8 bits (carry) at 5081H
        HLT
```

---

#### Q.7 Compare RS232C and RS422A serial data standards.
**Answer:**

| Feature | RS-232C | RS-422A |
| :--- | :--- | :--- |
| **Signaling** | Single-ended (unbalanced) | Differential (balanced twisted pair) |
| **Max Distance** | ~15 meters (50 ft) | ~1200 meters (4000 ft) |
| **Max Data Rate** | 20 kbps | 10 Mbps |
| **Noise Immunity** | Low | High (common-mode rejection) |
| **Configuration** | Point-to-point (1 Tx, 1 Rx) | Multi-drop (1 Tx, up to 10 Rx) |

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Design 8085 based system with: (i) System frequency 3 MHz, (ii) Interface 16 KB EPROM using 8 KB chips, (iii) Interface 32 KB RAM using 16 KB chips.
**Solution:**

1. **System Clock (3 MHz):**  
   Connect a **$6\text{ MHz}$ crystal** across pins `X1` and `X2`. The 8085 internal divide-by-2 clock generator produces a **$3\text{ MHz}$** operating frequency.

2. **16 KB EPROM using 8 KB Chips ($2 \times 8\text{K} \times 8$):**
   - Each $8\text{ KB}$ chip has $2^{13}$ bytes $\implies$ uses address lines **$A_0$–$A_{12}$** (13 lines).
   - Assign `EPROM-1` (`0000H–1FFFH`): $A_{15}A_{14}A_{13} = 000$.
   - Assign `EPROM-2` (`2000H–3FFFH`): $A_{15}A_{14}A_{13} = 001$.
   - Connect $\overline{\text{MEMR}}$ to $\overline{\text{OE}}$ of both EPROMs.

3. **32 KB RAM using 16 KB Chips ($2 \times 16\text{K} \times 8$):**
   - Each $16\text{ KB}$ chip has $2^{14}$ bytes $\implies$ uses address lines **$A_0$–$A_{13}$** (14 lines).
   - Assign `RAM-1` (`8000H–BFFFH`): $A_{15}A_{14} = 10$.
   - Assign `RAM-2` (`C000H–FFFFH`): $A_{15}A_{14} = 11$.
   - Connect $\overline{\text{MEMR}}$ to $\overline{\text{OE}}$ and $\overline{\text{MEMW}}$ to $\overline{\text{WE}}$ of both RAMs.

4. **Address Decoding (`74LS138` 3-to-8 Decoder):**
   - Feed $A_{15}, A_{14}, A_{13}$ to inputs `C, B, A` of `74LS138` (enabled by `IO/M' = 0`):
     - `Y0'` $\to$ `CS'` of `EPROM-1` (`0000H–1FFFH`)
     - `Y1'` $\to$ `CS'` of `EPROM-2` (`2000H–3FFFH`)
     - `Y4'` AND `Y5'` $\to$ `CS'` of `RAM-1` (`8000H–BFFFH`)
     - `Y6'` AND `Y7'` $\to$ `CS'` of `RAM-2` (`C000H–FFFFH`)

---

#### Q.2 Draw the block diagram of 8259 programmable interrupt controller and explain its operation.
**Answer:**  
```text
             +---------------------------------------+
  D0-D7 <--->| Data Bus Buffer |  Read/Write Logic   |<--- RD', WR', A0, CS'
             +-----------------+---------------------+
                               | (Internal Bus)
             +-----------------+---------------------+
  CAS0-2 <-->| Cascade Buffer  |   Control Logic     |---> INT (to 8085)
  SP'/EN'    +-----------------+---------------------+     <--- INTA'
                               |
  IR0-IR7 -->| [ IRR (8) ] ---> [ Priority Resolver ] ---> [ ISR (8) ]
             |                       ^
             |                 [ IMR (8) ]
             +---------------------------------------+
```
- **IRR (Interrupt Request Register):** Latches incoming requests on `IR0–IR7`.
- **IMR (Interrupt Mask Register):** Masks individual `IR` lines (`1` = masked).
- **Priority Resolver:** Selects the highest-priority unmasked pending request in IRR and checks against ISR.
- **ISR (In-Service Register):** Tracks which interrupt level is currently being serviced.
- **Operation:** When an unmasked `IR` arrives, 8259 asserts `INT` to 8085. On receiving `INTA'` pulses, 8259 places a 3-byte `CALL <vector>` opcode onto `D0–D7` so 8085 jumps to the corresponding ISR.

---

#### Q.3 How Liquid crystal display is interfaced with 8085 microprocessor? Explain it using neat diagram.
**Answer:**  
A **16×2 alphanumeric LCD** (HD44780) is commonly interfaced with 8085 through an **8255 PPI** (both Port A and Port B configured as outputs):
- **8255 Port A (`PA0–PA7`):** Connects to LCD data pins **`D0–D7`**.
- **8255 Port B (`PB0, PB1, PB2`):** Connects to LCD control pins:
  - `PB0` $\to$ **`RS`** (`0` = Instruction/Command register, `1` = Data/Character register)
  - `PB1` $\to$ **`RW`** (`0` = Write to LCD, `1` = Read)
  - `PB2` $\to$ **`E`** (High-to-Low pulse latches data/command into LCD)
- **Operation:** 8085 initializes the LCD by sending command bytes (`38H` 2-line 8-bit mode, `0EH` display ON, `01H` clear) with `RS=0`, then sends ASCII character bytes with `RS=1`, pulsing `E` after each byte.

---

#### Q.4 Draw the internal block diagram of 8251 USART and explain its initialization process.
**Answer:**  
```text
             +------------------------------------------+
  D0-D7 <--->| Data Bus Buffer |  Read/Write Control    |<-- RD', WR', C/D', CS'
             +-----------------+------------------------+
                               | (Internal Bus)
             +-----------------+------------------------+
  TxD <------| Transmit Buffer & Control (TxRDY, TxE)   |<-- TxC'
  RxD ------>| Receive Buffer & Control  (RxRDY, SYNDET)|<-- RxC'
  DTR',RTS'<-| Modem Control                            |--> DSR', CTS'
             +------------------------------------------+
```
**Initialization Sequence (strict order):**
1. **Reset:** Hardware `RESET` or software reset (`40H` in Command Word).
2. **Mode Instruction (`C/D' = 1`):** Defines baud rate factor (`1×, 16×, 64×`), character length (5–8 bits), parity (odd/even/none), and stop bits (1, 1.5, 2) for Async (or Sync characters for Sync mode).
3. **Command Instruction (`C/D' = 1`):** Enables transmitter (`TxEN`), receiver (`RxEN`), error reset (`ER`), and modem lines (`DTR`, `RTS`).
4. **Data Transfer (`C/D' = 0`):** Poll Status (`TxRDY`/`RxRDY`) and read/write data bytes.

---

#### Q.5 Write short notes on: (i) Memory interfacing, (ii) IEEE 488.
**Answer:**
- **(i) Memory Interfacing:** Connects RAM/ROM to 8085 by wiring lower address lines ($A_0$–$A_k$) to chip address pins, decoding upper address lines ($A_{k+1}$–$A_{15}$) via `74LS138`/gates to drive $\overline{\text{CS}}$, and connecting $\overline{\text{MEMR}}/\overline{\text{MEMW}}$ to $\overline{\text{OE}}/\overline{\text{WE}}$.
- **(ii) IEEE-488 (GPIB):** Standard 24-pin 8-bit parallel instrumentation bus linking up to 15 Talker/Listener/Controller devices over 20 m using 3-wire asynchronous handshaking (`DAV`, `NRFD`, `NDAC`).
