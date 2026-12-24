---
title: "Unit 2: Software Project Management"
subject: "SE"
semester: 3
year: 2
unitNumber: 2
description: "Complete RTU 3rd Sem (3CS4-07) SE Unit 2 notes: Objectives & Resource Estimation, LOC & Function Point (FP) Estimation, Effort Estimation & COCOMO Model (Basic, Intermediate, Detailed, COCOMO II), Risk Analysis (RMMM), and Software Project Scheduling (WBS, Gantt, PERT/CPM)."
topics:
  - "Objectives & Resource Estimation"
  - "LOC & Function Point (FP) Estimation"
  - "Effort Estimation & COCOMO Model"
  - "Risk Analysis & RMMM"
  - "Project Scheduling (Gantt, PERT/CPM)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Objectives & Resource Estimation

**Software Project Management (SPM)** plans, organizes, monitors, and controls software projects to deliver quality software **on time** and **within budget** (focused on the **4 P's**: *People, Product, Process, Project*).

### Resource Estimation Categories
1. **Human Resources**: Required roles (analysts, developers, testers) and skill levels.
2. **Reusable Software Components**: Off-the-shelf (COTS), full-experience, and partial-experience components.
3. **Environmental Resources**: Hardware workstations, servers, compilers, IDEs, and testing tools.

---

## 2. Size Estimation: LOC & Function Point (FP)

### A. Lines of Code (LOC)
Measures software size by counting source lines (in **KLOC** = thousand lines of code).
- **Metrics**: Productivity $= \text{KLOC} / \text{Person-Months}$, Quality $= \text{Defects} / \text{KLOC}$.
- *Pros*: Easy to count after coding.
- *Cons*: **Language-dependent**, hard to estimate before design, penalizes concise high-level languages.

### B. Function Point (FP) Analysis *(Alan Albrecht)*
A **language-independent** size metric computed from **5 Information Domain** counts weighted by complexity (Low / Average / High):
1. **External Inputs (EI)** — user/system data inputs.
2. **External Outputs (EO)** — reports, screens, error messages.
3. **External Inquiries (EQ)** — interactive input-output pairs.
4. **Internal Logical Files (ILF)** — internal master data tables.
5. **External Interface Files (EIF)** — external files shared with other systems.

$$FP = UFP \times \left(0.65 + 0.01 \sum_{i=1}^{14} F_i\right)$$
where $UFP =$ Unadjusted Function Points and $\sum F_i =$ sum of $14$ General System Characteristics (each rated $0\text{-}5$).

---

## 3. Effort Estimation & COCOMO Model

**Effort Estimation** predicts total **Person-Months (PM)** required. Three-point (PERT) estimation uses $E = \frac{S_{opt} + 4 S_m + S_{pess}}{6}$.

### COCOMO (Constructive Cost Model) *(Barry Boehm)*
Estimates **Effort ($E$)**, **Development Time ($D$)**, and **Average Staffing ($P$)** across three project modes:

| Project Mode | Characteristics | $a_b$ | $b_b$ | $c_b$ | $d_b$ |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Organic** | Small, simple, experienced team, flexible requirements ($2\text{-}50$ KLOC) | $2.4$ | $1.05$ | $2.5$ | $0.38$ |
| **Semi-Detached** | Medium size, mixed experience & rigid/non-rigid constraints ($50\text{-}300$ KLOC) | $3.0$ | $1.12$ | $2.5$ | $0.35$ |
| **Embedded** | Complex, tight hardware/real-time/regulatory constraints ($>300$ KLOC) | $3.6$ | $1.20$ | $2.5$ | $0.32$ |

### COCOMO Hierarchy
1. **Basic COCOMO**: Uses KLOC only:
   $$E = a_b (\text{KLOC})^{b_b} \text{ (PM)}, \qquad D = c_b (E)^{d_b} \text{ (Months)}, \qquad P = \frac{E}{D} \text{ (Persons)}$$
2. **Intermediate COCOMO**: Multiplies Basic effort by an **Effort Adjustment Factor ($EAF$)** derived from $15$ Cost Drivers (product, hardware, personnel, project attributes): $E = a_i (\text{KLOC})^{b_i} \times EAF$.
3. **Detailed COCOMO**: Applies phase-sensitive multipliers across every SDLC phase.
4. **COCOMO II**: Modern extension supporting OOP, prototyping, and reuse via *Application Composition*, *Early Design*, and *Post-Architecture* models.

---

## 4. Risk Analysis & Management

- **Reactive vs. Proactive Risk Strategy**: Wait until problems occur vs. anticipate and plan ahead (**Proactive**).
- **Risk Categories**:
  - **Project Risks**: Budget, schedule, staffing, or resource shortfalls.
  - **Technical Risks**: Design, interface, performance, or new-technology uncertainties.
  - **Business Risks**: Market demand shifts, strategic misalignment, or lost management support.
- **Risk Exposure ($RE$)**: $RE = P \times C$ (Probability of occurrence $\times$ Cost/Impact if it occurs).
- **RMMM Plan**:
  1. **Risk Mitigation**: Proactive steps to avoid or reduce risk probability.
  2. **Risk Monitoring**: Tracking risk indicators throughout the project.
  3. **Risk Management (Contingency)**: Fallback action if the risk materializes.

---

## 5. Software Project Scheduling

Breaks the project into manageable tasks, assigns timelines/dependencies, and allocates people (**40–20–40 Effort Rule**: 40% analysis/design, 20% coding, 40% testing).

- **Work Breakdown Structure (WBS)**: Hierarchical decomposition of deliverables into work packages.
- **Gantt Chart**: Horizontal bar chart mapping tasks against calendar time to track progress and overlaps.
- **PERT / CPM (Critical Path Method)**: Network diagram of tasks and dependencies. The **Critical Path** is the **longest path** from start to finish—it determines the **minimum project duration**, and tasks on it have **zero slack (float)**.

---

## Important RTU Exam Questions

1. Explain the **4 P's of Software Project Management** and resource estimation.
2. Differentiate between **LOC and Function Point (FP)** estimation. Compute $FP$ given EI, EO, EQ, ILF, EIF counts and complexity adjustment factors.
3. Explain **Basic, Intermediate, and Detailed COCOMO** models. Calculate Effort, Duration, and Staff Size for a $40\text{ KLOC}$ Organic / Semi-Detached project.
4. What is **Risk Analysis**? Explain **Risk Exposure** and the **RMMM** (Risk Mitigation, Monitoring, and Management) plan.
5. Explain **Software Project Scheduling** using **WBS, Gantt Charts, and PERT/CPM (Critical Path)**.
