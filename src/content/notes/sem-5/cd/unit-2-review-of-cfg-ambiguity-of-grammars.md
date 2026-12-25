---
title: "Unit 2: Review of CFG, Ambiguity of Grammars & Parsers"
subject: "CD"
semester: 5
year: 3
unitNumber: 2
description: "Complete RTU B.Tech (5IT4-02) Compiler Design Unit 2 notes: CFG, Ambiguity, Left Recursion & Factoring, Top-Down Parsing (Recursive Descent, FIRST/FOLLOW, LL(1) & Error Handling), Bottom-Up & Operator Precedence Parsing, LR Parsers (SLR, CLR, LALR), Ambiguous Grammars, YACC, and LR Error Handling."
topics:
  - "CFG, Ambiguity, Left Recursion & Left Factoring"
  - "Top-Down Parsing: Recursive Descent, FIRST/FOLLOW & LL(1)"
  - "Bottom-Up, Shift-Reduce & Operator Precedence Parsing"
  - "LR Parsers: SLR(1), Canonical LR(1) & LALR(1)"
  - "Ambiguous Grammars, YACC & LR Error Handling"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Context-Free Grammars (CFG) & Ambiguity

A **Context-Free Grammar** is a 4-tuple $G = (V, T, P, S)$ where $V$ = non-terminals, $T$ = terminals, $P$ = productions ($A \to \alpha$), and $S \in V$ = start symbol.
- **Ambiguous Grammar**: A CFG that produces **more than one parse tree** (equivalently, $> 1$ Leftmost Derivation or $> 1$ Rightmost Derivation) for at least one string.
  - *Example*: $E \to E + E \mid E * E \mid \text{id}$ is ambiguous for `id + id * id`. Fix by encoding precedence/associativity: $E \to E + T \mid T,\; T \to T * F \mid F,\; F \to \text{id}$.
  - *Dangling-Else Ambiguity*: `stmt -> if expr then stmt | if expr then stmt else stmt | other` (resolved by matching `else` to the nearest unmatched `if`).

### Removing Left Recursion & Left Factoring
- **Direct Left Recursion** ($A \to A\alpha \mid \beta$, where $\beta$ does not start with $A$):
  $$A \to \beta A', \qquad A' \to \alpha A' \mid \epsilon$$
- **Left Factoring** ($A \to \alpha\beta_1 \mid \alpha\beta_2$):
  $$A \to \alpha A', \qquad A' \to \beta_1 \mid \beta_2$$

---

## 2. Top-Down Parsing & LL(1) Predictive Parsers

Top-down parsers construct the parse tree from root $S$ down to leaves via **Leftmost Derivation**.
- **Recursive Descent Parser**: Collection of recursive procedures (one per non-terminal); may require backtracking unless left recursion is removed and grammar is left-factored.
- **LL(1) Predictive Parser** *(Left-to-right scan, Leftmost derivation, 1-token lookahead)*: Non-recursive table-driven parser using an explicit stack, input buffer, and parsing table $M[A, a]$.

### Computing `FIRST` and `FOLLOW`
1. **`FIRST(X)`**: Set of terminals that can begin strings derived from $X$ (plus $\epsilon$ if $X \Rightarrow^* \epsilon$).
2. **`FOLLOW(A)`**: Set of terminals that can appear immediately to the right of $A$ in some sentential form (includes `$` if $A = S$):
   - If $B \to \alpha A \beta$: add $\text{FIRST}(\beta) \setminus \{\epsilon\}$ to $\text{FOLLOW}(A)$.
   - If $B \to \alpha A$ or ($B \to \alpha A \beta$ with $\epsilon \in \text{FIRST}(\beta)$): add $\text{FOLLOW}(B)$ to $\text{FOLLOW}(A)$.

**LL(1) Table Construction**: For each production $A \to \alpha$:
- Add $A \to \alpha$ to $M[A, a]$ for every terminal $a \in \text{FIRST}(\alpha)$.
- If $\epsilon \in \text{FIRST}(\alpha)$, add $A \to \alpha$ to $M[A, b]$ for every $b \in \text{FOLLOW}(A)$ (including `$`).
- A grammar is **LL(1)** iff every cell $M[A, a]$ has **at most one production** (never ambiguous or left-recursive).

### Error Handling in LL(1) Parsers
- **Panic-Mode Recovery**: Place `synch` tokens (typically elements of $\text{FOLLOW}(A)$) in empty table cells. On error, skip input symbols until a token in $\text{FOLLOW}(A)$ is found, then pop $A$ and resume.
- **Phrase-Level Recovery**: Insert missing tokens (like `;`) or delete extra tokens via error routines in empty table entries.

---

## 3. Bottom-Up, Shift-Reduce & Operator Precedence Parsing

Bottom-up parsers build the parse tree from leaves up to root $S$ by tracing a **Rightmost Derivation in reverse** (**Handle Pruning** — a *handle* is a substring matching a production's RHS whose reduction is one step of the reverse RMD).

### Shift-Reduce Parsing
Uses a stack and four actions: **Shift** (push next input token), **Reduce** (replace handle $\beta$ on top of stack with LHS $A$), **Accept**, **Error**.
- **Conflicts**: **Shift–Reduce (SR)** (cannot decide whether to shift or reduce) and **Reduce–Reduce (RR)** (two productions match top of stack).

### Operator Precedence Parsing
Works on **Operator Grammars** (no $\epsilon$-productions and no two adjacent non-terminals). Defines three relations between terminals $a, b$:
- $a \lessdot b$ ($a$ yields precedence to $b$), $a \doteq b$ (same precedence), $a \gtrdot b$ ($a$ takes precedence over $b$).
- Shift input symbols until the top terminal has $\gtrdot$ over the lookahead; pop back until $\lessdot$ is found to isolate and reduce the handle. Precedence tables can be compressed into **precedence functions $f(a), g(b)$**.

---

## 4. LR Parsers: SLR(1), Canonical LR(1) & LALR(1)

**LR($k$)** (*Left-to-right scan, Rightmost derivation in reverse, $k$ lookahead*): Most general deterministic bottom-up parser; detects syntax errors as soon as possible.

| Parser | Item Form | Reduce $A \to \alpha\cdot$ Action | States & Power |
| :--- | :--- | :--- | :--- |
| **SLR(1)** | LR(0) item: $[A \to \alpha \cdot \beta]$ | Reduce on all $a \in \text{FOLLOW}(A)$ | Fewest states; weakest (may have SR/RR conflicts) |
| **CLR(1)** *(Canonical)* | LR(1) item: $[A \to \alpha \cdot \beta,\; a]$ | Reduce **only** on exact lookahead $a$ | Most states; **most powerful** |
| **LALR(1)** *(Lookahead)* | Merged LR(1) items with **same core** | Reduce on union of lookaheads | **Same states as SLR(1)**; nearly as powerful as CLR(1) |

- **Power Hierarchy**: $\text{SLR(1)} \subset \text{LALR(1)} \subset \text{CLR(1)}$, and $\text{LL(1)} \subset \text{CLR(1)}$.
- Merging LR(1) states in LALR(1) **never** introduces a new Shift–Reduce conflict, though it can occasionally introduce a Reduce–Reduce conflict.

---

## 5. Parsing with Ambiguous Grammars, YACC & LR Error Handling

### Parsing with Ambiguous Grammars
Ambiguous grammars (e.g., $E \to E + E \mid E * E \mid \text{id}$) are shorter and cleaner than unambiguous ones. In LR parsers (like YACC), their SR/RR conflicts are resolved explicitly using:
- **Precedence & Associativity Declarations** (`%left '+' '-'`, `%left '*' '/'`, `%right '^'`).
- **Default Rule**: On Shift–Reduce conflict (like dangling `else`), **prefer Shift**; on Reduce–Reduce conflict, **reduce by the earlier rule**.

### YACC (Yet Another Compiler-Compiler)
Automatic **LALR(1)** parser generator (`spec.y` $\xrightarrow{\text{yacc}}$ `y.tab.c`, paired with `lex.yy.c`):
```yacc
%{
#include <stdio.h>
int yylex(void);
void yyerror(const char *s);
%}
%token NUM
%left '+' '-'
%left '*' '/'

%%
expr : expr '+' expr   { $$ = $1 + $3; }
     | expr '*' expr   { $$ = $1 * $3; }
     | NUM             { $$ = $1; }
     ;
%%
```

### Error Handling in LR Parsers
- **Panic-Mode Recovery**: Scan down the stack until a state $s$ with a GOTO on a designated synchronizing non-terminal $A$ (e.g., `stmt`) is found; discard input tokens until one in $\text{FOLLOW}(A)$ appears, push `GOTO[s, A]`, and resume.
- **Phrase-Level Recovery**: Fill blank error cells in the ACTION table with targeted recovery routines (e.g., inserting a missing `;` or `)`).
