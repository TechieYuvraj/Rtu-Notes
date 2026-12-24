---
title: "Unit 1: Introduction to Microprocessor"
subject: "MPI_IT"
semester: 5
year: 3
unitNumber: 1
description: "Introduction to microprocessors, components (Registers, ALU, Control & Timing), system bus organization (Address, Data, Control buses), microprocessor architecture & operations, memory, I/O devices, and memory/I/O read-write operations."
topics:
  - "Introduction to Microprocessor & Evolution"
  - "Components: Registers, ALU, Control & Timing Unit"
  - "System Bus: Address, Data & Control Buses"
  - "Microprocessor Systems with Bus Organization"
  - "Microprocessor Architecture & Operations"
  - "Memory & I/O Devices (Memory-Mapped vs. I/O-Mapped)"
  - "Memory & I/O Read/Write Operations"
status: "published"
updatedAt: "2026-12-24"
---

# Unit 1: Introduction to Microprocessor

> **RTU Syllabus (`5IT3-01: Microprocessor And Interfaces` — SN 1 & 2, 04 Hours):**  
> *Introduction: Objective, scope and outcome of the course. Introduction to Microprocessor, Components of a Microprocessor: Registers, ALU and control & timing, System bus (data, address and control bus), Microprocessor systems with bus organization. Microprocessor Architecture and Operations, Memory, I/O devices, Memory and I/O operations.*

---

## 1. Introduction to Microprocessor

A **microprocessor** ($\mu\text{P}$) is a programmable, clock-driven, register-based electronic semiconductor device (integrated on a single VLSI chip) that fetches binary instructions from memory, decodes them, executes arithmetic/logic operations on data, and produces results for memory or I/O devices.

### 1.1 Evolution of Microprocessors

| Generation | Word Size | Examples | Key Milestone |
| :--- | :---: | :--- | :--- |
| **1st Gen (1971)** | 4-bit | Intel 4004, 4040 | First single-chip $\mu\text{P}$ (PMOS) |
| **2nd Gen (1972–76)** | 8-bit | Intel 8008, 8080, **8085**, Zilog Z80, Motorola 6800 | NMOS technology, general-purpose computing |
| **3rd Gen (1978–82)** | 16-bit | Intel **8086**, 8088, 80286, Motorola 68000 | Pipelining, segmented memory ($1\text{ MB}$) |
| **4th Gen (1985–90s)** | 32-bit | Intel 80386, 80486, Pentium | Virtual memory, on-chip cache, superscalar |
| **5th Gen (2000s+)** | 64-bit | Core i-series, AMD Ryzen, ARM Cortex-A | Multi-core, SIMD, high-speed pipelines |

### 1.2 Microprocessor vs. Microcontroller

| Feature | Microprocessor ($\mu\text{P}$) | Microcontroller ($\mu\text{C}$) |
| :--- | :--- | :--- |
| **On-Chip Peripherals** | CPU only (ALU, CU, Registers); RAM/ROM/I/O are external | CPU + RAM + ROM/Flash + Timers + I/O ports on one chip |
| **System Cost & Size** | Higher (requires external chips) | Compact and low cost |
| **Primary Use** | General-purpose computing (PCs, servers) | Dedicated embedded systems (appliances, IoT, automotive) |
| **Examples** | Intel 8085, 8086, Core i7 | Intel 8051, AVR, PIC, ARM Cortex-M |

---

## 2. Components of a Microprocessor

A microprocessor consists of three primary internal blocks:

### 2.1 Register Array (Registers)
High-speed temporary storage locations inside the CPU used to hold data, addresses, and instructions during execution:
- **Accumulator ($A$):** Primary register involved in most arithmetic and logic operations; stores one operand and the final result.
- **General-Purpose Registers (GPRs):** Temporary storage for operands and intermediate results (e.g., $B, C, D, E, H, L$ in 8085).
- **Program Counter (PC):** Holds the memory address of the **next instruction** to be fetched; automatically increments after each fetch.
- **Stack Pointer (SP):** Holds the address of the **top of the stack** in RAM (used for subroutines and interrupts).
- **Instruction Register (IR):** Holds the opcode of the **currently executing instruction** after it is fetched from memory.
- **Memory Address Register (MAR) & Memory Data Register (MDR):** Interface the CPU to the address and data buses during memory accesses.
- **Flag / Status Register (PSW):** Individual flip-flops (Zero, Carry, Sign, Parity, Auxiliary Carry) set or reset automatically based on ALU results.

### 2.2 Arithmetic Logic Unit (ALU)
The **ALU** is the computational core of the microprocessor. It performs:
- **Arithmetic operations:** Addition, subtraction, increment, decrement, comparison.
- **Logical operations:** Bitwise AND, OR, XOR, complement (NOT), rotate, and shift.
- Updates the **Flag Register** after every arithmetic/logical operation.

### 2.3 Control and Timing Unit (CU)
The **Control Unit** acts as the brain/orchestrator of the microprocessor:
- Generates synchronized **timing and control signals** (driven by an external crystal clock) to coordinate data movement between the CPU, memory, and I/O devices.
- Decodes the opcode in the IR and issues micro-operations ($\overline{\text{RD}}$, $\overline{\text{WR}}$, $\text{ALE}$, $\text{IO}/\overline{\text{M}}$, etc.).

---

## 3. System Bus & Bus Organization

A **bus** is a group of parallel conducting lines (wires/PCB traces) that carry binary signals between components of a microcomputer.

```
   +-------------------+         Address Bus (Unidirectional)         +------------+
   |                   | ===========================================> |            |
   |  Microprocessor   |         Data Bus (Bidirectional)             |   Memory   |
   |  (ALU, Regs, CU)  | <==========================================> |  & I/O     |
   |                   |         Control Bus (Bidirectional/Mixed)    |  Devices   |
   +-------------------+ <------------------------------------------> +------------+
```

### 3.1 Three Types of System Buses
1. **Address Bus:**
   - **Unidirectional** (from microprocessor to memory/I/O).
   - Carries the binary address of a specific memory location or I/O port.
   - If the address bus has $n$ lines, the microprocessor can directly address **$2^n$ distinct locations** (e.g., 8085 has $16$ address lines $A_0 - A_{15} \implies 2^{16} = 65,536 = 64\text{ KB}$).
2. **Data Bus:**
   - **Bidirectional** (data flows into the CPU during Read and out of the CPU during Write).
   - Width defines the **word length** of the microprocessor (e.g., 8085 has an 8-bit data bus $D_0 - D_7$).
3. **Control Bus:**
   - Carries individual timing and synchronization signals rather than multi-bit words.
   - Includes **Memory Read ($\overline{\text{MEMR}}$)**, **Memory Write ($\overline{\text{MEMW}}$)**, **I/O Read ($\overline{\text{IOR}}$)**, **I/O Write ($\overline{\text{IOW}}$)**, Clock, Reset, Interrupt (`INTR`, `TRAP`), and DMA (`HOLD`, `HLDA`).

### 3.2 Microprocessor System with Bus Organization
A complete **microcomputer system** interconnects four subsystems via the common system bus:
1. **Microprocessor (CPU):** Fetches and executes instructions.
2. **Memory (ROM + RAM):** Stores program code and data.
3. **Input Devices:** Keyboards, sensors, ADCs (send data into CPU via input ports).
4. **Output Devices:** Displays, actuators, DACs (receive data from CPU via output ports).

Using a **shared system bus** reduces wiring complexity, though only one device may drive the data bus at a time (controlled via **tri-state buffers** and **chip-select decoding**).

---

## 4. Microprocessor Architecture and Operations

All activities performed by a microprocessor fall into three categories:

### 4.1 Internal Operations
Operations confined inside the $\mu\text{P}$ chip without using the external system bus:
- Storing data in internal registers,
- Performing ALU arithmetic/logic operations,
- Testing flags and incrementing the Program Counter (PC).

### 4.2 External (Microprocessor-Initiated) Operations
Operations using the external address, data, and control buses:
1. **Memory Read:** Reads an instruction or data byte from memory into CPU.
2. **Memory Write:** Writes a data byte from CPU into memory.
3. **I/O Read:** Accepts data from an input device into CPU.
4. **I/O Write:** Sends data from CPU to an output device.

### 4.3 Peripheral (Externally Initiated) Operations
Triggered by external hardware pins on the $\mu\text{P}$:
- **Reset:** Clears PC to `0000H` and restarts program execution.
- **Interrupt:** External device requests temporary suspension of the main program to run an **Interrupt Service Routine (ISR)**.
- **Ready / Wait:** Slow memory/I/O pulls `READY` low to insert **Wait states** until data is valid.
- **Hold (DMA):** External DMA controller requests control of the address and data buses for high-speed memory–I/O transfer; CPU responds with `HLDA` and tri-states its buses.

### 4.4 Instruction Execution Cycle (Fetch–Decode–Execute)
1. **Fetch:** CPU places PC on the address bus, asserts $\overline{\text{MEMR}}$, reads the opcode into IR, and increments PC.
2. **Decode:** Control Unit interprets the opcode in IR.
3. **Execute:** CPU performs the required internal ALU/register action or external memory/I/O read–write operation.

---

## 5. Memory and I/O Devices

### 5.1 Memory Classification
1. **Primary (Main) Memory:** Directly addressable by the $\mu\text{P}$ over the system bus.
   - **ROM (Read-Only Memory — Non-volatile):** Stores bootstrap firmware/monitor programs. Types: Masked ROM, PROM, **EPROM** (UV-erasable), **EEPROM / Flash** (electrically erasable).
   - **RAM (Random Access Memory — Volatile):** Stores user programs and dynamic data.
     - **SRAM (Static RAM):** Uses flip-flops; fast, no refresh needed, used for cache.
     - **DRAM (Dynamic RAM):** Uses capacitors; high density, cheaper, requires periodic refresh.
2. **Secondary Memory:** Magnetic disks, SSDs (accessed indirectly via I/O controllers, not directly on the CPU address bus).

### 5.2 I/O Interfacing Schemes: Memory-Mapped I/O vs. I/O-Mapped I/O

| Feature | Memory-Mapped I/O | I/O-Mapped (Isolated) I/O |
| :--- | :--- | :--- |
| **Address Space** | Shares the same $64\text{ KB}$ memory address space | Separate I/O address space (e.g., $256$ ports in 8085) |
| **Address Lines Used** | Full 16-bit address ($A_0 - A_{15}$) | 8-bit port address ($A_0 - A_7$, duplicated on $A_8 - A_{15}$) |
| **Control Signals** | $\overline{\text{MEMR}}$, $\overline{\text{MEMW}}$ | $\overline{\text{IOR}}$, $\overline{\text{IOW}}$ |
| **Instructions Used** | All memory instructions (`LDA`, `STA`, `MOV A,M`, `ADD M`) | Dedicated I/O instructions only (`IN`, `OUT`) |
| **Hardware Cost** | Higher (full 16-bit address decoding) | Lower (only 8-bit decoding needed) |

---

## 6. Memory and I/O Operations (Step-by-Step)

Every data transfer between the microprocessor and memory/I/O follows a strict **4-step bus sequence**:

### 6.1 Memory Read Operation (e.g., Opcode Fetch or `MOV A, M`)
1. **Place Address:** Microprocessor places the 16-bit memory address onto the **Address Bus**.
2. **Assert Control Signal:** Control Unit activates **$\overline{\text{MEMR}}$** (low).
3. **Enable & Drive Data:** Selected memory chip places the 8-bit stored byte onto the **Data Bus**.
4. **Latch Data:** Microprocessor reads the byte from the Data Bus into IR/internal register and deasserts $\overline{\text{MEMR}}$.

### 6.2 Memory Write Operation (e.g., `STA 2500H`)
1. **Place Address:** Microprocessor places the 16-bit target address onto the **Address Bus**.
2. **Place Data:** Microprocessor places the 8-bit data byte onto the **Data Bus**.
3. **Assert Control Signal:** Control Unit activates **$\overline{\text{MEMW}}$** (low).
4. **Store Data:** Selected memory chip latches the data from the Data Bus into that address; CPU deasserts $\overline{\text{MEMW}}$.

### 6.3 I/O Read & I/O Write Operations
- **I/O Read (`IN port`):** Identical to Memory Read, except an 8-bit port address is placed on the address bus and **$\overline{\text{IOR}}$** is asserted instead of $\overline{\text{MEMR}}$.
- **I/O Write (`OUT port`):** Identical to Memory Write, except an 8-bit port address is placed on the address bus and **$\overline{\text{IOW}}$** is asserted instead of $\overline{\text{MEMW}}$.

---

## 7. Solved Numerical: Address Bus & Memory Capacity

**Problem:** A microprocessor has $16$ address lines ($A_0 - A_{15}$) and an $8$-bit data bus.
1. What is its maximum directly addressable memory capacity?
2. How many $4\text{ KB}$ ($4096 \times 8$) RAM chips are required to fill this entire memory space?

**Solution:**
1. **Maximum Addressable Memory:**
   $$\text{Locations} = 2^{16} = 65,536 = 64\text{ K locations}$$
   With an $8$-bit ($1\text{ byte}$) data bus, total memory = **$64\text{ KB}$** (address range `0000H` to `FFFFH`).
2. **Number of $4\text{ KB}$ Chips:**
   $$\text{Chips} = \frac{64\text{ KB}}{4\text{ KB}} = \mathbf{16\text{ chips}}$$
   *(Each $4\text{ KB}$ chip uses $12$ address lines $A_0 - A_{11}$ since $2^{12} = 4096$, while the upper $4$ lines $A_{12} - A_{15}$ feed a $4$-to-$16$ decoder to generate chip-select signals.)*

---

## 8. Important RTU Exam Questions (Unit 1)

1. **Define a microprocessor. Explain the function of ALU, Control Unit, Program Counter, Stack Pointer, and Flag Register.**
2. **Explain the bus organization of a microprocessor-based system. Differentiate between Address Bus, Data Bus, and Control Bus.**
3. **List and explain microprocessor-initiated and externally initiated operations.**
4. **Distinguish between Memory-Mapped I/O and I/O-Mapped (Isolated) I/O.**
5. **Explain the sequence of events during Memory Read, Memory Write, I/O Read, and I/O Write operations.**
