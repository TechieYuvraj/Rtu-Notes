---
title: "Unit 1: Introduction to OOP & Classes"
subject: "OOPs"
semester: 3
year: 2
unitNumber: 1
description: "Complete RTU 3rd Sem (3CS4-06) OOPs Unit 1 notes: Programming Paradigms (POP vs OOP), Characteristics of OOP, Class, Object, Data Members & Member Functions, Structures in C++, Access Specifiers, Defining Member Functions Inside & Outside Class, and Array of Objects."
topics:
  - "Programming Paradigms (POP vs OOP)"
  - "Characteristics of OOP"
  - "Class, Object, Data Members & Functions"
  - "Structures in C++ & Access Specifiers"
  - "Member Functions (Inside/Outside) & Array of Objects"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Programming Paradigms (POP vs. OOP)

A **Programming Paradigm** is a fundamental style or approach to structuring and writing computer programs:
- **Procedural-Oriented Programming (POP)**: Organizes code around functions/procedures operating on global or local data (e.g., C, Pascal).
- **Object-Oriented Programming (OOP)**: Organizes code around **objects** that bundle data and behavior together (e.g., C++, Java, Python).
- **Functional / Logic Paradigms**: Emphasize pure functions (Haskell) or formal logic rules (Prolog).

| Basis | Procedural (POP) | Object-Oriented (OOP) |
| :--- | :--- | :--- |
| **Primary Focus** | Functions / algorithms | **Data & Objects** |
| **Design Approach** | **Top-Down** | **Bottom-Up** |
| **Data Security** | Poor (global data is freely accessible) | **High** (data hiding via `private`/`protected`) |
| **Code Reusability** | Limited (function calls) | High (**Inheritance & Polymorphism**) |
| **Overloading** | Not supported | Function & operator overloading supported |

---

## 2. Characteristics of OOP

1. **Encapsulation**: Binding data members and member functions into a single unit (`class`) and restricting direct access (**Data Hiding**).
2. **Abstraction**: Exposing only essential interfaces while hiding complex internal implementation details.
3. **Inheritance**: Allowing a derived class to acquire properties and methods of a base class (`IS-A` relationship), promoting reusability.
4. **Polymorphism**: *"Many forms"* — the ability of a single function/operator/object to behave differently in different contexts (compile-time overloading & runtime overriding).
5. **Dynamic Binding (Late Binding)**: Linking a function call to its code at **runtime** (via `virtual` functions).
6. **Message Passing**: Objects communicate by invoking each other's member functions.

---

## 3. Class, Object, Data Members & Member Functions

- **Class**: A user-defined blueprint/template specifying **data members** (attributes) and **member functions** (methods). Defining a class allocates **no memory** (except for `static` members).
- **Object**: A runtime **instance** of a class. Memory is allocated for each object's non-static data members upon creation.

```cpp
class Student {
private:
    int rollNo;          // Data member (hidden)
    string name;
public:
    void setData(int r, string n) { // Member function
        rollNo = r;
        name = n;
    }
    void display();      // Declaration only
};
```

---

## 4. Structures in C++ & Access Specifiers

### Structures in C++ vs. Class
Unlike C structures, a **`struct` in C++** can contain member functions, constructors, and access specifiers.

| Feature | `struct` in C++ | `class` in C++ |
| :--- | :--- | :--- |
| **Default Access Specifier** | **`public`** | **`private`** |
| **Default Inheritance** | `public` | `private` |
| **Typical Use** | Passive data aggregates (POD) | Full encapsulation & abstraction |

### Access Specifiers

| Specifier | Same Class | Derived Class | Outside Class (`main`) |
| :--- | :---: | :---: | :---: |
| **`private`** | Yes | No | No |
| **`protected`** | Yes | Yes | No |
| **`public`** | Yes | Yes | Yes |

*(**Friend functions/classes** can bypass `private` and `protected` restrictions when explicitly declared with `friend` inside the class.)*

---

## 5. Defining Member Functions Inside & Outside Class

1. **Inside the Class**: Written directly inside the class body. The compiler treats such functions as **implicitly `inline`**, replacing small calls with function code to reduce call overhead.
2. **Outside the Class**: Declared inside the class and defined outside using the **Scope Resolution Operator (`::`)**:
   ```cpp
   // ReturnType ClassName::FunctionName(parameters)
   void Student::display() {
       cout << rollNo << " : " << name << endl;
   }
   ```
   *(You can still make an outside function inline by prefixing its definition with the `inline` keyword.)*

---

## 6. Array of Objects

An **Array of Objects** stores multiple instances of the same class in contiguous memory, accessed via an index `0..n-1`:

```cpp
#include <iostream>
using namespace std;

class Employee {
    int id;
    float salary;
public:
    void input() { cin >> id >> salary; }
    void show()  { cout << "ID: " << id << ", Salary: " << salary << "\n"; }
};

int main() {
    Employee emp[3]; // Array of 3 Employee objects
    for (int i = 0; i < 3; i++) emp[i].input();
    for (int i = 0; i < 3; i++) emp[i].show();
    return 0;
}
```

---

## Important RTU Exam Questions

1. Differentiate between **Procedural-Oriented Programming (POP)** and **Object-Oriented Programming (OOP)**.
2. Explain the core **characteristics of OOP** (Encapsulation, Abstraction, Inheritance, Polymorphism, Dynamic Binding) with examples.
3. Differentiate between **`struct` and `class` in C++** and explain **`public`, `private`, and `protected`** access specifiers.
4. Explain how member functions are defined **inside and outside** a class using the **scope resolution operator (`::`)**.
5. Write a C++ program using an **Array of Objects** to store and display details of $n$ students or employees.
