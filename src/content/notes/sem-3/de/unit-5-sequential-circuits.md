---
title: "Unit 5: Sequential Circuits"
subject: "DE"
semester: 3
year: 2
unitNumber: 5
description: "Complete RTU 3rd Sem (3CS3-04) DE Unit 5 notes: Latches & Flip-Flops (SR, JK, D, T, Master-Slave), Characteristic & Excitation Tables, Race-Around Condition, State Table & Transition Diagram, Sequential Design Methodology, Synchronous Up/Down & Programmable Counters, and Shift Registers (SISO, SIPO, PISO, PIPO, Ring & Johnson)."
topics:
  - "Latches & Flip-Flops (SR, JK, D, T)"
  - "Master-Slave & Race-Around Condition"
  - "State Table, Diagram & Design Methodology"
  - "Synchronous, Up/Down & Programmable Counters"
  - "Registers & Shift Registers"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Latches vs. Flip-Flops

A **Sequential Circuit** has memory: its output depends on both **present inputs** and **past state** (stored in memory elements).

| Feature | Latch | Flip-Flop |
| :--- | :--- | :--- |
| **Triggering** | **Level-triggered** (transparent while Enable = 1) | **Edge-triggered** (changes state only at $\uparrow$ or $\downarrow$ clock edge) |
| **Clock** | Asynchronous / Enable-gated | Synchronous (Clocked) |
| **Basic SR Latch** | Cross-coupled NORs (active-HIGH, $S=R=1$ invalid) or NANDs (active-LOW, $S=R=0$ invalid) | Edge-triggered SR, JK, D, T |

---

## 2. Flip-Flops: Characteristic & Excitation Tables

Let $Q_n$ be the present state and $Q_{n+1}$ be the next state after a clock edge.

### Summary of Flip-Flops

| Flip-Flop | Characteristic Equation | Excitation Table ($Q_n \to Q_{n+1}$) | Key Behavior |
| :--- | :--- | :--- | :--- |
| **SR** | $Q_{n+1} = S + \overline{R}Q_n$ ($SR=0$) | $0\to0: 0, X \;\mid\; 0\to1: 1, 0$<br>$1\to0: 0, 1 \;\mid\; 1\to1: X, 0$ | $S=R=1$ is **invalid/forbidden** |
| **JK** | $Q_{n+1} = J\overline{Q_n} + \overline{K}Q_n$ | $0\to0: 0, X \;\mid\; 0\to1: 1, X$<br>$1\to0: X, 1 \;\mid\; 1\to1: X, 0$ | $J=K=1$ **toggles** ($Q_{n+1} = \overline{Q_n}$) |
| **D (Data)** | $Q_{n+1} = D$ | $0\to0: 0 \;\mid\; 0\to1: 1$<br>$1\to0: 0 \;\mid\; 1\to1: 1$ | **Delay / Data** ($Q_{n+1}$ follows $D$) |
| **T (Toggle)** | $Q_{n+1} = T \oplus Q_n = T\overline{Q_n} + \overline{T}Q_n$ | $0\to0: 0 \;\mid\; 0\to1: 1$<br>$1\to0: 1 \;\mid\; 1\to1: 0$ | $T=1$ toggles; $T=0$ holds |

### Race-Around Condition & Master-Slave JK Flip-Flop
- **Race-Around Condition**: In a level-triggered JK flip-flop with $J = K = 1$, if the propagation delay $t_{pd}$ is less than the clock pulse width $t_p$ ($t_{pd} < t_p$), the output **toggles multiple times** within a single clock pulse, leaving the final state unpredictable.
- **Master-Slave JK Flip-Flop**: Eliminates race-around by cascading two SR/JK latches:
  1. **Master** is enabled when $\text{CLK} = 1$ (samples $J, K$).
  2. **Slave** is enabled by inverted clock $\overline{\text{CLK}}$ when $\text{CLK} = 0$ (copies Master's output to $Q, \overline{Q}$).
  - Because Master and Slave are never active simultaneously, output changes **at most once per clock cycle**.

---

## 3. Sequential Circuit Design Methodology

### Moore vs. Mealy Machines
- **Moore Machine**: Output depends **only on the present state** ($Z = f(\text{State})$). Simpler, glitch-free, may require more states.
- **Mealy Machine**: Output depends on **both present state and present inputs** ($Z = f(\text{State}, \text{Input})$). Fewer states, faster response to input changes.

### State Table, Transition Diagram & 6-Step Design
- **State Transition Diagram**: Directed graph where **nodes** = states, **directed edges** = transitions labeled `Input / Output` (Mealy) or `Input` with `State / Output` inside nodes (Moore).
- **State Table**: Tabular form listing `Present State`, `Input`, `Next State`, and `Output`.

**Design Methodology**:
1. Draw the **State Diagram** from specifications.
2. Construct the **State Table** (and reduce redundant states if any).
3. Perform **State Assignment** (assign binary codes to states; $k$ flip-flops for up to $2^k$ states).
4. Select Flip-Flop type (D, JK, T, or SR) and build the **Circuit Excitation Table**.
5. Derive minimal Boolean expressions for each flip-flop input and circuit output using **K-Maps**.
6. Draw the **logic circuit diagram**.

---

## 4. Counters & Their Design

### Asynchronous (Ripple) vs. Synchronous Counters

| Feature | Asynchronous (Ripple) Counter | Synchronous Counter |
| :--- | :--- | :--- |
| **Clocking** | Only LSB FF gets external clock; others clocked by previous FF output | **All FFs share the same common clock** simultaneously |
| **Speed** | Slow (cumulative ripple delay $n \cdot t_{pd}$) | **Fast** (constant delay) |
| **Logic Complexity** | Very simple | Requires combinational gating logic |
| **Glitches** | Decoding spikes occur during transitions | Glitch-free |

### Synchronous Counter Types
1. **Synchronous Binary / Mod-$N$ Counter**: Designed using the 6-step sequential methodology (e.g., Mod-6, Mod-10/Decade BCD counter). Unused states should transition cleanly back to `0000` (self-starting).
2. **Synchronous Up/Down Counter**: Uses a **Mode control input $M$**:
   - $M = 0$ (**Up**): Counts $0 \to 1 \to \dots \to 2^n - 1$ (FF $i$ toggles when all lower bits $= 1$).
   - $M = 1$ (**Down**): Counts $2^n - 1 \to \dots \to 1 \to 0$ (FF $i$ toggles when all lower bits $= 0$).
3. **Programmable (Presettable) Counters**: Include **Parallel Load (`LOAD`)**, **Clear (`CLR`)**, and **Preset** inputs (e.g., IC 74161 / 74163). By loading a starting value $D_{n-1}\dots D_0$ on terminal count, a single 4-bit counter can be programmed to divide by **any modulus $N \le 16$**.

---

## 5. Registers & Shift Registers

A **Register** is a group of $n$ D flip-flops sharing a common clock to store an $n$-bit binary word.

### Classification of Shift Registers
1. **SISO (Serial-In Serial-Out)**: Data enters 1 bit/clock and exits 1 bit/clock (used as a digital delay line).
2. **SIPO (Serial-In Parallel-Out)**: Data enters serially; all $n$ bits are read simultaneously (serial-to-parallel converter).
3. **PISO (Parallel-In Serial-Out)**: All bits loaded simultaneously via `LOAD/SHIFT` control, then shifted out serially (parallel-to-serial converter).
4. **PIPO (Parallel-In Parallel-Out)**: All bits loaded and read simultaneously in 1 clock pulse (buffer register).
*(A **Universal Shift Register** supports Shift-Left, Shift-Right, Parallel Load, and Hold modes.)*

### Shift Register Counters ($n$ Flip-Flops)
- **Ring Counter**: Output $Q_{n-1}$ is fed back directly to $D_0$. With a single `1` circulating, it has **$n$ states (Mod-$n$)** and needs no external decoding gates.
- **Johnson (Twisted-Ring) Counter**: Complemented output $\overline{Q_{n-1}}$ is fed back to $D_0$. Produces **$2n$ states (Mod-$2n$)** with glitch-free 2-input AND decoding.

---

## Important RTU Exam Questions

1. Compare **Latches vs. Flip-Flops**. Write the **Characteristic Table, Characteristic Equation, and Excitation Table** for **SR, JK, D, and T** flip-flops.
2. What is the **Race-Around Condition** in a JK flip-flop? Explain how a **Master-Slave JK Flip-Flop** eliminates it.
3. Differentiate between **Moore and Mealy** state machines. Design a synchronous **Mod-6** or **Mod-10 (BCD)** counter using JK flip-flops.
4. Design a **3-bit Synchronous Up/Down Counter** with mode control $M$.
5. Explain **Programmable Counters** and how parallel load enables variable modulus counting.
6. Explain **SISO, SIPO, PISO, and PIPO** shift registers, and compare **Ring Counter vs. Johnson Counter**.
