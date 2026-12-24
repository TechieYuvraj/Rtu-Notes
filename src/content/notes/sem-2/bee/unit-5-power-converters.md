---
title: "Unit 5: Power Converters"
subject: "BEE"
semester: 2
year: 1
unitNumber: 5
description: "Complete RTU 1st Year (1FY3-08/2FY3-08) Basic Electrical Engineering Unit 5 notes: PN Junction Diode & BJT, Characteristics of SCR, Power Transistor & IGBT, Single-Phase Rectifiers (R Load), Single-Phase Inverters (Half & Full Bridge), and DC-DC Converters (Buck, Boost, Buck-Boost)."
topics:
  - "PN Junction Diode & BJT"
  - "Characteristics of SCR, Power Transistor & IGBT"
  - "Single-Phase Rectifier with R Load"
  - "Single-Phase Inverter (Half & Full Bridge)"
  - "DC-DC Converters (Buck, Boost, Buck-Boost)"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Semiconductor PN Junction Diode & BJT

### A. PN Junction Diode
A two-terminal unidirectional semiconductor switch formed by joining **P-type** (anode) and **N-type** (cathode) silicon:
- **Forward Bias** ($V_A > V_K$): Depletion layer narrows; conducts once barrier potential is crossed ($\approx 0.7\text{ V}$ for Si, $0.3\text{ V}$ for Ge).
- **Reverse Bias** ($V_A < V_K$): Depletion layer widens; negligible leakage current until reverse breakdown voltage ($V_{BR}$).

### B. Bipolar Junction Transistor (BJT)
A three-layer, three-terminal (**Emitter E, Base B, Collector C**) **current-controlled** device (NPN or PNP):
- **Current Relation**: $I_E = I_B + I_C$, with DC current gain $\beta = \frac{I_C}{I_B}$ and $\alpha = \frac{I_C}{I_E}$.
- **Operating Regions**:
  - *Cutoff* ($V_{BE} < 0.7\text{ V}$): Both junctions reverse-biased $\to$ **Switch OFF**.
  - *Saturation* (both junctions forward-biased): Low $V_{CE(\text{sat})} \approx 0.2\text{ V} \to$ **Switch ON**.
  - *Active*: BE forward, CB reverse $\to$ linear amplification ($I_C = \beta I_B$).

---

## 2. Characteristics of SCR, Power Transistor & IGBT

### 1. SCR (Silicon Controlled Rectifier / Thyristor)
- **Structure**: 4-layer (**PNPN**), 3-junction ($J_1, J_2, J_3$), 3-terminal (**Anode A, Cathode K, Gate G**) unidirectional switch.
- **V–I Characteristics**:
  - *Reverse Blocking*: $V_{AK} < 0$; $J_1, J_3$ reverse-biased; only tiny leakage flows.
  - *Forward Blocking*: $V_{AK} > 0,\ I_G = 0$; $J_2$ is reverse-biased, blocking current.
  - *Forward Conduction*: Triggered by a positive **gate pulse** (or exceeding forward breakover voltage $V_{BO}$). Once anode current exceeds **Latching Current ($I_L$)**, gate loses control and SCR stays ON until current drops below **Holding Current ($I_H$)** ($I_L > I_H$).

### 2. Power Transistor (Power BJT)
- Designed with a wide, lightly doped collector drift region to block high voltages ($V_{CEO}$) and carry large currents.
- Operated strictly between **Cutoff (OFF)** and **Saturation (ON)** to minimize switching power loss. Limited by slower turn-off (storage time) and secondary breakdown.

### 3. IGBT (Insulated Gate Bipolar Transistor)
- **Hybrid Device**: Combines the **high-impedance, voltage-controlled MOS gate** of a MOSFET with the **low on-state conduction loss** of a BJT.
- **Terminals**: **Gate (G), Collector (C), Emitter (E)**.
- **Characteristics**: Controlled by $V_{GE} > V_{GE(\text{th})}$; fast switching, easy gate drive, handles high voltage ($> 1000\text{ V}$) and high current (used in EVs, VFDs, and solar inverters).

### Comparison: SCR vs. Power BJT vs. IGBT

| Feature | SCR (Thyristor) | Power BJT | IGBT |
| :--- | :--- | :--- | :--- |
| **Control Type** | **Current-triggered** (gate pulse turns ON only) | **Current-controlled** (continuous $I_B$) | **Voltage-controlled** (continuous $V_{GE}$) |
| **Turn-OFF Capability** | Natural / forced commutation needed | Gate/Base controlled | Gate controlled |
| **Switching Speed** | Slow ($50\text{ Hz}\text{-}1\text{ kHz}$) | Medium ($1\text{-}10\text{ kHz}$) | Fast ($10\text{-}50\text{ kHz}$) |
| **Power Rating** | **Highest** (MW, HVDC, traction) | Medium | High (kW–MW, EVs, drives) |

---

## 3. Single-Phase Rectifiers with Resistive ($R$) Load

A **Rectifier** converts AC input ($v_s = V_m \sin\omega t$) into pulsating DC output.

### Uncontrolled Diode Rectifiers ($R$ Load)

| Parameter | Half-Wave (1 Diode) | Full-Wave Center-Tapped (2 Diodes) | Full-Wave Bridge (4 Diodes) |
| :--- | :---: | :---: | :---: |
| **Average DC Voltage ($V_{dc}$)** | $\frac{V_m}{\pi} \approx 0.318\,V_m$ | $\frac{2V_m}{\pi} \approx 0.637\,V_m$ | $\frac{2V_m}{\pi} \approx 0.637\,V_m$ |
| **RMS Voltage ($V_{\text{rms}}$)** | $\frac{V_m}{2} = 0.5\,V_m$ | $\frac{V_m}{\sqrt{2}} \approx 0.707\,V_m$ | $\frac{V_m}{\sqrt{2}} \approx 0.707\,V_m$ |
| **Ripple Factor ($\gamma$)** | $1.21$ | $0.482$ | $0.482$ |
| **Max Rectification Efficiency** | $40.6\%$ | $81.2\%$ | $81.2\%$ |
| **Peak Inverse Voltage (PIV)** | $V_m$ | $2 V_m$ | $V_m$ |

### Controlled Single-Phase SCR Rectifier ($R$ Load, Firing Angle $\alpha$)
- **Half-Wave Controlled**: $V_{dc} = \frac{V_m}{2\pi}(1 + \cos\alpha)$
- **Full-Wave Controlled**: $V_{dc} = \frac{V_m}{\pi}(1 + \cos\alpha)$ (for $0 \le \alpha \le \pi$).

---

## 4. Single-Phase Inverter (DC to AC)

An **Inverter** converts DC power into AC power at a desired output voltage and frequency.

### 1. Single-Phase Half-Bridge Voltage Source Inverter (VSI)
- Uses **2 controlled switches ($S_1, S_2$)** with antiparallel feedback diodes and a **split DC supply ($+V_s/2,\ -V_s/2$)**.
- $S_1$ ON for $0 < t < T/2 \implies v_o = +\frac{V_s}{2}$; $S_2$ ON for $T/2 < t < T \implies v_o = -\frac{V_s}{2}$.
- **RMS Output Voltage**: $V_{o(\text{rms})} = \frac{V_s}{2}$.

### 2. Single-Phase Full-Bridge (H-Bridge) VSI
- Uses **4 controlled switches ($S_1, S_2, S_3, S_4$)** with 4 antiparallel diodes and a single DC supply $V_s$.
- **Diagonal Pair ($S_1, S_2$) ON** for $0 < t < T/2 \implies v_o = +V_s$.
- **Diagonal Pair ($S_3, S_4$) ON** for $T/2 < t < T \implies v_o = -V_s$.
- **RMS Output Voltage**: $V_{o(\text{rms})} = V_s$; **Fundamental RMS**: $V_{1(\text{rms})} = \frac{2\sqrt{2}\,V_s}{\pi} \approx 0.9\,V_s$.
- **PWM (Pulse Width Modulation)**: Varies switch pulse widths at high frequency to control output RMS voltage and push harmonics to higher frequencies (easily filtered).

---

## 5. DC–DC Converter (Chopper)

A **DC–DC Converter (Chopper)** converts a fixed DC input voltage $V_s$ into a variable DC output voltage $V_o$ by rapidly switching a semiconductor switch (MOSFET/IGBT) at period $T = T_{\text{on}} + T_{\text{off}}$ with **Duty Cycle**:
$$D = \frac{T_{\text{on}}}{T} \qquad (0 < D < 1)$$

| Converter Type | Function | Ideal Output Voltage ($V_o$) | Key Components |
| :--- | :--- | :---: | :--- |
| **Buck Converter** | **Step-Down** ($V_o < V_s$) | $V_o = D\,V_s$ | Switch, freewheeling diode, series inductor $L$, output capacitor $C$ |
| **Boost Converter** | **Step-Up** ($V_o > V_s$) | $V_o = \frac{V_s}{1 - D}$ | Input inductor $L$, parallel switch, series diode, output capacitor $C$ |
| **Buck–Boost Converter** | **Step-Down or Step-Up** (inverted polarity) | $V_o = -\frac{D}{1 - D}\,V_s$ | Series switch, shunt inductor $L$, diode, output capacitor $C$ |

---

## Quick Exam Revision Checklist

- **SCR**: 4-layer PNPN, latching ($I_L$) & holding ($I_H$) currents ($I_L > I_H$).
- **IGBT**: Voltage-controlled MOS gate + low-loss BJT output.
- **Rectifiers**: HWR ($V_{dc} = V_m/\pi,\ \eta = 40.6\%$); FWR/Bridge ($V_{dc} = 2V_m/\pi,\ \eta = 81.2\%$); Bridge $\text{PIV} = V_m$ vs Center-Tapped $\text{PIV} = 2V_m$.
- **Inverter**: Half-bridge ($V_{\text{rms}} = V_s/2$); Full-bridge ($V_{\text{rms}} = V_s$).
- **DC–DC Converters**: Buck ($D V_s$), Boost ($\frac{V_s}{1-D}$), Buck–Boost ($-\frac{D}{1-D}V_s$).
