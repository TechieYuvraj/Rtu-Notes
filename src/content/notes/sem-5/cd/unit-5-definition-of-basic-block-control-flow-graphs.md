---
title: "Unit 5: Basic Blocks, Control Flow Graphs, Optimization & Code Generation"
subject: "CD"
semester: 5
year: 3
unitNumber: 5
description: "Complete RTU B.Tech (5IT4-02) Compiler Design Unit 5 notes: Basic Blocks & Control Flow Graphs (CFG), DAG Representation & Advantages, Sources of Optimization, Loop Optimization (Code Motion, Induction Variables, Strength Reduction), Global Data Flow Analysis, Peephole Optimization, Code Generator Design Issues, Simple Code Generator & DAG Code Generation."
topics:
  - "Basic Blocks & Control Flow Graphs (CFG)"
  - "DAG Representation of Basic Blocks"
  - "Sources of Optimization & Loop Optimization"
  - "Global Data Flow Analysis & Peephole Optimization"
  - "Code Generator Design, Simple Code Generator & DAG CodeGen"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Basic Blocks & Control Flow Graphs (CFG)

### Basic Block
A **Basic Block** is a maximal sequence of consecutive three-address instructions with:
1. **Single Entry Point**: Control enters only at the first instruction (no jumps into the middle).
2. **Single Exit Point**: Control leaves only after the last instruction (no branches/halts in the middle).

### Partitioning TAC into Basic Blocks (Leader Algorithm)
1. The **first** three-address instruction is a **Leader**.
2. Any instruction that is the **target** of a conditional or unconditional jump is a **Leader**.
3. Any instruction that **immediately follows** a conditional or unconditional jump is a **Leader**.
Each basic block consists of a leader and all instructions up to (but excluding) the next leader.

### Control Flow Graph (CFG)
A directed graph $G = (V, E)$ where vertices $V$ are basic blocks and a directed edge $B_1 \to B_2$ exists if:
- $B_1$ ends with a jump to the leader of $B_2$, **or**
- $B_2$ immediately follows $B_1$ in the original code and $B_1$ does not end with an unconditional `goto`.

---

## 2. DAG Representation of a Basic Block

A **Directed Acyclic Graph (DAG)** represents computations inside a single basic block:
- **Leaves**: Initial values of variables/constants entering the block (`a0`, `b0`).
- **Interior Nodes**: Operator symbols (`+`, `*`, `-`) labeled with all identifiers holding that computed value.

### Advantages of DAG
1. **Common Subexpression Elimination (CSE)**: Automatically detects and reuses identical computations within the block.
2. **Dead-Code Elimination**: Nodes with no live-variable labels and no external uses are easily pruned.
3. **Copy Elimination**: Redundant assignments (`x = y`) simply attach `x` to `y`'s existing node.
4. **Reordering**: Reveals true data dependencies, allowing statements to be reordered to minimize register usage.

---

## 3. Sources of Optimization & Loop Optimization

### Function-Preserving Transformations
1. **Common Subexpression Elimination (CSE)**: Avoid recomputing `t1 = a + b` if `a` and `b` have not changed.
2. **Copy Propagation**: After `x = y`, replace uses of `x` with `y` so `x = y` may become dead code.
3. **Dead-Code Elimination**: Remove unreachable code or assignments to variables never read again.
4. **Constant Folding & Propagation**: Evaluate constant expressions at compile time (`2 * 3.14` $\to$ `6.28`).

### Loop Optimization (High Impact — Inner Loops)
1. **Code Motion (Loop-Invariant Computation)**: Move computations whose operands do not change inside the loop to a **preheader** executed once before the loop.
   - *Example*: `while (i <= limit - 2)` $\to$ compute `t = limit - 2` before the loop.
2. **Induction Variables & Strength Reduction**: Replace expensive operations (`*`, `/`, `^`) on loop counters with cheaper additions/shifts (`+`, `<<`).
   - *Example*: Inside `for (i = 0..n)`, `t = 4 * i` becomes `t = t + 4` initialized before the loop.
3. **Loop Unrolling**: Replicate the loop body $k$ times to reduce loop-overhead branches and expose instruction-level parallelism.
4. **Loop Fusion (Jamming)**: Merge two adjacent loops with the same bounds into one loop to improve cache locality.

---

## 4. Global Data Flow Analysis & Peephole Optimization

### Global Data Flow Analysis
Collects information across basic block boundaries on the CFG by iteratively solving **data-flow equations** over `gen[B]` (generated in $B$), `kill[B]` (invalidated in $B$), `IN[B]`, and `OUT[B]`:
$$\text{OUT}[B] = \text{gen}[B] \cup \big(\text{IN}[B] - \text{kill}[B]\big), \qquad \text{IN}[B] = \bigcup_{P \in \text{pred}(B)} \text{OUT}[P]$$
- **Reaching Definitions** *(Forward, May)*: Which definitions (`d: x = ...`) can reach point $p$ without being overwritten? (Used for constant/copy propagation.)
- **Live-Variable Analysis** *(Backward, May)*: Is variable `x` used along some path after point $p$ before being redefined? (Used for dead-code elimination & register allocation.)
- **Available Expressions** *(Forward, Must)*: Is expression `x + y` already computed on *every* path reaching $p$? (Used for global CSE.)

### Peephole Optimization
A local, machine-level optimization pass that slides a small window (**peephole** of $2$–$5$ instructions) over target/TAC code and replaces inefficient patterns:
1. **Redundant Load/Store Elimination**: `MOV R0, a; MOV a, R0` $\to$ remove the second instruction.
2. **Unreachable Code & Flow-of-Control**: Collapse jump chains (`goto L1` where `L1: goto L2` $\to$ `goto L2`).
3. **Algebraic Simplification**: Remove `x = x + 0`, `x = x * 1`; replace `x * 2` with `x << 1` (strength reduction).
4. **Machine Idioms**: Use hardware auto-increment (`INC R0`) or specialized addressing modes.

---

## 5. Code Generation

### Issues in the Design of a Code Generator
1. **Input**: Linear IR (TAC/quadruples) or graphical IR (AST/DAG), assumed type-checked.
2. **Target Program**: Absolute machine code, relocatable object module (`.o`), or assembly language.
3. **Memory Management**: Mapping variable names to stack/static/heap addresses using the Symbol Table.
4. **Instruction Selection**: Choosing fast target instructions matching IR operations without redundant loads/stores.
5. **Register Allocation & Assignment**: Deciding *which* values reside in scarce CPU registers (**Allocation**) and *which specific* register holds each (**Assignment**). *(Optimal register assignment is NP-complete, often solved via Graph Coloring.)*
6. **Evaluation Order**: Reordering independent subexpressions to minimize registers needed.

### A Simple Code Generator (`getReg()`)
Generates target instructions basic-block by basic-block using two data structures:
- **Register Descriptor**: Tracks which variables' current values are held in each register.
- **Address Descriptor**: Tracks every location (register and/or memory) where a variable's current value can be found.

For `x = y op z`, `getReg()` selects a register $R$ for `x` in priority order:
1. Reuse a register already holding `y` if `y` has **no next use** after this instruction and is dead/saved.
2. Pick an **empty (free)** register.
3. Evict (**spill**) a register whose value is already in memory or has the **farthest next use**.

### Code Generation from a DAG
1. **Heuristic Ordering** (for DAGs): Order interior nodes bottom-up so a node is evaluated immediately after its left child whenever possible, minimizing intermediate register spills.
2. **Ershov Labeling Algorithm** (for Expression Trees):
   - Assign label $l(n) = 1$ to a **left leaf** and $l(n) = 0$ to a **right leaf**.
   - For interior node $n$ with children labels $l_1, l_2$:
     $$l(n) = \begin{cases} \max(l_1, l_2) & \text{if } l_1 \ne l_2 \\ l_1 + 1 & \text{if } l_1 = l_2 \end{cases}$$
   - The label $l(\text{root})$ equals the **minimum number of registers** required to evaluate the expression without spilling! Always evaluate the **higher-labeled child first**.
