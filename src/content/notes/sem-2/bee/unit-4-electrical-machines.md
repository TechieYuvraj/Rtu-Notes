---
title: "Unit 4: Electrical Machines"
subject: "BEE"
semester: 2
year: 1
unitNumber: 4
description: "Complete RTU 1st Year (1FY3-08/2FY3-08) Basic Electrical Engineering Unit 4 notes: Rotating Magnetic Field, Three-Phase Induction Motor (Construction, Working, Torque-Slip Characteristic, Starting & Speed Control), Single-Phase Induction Motor, Separately Excited DC Motor (Torque-Speed & Speed Control), and Synchronous Generators."
topics:
  - "Rotating Magnetic Field (RMF)"
  - "Three-Phase Induction Motor & Torque-Slip Characteristic"
  - "Starting & Speed Control of Induction Motors"
  - "Single-Phase Induction Motor"
  - "Separately Excited DC Motor"
  - "Synchronous Generators (Alternators)"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Generation of Rotating Magnetic Field (RMF)

When a balanced 3-phase AC supply feeds a 3-phase stator winding whose coils are physically displaced by **$120^\circ$ in space** and currents are displaced by **$120^\circ$ in time**, the resultant magnetic flux has a **constant magnitude of $1.5\,\Phi_m$** and rotates smoothly at **Synchronous Speed ($N_s$)**:
$$N_s = \frac{120 f}{P}\text{ rpm}$$
where $f$ is the supply frequency ($\text{Hz}$) and $P$ is the number of stator poles.

---

## 2. Three-Phase Induction Motor

### Construction & Working Principle
1. **Stator**: Laminated silicon-steel frame carrying a 3-phase distributed winding.
2. **Rotor**:
   - **Squirrel-Cage Rotor**: Copper/aluminum bars shorted at both ends by end-rings (rugged, cheap, no slip rings, low starting torque).
   - **Slip-Ring (Wound) Rotor**: 3-phase winding connected to 3 slip rings on the shaft (allows external resistance for high starting torque).
3. **Working**: The stator RMF cuts the stationary rotor bars, inducing EMF and current (Faraday's law). By Lenz's law, the interaction between rotor current and stator RMF produces a torque rotating the rotor in the **same direction as the RMF** at speed $N < N_s$.

### Slip ($s$) & Torque–Slip Characteristic
- **Fractional Slip**:
  $$s = \frac{N_s - N}{N_s}, \qquad \text{Rotor frequency } f_r = s f$$
  *(At standstill $N = 0 \implies s = 1$; at synchronous speed $N = N_s \implies s = 0$.)*
- **Torque Equation**:
  $$T = \frac{k\,s E_2^2 R_2}{R_2^2 + (s X_2)^2}$$

**Significance of Torque–Slip Characteristic**:
1. **Low-Slip (Operating) Region** ($s X_2 \ll R_2$): $T \propto s$ (nearly linear straight line — stable operation where speed drops slightly with load).
2. **Maximum (Breakdown) Torque ($T_{\max}$)**: Occurs at **$s_m = \frac{R_2}{X_2}$**, with magnitude $T_{\max} = \frac{k E_2^2}{2 X_2}$ (independent of $R_2$, though increasing $R_2$ shifts $T_{\max}$ toward $s = 1$, boosting starting torque).
3. **High-Slip (Unstable) Region** ($s X_2 \gg R_2$): $T \propto \frac{1}{s}$ (hyperbolic drop).

### Starting & Speed Control of 3-Phase Induction Motors
- **Starting Methods** (limit high inrush starting current $5\text{-}7\,I_{\text{FL}}$):
  - *Direct-On-Line (DOL)*: Small motors ($< 5\text{ HP}$).
  - *Star–Delta Starter*: Starts in Star ($\text{Y}$), runs in Delta ($\Delta$); reduces starting current and torque to **$\frac{1}{3}$** of DOL values.
  - *Auto-Transformer Starter*: Reduces applied voltage to $x V$ ($I_{\text{st}}$ and $T_{\text{st}}$ reduced by $x^2$).
  - *Rotor Resistance Starter*: For slip-ring motors only; reduces starting current *and* increases starting torque.
- **Speed Control** ($N = (1 - s)\frac{120 f}{P}$):
  1. **Frequency / $V/f$ Control** (most efficient, wide smooth range; keeps flux $\Phi \propto V/f$ constant).
  2. **Pole Changing** (discrete speed steps).
  3. **Stator Voltage Control** (limited range, fan/pump loads).
  4. **Rotor Resistance Control** (slip-ring motors only; poor efficiency).

---

## 3. Single-Phase Induction Motor

### Double Revolving Field Theory
A single-phase pulsating magnetic field ($\Phi_m \cos\omega t$) is equivalent to **two rotating magnetic fields**, each of magnitude **$\frac{\Phi_m}{2}$**, rotating at synchronous speed $N_s$ in **opposite directions** (forward $N_s$, backward $-N_s$).
- At standstill ($N = 0$, $s_f = s_b = 1$), forward torque equals backward torque in opposite directions $\implies$ **Net starting torque = $0$**. Thus, a single-phase IM is **not self-starting**.
- If given an initial push in either direction, forward torque exceeds backward torque and it accelerates in that direction.

### Starting Methods (Phase-Splitting)
1. **Split-Phase (Resistance-Start)**: Auxiliary winding with high resistance creates a $\sim 30^\circ$ phase split; centrifugal switch disconnects it at $75\%$ speed (fans, blowers).
2. **Capacitor-Start**: Capacitor in series with auxiliary winding creates nearly $90^\circ$ phase split $\to$ **high starting torque** (compressors, pumps).
3. **Capacitor-Start Capacitor-Run**: Uses two capacitors (or one permanent capacitor) for quiet operation and high PF.
4. **Shaded-Pole Motor**: Copper shading ring on part of each salient pole; very cheap, low torque (small fans, hair dryers).

---

## 4. Separately Excited DC Motor

### Construction & Working Principle
- **Construction**: Yoke (frame), **Field winding** (powered by a separate DC source), **Armature** (rotating slotted core with winding), **Commutator & Carbon Brushes** (reverses armature current every half-turn to maintain unidirectional torque).
- **Working**: Current-carrying armature conductors in the field flux experience Lorentz force ($F = B I L$), creating torque:
  $$T_a \propto \Phi I_a, \qquad E_b = \frac{\Phi Z N}{60}\cdot\frac{P}{A}, \qquad V = E_b + I_a R_a$$

### Torque–Speed Characteristic
From $E_b = k\Phi N = V - I_a R_a$ and $I_a = \frac{T_a}{k\Phi}$:
$$N = \frac{V}{k\Phi} - \frac{R_a}{(k\Phi)^2}T_a$$
Since $R_a$ is very small, speed drops only slightly from no-load to full-load (**nearly constant speed characteristic**).

### Speed Control of Separately Excited DC Motor
1. **Armature Voltage Control** (Ward–Leonard / Chopper): Varying $V$ below rated voltage gives smooth speed control **below base speed** at **constant torque**.
2. **Field Flux Control**: Inserting field rheostat reduces $\Phi$, increasing speed **above base speed** at **constant power** (since $N \propto 1/\Phi$).
3. **Armature Resistance Control**: Adding series resistance $R_{\text{ext}}$ lowers speed below base speed (poor efficiency due to $I_a^2 R_{\text{ext}}$ losses).

---

## 5. Synchronous Generators (Alternators)

A **Synchronous Generator** converts mechanical power into **3-phase AC electrical power** at a fixed frequency $f = \frac{P N_s}{120}$.

### Construction & Working
- **Stationary Armature (Stator)** + **Rotating DC Field (Rotor)**: Chosen because stationary high-voltage windings are easier to insulate and cool, and slip rings only carry small DC field current.
- **Two Rotor Types**:
  1. **Salient-Pole Rotor**: Projecting poles, large diameter, short axial length — used for **low/medium speeds** ($100\text{-}500\text{ rpm}$, **hydroelectric plants**).
  2. **Cylindrical (Non-Salient) Rotor**: Smooth solid steel cylinder, small diameter, long axial length — used for **high speeds** ($1500\text{-}3000\text{ rpm}$, **steam/gas turbo-alternators**).
- **Working**: Prime mover rotates the DC-excited rotor at $N_s$. The rotating field flux cuts the 3-phase stator conductors, inducing balanced 3-phase sinusoidal EMFs ($E_{\text{ph}} = 4.44\,K_p K_d f \Phi T_{\text{ph}}$).

---

## Quick Exam Revision Checklist

- **RMF & Induction Motor**: $N_s = \frac{120f}{P}$; $s = \frac{N_s - N}{N_s}$; $T_{\max}$ at $s_m = \frac{R_2}{X_2}$; Star–Delta reduces $I_{\text{st}}, T_{\text{st}}$ to $1/3$.
- **Single-Phase IM**: Not self-starting (Double Revolving Field Theory); started via split-phase or capacitor.
- **Separately Excited DC Motor**: $V = E_b + I_a R_a$; $N \propto \frac{V - I_a R_a}{\Phi}$; Armature voltage ($< N_{\text{base}}$) vs Field flux ($> N_{\text{base}}$).
- **Alternator**: Stationary armature, rotating DC field; Salient-pole (hydro, low speed) vs Cylindrical (steam/gas, high speed).
