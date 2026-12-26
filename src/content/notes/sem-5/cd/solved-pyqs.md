---
title: "Solved PYQs"
subject: "CD"
semester: 5
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Compiler Design (RTU Semester 5 — 5CS4-02 / 5AID4-02, Code 5E1752) for 2026, 2025, and 2024."
topics:
  - "Lexical Analysis (LEX), Compiler Phases & Bootstrapping"
  - "Parsing — Top-down, Bottom-up, LL(1), SLR, LALR, Canonical LR & Operator Precedence"
  - "Syntax-Directed Translation, Synthesized & Inherited Attributes"
  - "Intermediate Code — TAC, Quadruples, Triples & DAG"
  - "Symbol Table, Storage Allocation & Activation Records"
  - "Code Optimization (peephole, basic blocks, loop-invariant) & Code Generation"
status: "published"
updatedAt: "2026-12-27"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 5 Compiler Design** (`5CS4-02` / `5AID4-02`, Paper Code `5E1752`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. V-Sem (Main/Back) Exam 2026 (`5E1752`)

- **Course / Subject:** `5CS4-02` Compiler Design (Artificial Intelligence)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is LEX? Mention its purpose.
**Answer:**  
**LEX** is a tool that automatically generates a lexical analyzer (scanner) in C from regular-expression specifications. Its purpose is to **tokenize** source input into a stream of tokens for the parser.

---

#### Q.2 Define the terms language translator and compiler.
**Answer:**  
A **language translator** converts a program from one language to another. A **compiler** is a translator that converts an entire **high-level source program into equivalent machine/target code** in a single translation, reporting errors.

---

#### Q.3 Differentiate between Bottom-up and Top-down parsing.
**Answer:**  
**Top-down** parsing builds the parse tree from the **root (start symbol) down to leaves** using leftmost derivation (e.g., LL(1), recursive descent). **Bottom-up** parsing builds it from **leaves up to the root** using rightmost derivation in reverse (e.g., SLR, LALR).

---

#### Q.4 List the properties of an LR parser.
**Answer:**  
An LR parser scans input **left-to-right**, produces a **rightmost derivation in reverse**, is **deterministic (no backtracking)**, detects errors as early as possible, and handles a large class of context-free grammars (superset of LL grammars).

---

#### Q.5 How are Boolean expressions represented in intermediate code?
**Answer:**  
Boolean expressions are represented either by **numerical encoding** (compute `1`/`0` via relational and logical operators) or by **control flow / flow-of-control** (jumps), using conditional/unconditional `goto` to true and false labels (short-circuit evaluation).

---

#### Q.6 Differentiate between S-attributed and L-attributed definitions.
**Answer:**  
An **S-attributed** definition uses **only synthesized attributes** (evaluated bottom-up). An **L-attributed** definition allows **synthesized and restricted inherited attributes**, where each inherited attribute of a symbol depends only on its **left siblings and parent** (evaluated in one left-to-right pass).

---

#### Q.7 What is the purpose of a symbol table?
**Answer:**  
A **symbol table** stores information about identifiers (name, type, scope, memory location, size) encountered in the source program, enabling **semantic checks, scope resolution, and code generation** across compiler phases.

---

#### Q.8 Briefly describe parameter passing.
**Answer:**  
**Parameter passing** transfers arguments from a caller to a callee. Common methods: **call-by-value** (copy of value), **call-by-reference** (address), **call-by-value-result** (copy-in/copy-out), and **call-by-name** (textual substitution).

---

#### Q.9 Write any two techniques of peephole optimization.
**Answer:**  
1. **Redundant instruction elimination** (remove redundant loads/stores and dead code).  
2. **Strength reduction** (replace costly operations, e.g., `x*2` → `x+x` or shift); also constant folding and flow-of-control optimization.

---

#### Q.10 What do you mean by DAG?
**Answer:**  
A **Directed Acyclic Graph (DAG)** is a graph representation of a basic block with no cycles, where **common sub-expressions share nodes**. It exposes redundancy for local optimization and efficient code generation.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain the phases of a compiler and calculate the respective output after each phase for the input `x = a + b * 8`.
**Solution:**  
A compiler has six phases; the symbol table and error handler interact with all. Assuming `a`, `b`, `x` are `float` / `real`:

1. **Lexical Analysis** — produces the token stream:
```text
id(x)  =  id(a)  +  id(b)  *  num(8)
```
2. **Syntax Analysis** — builds the parse/syntax tree (precedence: `*` before `+`):
```text
        =
       / \
     x    +
         / \
        a   *
           / \
          b   8
```
3. **Semantic Analysis** — type checking; `8` (int) is coerced to real via `inttofloat`:
```text
x = a + b * inttofloat(8)
```
4. **Intermediate Code Generation** — three-address code:
```text
t1 = inttofloat(8)
t2 = id_b * t1
t3 = id_a + t2
id_x = t3
```
5. **Code Optimization** — fold/simplify (constant `8.0`, remove temporaries):
```text
t1 = id_b * 8.0
id_x = id_a + t1
```
6. **Code Generation** — target (assembly-like) code:
```text
LDF  R2, id_b
MULF R2, R2, #8.0
LDF  R1, id_a
ADDF R1, R1, R2
STF  id_x, R1
```
**Each phase progressively transforms the input into optimized target code.**

---

#### Q.2 Explain operator precedence parsing and precedence functions.
**Solution:**  
**Operator precedence parsing** is a bottom-up, shift-reduce technique for **operator grammars** (no production has two adjacent non-terminals and no ε-production). Between terminals, three **precedence relations** are defined:

| Relation | Meaning |
| :--- | :--- |
| $a \lessdot b$ | $a$ yields precedence to $b$ |
| $a \doteq b$ | $a$ has same precedence as $b$ |
| $a \gtrdot b$ | $a$ takes precedence over $b$ |

Parsing uses a stack; the handle lies between the last $\lessdot$ (or $\doteq$) and the next $\gtrdot$.

**Precedence functions** $f$ (for the terminal **on the stack**) and $g$ (for the **input** terminal) replace the full relation table to save space:
- If $a \lessdot b$ then $f(a) < g(b)$
- If $a \doteq b$ then $f(a) = g(b)$
- If $a \gtrdot b$ then $f(a) > g(b)$

They are found by building a graph with nodes $f_a, g_b$, drawing edges per the relations, and setting each function value to the **length of the longest path** from its node. A table representable by precedence functions saves $O(n^2)$ space, but functions cannot flag error entries (blank cells) that the table can.

---

#### Q.3 Why do we need a syntax tree when constructing a compiler?
**Answer:**  
A **syntax tree** (abstract syntax tree) is a condensed form of the parse tree in which **operators appear as interior nodes and operands as children**, discarding non-essential grammar symbols (like single-production chains and punctuation). It is needed because:

1. It provides a **compact, hierarchical representation** of program structure that is easier to traverse than a full parse tree.
2. It serves as the **interface between the front end and the back end** — semantic analysis, type checking, and intermediate-code generation are directed by it.
3. It makes **precedence and associativity explicit** through tree shape, so no re-parsing is needed.
4. It enables **syntax-directed translation**: attributes are attached to nodes and evaluated during traversal.

Thus the syntax tree decouples parsing from later phases and is the natural structure for generating intermediate code.

---

#### Q.4 Describe activation records in detail.
**Answer:**  
An **activation record (frame)** is a block of memory, pushed on the control stack, that holds the information needed by a **single execution of a procedure**. Its typical layout (from high to low address) is:

```text
+--------------------------+
|   Actual parameters      |  <- arguments passed by caller
+--------------------------+
|   Returned value         |  <- result returned to caller
+--------------------------+
|   Control link           |  <- pointer to caller's activation record
+--------------------------+
|   Access (static) link   |  <- for non-local data in nested scopes
+--------------------------+
|   Saved machine status   |  <- return address, saved registers
+--------------------------+
|   Local data             |  <- local variables of the procedure
+--------------------------+
|   Temporaries            |  <- temporaries from expression evaluation
+--------------------------+
```

- **Actual parameters / returned value** connect caller and callee.
- **Control (dynamic) link** restores the caller's frame on return.
- **Access (static) link** points to the frame of the enclosing scope for non-local names.
- **Saved machine status** stores the return address and register values.
- **Local data and temporaries** hold the procedure's own variables and intermediate results.

A record is **pushed on call and popped on return**, implementing nested, recursive procedure activations.

---

#### Q.5 What is a basic block? Also explain in detail the transformations on a basic block.
**Answer:**  
A **basic block** is a maximal sequence of consecutive three-address instructions with **one entry point (the first/leader) and one exit (the last)** — control enters only at the top and leaves only at the bottom, with no internal jumps. Leaders are: the first statement, any target of a jump, and any statement following a jump.

**Transformations (local optimizations) on a basic block** — each preserves the block's meaning:

1. **Common sub-expression elimination:** reuse a previously computed value instead of recomputing, e.g., if `a = b + c` and later `d = b + c` with `b,c` unchanged, set `d = a`.
2. **Dead-code elimination:** remove instructions computing values never used afterward.
3. **Renaming of temporaries:** rename temporaries to create a **normal-form (single-assignment)** block, exposing more optimizations.
4. **Interchange of independent statements:** reorder adjacent statements with no dependency, which can improve scheduling.

**Algebraic / machine-level transformations** also apply:
5. **Constant folding** (evaluate constant expressions at compile time) and **strength reduction** (`x*2` → `x+x`), and removing identities like `x+0`, `x*1`.

These are typically applied using the **DAG** of the basic block, which exposes common sub-expressions and dead code naturally.

---

#### Q.6 Define Lexical Analyzer. Discuss the functions of a Lexical analyzer.
**Answer:**  
A **lexical analyzer (scanner)** is the first phase of a compiler; it reads the source character stream and groups characters into meaningful **lexemes**, producing a stream of **tokens** `⟨token-name, attribute-value⟩` for the parser.

**Functions of a lexical analyzer:**
1. **Tokenization:** recognize lexemes and generate tokens (identifiers, keywords, constants, operators, punctuation).
2. **Removing whitespace and comments:** discard blanks, tabs, newlines, and comments.
3. **Symbol-table interaction:** enter identifiers/constants into the symbol table and attach pointers as attributes.
4. **Correlating error messages:** keep track of line numbers (newline count) so later phases can report error locations.
5. **Macro expansion / preprocessing** (when combined with a preprocessor) and reading/buffering input efficiently.
6. **Lexical error detection:** report malformed tokens (e.g., illegal characters).

It is usually implemented with **finite automata** derived from regular expressions (often via LEX).

---

#### Q.7 Construct the LL(1) parsing table for the grammar: `S → aA | bB`, `A → cA | ε`, `B → dB | ε`.
**Solution:**

**Step 1 — FIRST sets:**

$$
\text{FIRST}(S) = \{a, b\}
$$
$$
\text{FIRST}(A) = \{c, \varepsilon\}, \qquad \text{FIRST}(B) = \{d, \varepsilon\}
$$

**Step 2 — FOLLOW sets:**

$$
\text{FOLLOW}(S) = \{\$\}
$$
$$
\text{FOLLOW}(A) = \text{FOLLOW}(S) = \{\$\}
$$
$$
\text{FOLLOW}(B) = \text{FOLLOW}(S) = \{\$\}
$$

**Step 3 — Parsing table** (place `S → α` under each terminal in FIRST(α); for ε-productions place under FOLLOW):

| Non-terminal | `a` | `b` | `c` | `d` | `$` |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **S** | $S \to aA$ | $S \to bB$ | | | |
| **A** | | | $A \to cA$ | | $A \to \varepsilon$ |
| **B** | | | | $B \to dB$ | $B \to \varepsilon$ |

Since **no cell contains two productions**, the grammar is **LL(1)**.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Write short notes on: (a) Bootstrapping, (b) Error handling.
**Answer:**

**(a) Bootstrapping:**  
Bootstrapping is the technique of **writing a compiler for a language in that same language** and building it up from a small initial compiler. A compiler is described by a **T-diagram** with three languages: **Source (S)**, **Target (T)**, and the **Implementation language (I)**, written $S \rightarrow T$ in $I$.

- Start by writing a small compiler $S \rightarrow T$ in an existing low-level language (or a subset).
- Then write the compiler for $S$ **in $S$ itself** and compile it with the first compiler to produce a native compiler.
- A **cross-compiler** (runs on machine A, generates code for machine B) can be bootstrapped to produce a compiler that runs on B.

**Advantages:** proves the language is expressive enough, reduces maintenance effort, and improvements to the language improve the compiler.

**(b) Error handling:**  
The **error handler** reports errors and allows compilation to continue to find further errors. Errors occur at every phase:

| Phase | Example error |
| :--- | :--- |
| Lexical | illegal character, malformed constant |
| Syntax | misplaced/missing token, unbalanced parentheses |
| Semantic | type mismatch, undeclared variable |

**Error-recovery strategies (syntax phase):**
1. **Panic mode:** discard input tokens until a synchronizing token (e.g., `;`) is found.
2. **Phrase-level recovery:** perform local correction (insert/delete/replace a token).
3. **Error productions:** augment grammar with productions for common errors.
4. **Global correction:** find the minimal set of changes to make the program valid (costly).

A good error handler should **report errors accurately, recover quickly, and avoid cascading spurious errors**.

---

#### Q.2 Consider grammar G: `S → AB`, `B → bB | b`. (I) Construct the SLR parsing table. (II) Construct the LALR parsing table.
**Solution:**  
The grammar as stated has `A` with no production, making it incomplete. We take the standard intended grammar (`A` derives a terminal `a`) so the grammar is meaningful:

```text
S → A B
A → a
B → b B | b
```

**Augment:** `S' → S`. Number the productions:
```text
(1) S → A B
(2) A → a
(3) B → b B
(4) B → b
```

**Step 1 — LR(0) item sets (canonical collection):**

```text
I0: S'→·S,  S→·AB,  A→·a
I1: S'→S·                      (on S)
I2: S→A·B,  B→·bB,  B→·b       (on A)
I3: A→a·                       (on a)
I4: S→AB·                      (on B)
I5: B→b·B,  B→b·,  B→·bB, B→·b (on b)
I6: B→bB·                      (on B)
```
GOTO: I0→S=I1, I0→A=I2, I0→a=I3; I2→B=I4, I2→b=I5; I5→B=I6, I5→b=I5.

**Step 2 — FOLLOW sets:**

$$
\text{FOLLOW}(S) = \{\$\}, \quad \text{FOLLOW}(A) = \{b\}, \quad \text{FOLLOW}(B) = \{\$\}
$$

**(I) SLR Parsing Table** (`sN` = shift to state N, `rN` = reduce by production N, `acc` = accept):

| State | `a` | `b` | `$` | `S` | `A` | `B` |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | s3 | | | 1 | 2 | |
| 1 | | | acc | | | |
| 2 | | s5 | | | | 4 |
| 3 | | r2 | | | | |
| 4 | | | r1 | | | |
| 5 | | s5 | r4 | | | 6 |
| 6 | | | r3 | | | |

- In I3, reduce `A→a` only on FOLLOW(A) = `{b}`.
- In I5, `B→b·` reduces on FOLLOW(B) = `{$}`; shift on `b`. No conflict.

**(II) LALR Parsing Table:**  
No two LR(0) states here share the same core (every item set has a distinct kernel), so **no merging is required**. The LALR table is **identical to the SLR table above**. (For this grammar, SLR = LALR = Canonical LR.)

**Example parse of `abb`:** reduce `a`→A, shift `b`, shift `b`, reduce `b`→B, reduce `bB`→B, reduce `AB`→S, **accept**.

---

#### Q.3 Translate the arithmetic expression `(a+b)*(c-d)/(e+f)` into: (a) Syntax tree, (b) Three-Address Code, (c) Quadruples, (d) Triples.
**Solution:**  
Operator precedence: `*` and `/` are left-associative, so the expression groups as `((a+b)*(c-d)) / (e+f)`.

**(a) Syntax tree:**
```text
            /
          /   \
         *     +
        / \   / \
       +   - e   f
      / \ / \
     a  b c  d
```

**(b) Three-Address Code (TAC):**
```text
t1 = a + b
t2 = c - d
t3 = t1 * t2
t4 = e + f
t5 = t3 / t4
```

**(c) Quadruples** (`op, arg1, arg2, result`):

| # | op | arg1 | arg2 | result |
| :---: | :---: | :---: | :---: | :---: |
| (0) | `+` | a | b | t1 |
| (1) | `-` | c | d | t2 |
| (2) | `*` | t1 | t2 | t3 |
| (3) | `+` | e | f | t4 |
| (4) | `/` | t3 | t4 | t5 |

**(d) Triples** (result referenced by instruction index `(n)`):

| # | op | arg1 | arg2 |
| :---: | :---: | :---: | :---: |
| (0) | `+` | a | b |
| (1) | `-` | c | d |
| (2) | `*` | (0) | (1) |
| (3) | `+` | e | f |
| (4) | `/` | (2) | (3) |

---

#### Q.4 What are the storage allocation strategies? Explain the different strategies (static, stack, heap).
**Answer:**  
A compiler organizes runtime memory into **code, static, stack, and heap** areas. Three allocation strategies manage data:

**1. Static allocation:**  
Storage is bound to names at **compile time**; addresses are fixed for the entire execution.
- **Used for:** global variables, static/constant data.
- **Advantages:** simple, fast access (no runtime overhead).
- **Limitations:** size must be known at compile time; **no recursion** (a procedure has only one activation record) and **no dynamic data structures**.

**2. Stack allocation (automatic):**  
Activation records are **pushed on a control stack at procedure call and popped on return** (LIFO).
- **Used for:** local variables and parameters of procedures.
- **Advantages:** supports **recursion** and nested calls; memory reused automatically on return.
- **Limitations:** data cannot outlive the procedure that created it; values are lost on return.

**3. Heap allocation:**  
Storage is allocated and freed **dynamically at runtime** in any order (via `new`/`malloc` and `free`/garbage collection).
- **Used for:** data whose lifetime is not tied to procedure calls (dynamic data structures: linked lists, trees).
- **Advantages:** flexible lifetime; objects can **outlive** the creating procedure.
- **Limitations:** slower (allocation bookkeeping), risk of **fragmentation** and **memory leaks / dangling pointers**; needs a memory manager or garbage collector.

```text
High address  +----------------+
              |     Stack      |  (grows down)
              |       |        |
              |       v        |
              |                |
              |       ^        |
              |       |        |
              |     Heap       |  (grows up)
              +----------------+
              |  Static data   |
              +----------------+
Low address   |      Code      |
              +----------------+
```

---

#### Q.5 Consider the following basic block and construct the DAG for it: `t1=a+b; t2=c+d; t3=a+b; t4=t1*t2; t5=t3*t2`.
**Solution:**  
Process each statement, reusing (not duplicating) nodes for identical operations on identical operands.

- `t1 = a + b` → node `n1 = (+ , a, b)`, label `t1`.
- `t2 = c + d` → node `n2 = (+ , c, d)`, label `t2`.
- `t3 = a + b` → **same as `n1`** (common sub-expression) → attach label `t3` to `n1`. So `n1` carries labels **{t1, t3}**.
- `t4 = t1 * t2` → node `n3 = (* , n1, n2)`, label `t4`.
- `t5 = t3 * t2` → `t3` is `n1` and `t2` is `n2`, so `t3 * t2` is **the same as `t1 * t2` = `n3`** → attach label `t5` to `n3`. So `n3` carries labels **{t4, t5}**.

**DAG:**
```text
          ( * )  {t4, t5}
         /     \
        /       \
    (+){t1,t3}   \
     /   \        \
    a     b        \
                    \
                   (+){t2}
                    /   \
                   c     d
```
*(The `*` node's left child is the `a+b` node and its right child is the `c+d` node.)*

**Optimized code after DAG construction:**
```text
t1 = a + b
t2 = c + d
t4 = t1 * t2
t3 = t1          (t3 ≡ t1)
t5 = t4          (t5 ≡ t4)
```
**Common sub-expressions `a+b` and `t1*t2` are each computed only once.**

---

## Paper 2: B.Tech. V-Sem (Main/Back) Exam Nov/Dec 2025 (`5E1752`)

- **Course / Subject:** `5CS4-02` Compiler Design
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Differentiate between an interpreter and a compiler.
**Answer:**  
A **compiler** translates the whole source program into target code **once**, then runs it (faster execution, errors reported together). An **interpreter** executes the source **statement-by-statement** without producing target code (slower, but reports errors one at a time and is easier to debug).

---

#### Q.2 Explain the role of a lexical analyzer in the compilation process.
**Answer:**  
The lexical analyzer reads source characters, groups them into **lexemes**, and emits **tokens** to the parser. It also removes whitespace/comments, enters identifiers into the **symbol table**, tracks line numbers, and reports lexical errors.

---

#### Q.3 Apply recursive descent parsing to parse the string "a+a*b" using grammar rules.
**Answer:**  
Using `E → T E'`, `E' → + T E' | ε`, `T → F T'`, `T' → * F T' | ε`, `F → a | b`. Parsing `a+a*b`:  
`E → T E'`: `T → a` (F=`a`, T'=ε), then `E' → + T E'`: `T → a * b` (F=`a`, T'=`* b`), then `E' → ε`. **String accepted**; parse tree: `a + (a*b)`.

---

#### Q.4 What is peephole optimization in compiler design?
**Answer:**  
**Peephole optimization** is a local, machine-dependent technique that examines a **small sliding window ("peephole") of adjacent target instructions** and replaces them with shorter/faster equivalents (e.g., removing redundant loads, strength reduction, constant folding).

---

#### Q.5 Compare top-down and bottom-up parsing techniques.
**Answer:**  
**Top-down** builds the tree from the **start symbol to leaves** (leftmost derivation; LL(1), recursive descent) and cannot handle left recursion. **Bottom-up** builds from **leaves to the root** (rightmost derivation in reverse; shift-reduce, SLR/LALR) and handles a larger grammar class.

---

#### Q.6 What is the purpose of a predictive parser?
**Answer:**  
A **predictive parser** is a top-down parser that chooses the correct production **without backtracking** by looking ahead one token, using an **LL(1) parsing table** built from FIRST/FOLLOW sets. It enables efficient, deterministic parsing.

---

#### Q.7 Justify why an SLR parser is preferred over an LL parser in some cases.
**Answer:**  
An **SLR (bottom-up)** parser handles a **larger class of grammars** than LL — including **left-recursive** grammars and many grammars that are not LL(1). So when a natural grammar (e.g., arithmetic with left recursion) cannot be made LL(1), SLR is preferred.

---

#### Q.8 Design a three-address code for the expression: `a = b * (c + d)`.
**Answer:**
```text
t1 = c + d
t2 = b * t1
a  = t2
```

---

#### Q.9 Create a simple activation record layout for a function with two parameters and one local variable.
**Answer:**
```text
+-----------------------+
| Parameter 1  (p1)     |
| Parameter 2  (p2)     |
+-----------------------+
| Return value          |
+-----------------------+
| Control link          |
+-----------------------+
| Saved status / RA     |
+-----------------------+
| Local variable (L1)   |
+-----------------------+
```

---

#### Q.10 What is Bootstrapping in Compiler Design?
**Answer:**  
**Bootstrapping** is writing a compiler for a language **in that same language** and building it up from a small existing compiler, often shown with **T-diagrams**. It is used to create self-hosting and cross-compilers.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Design a simple DFA to recognize identifiers in a programming language.
**Solution:**  
An identifier = **letter followed by any number of letters or digits**, i.e., regular expression `letter (letter | digit)*`.

**States:** `q0` (start), `q1` (accepting), `qd` (dead/trap).

**Transition table** (`L` = letter `[A-Za-z_]`, `D` = digit `[0-9]`):

| State | on `L` | on `D` | Accepting? |
| :---: | :---: | :---: | :---: |
| → q0 | q1 | qd | No |
| q1 | q1 | q1 | **Yes** |
| qd | qd | qd | No |

**Diagram:**
```text
         L              L, D
   q0 ------->  (q1)  --------,
   |             ^            |
   | D           |____________|
   v
   qd  (dead state: any input stays here)
```
A string is a valid identifier iff it ends in **q1** (started with a letter, rest are letters/digits).

---

#### Q.2 Given a basic block with the loop `for (i=0; i<10; i++) { x=y+z; a=a+x; }`, draw its Control Flow Graph (CFG).
**Solution:**  
Break the loop into basic blocks (leaders at loop entry, condition, body, increment):

```text
B1 (entry/init):
    i = 0

B2 (condition):
    if i < 10 goto B3 else goto B5

B3 (body):
    x = y + z
    a = a + x

B4 (increment):
    i = i + 1
    goto B2

B5 (exit)
```

**Control Flow Graph:**
```text
        [B1: i=0]
            |
            v
     +-->[B2: i<10?]-----false----> [B5: exit]
     |      | true
     |      v
     |  [B3: x=y+z; a=a+x]
     |      |
     |      v
     |  [B4: i=i+1]
     +------+
```
The back edge **B4 → B2** forms the loop; **B2 → B5** is the exit edge.

---

#### Q.3 Given the code `x = 2*3; y = x+0;`, apply peephole optimization and write the optimized code.
**Solution:**  
Apply two transformations:
1. **Constant folding:** `2*3` is a compile-time constant → `6`, so `x = 6`.
2. **Algebraic simplification:** `x + 0 ≡ x`, so `y = x`.

**Optimized code:**
```text
x = 6
y = x
```
If `x` is used only by `y`, **copy propagation** + dead-code elimination can further give `y = 6` (with `x` removed if unused elsewhere).

---

#### Q.4 A function `sum(x,y)` uses two parameters and one local variable. Draw a simple activation record layout and label its components.
**Solution:**
```text
+-----------------------------+  <- high address
|  Actual parameter  x        |
|  Actual parameter  y        |
+-----------------------------+
|  Returned value             |  <- result of sum
+-----------------------------+
|  Control link               |  <- pointer to caller's frame
+-----------------------------+
|  Saved machine status       |  <- return address, saved registers
+-----------------------------+
|  Local variable (e.g. s)    |  <- s = x + y
+-----------------------------+
|  Temporaries                |
+-----------------------------+  <- low address (stack top)
```
On calling `sum(x,y)`, this record is pushed; on `return`, the returned value is placed in the slot and the record is popped (control link restores the caller).

---

#### Q.5 Identify which intermediate code (postfix / DAG / TAC) suits control structures best.
**Answer:**  
**Three-Address Code (TAC)** best suits control structures. Reasons:

- Control structures (`if`, `while`, `for`, `switch`) need **explicit jumps and labels**. TAC provides `goto`, conditional `if x relop y goto L`, and labels, mapping cleanly onto branches.
- **Postfix (reverse Polish)** is a linear form good for expression evaluation on a stack, but it has **no natural way to express jumps/labels**, so control flow is awkward.
- A **DAG** captures data dependencies and common sub-expressions **within a single basic block**, but it does **not represent flow of control** across blocks.

Thus, **TAC is preferred for control structures**, while DAG is best for local optimization and postfix for stack-based expression evaluation.

---

#### Q.6 Analyze how a DAG improves code optimization in basic blocks.
**Answer:**  
A **DAG** represents a basic block with operations as interior nodes and operands/leaves shared, enabling several local optimizations:

1. **Common sub-expression elimination:** identical expressions map to the **same node**, so a value is computed once and reused — fewer instructions.
2. **Dead-code elimination:** nodes whose values are **never used** (no attached live variable and not referenced) can be removed.
3. **Constant folding:** if both operands of a node are constants, the node is replaced by the computed constant.
4. **Reordering / fewer temporaries:** the DAG shows dependencies, allowing reordering and reuse of registers/temporaries during code generation.
5. **Detecting which names are live on exit** to generate efficient stores.

**Example:** for `t1=a+b; t2=a+b; t3=t1*t2`, the two `a+b` collapse to one node, so `a+b` is computed once. Thus the DAG **reduces redundant computation and instruction count**, improving the generated code.

---

#### Q.7 Given the regular expression `a(b|c)*`, construct a Deterministic Finite Automaton (DFA) to recognize it.
**Solution:**  
Language: strings that start with `a`, followed by any number of `b`s and `c`s.

**States:** `q0` (start), `q1` (accepting — after seeing `a` and then any `b`/`c`), `qd` (dead).

**Transition table:**

| State | on `a` | on `b` | on `c` | Accepting? |
| :---: | :---: | :---: | :---: | :---: |
| → q0 | q1 | qd | qd | No |
| q1 | qd | q1 | q1 | **Yes** |
| qd | qd | qd | qd | No |

**Diagram:**
```text
        a            b, c
   q0 -----> (q1) <-------,
   |          |___________|
   | b,c      |
   v          | a
   qd <-------+
   (dead; b,c,a all stay in qd)
```
A string is accepted iff it ends in **q1**: it must begin with `a`, then zero or more of `b`/`c`. (Accepts `a`, `ab`, `ac`, `abc`, `acbbc`, …; rejects `ε`, `b`, `aa`.)

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Design a symbol table structure for a block-structured language supporting: (a) Nested functions, (b) Two types of variables (local and global), (c) Parameter passing by value and reference.
**Answer:**  
For a block-structured language, use a **stack of hash tables (scope stack)** — one symbol table per scope, linked to its enclosing scope.

**Structure of each entry:**

| Field | Description |
| :--- | :--- |
| `name` | identifier name |
| `kind` | variable / parameter / function |
| `type` | data type (int, float, …) |
| `scope_level` | nesting depth |
| `storage_class` | **global** or **local** |
| `param_mode` | **by-value** or **by-reference** (for parameters) |
| `offset` | address within activation record |
| `enclosing` | pointer to parent scope table |

**(a) Nested functions:** each function opens a **new table** whose parent pointer links to the enclosing function's table. Lookup searches the current table, then follows parent pointers outward (static scoping), modeling access/static links.

```text
Global scope table
   |-- global vars (g1, g2 : storage=global)
   |-- function outer  --> table_outer
                             |-- local vars (storage=local)
                             |-- parameters (mode=value/ref)
                             |-- function inner --> table_inner
                                                      |-- local vars
                                                      |-- parameters
```

**(b) Local vs global variables:** the `storage_class` field marks each entry; globals live in the top (global) table (static allocation), locals live in a function's table (stack allocation).

**(c) Parameter passing:** the `param_mode` field records **value** (store a copy; `offset` holds the value slot) or **reference** (store an address; `offset` holds a pointer slot). The code generator uses this field to decide copy-in vs. address dereference.

**On scope entry** a new table is pushed; **on exit** it is popped, so names fall out of scope correctly.

---

#### Q.2 Given: `a=b+c; d=a+e; b=b+c; if(b>d) a=b-d;` — (a) Draw the basic blocks and construct the CFG. (b) Represent the optimized code using a DAG.
**Solution:**

**(a) Basic blocks and CFG:**  
The `if` creates a branch. Leaders: first statement, and the statement after the condition / its target.

```text
B1:
    a = b + c
    d = a + e
    b = b + c
    if b > d goto B2 else goto B3

B2:
    a = b - d

B3: (exit / fall-through)
```

**CFG:**
```text
        [B1]
        /   \
   true/     \false
      v       v
    [B2]---->[B3]
```

**(b) DAG for block B1** (`a=b+c; d=a+e; b=b+c`):  
Let `b0`, `c0`, `e0` be the initial values.

- `a = b0 + c0` → node `n1 = (+, b0, c0)`, label `a`.
- `d = a + e0` → node `n2 = (+, n1, e0)`, label `d`.
- `b = b0 + c0` → **same operands as `n1`** (common sub-expression) → reuse `n1`, attach label `b`. So `n1` has labels **{a, b}**.

```text
           (+){d}
          /     \
   (+){a, b}     e0
     /   \
   b0     c0
```

**Optimized code from the DAG:**
```text
a = b + c
d = a + e
b = a          (b ≡ a, common sub-expression reused)
```
The second `b+c` is eliminated. The condition `b > d` then uses `b` (= old `a`).

---

#### Q.3 Translate the following into Three Address Code, Quadruples, and Triples: `if(a<b) x=y+z; else x=y-z;`.
**Solution:**

**Three-Address Code (with labels):**
```text
        if a < b goto L1
        goto L2
L1:     t1 = y + z
        x  = t1
        goto L3
L2:     t2 = y - z
        x  = t2
L3:     ...
```

**Quadruples** (`op, arg1, arg2, result`):

| # | op | arg1 | arg2 | result |
| :---: | :---: | :---: | :---: | :---: |
| (0) | `if<` | a | b | (3) |
| (1) | `goto` | | | (7) |
| (2) | `+` | y | z | t1 |
| (3) | `=` | t1 | | x |
| (4) | `goto` | | | (9) |
| (5) | `-` | y | z | t2 |
| (6) | `=` | t2 | | x |

*(Target indices refer to quadruple numbers; `(0)` branches to the true part, `(1)` to the else part.)*

**Triples** (results referenced by instruction index):

| # | op | arg1 | arg2 |
| :---: | :---: | :---: | :---: |
| (0) | `if<` | a | b |
| (1) | `jmp` | | (5) |
| (2) | `+` | y | z |
| (3) | `=` | x | (2) |
| (4) | `jmp` | | (7) |
| (5) | `-` | y | z |
| (6) | `=` | x | (5) |

*(Instruction (0) tests `a<b`; if true, control continues to (2), else jumps per (1) to (5).)*

---

#### Q.4 Given grammar `S → aSb | ε`: (a) Check whether it is ambiguous. (b) Construct the parse tree for "aabb". (c) Convert to an equivalent LL(1) grammar if needed and build the predictive parsing table.
**Solution:**

**(a) Ambiguity:**  
The grammar generates `{ aⁿbⁿ | n ≥ 0 }`. Each string has a **unique leftmost derivation** (the number of `a`s forces the nesting; `ε` is used exactly once at the center). Since no string has two distinct parse trees, the grammar is **unambiguous**.

**(b) Parse tree for "aabb"** (`S → aSb → a(aSb)b → a a (ε) b b`):
```text
        S
      / | \
     a  S  b
      / | \
     a  S  b
        |
        ε
```

**(c) LL(1) check and predictive table:**  
The grammar is already non-left-recursive and left-factored, so it can be used directly.

**FIRST / FOLLOW:**

$$
\text{FIRST}(S) = \{a, \varepsilon\}, \qquad \text{FOLLOW}(S) = \{b, \$\}
$$

- `S → aSb` goes under FIRST = `{a}`.
- `S → ε` goes under FOLLOW(S) = `{b, $}`.

**Predictive parsing table:**

| Non-terminal | `a` | `b` | `$` |
| :---: | :--- | :--- | :--- |
| **S** | $S \to aSb$ | $S \to \varepsilon$ | $S \to \varepsilon$ |

No cell has two entries, so the grammar is **LL(1)**. (Parse of `aabb`: `S→aSb`, `S→aSb`, `S→ε`, match `bb$` — accepted.)

---

#### Q.5 Design a symbol table structure to store entries for a function having: (a) Two parameters, (b) One global variable, (c) Two local variables.
**Answer:**  
Use a symbol table where each row is an **identifier entry** with fields `name, kind, type, storage, offset`. The function's scope table links to the global table.

**Global symbol table:**

| name | kind | type | storage | offset |
| :--- | :--- | :--- | :--- | :---: |
| `g1` | variable | int | **global** (static) | 0 |
| `func` | function | int | — | — |

**Local symbol table for `func` (two params + two locals):**

| name | kind | type | storage | param_mode | offset |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `p1` | parameter | int | stack | by-value | +8 |
| `p2` | parameter | int | stack | by-reference | +12 |
| `L1` | variable | int | **local** (stack) | — | −4 |
| `L2` | variable | float | **local** (stack) | — | −8 |

**Design notes:**
- Parameters and locals are allocated in the function's **activation record** (stack), referenced by **offset** from the frame pointer (positive for params, negative for locals, by convention).
- The **global variable** is in the global table, allocated **statically** (fixed address).
- Lookup first searches the local table; unresolved names are searched in the enclosing/global table (static scope chain).
- Each entry also carries `type` for semantic checks and `param_mode` to drive value vs. reference passing.

---

## Paper 3: B.Tech. V-Sem (Main/Back) Exam 2024 (`5E1752`)

- **Course / Subject:** `5AID4-02` Compiler Design (AI & Data Science) (`CS, IT, AID, CAI, CDS, CIT, CCS`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is a Cross Compiler? Give an example.
**Answer:**  
A **cross compiler** runs on one machine (host) but **generates executable code for a different machine/platform (target)**. *Example:* a compiler running on an x86 PC that produces ARM code for an embedded/mobile device (e.g., GCC cross-compiling for ARM).

---

#### Q.2 Write four differences between Compiler and Interpreter.
**Answer:**

| Compiler | Interpreter |
| :--- | :--- |
| Translates the whole program at once | Translates/executes line by line |
| Generates target (object) code | No object code produced |
| Execution is faster | Execution is slower |
| Reports all errors after scanning | Reports errors one at a time |

---

#### Q.3 What are the disadvantages of operator precedence parsing?
**Answer:**  
1. Handles **only a small class of grammars** (operator grammars; no two adjacent non-terminals, no ε-productions).  
2. Cannot handle the **unary minus** easily (same token as binary minus).  
3. May **accept incorrect strings** without reporting errors, and is hard to use for general programming-language grammars.

---

#### Q.4 What are the data structures used in a symbol table?
**Answer:**  
Common symbol-table implementations: **linear list (array/linked list)**, **sorted/ordered list (binary search)**, **hash table** (most common, fastest average lookup), and **search trees / binary search trees**.

---

#### Q.5 What are the limitations of stack allocation?
**Answer:**  
1. Data **cannot outlive the procedure** that created it (local values are lost on return).  
2. Cannot support **dynamic data structures** whose size/lifetime is unknown at call time (needs the heap).  
3. Memory is strictly **LIFO**, so arbitrary allocation/deallocation order is impossible.

---

#### Q.6 Write two important points about heap management.
**Answer:**  
1. The heap allows **dynamic allocation/deallocation in any order**, for data that outlives its creating procedure.  
2. It requires a **memory manager / garbage collector** to reclaim free space and avoid **fragmentation and memory leaks**.

---

#### Q.7 What is a translator? Write down the steps to execute a program.
**Answer:**  
A **translator** converts a program written in one language into another (e.g., compiler, interpreter, assembler). **Steps:** (1) write source → (2) **compile** (produce object code) → (3) **link** with libraries (executable) → (4) **load** into memory → (5) **execute**.

---

#### Q.8 What are the various attributes of a Symbol Table?
**Answer:**  
Attributes stored per identifier: **name**, **type** (data type), **scope/visibility**, **storage class**, **size**, **memory address/offset**, **dimensions** (for arrays), and **parameter information** (for functions).

---

#### Q.9 What are the benefits of intermediate code generation?
**Answer:**  
1. **Machine independence** — retargeting needs only a new back end.  
2. Enables **machine-independent optimization**.  
3. Simplifies the compiler via a clean **front-end/back-end separation**, and the same front end serves many target machines.

---

#### Q.10 Define Pre-processor. What are the functions of a Pre-processor?
**Answer:**  
A **preprocessor** processes source before compilation. **Functions:** **macro expansion**, **file inclusion** (`#include`), **conditional compilation** (`#ifdef`), and **rational/language augmentation** (adding constructs).

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 What is a Compiler? Explain the different phases of a compiler.
**Answer:**  
A **compiler** is a program that translates a complete high-level source program into equivalent target (machine) code, reporting errors. It has an **analysis (front end)** and **synthesis (back end)** part, divided into six phases:

```text
Source → [Lexical Analyzer] → tokens
       → [Syntax Analyzer]  → syntax tree
       → [Semantic Analyzer]→ annotated tree
       → [Intermediate Code Gen] → TAC
       → [Code Optimizer]   → optimized TAC
       → [Code Generator]   → target code
   (Symbol Table & Error Handler interact with all phases)
```

1. **Lexical analysis:** groups characters into tokens; removes whitespace/comments.
2. **Syntax analysis (parsing):** checks grammar, builds the parse/syntax tree.
3. **Semantic analysis:** type checking, scope checks, coercions.
4. **Intermediate code generation:** produces machine-independent code (e.g., three-address code).
5. **Code optimization:** improves the intermediate code (faster/smaller).
6. **Code generation:** produces target machine/assembly code with register allocation.

The **symbol table** and **error handler** are shared across all phases.

---

#### Q.2 What is meant by Peephole optimization? What are its characteristics?
**Answer:**  
**Peephole optimization** is a local, machine-dependent optimization that slides a **small window ("peephole") of a few adjacent target instructions** and replaces them with a shorter or faster equivalent sequence.

**Characteristics / techniques:**
1. **Redundant load/store elimination** — remove `STORE x; LOAD x` pairs.
2. **Dead-code elimination** — remove instructions whose results are unused.
3. **Constant folding** — evaluate constant expressions at compile time.
4. **Strength reduction** — `x*2` → `x+x` or a shift.
5. **Flow-of-control optimization** — eliminate jumps to jumps (`goto L1` where `L1: goto L2` → `goto L2`).
6. **Algebraic simplification** — remove `x+0`, `x*1`.

It is simple, applied repeatedly until no further improvement, and works on a **small set of instructions at a time**.

---

#### Q.3 Define passes of a compiler. Which factors decide the number of passes for a compiler?
**Answer:**  
A **pass** is **one complete scan over the entire source (or intermediate) program**. A compiler may be **single-pass** (one scan) or **multi-pass** (several scans, each phase or group of phases reading the previous output).

**Factors deciding the number of passes:**
1. **Memory availability** — limited memory favors fewer things in memory, pushing toward multi-pass.
2. **Language features** — forward references (use before declaration) require an extra pass.
3. **Degree of optimization desired** — more optimization needs more passes.
4. **Compilation speed vs. code quality trade-off** — single-pass is faster to compile; multi-pass produces better code.
5. **Target machine / grouping of phases** — how phases are combined.

**Single-pass** compilers are fast but limited; **multi-pass** compilers are more flexible and optimize better.

---

#### Q.4 What is the role of Parsing? Explain the different types of parsing.
**Answer:**  
**Parsing (syntax analysis)** takes the token stream from the lexer and verifies it conforms to the grammar, **building a parse/syntax tree** and reporting syntax errors. It provides the structure that drives semantic analysis and code generation.

**Types of parsing:**

```text
                 Parsing
                /        \
          Top-down     Bottom-up
          /     \          |
  Backtracking  Predictive   Shift-Reduce (LR family)
                (LL(1),      |-- Operator precedence
             recursive       |-- SLR
              descent)       |-- LALR
                             |-- Canonical LR
```

1. **Top-down parsing:** builds the tree from the **start symbol to the leaves** (leftmost derivation).
   - **With backtracking:** tries alternatives (slow).
   - **Predictive / LL(1):** no backtracking, uses FIRST/FOLLOW table; recursive-descent is a hand-written form.
2. **Bottom-up parsing:** builds the tree from **leaves to the root** (rightmost derivation in reverse), using **shift-reduce**: operator-precedence, **SLR**, **LALR**, and **Canonical LR** — each handling progressively larger grammar classes.

---

#### Q.5 Write short notes on any two: (a) YACC, (b) Bootstrapping, (c) LEX Compiler.
**Answer:** *(Writing on all three for completeness.)*

**(a) YACC (Yet Another Compiler-Compiler):**  
YACC is a **parser generator** that takes a **context-free grammar with semantic actions** and produces a **bottom-up LALR(1) parser** in C. A specification has three parts (declarations, translation rules, supporting C code) separated by `%%`. Each rule may carry an action using `$$`, `$1`, `$2` … to compute attributes. YACC is typically paired with LEX (LEX supplies tokens via `yylex()`, YACC drives parsing via `yyparse()`).

**(b) Bootstrapping:**  
Bootstrapping is building a compiler **in the language it compiles**, starting from a small core compiler and using **T-diagrams** (Source → Target, in Implementation). A simple compiler compiles a fuller compiler written in the same language, yielding a self-hosting compiler; it is also used to produce **cross-compilers**.

**(c) LEX Compiler:**  
LEX is a **lexical-analyzer generator**. From a specification of **regular expressions with actions** (three sections separated by `%%`), LEX produces a C routine `yylex()` that scans input and returns tokens. Internally it builds an **NFA from the regular expressions, converts it to a DFA**, and emits table-driven scanning code. LEX output feeds the parser (often YACC).

---

#### Q.6 Write short notes on any four: (a) Synthesized attributes, (b) Inherited attributes, (c) Dependency graph, (d) Evaluation order, (e) Directed Acyclic Graph (DAG).
**Answer:** *(Notes on all five.)*

**(a) Synthesized attributes:**  
An attribute of a node computed from the attribute values of its **children** (and itself). They flow **bottom-up**. A grammar using only synthesized attributes is **S-attributed** and can be evaluated during bottom-up (LR) parsing. *Example:* in `E → E1 + T`, `E.val = E1.val + T.val`.

**(b) Inherited attributes:**  
An attribute computed from the attribute values of a node's **parent and/or siblings**. They flow **top-down / left-to-right**. *Example:* in `D → T L`, `L.type = T.type` passes the type down to the list of identifiers.

**(c) Dependency graph:**  
A directed graph showing **dependencies among attribute instances** in a parse tree: an edge `a → b` means attribute `b` is computed using `a`. It determines a valid order of attribute evaluation; it must be **acyclic** for evaluation to be possible.

**(d) Evaluation order:**  
A **topological sort** of the dependency graph gives a legal order to evaluate attributes (every attribute computed after the ones it depends on). S-attributed → bottom-up order; L-attributed → single left-to-right depth-first order.

**(e) Directed Acyclic Graph (DAG):**  
A DAG represents a basic block / expression with **shared nodes for common sub-expressions** and no cycles. It exposes redundancy for **common-sub-expression elimination, dead-code elimination, and efficient code generation**.

---

#### Q.7 How does storage organization work by the compiler for an executable program? Explain in detail.
**Answer:**  
The compiler partitions the target program's run-time memory into distinct **logical areas**:

```text
+-----------------------+  high address
|        Stack          |  (grows downward)
|          |            |
|          v            |
|                       |
|          ^            |
|          |            |
|         Heap          |  (grows upward)
+-----------------------+
|    Static / Global    |
+-----------------------+
|       Code (text)     |
+-----------------------+  low address
```

1. **Code (text) area:** holds the **generated target instructions**. Its size is fixed at compile time and it is usually read-only.
2. **Static / global area:** stores **global and static variables and constants** whose size and address are known at compile time (static allocation).
3. **Stack (control stack):** holds **activation records** for procedure calls — parameters, locals, return address, saved registers, control/access links. Pushed on call, popped on return; supports **recursion**.
4. **Heap:** holds **dynamically allocated data** (`new`/`malloc`) whose lifetime is not tied to procedure calls, managed by a memory manager / garbage collector.

The **stack and heap grow toward each other** from opposite ends of the free space so each can use memory the other has not claimed. The compiler decides which area each name uses based on its **scope, lifetime, and storage class**, and generates addresses accordingly (fixed for static, frame-relative offsets for stack, pointers for heap).

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 (a) What are the issues in the design of a Code Generator? Explain in detail with an example. [7] (b) Show that the grammar `S → 0S1 | SS | ε` is ambiguous. [3]
**Answer:**

**(a) Issues in the design of a code generator:**

1. **Input to the code generator:** the intermediate representation (TAC, trees, DAG) plus symbol-table info; assumes earlier phases produced error-free input.
2. **Target program (output form):** absolute machine code, relocatable code, or assembly — each a design trade-off.
3. **Instruction selection:** choose target instructions that implement each IR operation **efficiently** (cost, speed). *Example:* `a = a + 1` → use `INC a` (one instruction) instead of `LD`, `ADD #1`, `ST`.
4. **Register allocation and assignment:** decide **which values live in registers** (allocation) and **in which register** (assignment); good use of a limited register set greatly affects speed. This is NP-hard in general.
5. **Evaluation order:** the order of computing operations affects the number of registers/temporaries needed; a good order minimizes spills.
6. **Approach / target machine details:** addressing modes, instruction costs, and machine idioms must be exploited.

*Example — generating code for `d = (a - b) + (a - c) + (a - c)`:*
```text
t = a - b
u = a - c
v = t + u
d = v + u
```
A good generator reuses the computed `u = a - c` (common sub-expression) in a register, and picks cheap instructions, e.g.:
```text
LD  R0, a
SUB R0, R0, b     ; R0 = a - b
LD  R1, a
SUB R1, R1, c     ; R1 = a - c  (reused)
ADD R0, R0, R1    ; R0 = (a-b)+(a-c)
ADD R0, R0, R1    ; R0 += (a-c)
ST  d, R0
```

**(b) Showing `S → 0S1 | SS | ε` is ambiguous:**  
A grammar is ambiguous if some string has **two distinct parse trees** (or leftmost derivations). Consider the string `0S1`-derived `ε`'s giving e.g. `01`... more clearly use the empty-producing `SS`. Take the string `0101`:

**Derivation 1** (treat as two concatenated `01`s via `S → SS`):
```text
S → S S → 0S1 S → 01 S → 01 0S1 → 01 01
```
**Derivation 2** (treat as nested, but also reachable differently via SS on the other side):
```text
S → S S → S 0S1 → 0S1 0S1 → 01 01
```
These are **two different leftmost derivations** (and two different parse trees) for the same string `0101`. Even the empty string has multiple derivations: `S → ε` and `S → SS → εS → εε`. Hence the grammar is **ambiguous**. $\blacksquare$

---

#### Q.2 (a) Show that the grammar `S → Aa | bAc | Bc | bBa`, `A → d`, `B → d` is LR(1) but not LALR(1). [6] (b) Write the comparison among SLR Parser, LALR Parser and Canonical LR Parser. [4]
**Answer:**

**(a) LR(1) but not LALR(1):**  
This is the classic grammar demonstrating the gap. Consider the strings generated: `Aa` (= `da`), `bAc` (= `bdc`), `Bc` (= `dc`), `bBa` (= `bda`). After reading a `d`, the parser must decide whether `d` reduces to `A` or to `B`.

**Canonical LR(1) items** — after seeing `d` there are **two distinct states** depending on context:

- In the context of `S → A·a` / `S → B·c` (no leading `b`): the item set is
  ```text
  A → d· , {a}
  B → d· , {c}
  ```
  Lookaheads `a` (reduce to A) and `c` (reduce to B) are **disjoint — no conflict**.

- In the context after `b` (`S → bA·c` / `S → bB·a`): the item set is
  ```text
  A → d· , {c}
  B → d· , {a}
  ```
  Lookaheads `c` (reduce to A) and `a` (reduce to B) are again **disjoint — no conflict**.

So the **canonical LR(1) parser has no conflicts** → the grammar is **LR(1)**.

**LALR(1) merging:** both states have the **same LR(0) core** `{A → d·, B → d·}`. LALR merges them, **unioning the lookaheads**:
```text
A → d· , {a, c}
B → d· , {a, c}
```
Now on lookahead `a`: both `A → d` and `B → d` can reduce → **reduce/reduce conflict**. Likewise on `c`. Hence the merged state has conflicts → the grammar is **not LALR(1)**.

**Conclusion:** the grammar is **LR(1) but not LALR(1)** — LALR's state-merging introduced a reduce/reduce conflict. $\blacksquare$

**(b) Comparison of SLR, LALR, and Canonical LR:**

| Feature | SLR(1) | LALR(1) | Canonical LR(1) |
| :--- | :--- | :--- | :--- |
| Item type | LR(0) items | LR(1) items (merged) | LR(1) items |
| Lookahead for reduce | FOLLOW set | merged lookaheads | exact lookahead per state |
| Number of states | fewest | **same as SLR** (small) | most (largest) |
| Grammar class (power) | smallest | medium | **largest** |
| Table size | small | small | large |
| Conflicts | most likely | may introduce R/R on merge | fewest |
| Usage | simple grammars | **most practical (YACC/Bison)** | theoretically strongest |

**Relationship:** `SLR(1) ⊂ LALR(1) ⊂ Canonical LR(1)` in grammar-handling power. LALR is the practical compromise (power close to LR(1) with SLR-sized tables).

---

#### Q.3 Write short notes on any four: (a) Ambiguity (with example), (b) Recursive Descent Parser, (c) Predictive LL(1) parser (working), (d) Handle pruning, (e) Operator Precedence Parser.
**Answer:** *(Notes on all five.)*

**(a) Ambiguity:**  
A grammar is **ambiguous** if some sentence has **more than one parse tree / leftmost derivation**. *Example:* `E → E + E | E * E | id`. The string `id + id * id` has two trees (one grouping `+` first, one grouping `*` first), giving different meanings. Ambiguity is removed by rewriting the grammar with **precedence and associativity** rules.

**(b) Recursive Descent Parser:**  
A **top-down** parser with one (mutually) recursive procedure per non-terminal. Each procedure tries the productions of its non-terminal, matching terminals and calling other procedures. The simple form may need **backtracking**; a **predictive** recursive-descent parser (LL(1)) avoids it using one-token lookahead. It cannot handle **left recursion** (infinite recursion), which must be eliminated first.

**(c) Predictive LL(1) parser (working):**  
A **table-driven top-down** parser. It uses a **stack** (start symbol + `$`), the **input** (ends with `$`), and an **LL(1) parsing table** built from FIRST/FOLLOW. Working loop: compare the stack top `X` with current input `a`:
- If `X = a` (terminal) → **match**, pop, advance input.
- If `X` is a non-terminal → consult `M[X, a]`: if it holds `X → Y1Y2…Yk`, pop `X` and push `Yk…Y1`.
- If the entry is blank → **syntax error**.
Accept when both stack and input reach `$`.

**(d) Handle pruning:**  
In **bottom-up parsing**, a **handle** is a substring matching the right side of a production whose reduction represents one step of a **rightmost derivation in reverse**. **Handle pruning** is repeatedly **locating the handle and reducing it** to the left-side non-terminal, until the start symbol is reached. It is the basis of shift-reduce parsing.

**(e) Operator Precedence Parser:**  
A **bottom-up** parser for **operator grammars** using precedence relations ($\lessdot, \doteq, \gtrdot$) between terminals (or precedence functions `f`, `g`). It finds the handle between the last $\lessdot$ and the next $\gtrdot$ and reduces. Simple and fast but limited to operator grammars; cannot handle unary minus or two adjacent non-terminals well.

---

#### Q.4 Explain with a suitable example: (a) Loop-invariant code motion, (b) Dead-code elimination.
**Answer:**

**(a) Loop-invariant code motion:**  
A computation inside a loop whose operands **do not change across iterations** is called **loop-invariant**. Moving it **out of the loop (to the preheader)** so it is computed once improves performance.

*Example (before):*
```text
for (i = 0; i < n; i++) {
    x = a + b;      // a, b not modified in loop -> invariant
    c[i] = x * i;
}
```
*After loop-invariant code motion:*
```text
x = a + b;          // moved out; computed once
for (i = 0; i < n; i++) {
    c[i] = x * i;
}
```
`a + b` is now evaluated **once** instead of `n` times.

**(b) Dead-code elimination:**  
**Dead code** is code that computes values **never used** (or that is unreachable). Removing it reduces code size and execution time.

*Example (before):*
```text
x = y + z;      // x is never used again -> dead
a = b + c;
return a;
```
*After dead-code elimination:*
```text
a = b + c;
return a;
```
The assignment to `x` is removed because `x` is never subsequently used. (Unreachable code after an unconditional `return`/`goto` is also dead and removed.)

---

#### Q.5 Solve any three: (a) Eliminate Left recursion from `S → (L) | x`, `L → L,S | S`. (b) Describe Syntax-directed definition and Syntax-directed Translation with an example. (c) Explain S-attributed and L-attributed definitions. (d) Simplify the grammar `S → AB`, `A → a`, `B → b`, `C → d` (remove useless symbols).
**Answer:** *(Solving all four.)*

**(a) Eliminating left recursion:**  
Only `L → L,S | S` is left-recursive (of the form `L → Lα | β` with `α = ,S`, `β = S`). Apply the standard rule `L → βL'`, `L' → αL' | ε`:

```text
S  → ( L ) | x
L  → S L'
L' → , S L' | ε
```
`S` has no left recursion, so it is unchanged. The transformed grammar is **free of left recursion**.

**(b) Syntax-Directed Definition (SDD) and Syntax-Directed Translation (SDT):**  
- An **SDD** is a **context-free grammar together with attributes and semantic rules** attached to productions (rules describe *what* to compute, not *when*).
- An **SDT** embeds **semantic actions** (program fragments, in `{ }`) within the right sides of productions, specifying *where/when* actions execute during parsing.

*Example (evaluating an arithmetic expression):*

| Production | Semantic rule (SDD) |
| :--- | :--- |
| `L → E` | `print(E.val)` |
| `E → E1 + T` | `E.val = E1.val + T.val` |
| `E → T` | `E.val = T.val` |
| `T → T1 * F` | `T.val = T1.val * F.val` |
| `T → F` | `T.val = F.val` |
| `F → ( E )` | `F.val = E.val` |
| `F → digit` | `F.val = digit.lexval` |

As SDT, the action is written inline: `E → E1 + T { E.val = E1.val + T.val }`. For input `3+4*5`, this yields `E.val = 23`.

**(c) S-attributed and L-attributed definitions:**
- **S-attributed definition:** uses **only synthesized attributes** (each node's attribute depends only on its children). It can be evaluated **bottom-up** in a single pass during LR parsing. *Example:* `E → E1 + T { E.val = E1.val + T.val }`.
- **L-attributed definition:** uses **synthesized attributes and restricted inherited attributes**, where each inherited attribute of a grammar symbol on the right side depends only on **attributes of symbols to its left (and the parent's inherited attributes)**. It can be evaluated in **one left-to-right depth-first pass**, suiting top-down parsing. *Example:* `D → T L` with `L.inh = T.type` (type inherited from the left sibling). **Every S-attributed definition is also L-attributed.**

**(d) Simplifying by removing useless symbols:**  
A symbol is **useful** only if it is **(i) generating** (derives a terminal string) and **(ii) reachable** (appears in some derivation from `S`).

Grammar:
```text
S → A B
A → a
B → b
C → d
```
- **Generating symbols:** `A` (→a), `B` (→b), `C` (→d), and `S` (→AB→ab). All are generating.
- **Reachable from S:** `S` reaches `A` and `B` (via `S→AB`). `C` **never appears** on the right side of any production reachable from `S` → **C is unreachable (useless)**.

**Remove `C → d`.** Simplified grammar:
```text
S → A B
A → a
B → b
```
This generates `{ ab }` and contains **no useless symbols**. $\blacksquare$
