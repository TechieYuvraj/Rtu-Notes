---
title: "Unit 5: Object-Oriented Analysis, Design & UML"
subject: "SE"
semester: 3
year: 2
unitNumber: 5
description: "Complete RTU 3rd Sem (3CS4-07) SE Unit 5 notes: Object-Oriented Analysis (OOA Modeling, CRC Cards, Data Modeling), Object-Oriented Design (OOD Concepts, Class & Object Relationships, Object Modularization), and Introduction to Unified Modeling Language (UML Structural & Behavioral Diagrams)."
topics:
  - "Object-Oriented Analysis & Data Modeling"
  - "OOD Concepts & Class Relationships"
  - "Object Modularization"
  - "Introduction to UML Diagrams"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Object-Oriented Analysis (OOA) & Data Modeling

**Object-Oriented Analysis (OOA)** models *what* a system must do in terms of **real-world domain objects**, their attributes, behaviors, and interactions—rather than separate data and processes.

### OOA Modeling Techniques
1. **Use-Case / Scenario Analysis**: Captures functional requirements from the user's perspective (*Actors* + *Use Cases*).
2. **Noun-Phrase / Class Identification**: Extract nouns from the SRS as candidate classes/attributes and verbs as candidate operations/methods.
3. **CRC (Class–Responsibility–Collaborator) Cards**: Index cards listing a class's name, its responsibilities (what it knows/does), and collaborator classes it interacts with.

### Data Modeling
Defines **data objects**, their **attributes**, and **relationships** (often using **ER Diagrams**) before mapping them into object classes:
- **Cardinality**: $1:1$, $1:N$, $M:N$ (e.g., *One Customer places Many Orders*).
- **Modality**: Optional (`0`) vs. Mandatory (`1`) participation.

| Aspect | Structured Analysis (SA) | Object-Oriented Analysis (OOA) |
| :--- | :--- | :--- |
| **Core Unit** | Functions / Processes + Data Flows | **Objects** (Data + Behavior together) |
| **Primary Tools** | DFD, Data Dictionary, ER Diagram | **Use Cases, Class Diagrams, Sequence Diagrams** |
| **Maintainability** | Changes in data structure affect many functions | Localized inside classes (**Encapsulation**) |

---

## 2. Object-Oriented Design (OOD) & Relationships

**OOD** transforms the OOA model into an implementable software architecture across four design layers: *Subsystem Layer $\to$ Class & Object Layer $\to$ Message Layer $\to$ Responsibilities Layer*.

### Class & Object Relationships

| Relationship | Meaning | UML Notation | Example |
| :--- | :--- | :--- | :--- |
| **Association** | Structural link between classes (with multiplicity) | Solid line `───` | `Teacher` teaches `Student` (`1..*`) |
| **Aggregation** | **Weak `HAS-A`** (part can exist independently) | Hollow diamond `◇──` | `Department ◇── Professor` |
| **Composition** | **Strong `PART-OF`** (part dies with whole) | Filled diamond `◆──` | `House ◆── Room` |
| **Generalization** | **`IS-A`** inheritance hierarchy | Hollow triangle `◁──` | `Car ──▷ Vehicle` |
| **Dependency** | **`USES-A`** (temporary parameter/local use) | Dashed arrow `- - ->` | `Order` uses `PaymentGateway` |
| **Realization** | Class implements an interface contract | Dashed triangle `◁- - -` | `Circle - - -▷ Shape` |

### Object Modularization
Organizes a large set of classes into cohesive **Packages / Subsystems**:
- Group classes that collaborate closely (**High Intra-Package Cohesion**).
- Expose minimal public interfaces between packages (**Low Inter-Package Coupling**, avoiding circular dependencies).

---

## 3. Introduction to Unified Modeling Language (UML)

**UML** (standardized by **OMG**) is a visual modeling language used to specify, visualize, construct, and document software systems.

### UML Structural (Static) Diagrams
1. **Class Diagram**: Shows classes (3-compartment box: *Name*, *Attributes*, *Methods* with `+` public, `-` private, `#` protected), interfaces, and relationships.
2. **Object Diagram**: Snapshot of concrete object instances and their attribute values at a specific instant.
3. **Component Diagram**: Shows physical software artifacts (libraries, executables, APIs) and dependencies.
4. **Deployment Diagram**: Maps software components onto physical hardware **nodes** (servers, clients, devices).
5. **Package Diagram**: Groups related classes/models into modular namespaces.

### UML Behavioral (Dynamic) Diagrams
1. **Use Case Diagram**: Captures system functionality via **Actors**, **Use Cases** (ovals), **System Boundary**, `<<include>>` (mandatory sub-step), and `<<extend>>` (optional behavior).
2. **Sequence Diagram**: Models **time-ordered message exchange** between object **lifelines** (vertical dashed lines) with activation bars.
3. **Communication (Collaboration) Diagram**: Emphasizes structural links and numbered message flow between objects.
4. **Activity Diagram**: Flowchart-like workflow with actions, decision diamonds, **fork/join** parallel bars, and **swimlanes** (roles).
5. **Statechart (State Machine) Diagram**: Tracks an object's lifecycle states and event-triggered transitions.

---

## Important RTU Exam Questions

1. Differentiate between **Structured Analysis (SA)** and **Object-Oriented Analysis (OOA)**. Explain **CRC Cards** and **Data Modeling**.
2. Explain **OOD concepts** and **Object Modularization**.
3. Differentiate between **Association, Aggregation, Composition, Generalization, and Dependency** with UML notations and examples.
4. What is **UML**? Classify all UML diagrams into **Structural** and **Behavioral** diagrams.
5. Draw a **Use Case Diagram**, **Class Diagram**, and **Sequence Diagram** for an *ATM System* or *Library Management System*.
