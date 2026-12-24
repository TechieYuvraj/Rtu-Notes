---
title: "Unit 3: Requirement Analysis & Structured Modeling"
subject: "SE"
semester: 3
year: 2
unitNumber: 3
description: "Complete RTU 3rd Sem (3CS4-07) SE Unit 3 notes: Requirement Analysis Tasks & Principles, Software Prototyping, Data Dictionary, Finite State Machine (FSM) Models, Structured Analysis (DFD & CFD), and Control & Process Specifications (CSPEC & PSPEC)."
topics:
  - "Requirement Analysis Tasks & Principles"
  - "Software Prototyping & Data Dictionary"
  - "Data Flow & Control Flow Diagrams (DFD/CFD)"
  - "Control & Process Specifications (CSPEC/PSPEC)"
  - "Finite State Machine & Behavioral Modeling"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Requirement Analysis Tasks & Principles

**Requirement Analysis** bridges system-level allocation and software design by refining customer needs into an unambiguous engineering model.

### Seven Requirement Engineering Tasks
1. **Inception**: Establish scope, stakeholders, and basic feasibility.
2. **Elicitation**: Gather requirements via interviews, questionnaires, workshops, and use cases.
3. **Elaboration**: Build technical models (data, functional, behavioral).
4. **Negotiation**: Resolve conflicting requirements and prioritize by cost/risk.
5. **Specification**: Document requirements formally (SRS, models, prototypes).
6. **Validation**: Review and verify consistency, completeness, and testability.
7. **Management**: Track changes, versions, and traceability across the project.

### Core Analysis Principles
1. The **information domain** (data objects, flow, content) must be represented and understood.
2. Models must capture **data, function, and behavior**.
3. **Partitioning**: Decompose complex problems into layered, manageable sub-problems.
4. Move from **essential information** (what the system does) toward **implementation detail** (how it does it).

---

## 2. Software Prototyping & Data Dictionary

### Software Prototyping
- **Throwaway (Rapid) Prototype**: Built quickly to clarify/validate requirements, then discarded before building the production system cleanly.
- **Evolutionary Prototype**: Continuously refined into the final production software.

### Data Dictionary
A structured repository storing definitions of all **data flows, data stores, and data elements** in the analysis model.

| Notation | Meaning | Example |
| :---: | :--- | :--- |
| **`=`** | Is composed of | `Address = Street + City + Pin` |
| **`+`** | And (sequence) | `Name = First + Last` |
| **`[ \| ]`** | Selection (either/or) | `Payment = [Cash \| Card \| UPI]` |
| **`{ }`** | Iteration (0 or more) | `Order = OrderID + {Item}` |
| **`( )`** | Optional element | `Phone = (CountryCode) + Number` |

---

## 3. Structured Analysis: DFD & CFD

### Data Flow Diagram (DFD)
Models how data moves and transforms through a system.

| Symbol | Shape | Meaning |
| :--- | :--- | :--- |
| **External Entity** | Rectangle | Source or sink of data outside the system (e.g., *Customer*) |
| **Process (Bubble)** | Circle / Rounded Box | Transforms incoming data into outgoing data |
| **Data Store** | Open-ended Rectangle | Repository of data at rest (e.g., *Orders DB*) |
| **Data Flow** | Solid Arrow | Data in motion between components |

- **DFD Leveling**:
  - **Level 0 (Context Diagram)**: Entire system shown as **one single process** interacting with external entities.
  - **Level 1 DFD**: Breaks Level-0 process into major subsystems/modules.
  - **Level 2 DFD**: Decomposes Level-1 processes into finer primitive operations.
- **Balancing**: Net inputs and outputs of a parent process must **match** those of its child DFD.

### Control Flow Diagram (CFD)
Extends DFDs for real-time / event-driven systems (Hatley–Pirbhai notation):
- **Dashed Arrows** represent **control signals / events** (boolean triggers, interrupts) rather than data.
- **Control Bar (Solid vertical bar)** routes control flows into a **Control Specification (CSPEC)**.

---

## 4. Process & Control Specifications (PSPEC & CSPEC)

- **Process Specification (PSPEC)**: Describes the internal processing logic of every **primitive (lowest-level) DFD bubble** using:
  - **Structured English** (indented `IF-THEN-ELSE`, `WHILE-DO`).
  - **Decision Tables** (conditions vs. actions matrix for complex business rules).
  - **Decision Trees** or **Pseudocode**.
- **Control Specification (CSPEC)**: Defines how the system **reacts to control events** and activates/deactivates DFD processes using:
  - **State Transition Diagrams (STDs)** / State Transition Matrices.
  - **Process Activation Tables (PAT)** mapping states/events to active processes.

---

## 5. Finite State Machine (FSM) & Behavioral Modeling

**Behavioral Modeling** captures the **dynamic, time-dependent behavior** of a system as it responds to external events.

### Finite State Machine (FSM) Model
An FSM is defined by $(S, \Sigma, \delta, s_0, F)$ and visualized as a **State Transition Diagram**:
- **States** (rounded rectangles): Observable modes of system behavior (e.g., *Idle, Authenticating, Active*).
- **Events**: External stimuli triggering a transition (e.g., *CardInserted, Timeout*).
- **Transitions** (directed arrows): Labeled `Event [Guard] / Action`.
- **Initial State** (filled black circle) and **Final State** (bull's-eye circle).

```
  (●) ──► [ Idle ] ── CardInserted / ReadCard ──► [ PIN_Entry ]
             ▲                                          │
             └──────────── Cancel / EjectCard ──────────┘
```

---

## Important RTU Exam Questions

1. List and explain the **Requirement Engineering tasks** and **Analysis principles**.
2. What is a **Data Dictionary**? Explain its standard notations with an example.
3. Draw **Level 0 (Context) and Level 1 DFDs** for a *Library Management System* or *Online Shopping System*. What is **DFD Balancing**?
4. Differentiate between **DFD and CFD**, and between **PSPEC and CSPEC**.
5. What is **Behavioral Modeling**? Draw a **Finite State Machine (FSM) / State Transition Diagram** for an *ATM* or *Washing Machine*.
