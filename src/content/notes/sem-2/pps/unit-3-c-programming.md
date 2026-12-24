---
title: "Unit 3: C Programming"
subject: "PPS"
semester: 2
year: 1
unitNumber: 3
description: "Complete RTU 1st Year (1FY3-06/2FY3-06) Programming for Problem Solving Unit 3 notes: Problem Specification, Data Types, I/O & Assignment, Control Flow (if, switch, loops, break, continue), Arrays, Functions, Parameter Passing, Recursion, Pointers, Structures, File Handling & Multi-File Programs."
topics:
  - "Problem Specification, Data Types, I/O & Assignment"
  - "Conditional Branching: if-else & switch-case"
  - "Loops & Jump Statements: for, while, do-while, break, continue"
  - "Arrays (1D, 2D) & Strings"
  - "Functions, Parameter Passing & Recursion"
  - "Pointers & Pointer Arithmetic"
  - "Structures (struct)"
  - "File Handling & Multi-File Programs"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Problem Specification, Structure of a C Program & Data Types

Before writing code, a problem is formally defined via **problem specification** (inputs, processing rules, constraints, expected outputs) and visualized with a **flowchart**.

### Basic Structure of a C Program
```c
#include <stdio.h>   // Preprocessor directive for printf/scanf

int main(void) {     // Entry point of execution
    int a, b, sum;   // Variable declarations
    printf("Enter two integers: ");
    scanf("%d %d", &a, &b);   // Input statement
    sum = a + b;              // Assignment statement
    printf("Sum = %d\n", sum);
    return 0;                 // Exit status
}
```

### Fundamental Data Types in C
| Data Type | Typical Size | Format Specifier | Range / Purpose |
| :--- | :---: | :---: | :--- |
| `char` | $1\text{ byte}$ | `%c` | Single character (`-128` to `127` or `0` to `255`) |
| `int` | $4\text{ bytes}$ | `%d` / `%i` | Signed integer (`-2,147,483,648` to `2,147,483,647`) |
| `float` | $4\text{ bytes}$ | `%f` | Single-precision floating-point ($\sim 6$ decimal digits) |
| `double` | $8\text{ bytes}$ | `%lf` | Double-precision floating-point ($\sim 15$ decimal digits) |
| `void` | $0\text{ bytes}$ | — | Empty / no return value or generic pointer (`void *`) |

- **Type Modifiers**: `short`, `long`, `signed`, `unsigned`.
- **Assignment & Operators**:
  - Arithmetic (`+`, `-`, `*`, `/`, `%`), Relational (`==`, `!=`, `<`, `>`, `<=`, `>=`), Logical (`&&`, `||`, `!`), Bitwise (`&`, `|`, `^`, `~`, `<<`, `>>`), Increment/Decrement (`++`, `--`), Ternary (`cond ? expr1 : expr2`), Compound assignment (`+=`, `-=`, `*=`).

---

## 2. Decision Control: `if`, `if-else`, `else-if` & `switch`

### `if` / `if-else` / `else-if` Ladder
```c
if (marks >= 75) {
    printf("Distinction\n");
} else if (marks >= 40) {
    printf("Pass\n");
} else {
    printf("Fail\n");
}
```

### `switch` Statement
Used for multi-way branching on an **integer or character expression**. `break` exits the `switch`; without `break`, execution **falls through** to subsequent cases.
```c
switch (op) {
    case '+': printf("%d", a + b); break;
    case '-': printf("%d", a - b); break;
    case '*': printf("%d", a * b); break;
    case '/': printf("%d", b != 0 ? a / b : 0); break;
    default:  printf("Invalid operator");
}
```

---

## 3. Loops & Jump Statements (`for`, `while`, `do-while`, `break`, `continue`)

| Loop | Type | Condition Check | Minimum Executions | Best Use Case |
| :--- | :--- | :--- | :---: | :--- |
| `for` | Entry-controlled | Before body | $0$ | Known number of iterations |
| `while` | Entry-controlled | Before body | $0$ | Unknown iterations (condition-driven) |
| `do-while` | Exit-controlled | After body | $1$ | Menu-driven programs (runs at least once) |

```c
// for loop
for (int i = 1; i <= n; i++) { ... }

// while loop
while (n > 0) { sum += n % 10; n /= 10; }

// do-while loop
do {
    printf("1. Play  2. Exit\n");
    scanf("%d", &choice);
} while (choice != 2);
```

- **`break`**: Immediately terminates the enclosing loop or `switch` statement.
- **`continue`**: Skips the remaining statements in the current iteration and jumps to the next iteration (update/condition check).

### Sample C Program (Prime Number Check)
```c
#include <stdio.h>
int main(void) {
    int n, isPrime = 1;
    scanf("%d", &n);
    if (n <= 1) isPrime = 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) { isPrime = 0; break; }
    }
    printf("%s\n", isPrime ? "Prime" : "Not Prime");
    return 0;
}
```

---

## 4. Arrays (1D & 2D)

An **array** is a fixed-size, contiguous collection of elements of the **same data type**, indexed from `0` to `n - 1`.

### 1D Array
```c
int arr[5] = {10, 20, 30, 40, 50};
int max = arr[0];
for (int i = 1; i < 5; i++) {
    if (arr[i] > max) max = arr[i];
}
```

### 2D Array (Matrix)
Stored in **row-major order** in C:
```c
int A[2][3] = {{1, 2, 3}, {4, 5, 6}};
for (int i = 0; i < 2; i++) {
    for (int j = 0; j < 3; j++) {
        printf("%d ", A[i][j]);
    }
    printf("\n");
}
```
- **Strings**: Null-terminated `char` arrays (`char str[20] = "RTU";`, ends with `'\0'`). Common `<string.h>` functions: `strlen()`, `strcpy()`, `strcat()`, `strcmp()`.

---

## 5. Functions, Parameter Passing & Recursion

A **function** is a self-contained reusable block of code performing a specific task.
1. **Declaration (Prototype)**: `int add(int, int);`
2. **Call**: `res = add(5, 3);`
3. **Definition**: `int add(int x, int y) { return x + y; }`

### Parameter Passing Mechanisms
| Feature | Call by Value | Call by Reference (via Pointers) |
| :--- | :--- | :--- |
| **What is passed** | Copy of actual argument's value | Memory address (`&x`) of actual argument |
| **Effect on caller** | Changes to formal parameters do **not** affect actual arguments | Changes via dereference (`*p`) **modify** actual arguments |
| **Example** | `void swap(int a, int b)` | `void swap(int *a, int *b)` |

```c
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}
// Called as: swap(&x, &y);
```

### Recursion
A function calling itself directly or indirectly until a **base case** is reached:
```c
long fact(int n) {
    if (n <= 1) return 1;        // Base case
    return n * fact(n - 1);      // Recursive step
}
```
- **Note**: Every recursive call uses a **call stack frame**; missing a base case causes **stack overflow**.

---

## 6. Pointers

A **pointer** is a variable that stores the **memory address** of another variable.
- `&` (Address-of operator): returns memory address of a variable.
- `*` (Dereference / Indirection operator): accesses the value stored at the pointed address.

```c
int x = 10;
int *ptr = &x;
printf("Address: %p, Value: %d\n", (void *)ptr, *ptr);
*ptr = 25;   // Modifies x to 25
```
- **Pointers & Arrays**: The array name decays to a pointer to its first element (`arr == &arr[0]`, `*(arr + i) == arr[i]`).
- **Pointer Arithmetic**: `ptr + 1` advances by `sizeof(*ptr)` bytes (e.g., $+4$ bytes for `int *`).
- **NULL Pointer**: `int *p = NULL;` safely indicates the pointer points to no valid memory.

---

## 7. Structures (`struct`)

A **structure** groups variables of **different data types** under a single user-defined type:
```c
struct Student {
    int roll;
    char name[30];
    float cgpa;
};

struct Student s1 = {101, "Aarav", 8.95};
struct Student *sp = &s1;
printf("%s: %.2f\n", s1.name, sp->cgpa);
```
- Use `.` (dot operator) with structure variables and `->` (arrow operator) with structure pointers.
- `typedef struct { ... } Student;` allows declaring variables directly as `Student s1;`.

---

## 8. File Handling & Multi-File Programs

### File Handling (`<stdio.h>`)
Files provide permanent secondary storage using a `FILE *` pointer.

| Mode | Meaning | Mode | Meaning |
| :--- | :--- | :--- | :--- |
| `"r"` | Read (file must exist) | `"r+"` | Read & write (must exist) |
| `"w"` | Write (creates/truncates) | `"w+"` | Read & write (creates/truncates) |
| `"a"` | Append at end (creates) | `"a+"` | Read & append |

```c
FILE *fp = fopen("data.txt", "w");
if (fp == NULL) {
    printf("Cannot open file\n");
    return 1;
}
fprintf(fp, "Roll: %d\n", 101);
fclose(fp);
```
- **Common File I/O Functions**: `fopen()`, `fclose()`, `fprintf()`, `fscanf()`, `fgetc()`, `fputc()`, `fgets()`, `fputs()`, `fread()`, `fwrite()`, `fseek()`, `ftell()`, `rewind()`, `feof()`.

### Multi-File Handling in C
Large C projects are split across multiple source (`.c`) and header (`.h`) files for modularity and faster incremental compilation:
1. **Header File (`math_utils.h`)**: Contains function prototypes, macros, and `struct` definitions, protected by **include guards**:
   ```c
   #ifndef MATH_UTILS_H
   #define MATH_UTILS_H
   int square(int n);
   extern int global_count;   // Declaration (defined in one .c file)
   #endif
   ```
2. **Implementation File (`math_utils.c`)**: Defines the functions and global variables.
3. **Driver File (`main.c`)**: Includes `#include "math_utils.h"` (quotes for local headers) and calls `square()`.
4. **Compilation & Linking**:
   ```bash
   gcc main.c math_utils.c -o app
   ```
