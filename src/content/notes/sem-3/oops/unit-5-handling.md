---
title: "Unit 5: Exception Handling, Templates, Streams & File Handling"
subject: "OOPs"
semester: 3
year: 2
unitNumber: 5
description: "Complete RTU 3rd Sem (3CS4-06) OOPs Unit 5 notes: Exception Handling (try, throw, catch, rethrowing), Function & Class Templates, C++ Stream Class Hierarchy (Formatted & Unformatted I/O), and File Handling (ifstream, ofstream, fstream, modes, binary I/O & random access)."
topics:
  - "Exception Handling (try, throw, catch)"
  - "Function & Class Templates"
  - "Stream Class Hierarchy & I/O"
  - "File Handling & Random Access"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Exception Handling

**Exception Handling** separates error-handling logic from normal program flow using three keywords: **`try`**, **`throw`**, and **`catch`**.

- **`try`**: Encloses code that might throw an exception.
- **`throw`**: Raises an exception object when an error occurs.
- **`catch`**: Handles the thrown exception of a matching type.

```cpp
#include <iostream>
#include <stdexcept>
using namespace std;

double divide(double a, double b) {
    if (b == 0) throw runtime_error("Division by zero!");
    return a / b;
}

int main() {
    try {
        cout << divide(10, 0);
    } catch (const runtime_error &e) {
        cout << "Error: " << e.what() << endl;
    } catch (...) { // Catch-all handler (must be last)
        cout << "Unknown exception caught\n";
    }
    return 0;
}
```

- **Multiple `catch` Blocks**: Checked in top-to-bottom order; put derived exception types *before* base types, and `catch (...)` last.
- **Rethrowing**: Inside a `catch` block, `throw;` forwards the current exception to an outer `try–catch`.
- **Stack Unwinding**: When an exception is thrown, destructors of all local automatic objects in exited blocks are called automatically.

---

## 2. Templates (Generic Programming)

**Templates** allow writing type-independent (generic) functions and classes so the same logic works for `int`, `double`, `string`, etc., without code duplication.

### Function Template
```cpp
template <typename T>
T getMax(T a, T b) {
    return (a > b) ? a : b;
}
// Usage: getMax(3, 7);  or  getMax(3.5, 2.1);
```
- Can be **overloaded** with multiple template parameters (`template <typename T1, typename T2>`) or a non-template specialization.

### Class Template
```cpp
template <class T>
class Box {
    T value;
public:
    Box(T v) : value(v) {}
    T getValue() const { return value; }
};
// Usage: Box<int> b1(10);  Box<string> b2("RTU");
```
*(The C++ **Standard Template Library (STL)**—`vector`, `stack`, `map`, `sort`—is built on class and function templates.)*

---

## 3. Stream Classes in C++

A **Stream** is a sequence of bytes flowing between a program and an I/O device.

```
            ios
          /     \
     istream    ostream
       |  \    /  |
   ifstream iostream ofstream
              |
           fstream
```

- **Predefined Streams**: `cin` (`istream`), `cout` (`ostream`, buffered), `cerr` (unbuffered error), `clog` (buffered error).
- **Unformatted I/O**: `cin.get(ch)`, `cout.put(ch)`, `cin.getline(buf, n)`, `istream::read()`, `ostream::write()`.
- **Formatted I/O (`<iomanip>` Manipulators & `ios` Functions)**:
  - `setw(n)`: Sets minimum field width for the next output.
  - `setprecision(n)` + `fixed`: Controls decimal precision.
  - `setfill(c)`: Sets padding character.
  - `left` / `right`: Alignment inside field width.

---

## 4. File Handling (`<fstream>`)

C++ provides three file stream classes in `<fstream>`:
- **`ifstream`**: Input (reading from files; default mode `ios::in`).
- **`ofstream`**: Output (writing to files; default mode `ios::out`).
- **`fstream`**: Bidirectional (reading and writing).

### File Opening Modes

| Mode Flag | Meaning |
| :--- | :--- |
| **`ios::in`** | Open for reading |
| **`ios::out`** | Open for writing (truncates existing content by default) |
| **`ios::app`** | Append mode (all writes go to end of file) |
| **`ios::ate`** | Opens and moves pointer to end (can still seek anywhere) |
| **`ios::trunc`** | Discard existing file contents if it exists |
| **`ios::binary`** | Open in binary mode (no newline translation) |

### Text & Binary File Example
```cpp
#include <fstream>
using namespace std;

int main() {
    ofstream fout("data.txt", ios::out);
    fout << "RTU Notes\n";
    fout.close();

    ifstream fin("data.txt");
    string line;
    while (getline(fin, line)) { /* process line */ }
    fin.close();
}
```
- **Binary I/O**: `fout.write((char*)&obj, sizeof(obj));` and `fin.read((char*)&obj, sizeof(obj));`.

### Random Access File Pointers
- **`seekg(offset, origin)`** / **`tellg()`**: Move / query **get (read)** pointer.
- **`seekp(offset, origin)`** / **`tellp()`**: Move / query **put (write)** pointer.
- **Origin Constants**: `ios::beg` (beginning), `ios::cur` (current position), `ios::end` (end of file).

---

## Important RTU Exam Questions

1. Explain **Exception Handling** in C++ (`try`, `throw`, `catch`, multiple `catch`, and `catch(...)`) with a division-by-zero example.
2. What is a **Template**? Write a C++ program using a **Function Template** (e.g., generic `swap` or array sort) and a **Class Template** (e.g., generic `Stack`).
3. Draw the **C++ Stream Class Hierarchy** and explain formatted vs. unformatted I/O functions/manipulators.
4. Explain **`ifstream`, `ofstream`, and `fstream`** along with all **file opening modes**.
5. Differentiate between **Text and Binary files**, and explain **`seekg()`, `seekp()`, `tellg()`, and `tellp()`** for random file access.
