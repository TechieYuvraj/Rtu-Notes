---
title: "Unit 1: Stacks"
subject: "DSA"
semester: 3
year: 2
unitNumber: 1
description: "Complete RTU 3rd Sem (3CS4-05) DSA Unit 1 notes: Basic Stack Operations, Static & Dynamic Array Stack Representation, Multiple Stacks in a Single Array, and Stack Applications (List Reversal, Factorial Calculation, Infix to Postfix Conversion, Postfix Expression Evaluation, and Towers of Hanoi)."
topics:
  - "Basic Stack Operations"
  - "Static & Dynamic Array Representation"
  - "Multiple Stacks in a Single Array"
  - "Infix to Postfix & Expression Evaluation"
  - "Reversing List, Factorial & Towers of Hanoi"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Stacks: Definition & Basic Operations

A **Stack** is a linear data structure that follows the **LIFO (Last-In, First-Out)** principle: the element inserted last is the first one to be removed. Insertions and deletions happen at only one end called **`top`**.

| Operation | Action | Condition / Exception | Time Complexity |
| :--- | :--- | :--- | :---: |
| **`push(x)`** | Insert `x` at `top` (`++top`) | **Overflow** if `top == MAX - 1` | $O(1)$ |
| **`pop()`** | Remove & return `stack[top--]` | **Underflow** if `top == -1` | $O(1)$ |
| **`peek()` / `top()`** | Return `stack[top]` without removing | Underflow if `top == -1` | $O(1)$ |
| **`isEmpty()`** | Return `top == -1` | — | $O(1)$ |
| **`isFull()`** | Return `top == MAX - 1` | — | $O(1)$ |

---

## 2. Representation of a Stack (Static & Dynamic Arrays)

### A. Static Array Representation
Uses a fixed-size array `arr[MAX]` and an integer `top = -1`.
```c
#define MAX 100
int stack[MAX], top = -1;

void push(int x) {
    if (top == MAX - 1) { printf("Stack Overflow\n"); return; }
    stack[++top] = x;
}

int pop() {
    if (top == -1) { printf("Stack Underflow\n"); return -1; }
    return stack[top--];
}
```
- *Pros*: Simple, cache-friendly, $O(1)$ operations.
- *Cons*: Fixed capacity; wastes memory if underutilized or overflows if full.

### B. Dynamic Array Representation
Allocates memory on the heap (`malloc` / `realloc` or C++ `std::vector`) and **doubles capacity** whenever `top == capacity - 1`:
- Avoids fixed-size overflow.
- Single resize costs $O(n)$, so `push` remains **$O(1)$ amortized**.

---

## 3. Multiple Stack Implementation Using a Single Array

### Two Stacks in One Array (Space-Optimal Method)
Instead of splitting `arr[0..n-1]` at `n/2`, grow the two stacks from **opposite ends** toward the middle:
- **Stack 1**: Starts at `top1 = -1`, grows **left-to-right** (`++top1`).
- **Stack 2**: Starts at `top2 = n`, grows **right-to-left** (`--top2`).
- **Overflow Condition**: Occurs **only when `top1 + 1 == top2`** (the entire array is genuinely full).

### $k$ Stacks in One Array
1. **Fixed Partitioning**: Divide array of size $n$ into $k$ equal blocks of size $n/k$ (simple, but one stack can overflow while others are empty).
2. **Space-Efficient ($k$-Stacks) Method**: Maintain `arr[n]`, `top[k]`, `next[n]` (links previous elements and free slots), and `free` pointer so all $k$ stacks share every free slot dynamically in $O(1)$ per push/pop.

---

## 4. Stack Applications

### 1. Reversing a List
Push all $n$ elements of the list onto a stack, then pop them one by one back into the list. Because of LIFO, the order is reversed in $O(n)$ time and $O(n)$ auxiliary space.

### 2. Factorial Calculation (Recursion & Call Stack)
Recursive functions implicitly use the **system call stack** to store activation records (parameters, local variables, return address):
```c
int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1); // Pushes frame for (n-1) onto call stack
}
```
For `fact(4)`, frames `4 -> 3 -> 2 -> 1` are pushed, then popped and multiplied during unwinding (`1 * 2 * 3 * 4 = 24`).

### 3. Infix to Postfix Transformation
- **Infix**: `A + B` | **Prefix (Polish)**: `+ A B` | **Postfix (Reverse Polish)**: `A B +`
- **Why Postfix?** Eliminates parentheses and operator-precedence ambiguity for single-pass evaluation.

**Precedence & Associativity**:
1. `^` (Exponentiation): Highest, **Right-to-Left**
2. `*`, `/`, `%`: Medium, **Left-to-Right**
3. `+`, `-`: Lowest, **Left-to-Right**

**Algorithm (Scan Infix Left-to-Right)**:
1. If **operand**: Append to postfix output.
2. If **`(`**: Push onto stack.
3. If **`)`**: Pop and append until `(` is popped and discarded.
4. If **operator `op`**: While stack is non-empty and `top != '('` and `prec(top) >= prec(op)` *(use `>` if `op` is `^`)*, pop and append; then push `op`.
5. After scanning, pop all remaining operators to output.

*Example*: Convert `A + B * (C - D) / E` $\implies$ **`A B C D - * E / +`**.

### 4. Evaluating Arithmetic Expressions (Postfix)
Scan the postfix expression **left-to-right**:
1. If **operand**: Push its numeric value onto the stack.
2. If **binary operator `op`**: Pop `op2` (top), then pop `op1` (next), compute `op1 op op2`, and push the result back.
3. At the end, the single value left on the stack is the answer.

*Example*: Evaluate `5 3 2 * + 4 -`:
- Push `5, 3, 2` $\to$ `*` pops `2, 3`, pushes `6` $\to$ `+` pops `6, 5`, pushes `11` $\to$ push `4` $\to$ `-` pops `4, 11`, pushes **`7`**.

### 5. Towers of Hanoi
Move $n$ disks from **Source (`S`)** to **Destination (`D`)** using **Auxiliary (`A`)** such that a larger disk is never placed on a smaller one:
```c
void toh(int n, char S, char A, char D) {
    if (n == 1) { printf("Move disk 1 from %c to %c\n", S, D); return; }
    toh(n - 1, S, D, A);
    printf("Move disk %d from %c to %c\n", n, S, D);
    toh(n - 1, A, S, D);
}
```
- **Total Moves**: $2^n - 1$ (Time: $O(2^n)$, Stack Space: $O(n)$).

---

## Important RTU Exam Questions

1. Define a **Stack** and write C/C++ algorithms for `push`, `pop`, and `peek` using a static array.
2. How do you implement **two stacks in a single array** with optimal memory utilization? Give overflow and underflow conditions.
3. Write the algorithm to convert an **Infix expression to Postfix** and trace it for `A + (B * C - (D / E ^ F) * G) * H`.
4. Trace **Postfix expression evaluation** using a stack for `6 2 3 + - 3 8 2 / + * 2 ^ 3 +`.
5. Explain **Towers of Hanoi** using recursion/stack and derive the total number of moves for $n$ disks ($2^n - 1$).
