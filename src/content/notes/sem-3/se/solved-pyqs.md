---
title: "Solved PYQs"
subject: "SE"
semester: 3
year: 2
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Software Engineering (RTU Semester 3 — 3CS4-07 / 3AID4-07, Code 3E1205) for 2025–26, January 2025, and January/February 2024."
topics:
  - "SDLC Models (Waterfall, Spiral, Incremental, Prototyping, V-Model)"
  - "Requirement Analysis, SRS & Data Dictionary"
  - "COCOMO & Function Point Estimation"
  - "Structured Analysis & Design (DFD, CFD, FSM, Coupling & Cohesion)"
  - "Object-Oriented Analysis & Design (OOA, OOD, UML)"
  - "Software Quality, Reliability, Verification, Validation & Debugging"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 3 Software Engineering** (`3CS4-07` / `3AID4-07`, Paper Code `3E1205`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. III-Sem (Main & Back) 2025–26 (`3E1205`)

- **Course / Subject:** `3CS4-07` Software Engineering (`AID, CAI, CS, IT, CCS, CDS, CIT, CSD, CSR, AI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Explain the requirement analysis of software design life cycle.
**Answer:**  
Requirement analysis is the phase of SDLC where user needs are elicited, analyzed, validated, and documented to define *what* the software must do, removing ambiguities and conflicts before design begins.

---

#### Q.2 Define SRS.
**Answer:**  
A **Software Requirements Specification (SRS)** is a formal document describing the functional and non-functional requirements, external interfaces, and constraints of a proposed software system, serving as a contract between client and developers.

---

#### Q.3 Explain LOC estimation.
**Answer:**  
**Lines of Code (LOC)** estimation predicts software size by counting or estimating the number of source-code lines (excluding comments and blank lines), typically measured in **KLOC** (thousand lines of code), to estimate effort and cost.

---

#### Q.4 Define effort estimation.
**Answer:**  
**Effort estimation** is the process of predicting the total human work (measured in **person-months** or **person-hours**) required to develop, test, and deliver a software project based on its size and complexity.

---

#### Q.5 Explain Data dictionary. Where it is used.
**Answer:**  
A **Data Dictionary** is a centralized repository containing metadata (names, types, formats, ranges, and descriptions) of all data items and data stores. It is used in **structured analysis** alongside DFDs and database design.

---

#### Q.6 What do you mean by procedural design?
**Answer:**  
**Procedural design** transforms structural architectural components into detailed algorithmic logic using constructs like sequence, selection, and iteration, represented via flowcharts, pseudocode, or decision tables.

---

#### Q.7 Explain design principles.
**Answer:**  
Software design principles—such as **abstraction, modularity, information hiding, stepwise refinement, high cohesion, and low coupling**—guide developers in creating maintainable, scalable, and understandable software architectures.

---

#### Q.8 Define data Modelling.
**Answer:**  
**Data modelling** is the process of creating a conceptual representation of data objects, their attributes, and the relationships among them—commonly depicted using **Entity-Relationship (ER) diagrams**—independent of physical implementation.

---

#### Q.9 Explain design documentation.
**Answer:**  
**Design documentation** (Software Design Description, SDD) records the system's architecture, modules, data structures, interfaces, and algorithms so developers, testers, and maintainers can understand and implement the system consistently.

---

#### Q.10 Name two key OOD concepts.
**Answer:**  
Two key Object-Oriented Design (OOD) concepts are **Encapsulation** (bundling data and methods while hiding internal details) and **Inheritance** (deriving new classes from existing ones to promote code reuse).

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain verification and validation in software engineering.
**Answer:**  
Verification and Validation (V&V) are complementary quality assurance activities ensuring software meets both technical specifications and user needs:

| Feature | Verification | Validation |
| :--- | :--- | :--- |
| **Core Question** | *"Are we building the product right?"* | *"Are we building the right product?"* |
| **Focus** | Conformance to specifications, design, and standards | Fulfillment of actual user/business requirements |
| **Nature** | **Static** (no code execution) | **Dynamic** (code execution) |
| **Techniques** | Reviews, walkthroughs, inspections, desk-checking | Unit testing, integration testing, system testing, UAT |
| **Timing** | Performed throughout all SDLC phases | Performed after implementation/integration |

Both are essential: verification catches defects early at low cost, while validation confirms the working software solves the real-world problem.

---

#### Q.2 Explain cohesion and coupling in effective modular design.
**Answer:**  
Effective modular design aims for **high cohesion** within modules and **low coupling** between modules:

1. **Cohesion (Intra-module strength):** Measures how closely the elements inside a single module belong together.
   - *High Cohesion (Desirable):* Functional cohesion (module performs one well-defined task), Sequential cohesion.
   - *Low Cohesion (Undesirable):* Coincidental cohesion (unrelated tasks grouped together).
2. **Coupling (Inter-module dependence):** Measures the degree of interdependence between two modules.
   - *Low Coupling (Desirable):* Data coupling (modules share only simple parameters).
   - *High Coupling (Undesirable):* Content coupling (one module modifies another's internal data/code), Common coupling (shared global data).

**Why it matters:** High cohesion and low coupling make modules easier to understand, test, reuse, and modify independently without causing ripple effects across the system.

---

#### Q.3 Explain risk analysis in software project management.
**Answer:**  
**Risk analysis** is the systematic process of identifying, evaluating, and prioritizing potential threats that could negatively impact a software project's schedule, budget, quality, or scope.

**Steps in Risk Analysis:**
1. **Risk Identification:** Listing possible technical, project, business, and external risks (e.g., requirement changes, staff turnover, technology failure).
2. **Risk Projection (Estimation):** Assessing each risk on two dimensions:
   - *Probability* ($P$) that the risk will occur.
   - *Impact* ($I$) or consequence if it occurs.
   - **Risk Exposure:** $\text{RE} = P \times I$.
3. **Risk Prioritization:** Ranking risks in a Risk Table by Risk Exposure to focus on high-impact/high-probability threats.
4. **Risk Mitigation, Monitoring, and Management (RMMM):** Designing preventive actions, tracking risk indicators, and preparing contingency plans.

---

#### Q.4 Differentiate Data flow diagrams (DFDs) and control flow diagram (CFDs).
**Answer:**

| Basis | Data Flow Diagram (DFD) | Control Flow Diagram (CFD) |
| :--- | :--- | :--- |
| **Purpose** | Models how **data** moves and is transformed in a system | Models **control signals, events, and execution flow** |
| **Key Elements** | Processes, data flows, data stores, external entities | Control processes, control flows (dashed arrows), events/triggers |
| **Focus** | *What* data is processed and *where* it is stored | *When* and *under what conditions* processes execute |
| **Best Suited For** | Information systems, business/MIS applications | Real-time, embedded, and event-driven systems |
| **Execution Order** | Does **not** explicitly show sequence/branching | Explicitly shows sequence, conditions, and interrupts |

---

#### Q.5 Define architectural design with help of examples.
**Answer:**  
**Architectural design** defines the high-level structure of a software system by decomposing it into major components (subsystems), specifying their responsibilities, and defining how they interact and communicate.

**Common Architectural Styles with Examples:**
1. **Layered Architecture:** Organizes the system into hierarchical layers where each layer provides services to the layer above (e.g., **OSI network model** or an e-commerce app with Presentation, Business Logic, and Data Access layers).
2. **Client-Server Architecture:** Separates service providers (servers) from service requesters (clients) over a network (e.g., **Web browser communicating with a web/database server**).
3. **Pipe-and-Filter Architecture:** Data flows through sequential processing filters connected by pipes (e.g., **Compilers** with lexical, syntax, and semantic passes, or Unix shell pipelines).

---

#### Q.6 Explain class and object relationships in object oriented design.
**Answer:**  
In Object-Oriented Design (OOD), classes and objects interact through well-defined structural and behavioral relationships:

1. **Association:** A general structural relationship where objects of one class use or interact with objects of another (e.g., `Student` enrolls in `Course`). Includes multiplicity (`1..*`).
2. **Aggregation ("has-a", weak ownership):** A whole-part relationship where the part can exist independently of the whole (e.g., `Department` has `Professor`).
3. **Composition ("owns-a", strong ownership):** A strong whole-part relationship where the part's lifecycle depends on the whole (e.g., `House` consists of `Room`; deleting `House` deletes `Room`).
4. **Generalization / Inheritance ("is-a"):** A subclass inherits attributes and methods from a superclass (e.g., `Car` is a `Vehicle`).
5. **Dependency ("uses-a"):** A temporary relationship where one class uses another as a parameter or local variable.

---

#### Q.7 Define UML in object oriented modeling.
**Answer:**  
**Unified Modeling Language (UML)** is a standardized, general-purpose visual modeling language used in software engineering to specify, visualize, construct, and document the artifacts of an object-oriented software system.

**Key Characteristics:**
- Developed by Booch, Rumbaugh, and Jacobson (standardized by OMG).
- Language-independent (works with Java, C++, Python, etc.).
- Provides **Structural Diagrams** (Class, Object, Component, Deployment) to model static architecture and **Behavioral Diagrams** (Use Case, Sequence, Activity, Statechart) to model dynamic interactions and state transitions.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain waterfall model of software development model with their advantages and disadvantages.
**Answer:**  
The **Waterfall Model** (proposed by Winston Royce) is the classical, sequential Software Development Life Cycle (SDLC) model where progress flows steadily downward through distinct phases, like a waterfall. Each phase must be completed and signed off before the next begins.

```text
+------------------------+
|  Requirement Analysis  |
+-----------+------------+
            |
            v
+------------------------+
|     System Design      |
+-----------+------------+
            |
            v
+------------------------+
|     Implementation     |
+-----------+------------+
            |
            v
+------------------------+
|        Testing         |
+-----------+------------+
            |
            v
+------------------------+
|       Deployment       |
+-----------+------------+
            |
            v
+------------------------+
|      Maintenance       |
+------------------------+
```

**Phases:**
1. **Requirement Analysis & Specification:** Gather and freeze all requirements in the SRS.
2. **System & Software Design:** Convert SRS into architectural, data, and module designs.
3. **Implementation & Unit Testing:** Write code for individual modules and verify them.
4. **Integration & System Testing:** Combine modules and test the entire system against the SRS.
5. **Deployment:** Deliver the software to the customer environment.
6. **Maintenance:** Fix post-release bugs, adapt to new environments, and add minor enhancements.

**Advantages:**
- Simple, easy to understand, and straightforward to manage.
- Clear milestones, deliverables, and documentation at every stage.
- Works well for small or stable projects where requirements are well understood upfront.

**Disadvantages:**
- **Rigid and inflexible:** Difficult and costly to accommodate requirement changes once a phase is complete.
- **Late working software:** No working product is visible until late in the life cycle.
- **High risk:** Errors in early requirements or design are often discovered only during testing.
- **Unsuitable** for complex, long-term, or uncertain projects.

---

#### Q.2 COCOMO Numerical (50 KLOC, Semi-Detached)
**Problem Statement:**  
A software project is estimated to have $50,000$ lines of code (LOC), i.e., $50\text{ KLOC}$. This project is **semi-detached** type. Calculate:
1. Effort (in person-months)
2. Development time (in months)
3. Average staffing

Given for Basic COCOMO (Semi-detached): $a_b = 3.0,\; b_b = 1.12,\; c_b = 2.5,\; d_b = 0.35$.

**Solution:**

1. **Effort ($E$):**
   $$E = a_b \times (\text{KLOC})^{b_b}$$
   $$E = 3.0 \times (50)^{1.12}$$
   Since $(50)^{1.12} \approx 79.956$:
   $$E = 3.0 \times 79.956 \approx \mathbf{239.87\text{ person-months (PM)}}$$

2. **Development Time ($D$):**
   $$D = c_b \times (E)^{d_b}$$
   $$D = 2.5 \times (239.87)^{0.35}$$
   Since $(239.87)^{0.35} \approx 6.807$:
   $$D = 2.5 \times 6.807 \approx \mathbf{17.02\text{ months}}$$

3. **Average Staffing ($\text{SS}$):**
   $$\text{Average Staffing} = \frac{E}{D} = \frac{239.87}{17.02} \approx \mathbf{14.09\text{ persons}} \quad (\approx 14\text{ persons})$$

---

#### Q.3 Explain finite state machine (FSM). Explain its components and applications in software development.
**Answer:**  
A **Finite State Machine (FSM)** is a mathematical model of computation used to design systems that can be in exactly one of a finite number of states at any given time and transition between states in response to external inputs or events.

**Formal Definition:** An FSM is a 5-tuple $M = (Q, \Sigma, \delta, q_0, F)$:
1. **$Q$ (Finite Set of States):** Distinct conditions/modes of the system (e.g., *Idle, Authenticating, Active*).
2. **$\Sigma$ (Input Alphabet / Events):** Finite set of external triggers or inputs causing transitions.
3. **$\delta$ (Transition Function):** Mapping $\delta: Q \times \Sigma \to Q$ defining the next state given the current state and input.
4. **$q_0$ (Initial State):** The state in which the system starts ($q_0 \in Q$).
5. **$F$ (Final / Accepting States):** Set of terminal states ($F \subseteq Q$).

*(In Mealy/Moore machines, an output alphabet $\Delta$ and output function are also included.)*

**Applications in Software Development:**
- **Lexical Analysis & Compilers:** Tokenizing source code using regular expressions and deterministic/non-deterministic finite automata.
- **UI & Workflow Navigation:** Modeling wizard steps, login flows, and order-processing lifecycles.
- **Network Protocols:** Managing TCP connection states (`LISTEN`, `SYN-SENT`, `ESTABLISHED`, `CLOSED`).
- **Embedded & Real-Time Systems:** Controlling traffic lights, vending machines, ATMs, and elevator controllers.
- **Game AI:** Switching character behaviors (*Patrol, Chase, Attack, Flee*).

---

#### Q.4 Define behavioural modeling. Explain its techniques and significance in structured analysis.
**Answer:**  
**Behavioural modeling** represents how a software system responds dynamically to external events, stimuli, and time-dependent conditions. While data and functional models show *what* data exists and *how* it is transformed, behavioural modeling shows *when* and *why* the system changes its state.

**Techniques in Structured Analysis:**
1. **State Transition Diagrams (STD) / Statechart Diagrams:**
   - Show all possible states of a system/object, the events that trigger transitions, guard conditions, and resulting actions.
2. **Control Flow Diagrams (CFD) & Control Specifications (CSPEC):**
   - Extend DFDs with dashed control flows and a Process Activation Table (PAT) to show which processes are turned on/off by specific events.
3. **Sequence / Event-Trace Diagrams:**
   - Illustrate the time-ordered sequence of messages/events exchanged between external entities and system components.
4. **Decision Tables & Decision Trees:**
   - Capture complex combinations of conditions and corresponding system actions unambiguously.

**Significance in Structured Analysis:**
- Essential for **real-time and event-driven systems** where timing and state history dictate behavior.
- Bridges the gap between static requirements (SRS/DFD) and dynamic control design.
- Helps uncover missing edge cases, invalid state transitions, and deadlock conditions early before coding.

---

#### Q.5 Function Point Numerical
**Problem Statement:**  
Consider a project with the following functional units:
- $10$ low External Inputs (EI)
- $12$ high External Outputs (EO)
- $20$ low Internal Logical Files (ILF)
- $15$ high External Interface Files (EIF)
- $12$ average External Inquiries (EQ)
- Complexity Adjustment Factor ($\text{CAF}$) $= 1.10$

Calculate the **Unadjusted Function Point (UFP)** and **Adjusted Function Point (FP)** counts.

**Solution:**

1. **Unadjusted Function Point ($\text{UFP}$):**

| Functional Unit | Count | Complexity | Weighting Factor | Contribution ($\text{Count} \times \text{Weight}$) |
| :--- | :---: | :---: | :---: | :---: |
| External Input (EI) | 10 | Low | 3 | $10 \times 3 = 30$ |
| External Output (EO) | 12 | High | 7 | $12 \times 7 = 84$ |
| External Inquiries (EQ) | 12 | Average | 4 | $12 \times 4 = 48$ |
| Internal Logical Files (ILF) | 20 | Low | 7 | $20 \times 7 = 140$ |
| External Interface Files (EIF) | 15 | High | 10 | $15 \times 10 = 150$ |
| **Total ($\text{UFP}$)** | | | | **$\mathbf{452}$** |

$$\text{UFP} = 30 + 84 + 48 + 140 + 150 = \mathbf{452}$$

2. **Adjusted Function Point ($\text{FP}$):**
   $$\text{FP} = \text{UFP} \times \text{CAF} = 452 \times 1.10 = \mathbf{497.2}$$

---

## Paper 2: B.Tech. III-Sem (Main/Back) Examination, January 2025 (`3E1205`)

- **Course / Subject:** `3AID4-07` Software Engineering (`AID, CAI, CS, IT`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 State any four attributes of good software.
**Answer:**  
1. **Maintainability:** Easy to modify and fix defects.
2. **Dependability & Security:** Reliable, safe, and protected against unauthorized access.
3. **Efficiency:** Optimal use of CPU, memory, and response time.
4. **Acceptability (Usability):** Understandable and easy to use by target users.

---

#### Q.2 Define software quality assurance.
**Answer:**  
**Software Quality Assurance (SQA)** is an umbrella set of planned, systematic activities—such as standards enforcement, reviews, audits, and testing—applied throughout the SDLC to ensure the software meets specified quality requirements.

---

#### Q.3 Define the term software security.
**Answer:**  
**Software security** is the practice of engineering software so that it continues to function correctly under malicious attack, protecting **confidentiality, integrity, and availability (CIA)** of data and services.

---

#### Q.4 What is prime objective of software engineering.
**Answer:**  
The prime objective of software engineering is to develop **high-quality, reliable, and maintainable software** systematically, **on time** and **within budget**, satisfying user requirements.

---

#### Q.5 Why accuracy is important attribute for data dictionaries.
**Answer:**  
Accuracy in a data dictionary ensures every team member uses consistent data definitions, types, and formats; inaccuracies cause interface mismatches, data corruption, and costly integration errors.

---

#### Q.6 Explain the term "Risk analysis".
**Answer:**  
**Risk analysis** is the process of identifying potential project, technical, or business hazards and estimating their probability and impact so mitigation and contingency plans can be prepared in advance.

---

#### Q.7 Differentiate object-oriented Analysis (OOA) & Object oriented design (OOD).
**Answer:**  
- **OOA** focuses on *what* the system must do by modeling real-world domain objects, classes, and behaviors from user requirements.
- **OOD** focuses on *how* the system will be built by refining OOA models into implementation classes, interfaces, and architecture.

---

#### Q.8 Distinguish process and Method.
**Answer:**  
- A **Process** defines the overarching framework of activities, milestones, and deliverables (e.g., Agile, Waterfall).
- A **Method** provides the specific technical "how-to" techniques and notations for tasks within a process (e.g., DFD modeling, black-box testing).

---

#### Q.9 Define SRS.
**Answer:**  
A **Software Requirements Specification (SRS)** is a structured, unambiguous document specifying all functional requirements, non-functional requirements, and external interfaces of a software system to be developed.

---

#### Q.10 Define software Engineering paradigm.
**Answer:**  
A **software engineering paradigm** (or process model) is an overall development strategy—comprising process, methods, and tools—chosen based on project nature (e.g., Waterfall, Incremental, Spiral, or Agile).

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 What is SDLC. Explain MIS Oriented SDLC MODEL.
**Answer:**  
**SDLC (Software Development Life Cycle)** is the structured sequence of phases—planning, analysis, design, implementation, testing, deployment, and maintenance—followed to build and maintain software systematically.

**MIS-Oriented SDLC Model:**  
Management Information Systems (MIS) support organizational decision-making by converting operational data into reports and dashboards. An MIS-oriented SDLC emphasizes **business-process alignment and data management**:
1. **System Planning & Feasibility:** Aligns the MIS with management goals and evaluates technical, economic, and operational feasibility.
2. **Information Requirement Analysis:** Studies organizational workflows, decision needs, and existing data sources (databases/ERPs).
3. **Database & Logical Design:** Focuses heavily on data modeling (ER diagrams), normalization, and report/UI layouts.
4. **Physical Design & Construction:** Builds ETL pipelines, database schemas, and query/reporting modules.
5. **Testing & Implementation:** Validates report accuracy against real business data and trains management users.
6. **Operation & Maintenance:** Continuously updates reports as business rules and KPIs evolve.

---

#### Q.2 What is UML. How it is Beneficial in object oriented Model.
**Answer:**  
**UML (Unified Modeling Language)** is a standardized visual modeling language used to design, visualize, and document object-oriented software systems.

**Benefits in Object-Oriented Modeling:**
1. **Standardized Communication:** Provides a universal graphical vocabulary understood by analysts, architects, developers, and stakeholders.
2. **Visualizes Complex Structure & Behavior:** Class and component diagrams clarify static architecture, while use case, sequence, and statechart diagrams clarify dynamic execution.
3. **Language Independence:** Models can be mapped cleanly to Java, C++, Python, or C#.
4. **Early Error Detection:** Exposes design flaws, missing relationships, and ambiguous requirements before code is written.
5. **Documentation & Maintainability:** Serves as living documentation for onboarding and future maintenance.

---

#### Q.3 Explain waterfall model and spiral model with real time example.
**Answer:**  
1. **Waterfall Model:** A linear, sequential SDLC model where each phase (Requirements → Design → Coding → Testing → Deployment → Maintenance) completes before the next starts.
   - *Real-time Example:* Developing a **payroll/tax-calculation system** for a government department where tax rules and output formats are fixed and legally defined upfront.
2. **Spiral Model:** Proposed by Barry Boehm, it combines iterative prototyping with Waterfall's systematic control, organized into repeating spirals of four quadrants: *(1) Determine objectives, (2) Identify & resolve risks, (3) Develop & test, (4) Plan next iteration*.
   - *Real-time Example:* Developing an **autonomous drone navigation system** or **large-scale banking platform**, where hardware/algorithm risks are high and each cycle builds a tested prototype to mitigate risks before scaling.

---

#### Q.4 List and explain the Technique to Enhance software quality and software Reliability.
**Answer:**  
Key techniques to enhance **software quality** and **software reliability** include:
1. **Formal Technical Reviews (FTR) & Inspections:** Peer reviews of SRS, design, and code catch defects early before testing.
2. **Comprehensive Testing:** Combining unit, integration, regression, stress, and automated testing ensures high defect-detection coverage.
3. **Modular & Defensive Design:** Applying high cohesion, low coupling, input validation, and exception handling prevents cascading failures.
4. **Fault Tolerance & Redundancy:** Using failover mechanisms, graceful degradation, and recovery blocks so the system continues operating despite faults.
5. **Coding Standards & Static Analysis:** Enforcing clean coding conventions and using static analyzers/linters to eliminate memory leaks and security flaws.
6. **Configuration Management & SQA Audits:** Controlling versions, tracking defects, and auditing adherence to process standards.

---

#### Q.5 COCOMO Numerical (200 KLOC, Average Experience, Schedule Not Very Tight)
**Problem Statement:**  
A project size of $200\text{ KLOC}$ is to be developed. The software development team has **average experience** on similar types of projects and the project schedule is **not very tight**. Calculate the **effort, development time, average staff size, and productivity** of the project.

**Solution:**  
Average team experience and moderate schedule constraints correspond to the **Semi-Detached** mode in Basic COCOMO:
$$a_b = 3.0,\quad b_b = 1.12,\quad c_b = 2.5,\quad d_b = 0.35$$

1. **Effort ($E$):**
   $$E = 3.0 \times (200)^{1.12}$$
   Since $(200)^{1.12} \approx 377.706$:
   $$E = 3.0 \times 377.706 \approx \mathbf{1133.12\text{ person-months (PM)}}$$

2. **Development Time ($D$):**
   $$D = 2.5 \times (1133.12)^{0.35}$$
   Since $(1133.12)^{0.35} \approx 11.720$:
   $$D = 2.5 \times 11.720 \approx \mathbf{29.30\text{ months}}$$

3. **Average Staff Size ($\text{SS}$):**
   $$\text{SS} = \frac{E}{D} = \frac{1133.12}{29.30} \approx \mathbf{38.67\text{ persons}} \quad (\approx 39\text{ persons})$$

4. **Productivity ($P$):**
   $$P = \frac{\text{Size}}{E} = \frac{200\text{ KLOC}}{1133.12\text{ PM}} \approx \mathbf{0.1765\text{ KLOC/PM}} \quad (\approx \mathbf{176.50\text{ LOC/PM}})$$

---

#### Q.6 Explain Finite state machine (FSM).
**Answer:**  
A **Finite State Machine (FSM)** is an abstract behavioral model consisting of a finite number of states, transitions between those states, and actions triggered by external inputs or events.

**Formal 5-Tuple:** $M = (Q, \Sigma, \delta, q_0, F)$, where $Q$ is the finite set of states, $\Sigma$ is the set of input symbols/events, $\delta: Q \times \Sigma \to Q$ is the transition function, $q_0 \in Q$ is the initial state, and $F \subseteq Q$ is the set of final states.

**Example:** An **ATM card validation** flow transitions through states `Idle` $\xrightarrow{\text{Insert Card}}$ `Verify PIN` $\xrightarrow{\text{Valid PIN}}$ `Transaction Menu` $\xrightarrow{\text{Cancel/Complete}}$ `Eject Card` $\to$ `Idle`.

---

#### Q.7 What are the approaches of Debugging.
**Answer:**  
**Debugging** is the process of locating and fixing the root cause of a failure after testing reveals a bug. Common approaches are:

1. **Brute Force:** Using print statements, memory dumps, or stepping through every line in a debugger. Most common when little clue exists, though time-consuming.
2. **Backtracking:** Starting at the point where the symptom/failure is observed and tracing execution backward through the code until the root cause is found. Effective for small programs.
3. **Cause Elimination (Induction & Deduction):** Listing possible causes (hypotheses), designing tests or examining data to eliminate invalid hypotheses, and isolating the single remaining cause.
4. **Binary Search / Divide and Conquer:** Isolating the fault by splitting the execution path in half (commenting out or checking intermediate state) to narrow down the defective region.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 What are the characteristics of a good design? Describe different type of coupling and Cohesion. How is design performed?
**Answer:**

**A. Characteristics of a Good Software Design:**
1. **Correctness:** Implements all functional and non-functional requirements specified in the SRS.
2. **Understandability:** Clear, well-structured, and easy for developers to read.
3. **Efficiency:** Optimal use of CPU time, memory, and network bandwidth.
4. **Maintainability & Flexibility:** Easy to locate bugs and accommodate future requirement changes.
5. **Modularity:** Decomposed into independent, cohesive, loosely coupled modules.

**B. Cohesion (Intra-module strength — higher is better):**
From worst to best:
1. **Coincidental:** Unrelated tasks grouped arbitrarily.
2. **Logical:** Logically similar tasks (e.g., all I/O routines) grouped together, selected via control flags.
3. **Temporal:** Tasks executed at the same time (e.g., system initialization).
4. **Procedural:** Tasks grouped because they follow a specific execution sequence.
5. **Communicational:** Tasks operating on the same input or output data structure.
6. **Sequential:** Output of one task serves as input to the next.
7. **Functional (Best):** Every element contributes to a single, well-defined function.

**C. Coupling (Inter-module dependence — lower is better):**
From best to worst:
1. **Data Coupling (Best):** Modules communicate only by passing simple, necessary data parameters.
2. **Stamp Coupling:** Modules share a composite data structure (e.g., record/struct) even if only parts are used.
3. **Control Coupling:** One module passes a control flag to dictate the logic of another.
4. **Common Coupling:** Multiple modules read/write shared global data.
5. **Content Coupling (Worst):** One module directly accesses or modifies the internal code/data of another.

**D. How Design is Performed (Design Process):**
1. **Architectural Design:** Identify subsystems and their communication interfaces.
2. **Data Design:** Map data objects into databases and data structures.
3. **Interface Design:** Define internal module APIs and external UI/system interfaces.
4. **Component / Procedural Design:** Specify internal algorithms and logic for each module using stepwise refinement and information hiding.

---

#### Q.2 Explain the following: a) Use case diagram, b) State chart diagram.
**Answer:**

**a) Use Case Diagram:**  
A **Use Case Diagram** is a UML behavioral diagram that captures the **functional requirements** of a system from the user's perspective, showing interactions between external **Actors** and internal **Use Cases**.

- **Components:**
  - **Actor:** External user or system interacting with the software (stick figure).
  - **Use Case:** A specific goal/service provided by the system (oval).
  - **System Boundary:** Rectangle enclosing the system's use cases.
  - **Relationships:** Association (solid line), `<<include>>` (mandatory sub-use-case), `<<extend>>` (optional behavior), Generalization.

```text
                +-------------------------------+
                |     Library System            |
                |                               |
  Student o-----|---> ( Search Book )           |
                |                               |
  Student o-----|---> ( Borrow Book )           |
                |          |                    |
                |          | <<include>>        |
                |          v                    |
                |     ( Verify Member )         |
                +-------------------------------+
```

**b) State Chart Diagram (State Machine Diagram):**  
A **Statechart Diagram** models the **dynamic lifecycle of a single object or system** by showing the states it can occupy, the events that trigger transitions, guard conditions, and actions executed.

- **Components:**
  - **Initial State (`●`)** and **Final State (`◉`)**.
  - **State:** Rounded rectangle representing a condition (e.g., *Placed, Shipped, Delivered*).
  - **Transition:** Arrow labeled `event [guard] / action`.

```text
  (●) ---> [ Order Placed ] --pay()--> [ Confirmed ] --ship()--> [ Shipped ] ---> (◉)
```

---

#### Q.3 Explain control flow diagram (CFD) & data flow diagram (DFD) in Detail.
**Answer:**

**1. Data Flow Diagram (DFD):**  
A DFD is a graphical tool used in structured analysis to model **how data enters, gets processed, is stored, and leaves a system**.

- **Symbols:**
  - **External Entity (Rectangle):** Source or sink of data outside the system (e.g., *Customer*).
  - **Process (Circle / Rounded Box):** Transforms input data into output data (e.g., *Calculate Bill*).
  - **Data Store (Open-ended Rectangle):** Repository where data rests (e.g., *Order DB*).
  - **Data Flow (Solid Arrow):** Movement of data packets between components.
- **Levels:**
  - **Level-0 (Context Diagram):** Entire system as one process interacting with external entities.
  - **Level-1 / Level-2 DFD:** Decomposes the main process into sub-processes and internal data stores.

**2. Control Flow Diagram (CFD):**  
A CFD extends a DFD to model **control signals, timing events, and execution triggers**, especially for real-time and embedded systems.

- **Symbols:**
  - **Control Flow (Dashed Arrow):** Carries a boolean/event signal (e.g., *Start Motor, Timeout, Error Interrupt*) rather than business data.
  - **Control Process / CSPEC Bar:** Solid vertical bar representing the Control Specification (e.g., Process Activation Table or State Transition Diagram) that enables or disables DFD processes.
- **Comparison:** While DFD answers *"What happens to the data?"*, CFD answers *"When and under what condition does a process execute?"*. Together, DFD + CFD provide a complete behavioral and functional view.

---

#### Q.4 Explain following concept with example: modularity, stepwise refinement, and information hiding.
**Answer:**

1. **Modularity:**  
   Breaking a complex software system into smaller, independently manageable, and replaceable units called **modules**, each responsible for a specific sub-function.  
   - *Example:* An e-commerce application split into `AuthModule`, `CatalogModule`, `CartModule`, and `PaymentModule`. Each can be developed, tested, and updated independently.

2. **Stepwise Refinement (Top-Down Design):**  
   Proposed by Niklaus Wirth, it is an iterative design strategy that starts with an abstract, high-level statement of functionality and progressively decomposes it into finer, concrete implementation steps until executable code is reached.  
   - *Example:* Designing `ProcessPayroll()` $\to$ refine into `ReadAttendance()`, `ComputeGrossPay()`, `DeductTaxes()`, `GeneratePayslip()` $\to$ further refine `DeductTaxes()` into slab-wise calculations.

3. **Information Hiding:**  
   Proposed by David Parnas, it states that each module should hide its internal design decisions, data structures, and implementation details behind a clean public interface so other modules cannot depend on internals that might change.  
   - *Example:* A `Stack` class exposes `push()` and `pop()` methods while keeping its underlying `array` or `linked list` `private`. Changing the internal array to a linked list requires zero changes in client code.

---

#### Q.5 Write short notes on: a) System specification, b) Software prototyping, c) Incremental model, d) V-model.
**Answer:**

**a) System Specification:**  
A high-level document defining the overall system's hardware, software, human, and database components, along with functional goals, performance constraints, and interfaces, before allocating requirements specifically to software (SRS).

**b) Software Prototyping:**  
An approach where a working, simplified version (**prototype**) of the software is built quickly to clarify unclear user requirements, gather feedback on UI/workflows, and refine specifications before building the final production system (throwaway or evolutionary).

**c) Incremental Model:**  
Combines linear Waterfall phases with iterative delivery. The product is divided into small **increments** (builds); Increment 1 delivers core functionality, and subsequent increments add features until the full system is complete. Reduces risk and gives users early working software.

**d) V-Model (Verification & Validation Model):**  
An extension of the Waterfall model shaped like a **V**, where each development phase on the left (Requirements, System Design, Architectural Design, Module Design) directly pairs with a corresponding testing phase on the right (Acceptance, System, Integration, Unit Testing), emphasizing early test planning.

---

## Paper 3: B.Tech. III-Sem (Main & Back) Examination, January/February 2024 (`3E1205`)

- **Course / Subject:** `3AID4-07` Software Engineering (`AID, CAI, CS, IT, CCS, CDS, CIT, CSD, CSR`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Define software. Enlist the characteristics of good software.
**Answer:**  
**Software** is a collection of computer programs, associated data structures, and documentation that provides desired functionality.  
**Characteristics of good software:** Maintainability, Dependability/Security, Efficiency, and Usability (Acceptability).

---

#### Q.2 Give the difference b/w FP and LOC.
**Answer:**  
- **LOC (Lines of Code):** Measures physical size of source code; language-dependent and known only after coding.
- **FP (Function Points):** Measures functional size delivered to the user; language-independent and computable from requirements.

---

#### Q.3 What is SRS?
**Answer:**  
An **SRS (Software Requirements Specification)** is a formal, complete, and unambiguous document describing all functional and non-functional requirements, constraints, and interfaces of a software system.

---

#### Q.4 Explain FSM model.
**Answer:**  
A **Finite State Machine (FSM)** is a behavioral model representing a system with a finite number of states, where external events trigger transitions from one state to another according to a transition function.

---

#### Q.5 Why accuracy is important attribute for a data dictionaries.
**Answer:**  
An accurate data dictionary guarantees consistent data types, formats, and meanings across all developers and modules, preventing data corruption, ambiguity, and integration failures.

---

#### Q.6 What is software Design. Write any Four Design principles.
**Answer:**  
**Software design** is the process of transforming SRS requirements into a blueprint (architecture, data structures, interfaces, and algorithms) for implementation.  
**Four Design Principles:** Abstraction, Modularity, Information Hiding, and High Cohesion with Low Coupling.

---

#### Q.7 What is Input / Process / Output (IPO) approach in S/W Design.
**Answer:**  
The **IPO approach** views every software module or system as a three-stage model: accepting **Inputs** (data/events), applying **Processing** (transformations/logic), and producing **Outputs** (results/reports).

---

#### Q.8 What do you mean by OO concept. Write 3 OO principles.
**Answer:**  
**Object-Oriented (OO) concept** models software as a collection of interacting objects combining data and behavior.  
**Three OO Principles:** Encapsulation, Inheritance, and Polymorphism.

---

#### Q.9 Explain the term Risk Analysis. Enlist Four major categories of Risk analysis.
**Answer:**  
**Risk analysis** identifies potential project threats and evaluates their probability and impact.  
**Four Major Categories:** Project risks (schedule/budget), Technical risks (design/interface), Business risks (market/strategy), and External/Known risks (regulatory/vendor).

---

#### Q.10 Differentiate b/w object oriented analysis (OOA) and Object Oriented Design (OOD).
**Answer:**  
- **OOA** identifies domain objects and *what* the system must do from requirements.
- **OOD** defines software classes, interfaces, and architecture describing *how* the system will be implemented.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 What are the difference b/w verification and validation. Explain it with proper diagram and Example.
**Answer:**  
- **Verification (*"Are we building the product right?"*):** Static checking of artifacts (SRS, design, code) against specifications without executing the program.
  - *Example:* Code review or checking whether the login form design matches the SRS layout.
- **Validation (*"Are we building the right product?"*):** Dynamic testing by executing the software to confirm it satisfies real user expectations.
  - *Example:* Running system/UAT tests to verify a user can actually log in and reset a password.

```text
  Requirements ---> [ Verification: Reviews/Inspections ] ---> Design/Code
                                                                   |
  User Needs   <--- [ Validation: Dynamic Testing (UAT) ] <--------+
```

---

#### Q.2 Write a short note on Object Oriented Design concepts.
**Answer:**  
Object-Oriented Design (OOD) structures software around objects rather than functions alone. Key concepts include:
1. **Classes & Objects:** A class is a blueprint defining attributes and methods; an object is a runtime instance of a class.
2. **Encapsulation & Data Hiding:** Wrapping data and methods together and restricting direct external access (`private` fields, `public` methods).
3. **Inheritance:** Creating subclasses that reuse and extend attributes/behaviors of parent classes (`is-a` relationship).
4. **Polymorphism:** Allowing one interface or method name to exhibit different behaviors across different object types (method overriding/overloading).
5. **Abstraction:** Exposing only essential features while hiding implementation complexity.

---

#### Q.3 Give the difference b/w DFD and CFD with proper example and diagram.
**Answer:**

| Feature | Data Flow Diagram (DFD) | Control Flow Diagram (CFD) |
| :--- | :--- | :--- |
| **Models** | Flow and transformation of **data** | Flow of **control signals / events** |
| **Arrows** | Solid arrows (data items) | Dashed arrows (triggers/interrupts) |
| **Example** | Passing `Order Details` to `Process Order` | Sending `Payment_Success` trigger to activate `Dispatch` |

```text
DFD:  [Customer] --(Order Data)--> (Process Order) --(Invoice)--> [Order DB]

CFD:  (Payment Gateway) - - (Payment_OK trigger) - -> | CSPEC | - - (Activate) - -> (Dispatch)
```

---

#### Q.4 What is a good Software Design? Explain the Design Documentation with example.
**Answer:**  
A **good software design** is correct, modular (high cohesion, low coupling), understandable, efficient, and easily maintainable when requirements evolve.

**Design Documentation (Software Design Description — SDD):**  
It is the formal blueprint produced during the design phase covering:
- **Architectural Design:** Subsystems and communication patterns.
- **Data Design:** ER diagrams, database tables, and data structures.
- **Interface Design:** API contracts and UI wireframes.
- **Procedural/Component Design:** Pseudocode or flowcharts for each module.

*Example:* For an **Online Banking App**, the SDD documents the 3-tier architecture, `Users`/`Transactions` SQL tables, REST API endpoints (`POST /transfer`), and the fund-transfer validation algorithm.

---

#### Q.5 Explain Software Development life cycle model with appropriate diagram.
**Answer:**  
The **Software Development Life Cycle (SDLC)** is a structured framework defining the sequence of phases required to conceive, build, deploy, and maintain high-quality software.

```text
  [1. Planning & Feasibility] ---> [2. Requirement Analysis (SRS)]
                                             |
                                             v
  [4. Coding / Implementation] <--- [3. System & Module Design]
              |
              v
  [5. Testing (Unit to System)] ---> [6. Deployment] ---> [7. Maintenance]
```

Each phase produces specific deliverables (e.g., Feasibility Report, SRS, SDD, Source Code, Test Report) and serves as a checkpoint to control quality, cost, and schedule.

---

#### Q.6 What is prototyping? Give the sequence of events needed in prototyping.
**Answer:**  
**Prototyping** is an SDLC approach where a preliminary, working model of the software is rapidly built to help users visualize the system and clarify ambiguous requirements before full-scale development.

**Sequence of Events in Prototyping:**
1. **Communication / Initial Requirements Gathering:** Meet stakeholders to identify known requirements and areas needing clarification.
2. **Quick Plan & Modeling:** Rapidly design the UI layouts and core visible behaviors.
3. **Construction of Prototype:** Build a quick working prototype (often using mock data).
4. **Deployment, Delivery & Feedback:** Users evaluate the prototype and identify missing or misunderstood features.
5. **Iteration / Refinement:** Update the prototype based on feedback until requirements stabilize, then build the final engineered system.

---

#### Q.7 COCOMO Numerical (400 KLOC across all 3 modes)
**Problem Statement:**  
Suppose that a project was estimated to be $400\text{ KLOC}$. Calculate effort and time for each of three modes of development.
- Organic: $a = 2.4, b = 1.05, c = 2.5, d = 0.38$
- Semi-Detached: $a = 3.0, b = 1.12, c = 2.5, d = 0.35$
- Embedded: $a = 3.6, b = 1.20, c = 2.5, d = 0.32$

**Solution:** Using $E = a \times (\text{KLOC})^b$ and $D = c \times (E)^d$:

1. **Organic Mode:**
   $$E = 2.4 \times (400)^{1.05} = 2.4 \times 539.713 \approx \mathbf{1295.31\text{ PM}}$$
   $$D = 2.5 \times (1295.31)^{0.38} = 2.5 \times 15.231 \approx \mathbf{38.08\text{ months}}$$

2. **Semi-Detached Mode:**
   $$E = 3.0 \times (400)^{1.12} = 3.0 \times 820.933 \approx \mathbf{2462.80\text{ PM}}$$
   $$D = 2.5 \times (2462.80)^{0.35} = 2.5 \times 15.380 \approx \mathbf{38.45\text{ months}}$$

3. **Embedded Mode:**
   $$E = 3.6 \times (400)^{1.20} = 3.6 \times 1325.781 \approx \mathbf{4772.81\text{ PM}}$$
   $$D = 2.5 \times (4772.81)^{0.32} = 2.5 \times 15.041 \approx \mathbf{37.60\text{ months}}$$

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain spiral model of s/w Development with a labelled diagram, state advantages and disadvantages of spiral model.
**Answer:**  
Proposed by **Barry Boehm (1986)**, the **Spiral Model** is a risk-driven SDLC process model that combines the iterative nature of prototyping with the systematic, controlled aspects of the Waterfall model.

```text
          Determine Objectives,        Identify & Resolve
          Alternatives, Constraints    Risks (Prototyping)
                     \                     /
                      \   Quadrant 1  |  Quadrant 2
                       \              |             /
            ------------+-------------+-------------
                       /  Quadrant 4  |  Quadrant 3
                      /               |             \
          Review & Plan Next           Develop & Test
          Iteration                    Next Level Product
```

**Four Quadrants of Each Spiral Loop:**
1. **Objective Setting:** Define objectives, constraints, and alternative approaches for the current cycle.
2. **Risk Assessment & Reduction:** Identify technical/schedule risks, perform risk analysis, and build prototypes to resolve uncertainties.
3. **Development & Validation:** Design, code, and test the software increment for this cycle.
4. **Planning:** Review results with the customer and plan the next spiral iteration.

**Advantages:**
- **Explicit risk management:** High-risk issues are identified and resolved early.
- **Flexible:** Easily accommodates changing requirements across iterations.
- **Early feedback:** Users review prototypes and increments regularly.
- Suitable for large, complex, mission-critical projects.

**Disadvantages:**
- **Expensive and complex** to manage; not economical for small projects.
- **Depends heavily on risk-assessment expertise**; poor risk analysis can cause failure.
- Hard to define fixed budgets and deadlines upfront.

---

#### Q.2 What do you mean by DFD. Explain its type with proper diagram. Draw 0-level and 1-level DFD for college Registration system.
**Answer:**  
A **Data Flow Diagram (DFD)** is a graphical representation of how data flows through an information system, showing data sources/destinations (external entities), transformations (processes), data repositories (data stores), and data movement (data flows).

**Types / Levels of DFD:**
1. **Physical DFD:** Shows *how* the system is implemented (actual hardware, software files, people).
2. **Logical DFD:** Shows *what* the system does conceptually, independent of technology.
3. **Level-0 (Context Diagram):** Represents the entire system as a single bubble interacting with external entities.
4. **Level-1 DFD:** Decomposes the Level-0 bubble into major sub-processes and shows internal data stores.

**Level-0 DFD (Context Diagram) — College Registration System:**
```text
+---------+   Registration Form    +-------------------------+   Fee Receipt    +-----------+
| Student | ---------------------> |  0. College             | ---------------> |  Accounts |
|         | <--------------------- |  Registration System    | <--------------- |  Dept     |
+---------+   ID Card / Schedule   +-------------------------+   Payment Status +-----------+
```

**Level-1 DFD — College Registration System:**
```text
+---------+  Form   +--------------------+  Verified Data   +-------------------+
| Student | ------> | 1. Verify Student  | ---------------> | D1: Student DB    |
+---------+         |    Eligibility     |                  +-------------------+
                    +---------+----------+                            |
                              | Validated Request                     |
                              v                                       v
                    +--------------------+  Course Info     +-------------------+
                    | 2. Allocate        | <--------------- | D2: Course DB     |
                    |    Courses         |                  +-------------------+
                    +---------+----------+
                              | Fee Details
                              v
                    +--------------------+  Receipt         +-------------------+
                    | 3. Process Fee &   | ---------------> | Accounts Dept     |
                    |    Confirm Reg.    |                  +-------------------+
                    +--------------------+
```

---

#### Q.3 Explain Effective modular design in terms of cohesion and coupling with all its types and diagram.
**Answer:**  
An **effective modular design** decomposes software into independent modules with **maximum cohesion** and **minimum coupling**.

```text
  Good Design:   [ Module A ] <---(simple data)---> [ Module B ]   (Low Coupling, High Cohesion)
  Poor Design:   [ Module A ] <===(global/control)===> [ Module B ] (High Coupling, Low Cohesion)
```

**Cohesion (Strength within a module — Low to High):**
1. **Coincidental:** Arbitrary grouping of unrelated functions.
2. **Logical:** Similar category of tasks (e.g., all input routines) controlled by a flag.
3. **Temporal:** Tasks executed during the same time window (e.g., startup/shutdown).
4. **Procedural:** Tasks grouped by execution order.
5. **Communicational:** Tasks sharing the same input/output data.
6. **Sequential:** Output of one function feeds directly into the next.
7. **Functional (Best):** Module performs a single, focused responsibility.

**Coupling (Dependence between modules — Low to High):**
1. **Data Coupling (Best):** Modules share only primitive/necessary arguments.
2. **Stamp Coupling:** Modules share a composite record/struct.
3. **Control Coupling:** One module passes a flag controlling another's execution flow.
4. **External Coupling:** Modules depend on externally imposed formats/protocols.
5. **Common Coupling:** Modules share global variables.
6. **Content Coupling (Worst):** One module directly modifies another's internal data or branches into its code.

---

#### Q.4 Define the term UML. How it is useful in object oriented modeling. Explain the following in context of UML: i) Use case diagram, ii) State chart diagram.
**Answer:**  
**UML (Unified Modeling Language)** is a standardized visual modeling language used to specify, visualize, construct, and document object-oriented software systems.

**Usefulness in Object-Oriented Modeling:**
- Provides a common visual standard across teams and tools.
- Captures both static structure (classes, components) and dynamic behavior (use cases, sequences, states).
- Bridges analysis (OOA) and design (OOD) before coding begins.

**i) Use Case Diagram:**  
Models functional requirements from an external user's (**Actor's**) perspective. It shows **Use Cases** (system services) inside a system boundary connected to actors via associations, along with `<<include>>` (required sub-steps) and `<<extend>>` (optional extensions).

**ii) State Chart Diagram:**  
Models the lifecycle of an object by showing its discrete **States**, **Transitions** triggered by events (`event [guard] / action`), **Initial State (`●`)**, and **Final State (`◉`)**. Useful for modeling stateful workflows (e.g., order status, ATM session, or network socket states).

---

#### Q.5 Function Point Productivity, Documentation & Cost Numerical
**Problem Statement:**  
Compute the function point productivity, documentation, and cost per function point for the following data:
- EI: Count $= 24$, Weighting Factor $= 4$
- EO: Count $= 46$, Weighting Factor $= 4$
- EQ: Count $= 8$, Weighting Factor $= 6$
- ILF: Count $= 4$, Weighting Factor $= 10$
- EIF: Count $= 2$, Weighting Factor $= 5$
- Effort $= 36.9\text{ PM}$
- Technical documents $= 265\text{ pages}$
- User documents $= 122\text{ pages}$
- Cost $= \$7744/\text{month}$
- Various processing factors ($\Sigma F_i$): $4, 1, 0, 3, 3, 5, 4, 4, 3, 3, 2, 2, 4, 5$.

**Solution:**

1. **Unadjusted Function Points ($\text{UFP}$):**
   $$\text{UFP} = (24 \times 4) + (46 \times 4) + (8 \times 6) + (4 \times 10) + (2 \times 5)$$
   $$\text{UFP} = 96 + 184 + 48 + 40 + 10 = \mathbf{378}$$

2. **Complexity Adjustment Factor ($\text{CAF}$):**
   $$\sum_{i=1}^{14} F_i = 4+1+0+3+3+5+4+4+3+3+2+2+4+5 = 43$$
   $$\text{CAF} = 0.65 + 0.01 \times \sum F_i = 0.65 + 0.01 \times 43 = 0.65 + 0.43 = \mathbf{1.08}$$

3. **Adjusted Function Points ($\text{FP}$):**
   $$\text{FP} = \text{UFP} \times \text{CAF} = 378 \times 1.08 = \mathbf{408.24\text{ FP}}$$

4. **Function Point Productivity:**
   $$\text{Productivity} = \frac{\text{FP}}{\text{Effort}} = \frac{408.24}{36.9} \approx \mathbf{11.06\text{ FP/person-month}}$$

5. **Documentation per Function Point:**
   $$\text{Total Documentation} = 265 + 122 = 387\text{ pages}$$
   $$\text{Documentation per FP} = \frac{387}{408.24} \approx \mathbf{0.948\text{ pages/FP}}$$

6. **Cost per Function Point:**
   $$\text{Total Cost} = \text{Cost/month} \times \text{Effort} = 7744 \times 36.9 = \$285,753.60$$
   $$\text{Cost per FP} = \frac{285,753.60}{408.24} \approx \mathbf{\$699.96/\text{FP}} \quad (\approx \$700/\text{FP})$$
