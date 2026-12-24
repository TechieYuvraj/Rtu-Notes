---
title: "Unit 3: Assembly Language Programming"
subject: "MPI_IT"
semester: 5
year: 3
unitNumber: 3
description: "8085 assembly language programming with decision making and looping using data transfer, arithmetic, logical, and branch instructions, with complete solved RTU programs."
topics:
  - "Data Transfer, Arithmetic, Logical & Branch Instructions"
  - "Decision Making with CMP, CPI & Conditional Jumps"
  - "Looping Techniques (8-Bit & 16-Bit Counters)"
  - "8-Bit & 16-Bit Addition / Multiplication Programs"
  - "Block Transfer, Largest Element & Linear Search"
  - "Sorting (Bubble Sort) & Bit/Parity Checking Programs"
status: "published"
updatedAt: "2026-12-24"
---

# Unit 3: Assembly Language Programming

> **RTU Syllabus (`5IT3-01: Microprocessor And Interfaces` — SN 4, 05 Hours):**  
> *Assembly language: Writing 8085 assembly language programs with decision, making and looping using data transfer, arithmetic, logical and branch instructions.*

---

## 1. Core Instruction Groups for 8085 Programming

### 1.1 Data Transfer Instructions (No Flags Affected)
- `MOV Rd, Rs` / `MOV M, Rs` / `MOV Rd, M`: Copy 8-bit data between registers or memory (`M` = `(HL)`).
- `MVI R, data8` / `MVI M, data8`: Load 8-bit immediate data.
- `LXI Rp, data16`: Load 16-bit immediate address/data into register pair `BC`, `DE`, `HL`, or `SP`.
- `LDA addr16` / `STA addr16`: Load/Store Accumulator directly from/to 16-bit memory address.
- `LDAX Rp` / `STAX Rp`: Load/Store Accumulator indirectly via `BC` or `DE`.
- `LHLD addr16` / `SHLD addr16`: Load/Store `H` and `L` registers directly.
- `XCHG`: Exchange `HL` with `DE`.

### 1.2 Arithmetic Instructions
- `ADD R/M`, `ADI data8`, `ADC R/M`, `ACI data8`: Add to `A` (with or without Carry).
- `SUB R/M`, `SUI data8`, `SBB R/M`, `SBI data8`: Subtract from `A` (with or without Borrow).
- `INR R/M`, `DCR R/M`: Increment/Decrement 8-bit register or memory (**all flags except `CY` affected**).
- `INX Rp`, `DCX Rp`: Increment/Decrement 16-bit register pair (**no flags affected!**).
- `DAD Rp`: Add 16-bit pair `Rp` to `HL` (`HL <- HL + Rp`; only `CY` affected).
- `DAA`: Decimal Adjust Accumulator (converts binary sum in `A` to valid packed BCD using `AC` and `CY`).

### 1.3 Logical & Compare Instructions
- `ANA R/M`, `ANI data8`: Bitwise AND with `A` (`CY = 0, AC = 1`).
- `ORA R/M`, `ORI data8`: Bitwise OR with `A` (`CY = 0, AC = 0`). Useful as `ORA A` to test if `A == 0` or negative without changing `A`!
- `XRA R/M`, `XRI data8`: Bitwise XOR with `A` (`XRA A` clears `A = 00H` and `CY = 0` in 1 byte).
- `CMP R/M`, `CPI data8`: Compares `A` with operand by computing `A - operand` **without modifying `A`**, updating flags:

| Condition | `CY` Flag | `Z` Flag | Conditional Jump |
| :--- | :---: | :---: | :--- |
| `A < Operand` | `1` | `0` | `JC` (Jump if Less) |
| `A == Operand` | `0` | `1` | `JZ` (Jump if Equal) |
| `A > Operand` | `0` | `0` | `JNC` (and not `JZ`) |

- **Rotate Instructions:** `RLC` (left without carry), `RRC` (right without carry), `RAL` (left through carry), `RAR` (right through carry).

### 1.4 Branch Instructions
- **Unconditional Jump:** `JMP addr16`, `PCHL` (jump to address in `HL`).
- **Conditional Jumps:** `JZ/JNZ` (Zero), `JC/JNC` (Carry), `JP/JM` (Plus/Minus using `S` flag), `JPE/JPO` (Parity Even/Odd).

---

## 2. Decision Making & Looping Patterns

### 2.1 Decision Making (`if–else`)
Example: Check if byte in `A` is **even or odd**:
```asm
ANI 01H         ; Mask all bits except LSB (D0)
JZ EVEN_LABEL   ; If D0 == 0, number is even
; ... odd handling ...
```
Or check if `A` is **negative** (MSB $D_7 = 1$):
```asm
ORA A           ; Updates S and Z flags without changing A
JM NEG_LABEL    ; Jump if Sign flag S == 1
```

### 2.2 Looping (`for` / `while`)
1. **8-bit Counter Loop:**
   ```asm
        MVI C, 0AH   ; Counter = 10
   LOOP: ; ... loop body ...
        INX H        ; Advance memory pointer
        DCR C        ; Decrement counter (updates Z flag)
        JNZ LOOP     ; Repeat until C == 0
   ```
2. **16-bit Counter Loop** (since `DCX` does **not** set the Zero flag!):
   ```asm
        LXI B, 0200H ; 16-bit counter = 512
   LOOP: ; ... loop body ...
        DCX B        ; Decrement BC (no flags changed!)
        MOV A, B     ; Check if B == 0 AND C == 0
        ORA C
        JNZ LOOP     ; Repeat if BC != 0
   ```

---

## 3. Solved 8085 Assembly Language Programs

### Program 1: Add Two 8-Bit Numbers (with Carry)
*Data at `2050H` and `2051H`; store 8-bit sum at `2052H` and carry (`00H`/`01H`) at `2053H`.*
```asm
        LXI H, 2050H   ; Point HL to first number
        MVI C, 00H     ; Clear C to store carry
        MOV A, M       ; A <- (2050H)
        INX H          ; Point HL to 2051H
        ADD M          ; A <- A + (2051H)
        JNC AHEAD      ; If no carry, skip increment
        INR C          ; Carry = 1
AHEAD:  INX H          ; Point HL to 2052H
        MOV M, A       ; Store sum at 2052H
        INX H          ; Point HL to 2053H
        MOV M, C       ; Store carry at 2053H
        HLT            ; Stop execution
```

---

### Program 2: Block Data Transfer
*Transfer `10` bytes from source block `2100H–2109H` to destination `2200H–2209H`.*
```asm
        LXI H, 2100H   ; HL = source pointer
        LXI D, 2200H   ; DE = destination pointer
        MVI C, 0AH     ; Counter = 10
NEXT:   MOV A, M       ; Read byte from source
        STAX D         ; Store byte at destination (DE)
        INX H          ; Increment source pointer
        INX D          ; Increment destination pointer
        DCR C          ; Decrement counter
        JNZ NEXT       ; Repeat until C == 0
        HLT
```

---

### Program 3: Sum of an Array of $N$ 8-Bit Numbers (16-Bit Result)
*Count $N$ at `2050H`, elements from `2051H` onward; store 16-bit sum (LSB at `2100H`, MSB at `2101H`).*
```asm
        LXI H, 2050H   ; HL points to count N
        MOV C, M       ; C = count
        XRA A          ; A = 00H (LSB of sum)
        MOV B, A       ; B = 00H (MSB / carry accumulator)
LOOP:   INX H          ; Point to next array element
        ADD M          ; A <- A + M
        JNC SKIP       ; If no carry, skip
        INR B          ; Increment MSB on carry
SKIP:   DCR C          ; Decrement count
        JNZ LOOP       ; Repeat for all elements
        STA 2100H      ; Store LSB of sum
        MOV A, B
        STA 2101H      ; Store MSB of sum
        HLT
```

---

### Program 4: Find the Largest Number in an Array
*Count $N$ at `2050H`, elements from `2051H`; store largest number at `2100H`.*
```asm
        LXI H, 2050H   ; Point to count
        MOV C, M       ; C = N
        INX H          ; Point to first element
        MOV A, M       ; Assume first element is max (A = max)
        DCR C          ; Remaining comparisons = N - 1
        JZ DONE        ; If N == 1, already done
LOOP:   INX H          ; Point to next element
        CMP M          ; Compare A (max) with M
        JNC NEXT       ; If A >= M (no borrow), keep A
        MOV A, M       ; Else A <- M (new max)
NEXT:   DCR C
        JNZ LOOP
DONE:   STA 2100H      ; Store largest number
        HLT
```
*(To find the **smallest** number, simply change `JNC NEXT` to `JC NEXT`!)*

---

### Program 5: Count Even and Odd Numbers in an Array
*Count $N$ at `2050H`, elements from `2051H`; store even count at `2100H` and odd count at `2101H`.*
```asm
        LXI H, 2050H
        MOV C, M       ; C = total elements
        MVI D, 00H     ; D = even counter
        MVI E, 00H     ; E = odd counter
LOOP:   INX H
        MOV A, M
        RAR            ; Rotate LSB (D0) into Carry flag
        JC ODD         ; If CY == 1, number is odd
        INR D          ; Else increment even counter
        JMP NEXT
ODD:    INR E          ; Increment odd counter
NEXT:   DCR C
        JNZ LOOP
        MOV A, D
        STA 2100H      ; Store even count
        MOV A, E
        STA 2101H      ; Store odd count
        HLT
```

---

### Program 6: Sort an Array in Ascending Order (Bubble Sort)
*Count $N$ at `2050H`, elements from `2051H` onward.*
```asm
OUTER:  LXI H, 2050H   ; Point to count N
        MOV C, M       ; C = pass counter
        DCR C          ; N - 1 comparisons per pass
        MVI D, 00H     ; D = swap flag (0 = no swap)
        INX H          ; Point to first element
INNER:  MOV A, M       ; A = current element
        INX H          ; Point to next element
        CMP M          ; Compare A with next element (M)
        JC NOSWAP      ; If A < M, already in order
        JZ NOSWAP      ; If A == M, no swap needed
        MOV B, M       ; Swap M and previous element
        MOV M, A
        DCX H
        MOV M, B
        INX H
        MVI D, 01H     ; Set swap flag = 1
NOSWAP: DCR C
        JNZ INNER
        MOV A, D
        CPI 01H        ; Were any swaps made in this pass?
        JZ OUTER       ; If yes, run another pass
        HLT
```

---

### Program 7: 8-Bit Multiplication (Repeated Addition)
*Multiply `(2050H)` by `(2051H)`; store 16-bit product at `2052H` (LSB) and `2053H` (MSB).*
```asm
        LDA 2050H      ; A = multiplicand
        MOV E, A
        MVI D, 00H     ; DE = 16-bit multiplicand
        LDA 2051H      ; A = multiplier
        MOV C, A       ; C = loop counter
        LXI H, 0000H   ; HL = 16-bit product = 0
        ORA A          ; Check if multiplier == 0
        JZ DONE
MULT:   DAD D          ; HL <- HL + DE
        DCR C
        JNZ MULT
DONE:   SHLD 2052H     ; Store product at 2052H (L) and 2053H (H)
        HLT
```

---

### Program 8: Linear Search in an Array
*Key in `B`, count $N$ at `2050H`, elements from `2051H`; if found, store `01H` at `2100H`, else `00H`.*
```asm
        LXI H, 2050H
        MOV C, M       ; C = array length
        MVI D, 00H     ; Default status = not found
LOOP:   INX H
        MOV A, M
        CMP B          ; Compare element with key in B
        JZ FOUND       ; Jump if match
        DCR C
        JNZ LOOP
        JMP STORE
FOUND:  MVI D, 01H     ; Status = found
STORE:  MOV A, D
        STA 2100H
        HLT
```

---

## 4. Important RTU Exam Questions (Unit 3)

1. **Write an 8085 assembly language program to find the largest and smallest number in an array of $N$ bytes.**
2. **Write an 8085 assembly program to sort an array of $N$ 8-bit numbers in ascending / descending order.**
3. **Write an 8085 program to multiply two 8-bit numbers using repeated addition (or shift-and-add).**
4. **Explain how `CMP` and `CPI` affect the Carry and Zero flags, and how they are used for decision making.**
5. **Why does a 16-bit counter loop require `MOV A, B` and `ORA C` after `DCX B`?**
