---
title: "Unit 1: DC Circuits"
subject: "BEE"
semester: 2
year: 1
unitNumber: 1
description: "Complete RTU 1st Year (1FY3-08/2FY3-08) Basic Electrical Engineering Unit 1 notes: Circuit Elements (R, L, C), Voltage & Current Sources, Kirchhoff's Laws (KCL & KVL), Series-Parallel Circuits, Nodal & Mesh Analysis, and Network Theorems (Superposition, Thevenin's, Norton's, Maximum Power Transfer)."
topics:
  - "Circuit Elements (R, L, C) & Sources"
  - "Kirchhoff's Laws (KCL & KVL)"
  - "Series-Parallel, Voltage/Current Dividers & Star-Delta"
  - "Node Voltage & Mesh Current Methods"
  - "Network Theorems (Superposition, Thevenin, Norton, MPT)"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Electrical Circuit Elements ($R$, $L$, and $C$)

| Element | Symbol & Unit | $v\text{-}i$ Relation | Energy / Power | Steady-State DC Behavior |
| :--- | :---: | :---: | :---: | :--- |
| **Resistor ($R$)** | Ohm ($\Omega$) | $v = iR$ | $P = i^2 R = \frac{v^2}{R}$ (Dissipates heat) | Opposes current linearly |
| **Inductor ($L$)** | Henry ($\text{H}$) | $v = L\frac{di}{dt}$ | $E = \frac{1}{2}LI^2$ (Magnetic field) | **Short Circuit** ($v = 0$) |
| **Capacitor ($C$)** | Farad ($\text{F}$) | $i = C\frac{dv}{dt}$ | $E = \frac{1}{2}CV^2$ (Electric field) | **Open Circuit** ($i = 0$) |

---

## 2. Voltage and Current Sources

- **Ideal Voltage Source**: Maintains constant terminal voltage $V_s$ regardless of load current (internal resistance $R_s = 0$).
- **Practical Voltage Source**: Ideal voltage source $V_s$ in **series** with internal resistance $R_s$ ($V_L = V_s - I_L R_s$).
- **Ideal Current Source**: Supplies constant current $I_s$ regardless of terminal voltage (internal resistance $R_p = \infty$).
- **Practical Current Source**: Ideal current source $I_s$ in **parallel** with internal resistance $R_p$.

### Source Transformation
A practical voltage source $(V_s, R)$ is equivalent to a practical current source $(I_s, R)$ at the load terminals:
$$I_s = \frac{V_s}{R} \quad \Longleftrightarrow \quad V_s = I_s R$$

---

## 3. Kirchhoff's Laws & Series-Parallel Circuits

### Kirchhoff's Laws
1. **Kirchhoff's Current Law (KCL)** (*Conservation of Charge*):
   The algebraic sum of currents meeting at any node (junction) is zero:
   $$\sum I_{\text{entering}} = \sum I_{\text{leaving}}$$
2. **Kirchhoff's Voltage Law (KVL)** (*Conservation of Energy*):
   The algebraic sum of all voltages (EMFs and $IR$ drops) around any closed loop is zero:
   $$\sum V = 0$$

### Series, Parallel & Divider Rules
- **Series Resistors**: $R_{\text{eq}} = R_1 + R_2 + \cdots + R_n$ (same current).
  - **Voltage Divider Rule** (two resistors $R_1, R_2$ in series across $V$):
    $$V_1 = V \frac{R_1}{R_1 + R_2}, \qquad V_2 = V \frac{R_2}{R_1 + R_2}$$
- **Parallel Resistors**: $\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots + \frac{1}{R_n}$ (same voltage).
  - **Current Divider Rule** (two resistors $R_1, R_2$ in parallel with total current $I$):
    $$I_1 = I \frac{R_2}{R_1 + R_2}, \qquad I_2 = I \frac{R_1}{R_1 + R_2}$$

### Star–Delta ($\text{Y}\text{-}\Delta$) Transformation
- **Delta ($\Delta$) to Star ($\text{Y}$)**:
  $$R_1 = \frac{R_{12} R_{31}}{R_{12} + R_{23} + R_{31}}, \quad R_2 = \frac{R_{12} R_{23}}{R_{12} + R_{23} + R_{31}}, \quad R_3 = \frac{R_{23} R_{31}}{R_{12} + R_{23} + R_{31}}$$
- **Star ($\text{Y}$) to Delta ($\Delta$)**:
  $$R_{12} = R_1 + R_2 + \frac{R_1 R_2}{R_3} = \frac{R_1 R_2 + R_2 R_3 + R_3 R_1}{R_3}$$

---

## 4. Node Voltage & Mesh Current Methods

### A. Node Voltage Method (Nodal Analysis)
Based on **KCL** at non-reference nodes:
1. Choose a **Reference Node (Ground, $0\text{ V}$)** and label remaining $N - 1$ node voltages $V_1, V_2, \dots$
2. Write KCL at each node: $\sum \frac{V_i - V_j}{R_{ij}} = \sum I_{\text{entering}}$.
3. *(If a voltage source connects two non-reference nodes, form a **Supernode** combining both nodes.)*

**Solved Example**: *Find node voltage $V_A$ if a $10\text{ V}$ source through $2\ \Omega$ and a $20\text{ V}$ source through $4\ \Omega$ feed node $A$, which is grounded through $4\ \Omega$.*
- KCL at node $A$:
  $$\frac{V_A - 10}{2} + \frac{V_A}{4} + \frac{V_A - 20}{4} = 0$$
  Multiply by $4$: $2(V_A - 10) + V_A + (V_A - 20) = 0 \implies 4V_A = 40 \implies \mathbf{V_A = 10\text{ V}}$.

### B. Mesh Current Method (Mesh Analysis)
Based on **KVL** around independent planar loops (meshes):
1. Assign clockwise mesh currents $I_1, I_2, \dots, I_m$ to each mesh.
2. Write KVL for each mesh: $\sum R_{\text{self}} I_k - \sum R_{\text{shared}} I_{\text{adj}} = \sum V_{\text{sources}}$.
3. *(If a current source is shared between two meshes, form a **Supermesh** excluding the current source branch.)*

---

## 5. Network Theorems (DC Circuits)

### 1. Superposition Theorem
In any **linear, bilateral** network containing multiple independent sources, the current through (or voltage across) any element equals the **algebraic sum** of responses produced by each independent source acting **alone**, with all other independent sources replaced by their internal resistances:
- Ideal **Voltage Source** $\to$ **Short Circuit** ($0\text{ V}$).
- Ideal **Current Source** $\to$ **Open Circuit** ($0\text{ A}$).
*(Note: Dependent sources remain active; Superposition does **not** apply to power because $P = I^2 R$ is non-linear.)*

### 2. Thevenin's Theorem
Any linear, bilateral two-terminal network can be replaced by an equivalent **Thevenin Voltage ($V_{\text{th}}$)** in **series** with an equivalent **Thevenin Resistance ($R_{\text{th}}$)**:
- **$V_{\text{th}}$**: Open-circuit voltage across the load terminals $A\text{-}B$ (with $R_L$ removed).
- **$R_{\text{th}}$**: Equivalent resistance seen at $A\text{-}B$ with all independent sources deactivated (V-source shorted, I-source opened).
- **Load Current**: $I_L = \frac{V_{\text{th}}}{R_{\text{th}} + R_L}$.

**Solved Example**: *A $12\text{ V}$ source in series with $6\ \Omega$ is in parallel with a $3\ \Omega$ resistor across terminals $A\text{-}B$, feeding $R_L = 4\ \Omega$. Find $I_L$ using Thevenin's theorem.*
- Remove $R_L$: $V_{\text{th}} = 12 \times \frac{3}{6 + 3} = \mathbf{4\text{ V}}$.
- Short $12\text{ V}$ source: $R_{\text{th}} = 6 \parallel 3 = \frac{6 \times 3}{6 + 3} = \mathbf{2\ \Omega}$.
- Load current: $I_L = \frac{4}{2 + 4} = \mathbf{0.67\text{ A}}$.

### 3. Norton's Theorem
Any linear two-terminal network can be replaced by an equivalent **Norton Current ($I_N$)** in **parallel** with **Norton Resistance ($R_N$)**:
- **$I_N$**: Short-circuit current flowing through $A\text{-}B$ when terminals $A$ and $B$ are shorted.
- **$R_N = R_{\text{th}}$**, and **$I_N = \frac{V_{\text{th}}}{R_{\text{th}}}$**.
- **Load Current**: $I_L = I_N \frac{R_N}{R_N + R_L}$.

### 4. Maximum Power Transfer Theorem
A variable resistive load $R_L$ connected across a linear DC network (with Thevenin equivalent $V_{\text{th}}, R_{\text{th}}$) receives **maximum power** when:
$$R_L = R_{\text{th}}$$
**Maximum Power Delivered**:
$$P_{\max} = \frac{V_{\text{th}}^2}{4 R_{\text{th}}} = \frac{I_N^2 R_N}{4}$$
*(At maximum power transfer, efficiency is $\eta = \frac{P_L}{P_{\text{total}}} = \mathbf{50\%}$, since half the power is dissipated in $R_{\text{th}}$.)*

---

## Quick Exam Revision Checklist

- **$R, L, C$ in DC**: Inductor = **Short circuit**; Capacitor = **Open circuit** in steady-state DC.
- **KCL** = conservation of charge; **KVL** = conservation of energy.
- **Source Transformation**: $V_s = I_s R$.
- **Thevenin $\leftrightarrow$ Norton**: $R_N = R_{\text{th}}$, $V_{\text{th}} = I_N R_{\text{th}}$.
- **Maximum Power Transfer**: $R_L = R_{\text{th}} \implies P_{\max} = \frac{V_{\text{th}}^2}{4R_{\text{th}}}$ at $50\%$ efficiency.
