---
title: "Unit 3: Syntax-Directed Definitions & Intermediate Code"
subject: "CD"
semester: 5
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (5IT4-02) Compiler Design Unit 3 notes: Syntax-Directed Definitions (S-Attributed & L-Attributed), Top-Down Translation, Syntax Trees & DAGs, Postfix & Three-Address Code (TAC), Quadruples, Triples & Indirect Triples, and Boolean Expressions & Control Structures (Backpatching)."
topics:
  - "Syntax-Directed Definitions: S-Attributed & L-Attributed"
  - "Top-Down Translation & Syntax Tree Construction"
  - "Intermediate Code: Postfix, DAG & Three-Address Code (TAC)"
  - "Representing TAC: Quadruples, Triples & Indirect Triples"
  - "Boolean Expressions, Control Structures & Backpatching"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Syntax-Directed Definitions (SDD)

A **Syntax-Directed Definition (SDD)** associates CFG grammar symbols with **attributes** and productions with **semantic rules**. A parse tree showing attribute values at every node is an **Annotated Parse Tree**.

- **Synthesized Attribute**: Computed solely from the attribute values of its **children** (and itself) in the parse tree.
- **Inherited Attribute**: Computed from the attribute values of its **parent** and/or **siblings** (and itself).

### S-Attributed vs. L-Attributed Definitions

| Property | S-Attributed Definition | L-Attributed Definition |
| :--- | :--- | :--- |
| **Allowed Attributes** | **Only Synthesized** attributes | Synthesized + **restricted Inherited** attributes |
| **Dependency Rule** | Bottom-up only (children $\to$ parent) | Inherited attribute of $X_j$ in $A \to X_1 \dots X_n$ depends **only** on $A$'s inherited attrs and left siblings $X_1 \dots X_{j-1}$ |
| **Evaluation Order** | **Bottom-up** (Post-order / LR parser stack) | Single **Left-to-right Depth-First** traversal |
| **Inclusion** | Every S-attributed SDD is L-attributed | Strictly more general ($\text{S-Attr} \subset \text{L-Attr}$) |

### Top-Down Translation
L-attributed SDDs can be translated directly during **top-down (LL / Recursive Descent)** parsing:
- Each non-terminal $A$ becomes a function taking its **inherited attributes as parameters** and returning its **synthesized attributes**.
- Embedded **Syntax-Directed Translation (SDT)** actions `{ ... }` placed before $X_j$ execute after $X_1 \dots X_{j-1}$ are parsed. *(If left recursion is eliminated, e.g., $T \to F T'$, inherited attributes `T'.inh` pass values rightward.)*

---

## 2. Construction of Syntax Trees & DAGs

### Abstract Syntax Tree (AST) Construction
Uses three helper functions (`mknode`, `mkleaf`):
- `mknode(op, left, right)`: Creates an operator node with two children.
- `mkleaf(id, entry)`: Creates an identifier leaf pointing to its symbol-table entry.
- `mkleaf(num, val)`: Creates a numeric constant leaf.
*(Example: For $E \to E_1 + T$, rule is `E.node = mknode('+', E1.node, T.node)`.)*

### Directed Acyclic Graph (DAG)
A **DAG** represents expressions like an AST, except **identical subexpressions are shared** (created once and pointed to by multiple parents) using a value-number / hash lookup before allocating a new node.
- *Example*: For `a + a * (b - c) + (b - c) * d`, the leaf nodes `a, b, c, d` and the subexpression `b - c` are each created **only once**, exposing common subexpressions for optimization.

---

## 3. Intermediate Code Forms: Postfix & Three-Address Code (TAC)

Intermediate code decouples the machine-independent front-end from the machine-dependent back-end.
1. **Postfix (Reverse Polish) Notation**: Operators appear immediately after their operands (no parentheses needed).
   - *Example*: `(a + b) * (c - d)` $\implies$ `a b + c d - *`.
2. **Three-Address Code (TAC)**: Linearized instructions with **at most one operator** on the RHS (`x = y op z`). Common instruction types:
   - Binary/Unary: `x = y op z`, `x = op y`
   - Copy: `x = y`
   - Unconditional / Conditional Jump: `goto L`, `if x relop y goto L`
   - Indexed / Pointer: `x = y[i]`, `x = &y`, `x = *y`, `*x = y`
   - Procedure Call: `param x`, `call p, n`, `return y`

### Representing TAC: Quadruples, Triples & Indirect Triples
**Example**: `a = b * -c + b * -c`
```text
(0) t1 = uminus c
(1) t2 = b * t1
(2) t3 = uminus c
(3) t4 = b * t3
(4) t5 = t2 + t4
(5) a  = t5
```

| Index | Quadruple `(op, arg1, arg2, result)` | Triple `(op, arg1, arg2)` |
| :---: | :--- | :--- |
| `(0)` | `(uminus, c, —, t1)` | `(uminus, c, —)` |
| `(1)` | `(*, b, t1, t2)` | `(*, b, (0))` |
| `(2)` | `(uminus, c, —, t3)` | `(uminus, c, —)` |
| `(3)` | `(*, b, t3, t4)` | `(*, b, (2))` |
| `(4)` | `(+, t2, t4, t5)` | `(+, (1), (3))` |
| `(5)` | `(=, t5, —, a)` | `(assign, a, (4))` |

- **Quadruples**: Explicit `result` field; **easy to reorder** during optimization, requires temporary names.
- **Triples**: Omits `result` (uses instruction index `(0), (1)` instead); saves memory, **hard to move instructions** because indices shift.
- **Indirect Triples**: Uses a separate **statement pointer array** `[0, 1, 2, ...]` pointing to triples — combines space savings with easy code reordering.

---

## 4. Boolean Expressions, Control Structures & Backpatching

### Boolean Expressions
1. **Numerical Representation**: `true` $= 1$, `false` $= 0$; evaluates all subexpressions eagerly.
2. **Flow-of-Control (Short-Circuit) Evaluation**: Translates boolean expressions (`B1 && B2`, `B1 || B2`, `!B1`) directly into conditional jumps using **`B.true`** and **`B.false`** labels (e.g., for `a < b`: `if a < b goto B.true; goto B.false`).

### TAC for Control Structures
- **`if (B) S1 else S2`**:
  ```text
        [code for B: if true goto B.true, else goto B.false]
  B.true:  [code for S1]
           goto S.next
  B.false: [code for S2]
  S.next:
  ```
- **`while (B) S1`**:
  ```text
  begin:   [code for B: true -> B.true, false -> S.next]
  B.true:  [code for S1]
           goto begin
  S.next:
  ```

### Backpatching
In a **single-pass** translation, target jump addresses are often unknown when the jump instruction is emitted. **Backpatching** solves this by maintaining lists of incomplete jump instruction indices:
- **`makelist(i)`**: Creates a new list containing only instruction index `i`.
- **`merge(p1, p2)`**: Concatenates two lists `p1` and `p2`.
- **`backpatch(p, addr)`**: Inserts target address `addr` into every jump instruction in list `p`.
- For `B -> B1 || M B2`: `backpatch(B1.falselist, M.quad)`, `B.truelist = merge(B1.truelist, B2.truelist)`, `B.falselist = B2.falselist`.
