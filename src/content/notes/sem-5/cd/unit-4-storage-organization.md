---
title: "Unit 4: Storage Organization & Symbol Tables"
subject: "CD"
semester: 5
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (5IT4-02) Compiler Design Unit 4 notes: Runtime Storage Organization, Storage Allocation Strategies (Static, Stack, Heap), Activation Records, Accessing Local & Non-Local Names (Access Links & Displays), Parameter Passing Mechanisms, and Symbol Table Data Structures."
topics:
  - "Runtime Storage Organization & Allocation Strategies"
  - "Activation Records (Stack Frames)"
  - "Accessing Local & Non-Local Names (Access Links & Displays)"
  - "Parameter Passing Mechanisms"
  - "Symbol Table Organization & Data Structures"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Runtime Storage Organization & Allocation Strategies

A compiler organizes target-program runtime memory into four logical regions:
```text
+-----------------------+  Low Addresses
|   Code (Text) Area    |  (Fixed size, machine instructions)
+-----------------------+
|   Static Data Area    |  (Global variables, static variables, constants)
+-----------------------+
|         Heap          |  (Grows upward: dynamic malloc / new objects)
|          |            |
|          v            |
|          ^            |
|          |            |
|         Stack         |  (Grows downward: Activation Records)
+-----------------------+  High Addresses
```

### Three Storage Allocation Strategies

| Strategy | When Bound | Recursion? | Dynamic Sizing? | Key Characteristics |
| :--- | :--- | :---: | :---: | :--- |
| **Static Allocation** | Compile time | **No** | **No** | Fixed addresses; fast, zero runtime overhead (e.g., Fortran 77). |
| **Stack Allocation** | Procedure call (LIFO) | **Yes** | Limited (`alloca`) | Uses Activation Records on runtime stack; locals freed on return. |
| **Heap Allocation** | Runtime (`malloc`/`new`) | **Yes** | **Yes** | Arbitrary lifetime; needs free-list manager or **Garbage Collection**. |

---

## 2. Activation Records (Stack Frames)

Each live execution of a procedure is called an **activation** (modeled by an **Activation Tree**). Its runtime data is stored in an **Activation Record** on the stack:

1. **Returned Value**: Space for value returned to the caller.
2. **Actual Parameters**: Arguments passed by the caller.
3. **Control Link (Dynamic Link)**: Pointer to the **caller's** activation record (restores Frame Pointer on return).
4. **Access Link (Static Link)**: Pointer to the activation record of the **lexically enclosing** procedure (used for non-local variable access).
5. **Saved Machine Status**: Return address (`PC`) and saved CPU registers.
6. **Local Data & Temporaries**: Local variables and expression evaluation temporaries.

*(**Calling Sequence**: Caller evaluates args, pushes return address & updates Frame Pointer `FP`; **Return Sequence**: Callee places return value, restores saved registers & old `FP`, and jumps back.)*

---

## 3. Accessing Local & Non-Local Names in Block-Structured Languages

- **Local Names**: Stored at fixed compile-time offsets relative to the current Frame Pointer (`FP + offset`) in $O(1)$ time.
- **Non-Local Names** (variables declared in outer enclosing blocks/procedures under **Static/Lexical Scoping**):

### Method 1: Access Links (Static Links)
Each activation record's **Access Link** points to the most recent activation record of its **immediate lexically enclosing** procedure.
- If procedure $p$ at nesting depth $n_p$ references a variable $x$ declared in enclosing procedure $q$ at depth $n_q$ ($n_p > n_q$):
  1. Follow **$n_p - n_q$ access links** up the static chain to reach $q$'s activation record.
  2. Add $x$'s known local offset within $q$.
- **Cost**: $O(n_p - n_q)$ pointer dereferences.

### Method 2: Displays
A **Display** is a global array of pointers `d[0 .. max_depth]`, where `d[i]` always points to the **most recent activation record at nesting depth `i`**.
- To access a variable at nesting depth $n_q$, jump directly to **`d[n_q] + offset`** in **$O(1)$ constant time** (faster than chasing access links; old `d[i]` is saved/restored on procedure entry/exit).

---

## 4. Parameter Passing Mechanisms

| Mechanism | What is Passed | Effect on Caller's Actual Argument | Key Notes |
| :--- | :--- | :--- | :--- |
| **Call by Value** | Copy of R-value (value) | **No effect** | Safest default (C, Java primitives). |
| **Call by Reference** | L-value (**memory address**) | **Modified directly** | Efficient for large structs; C++ `&`, Fortran. |
| **Call by Copy-Restore** *(Value-Result)* | Copy in at call; copy back at return | Updated **on return** | Differs from Call by Reference when **aliasing** occurs. |
| **Call by Name** | Textual substitution / **Thunk** | Re-evaluated in caller's scope on every use | Used in ALGOL 60 (**Jensen's Device**). |

---

## 5. Symbol Table Organization & Data Structures

The **Symbol Table** is a compile-time data structure shared across all compiler phases, storing each identifier's **lexeme, data type, scope/nesting level, storage offset, and parameter signatures**.

### Data Structures Used in Symbol Tables

| Data Structure | Lookup / Insert Time | Pros & Cons |
| :--- | :---: | :--- |
| **Unordered / Ordered List** | $O(n)$ | Simplest to implement; too slow for large programs. |
| **Binary Search Tree (BST)** | $O(\log n)$ avg, $O(n)$ worst | Balanced trees (AVL/RB) guarantee $O(\log n)$ worst-case. |
| **Hash Table with Chaining** *(Standard)* | **$O(1)$ average** | Fastest lookup/insert; uses hash function on identifier name. |

### Handling Nested Scopes in Symbol Tables
- **Block-Structured Scopes**: Maintain a **stack of per-scope hash tables** (push on `{`, pop on `}`), or a single hash table where new declarations are prepended to the bucket chain with their **scope level** and deleted upon scope exit.
- **String Pool**: Store long identifier strings in a separate contiguous character array and keep `(index, length)` pointers in the symbol table to save space.
