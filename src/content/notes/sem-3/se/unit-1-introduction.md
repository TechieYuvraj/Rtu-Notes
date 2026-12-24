---
title: "Unit 1: Introduction, SDLC Models & SRS"
subject: "SE"
semester: 3
year: 2
unitNumber: 1
description: "Complete RTU 3rd Sem (3CS4-07) SE Unit 1 notes: Introduction to Software Engineering, Software Crisis, SDLC Models (Waterfall, Prototyping, Iterative, Spiral, RAD, V-Model, Agile), Software Requirements Specification (IEEE 830 SRS), Formal Requirements Specification, and Verification & Validation."
topics:
  - "Introduction & Software Crisis"
  - "Software Life-Cycle (SDLC) Models"
  - "Software Requirements Specification (SRS)"
  - "Formal Requirements Specification"
  - "Verification and Validation (V&V)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction to Software Engineering

**Software** consists of computer programs, associated documentation, and configuration data needed to operate correctly. **Software Engineering** (IEEE) is the application of a systematic, disciplined, quantifiable approach to the development, operation, and maintenance of software.

- **Software Crisis**: Historically, projects suffered from **budget overruns, schedule delays, low quality, and unmaintainable code** due to ad-hoc programming—motivating formal engineering practices.
- **Software vs. Hardware**: Software is logical (not physical), **is engineered rather than manufactured**, and **does not wear out** physically (though it *deteriorates* over time as repeated patches introduce new defects).
- **Key Software Quality Attributes**: Correctness, Reliability, Efficiency, Usability, Maintainability, and Portability.

---

## 2. Software Life-Cycle (SDLC) Models

An **SDLC Model** defines the sequence of phases from conception to retirement: *Feasibility $\to$ Requirements $\to$ Design $\to$ Coding $\to$ Testing $\to$ Deployment & Maintenance*.

| SDLC Model | Core Idea | Best Used When | Key Limitation |
| :--- | :--- | :--- | :--- |
| **Waterfall Model** | Sequential linear phases; next phase starts after previous finishes | Requirements are **well-understood and stable** | Rigid; late defect discovery; poor for changing requirements |
| **V-Model** | Maps each dev phase (left) to a testing phase (right) | High-reliability / safety-critical systems | Rigid like Waterfall |
| **Prototyping Model** | Build a quick working model to clarify user needs before full build | Requirements are **unclear or evolving** | Users may mistake prototype for final system |
| **Iterative / Incremental** | Deliver software in working increments, refining each cycle | Large systems needing early partial delivery | Requires good modular architecture upfront |
| **RAD Model** | Component-based rapid assembly with reusable tools (60–90 days) | Tight deadlines, modular business apps | Needs skilled team; not for high-risk/embedded systems |
| **Spiral Model** *(Boehm)* | Risk-driven 4-quadrant loops (Objectives, **Risk Analysis**, Engineering, Planning) | Large, **high-risk**, expensive projects | Complex; requires strong risk-assessment expertise |
| **Agile / Scrum** | Short iterative **Sprints** (1–4 weeks), continuous feedback & delivery | Rapidly changing requirements | Harder to predict fixed long-term cost/scope |

---

## 3. Software Requirements Specification (SRS)

An **SRS** is a formal contract document (standardized by **IEEE 830**) describing *what* the software must do (*without* specifying *how* to implement it).

### Functional vs. Non-Functional Requirements
- **Functional Requirements**: Specific behaviors, inputs, processing, and outputs (e.g., *"The system shall authenticate users via OTP"*).
- **Non-Functional Requirements**: Quality constraints such as **Performance** (response time $< 2\text{ s}$), **Security**, **Reliability**, **Scalability**, and **Usability**.

### Characteristics of a Good SRS (IEEE 830)
1. **Correct**: Accurately reflects every true stakeholder need.
2. **Unambiguous**: Every requirement has **one and only one** interpretation.
3. **Complete**: Includes all functional, performance, and interface requirements.
4. **Consistent**: No two requirements contradict each other.
5. **Verifiable**: Every requirement can be objectively tested or measured.
6. **Modifiable** & **Traceable**: Easy to update cleanly; each item has a unique ID linked to design/tests.
7. **Ranked for Importance/Stability**: Prioritized (Essential, Conditional, Optional).

---

## 4. Formal Requirements Specification

**Formal Specification** uses **mathematical notation (predicate logic, set theory, algebra)** to express system requirements precisely, eliminating natural-language ambiguity and enabling mathematical proof of correctness.

- **Model-Based Specification**: Defines system state using mathematical structures (sets, relations, functions) and specifies operations via **pre-conditions** and **post-conditions** (e.g., **Z-Notation**, **VDM**, **B-Method**).
- **Algebraic (Axiomatic) Specification**: Defines abstract data types solely through operation signatures and equational **axioms** relating those operations (e.g., `pop(push(S, x)) = S`).
- *Trade-off*: High precision and early bug detection, but steep learning curve and higher upfront effort (used mainly in aerospace, railway signaling, and medical devices).

---

## 5. Verification and Validation (V&V)

| Basis | Verification | Validation |
| :--- | :--- | :--- |
| **Core Question** | *"Are we building the product **right**?"* | *"Are we building the **right** product?"* |
| **Focus** | Conformance to specifications & design | Meeting actual **user/business needs** |
| **Execution** | **Static** (no code execution) | **Dynamic** (executing the software) |
| **Techniques** | Reviews, Walkthroughs, Inspections, Desk-checking | Unit, Integration, System, and Acceptance Testing |
| **Timing** | Performed during/after every phase | Performed on executable builds / final product |

---

## Important RTU Exam Questions

1. What is **Software Engineering** and what caused the **Software Crisis**? Explain why software does not wear out like hardware.
2. Compare **Waterfall, Prototyping, Spiral, and Agile** SDLC models with their advantages, disadvantages, and suitability.
3. What is an **SRS**? Explain its structure (IEEE 830) and the **characteristics of a good SRS**.
4. Differentiate between **Functional and Non-Functional Requirements** with examples.
5. Explain **Formal Requirements Specification** (Model-based vs. Algebraic) and its pros/cons.
6. Differentiate between **Verification and Validation** with suitable examples.
