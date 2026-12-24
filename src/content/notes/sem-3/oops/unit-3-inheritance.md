---
title: "Unit 3: Inheritance, Virtual Base Class & Abstract Classes"
subject: "OOPs"
semester: 3
year: 2
unitNumber: 3
description: "Complete RTU 3rd Sem (3CS4-06) OOPs Unit 3 notes: Inheritance & Visibility Modes, Types of Inheritance (Single, Multilevel, Multiple, Hierarchical, Hybrid), Multiple Inheritance Ambiguity, Virtual Base Class (Diamond Problem), Function Overriding, and Abstract Classes with Pure Virtual Functions."
topics:
  - "Inheritance & Visibility Modes"
  - "Types of Inheritance"
  - "Multiple Inheritance & Virtual Base Class"
  - "Function Overriding"
  - "Abstract Class & Pure Virtual Functions"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Inheritance & Visibility Modes

**Inheritance** allows a new class (**Derived / Child Class**) to acquire the properties and behaviors of an existing class (**Base / Parent Class**), modeling an **`IS-A`** relationship and promoting code reusability.

```cpp
class Derived : public Base {
    // Derived members
};
```

### Inheritance Visibility Modes

| Base Class Member | `public` Derivation | `protected` Derivation | `private` Derivation *(default)* |
| :--- | :---: | :---: | :---: |
| **`public`** | `public` | `protected` | `private` |
| **`protected`** | `protected` | `protected` | `private` |
| **`private`** | Not directly accessible | Not directly accessible | Not directly accessible |

- **Constructor & Destructor Order**: Base constructor executes **first**, then Derived constructor. Destructors execute in **reverse order** (Derived first, then Base).

---

## 2. Types of Inheritance

1. **Single Inheritance**: One base class $\to$ one derived class ($A \to B$).
2. **Multilevel Inheritance**: Derived class acts as a base for another class ($A \to B \to C$).
3. **Hierarchical Inheritance**: Multiple derived classes inherit from one base class ($A \to B$, $A \to C$).
4. **Multiple Inheritance**: One derived class inherits from **two or more base classes** ($A, B \to C$).
5. **Hybrid Inheritance**: Combination of two or more types (commonly Hierarchical + Multiple, forming a **Diamond**).

---

## 3. Multiple Inheritance & Virtual Base Class

### Ambiguity in Multiple Inheritance
If `Base1` and `Base2` both define `void show()`, calling `d.show()` on `class Derived : public Base1, public Base2` causes a **compiler ambiguity error**.
- **Fix**: Qualify with the scope resolution operator: `d.Base1::show();`.

### The Diamond Problem & Virtual Base Class
In hybrid inheritance (`A -> B`, `A -> C`, and `B, C -> D`), class `D` inherits **two separate copies** of `A`'s members (one via `B`, one via `C`), causing ambiguity when accessing `A`'s members from `D`.

```
      A
     / \
    B   C      (virtual public A)
     \ /
      D        (single shared copy of A)
```

**Solution — Virtual Base Class**: Inherit `A` using the `virtual` keyword so `D` receives **only one shared instance** of `A`:
```cpp
class A { public: int x = 10; };
class B : virtual public A {};
class C : virtual public A {};
class D : public B, public C {};

int main() {
    D obj;
    cout << obj.x; // Unambiguous! Single shared copy of A::x
}
```

---

## 4. Function Overriding

**Function Overriding** occurs when a derived class redefines a base class member function with the **exact same name, return type, and parameter list** to provide specialized behavior.

| Basis | Function Overloading | Function Overriding |
| :--- | :--- | :--- |
| **Scope** | Same class (or same scope) | **Base and Derived classes** |
| **Signature** | Must have **different parameters** | Must have **identical parameters** |
| **Binding** | Compile-time (Static) | Runtime (Dynamic, with `virtual`) |

*(To call the overridden base version from a derived object: `obj.Base::display();`.)*

---

## 5. Abstract Class & Pure Virtual Functions

### Pure Virtual Function
A virtual function declared with **`= 0`** in the base class, having no implementation there and acting as a **mandatory interface contract** for derived classes:
```cpp
class Shape {
public:
    virtual void draw() = 0; // Pure virtual function
    virtual ~Shape() {}      // Virtual destructor
};
```

### Abstract Class
A class containing **at least one pure virtual function** is an **Abstract Class**.
- **Cannot be instantiated** (`Shape s;` is a compile error).
- Can be used to declare **pointers and references** (`Shape *s = new Circle();`) to achieve runtime polymorphism.
- Any derived class that fails to override **all** pure virtual functions also becomes an abstract class.

---

## Important RTU Exam Questions

1. Explain **Inheritance** and all **visibility modes** (`public`, `protected`, `private`) with a summary table.
2. Explain the **5 types of inheritance** in C++ with class diagrams and code snippets.
3. What is the **Diamond Problem** in Multiple/Hybrid Inheritance? How does a **Virtual Base Class** resolve it?
4. Differentiate between **Function Overloading** and **Function Overriding** with examples.
5. Define an **Abstract Class** and a **Pure Virtual Function**. Write a C++ program demonstrating an abstract base class `Shape` with derived classes `Circle` and `Rectangle`.
