---
title: "Solved PYQs"
subject: "PPS"
semester: 2
year: 1
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Programming for Problem Solving (1FY3-06 / 2FY3-06) — 2026, 2025, 2024, and 2023."
topics: ["Solved PYQs", "RTU Exam Papers", "C Programming", "Number Systems", "Pointers", "Structures", "File Handling"]
status: "published"
updatedAt: "2026-12-26"
---

## Overview

Complete, exam-ready solutions to **RTU B.Tech I / II Semester** Previous Year Question Papers for **Programming for Problem Solving (1FY3-06 / 2FY3-06)**, arranged in **descending order of exam date**:

1. **2026** (`2E3207` — II Sem Main/Back)
2. **2025** (`1E3106` — I Sem Main/Back)
3. **2024** (`2E3207` — II Sem Main/Back)
4. **2023** (`1E3106` — I Sem Main/Back)

---

## 2026 — II Sem (Main / Back) (`2E3207`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 What is the stored program architecture?**
- Proposed by John von Neumann, **stored program architecture** stores both **program instructions** and **data** in the same read-write primary memory (RAM). The CPU fetches, decodes, and executes instructions sequentially from memory.

**Q.2 Define primary memory and secondary storage with examples.**
- **Primary memory** is the main, fast, directly CPU-accessible memory used to hold active programs and data (e.g., **RAM, ROM, Cache**).
- **Secondary storage** is non-volatile, high-capacity storage used for permanent data retention (e.g., **HDD, SSD, USB flash drive**).

**Q.3 What is the difference between sequential and direct access methods?**
- **Sequential access** reads or writes records in a fixed linear order from the beginning (e.g., magnetic tape).
- **Direct (random) access** jumps directly to any storage location using its address in nearly constant time (e.g., RAM, SSD, magnetic disk).

**Q.4 What are high-level programming languages? Give examples.**
- **High-level programming languages** use English-like syntax and abstractions independent of hardware details, making programs easier to write, debug, and port. Examples: **C, C++, Java, Python**.

**Q.5 What is the role of pseudo code in algorithm representation?**
- **Pseudo code** expresses an algorithm's logic in structured, human-readable English mixed with programming constructs (loops, conditionals) without strict language syntax, bridging the gap between problem analysis and actual coding.

**Q.6 What are the four common radix values in computer systems?**
- The four common radix (base) values are:
  1. **Binary** — Base **2** (`0, 1`)
  2. **Octal** — Base **8** (`0-7`)
  3. **Decimal** — Base **10** (`0-9`)
  4. **Hexadecimal** — Base **16** (`0-9, A-F`)

**Q.7 What is the difference between global and local variables in C?**
- **Local variables** are declared inside a function or block, are accessible only within that scope, and live until the block finishes.
- **Global variables** are declared outside all functions, are accessible throughout the program, and persist for the entire program execution.

**Q.8 How does the `sizeof` operator work in C?**
- `sizeof` is a compile-time unary operator that returns the memory size (in **bytes**, of type `size_t`) occupied by a data type, variable, or expression (e.g., `sizeof(int)` typically returns `4`).

**Q.9 Explain the purpose of a function prototype in C programming.**
- A **function prototype** declares a function's name, return type, and parameter types before its actual definition or call. It enables the compiler to perform **type checking** on arguments and return values.

**Q.10 What is the significance of the `#include` pre-processor directive?**
- `#include` instructs the C preprocessor to copy the contents of a specified header file (such as `<stdio.h>` or `"myheader.h"`) into the source file before compilation, providing declarations for library functions and macros.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 What is Von Neumann architecture? Discuss the role of primary memory in computer systems and its relationship with secondary storage.**
- **Von Neumann Architecture** consists of five key units:
  1. **Input Unit** — accepts data/instructions.
  2. **Memory Unit** — stores both instructions and data in a single address space.
  3. **Control Unit (CU)** — fetches instructions, decodes them, and generates control signals.
  4. **Arithmetic Logic Unit (ALU)** — performs arithmetic and logical operations.
  5. **Output Unit** — presents processed results.
- **Role of Primary Memory:** Acts as the CPU's active workspace. Because secondary storage is too slow for direct CPU execution, programs and data must first be loaded into **primary memory (RAM)** so the CPU can fetch and execute them at high speed.
- **Relationship with Secondary Storage:** Secondary storage provides **non-volatile, large-capacity, low-cost** permanent storage, while primary memory provides **volatile, fast, smaller-capacity** working memory. The OS swaps/loads data from secondary storage into primary memory on demand and writes modified files back to secondary storage for persistence.

**Q.2 What is an Array in C? Write a C program to find the largest and smallest numbers in an array.**
- An **array** is a derived data type that stores a fixed-size sequential collection of elements of the **same data type** in contiguous memory locations.

```c
#include <stdio.h>

int main() {
    int n, i, max, min;
    int arr[100];

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter %d elements:\n", n);
    for (i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }

    max = min = arr[0];
    for (i = 1; i < n; i++) {
        if (arr[i] > max) max = arr[i];
        if (arr[i] < min) min = arr[i];
    }

    printf("Largest = %d\nSmallest = %d\n", max, min);
    return 0;
}
```

**Q.3 What is the significance of the `&` (address-of) and `*` (dereference) operators in relation to pointers?**
- **`&` (Address-of operator):** A unary operator that returns the memory address of a variable. Example: `int x = 10; int *p = &x;` stores the address of `x` in pointer `p`.
- **`*` (Dereference / Indirection operator):**
  - In a declaration (`int *p;`), `*` indicates that `p` is a pointer variable.
  - In an expression (`*p`), `*` accesses or modifies the **value stored at the memory address** held by `p` (e.g., `*p = 20;` updates `x` to `20`).
- Together, `&` and `*` enable call-by-reference, dynamic memory management, and efficient array/string traversal.

**Q.4 Define a Structure named `"Student"` with `roll_no`, `name` and `percentage` as members, read the data of 3 students from user and display them in proper format.**

```c
#include <stdio.h>

struct Student {
    int roll_no;
    char name[50];
    float percentage;
};

int main() {
    struct Student s[3];
    int i;

    for (i = 0; i < 3; i++) {
        printf("\nEnter details for Student %d:\n", i + 1);
        printf("Roll No: ");
        scanf("%d", &s[i].roll_no);
        printf("Name: ");
        scanf(" %[^\n]", s[i].name);
        printf("Percentage: ");
        scanf("%f", &s[i].percentage);
    }

    printf("\n--- Student Records ---\n");
    printf("%-10s %-25s %-10s\n", "Roll No", "Name", "Percentage");
    for (i = 0; i < 3; i++) {
        printf("%-10d %-25s %.2f%%\n", s[i].roll_no, s[i].name, s[i].percentage);
    }
    return 0;
}
```

**Q.5 What are storage classes in C, and why are they important? How do they affect the behavior of variables?**
- **Storage classes** specify a variable's **scope** (visibility), **lifetime** (duration in memory), **storage location** (RAM vs CPU register), and **default initial value**.
- **Importance:** They control memory efficiency, data encapsulation across functions/files, and value persistence between function calls.
- **Four Storage Classes in C:**

| Storage Class | Storage | Default Value | Scope | Lifetime |
| :--- | :--- | :--- | :--- | :--- |
| `auto` | Stack (RAM) | Garbage | Local to block | Till block exits |
| `register` | CPU Register | Garbage | Local to block | Till block exits |
| `static` | Data Segment | `0` | Local (or file if global) | Entire program |
| `extern` | Data Segment | `0` | Global (across files) | Entire program |

**Q.6 Write detailed notes on how algorithms can be represented using flowcharts and pseudo code with an example.**
- **Flowchart:** A graphical representation of an algorithm using standardized symbols connected by flowlines:
  - **Oval:** Start / Stop
  - **Parallelogram:** Input / Output
  - **Rectangle:** Processing / Assignment
  - **Diamond:** Decision / Branching
- **Pseudo code:** An informal, structured English description of logic using keywords like `START`, `INPUT`, `IF...THEN...ELSE`, `WHILE`, `PRINT`, `STOP`.
- **Example — Find the largest of two numbers $A$ and $B$:**
  - *Pseudo code:*
    ```text
    START
      INPUT A, B
      IF A > B THEN
        PRINT A
      ELSE
        PRINT B
      ENDIF
    STOP
    ```
  - *Flowchart Flow:* `[Start]` $\to$ `[Input A, B]` $\to$ `<Is A > B?>` $\to$ (Yes: `[Print A]` / No: `[Print B]`) $\to$ `[Stop]`.

**Q.7 Discuss the differences between procedural, object-oriented, and assembly-level programming. Provide examples where each is used.**

| Feature | Assembly-Level | Procedural | Object-Oriented (OOP) |
| :--- | :--- | :--- | :--- |
| **Abstraction** | Hardware-specific mnemonics (`MOV`, `ADD`) | Functions / procedures operating on data | Classes and objects binding data + methods |
| **Portability** | Non-portable (CPU-dependent) | High | High |
| **Security / Encapsulation** | None | Low (data often global/shared) | High (`private`, `protected`, `public`) |
| **Examples** | x86, ARM Assembly | C, Pascal, Fortran | C++, Java, Python |
| **Use Cases** | Bootloaders, firmware, device drivers | OS kernels, embedded systems, compilers | GUI apps, enterprise software, games |

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Answer the following:**
**(a) How do computers store and process text, numbers, and special characters?**
- Computers represent everything internally in **binary (`0` and `1`)**:
  - **Numbers:** Integers are stored in binary (unsigned or **2's complement** for signed values). Real numbers use **IEEE 754 floating-point** representation (sign bit, exponent, mantissa).
  - **Text & Special Characters:** Each character (`A-Z`, `a-z`, `0-9`, `@`, `#`, space, newline) is assigned a unique numeric code via character encoding standards (ASCII / Unicode) and stored as binary bytes.
  - **Processing:** The ALU performs binary arithmetic and bitwise logic on numbers, while text processing compares or manipulates the underlying character codes.

**(b) Compare and contrast high-level, assembly, and low-level languages.**
- **Low-level (Machine Language):** Binary `0`s and `1`s executed directly by the CPU. Fastest execution, zero translation overhead, but extremely hard to write and machine-dependent.
- **Assembly Language:** Uses symbolic mnemonics (`ADD`, `JMP`) and labels translated by an **assembler**. Still CPU-specific, used where direct hardware control is required.
- **High-level Language:** Uses mathematical and English-like statements (`if`, `while`, `printf`) translated by a **compiler or interpreter**. Easy to learn, debug, and port across machines.

**(c) Explain ASCII, Unicode, and EBCDIC encoding systems.**
- **ASCII (American Standard Code for Information Interchange):** A 7-bit encoding (extended to 8 bits) representing 128 characters (English letters, digits, punctuation, control codes). Compact and universal for basic English text.
- **Unicode:** A universal standard (UTF-8, UTF-16, UTF-32) capable of encoding over **1.1 million** characters across all world scripts, symbols, and emojis. UTF-8 is backward-compatible with ASCII.
- **EBCDIC (Extended Binary Coded Decimal Interchange Code):** An 8-bit character encoding developed by IBM for mainframe and midrange computers; differs in code layout from ASCII (letters are not contiguous).

**Q.2 Answer the following:**
**(a) If a computer's primary memory size is increased, will it reduce the need for secondary storage? Why or why not?**
- **No.** Increasing primary memory (RAM) improves multitasking and execution speed by reducing disk swapping (paging), but it **cannot replace secondary storage** because:
  1. **Volatility:** RAM loses all data when power is turned off.
  2. **Cost & Capacity:** RAM is far more expensive per GB than SSDs/HDDs, making it impractical for storing terabytes of OS files, media, and backups.

**(b) A company is experiencing slow data retrieval. Should they switch from sequential to direct access storage? Explain with technical justifications.**
- **Yes**, switching from sequential access (e.g., tape) to **direct (random) access storage** (e.g., SSD/NVMe or indexed disk storage) will dramatically speed up retrieval:
  1. **Time Complexity:** Sequential access takes $O(n)$ time because preceding records must be scanned to reach the target. Direct access locates a record via its physical/logical address in $O(1)$ (or $O(\log n)$ with B-tree indexing).
  2. **Concurrent Queries:** Direct access supports simultaneous random reads/writes required by databases and multi-user applications, whereas sequential media forces serialized access.

**Q.3 Convert following numbers as required:**
**(i) $(45.32)_{10} = (?)_2 = (?)_8 = (?)_{16}$**
- **To Binary:**
  - Integer part $45$: $45 \div 2 = 22\ (1),\ 22 \div 2 = 11\ (0),\ 11 \div 2 = 5\ (1),\ 5 \div 2 = 2\ (1),\ 2 \div 2 = 1\ (0),\ 1 \div 2 = 0\ (1) \Rightarrow (101101)_2$.
  - Fractional part $0.32$:
    - $0.32 \times 2 = 0.64 \to 0$
    - $0.64 \times 2 = 1.28 \to 1$
    - $0.28 \times 2 = 0.56 \to 0$
    - $0.56 \times 2 = 1.12 \to 1$
    - $0.12 \times 2 = 0.24 \to 0$
    - $0.24 \times 2 = 0.48 \to 0$
    - $0.48 \times 2 = 0.96 \to 0$
    - $0.96 \times 2 = 1.92 \to 1$
    - Result: $(45.32)_{10} \approx (101101.01010001)_2$
- **To Octal:**
  - Integer part $45$: $45 \div 8 = 5$ rem $5 \Rightarrow (55)_8$.
  - Fractional part: $0.32 \times 8 = 2.56\ (2),\ 0.56 \times 8 = 4.48\ (4),\ 0.48 \times 8 = 3.84\ (3),\ 0.84 \times 8 = 6.72\ (6) \Rightarrow (55.2436)_8$.
- **To Hexadecimal:**
  - Integer part $45$: $45 \div 16 = 2$ rem $13(\text{D}) \Rightarrow (2\text{D})_{16}$.
  - Fractional part: $0.32 \times 16 = 5.12\ (5),\ 0.12 \times 16 = 1.92\ (1),\ 0.92 \times 16 = 14.72\ (\text{E}) \Rightarrow (2\text{D}.51\text{E})_{16}$.

**(ii) $(29.36)_8 = (?)_2 = (?)_{10} = (?)_{16}$**
- **Note:** Digit **`9` is invalid in octal** (valid octal digits are `0-7`).
- If evaluated by positional expansion ($2 \times 8^1 + 9 \times 8^0 + 3 \times 8^{-1} + 6 \times 8^{-2}$):
  - Decimal: $16 + 9 + 0.375 + 0.09375 = (25.46875)_{10}$
  - Binary: $(11001.01111)_2$
  - Hexadecimal: $(19.78)_{16}$

**(iii) Subtract $(101011)_2$ from $(110011)_2$ using 1's and 2's complement:**
- Let $A = 110011_2$ ($51_{10}$) and $B = 101011_2$ ($43_{10}$).
- **Using 1's Complement:**
  - 1's complement of $B$ = $010100_2$.
  - Add: $110011 + 010100 = 1\ 000111$ (end-around carry $= 1$).
  - Add carry: $000111 + 1 = (001000)_2$ ($8_{10}$).
- **Using 2's Complement:**
  - 2's complement of $B$ = $010100 + 1 = 010101_2$.
  - Add: $110011 + 010101 = 1\ 001000$.
  - Discard carry $\Rightarrow (001000)_2$ ($8_{10}$).

**Q.4 What is Function in C? Write detailed notes on parameter passing in functions, highlighting differences between call-by-value and call-by-reference using suitable example.**
- A **function** is a self-contained block of code that performs a specific task, promoting modularity, code reuse, and easier debugging.
- **Parameter Passing Mechanisms:**

| Aspect | Call by Value | Call by Reference (via Pointers) |
| :--- | :--- | :--- |
| **What is passed** | Copy of the variable's value | Memory address of the variable (`&x`) |
| **Effect on original** | Changes to formal parameters do **not** affect actual arguments | Changes through dereferencing (`*p`) **modify** the original variable |
| **Memory** | Extra memory allocated for copies | No duplicate copy of large data |

```c
#include <stdio.h>

void swapByValue(int a, int b) {
    int t = a; a = b; b = t; // only local copies swap
}

void swapByReference(int *a, int *b) {
    int t = *a; *a = *b; *b = t; // original variables swap
}

int main() {
    int x = 10, y = 20;
    swapByValue(x, y);
    printf("After call-by-value: x=%d, y=%d\n", x, y);       // 10, 20
    swapByReference(&x, &y);
    printf("After call-by-reference: x=%d, y=%d\n", x, y);   // 20, 10
    return 0;
}
```

**Q.5 Write a C program that reads a list of student names and their scores from a file, calculates the average score and stores the names of students scoring above the average in another file.**

```c
#include <stdio.h>
#include <stdlib.h>

struct Student {
    char name[50];
    float score;
};

int main() {
    FILE *fin = fopen("students.txt", "r");
    FILE *fout = fopen("above_avg.txt", "w");
    struct Student s[100];
    int count = 0, i;
    float sum = 0.0f, avg;

    if (!fin || !fout) {
        printf("Error opening files.\n");
        return 1;
    }

    while (count < 100 && fscanf(fin, "%49s %f", s[count].name, &s[count].score) == 2) {
        sum += s[count].score;
        count++;
    }

    if (count == 0) {
        printf("No student records found.\n");
        fclose(fin);
        fclose(fout);
        return 0;
    }

    avg = sum / count;
    fprintf(fout, "Average Score: %.2f\nStudents above average:\n", avg);
    for (i = 0; i < count; i++) {
        if (s[i].score > avg) {
            fprintf(fout, "%s\n", s[i].name);
        }
    }

    fclose(fin);
    fclose(fout);
    printf("Processed %d records. Average = %.2f\n", count, avg);
    return 0;
}
```

---

## 2025 — I Sem (Main / Back) (`1E3106`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 What are the difference between CPU & ALU?**
- **CPU (Central Processing Unit)** is the complete processor containing the Control Unit (CU), ALU, and Registers that fetches, decodes, and executes instructions.
- **ALU (Arithmetic Logic Unit)** is a **sub-component of the CPU** dedicated solely to performing arithmetic (`+`, `-`, `*`, `/`) and logical (`AND`, `OR`, `NOT`, comparisons) operations.

**Q.2 What is assembler?**
- An **assembler** is a system translator program that converts **assembly language** (mnemonics like `MOV`, `ADD`) into executable **machine code** (`0`s and `1`s).

**Q.3 What is system software?**
- **System software** manages computer hardware and provides a platform for application software to run (e.g., **Operating Systems** like Linux/Windows, compilers, device drivers).

**Q.4 What is application software?**
- **Application software** consists of programs designed to perform specific end-user tasks (e.g., **MS Word, web browsers, tally, media players**).

**Q.5 What are the functions of input unit?**
- The **input unit**: (1) accepts raw data and instructions from the user/environment, (2) converts them into binary form understood by the computer, and (3) supplies them to primary memory/CPU.

**Q.6 What is volatile & non-volatile memory?**
- **Volatile memory** loses its stored contents when power is switched off (e.g., **RAM**).
- **Non-volatile memory** retains its stored data even without power (e.g., **ROM, SSD, HDD**).

**Q.7 What is microprocessor?**
- A **microprocessor** is a programmable, multipurpose integrated circuit (single IC chip) that integrates the functions of a CPU (ALU, CU, registers) onto silicon.

**Q.8 Define number system.**
- A **number system** is a mathematical notation for representing numbers consistently using a finite set of digits/symbols and a **base (radix)** $r$ (e.g., binary base 2, decimal base 10).

**Q.9 What is primary memory?**
- **Primary memory** (main memory) is the fast internal memory directly accessed by the CPU to hold currently executing programs and data (e.g., **RAM and ROM**).

**Q.10 What is secondary memory?**
- **Secondary memory** (auxiliary storage) is non-volatile external/permanent storage used for long-term archival of OS, software, and user files (e.g., **HDD, SSD, DVD**).

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Explain block diagram of computer and also explain the functioning of all its components.**
- **Components of a Computer Block Diagram:**
  1. **Input Unit:** Reads user data/programs (keyboard, mouse) and encodes them into binary.
  2. **Memory Unit:** Stores instructions, input data, intermediate results, and final outputs (Primary + Secondary memory).
  3. **Central Processing Unit (CPU):**
     - **Control Unit (CU):** Coordinates all units by fetching/decoding instructions and issuing timing/control signals.
     - **Arithmetic Logic Unit (ALU):** Executes all arithmetic calculations and logical comparisons.
     - **Registers:** High-speed temporary storage inside CPU (e.g., PC, IR, Accumulator).
  4. **Output Unit:** Converts binary results into human-readable form (monitor, printer).

**Q.2 Explain the memory architecture of computer in details.**
- Computer memory is organized as a **memory hierarchy** balancing speed, capacity, and cost per bit:
  1. **Registers (CPU internal):** Fastest (sub-nanosecond), smallest capacity (bytes).
  2. **Cache Memory (L1, L2, L3 SRAM):** Very fast buffer between CPU and RAM holding frequently accessed instructions/data.
  3. **Main / Primary Memory (DRAM + ROM):** Moderate speed, holds active OS and running programs.
  4. **Secondary Storage (SSD, HDD):** Non-volatile, large capacity (GBs–TBs), slower than RAM.
  5. **Tertiary / Offline Storage (Magnetic tape, optical disks):** Highest capacity, slowest, used for backups.

**Q.3 Write a program in 'C' language using pointers that receives a floating-point number and sends back the integer and fraction parts.**

```c
#include <stdio.h>

void splitFloat(double num, int *intPart, double *fracPart) {
    *intPart = (int)num;
    *fracPart = num - *intPart;
}

int main() {
    double n, frac;
    int whole;

    printf("Enter a floating-point number: ");
    scanf("%lf", &n);

    splitFloat(n, &whole, &frac);
    printf("Integer part = %d\nFractional part = %lf\n", whole, frac);
    return 0;
}
```

**Q.4 Write r's complements of the following numbers, where r is a radix (base) of these numbers with conversion:**
**(i) $(1056)_{16}$ to $(?)_8$**
- **16's complement of $(1056)_{16}$:**
  $(\text{FFFF})_{16} - (1056)_{16} + 1 = (\text{EFA9})_{16} + 1 = (\text{EFAA})_{16}$
- **Conversion $(1056)_{16} \to (?)_8$:**
  - Hex to Binary (4 bits each): $1056_{16} = 0001\ 0000\ 0101\ 0110_2$
  - Group in 3s from right: $000\ 001\ 000\ 001\ 010\ 110_2 = (10126)_8$
  - *(Note: $( \text{EFAA} )_{16} = (167652)_8$)*

**(ii) $(11672)_8$ to $(?)_{16}$**
- **8's complement of $(11672)_8$:**
  $(77777)_8 - (11672)_8 + 1 = (66105)_8 + 1 = (66106)_8$
- **Conversion $(11672)_8 \to (?)_{16}$:**
  - Octal to Binary (3 bits each): $001\ 001\ 110\ 111\ 010_2$
  - Group in 4s from right: $0\ 0001\ 0011\ 1011\ 1010_2 = (13\text{BA})_{16}$
  - *(Note: $(66106)_8 = (6\text{C}46)_{16}$)*

**(iii) $(2724)_8$ to $(?)_5$**
- **8's complement of $(2724)_8$:**
  $(7777)_8 - (2724)_8 + 1 = (5053)_8 + 1 = (5054)_8$
- **Conversion $(2724)_8 \to (?)_5$:**
  - Octal to Decimal: $2 \times 8^3 + 7 \times 8^2 + 2 \times 8^1 + 4 \times 8^0 = 1024 + 448 + 16 + 4 = (1492)_{10}$
  - Decimal to Base 5:
    $1492 \div 5 = 298\ (2)$
    $298 \div 5 = 59\ (3)$
    $59 \div 5 = 11\ (4)$
    $11 \div 5 = 2\ (1)$
    $2 \div 5 = 0\ (2)$
    $\Rightarrow (2724)_8 = (21432)_5$

**Q.5 Write a program of factorial number in 'C' language. Also write the flow chart and algorithm for this.**
- **Algorithm:**
  1. Start
  2. Read integer `n`
  3. Set `fact = 1`, `i = 1`
  4. While `i <= n`: `fact = fact * i`, `i = i + 1`
  5. Print `fact`
  6. Stop
- **Flowchart Flow:** `[Start]` $\to$ `[Input n]` $\to$ `[fact=1, i=1]` $\to$ `<i <= n?>` $\to$ (Yes: `[fact = fact * i; i = i + 1]` $\to$ loop back) / (No: `[Print fact]` $\to$ `[Stop]`).

```c
#include <stdio.h>

int main() {
    int n, i;
    unsigned long long fact = 1;

    printf("Enter a non-negative integer: ");
    scanf("%d", &n);

    for (i = 1; i <= n; i++) {
        fact *= i;
    }

    printf("Factorial of %d = %llu\n", n, fact);
    return 0;
}
```

**Q.6 Explain the concept of file handling. Also write a 'C' language program to copy the data from source file to destination file.**
- **File handling** allows C programs to store data permanently on secondary storage using a `FILE *` pointer and standard library functions (`fopen`, `fgetc`, `fputc`, `fprintf`, `fscanf`, `fclose`).

```c
#include <stdio.h>

int main() {
    FILE *src = fopen("source.txt", "r");
    FILE *dst = fopen("dest.txt", "w");
    int ch;

    if (!src || !dst) {
        printf("Cannot open file.\n");
        return 1;
    }

    while ((ch = fgetc(src)) != EOF) {
        fputc(ch, dst);
    }

    fclose(src);
    fclose(dst);
    printf("File copied successfully.\n");
    return 0;
}
```

**Q.7 Explain the operator precedence in expression evaluation of 'C' language with suitable example.**
- **Operator precedence** determines the order in which operators of different priority are evaluated in an expression. **Associativity** resolves ties among operators of equal precedence.
- Common order (highest to lowest): `()` / `[]` $\to$ unary (`++`, `--`, `!`, `*`, `&`) $\to$ multiplicative (`*`, `/`, `%`) $\to$ additive (`+`, `-`) $\to$ relational (`<`, `<=`, `>`, `>=`) $\to$ equality (`==`, `!=`) $\to$ logical (`&&`, `||`) $\to$ assignment (`=`).
- **Example:** `int res = 10 + 20 * 3 - 8 / 2;`
  - `*` and `/` have higher precedence than `+` and `-` (left-to-right):
  - `20 * 3 = 60`, `8 / 2 = 4`
  - `10 + 60 - 4 = 66`.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Write a program in 'C' language that takes a binary file of long integers and appends a new long integer at the end that is the sum of all integers in the original file.**

```c
#include <stdio.h>

int main() {
    FILE *fp = fopen("numbers.bin", "rb+");
    long num, sum = 0;

    if (!fp) {
        printf("Unable to open binary file.\n");
        return 1;
    }

    while (fread(&num, sizeof(long), 1, fp) == 1) {
        sum += num;
    }

    fseek(fp, 0, SEEK_END);
    fwrite(&sum, sizeof(long), 1, fp);

    fclose(fp);
    printf("Appended sum = %ld\n", sum);
    return 0;
}
```

**Q.2 Explain the storage classes in 'C' language in detail.**
1. **`auto`:** Default for local variables. Stored in stack, initialized to garbage, scope is the enclosing block, lifetime ends on block exit.
2. **`register`:** Suggests storing the local variable in a CPU register for fast access (e.g., loop counters). Cannot take its address using `&`.
3. **`static`:**
   - *Local `static`:* Retains its value across multiple function calls; initialized once to `0` by default.
   - *Global `static`:* Restricts visibility of a global variable/function to the current source file (internal linkage).
4. **`extern`:** Declares a global variable defined in another file (or later in the same file) without allocating new storage, enabling multi-file sharing.

**Q.3 Explain the scope and lifetime of variables in 'C' functions. Explain them with suitable examples.**
- **Scope** is the region of code where a variable name is visible/accessible (block/local scope vs file/global scope).
- **Lifetime** is the duration during program execution for which memory remains allocated to that variable (automatic vs static lifetime).

```c
#include <stdio.h>

int g = 100; // Global scope, program-long lifetime

void demo() {
    int a = 1;        // Local scope, automatic lifetime (reset each call)
    static int b = 1; // Local scope, static lifetime (persists across calls)
    a++;
    b++;
    printf("a = %d, b = %d, g = %d\n", a, b, g);
}

int main() {
    demo(); // a = 2, b = 2, g = 100
    demo(); // a = 2, b = 3, g = 100
    return 0;
}
```

**Q.4 Write a C program to print the following pattern:**
```text
A
B B
C C C
D D D D
E E E E E
```
**Also write the flow chart for this.**

- **Flowchart Flow:** `[Start]` $\to$ `[i = 0]` $\to$ `<i < 5?>` $\to$ (Yes: `[j = 0]` $\to$ `<j <= i?>` $\to$ (Yes: `[Print 'A' + i]` $\to$ `[j++]` $\to$ loop `j`) / (No: `[Print newline]` $\to$ `[i++]` $\to$ loop `i`)) / (No: `[Stop]`).

```c
#include <stdio.h>

int main() {
    int i, j;
    for (i = 0; i < 5; i++) {
        for (j = 0; j <= i; j++) {
            printf("%c ", 'A' + i);
        }
        printf("\n");
    }
    return 0;
}
```

**Q.5 Considering two arrays, A and B, each containing 10 integers. Write a 'C' program that checks if every element of array A is equal to its corresponding element in array B. The program must accept only two pointer values and return a Boolean "true" for equal and "false" for unequal.**

```c
#include <stdio.h>
#include <stdbool.h>

bool areEqual(const int *pA, const int *pB) {
    for (int i = 0; i < 10; i++) {
        if (*(pA + i) != *(pB + i)) {
            return false;
        }
    }
    return true;
}

int main() {
    int A[10] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
    int B[10] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};

    if (areEqual(A, B))
        printf("true\n");
    else
        printf("false\n");

    return 0;
}
```

---

## 2024 — II Sem (Main / Back) (`2E3207`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 What is the stored-program concept and why is it important?**
- Both instructions and data reside together in primary memory. It is important because computers can be reprogrammed simply by loading new instructions into memory without rewiring hardware.

**Q.2 What are Input devices? Give four examples.**
- Input devices are hardware peripherals that accept data/commands from users and convert them into binary signals. Examples: **Keyboard, Mouse, Scanner, Microphone**.

**Q.3 Differentiate between assembly and low level languages.**
- **Low-level (machine) language** uses raw binary (`0`/`1`) directly executed by the CPU.
- **Assembly language** uses human-readable mnemonics (`ADD`, `MOV`) and requires an **assembler** to translate into machine code.

**Q.4 How do digital computers store numbers, letters and other characters?**
- Digital computers encode all data in binary: numbers as **binary / 2's complement / IEEE 754** and characters using standard numeric mappings such as **ASCII** or **Unicode**.

**Q.5 Convert the $(11001)_2$ binary number into equivalent decimal number.**
- $(11001)_2 = 1 \times 2^4 + 1 \times 2^3 + 0 \times 2^2 + 0 \times 2^1 + 1 \times 2^0 = 16 + 8 + 0 + 0 + 1 = (25)_{10}$.

**Q.6 Convert the hexadecimal number $(2\text{C}4)_{16}$ to the decimal number system.**
- $(2\text{C}4)_{16} = 2 \times 16^2 + 12 \times 16^1 + 4 \times 16^0 = 512 + 192 + 4 = (708)_{10}$.

**Q.7 Differentiate between the `=` symbol and `==` symbol.**
- `=` is the **assignment operator** (stores right-hand value into left-hand variable, e.g., `x = 5;`).
- `==` is the **equality relational operator** (compares two values and evaluates to `1` if equal or `0` otherwise).

**Q.8 What are pre-processor directives?**
- Lines starting with `#` (e.g., `#include`, `#define`, `#ifdef`) processed by the C preprocessor **before** actual compilation begins.

**Q.9 Differentiate between functions `getch()` and `getche()`.**
- Both read a single character immediately without pressing Enter (from `<conio.h>`):
  - `getch()` does **not** echo (display) the typed character on screen.
  - `getche()` **echoes** the typed character on screen.

**Q.10 What would be the output of the following program?**
```c
main()
{
    char c[2] = "A";
    printf("\n%c", c[0]);
    printf("\n%s", c);
}
```
- **Output:**
```text

A
A
```
- `c` stores `'A'` and `'\0'`. Each `printf` starts with `\n`, printing `A` as a character and then `A` as a string.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Differentiate among Random, Direct and Sequential access methods to access storage.**

| Feature | Sequential Access | Direct Access | Random Access |
| :--- | :--- | :--- | :--- |
| **Access Order** | Must traverse preceding records linearly | Jumps near target block, then scans briefly | Directly accesses any address in constant time |
| **Access Time** | $O(n)$ (slowest) | Faster, varies slightly by position | $O(1)$ (fastest, uniform) |
| **Example** | Magnetic tape | Hard disk drive (HDD) | RAM, ROM |

**Q.2 Make the flowchart for the problem of printing odd numbers less than a given number. It should also calculate their sum and count.**
- **Logic & Flowchart Steps:**
  1. `[Start]`
  2. `[Input N]`
  3. `[Initialize i = 1, sum = 0, count = 0]`
  4. `<Is i < N?>`
     - **Yes:** `[Print i]` $\to$ `[sum = sum + i]` $\to$ `[count = count + 1]` $\to$ `[i = i + 2]` $\to$ loop back to `<Is i < N?>`
     - **No:** `[Print sum, count]` $\to$ `[Stop]`

**Q.3 What is the value of a radix-$r$ number? Assume a radix-32 arbitrary number system with `0-9` and `A-V` as its basic digits. Express the mixed binary number $(110101.001)_2$ in this arbitrary number system.**
- For a radix-$r$ number $(d_{n-1}\dots d_1 d_0 . d_{-1}\dots d_{-m})_r$, its decimal value is:
  $$V = \sum_{i=-m}^{n-1} d_i \cdot r^i$$
- Since $32 = 2^5$, group binary bits in **5-bit groups** outward from the binary point (pad zeros as needed):
  - Integer part: `110101` $\to$ `00001` `10101` = $1$, $21$. Using `A=10, B=11, ..., L=21`: **`1L`**.
  - Fractional part: `.001` $\to$ `.00100` = **`4`**.
- **Result:** $(1\text{L}.4)_{32}$.

**Q.4 Perform the following operations using 2's complement method:**
**(i) Subtract $(0111\ 0101)_2$ from $(0111\ 1100)_2$**
- $A = 0111\ 1100_2\ (+124)$, $B = 0111\ 0101_2\ (+117)$.
- 2's complement of $B$: $1000\ 1010 + 1 = 1000\ 1011_2$.
- Add: $0111\ 1100 + 1000\ 1011 = 1\ 0000\ 0111_2$.
- Discard carry $\Rightarrow (0000\ 0111)_2 = (+7)_{10}$.

**(ii) Add $(1100\ 0001)_2 + (0110\ 1110)_2$**
- In 8-bit 2's complement arithmetic:
  - $1100\ 0001_2 = -63_{10}$, $0110\ 1110_2 = +110_{10}$.
  - Sum: $1100\ 0001 + 0110\ 1110 = 1\ 0010\ 1111_2$.
  - Discard carry $\Rightarrow (0010\ 1111)_2 = (+47)_{10}$.

**Q.5 Write a C program to obtain the sum of the first and last digit of a four-digit number.**

```c
#include <stdio.h>

int main() {
    int num, first, last, sum;

    printf("Enter a four-digit number: ");
    scanf("%d", &num);

    last = num % 10;
    first = num / 1000;
    sum = first + last;

    printf("Sum of first and last digit = %d\n", sum);
    return 0;
}
```

**Q.6 Write the output from the following program:**
- The nested loop compares `a[i] > a[j]` for `j < i` and swaps them without a temporary variable, sorting the array in **descending order**: `{66, 43, 36, 35, 28, 22, 19, 17, 15, 12}`. Since `printf("%d", a[i])` has no spaces:
- **Output:**
```text
66433635282219171512
```

**Q.7 Explain the following in the context of file handling:**
- (i) **`fprintf()`**: Writes formatted output (text, integers, floats) to a file stream (`fprintf(fp, "%d", x);`).
- (ii) **`fscanf()`**: Reads formatted input from a file stream (`fscanf(fp, "%s %d", name, &age);`).
- (iii) **`fread()`**: Reads raw blocks of binary data from a file into memory (`fread(ptr, size, count, fp);`).
- (iv) **`fwrite()`**: Writes raw blocks of binary data from memory to a file (`fwrite(ptr, size, count, fp);`).
- (v) **`sprintf()`**: Writes formatted output into a **character string buffer** in memory rather than to stdout or a file (`sprintf(buf, "ID=%d", id);`).

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Define the term RAM and ROM with their merits, demerits and area of applications.**
- **RAM (Random Access Memory):** Read/write volatile primary memory.
  - *Merits:* Very fast read/write, directly CPU-addressable.
  - *Demerits:* Volatile (loses data on power-off), costlier per GB than secondary storage.
  - *Applications:* Running OS, active applications, buffers, cache (SRAM/DRAM).
- **ROM (Read-Only Memory):** Non-volatile memory storing permanent firmware.
  - *Merits:* Retains data without power, secure against accidental overwrite.
  - *Demerits:* Slow or impossible to modify during normal operation, limited capacity.
  - *Applications:* BIOS/UEFI firmware, embedded controllers, bootloaders.

**Q.2 What are the ASCII codes? Write binary coding for the word `BOY` in ASCII-7. How many bytes are required for this representation?**
- **ASCII** (American Standard Code for Information Interchange) is a 7-bit character encoding standard assigning numbers `0-127` to English letters, digits, punctuation, and control characters.
- **ASCII-7 Binary for `BOY`:**
  - `'B'` = $66_{10} = \mathbf{1000010}_2$
  - `'O'` = $79_{10} = \mathbf{1001111}_2$
  - `'Y'` = $89_{10} = \mathbf{1011001}_2$
- **Bytes required:** **3 bytes** (in standard byte-addressable memory, each 7-bit character occupies 1 byte = 8 bits; 21 bits total if bit-packed).

**Q.3 What is bound checking of array in C programming? Explain with the example.**
- **Array bound checking** verifies that an array index lies within valid range (`0` to `size - 1`).
- **In C, there is NO automatic bound checking** for performance reasons. Accessing out-of-bounds indices (e.g., `arr[5]` in `int arr[5]`) causes **undefined behavior** (corrupting adjacent memory or crashing with segmentation fault).
- *Safe practice:* Manually validate indices:
```c
int arr[5] = {10, 20, 30, 40, 50}, idx = 6;
if (idx >= 0 && idx < 5) {
    printf("%d\n", arr[idx]);
} else {
    printf("Index out of bounds!\n");
}
```

**Q.4 Differentiate the following with the help of examples:**
**(a) `break` and `continue` statement**
- **`break`**: Terminates the enclosing loop (or `switch`) immediately and transfers control outside it.
- **`continue`**: Skips the remaining statements in the current iteration and jumps to the next iteration.
```c
for (int i = 1; i <= 5; i++) {
    if (i == 3) continue; // skips printing 3
    if (i == 5) break;    // exits loop at 5
    printf("%d ", i);     // prints: 1 2 4
}
```

**(b) `while` and `do-while` loop**
- **`while`** is an **entry-controlled** loop: condition is checked first; body may execute **0 or more** times.
- **`do-while`** is an **exit-controlled** loop: body executes first, condition is checked after; body executes **at least 1** time.
```c
int x = 10;
while (x < 5) { printf("while"); }        // prints nothing
do { printf("do-while"); } while (x < 5); // prints "do-while" once
```

**Q.5 An automobile company has serial number for engine parts starting `AA0` to `FF9`. The other characteristics of parts to be specified in a structure are: Year of manufacture, material and quantity manufactured.**
**(a) Specify a structure to store information corresponding to a part.**
**(b) Write a program to retrieve information on parts with serial numbers between `BB1` and `CC6`.**

```c
#include <stdio.h>
#include <string.h>

struct EnginePart {
    char serial[4];
    int year;
    char material[30];
    int quantity;
};

int main() {
    struct EnginePart parts[5] = {
        {"AA5", 2022, "Steel", 120},
        {"BB1", 2023, "Aluminum", 85},
        {"BC4", 2024, "Cast Iron", 60},
        {"CC6", 2024, "Titanium", 40},
        {"DD2", 2025, "Alloy", 95}
    };

    printf("Parts between BB1 and CC6:\n");
    for (int i = 0; i < 5; i++) {
        if (strcmp(parts[i].serial, "BB1") >= 0 &&
            strcmp(parts[i].serial, "CC6") <= 0) {
            printf("Serial: %s | Year: %d | Material: %s | Qty: %d\n",
                   parts[i].serial, parts[i].year,
                   parts[i].material, parts[i].quantity);
        }
    }
    return 0;
}
```

---

## 2023 — I Sem (Main / Back) (`1E3106`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Explain single and multiline comments in C.**
- **Single-line comment:** Starts with `//` and comments out text until the end of that line.
- **Multiline comment:** Enclosed between `/*` and `*/` and can span multiple lines.

**Q.2 Describe any four preprocessor directives in C.**
1. `#include` — includes header files.
2. `#define` — defines symbolic constants or macros.
3. `#ifdef` / `#endif` — conditional compilation.
4. `#undef` — undefines a previously defined macro.

**Q.3 Describe various symbols used in flow chart.**
- **Oval:** Start/End; **Parallelogram:** Input/Output; **Rectangle:** Process/Calculation; **Diamond:** Decision/Branching; **Arrows:** Flow direction.

**Q.4 Why keywords cannot be used as identifiers in C?**
- Keywords (such as `int`, `return`, `while`) are **reserved words** with predefined syntactic meanings in the C compiler; using them as variable/function names causes syntax ambiguity.

**Q.5 Write the importance of using functions in C.**
- Functions promote **modularity**, **code reusability**, easier **testing/debugging**, and reduced program complexity by dividing large problems into smaller tasks.

**Q.6 Write pseudo code for checking whether the entered number is even or odd.**
```text
START
  INPUT n
  IF n MOD 2 == 0 THEN
    PRINT "Even"
  ELSE
    PRINT "Odd"
  ENDIF
STOP
```

**Q.7 Differentiate `break` and `continue` statements with example.**
- `break` exits the entire loop immediately (`for(i=1;i<=5;i++){ if(i==3) break; }` stops at 3).
- `continue` skips only the current iteration and moves to the next (`if(i==3) continue;` skips 3 and prints 4, 5).

**Q.8 Describe various modes of opening a file in C.**
- `"r"` (read existing), `"w"` (write/overwrite or create), `"a"` (append to end), `"r+"` (read/write existing), `"w+"` (read/write truncate/create), `"a+"` (read/append). Add `b` (e.g., `"rb"`) for binary mode.

**Q.9 How does `do-while` statement differ from `while` statement?**
- `while` checks the condition **before** entering the loop (0 or more iterations). `do-while` checks the condition **after** executing the body (at least 1 iteration).

**Q.10 Explain relational operators with example.**
- Relational operators (`<`, `<=`, `>`, `>=`, `==`, `!=`) compare two operands and return `1` (true) or `0` (false). Example: `(10 > 5)` evaluates to `1`.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Find $r$'s complement of following numbers where $r$ is radix (base) of these numbers:**
- **(i) $(\text{CAFE}27)_{16}$:**
  $(\text{FFFFFF})_{16} - (\text{CAFE}27)_{16} + 1 = (3501\text{D}8)_{16} + 1 = (\mathbf{3501D9})_{16}$
- **(ii) $(246700)_{10}$:**
  $999999 - 246700 + 1 = 753299 + 1 = (\mathbf{753300})_{10}$
- **(iii) $(1101100)_2$:**
  1's complement $= 0010011_2$; add $1 \Rightarrow (\mathbf{0010100})_2$
- **(iv) $(320)_8$:**
  $(777)_8 - (320)_8 + 1 = (457)_8 + 1 = (\mathbf{460})_8$

**Q.2 Write a C program to swap two numbers without using third variable.**

```c
#include <stdio.h>

int main() {
    int a, b;
    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    a = a + b;
    b = a - b;
    a = a - b;

    printf("After swap: a = %d, b = %d\n", a, b);
    return 0;
}
```

**Q.3 Give differences between primary and secondary memory in tabular form.**

| Basis | Primary Memory | Secondary Memory |
| :--- | :--- | :--- |
| **Volatility** | Mostly volatile (RAM) | Non-volatile |
| **Speed** | Very fast (ns) | Slower (ms / $\mu$s) |
| **CPU Access** | Directly accessed by CPU | Accessed via I/O controllers |
| **Capacity & Cost** | Smaller capacity, higher cost/GB | Large capacity, lower cost/GB |
| **Examples** | RAM, ROM | HDD, SSD, USB Drive |

**Q.4 Convert the following:**
- **(i) $(1998)_{10} = (?)_2$:**
  $1998 = 1024 + 512 + 256 + 128 + 64 + 8 + 4 + 2 = (\mathbf{11111001110})_2$
- **(ii) $(11011)_2 = (?)_{10}$:**
  $1\times 16 + 1\times 8 + 0\times 4 + 1\times 2 + 1\times 1 = (\mathbf{27})_{10}$
- **(iii) $(921)_{10} = (?)_8$:**
  $921 \div 8 = 115\ (1),\ 115 \div 8 = 14\ (3),\ 14 \div 8 = 1\ (6),\ 1 \div 8 = 0\ (1) \Rightarrow (\mathbf{1631})_8$
- **(iv) $(654)_8 = (?)_{10}$:**
  $6\times 8^2 + 5\times 8^1 + 4\times 8^0 = 384 + 40 + 4 = (\mathbf{428})_{10}$

**Q.5 Explain Von Neumann architecture in detail.**
- Proposed by **John von Neumann (1945)**, it defines the stored-program digital computer with:
  1. **Single Shared Memory:** Holds both instructions and data in the same read/write address space.
  2. **Control Unit (CU):** Executes the fetch–decode–execute cycle using Program Counter (PC) and Instruction Register (IR).
  3. **Arithmetic Logic Unit (ALU):** Performs mathematical and logical operations.
  4. **Input & Output Units:** Interface with external devices.
  5. **System Bus:** Transfers addresses, data, and control signals (creating the classic *Von Neumann bottleneck* when instruction fetch and data access contend for the same bus).

**Q.6 Write a C program to find smallest element in an array.**

```c
#include <stdio.h>

int main() {
    int n, i, min, arr[100];
    printf("Enter number of elements: ");
    scanf("%d", &n);

    for (i = 0; i < n; i++) {
        scanf("%d", &arr[i]);
    }

    min = arr[0];
    for (i = 1; i < n; i++) {
        if (arr[i] < min) min = arr[i];
    }

    printf("Smallest element = %d\n", min);
    return 0;
}
```

**Q.7 Explain the importance of pointers with respect to dynamic memory allocation.**
- Dynamic memory allocation (`malloc`, `calloc`, `realloc`, `free` in `<stdlib.h>`) allocates memory on the **heap at runtime** when data size is unknown at compile time.
- Because heap blocks have no variable names, **pointers are essential** to:
  1. Receive and store the starting address returned by `malloc`/`calloc`.
  2. Access and manipulate dynamically allocated arrays, strings, and linked structures.
  3. Resize memory with `realloc` and release it with `free` to prevent memory leaks.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Write a C program to count number of characters in a text file using file handling.**

```c
#include <stdio.h>

int main() {
    FILE *fp = fopen("input.txt", "r");
    int ch, count = 0;

    if (!fp) {
        printf("Cannot open file.\n");
        return 1;
    }

    while ((ch = fgetc(fp)) != EOF) {
        count++;
    }

    fclose(fp);
    printf("Total characters = %d\n", count);
    return 0;
}
```

**Q.2 Write a C program to print patterns:**
```text
1  2  3  4  5
6  7  8  9
10 11 12
13 14
15
```

```c
#include <stdio.h>

int main() {
    int i, j, num = 1;
    for (i = 5; i >= 1; i--) {
        for (j = 1; j <= i; j++) {
            printf("%-4d", num++);
        }
        printf("\n");
    }
    return 0;
}
```

**Q.3 How does recursion work? Explain with the help of example. Write advantages and disadvantages of using recursion.**
- **Recursion** is a technique where a function calls itself directly or indirectly until a **base condition** stops the calls. Each call pushes a new stack frame; once the base case returns, frames unwind.
- **Example (Factorial):**
```c
int fact(int n) {
    if (n <= 1) return 1;        // base case
    return n * fact(n - 1);      // recursive step
}
```
- **Advantages:** Clean, concise code for naturally recursive problems (trees, Tower of Hanoi, divide-and-conquer).
- **Disadvantages:** Higher memory overhead (call stack frames), slower than iteration due to function-call overhead, risk of **stack overflow** if base case is missing/deep.

**Q.4 Explain call by value and call by reference with help of example of each.**
- **Call by Value:** Passes a copy of the argument's value; modifications inside the function do not alter the caller's variable.
- **Call by Reference:** Passes the variable's address (`&x`) to a pointer parameter (`*p`); modifications via `*p` update the original variable.
- **Example:**
```c
#include <stdio.h>

void addTenVal(int x) { x += 10; }
void addTenRef(int *x) { *x += 10; }

int main() {
    int a = 5;
    addTenVal(a);
    printf("After call by value: %d\n", a); // 5
    addTenRef(&a);
    printf("After call by reference: %d\n", a); // 15
    return 0;
}
```

**Q.5 Write a C program which store information of 10 students in a structure using loop. For each student, structure maintain roll no., name of student, admission year, category. After storing the information, also display the information for all students.**

```c
#include <stdio.h>

struct Student {
    int roll_no;
    char name[50];
    int admission_year;
    char category[20];
};

int main() {
    struct Student s[10];
    int i;

    for (i = 0; i < 10; i++) {
        printf("\nEnter details of Student %d:\n", i + 1);
        printf("Roll No: ");
        scanf("%d", &s[i].roll_no);
        printf("Name: ");
        scanf(" %[^\n]", s[i].name);
        printf("Admission Year: ");
        scanf("%d", &s[i].admission_year);
        printf("Category: ");
        scanf(" %[^\n]", s[i].category);
    }

    printf("\n--- All Student Records ---\n");
    for (i = 0; i < 10; i++) {
        printf("%d. Roll: %d | Name: %s | Year: %d | Category: %s\n",
               i + 1, s[i].roll_no, s[i].name,
               s[i].admission_year, s[i].category);
    }
    return 0;
}
```
