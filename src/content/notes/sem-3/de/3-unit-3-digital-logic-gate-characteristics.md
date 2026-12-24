---
title: "Unit 3: Digital Logic Gate Characteristics"
subject: "DE"
semester: 3
year: 2
unitNumber: 3
description: "Complete RTU 3rd Sem (3CS3-04) DE Unit 3 notes: Logic Gate Characteristics (Noise Margin, Fan-out, Propagation Delay, Speed-Power Product), TTL NAND Circuitry (Totem-Pole, Open-Collector, Tri-State), TTL Subfamilies, MOS & CMOS Logic Gates, and RTL, DTL & ECL Gate Realizations."
topics:
  - "Logic Gate Characteristics & Parameters"
  - "TTL NAND, Open-Collector & Tri-State"
  - "TTL Subfamilies"
  - "MOS & CMOS Logic Families"
  - "RTL, DTL & ECL Gate Realizations"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Digital Logic Gate Characteristics

Key performance parameters used to compare digital logic families:

1. **Voltage Levels**:
   - $V_{OH}$ / $V_{OL}$: Minimum HIGH / maximum LOW output voltage.
   - $V_{IH}$ / $V_{IL}$: Minimum HIGH / maximum LOW input voltage recognized reliably.
2. **Noise Margin ($NM$)**: Maximum external noise voltage a gate can tolerate without false switching:
   $$NM_H = V_{OH(\min)} - V_{IH(\min)}, \quad NM_L = V_{IL(\max)} - V_{OL(\max)}$$
3. **Fan-In**: Maximum number of inputs a logic gate can accept.
4. **Fan-Out**: Maximum number of standard loads (gate inputs) that a gate output can drive without degrading logic levels:
   $$\text{Fan-out} = \min\left(\frac{I_{OH(\max)}}{I_{IH}}, \;\frac{I_{OL(\max)}}{I_{IL}}\right)$$
5. **Propagation Delay ($t_{pd}$)**: Average time for an output transition after an input change:
   $$t_{pd} = \frac{t_{PHL} + t_{PLH}}{2}$$
6. **Figure of Merit / Speed–Power Product (SPP)**: Product of propagation delay and average power dissipation ($SPP = t_{pd} \times P_D$, measured in **picojoules, pJ**). **Lower SPP is better.**

---

## 2. TTL Logic Family

**Transistor–Transistor Logic (TTL)** operates on $+5\text{ V}$ ($V_{CC}$) and uses bipolar junction transistors (BJTs).

### Theory & Operation of 2-Input TTL NAND Gate (Totem-Pole Output)
A standard 7400 TTL NAND gate consists of three stages:
1. **Input Stage ($Q_1$)**: A **multi-emitter NPN transistor** acting as an AND gate for inputs $A, B$.
2. **Phase Splitter ($Q_2$)**: Drives the output transistors in opposite states.
3. **Totem-Pole Output Stage ($Q_3, D_1, Q_4$)**: Pull-up transistor $Q_3$ (with diode $D_1$ to ensure $Q_3$ stays OFF when $Q_4$ is ON) and pull-down transistor $Q_4$.

**Operation**:
- **Case 1: Any input is LOW ($0\text{ V}$)**: The corresponding emitter–base junction of $Q_1$ is forward-biased, pulling $Q_1$'s collector (and $Q_2$'s base) LOW. Thus, **$Q_2$ and $Q_4$ turn OFF**, while **$Q_3$ turns ON**, pulling output $Y$ **HIGH ($\approx 3.4\text{ V}$)**.
- **Case 2: All inputs are HIGH ($+5\text{ V}$)**: $Q_1$'s emitter–base junctions are reverse-biased; its collector–base junction is forward-biased, driving current into $Q_2$'s base. **$Q_2$ and $Q_4$ saturate (ON)**, while **$Q_3$ turns OFF**, pulling output $Y$ **LOW ($\approx 0.2\text{ V}$)**.

### Open-Collector TTL & Tri-State Logic
- **Open-Collector TTL**: Removes the active pull-up ($Q_3, D_1$), leaving $Q_4$'s collector open. Requires an **external pull-up resistor $R_p$** to $V_{CC}$.
  - *Uses*: **Wired-AND** logic (connecting multiple outputs together), driving LEDs/relays, and interfacing higher voltages.
- **Three-State (Tri-State) Output Logic**: Provides three output states controlled by an **Enable ($\text{EN}$)** line:
  1. **Logic `0`** (LOW)
  2. **Logic `1`** (HIGH)
  3. **High-Impedance (`High-Z`)** — output is electrically disconnected, allowing multiple devices to share a common **data bus** without contention.

### TTL Subfamilies

| Subfamily | Prefix | $t_{pd}$ (ns) | $P_D$/gate (mW) | Key Feature |
| :--- | :---: | :---: | :---: | :--- |
| **Standard TTL** | `74` | $10$ | $10$ | Baseline BJT TTL |
| **Low-Power TTL** | `74L` | $33$ | $1$ | Large resistors $\to$ low power, slow |
| **High-Speed TTL** | `74H` | $6$ | $22$ | Smaller resistors $\to$ fast, high power |
| **Schottky TTL** | `74S` | $3$ | $19$ | **Schottky diode clamp** across B–C prevents deep saturation |
| **Low-Power Schottky** | `74LS` | $9.5$ | $2$ | Best speed–power balance among classic TTL |
| **Advanced LS / AS** | `74ALS` / `74AS` | $4$ / $1.5$ | $1$ / $8.5$ | Modern high-speed / low-power TTL |

---

## 3. MOS & CMOS Logic Families

### MOSFET Logic (NMOS / PMOS)
Uses unipolar **MOSFETs** instead of BJTs (higher packing density for VLSI, voltage-controlled gates with near-zero DC gate current).
- **NMOS Inverter**: Enhancement NMOS driver (bottom) + depletion/enhancement NMOS load (top).
- **NMOS NAND**: Driver NMOS transistors connected in **series**; **NMOS NOR**: Driver NMOS transistors connected in **parallel**.

### CMOS (Complementary MOS) Logic
Combines a **PMOS Pull-Up Network (PUN)** (conducts when gate input $= 0$) and an **NMOS Pull-Down Network (PDN)** (conducts when gate input $= 1$).

- **CMOS Inverter (NOT)**: PMOS on top, NMOS on bottom, gates tied to $A$.
  - $A = 0 \implies$ PMOS ON, NMOS OFF $\implies Y = 1$.
  - $A = 1 \implies$ PMOS OFF, NMOS ON $\implies Y = 0$.
- **CMOS NAND (2-input)**: PMOS in **parallel** (pull-up), NMOS in **series** (pull-down).
- **CMOS NOR (2-input)**: PMOS in **series** (pull-up), NMOS in **parallel** (pull-down).

**CMOS Advantages**: Near-zero **static power dissipation** (one network is always OFF in steady state), wide supply range ($3\text{-}15\text{ V}$ or $1.8\text{-}5\text{ V}$), very high **fan-out** ($> 50$), and highest **noise margin** ($\approx 45\%$ of $V_{DD}$).

---

## 4. Realization of Gates in RTL, DTL & ECL

- **RTL (Resistor–Transistor Logic)**: Inputs connect via base resistors to parallel NPN transistors sharing a common collector resistor $\to$ **NOR** gate. *(Obsolete: poor noise margin, low fan-out, slow.)*
- **DTL (Diode–Transistor Logic)**: Input diodes form an AND gate followed by level-shifting diodes and an inverting BJT $\to$ **NAND** gate. *(Precursor to TTL; better noise margin than RTL.)*
- **ECL (Emitter-Coupled Logic)**: Uses a **differential amplifier** input stage + emitter-follower outputs with negative supply ($V_{EE} = -5.2\text{ V}$).
  - Transistors operate strictly in the **active/cutoff region (never saturated)** $\implies$ **fastest logic family** ($t_{pd} \approx 0.5\text{-}2\text{ ns}$).
  - Provides **complementary outputs simultaneously (OR and NOR)**.
  - *Drawback*: Highest power dissipation and low noise margin.

---

## 5. Comparison of Logic Families

| Parameter | RTL | DTL | TTL (`74`) | ECL | CMOS |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Basic Gate** | NOR | NAND | NAND | OR / NOR | NAND / NOR |
| **Active Devices** | Resistors + BJTs | Diodes + BJTs | BJTs | Non-sat. BJTs | PMOS + NMOS |
| **Propagation Delay** | $\sim 12\text{ ns}$ | $\sim 30\text{ ns}$ | $\sim 10\text{ ns}$ | **$\sim 1\text{-}2\text{ ns}$ (Fastest)** | $\sim 10\text{-}25\text{ ns}$ (classic) |
| **Static Power / Gate** | $12\text{ mW}$ | $10\text{ mW}$ | $10\text{ mW}$ | $40\text{-}55\text{ mW}$ | **$< 0.01\text{ mW}$ (Lowest)** |
| **Noise Immunity** | Poor | Fair | Good | Poor | **Excellent** |
| **Fan-out** | $4\text{-}5$ | $8$ | $10$ | $25$ | **$> 50$** |

---

## Important RTU Exam Questions

1. Define **Noise Margin, Fan-in, Fan-out, Propagation Delay, and Speed–Power Product (Figure of Merit)**.
2. Draw and explain the **circuit diagram and operation of a 2-input TTL NAND gate** with **Totem-Pole output**. Why is diode $D_1$ used?
3. Explain **Open-Collector TTL** (with Wired-AND) and **Three-State (Tri-State) TTL** logic.
4. Compare **TTL subfamilies** (`74`, `74L`, `74H`, `74S`, `74LS`). How does a Schottky diode improve speed?
5. Draw and explain **CMOS Inverter, CMOS NAND, and CMOS NOR** gates. Why is CMOS static power dissipation nearly zero?
6. Explain the working of **RTL NOR**, **DTL NAND**, and **ECL OR/NOR** gates. Why is **ECL** the fastest logic family?
