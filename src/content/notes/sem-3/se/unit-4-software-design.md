---
title: "Unit 4: Software Design"
subject: "SE"
semester: 3
year: 2
unitNumber: 4
description: "Complete RTU 3rd Sem (3CS4-07) SE Unit 4 notes: Software Design Fundamentals, Effective Modular Design (Cohesion & Coupling), Data Design, Architectural Design (Styles, Structure Chart, Transform & Transaction Mapping), Procedural Design (PDL, Flowcharts), and Design Documentation (IEEE 1016 SDD)."
topics:
  - "Design Fundamentals & Concepts"
  - "Effective Modular Design (Cohesion & Coupling)"
  - "Data, Architectural & Procedural Design"
  - "Design Documentation (IEEE 1016)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Software Design Fundamentals

**Software Design** translates the SRS (*what* the system must do) into a technical blueprint (*how* to build it).

### Core Design Concepts
1. **Abstraction**: Focus on essential behavior at a high level while suppressing lower-level details (*Procedural* vs. *Data Abstraction*).
2. **Stepwise Refinement**: Top-down elaboration from macro-level statements to detailed procedural logic.
3. **Modularity**: Dividing software into separately named, addressable components (**modules**). Too few modules $\to$ high module complexity; too many $\to$ high integration/interface cost; an **optimal module count** minimizes total cost.
4. **Information Hiding *(Parnas)***: Each module hides its internal data structures and implementation choices behind a clean interface.
5. **Control Hierarchy**: Structural organization of modules measured by **Depth** (levels of control), **Width** (span), **Fan-out** (modules directly controlled), and **Fan-in** (modules calling a given module—high fan-in indicates good reuse).
6. **Refactoring**: Restructuring internal code to improve readability and maintainability without changing external behavior.

---

## 2. Effective Modular Design: Cohesion & Coupling

A well-designed modular system achieves **High Cohesion** and **Low Coupling**.

### Cohesion *(Intra-module functional strength — High is Best)*
| Type | Description | Quality |
| :--- | :--- | :---: |
| **Functional** | Every element contributes to **one single, well-defined task** (e.g., `computeTax()`) | **Best** |
| **Sequential** | Output of one part is input to the next (pipeline inside a module) | Good |
| **Communicational** | Elements operate on the same input/output data structure | Good |
| **Procedural** | Elements grouped only because they follow a sequence of steps | Moderate |
| **Temporal** | Elements grouped because they run at the same time (e.g., `initSystem()`) | Low |
| **Logical** | Logically similar tasks selected via a control flag (e.g., `handleAllIO()`) | Poor |
| **Coincidental** | Unrelated elements thrown together arbitrarily | **Worst** |

### Coupling *(Inter-module dependency — Low is Best)*
| Type | Description | Quality |
| :--- | :--- | :---: |
| **Data Coupling** | Modules share only necessary **simple data parameters** | **Best (Lowest)** |
| **Stamp Coupling** | Modules pass an entire composite struct/object when only part is needed | Good |
| **Control Coupling** | One module passes a **control flag** dictating the other's execution flow | Moderate |
| **External Coupling** | Modules depend on shared external hardware/protocol/file format | Poor |
| **Common Coupling** | Multiple modules read/write **shared global data** | Very Poor |
| **Content Coupling** | One module directly modifies/branches into the internals of another | **Worst (Highest)** |

---

## 3. Data, Architectural & Procedural Design

### 1. Data Design
Transforms analysis-phase **Data Dictionary** and **ER models** into concrete data structures (arrays, trees, hash tables) and normalized database schemas, enforcing encapsulation and controlled access.

### 2. Architectural Design
Defines the high-level system structure, components, and their interactions:
- **Common Architectural Styles**:
  - **Layered Architecture**: Stack of layers (UI $\to$ Business Logic $\to$ Data Access) where each layer serves the one above.
  - **Client–Server**: Clients request services from centralized servers over a network.
  - **Pipe-and-Filter**: Data streams pass sequentially through independent transformation filters.
  - **Model–View–Controller (MVC)**: Separates data (*Model*), presentation (*View*), and input logic (*Controller*).
- **Structured Design (DFD $\to$ Structure Chart)**:
  - **Transform Mapping**: Used when data flows sequentially (*Input $\to$ Transform $\to$ Output*).
  - **Transaction Mapping**: Used when a single input (*Transaction Center*) dispatches control to one of many action branches.

### 3. Procedural (Component-Level) Design
Specifies the internal algorithmic logic of each module after architecture is fixed, using:
- **Structured Programming**: Every algorithm is built from only **Sequence**, **Selection (`if-else`, `switch`)**, and **Iteration (`for`, `while`)**—eliminating unstructured `goto`.
- **Tools**: **Flowcharts** (graphical control flow), **Decision Tables** (multi-condition rules), and **PDL (Program Design Language / Pseudocode)**.

---

## 4. Software Design Documentation (IEEE 1016 SDD)

The **Software Design Description (SDD)** is the formal blueprint used by developers, testers, and maintainers.

**Standard Sections of an SDD**:
1. **Introduction**: Purpose, scope, definitions, references.
2. **Architectural Design**: System decomposition, structure charts, architectural style, and rationale.
3. **Data Design**: Data structures, ER/database schemas, and data dictionary mappings.
4. **Component & Interface Design**: Module-level APIs, parameters, pre/post-conditions, and external UI/hardware interfaces.
5. **Procedural Details**: PDL/pseudocode, algorithms, and error handling for complex modules.
6. **Requirements Traceability Matrix (RTM)**: Maps every SRS requirement ID to its corresponding design module(s).

---

## Important RTU Exam Questions

1. Explain **Software Design Fundamentals** (Abstraction, Refinement, Modularity, Information Hiding, Fan-in, Fan-out).
2. Define **Cohesion and Coupling**. List all types of cohesion and coupling in order from best to worst. Why is *"High Cohesion, Low Coupling"* ideal?
3. Explain **Data, Architectural, and Procedural Design** in detail.
4. Compare **Transform Mapping** and **Transaction Mapping** in Structured Design.
5. What is a **Software Design Document (SDD)**? Explain its purpose and key sections (IEEE 1016).
