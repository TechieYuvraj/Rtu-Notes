---
title: "Unit 5: Microprocessor Applications & Serial/Parallel Interfaces"
subject: "MPI_CSE"
semester: 4
year: 2
unitNumber: 5
description: "Complete RTU 4th Sem (4CS3-04) MPI Unit 5 notes: Scanned Multiplexed Display & LCD Interfacing, Matrix Keyboard Interfacing, MPU Design, USART 8251, RS232C vs RS422A, and Parallel Interfaces (Centronics & IEEE 488 GPIB)."
topics:
  - "Multiplexed Display & LCD Interfacing"
  - "Matrix Keyboard Interfacing"
  - "8085 MPU System Design"
  - "USART 8251 Architecture"
  - "RS232C vs RS422A"
  - "Centronics & IEEE 488 (GPIB)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Interfacing Multiplexed Display & LCD

### Scanned Multiplexed 7-Segment LED Display
Driving $N$ 7-segment digits individually would require $8N$ I/O pins. **Multiplexing** reduces this to **$8 + N$ pins**:
- All $N$ displays share the same **8 segment lines (`a–g, dp`)** connected to Port A of `8255`.
- Each digit's common pin (**Common Cathode** or **Common Anode**) is enabled one at a time via Port B (`N` digit-select lines).
- Refreshing each digit rapidly ($> 50\text{ Hz}$ per digit) creates the illusion of all digits glowing simultaneously (**Persistence of Vision**).

### Liquid Crystal Display (LCD — $16 \times 2$ HD44780)
- Ultra-low power alphanumeric display controlled via **8 data lines (`D0–D7`)** and **3 control lines**:
  - **`RS` (Register Select)**: `0` = Command Register (clear, cursor home), `1` = Data Register (ASCII character).
  - **`R/`$\overline{\text{W}}$**: `0` = Write to LCD, `1` = Read Busy Flag.
  - **`E` (Enable)**: High-to-Low pulse latches data/command into the LCD.

---

## 2. Interfacing a Matrix Keyboard

A **$4 \times 4$ Matrix Keyboard** (16 keys) uses only **8 I/O lines** (4 Rows as Outputs, 4 Columns as Inputs with pull-up resistors):

### Scanning Algorithm
1. **Detect Key Press**: Output `0000` on all 4 rows and read columns. If any column reads `0`, a key is pressed.
2. **Debounce**: Wait **$10-20\text{ ms}$** and re-check to ignore mechanical contact bounce.
3. **Identify Key**: Ground **one row at a time** (`1110`, `1101`, `1011`, `0111`) and read the column lines to locate the exact `(row, column)` intersection, then fetch the key code from a lookup table.

---

## 3. MPU Design (8085 System Design)

Designing a complete 8085-based Microprocessor Unit (MPU) involves four hardware blocks:
1. **Clock & Reset**: $6\text{ MHz}$ crystal across $X_1, X_2$ (giving $3\text{ MHz}$ clock) + `RC` power-on reset circuit at $\overline{\text{RESET IN}}$.
2. **Bus Demultiplexing & Buffering**: `74LS373` latch clocked by `ALE` separates $A_7-A_0$ from $AD_7-AD_0$; bidirectional buffer `74LS245` boosts drive capability.
3. **Memory Subsystem**: `74LS138` 3-to-8 decoder generates $\overline{\text{CS}}$ for EPROM (`0000H` onward) and SRAM.
4. **I/O & Interrupts**: `8255` (parallel I/O), `8251` (serial), and `8259` (interrupts) interfaced via I/O-mapped or memory-mapped decoding.

---

## 4. USART 8251 (Universal Synchronous/Asynchronous Receiver/Transmitter)

The **Intel 8251A** converts parallel bytes from the 8085 into serial bitstreams (`TxD`) and incoming serial bits (`RxD`) back into parallel bytes.

### Internal Blocks
- **Data Bus Buffer** & **Read/Write Control Logic** (`C/`$\overline{\text{D}}$: `1` = Control/Status, `0` = Data; $\overline{\text{CS}}$, $\overline{\text{RD}}$, $\overline{\text{WR}}$).
- **Transmitter (`TxD`, `TxC`, `TxRDY`, `TxE`)** & **Receiver (`RxD`, `RxC`, `RxRDY`, `SYNDET`)**.
- **Modem Control**: $\overline{\text{DTR}}$, $\overline{\text{DSR}}$, $\overline{\text{RTS}}$, $\overline{\text{CTS}}$ for RS232C handshaking.

### Initialization Sequence
1. Write **Mode Instruction Word** (`C/`$\overline{\text{D}} = 1$): Sets baud-rate factor ($1\times, 16\times, 64\times$), character length (5–8 bits), parity, and stop bits (1, 1.5, or 2).
2. Write **Command Instruction Word** (`C/`$\overline{\text{D}} = 1$): Enables `TxEN`, `RxEN`, sets `DTR`/`RTS`, and resets error flags.

---

## 5. Serial Standards: RS232C and RS422A

Because TTL (`0–5 V`) suffers from noise over long cables, serial ports use **RS232C** or **RS422A** (via level shifters like **`MAX232`**):

| Feature | RS232C | RS422A |
| :--- | :--- | :--- |
| **Signaling** | Unbalanced (Single-ended, common GND) | **Balanced / Differential** (twisted pair) |
| **Logic Levels** | Mark (`1`): $-3\text{ V}$ to $-15\text{ V}$; Space (`0`): $+3\text{ V}$ to $+15\text{ V}$ | Differential $\pm 2\text{ V}$ to $\pm 6\text{ V}$ |
| **Max Cable Length** | **~15 meters** (50 ft) | **~1200 meters** (4000 ft) |
| **Max Data Rate** | ~20 kbps | **Up to 10 Mbps** |
| **Topology** | Point-to-Point (1 Driver, 1 Receiver) | Multi-drop (1 Driver, up to 10 Receivers) |

---

## 6. Parallel Interfaces: Centronics & IEEE 488 (GPIB)

### 1. Centronics Parallel Interface
The classic **36-pin parallel printer interface**:
- **8 Data Lines (`D0–D7`)**: Send one ASCII byte per transfer.
- **Handshake Signals**:
  - **$\overline{\text{STROBE}}$** (Host $\to$ Printer): Pulses LOW to tell the printer valid data is on `D0–D7`.
  - **`BUSY`** (Printer $\to$ Host): HIGH while printer is processing/printing.
  - **$\overline{\text{ACK}}$** (Printer $\to$ Host): Pulses LOW when ready for the next byte.

### 2. IEEE 488 (GPIB — General Purpose Interface Bus)
Standard **24-pin parallel bus** connecting up to **15 laboratory/test instruments** (max 20 m, 1 MB/s), where devices act as **Controller**, **Talker**, or **Listener**:
- **8 Data Lines (`DIO1–DIO8`)**: Bidirectional data and commands.
- **3 Handshake Lines (3-Wire Handshake)**:
  - **`DAV`** (Data Valid — driven by Talker)
  - **`NRFD`** (Not Ready For Data — driven by Listeners)
  - **`NDAC`** (Not Data Accepted — driven by Listeners)
- **5 Interface Management Lines**: `ATN` (Attention), `IFC` (Interface Clear), `SRQ` (Service Request), `REN` (Remote Enable), `EOI` (End or Identify).

---

## 7. RTU Exam Important Questions (Unit 5)

1. Explain **Scanned Multiplexed 7-Segment Display** and **LCD** interfacing with 8085.
2. Write the algorithm and hardware diagram to interface a **$4 \times 4$ Matrix Keyboard** with 8085.
3. Draw and explain the block diagram of **USART 8251** along with its Mode and Command words.
4. Compare **RS232C** and **RS422A** serial communication standards.
5. Explain **Centronics Parallel Interface** and **IEEE 488 (GPIB)** bus lines (including the **3-wire handshake**).
