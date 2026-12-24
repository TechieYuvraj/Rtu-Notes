---
title: "Unit 1: Fundamentals of Computer"
subject: "PPS"
semester: 2
year: 1
unitNumber: 1
description: "Complete RTU 1st Year (1FY3-06/2FY3-06) Programming for Problem Solving Unit 1 notes: Stored Program (Von Neumann) Architecture, Primary & Secondary Storage, Random/Direct/Sequential Access Methods, Low-Level/Assembly/High-Level Languages, and Algorithms, Flowcharts & Pseudocode."
topics:
  - "Stored Program Architecture of Computers"
  - "Primary Memory & Secondary Storage Devices"
  - "Access Methods: Random, Direct & Sequential"
  - "Low-Level, Assembly & High-Level Languages"
  - "Algorithms, Flowcharts & Pseudocode"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Stored Program Architecture of Computers

Proposed by **John von Neumann (1945)**, the **Stored Program Architecture** states that **both program instructions and data are stored together in the same primary (main) memory** in binary form, allowing a computer to be reprogrammed without rewiring hardware.

### Block Diagram & Functional Units
```text
                   +-------------------------+
                   |    Central Processing   |
                   |       Unit (CPU)        |
  +----------+     |  +-------------------+  |     +-----------+
  |  Input   |---->|  | Control Unit (CU) |  |---->|  Output   |
  |   Unit   |     |  +-------------------+  |     |   Unit    |
  +----------+     |  | Arithmetic Logic  |  |     +-----------+
                   |  |    Unit (ALU)     |  |
                   |  +-------------------+  |
                   +------------+------------+
                                ^
                                |  System Bus (Address, Data, Control)
                                v
                   +-------------------------+
                   |   Memory Unit (Primary) |
                   +-------------------------+
                                ^
                                |
                                v
                   +-------------------------+
                   |   Secondary Storage     |
                   +-------------------------+
```

1. **Input Unit**: Accepts data and instructions from the user/external world and converts them into binary form (e.g., keyboard, mouse, scanner).
2. **Memory Unit (Primary Memory)**: Stores data, intermediate results, and program instructions currently being executed.
3. **Arithmetic Logic Unit (ALU)**: Performs arithmetic operations ($+$, $-$, $\times$, $\div$) and logical/comparison operations (`AND`, `OR`, `NOT`, `<`, `>`, `==`).
4. **Control Unit (CU)**: Directs and coordinates all operations of the computer by generating timing and control signals (does not process data itself).
5. **Output Unit**: Converts processed binary results back into human-readable form (e.g., monitor, printer).

### Key CPU Registers & Instruction Cycle
- **Program Counter (PC)**: Holds the memory address of the **next** instruction to be fetched.
- **Memory Address Register (MAR)**: Holds the address of the memory location currently being read or written.
- **Memory Data Register (MDR / MBR)**: Temporarily holds data/instruction transferred to or from memory.
- **Instruction Register (IR)**: Holds the current instruction being decoded.
- **Accumulator (AC)**: Stores intermediate ALU results.

**Fetch–Decode–Execute Cycle**:
1. **Fetch**: CU reads the instruction at the address in `PC` into `IR` and increments `PC`.
2. **Decode**: CU interprets the opcode and identifies operands.
3. **Execute**: ALU/CU executes the operation and stores the result.

---

## 2. Storage Devices: Primary Memory & Secondary Storage

Computer memory is organized in a **Memory Hierarchy** trading off speed, cost per bit, and capacity:
$$\text{CPU Registers} \to \text{Cache} \to \text{Primary Memory (RAM/ROM)} \to \text{Secondary Storage (SSD/HDD)} \to \text{Tertiary (Tape)}$$

### Primary Memory (Main Memory)
Directly accessible by the CPU over the system bus; fast, smaller capacity, higher cost per GB.
- **RAM (Random Access Memory)** — *Volatile* (loses contents when power is off), read/write:
  - **SRAM (Static RAM)**: Uses flip-flops; faster, no refresh needed, expensive; used for **Cache memory**.
  - **DRAM (Dynamic RAM)**: Uses capacitors + transistors; needs periodic refreshing, denser and cheaper; used for **Main System RAM**.
- **ROM (Read-Only Memory)** — *Non-volatile*, stores boot firmware (BIOS/UEFI):
  - **PROM**: Programmable once by user.
  - **EPROM**: Erased using UV light and reprogrammed.
  - **EEPROM / Flash**: Electrically erasable and reprogrammable in-circuit.
- **Cache Memory**: Ultra-fast SRAM placed between CPU and RAM to store frequently used instructions/data, reducing average memory access time.

### Secondary Storage (Auxiliary Memory)
Non-volatile, high-capacity, lower cost per GB, used for permanent storage; accessed via I/O channels (not directly by CPU).
- **Magnetic Disks (HDD)**: Rotating platters coated with magnetic material; read/write heads access tracks and sectors.
- **Solid State Drives (SSD / Flash Drive)**: Non-volatile NAND flash memory with no moving parts; much faster and shock-resistant than HDDs.
- **Optical Storage**: Laser-read discs — **CD** ($\sim 700\text{ MB}$), **DVD** ($\sim 4.7\text{ GB}$), **Blu-ray** ($\sim 25\text{ GB}$).
- **Magnetic Tape**: Sequential backup/archival medium with very high capacity and lowest cost per GB.

| Feature | Primary Memory | Secondary Storage |
| :--- | :--- | :--- |
| **Volatility** | Mostly volatile (RAM); ROM is non-volatile | Non-volatile (permanent) |
| **CPU Access** | Directly accessed by CPU | Accessed indirectly via I/O controllers |
| **Speed** | Very fast (nanoseconds) | Slower (microseconds to milliseconds) |
| **Capacity** | Smaller ($\text{MB}$ to $\text{GB}$) | Large ($\text{GB}$ to $\text{TB}$) |
| **Cost per bit** | High | Low |

---

## 3. Access Methods: Random, Direct & Sequential

1. **Sequential Access**:
   - Records are read/written **one after another in strict linear order** from the beginning.
   - Access time depends heavily on the target record's physical position ($O(n)$).
   - **Example**: Magnetic tape, cassette.

2. **Direct Access (Semi-Random Access)**:
   - Each block/record has a unique physical address (track/sector). The read/write head **jumps directly near the target region** and then searches sequentially within that track/block.
   - Access time varies slightly depending on head movement and rotational delay.
   - **Example**: Hard Disk Drive (HDD), CD/DVD.

3. **Random Access**:
   - Any memory location can be accessed **directly in constant time ($O(1)$)** regardless of its physical position or the previous location accessed, using its unique memory address.
   - **Example**: RAM (SRAM/DRAM), ROM, Cache, SSD (electronic addressing).

---

## 4. Concepts of High-Level, Assembly & Low-Level Languages

| Level | Language Type | Representation | Machine Dependence | Translator Required |
| :--- | :--- | :--- | :--- | :--- |
| **Low-Level (1GL)** | **Machine Language** | Binary digits (`0` and `1`) | Machine-dependent | None (directly executed by CPU) |
| **Low-Level (2GL)** | **Assembly Language** | Symbolic mnemonics (`MOV`, `ADD`, `JMP`) | Machine-dependent | **Assembler** |
| **High-Level (3GL+)** | **High-Level Language** | English-like statements (`if`, `while`, `printf`) | Machine-independent (portable) | **Compiler** or **Interpreter** |

### Language Translators
- **Assembler**: Translates assembly language source code into machine code (object code).
- **Compiler**: Translates the **entire high-level program** at once into machine code, reports all syntax errors together, and produces an independent executable file (e.g., `gcc` for C/C++). Faster runtime execution.
- **Interpreter**: Translates and executes a high-level program **line-by-line**, stopping immediately at the first error (e.g., Python). Easier debugging, slower execution.
- **Linker & Loader**: **Linker** combines object modules and library functions into a single executable; **Loader** loads the executable into main memory for execution.

---

## 5. Representing Algorithms through Flowchart & Pseudocode

### Algorithm
An **algorithm** is a finite, step-by-step, unambiguous procedure to solve a given problem. Every valid algorithm must satisfy five properties:
1. **Input**: Zero or more well-defined inputs.
2. **Output**: At least one well-defined output.
3. **Definiteness**: Every step must be clear and unambiguous.
4. **Finiteness**: Must terminate after a finite number of steps.
5. **Effectiveness**: Every step must be basic enough to be carried out in finite time.

### Flowchart
A **flowchart** is a graphical representation of an algorithm using standard geometric symbols connected by directional arrows:

| Symbol | Shape | Purpose |
| :--- | :--- | :--- |
| **Terminal** | Oval / Rounded Rectangle | `START` and `STOP` / `END` |
| **Input / Output** | Parallelogram | Reading input (`READ`) or displaying output (`PRINT`) |
| **Process** | Rectangle | Arithmetic calculations, variable assignments |
| **Decision** | Diamond | Conditional branching (`Yes/No` or `True/False`) |
| **Flowline** | Arrow | Shows direction of control flow |
| **Connector** | Small Circle | Connects broken flowlines on the same page |

### Pseudocode
**Pseudocode** expresses an algorithm in structured, plain-English statements resembling programming constructs without strict syntax rules of any specific language. Common keywords: `START`, `STOP`, `INPUT`/`READ`, `PRINT`/`DISPLAY`, `SET`, `IF ... THEN ... ELSE ... ENDIF`, `WHILE ... DO ... ENDWHILE`, `FOR ... TO ... ENDFOR`.

### Worked Examples

**Example 1: Find the Largest of Three Numbers ($A, B, C$)**
- **Algorithm**:
  1. Start.
  2. Read three numbers $A, B, C$.
  3. If $A \ge B$ and $A \ge C$, print $A$ as largest; else if $B \ge C$, print $B$ as largest; else print $C$ as largest.
  4. Stop.
- **Pseudocode**:
```text
START
  READ A, B, C
  IF A >= B AND A >= C THEN
    PRINT A, "is largest"
  ELSE IF B >= C THEN
    PRINT B, "is largest"
  ELSE
    PRINT C, "is largest"
  ENDIF
STOP
```

**Example 2: Calculate Factorial of a Positive Integer $N$ ($N!$)**
- **Pseudocode**:
```text
START
  READ N
  SET fact = 1
  SET i = 1
  WHILE i <= N DO
    SET fact = fact * i
    SET i = i + 1
  ENDWHILE
  PRINT fact
STOP
```
