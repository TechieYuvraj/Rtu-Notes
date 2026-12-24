---
title: "Unit 2: References, Memory, Functions & Constructors"
subject: "OOPs"
semester: 3
year: 2
unitNumber: 2
description: "Complete RTU 3rd Sem (3CS4-06) OOPs Unit 2 notes: Concept of Reference, Dynamic Memory Allocation (new & delete vs malloc/free), Inline Functions, Function Overloading, Default Arguments, Constructors & Destructors, Friend Functions & Classes, and the this Pointer."
topics:
  - "References & Parameter Passing"
  - "Dynamic Memory (new & delete)"
  - "Inline, Overloading & Default Arguments"
  - "Constructors & Destructors"
  - "Friend Functions, Classes & this Pointer"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Concept of Reference

A **Reference** in C++ is an **alias** (another name) for an existing variable, declared using `&`:
```cpp
int x = 10;
int &ref = x; // ref refers to the same memory as x
ref = 20;     // x becomes 20
```

| Feature | Reference (`int &r`) | Pointer (`int *p`) |
| :--- | :--- | :--- |
| **Initialization** | Must be initialized at declaration | Can be uninitialized or `nullptr` |
| **Reassignment** | Cannot be rebound to another variable | Can point to different addresses |
| **Dereferencing** | Used directly without `*` | Requires `*p` to access value |

- **Call by Reference**: `void swap(int &a, int &b)` modifies caller's variables directly without pointer syntax or copying overhead.

---

## 2. Dynamic Memory Allocation (`new` and `delete`)

C++ allocates heap memory at runtime using **`new`** and deallocates it using **`delete`**.

```cpp
int *p = new int(42);       // Single int initialized to 42
int *arr = new int[5];      // Array of 5 ints
delete p;                   // Free single object
delete[] arr;               // Free array
```

| Feature | `new` / `delete` (C++ Operators) | `malloc()` / `free()` (C Functions) |
| :--- | :--- | :--- |
| **Constructors / Destructors** | **Calls constructor / destructor** | Does **not** call constructors/destructors |
| **Return Type** | Exact typed pointer (`int*`) | `void*` (requires explicit typecast) |
| **Size Calculation** | Automatic from type | Manual via `sizeof()` |
| **Failure Behavior** | Throws `std::bad_alloc` | Returns `NULL` |

---

## 3. Inline Functions, Function Overloading & Default Arguments

### Inline Functions
Prefixing a function with `inline` requests the compiler to **substitute the function body at each call site** at compile time, eliminating function-call overhead (stack push/pop).
- *Note*: It is a **request**, not a command—compilers ignore `inline` for recursive functions, large loops, or `static` variables.

### Function Overloading (Compile-Time Polymorphism)
Defining multiple functions with the **same name** in the same scope, differing in **number, type, or order of parameters** *(return type alone cannot distinguish overloads)*:
```cpp
int area(int side) { return side * side; }
int area(int l, int b) { return l * b; }
double area(double r) { return 3.14159 * r * r; }
```

### Functions with Default Arguments
Allows trailing parameters to take default values if omitted by the caller. Defaults **must be specified from right to left**:
```cpp
int volume(int l, int w = 1, int h = 1) { return l * w * h; }
// Valid: volume(5), volume(5, 2), volume(5, 2, 3)
```

---

## 4. Constructors and Destructors

### Constructors
A **Constructor** has the **exact same name as the class**, **no return type** (not even `void`), and is invoked **automatically** when an object is created to initialize data members.

1. **Default Constructor**: Takes no arguments (compiler provides an implicit one if no constructor is defined).
2. **Parameterized Constructor**: Accepts arguments to initialize objects with custom values.
3. **Copy Constructor**: Creates a new object as a copy of an existing object:
   ```cpp
   Box(const Box &b) { length = b.length; }
   ```
   *(Default copy constructor performs **shallow copy**; classes managing `new` pointers need a custom **deep copy** constructor.)*
4. **Dynamic Constructor**: Uses `new` inside the constructor to allocate memory dynamically per object.

### Destructors
A **Destructor** (`~ClassName()`) cleans up resources (e.g., `delete[]`) when an object goes out of scope or is deleted.
- Takes **no arguments**, has **no return type**, and **cannot be overloaded**.
- Automatically called in **reverse order** of construction.

---

## 5. Friend Function, Friend Class & `this` Pointer

### Friend Function & Friend Class
A **`friend` function** is a non-member function granted access to a class's `private` and `protected` members:
```cpp
class Box {
    int width = 10;
    friend void printWidth(const Box &b); // Friend declaration
    friend class Inspector;               // Friend class: all methods have access
};
void printWidth(const Box &b) { cout << b.width; }
```
- **Properties**: Not a member of the class (called without `obj.`), takes objects as parameters, friendship is **not mutual** and **not inherited**.

### The `this` Pointer
Every non-static member function receives an implicit constant pointer **`this`** holding the **memory address of the invoking object**:
1. **Resolve Name Shadowing**: `this->age = age;` when parameter name matches data member.
2. **Method Chaining**: Return `*this` by reference (`Box& setL(int l) { this->l = l; return *this; }`).
3. **Self-Assignment Check**: `if (this == &other) return *this;` inside copy assignment.

---

## Important RTU Exam Questions

1. What is a **Reference variable** in C++? Differentiate between **Call by Value, Call by Reference, and Call by Pointer**.
2. Compare **`new`/`delete`** with **`malloc`/`free`**.
3. Explain **Inline Functions**, **Function Overloading**, and **Default Arguments** with C++ examples.
4. What are **Constructors and Destructors**? Explain **Default, Parameterized, and Copy Constructors** (with shallow vs. deep copy).
5. Explain **Friend Function** and **Friend Class** with a C++ program (e.g., adding private data of two different classes).
6. What is the **`this` pointer**? Explain its uses with an example.
