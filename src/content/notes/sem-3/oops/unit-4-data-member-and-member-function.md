---
title: "Unit 4: Const, Static, Polymorphism & Virtual Functions"
subject: "OOPs"
semester: 3
year: 2
unitNumber: 4
description: "Complete RTU 3rd Sem (3CS4-06) OOPs Unit 4 notes: Constant Data Members & Member Functions, Static Data Members & Functions, Polymorphism, Operator Overloading (Unary, Binary & Stream Operators), Dynamic Binding, and Virtual Functions (vtable & vptr)."
topics:
  - "Constant Data Members & Functions"
  - "Static Data Members & Functions"
  - "Polymorphism & Operator Overloading"
  - "Dynamic Binding & Virtual Functions"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Constant Data Members & Member Functions

- **Constant Data Member (`const`)**: Its value cannot be changed after initialization. It **must** be initialized using a **constructor member initializer list**:
  ```cpp
  class Circle {
      const double PI;
      double r;
  public:
      Circle(double radius) : PI(3.14159), r(radius) {}
  };
  ```
- **Constant Member Function**: Declared with `const` after the parameter list (`double area() const { return PI * r * r; }`).
  - Promises **not to modify** any non-`mutable` data member of the object.
  - **`const` objects** can **only** invoke `const` member functions.

---

## 2. Static Data Members & Static Member Functions

- **Static Data Member**: Shared by **all objects** of a class (only one copy exists in static memory, regardless of how many objects are created). Must be **defined outside** the class using `::`:
  ```cpp
  class Counter {
      static int count; // Declaration inside class
  public:
      Counter() { count++; }
      static int getCount() { return count; } // Static member function
  };
  int Counter::count = 0; // Definition & initialization outside class
  ```
- **Static Member Function**:
  - Invoked using `ClassName::func()` (no object required).
  - Has **no `this` pointer** and can directly access **only `static` data members** and other `static` functions.

---

## 3. Polymorphism & Operator Overloading

**Polymorphism** (*"many forms"*) allows the same interface (function or operator) to operate on different types.
- **Compile-Time (Static) Polymorphism**: Function Overloading, Operator Overloading, Templates.
- **Run-Time (Dynamic) Polymorphism**: Virtual Functions + Function Overriding.

### Operator Overloading
Gives special meaning to existing C++ operators for user-defined types using the **`operator`** keyword.

**Rules & Restrictions**:
1. Cannot invent new operator tokens (e.g., `**`).
2. Cannot change operator **precedence, associativity, or arity** (unary/binary).
3. **5 Non-Overloadable Operators**: `.` (dot), `.*` (pointer-to-member), `::` (scope resolution), `?:` (ternary), and `sizeof` (plus `typeid`).

### Unary & Binary Operator Overloading
```cpp
class Complex {
    double real, imag;
public:
    Complex(double r = 0, double i = 0) : real(r), imag(i) {}

    // Binary '+' as member function
    Complex operator+(const Complex &c) const {
        return Complex(real + c.real, imag + c.imag);
    }

    // Unary prefix '++' vs postfix '++' (dummy int distinguishes postfix)
    Complex& operator++() { ++real; ++imag; return *this; }
    Complex operator++(int) { Complex temp = *this; ++(*this); return temp; }
};
```
*(**Stream Operators `<<` and `>>`** must be overloaded as **`friend` (non-member)** functions because their left-hand operand is `ostream` / `istream`, not the user class.)*

---

## 4. Dynamic Binding & Virtual Functions

| Feature | Static (Early) Binding | Dynamic (Late) Binding |
| :--- | :--- | :--- |
| **Resolution Time** | Compile time | **Runtime** |
| **Mechanism** | Normal / overloaded functions | **`virtual` functions** via base pointer/reference |
| **Overhead** | Zero runtime overhead | Slight (`vtable` lookup) |

### Virtual Function (`virtual`)
When a base class declares a function **`virtual`** and a derived class overrides it, calling it through a **base class pointer or reference** invokes the **derived class version** based on the **actual object type** at runtime:
```cpp
class Base {
public:
    virtual void show() { cout << "Base\n"; }
    virtual ~Base() {} // Virtual destructor prevents memory leaks
};
class Derived : public Base {
public:
    void show() override { cout << "Derived\n"; }
};

int main() {
    Base *ptr = new Derived();
    ptr->show(); // Output: "Derived" (Dynamic Binding)
    delete ptr;  // Safely calls ~Derived() then ~Base()
}
```

### How `vtable` and `vptr` Work
- **`vtable` (Virtual Table)**: For every class with virtual functions, the compiler creates a static table of function pointers to its virtual methods.
- **`vptr` (Virtual Pointer)**: Each object stores a hidden pointer (`vptr`) pointing to its class's `vtable`. At runtime, `ptr->show()` follows `ptr->vptr` to the `vtable` and calls the right function.

---

## Important RTU Exam Questions

1. Explain **`const` data members** and **`const` member functions** with an example. Why must `const` data members be initialized in a constructor initializer list?
2. Explain **`static` data members** and **`static` member functions**. Why can a static function not access non-static members?
3. What is **Operator Overloading**? List the operators that **cannot** be overloaded in C++, and write a program to overload `+` and `<<` for a `Complex` class.
4. Differentiate between **Prefix (`++obj`) and Postfix (`obj++`)** operator overloading.
5. Explain **Static vs. Dynamic Binding** and how **Virtual Functions** achieve runtime polymorphism using **`vtable` and `vptr`**.
6. Why is a **Virtual Destructor** needed in a polymorphic base class?
