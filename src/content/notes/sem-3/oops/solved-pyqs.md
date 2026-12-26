---
title: "Solved PYQs"
subject: "OOPs"
semester: 3
year: 2
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Object Oriented Programming (3CS4-06 / 3AID4-06) — 2025-26, Jan 2025, and Jan/Feb 2024."
topics: ["Solved PYQs", "RTU Exam Papers", "C++ Classes & Objects", "Constructors & Destructors", "Inheritance & Polymorphism", "Operator Overloading", "Templates & Exception Handling", "File & Stream I/O"]
status: "published"
updatedAt: "2026-12-26"
---

## Overview

Complete, exam-ready solutions to **RTU B.Tech III Semester** Previous Year Question Papers for **Object Oriented Programming (3CS4-06 / 3AID4-06)**, arranged in **descending order of exam date**:

1. **2025–26** (`3E1204` — III Sem Main & Back)
2. **January 2025** (`3E1204` — III Sem Main/Back)
3. **January/February 2024** (`3E1204` — III Sem Main & Back)

---

## 2025–26 — III Sem (Main & Back) (`3E1204`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Define member function inside and outside class.**
- **Inside class:** Defined directly within the class body (implicitly `inline`).
- **Outside class:** Declared inside the class and defined outside using the **scope resolution operator (`::`)**, e.g., `void Box::display() { ... }`.

**Q.2 What are the characteristics of OOP?**
- Encapsulation, Data Abstraction, Inheritance, Polymorphism, Dynamic Binding, and Message Passing.

**Q.3 What is inline function?**
- A function prefixed with `inline` where the compiler replaces the function call with the function's body at compile time to eliminate call overhead for small functions.

**Q.4 What is abstract class and pure virtual function explain it with the help of example?**
- A **pure virtual function** is declared as `virtual void draw() = 0;`. A class containing at least one pure virtual function is an **abstract class** (cannot be instantiated; used as an interface).

**Q.5 Explain the concept of reference with the help of example.**
- A **reference** is an alias (another name) for an existing variable, initialized at declaration: `int a = 10; int &ref = a;`. Modifying `ref` modifies `a`.

**Q.6 Explain operator overloading used in C++.**
- **Operator overloading** gives additional meaning to C++ operators (`+`, `-`, `==`, `<<`) for user-defined types (classes/structs) using `operator` keyword functions.

**Q.7 Explain the concept of dynamic binding and virtual function.**
- **Dynamic (late) binding** resolves which function implementation to invoke at **runtime** based on the actual object pointed to by a base pointer, enabled by declaring the base function **`virtual`**.

**Q.8 What is the role of template in C++?**
- **Templates** enable **generic programming**, allowing functions and classes to operate on any data type (`template <typename T>`) without rewriting code for each type.

**Q.9 What is the importance of stream class in OOP?**
- Stream classes (`istream`, `ostream`, `ifstream`, `ofstream`) provide a uniform, type-safe, object-oriented interface for console and file I/O.

**Q.10 Explain the concept of class, object, data member, member function with example.**
- A **class** is a blueprint (`class Car { int speed; void run(); };`); `speed` is a **data member**, `run()` is a **member function**, and `Car c1;` creates an **object** (instance) of `Car`.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Differentiate between union & structure with the help of example.**

| Basis | `struct` | `union` |
| :--- | :--- | :--- |
| **Memory** | Allocates separate memory for **every** member (sum of sizes) | All members **share** the same memory (size of largest member) |
| **Access** | All members can be stored & accessed simultaneously | Only **one** member holds a valid value at a time |
| **Example** | `struct S { int a; double b; };` (12–16 B) | `union U { int a; double b; };` (8 B) |

**Q.2 Differentiate between constructor & destructor with the help of example.**
- **Constructor (`ClassName()`):** Automatically called when an object is created to initialize data members; can be overloaded, takes parameters, no return type.
- **Destructor (`~ClassName()`):** Automatically called when an object goes out of scope or is `delete`d to release resources; cannot be overloaded or take parameters.
```cpp
class Demo {
public:
    Demo()  { cout << "Constructed\n"; }
    ~Demo() { cout << "Destroyed\n"; }
};
```

**Q.3 What is friend function explain it with the help of example?**
- A **friend function** is a non-member function declared inside a class with the `friend` keyword, granting it access to the class's `private` and `protected` members.
```cpp
class Box {
    int width = 10;
    friend void show(const Box &b);
};
void show(const Box &b) { cout << b.width; }
```

**Q.4 What is the significance of function overriding in C++?**
- **Function overriding** allows a derived class to provide a specialized implementation of a `virtual` function already defined in its base class (same signature), enabling **runtime polymorphism** and extensible frameworks.

**Q.5 Explain operator overloading with example.**
```cpp
class Complex {
    int r, i;
public:
    Complex(int r = 0, int i = 0) : r(r), i(i) {}
    Complex operator+(const Complex &c) const {
        return Complex(r + c.r, i + c.i);
    }
};
```

**Q.6 Explain the concept of polymorphism in C++ with the help of example.**
- **Polymorphism** ("many forms") allows one interface to represent different behaviors:
  1. **Compile-time:** Function overloading & operator overloading.
  2. **Runtime:** Virtual functions + base-class pointers/references (`Shape *s = new Circle(); s->draw();`).

**Q.7 What are functions with default arguments?**
- Functions whose trailing parameters specify default values used automatically when omitted in a call:
  `int area(int l, int w = 5) { return l * w; }` (`area(10)` returns `50`; `area(10, 3)` returns `30`).

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Explain the structure used in C++ and also explain how pointers are used in structure with the help of example.**
- In C++, a `struct` can hold data members **and** member functions (default access is `public`).
- A **structure pointer** holds the address of a struct variable and accesses members using the **arrow operator (`->`)**:
```cpp
#include <iostream>
using namespace std;

struct Student {
    int id;
    float marks;
};

int main() {
    Student s = {101, 92.5f};
    Student *ptr = &s;
    cout << ptr->id << " : " << ptr->marks << endl;
    return 0;
}
```

**Q.2 Explain dynamic memory allocation using `new` and `delete` operators with an example.**
- `new` allocates memory on the **heap** at runtime and invokes constructors; `delete` (or `delete[]` for arrays) invokes destructors and frees memory.
```cpp
int *p = new int(42);
int *arr = new int[5]{1, 2, 3, 4, 5};
delete p;
delete[] arr;
```

**Q.3 Explain inheritance and types of inheritance in detail with an example.**
- **Inheritance** allows a derived class to acquire properties and behaviors of a base class (`class Derived : public Base`).
- **Five Types:**
  1. **Single:** $A \to B$
  2. **Multilevel:** $A \to B \to C$
  3. **Multiple:** $A, B \to C$
  4. **Hierarchical:** $A \to B,\ A \to C$
  5. **Hybrid:** Combination (e.g., Diamond problem solved via `virtual` base class).

**Q.4 What do you mean by data hiding and encapsulation explain in detail?**
- **Encapsulation:** Wrapping data members and member functions together into a single unit (`class`).
- **Data Hiding:** Restricting direct external access to internal state using `private` / `protected` specifiers, exposing controlled `public` getters/setters to enforce invariants and security.

**Q.5 Write short note on:**
- **(a) Exception handling:** Separates error-handling logic using **`try`** (code that may fail), **`throw`** (raises an exception), and **`catch`** (handles the thrown exception cleanly).
- **(b) File handling:** Uses `<fstream>` classes—`ofstream` (write), `ifstream` (read), and `fstream` (read/write)—with `.open()`, `<<`/`>>` or `getline()`, and `.close()`.

---

## January 2025 — III Sem (Main / Back) (`3E1204`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Compare C and C++:** C is procedural, lacks classes/overloading/exceptions, uses `stdio.h`; C++ is multi-paradigm (OOP + procedural + generic), supports classes, virtual functions, templates, and `iostream`.
**Q.2 Class vs Struct:** In C++, `class` members are `private` by default, while `struct` members are `public` by default.
**Q.3 Find the bugs in the given program:**
1. `Class num` $\to$ keyword must be lowercase **`class num`**.
2. `Public :` $\to$ must be lowercase **`public:`**.
3. `int operator +(num n)` returns `x` (`int`), while `c = a + b;` assigns to `num c` (and `s.x = x - n.x;` returns `x` instead of `s`, and `c(o)` uses letter `o` instead of `0`). Fix: return `num` (`return s;`), `c(0)`, `int main()`.
4. `operator+` is declared outside `public:`? Actually it's inside `public:` after `Public:`, `num s(o);` should be `num s(0);`.
**Q.4 Base class vs Derived class:** Base class is the parent whose members are inherited; Derived class is the child inheriting and extending the base class.
**Q.5 Use of keyword `virtual`:** Enables runtime polymorphism (overriding) and prevents duplicate base subobjects in diamond inheritance (`virtual` base class).
**Q.6 Steps in using a file in C++:** (1) Include `<fstream>`, (2) Create stream object (`ifstream`/`ofstream`/`fstream`), (3) Open file, (4) Read/Write data, (5) Close file.
**Q.7 Data abstraction vs encapsulation:** *Encapsulation* bundles data and methods in a class; *Abstraction* exposes only essential behavior while hiding implementation details.
**Q.8 `main()` in C++ vs C:** In C++, `main()` must return `int` (implicit `return 0;` allowed), cannot be called recursively in standard C++, and `main()` in C++ takes `void` when empty (`int main()`).
**Q.9 When/Why make a function `inline`:** For short, frequently called functions (1–5 lines) to avoid stack-frame call overhead.
**Q.10 `time T2(T1);` vs `time T2 = T1;`:** Both invoke the **copy constructor** of `time` to initialize `T2` from `T1` (`T2(T1)` is direct initialization; `T2 = T1` is copy initialization).

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 OOP vs Procedure-Oriented Programming (POP):** POP focuses on functions/algorithms with global shared data (top-down); OOP models real-world entities as objects bundling data + behavior with encapsulation and inheritance (bottom-up).

**Q.2 Find errors in the C++ statements:**
- a) `Cout << "x=" x;` $\to$ `cout` (lowercase) and missing `<<` before `x`: `cout << "x=" << x;`
- b) `Cin >> x; >> y;` $\to$ `cin` (lowercase) and stray `;`: `cin >> x >> y;`
- c) `Cout << "Enter value:"; cin >> x;` $\to$ `cout` (lowercase).
- d) `m=5; || n=10; || s=m+n;` $\to$ invalid `||` after semicolons (syntax error; remove `||`).

**Q.3 Advantages of function prototypes & function to read an $m \times n$ matrix:**
- *Advantages:* Type-checking of arguments, enables calling functions before definition, improves readability.
```cpp
void readMatrix(int a[10][10], int m, int n) {
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            cin >> a[i][j];
}
```

**Q.4 Friend function, merits & demerits:** *(Merits: bridges two unrelated classes, enables symmetric operator overloading; Demerits: breaks strict data hiding, increases coupling).*

**Q.5 Constructor, is it mandatory, properties:** A special member function initializing objects. **Not mandatory** (compiler generates a default constructor if none is declared). *Properties:* Same name as class, no return type, called automatically on creation, cannot be `virtual`.

**Q.6 Operator overloading & why necessary:** *(See 2025–26 Part A Q.6; makes expressions on user-defined types like `Matrix`, `Complex`, `String` natural and readable like `c = a + b`.)*

**Q.7 Nested classes & `private` vs `protected`:** A **nested class** is declared inside another enclosing class. **`private`** members are accessible only inside the same class/friends; **`protected`** members are also accessible inside **derived classes**.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Inheritance & types, Single vs Multilevel:** *(See 2025–26 Part C Q.3; Single has 1 base and 1 derived class ($A\to B$), whereas Multilevel forms a chain of 3+ classes ($A\to B\to C$)).*

**Q.2 File operations & program using `ofstream` and `ifstream`:**
```cpp
#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int main() {
    ofstream fout("data.txt");
    fout << "Hello RTU OOP\n";
    fout.close();

    ifstream fin("data.txt");
    string line;
    while (getline(fin, line)) cout << line << endl;
    fin.close();
    return 0;
}
```

**Q.3 `this` pointer & program to find elder of two persons:**
- `this` is an implicit constant pointer inside non-static member functions holding the address of the invoking object.
```cpp
class Person {
    string name; int age;
public:
    Person(string n, int a) : name(n), age(a) {}
    Person& elder(Person &p) {
        return (this->age >= p.age) ? *this : p;
    }
    void show() { cout << name << " (" << age << ")\n"; }
};
```

**Q.4 Operator overloading vs Function overloading & overload `<` operator:**
- *Function overloading* reuses a function name with different parameter lists; *Operator overloading* redefines C++ operators for class objects.
```cpp
class Number {
    int val;
public:
    Number(int v = 0) : val(v) {}
    bool operator<(const Number &n) const { return val < n.val; }
    int get() const { return val; }
};
```

**Q.5 Copy constructor & demonstration program:**
- Initializes a new object as a copy of an existing object of the same class (`ClassName(const ClassName &obj)`).
```cpp
class Sample {
    int x;
public:
    Sample(int a) : x(a) {}
    Sample(const Sample &s) : x(s.x) {} // Copy constructor
    void display() { cout << x << endl; }
};
```

---

## January/February 2024 — III Sem (Main & Back) (`3E1204`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Why `#include <iostream>`:** Imports declarations for standard input/output stream objects (`cin`, `cout`, `cerr`) and stream classes.
**Q.2 Applications of `void`:** (1) Functions returning no value (`void f()`), (2) Generic pointers (`void *p`).
**Q.3 Objects & creation:** Instances of a class created statically (`Car c;`) or dynamically (`Car *c = new Car();`).
**Q.4 Parameterized constructor:** A constructor that accepts arguments to initialize objects with custom values.
**Q.5 Syntax of Operator function:** `ReturnType operator <op>(ParameterList) { ... }`.
**Q.6 Virtual base class:** Declared with `virtual` during inheritance (`class B : virtual public A`) to prevent duplicate copies of grandparent `A` in diamond inheritance.
**Q.7 Applications of `this` pointer:** Resolving name clashes (`this->x = x;`), returning `*this` for method chaining, and comparing invoking object with another.
**Q.8 Role of `<iomanip>`:** Provides stream manipulators like `setw()`, `setprecision()`, `fixed`, and `setfill()` for formatted output.
**Q.9 Input and output stream:** Input stream (`istream`) flows bytes from device/file into program (`cin`); Output stream (`ostream`) flows bytes from program to device/file (`cout`).
**Q.10 Generic programming:** Writing type-independent algorithms and data structures using **templates** and the STL.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 `const` vs `#define`:** `const` has a **data type**, follows **scope rules**, is checked by the **compiler**, and can be debugged; `#define` is a blind text substitution by the **preprocessor** with global scope and no type safety.
**Q.2 Friend function, merits & demerits.** *(See Jan 2025 Part B Q.4.)*
**Q.3 Dynamic initialization of objects:** Passing runtime values (e.g., user input) to a constructor when creating an object (`Account a(amt, rate);`).
**Q.4 Why friend function cannot overload `=`:** Assignment (`=`) must modify the left-hand invoking object (`*this`) and the C++ standard requires `operator=` (along with `()`, `[]`, `->`) to be a **non-static member function** to avoid ambiguity with the compiler-generated assignment operator.
**Q.5 Derived class `D` with no own data members—does it require constructors?** If base class `B` has only a default constructor, `D` does not need one (compiler generates `D()`). However, if `B` has **parameterized constructors** (no default constructor), `D` **must** define a constructor to pass arguments to `B`'s constructor via initializer list (`D(int x) : B(x) {}`).
**Q.6 Pure virtual function & implications:** Made pure (`= 0`) when the base class cannot provide a meaningful default implementation. *Implications:* (1) The class becomes **abstract** (cannot be instantiated), (2) Every concrete derived class **must** override it.
**Q.7 Template vs Macro:** Macros are untyped preprocessor text replacements prone to side effects (`SQ(x++)`); Templates are **type-safe**, compiled, support overloading/specialization, and obey scope.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Class template for generic vector (`create`, `modify`, `multiply scalar`, `display`):**
```cpp
#include <iostream>
using namespace std;

template <class T>
class Vector {
    T *v; int size;
public:
    Vector(int n) : size(n) { v = new T[n]{}; }
    void create() { for (int i = 0; i < size; i++) cin >> v[i]; }
    void modify(int idx, T val) { if (idx >= 0 && idx < size) v[idx] = val; }
    void multiply(T scalar) { for (int i = 0; i < size; i++) v[i] *= scalar; }
    void display() {
        cout << "(";
        for (int i = 0; i < size; i++) cout << v[i] << (i + 1 < size ? ", " : "");
        cout << ")\n";
    }
    ~Vector() { delete[] v; }
};
```

**Q.2 Main program calling deeply nested function with exception handling:**
```cpp
#include <iostream>
#include <stdexcept>
using namespace std;

void level3() { throw runtime_error("Error in deeply nested level3"); }
void level2() { level3(); }
void level1() { level2(); }

int main() {
    try { level1(); }
    catch (const exception &e) { cout << "Caught: " << e.what() << endl; }
    return 0;
}
```

**Q.3 Program to print table of $y = e^{-x}$:**
```cpp
#include <iostream>
#include <cmath>
#include <iomanip>
using namespace std;

int main() {
    cout << fixed << setprecision(4);
    for (double x = 0.0; x <= 2.0; x += 0.5)
        cout << "x = " << x << "  y = " << exp(-x) << endl;
    return 0;
}
```

**Q.4 Class `MAT` ($m \times n$) with matrix operations (`+`, `-`, `*`):**
- Encapsulate `int m, n, data[10][10]` with `read()`, `display()`, `operator+`, `operator-`, and `operator*` (checking $m_1=m_2, n_1=n_2$ for addition/subtraction and $n_1=m_2$ for multiplication).

**Q.5 Concatenate `"Rajasthan"`, `"Technical"`, `"University"` using `+` on `std::string`:**
```cpp
#include <iostream>
#include <string>
using namespace std;

int main() {
    string s1, s2, s3, result;
    cin >> s1 >> s2 >> s3;
    result = s1 + " " + s2 + " " + s3;
    cout << result << endl;
    return 0;
}
```
