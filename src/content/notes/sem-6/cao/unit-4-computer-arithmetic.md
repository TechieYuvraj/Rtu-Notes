---
title: "Unit 4: Computer Arithmetic"
subject: "CAO"
semester: 6
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (6IT4-04) Computer Architecture & Organization Unit 4 notes: Addition/subtraction, Booth's multiplication algorithm, restoring/non-restoring division, floating-point & BCD arithmetic, I/O interface, asynchronous transfer, priority interrupt, DMA, IOP, CPU-IOP communication, and serial communication."
topics:
  - "Addition, Subtraction & Overflow Detection"
  - "Booth's Multiplication Algorithm (with Worked Trace)"
  - "Division Algorithms (Restoring & Non-Restoring)"
  - "Floating-Point Arithmetic & Decimal (BCD) Arithmetic Unit"
  - "I/O Interface, Strobe, Handshaking & Transfer Modes"
  - "Priority Interrupt, DMA & Input-Output Processor (IOP)"
  - "Serial Communication (UART, Synchronous & RS-232C)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 4: Computer Arithmetic

> **RTU Syllabus (`6IT4-04: Computer Architecture and Organization` — SN 5, 08 Hours):**  
> *Computer Arithmetic: Introduction, Addition and subtraction, Multiplication Algorithms (Booth Multiplication Algorithm), Division Algorithms, Floating Point Arithmetic operations, Decimal Arithmetic Unit. Input-Output Organization, Input-Output Interface, Asynchronous Data Transfer, Modes Of Transfer, Priority Interrupt, DMA, Input-Output Processor (IOP), CPU-IOP Communication, Serial communication.*

---

## 1. Addition & Subtraction

### 1.1 Signed 2's Complement Addition / Subtraction
Modern CPUs use **Signed 2's Complement** representation because both addition and subtraction share the same binary adder:
- **Addition:** `AC <- AC + DR`
- **Subtraction:** `AC <- AC + DR' + 1` (take 2's complement of `DR` and add to `AC`)
- **Overflow ($V$):** Occurs when adding two numbers of the same sign produces a result of the opposite sign:
  $$V = C_{n-1} \oplus C_n$$
  *(where $C_{n-1}$ is the carry into the sign bit and $C_n$ is the carry out of the sign bit).*

### 1.2 Signed-Magnitude Addition / Subtraction
Requires comparing signs (`As` and `Bs`): if signs match during addition (or differ during subtraction), add magnitudes (`EA <- A + B`); otherwise subtract magnitudes (`EA <- A + B' + 1`) and use end-carry `E` to determine the result sign and whether a 2's complement correction is needed.

---

## 2. Booth's Multiplication Algorithm

**Booth's Algorithm** multiplies two **signed 2's complement** integers uniformly without converting negative numbers to positive, by scanning pairs of multiplier bits $(Q_n, Q_{n+1})$ from right to left.

### 2.1 Registers & Rules
- **`BR`:** Multiplicand ($n$-bit) | **`AC`:** Accumulator (initially `0`) | **`QR`:** Multiplier ($n$-bit) | **`Q_{n+1}`:** Extra 1-bit flip-flop (initially `0`) | **`SC`:** Sequence Counter (initially $n$).
- At each step, inspect **`(Q_n, Q_{n+1})`** (where $Q_n$ is the LSB of `QR`):
  - **`00` or `11`:** No arithmetic operation $\to$ **Arithmetic Shift Right (`ashr`)** of `AC, QR, Q_{n+1}`, then `SC <- SC - 1`.
  - **`10`** *(start of a string of `1`s)*: **`AC <- AC - BR`**, then `ashr(AC, QR, Q_{n+1})`, `SC <- SC - 1`.
  - **`01`** *(end of a string of `1`s)*: **`AC <- AC + BR`**, then `ashr(AC, QR, Q_{n+1})`, `SC <- SC - 1`.
- Repeat until `SC == 0`. Final $2n$-bit product is in **`(AC, QR)`**.

### 2.2 Worked Example: $7 \times (-3)$ in 5-Bit 2's Complement
- Multiplicand $BR = +7 = `00111`$, $-BR = `11001`$.
- Multiplier $QR = -3 = `11101`$, $Q_{n+1} = 0$, $SC = 5$.

| Step | `Qn Qn+1` | Operation | `AC` | `QR` | `Qn+1` | `SC` |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: |
| Init | — | Initial values | `00000` | `11101` | `0` | `5` |
| 1 | `1 0` | `AC <- AC - BR` (`11001`), then `ashr` | `11100` | `11110` | `1` | `4` |
| 2 | `0 1` | `AC <- AC + BR` (`00011`), then `ashr` | `00001` | `11111` | `0` | `3` |
| 3 | `1 0` | `AC <- AC - BR` (`11010`), then `ashr` | `11101` | `01111` | `1` | `2` |
| 4 | `1 1` | `ashr` only | `11110` | `10111` | `1` | `1` |
| 5 | `1 1` | `ashr` only | **`11111`** | **`01011`** | `1` | `0` |

- Result = `11111 01011`$_2$ (10-bit 2's complement) = **$-21$** ($= 7 \times (-3)$).

---

## 3. Division Algorithms

Hardware division of unsigned $2n$-bit dividend `(A, Q)` by $n$-bit divisor `B`:

### 3.1 Restoring Division
1. Shift `(E, A, Q)` **left** by 1 bit (`shl`).
2. Subtract divisor: `A <- A - B`.
3. If result is **negative** (`A < 0`, i.e., `E = 0`): set quotient bit **`Q_0 <- 0`** and **restore** `A <- A + B`.
4. If result is **non-negative** (`A >= 0`, i.e., `E = 1`): set **`Q_0 <- 1`**.
5. Repeat $n$ times. Final **Quotient** is in `Q` and **Remainder** is in `A`.

### 3.2 Non-Restoring Division
Avoids the extra `A + B` restore step when `A < 0` by noting that shifting left and adding `B` next cycle equals restoring and subtracting:
- If `A >= 0`: shift `(A, Q)` left, then `A <- A - B`.
- If `A < 0`: shift `(A, Q)` left, then `A <- A + B`.
- After each add/sub, set `Q_0 <- 1` if `A >= 0`, else `Q_0 <- 0`. (If final remainder `A < 0`, add `B` once at the end.)
- **Divide Overflow (`DVF`):** Checked before starting; if initial `A >= B`, quotient cannot fit in $n$ bits $\implies$ set `DVF = 1` and abort.

---

## 4. Floating-Point & Decimal (BCD) Arithmetic

### 4.1 Floating-Point Arithmetic Operations
Let $X = M_1 \times 2^{E_1}$ and $Y = M_2 \times 2^{E_2}$:
1. **Addition / Subtraction:**
   - Check for zeros; **align mantissas** by shifting the mantissa with the smaller exponent right by $|E_1 - E_2|$ and setting the common exponent to $\max(E_1, E_2)$.
   - Add or subtract mantissas; **normalize** the result (shift mantissa left/right and adjust exponent) and round.
2. **Multiplication:** Multiply mantissas ($M_1 \times M_2$), **add exponents** ($E_1 + E_2 - \text{bias}$), XOR signs, normalize.
3. **Division:** Divide mantissas ($M_1 / M_2$), **subtract exponents** ($E_1 - E_2 + \text{bias}$), XOR signs, normalize.

### 4.2 Decimal Arithmetic Unit (BCD Adder)
A **1-digit BCD Adder** adds two 4-bit BCD digits ($0-9$) plus $C_{\text{in}}$ using a 4-bit binary adder:
- Maximum binary sum = $9 + 9 + 1 = 19$ (`10011`$_2$).
- Whenever the binary sum $> 9$ (i.e., $K = 1$, or $Z_8 Z_4 + Z_8 Z_2 = 1$), the result is invalid BCD or missed a decimal carry, so the correction circuit **adds `0110` ($6$)** to convert to valid BCD and sets **$C_{\text{out}} = 1$**:
  $$C_{\text{out}} = K + Z_8 Z_4 + Z_8 Z_2$$
- **BCD Subtraction:** Performed by adding the **9's or 10's complement** of the subtrahend using the BCD adder.

---

## 5. Input–Output Organization & Data Transfer

### 5.1 I/O Interface
Resolves differences between CPU and peripherals (electromechanical vs. electronic speed, word size, data format, timing) via an **Interface Unit** containing a **Data Register**, **Status Register**, **Control Register**, and **Bus Buffers**.
- **Isolated (I/O-Mapped) I/O:** Separate address space and `IOR`/`IOW` control lines.
- **Memory-Mapped I/O:** Peripherals share the memory address space and use `MEMR`/`MEMW`.

### 5.2 Asynchronous Data Transfer
Used when CPU and I/O device have independent clocks:
1. **Strobe Control:** Uses a single control line (`Strobe`) to indicate valid data on the data bus (either **Source-Initiated** or **Destination-Initiated**). *Drawback:* Sender has no confirmation that receiver actually latched the data.
2. **Handshaking (2-Wire Control):** Adds a feedback signal (**`Data Valid`** + **`Data Accepted`**) so both source and destination acknowledge every transfer reliably.

### 5.3 Modes of Data Transfer
1. **Programmed I/O:** CPU polls the interface status flag in a tight loop (wastes CPU cycles).
2. **Interrupt-Initiated I/O:** Interface asserts `INT` only when ready; CPU runs its main program until interrupted.
3. **Direct Memory Access (DMA):** High-speed bulk transfer directly between I/O and RAM bypassing the CPU.

---

## 6. Priority Interrupt, DMA & Input–Output Processor (IOP)

### 6.1 Priority Interrupt
Determines which device gets serviced first when multiple interrupts arrive simultaneously:
1. **Polling (Software):** CPU checks device flags in priority order (slow).
2. **Daisy Chaining (Hardware Serial):** All devices share one `INT` line; `INTACK` passes serially from highest-priority device (`PI` $\to$ `PO`) to the first requesting device, which places its **Vector Address (`VAD`)** on the data bus.
3. **Parallel Priority Interrupt:** Uses an **Interrupt Register**, **Mask Register**, and **Priority Encoder** (e.g., `8259A`) to generate the vector of the highest-priority unmasked interrupt in $O(1)$ hardware time.

### 6.2 Direct Memory Access (DMA)
The **DMA Controller** takes control of the system buses using **`BR` (Bus Request)** and **`BG` (Bus Grant)** signals:
- Internal registers: **Address Register (`AR`)**, **Word Count Register (`WC`)**, and **Control Register**.
- **Transfer Modes:**
  - *Burst Transfer:* Transfers an entire block of words continuously while holding the buses.
  - *Cycle Stealing:* Transfers one word per memory cycle by "stealing" occasional cycles from the CPU.

### 6.3 Input–Output Processor (IOP) & CPU–IOP Communication
An **IOP (I/O Channel)** is a specialized processor with direct memory access that executes its own **channel programs** to manage multiple slow/fast peripherals independently.

#### CPU–IOP Communication Sequence
1. **CPU** prepares an I/O instruction/command block in memory and sends a **`Start I/O`** instruction to the IOP.
2. **IOP** fetches the channel program from memory, checks device status, and executes the entire I/O transfer via DMA without bothering the CPU.
3. On completion (or error), **IOP** interrupts the **CPU** and writes a **Status Word** in memory; the CPU reads the status and proceeds.

---

## 7. Serial Communication

Transmits data **one bit at a time** over a single wire pair (lower cable cost for long distances than parallel buses):
- **Asynchronous Serial (`UART`):** No shared clock; each character is framed by a **`Start` bit (`0`)**, $5-8$ data bits, optional parity bit, and $1-2$ **`Stop` bits (`1`)**.
  - **Baud Rate:** Signal transitions (symbols) per second; **Bit Rate** = Baud Rate $\times$ bits/symbol.
- **Synchronous Serial (`USART`):** Shares a clock or embeds clock in data; sends continuous blocks preceded by **`SYN`** sync characters (higher efficiency, no start/stop overhead per byte).
- **Standards:** **`RS-232C`** (point-to-point serial interface using $\pm 3\text{ V}$ to $\pm 15\text{ V}$ logic levels).

---

## 8. Important RTU Exam Questions (Unit 4)

1. **Explain Booth's Multiplication Algorithm with a flowchart and trace $(-9) \times (-13)$ or $7 \times (-3)$.**
2. **Differentiate between Restoring and Non-Restoring Division algorithms with flowcharts.**
3. **Draw and explain a 4-bit BCD Adder circuit.**
4. **Compare Strobe Control and Handshaking for asynchronous data transfer.**
5. **Explain Daisy-Chaining and Parallel Priority Interrupt hardware.**
6. **Explain DMA (Burst vs. Cycle Stealing) and CPU–IOP communication sequence.**
