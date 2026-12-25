---
title: "Unit 1: Introduction, Phases of Compiler & Lexical Analysis"
subject: "CD"
semester: 5
year: 3
unitNumber: 1
description: "Complete RTU B.Tech (5IT4-02) Compiler Design Unit 1 notes: Translators, Compilers & Interpreters, Phases of a Compiler, Bootstrapping (T-Diagrams), Lexical Analysis, Input Buffering, Finite Automata & Token Recognition, LEX Generator, and Lexical Error Handling."
topics:
  - "Translator, Compiler & Interpreter"
  - "Phases of a Compiler"
  - "Bootstrapping & Cross-Compilers"
  - "Lexical Analysis, Input Buffering & Token Recognition"
  - "LEX: Lexical Analyzer Generator"
  - "Lexical Error Handling"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Translator, Compiler & Interpreter

- **Translator**: A program that converts code written in one programming language (**source language**) into an equivalent program in another (**target language**), e.g., assembler, compiler, interpreter.
- **Compiler**: Translates the **entire** high-level source program into machine/target code at once, reports all syntax/semantic errors together, and produces an independent executable.
- **Interpreter**: Directly executes the source program **statement-by-statement** without generating a separate target executable.

| Feature | Compiler | Interpreter |
| :--- | :--- | :--- |
| **Translation Unit** | Entire program at once | One statement/line at a time |
| **Execution Speed** | Fast (runs native target code directly) | Slower (translation overhead during run) |
| **Memory Usage** | Higher (stores object/executable code) | Lower (no object code generated) |
| **Error Debugging** | Lists all errors after full scan | Stops immediately at the first error |
| **Examples** | `gcc` (C/C++), `javac` + JVM | Python, Ruby, JavaScript (initial) |

**Language Processing System**:
$$\text{Source} \xrightarrow{\text{Preprocessor}} \text{Modified Source} \xrightarrow{\text{Compiler}} \text{Assembly} \xrightarrow{\text{Assembler}} \text{Relocatable Object} \xrightarrow{\text{Linker/Loader}} \text{Executable in RAM}$$

---

## 2. Phases of a Compiler

A compiler operates in two major stages — **Analysis (Front-End, machine-independent)** and **Synthesis (Back-End, machine-dependent)** — supported across all phases by the **Symbol Table** and **Error Handler**:

```text
Source Program
   |--> [1. Lexical Analyzer]           --> Token Stream
   |--> [2. Syntax Analyzer]            --> Parse Tree / AST
   |--> [3. Semantic Analyzer]          --> Annotated AST (Type-checked)
   |--> [4. Intermediate Code Gen.]     --> Three-Address Code (TAC)
   |--> [5. Code Optimizer]             --> Optimized TAC
   |--> [6. Target Code Generator]      --> Target Assembly / Machine Code
        (All phases interact with Symbol Table & Error Handler)
```

### Trace of `position = initial + rate * 60`
1. **Lexical Analysis**: Groups characters into tokens: `id1 = id2 + id3 * 60`.
2. **Syntax Analysis (Parsing)**: Builds a syntax tree enforcing operator precedence (`*` before `+`).
3. **Semantic Analysis**: Checks types and inserts implicit coercion: `inttofloat(60)`.
4. **Intermediate Code Generation**: Produces Three-Address Code (TAC):
   - `t1 = inttofloat(60)`
   - `t2 = id3 * t1`
   - `t3 = id2 + t2`
   - `id1 = t3`
5. **Code Optimization**: Constant folding & copy propagation reduce it to:
   - `t1 = id3 * 60.0`
   - `id1 = id2 + t1`
6. **Target Code Generation**: Emits target assembly (`MOVF`, `MULF`, `ADDF`).

*(A **Phase** is a logical stage of compilation; a **Pass** is one complete scan over the program representation — multiple phases can be grouped into a single pass.)*

---

## 3. Bootstrapping & Cross-Compilers

A compiler is characterized by three languages using a **T-Diagram** ($S \xrightarrow{I} T$): **Source ($S$)**, **Target ($T$)**, and **Implementation ($I$)**.

- **Bootstrapping**: Writing a compiler for language $L$ in language $L$ itself ($L \xrightarrow{L} M$).
  1. Write a simple compiler for a subset of $L$ in an existing language $A$ (or assembly): $L \xrightarrow{A} M$.
  2. Write the full compiler for $L$ in $L$ ($L \xrightarrow{L} M$), and compile it using step 1's compiler to produce an executable native compiler running on $M$.
- **Cross-Compiler**: A compiler that runs on host machine $A$ ($I = A$) and generates executable code for a **different** target machine $B$ ($T = B$), e.g., compiling ARM firmware on an x86-64 PC.

---

## 4. Lexical Analyzer, Input Buffering & Token Recognition

The **Lexical Analyzer (Scanner)** reads the raw character stream, strips whitespace and comments, and produces tokens on demand (`getNextToken()`) for the parser.

### Token, Pattern & Lexeme
| Term | Definition | Examples (`printf("Hi");`, `x = 10;`) |
| :--- | :--- | :--- |
| **Token** | Abstract category / pair `<token-name, attribute>` | `<id, ptr>`, `<assign_op>`, `<num, 10>` |
| **Pattern** | Rule/regex describing valid strings for a token | `[a-zA-Z_][a-zA-Z0-9_]*` for identifiers |
| **Lexeme** | Actual character sequence matching a pattern | `x`, `=`, `10`, `printf` |

### Input Buffering (Two-Buffer Scheme with Sentinels)
To minimize slow disk reads and cut end-of-buffer checks in half, the scanner uses **two $N$-byte buffers** (where $N$ is the disk block size, e.g., $4096$ bytes) with two pointers (`lexemeBegin` and `forward`), placing a special **sentinel character (`EOF`)** at the end of each buffer so only one test is needed per character read.

### Finite Automata & Token Recognition
1. Specify token patterns using **Regular Expressions** (e.g., `id = letter (letter | digit)*`).
2. Convert Regex $\to$ **NFA** (Thompson's Construction) $\to$ **DFA** (Subset Construction) $\to$ **Minimized DFA** (Hopcroft's / Equivalence Partitioning).
3. Implement the DFA as a **Transition Diagram** (states + labeled edges; `*` on accepting states indicates retracting `forward` by $1$ character, e.g., distinguishing `<` from `<=` and `<>`).
4. **Maximal Munch (Longest Match)**: Always match the longest possible prefix; on ties (e.g., `if` matches both `keyword` and `id`), prioritize keywords listed earlier.

---

## 5. LEX: A Lexical Analyzer Generator

**LEX** (or **Flex**) automatically converts regular-expression specifications into a fast C-based DFA scanner:
$$\text{spec.l} \xrightarrow{\text{lex / flex}} \text{lex.yy.c} \xrightarrow{\text{gcc}} \text{a.out (Scanner)}$$

### Three-Section Structure of a LEX Program (`.l`)
```lex
%{
/* 1. Declarations: C headers, variables, and regex definitions */
#include <stdio.h>
int count = 0;
%}
DIGIT   [0-9]
ID      [a-zA-Z_][a-zA-Z0-9_]*

%%
/* 2. Translation Rules: pattern { C action } */
if|else|while   { printf("KEYWORD: %s\n", yytext); }
{ID}            { count++; printf("ID: %s\n", yytext); }
{DIGIT}+        { printf("NUMBER: %s\n", yytext); }
[ \t\n]+        { /* skip whitespace */ }
.               { printf("LEXICAL ERROR: %s\n", yytext); }

%%
/* 3. Auxiliary C Functions */
int yywrap(void) { return 1; }
int main(void) { yylex(); return 0; }
```
- **`yytext`**: Pointer to the matched lexeme string; **`yyleng`**: Length of the matched lexeme; **`yylex()`**: Entry point returning tokens.

---

## 6. Error Handling in Lexical Analysis

A lexical analyzer detects errors only when **no prefix** of the remaining input matches any valid token pattern (e.g., stray symbol `@`, unterminated string `"abc`, or invalid identifier `12abc`).
- **Panic-Mode Recovery**: Delete successive characters from the remaining input until the scanner finds a well-formed token or delimiter (`;`, whitespace).
- **Single-Character Repair Actions**: Delete an extraneous character, insert a missing character, replace an incorrect character, or transpose two adjacent characters.
