---
title: "Unit 2: AC Circuits"
subject: "BEE"
semester: 2
year: 1
unitNumber: 2
description: "Complete RTU 1st Year (1FY3-08/2FY3-08) Basic Electrical Engineering Unit 2 notes: Sinusoidal Waveforms (Peak, RMS, Average, Phasors), AC Power & Power Factor, Single-Phase R, L, C, RL, RC & RLC Circuits (Series & Parallel), Resonance (Q-Factor & Bandwidth), and Three-Phase Balanced Star & Delta Circuits."
topics:
  - "Sinusoidal Waveforms, RMS & Phasors"
  - "Real, Reactive, Apparent Power & Power Factor"
  - "Single-Phase R, L, C, RL, RC, RLC Circuits"
  - "Series & Parallel Resonance"
  - "Three-Phase Star & Delta Connections"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Sinusoidal Waveforms, Peak/RMS Values & Phasors

An alternating sinusoidal voltage or current is represented as:
$$v(t) = V_m \sin(\omega t + \phi), \qquad \omega = 2\pi f = \frac{2\pi}{T}\text{ rad/s}$$

### Key Waveform Values (Pure Sine Wave)
- **Peak (Maximum) Value**: $V_m$.
- **RMS (Effective) Value**: Equivalent DC value producing the same heat in a resistor:
  $$V_{\text{rms}} = \frac{V_m}{\sqrt{2}} \approx 0.707\,V_m$$
- **Average Value** (over half-cycle):
  $$V_{\text{avg}} = \frac{2 V_m}{\pi} \approx 0.637\,V_m$$
- **Form Factor ($K_f$)**: $K_f = \frac{V_{\text{rms}}}{V_{\text{avg}}} = \frac{\pi}{2\sqrt{2}} \approx \mathbf{1.11}$.
- **Peak (Crest) Factor ($K_p$)**: $K_p = \frac{V_m}{V_{\text{rms}}} = \sqrt{2} \approx \mathbf{1.414}$.

### Phasor Representation
A sinusoid $v(t) = V_m \sin(\omega t + \phi)$ is represented as a rotating vector (phasor) using its RMS value:
- **Polar Form**: $\mathbf{V} = V_{\text{rms}} \angle \phi$
- **Rectangular Form**: $\mathbf{V} = V_{\text{rms}}(\cos\phi + j\sin\phi) = a + jb$

---

## 2. AC Power and Power Factor

For a single-phase circuit with RMS voltage $V$, RMS current $I$, and phase difference $\phi$ between $V$ and $I$:

| Power Quantity | Formula | Unit | Physical Meaning |
| :--- | :---: | :---: | :--- |
| **Real (Active) Power ($P$)** | $P = V I \cos\phi = I^2 R$ | Watt ($\text{W}$) | Useful power converted to heat/work |
| **Reactive Power ($Q$)** | $Q = V I \sin\phi = I^2 X$ | $\text{VAR}$ | Power oscillating between source and $L/C$ |
| **Apparent Power ($S$)** | $S = V I = \sqrt{P^2 + Q^2}$ | $\text{VA}$ | Total power rating of equipment |
| **Power Factor ($\text{PF}$)** | $\cos\phi = \frac{P}{S} = \frac{R}{Z}$ | Dimensionless ($0\text{-}1$) | Lagging (inductive) or Leading (capacitive) |

---

## 3. Single-Phase AC Circuits ($R, L, C, RL, RC, RLC$)

### Pure Elements
- **Pure Resistor ($R$)**: $Z = R\angle 0^\circ$, current is **in phase** with voltage ($\phi = 0^\circ$, $\text{PF} = 1$, $P = VI$).
- **Pure Inductor ($L$)**: $X_L = \omega L = 2\pi f L$, $Z_L = jX_L = X_L\angle +90^\circ$; current **lags** voltage by $90^\circ$ ($P = 0$).
- **Pure Capacitor ($C$)**: $X_C = \frac{1}{\omega C} = \frac{1}{2\pi f C}$, $Z_C = -jX_C = X_C\angle -90^\circ$; current **leads** voltage by $90^\circ$ ($P = 0$).

### Series $RL$, $RC$, and $RLC$ Circuits
- **Impedance ($Z$)**:
  $$Z = R + j(X_L - X_C), \qquad |Z| = \sqrt{R^2 + (X_L - X_C)^2}, \qquad \phi = \tan^{-1}\left(\frac{X_L - X_C}{R}\right)$$
- **Current**: $I = \frac{V}{|Z|}$, $\cos\phi = \frac{R}{|Z|}$.
  - If $X_L > X_C$: **Inductive** (current lags $V$).
  - If $X_C > X_L$: **Capacitive** (current leads $V$).

### Parallel AC Circuits
- Use **Admittance ($Y$)**: $Y = \frac{1}{Z} = G + jB$ (in Siemens, $\text{S}$), where $G$ is conductance and $B$ is susceptance.
- For parallel branches: $Y_{\text{eq}} = Y_1 + Y_2 + \cdots + Y_n$ and total current $\mathbf{I} = \mathbf{I}_1 + \mathbf{I}_2 + \cdots = \mathbf{V}\,Y_{\text{eq}}$.

**Solved Example**: *A series $RLC$ circuit with $R = 10\ \Omega$, $L = 0.05\text{ H}$, $C = 100\ \mu\text{F}$ is connected across $230\text{ V}, 50\text{ Hz}$. Find $Z$, $I$, $\text{PF}$, and $P$.*
- $X_L = 2\pi(50)(0.05) = 15.71\ \Omega$; $X_C = \frac{1}{2\pi(50)(100 \times 10^{-6})} = 31.83\ \Omega$.
- $Z = \sqrt{10^2 + (15.71 - 31.83)^2} = \sqrt{100 + 259.85} = \mathbf{18.97\ \Omega}$ (capacitive).
- $I = \frac{230}{18.97} = \mathbf{12.12\text{ A}}$; $\cos\phi = \frac{10}{18.97} = \mathbf{0.527\text{ (leading)}}$.
- $P = V I \cos\phi = 230 \times 12.12 \times 0.527 = \mathbf{1469\text{ W}}$.

---

## 4. Resonance in AC Circuits

Resonance occurs when the reactive part of impedance/admittance becomes zero so the circuit behaves **purely resistively ($\text{PF} = 1$)**.

### Series vs. Parallel Resonance

| Property | Series Resonance ($RLC$) | Parallel Resonance (Tank: $RL \parallel C$) |
| :--- | :--- | :--- |
| **Condition** | $X_L = X_C$ | Net susceptance $B = 0$ |
| **Resonant Frequency ($f_r$)** | $f_r = \frac{1}{2\pi\sqrt{LC}}$ | $f_r = \frac{1}{2\pi}\sqrt{\frac{1}{LC} - \frac{R^2}{L^2}}$ ($\approx \frac{1}{2\pi\sqrt{LC}}$ if $R$ small) |
| **Impedance at $f_r$** | **Minimum**: $Z_{\min} = R$ | **Maximum (Dynamic)**: $Z_d = \frac{L}{CR}$ |
| **Line Current at $f_r$** | **Maximum**: $I_{\max} = \frac{V}{R}$ | **Minimum**: $I_{\min} = \frac{V}{Z_d}$ |
| **Power Factor at $f_r$** | Unity ($\cos\phi = 1$) | Unity ($\cos\phi = 1$) |
| **Magnification** | **Voltage magnification** ($V_L = V_C = Q V$) | **Current magnification** ($I_C \approx Q I$) |
| **Quality Factor ($Q$)** | $Q = \frac{\omega_r L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}$ | $Q = \frac{R_{\text{eq}}}{\omega_r L}$ (or $\frac{\omega_r L}{R}$ for coil) |
| **Bandwidth ($\text{BW}$)** | $\text{BW} = f_2 - f_1 = \frac{f_r}{Q} = \frac{R}{2\pi L}$ | $\text{BW} = \frac{f_r}{Q}$ |

---

## 5. Three-Phase Balanced Circuits (Star & Delta)

A balanced three-phase system has three sinusoidal voltages of equal magnitude and frequency displaced by **$120^\circ$** in phase ($R\text{-}Y\text{-}B$ sequence).

### Star ($\text{Y}$) vs. Delta ($\Delta$) Relations

| Parameter | Star ($\text{Y}$) Connection | Delta ($\Delta$) Connection |
| :--- | :---: | :---: |
| **Voltage Relation** | **$V_L = \sqrt{3}\,V_{\text{ph}}$** ($V_L$ leads $V_{\text{ph}}$ by $30^\circ$) | **$V_L = V_{\text{ph}}$** |
| **Current Relation** | **$I_L = I_{\text{ph}}$** | **$I_L = \sqrt{3}\,I_{\text{ph}}$** ($I_L$ lags $I_{\text{ph}}$ by $30^\circ$) |
| **Neutral Wire** | Available (4-wire system) | Not available (3-wire system) |
| **Real Power ($P$)** | $P = \sqrt{3}\,V_L I_L \cos\phi = 3 V_{\text{ph}} I_{\text{ph}} \cos\phi$ | $P = \sqrt{3}\,V_L I_L \cos\phi = 3 V_{\text{ph}} I_{\text{ph}} \cos\phi$ |
| **Reactive Power ($Q$)** | $Q = \sqrt{3}\,V_L I_L \sin\phi$ | $Q = \sqrt{3}\,V_L I_L \sin\phi$ |
| **Apparent Power ($S$)** | $S = \sqrt{3}\,V_L I_L$ | $S = \sqrt{3}\,V_L I_L$ |

*(Note: For the same phase impedance $Z_{\text{ph}}$ and line voltage $V_L$, a **Delta** load draws **$3$ times** the power of a **Star** load.)*

**Solved Example**: *Three identical coils each of $R = 12\ \Omega,\ X_L = 16\ \Omega$ are connected in (a) Star and (b) Delta across a $400\text{ V}, 50\text{ Hz}$ 3-phase supply. Find line current and total power.*
- $Z_{\text{ph}} = \sqrt{12^2 + 16^2} = 20\ \Omega$; $\cos\phi = \frac{12}{20} = 0.6\text{ (lagging)}$.
- **(a) Star**: $V_{\text{ph}} = \frac{400}{\sqrt{3}} = 230.94\text{ V} \implies I_L = I_{\text{ph}} = \frac{230.94}{20} = \mathbf{11.55\text{ A}}$; $P = \sqrt{3}(400)(11.55)(0.6) = \mathbf{4800\text{ W}}$.
- **(b) Delta**: $V_{\text{ph}} = 400\text{ V} \implies I_{\text{ph}} = \frac{400}{20} = 20\text{ A} \implies I_L = \sqrt{3}(20) = \mathbf{34.64\text{ A}}$; $P = \sqrt{3}(400)(34.64)(0.6) = \mathbf{14400\text{ W}}$ ($3 \times 4800\text{ W}$).

---

## Quick Exam Revision Checklist

- **Sine Wave**: $V_{\text{rms}} = 0.707 V_m$, $V_{\text{avg}} = 0.637 V_m$, $K_f = 1.11$, $K_p = 1.414$.
- **Power**: $P = VI\cos\phi$, $Q = VI\sin\phi$, $S = VI$.
- **Resonance**: $f_r = \frac{1}{2\pi\sqrt{LC}}$; Series ($Z_{\min}=R, I_{\max}$), Parallel ($Z_{\max} = L/CR, I_{\min}$); $\text{BW} = f_r / Q$.
- **3-Phase**: Star ($V_L = \sqrt{3}V_{\text{ph}},\ I_L = I_{\text{ph}}$); Delta ($V_L = V_{\text{ph}},\ I_L = \sqrt{3}I_{\text{ph}}$); $P = \sqrt{3}V_L I_L \cos\phi$.
