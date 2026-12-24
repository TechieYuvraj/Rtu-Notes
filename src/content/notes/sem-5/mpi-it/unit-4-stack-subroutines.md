---
title: "Unit 4: Stack & Subroutines"
subject: "MPI_IT"
semester: 5
year: 3
unitNumber: 4
description: "8085 Stack (PUSH/POP), Subroutines (CALL/RET), Counters and Time Delay Routines with T-state calculations, Code Conversion (BCD, Binary, ASCII), BCD Arithmetic (DAA), and 16-Bit Data Operations."
topics:
  - "Stack Organization (SP, PUSH, POP, PSW)"
  - "Subroutines (CALL, RET & Nested Subroutines)"
  - "Counters & Time Delay Routines (T-State Calculations)"
  - "Code Conversion (BCD-to-Binary, Binary-to-BCD, Hex-to-ASCII)"
  - "BCD Arithmetic (DAA & 10's Complement Subtraction)"
  - "16-Bit Data Operations (DAD, Addition, Subtraction)"
status: "published"
updatedAt: "2026-12-24"
---

# Unit 4: Stack & Subroutines

> **RTU Syllabus (`5IT3-01: Microprocessor And Interfaces` — SN 5, 07 Hours):**  
> *Stack & Subroutines: Developing Counters and Time Delay Routines, Code Conversion, BCD Arithmetic and 16-Bit Data operations.*

---

## 1. Stack in 8085

The **Stack** is a reserved area of Read/Write memory (RAM) operating on the **LIFO (Last-In, First-Out)** principle. It is used to temporarily save register contents, subroutine return addresses, and interrupt states.

- **Stack Pointer (SP):** A 16-bit register holding the address of the **top of the stack**. Initialized at the start of a program using `LXI SP, addr16` (e.g., `LXI SP, 27FFH`).
- **Downward Growth:** In 8085, the stack grows **downward** (from higher memory addresses toward lower memory addresses).

### Stack Instructions
1. **`PUSH Rp`** (1 byte, 12 T-states) — Saves a 16-bit register pair (`BC`, `DE`, `HL`, or `PSW`) onto the stack:
   - `SP <- SP - 1`; store high-order register (`B`, `D`, `H`, or `A`) at `(SP)`.
   - `SP <- SP - 1`; store low-order register (`C`, `E`, `L`, or Flag) at `(SP)`.
2. **`POP Rp`** (1 byte, 10 T-states) — Restores a 16-bit register pair from the stack:
   - Load low-order register from `(SP)`; `SP <- SP + 1`.
   - Load high-order register from `(SP)`; `SP <- SP + 1`.
3. **`XTHL`** (16 T-states): Exchanges top of stack `(SP)` and `(SP+1)` with `L` and `H`.
4. **`SPHL`** (6 T-states): Copies `HL` into `SP`.

> **Rule of Thumb:** Always `POP` registers in the **reverse order** of `PUSH` (e.g., `PUSH B`, `PUSH D` $\to$ `POP D`, `POP B`).

---

## 2. Subroutines

A **subroutine** is a reusable block of code that performs a specific sub-task (e.g., time delay, code conversion, multiplication) and can be invoked from multiple places in the main program.

### 2.1 `CALL` and `RET` Mechanism
- **`CALL addr16`** (3 bytes, 18 T-states):
  1. Pushes the 16-bit return address (current `PC`, pointing to the instruction *after* `CALL`) onto the stack (`SP <- SP - 2`).
  2. Loads `addr16` into `PC`, transferring control to the subroutine.
- **`RET`** (1 byte, 10 T-states):
  1. Pops the 16-bit return address from the top of the stack into `PC` (`SP <- SP + 2`).
  2. Resumes execution in the main program.
- **Conditional `CALL` & `RET`:** `CC/CNC`, `CZ/CNZ`, `CP/CM`, `CPE/CPO` and `RC/RNC`, `RZ/RNZ`, `RP/RM`, `RPE/RPO`.
- **Nested Subroutines:** A subroutine may call another subroutine; the stack automatically preserves each return address in LIFO order.

---

## 3. Developing Counters & Time Delay Routines

### 3.1 Counters
A counter increments or decrements a register/memory value (e.g., `00H` to `FFH` or `00` to `99` BCD) with a controlled **time delay** between counts:
```asm
        MVI B, 00H     ; Initialize counter = 00
NEXT:   MOV A, B
        OUT 01H        ; Display count on output port 01H
        CALL DELAY     ; Wait for fixed interval
        INR B          ; Increment counter (use DAA for BCD counter)
        MOV A, B
        CPI 0AH        ; Check if count reached 10
        JNZ NEXT
        HLT
```

### 3.2 Time Delay Using an 8-Bit Register
```asm
DELAY:  MVI C, N       ; 7 T-states
LOOP:   DCR C          ; 4 T-states
        JNZ LOOP       ; 10 T-states (if jump taken), 7 T-states (last iteration)
        RET            ; 10 T-states
```
- **Total T-states:** $T_{\text{total}} = 7 + (4 + 10) \times N - 3 + 10 = 14N + 14$ T-states.
- **Delay Time:** $t_d = T_{\text{total}} \times T_{\text{clk}}$ (where $T_{\text{clk}} = 1/f_{\text{clk}}$).

### 3.3 Time Delay Using a 16-Bit Register Pair
For longer delays (up to $N = 65,535$):
```asm
DELAY:  LXI B, N       ; 10 T-states
LOOP:   DCX B          ; 6 T-states
        MOV A, B       ; 4 T-states
        ORA C          ; 4 T-states
        JNZ LOOP       ; 10 T-states (7 on last pass)
        RET            ; 10 T-states
```
- **Loop Body:** $6 + 4 + 4 + 10 = 24$ T-states per iteration.
- **Total T-states:** $T_{\text{total}} = 10 + 24N - 3 + 10 = 24N + 17$ T-states.

### 3.4 Solved Numerical: Designing a Time Delay
**Problem:** Design a time delay subroutine to generate a **$100\text{ ms}$** delay on an 8085 system operating at $f_{\text{clk}} = 2\text{ MHz}$ ($T_{\text{clk}} = 0.5\text{ }\mu\text{s}$).

**Solution:**
1. Required T-states:
   $$T_{\text{total}} = \frac{100 \times 10^{-3}}{0.5 \times 10^{-6}} = 200,000\text{ T-states}$$
2. Using the 16-bit register-pair delay loop ($24N + 17 = 200,000$):
   $$24N = 200,000 - 17 = 199,983 \implies N = \frac{199,983}{24} \approx 8332.6 \approx \mathbf{8333}$$
3. Convert $8333_{10}$ to Hexadecimal:
   $$8333_{10} = \mathbf{208DH}$$
4. Load **`LXI B, 208DH`** in the 16-bit delay subroutine above.

---

## 4. Code Conversion

### 4.1 Packed BCD to Binary (Hex) Conversion
A packed BCD byte $D_1 D_0$ (tens digit $D_1$, units digit $D_0$) has binary value $10 \times D_1 + D_0$.
*Convert BCD byte at `2050H` to Binary and store at `2051H`.*
```asm
        LDA 2050H      ; Load packed BCD (e.g., 78H -> 7*10 + 8 = 78 = 4EH)
        MOV B, A       ; Save copy in B
        ANI 0FH        ; Mask upper nibble -> B0 = units digit
        MOV C, A       ; C = units digit
        MOV A, B
        ANI 0F0H       ; Mask lower nibble
        RRC            ; Shift right 4 times to get tens digit in lower nibble
        RRC
        RRC
        RRC
        MOV D, A       ; D = tens digit
        XRA A          ; A = 0
        MVI E, 0AH     ; Multiplier = 10
MULT:   ADD D          ; A <- A + tens digit (10 times)
        DCR E
        JNZ MULT
        ADD C          ; Add units digit
        STA 2051H      ; Store binary result
        HLT
```

### 4.2 Binary (Hex) to Packed BCD Conversion
*Convert 8-bit binary at `2050H` (for value $< 100$) to packed BCD at `2051H`.*
```asm
        LDA 2050H      ; Load binary number (00H to 63H)
        MVI B, 00H     ; B = tens counter
LOOP:   CPI 0AH        ; Compare A with 10
        JC DONE        ; If A < 10, A holds units digit
        SUI 0AH        ; A <- A - 10
        INR B          ; Increment tens digit
        JMP LOOP
DONE:   MOV C, A       ; C = units digit
        MOV A, B       ; Move tens digit to A
        RLC            ; Shift tens digit to upper nibble
        RLC
        RLC
        RLC
        ORA C          ; Combine tens and units into packed BCD
        STA 2051H
        HLT
```

### 4.3 Hex Nibble to ASCII Conversion
- Digits `0–9` (`00H–09H`) $\to$ add `30H` (`'0'` is `30H`).
- Letters `A–F` (`0AH–0FH`) $\to$ add `37H` (`'A'` is `41H = 0AH + 37H`).
```asm
HEX2ASC: CPI 0AH       ; Is nibble < 10?
         JC DIGIT      ; If yes, add 30H
         ADI 07H       ; Else add extra 07H (total +37H)
DIGIT:   ADI 30H
         RET
```

---

## 5. BCD Arithmetic

In **Packed BCD**, each 4-bit nibble represents one decimal digit (`0–9`). Standard binary `ADD` can produce invalid nibbles (`A–F`) or miss a decimal carry, so 8085 provides **`DAA` (Decimal Adjust Accumulator)** immediately after `ADD`/`ADC`/`ADI`:

### Rules of `DAA`
1. If the **lower nibble $> 9$** OR **`AC == 1`**, `DAA` adds **`06H`** to `A`.
2. If the **upper nibble $> 9$** OR **`CY == 1`**, `DAA` adds **`60H`** to `A` (and sets `CY = 1`).

### Program: 2-Digit BCD Addition
*Add packed BCD numbers at `2050H` and `2051H`; store BCD sum at `2052H` and carry at `2053H`.*
```asm
        LXI H, 2050H
        MVI C, 00H
        MOV A, M       ; First BCD number
        INX H
        ADD M          ; Binary addition
        DAA            ; Adjust result to valid BCD
        JNC SKIP
        INR C          ; Decimal carry = 1
SKIP:   INX H
        MOV M, A       ; Store BCD sum
        INX H
        MOV M, C       ; Store carry
        HLT
```

*(For **BCD Subtraction** $X - Y$, compute the 10's complement of $Y$: `MVI A, 99H`, `SUB Y`, `INR A`, then `ADD X` followed by `DAA`.)*

---

## 6. 16-Bit Data Operations

8085 supports 16-bit data via register pairs (`BC`, `DE`, `HL`, `SP`) and direct 16-bit instructions:
- `LXI Rp, data16`, `LHLD addr16`, `SHLD addr16`, `INX Rp`, `DCX Rp`, `DAD Rp` (`HL <- HL + Rp`).

### Program: 16-Bit Addition (Using `DAD`)
*Add two 16-bit numbers at `2050H–2051H` and `2052H–2053H`; store 16-bit sum at `2054H–2055H`.*
```asm
        LHLD 2050H     ; HL <- first 16-bit number
        XCHG           ; DE <- first 16-bit number
        LHLD 2052H     ; HL <- second 16-bit number
        DAD D          ; HL <- HL + DE (CY set on 16-bit overflow)
        SHLD 2054H     ; Store 16-bit sum at 2054H (LSB) & 2055H (MSB)
        HLT
```

### Program: 16-Bit Subtraction (Byte-by-Byte)
*Subtract `(2052H–2053H)` from `(2050H–2051H)`; store result at `2054H–2055H`.*
```asm
        LHLD 2050H     ; HL = minuend
        XCHG           ; DE = minuend
        LHLD 2052H     ; HL = subtrahend
        MOV A, E       ; Low byte of minuend
        SUB L          ; Subtract low byte of subtrahend
        STA 2054H      ; Store low byte of difference
        MOV A, D       ; High byte of minuend
        SBB H          ; Subtract high byte with borrow (CY)
        STA 2055H      ; Store high byte of difference
        HLT
```

---

## 7. Important RTU Exam Questions (Unit 4)

1. **Explain the Stack and Stack Pointer in 8085. Illustrate `PUSH`, `POP`, `CALL`, and `RET` with stack diagrams.**
2. **Write a time delay subroutine using a 16-bit register pair to generate a $0.5\text{ s}$ delay for a $3\text{ MHz}$ 8085 clock.**
3. **Write an 8085 subroutine to convert (a) Packed BCD to Binary, and (b) Hex nibble to ASCII.**
4. **Explain the operation of `DAA` instruction with a numerical example. Write a program to add two 2-digit BCD numbers.**
5. **Write an 8085 program to perform 16-bit addition and 16-bit subtraction.**
