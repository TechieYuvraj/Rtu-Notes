---
title: "Solved PYQs"
subject: "BEE"
semester: 2
year: 1
unitNumber: 99
description: "Complete Solved Previous Year Question Papers (PYQs) for Basic Electrical Engineering (RTU 1FY3-08 / 2FY3-08) — Jan-2026, 2025, 2024, and 2023 in descending chronological order with step-by-step numericals and derivations."
topics:
  - "RTU 1E3108 (Jan-2026) Solved Paper"
  - "RTU 1E3108 (2025) Solved Paper"
  - "RTU 2E3209 (2024) Solved Paper"
  - "RTU 1E3108 (2023) Solved Paper"
status: "published"
updatedAt: "2026-12-26"
---

# Basic Electrical Engineering (`1FY3-08 / 2FY3-08`) — Solved PYQs

---

## Paper 1: B.Tech. I-Sem (Main/Back/Re-back) Exam — Jan-2026 (`1E3108`)

### PART – A (10 × 2 = 20 Marks)

1. **Kirchhoff's Current Law (KCL):** Algebraic sum of currents entering a node equals zero ($\sum I = 0$), based on conservation of charge.
2. **Resonance in AC Circuit:** Condition where inductive and capacitive reactances cancel ($X_L = X_C$), making impedance purely resistive ($Z = R$) and power factor unity.
3. **Efficiency of Transformer:** $\eta = \frac{\text{Output Power}}{\text{Input Power}} = \frac{V_2 I_2 \cos\phi}{V_2 I_2 \cos\phi + P_i + P_{cu}}$; maximum when $P_{cu} = P_i$.
4. **Kirchhoff's Voltage Law (KVL):** Algebraic sum of all voltages around any closed loop equals zero ($\sum V = 0$), based on conservation of energy.
5. **Voltage Regulation of Transformer:** Fractional change in secondary terminal voltage from no-load to full-load at constant primary voltage: $\%VR = \frac{E_2 - V_2}{E_2} \times 100$.
6. **MCB:** Miniature Circuit Breaker — automatic electromechanical switch protecting against overload and short circuits.
7. **Real vs. Reactive Power:** Real power $P = VI\cos\phi$ (W) does useful work; Reactive power $Q = VI\sin\phi$ (VAR) sustains magnetic/electric fields.
8. **Transformer EMF Equation:** $E = 4.44 f N \Phi_m$.
9. **Peak vs. RMS Value:** Peak ($V_m$) is maximum instantaneous amplitude; RMS ($V_{\text{rms}} = V_m/\sqrt{2}$ for sinusoids) is the equivalent DC value producing the same heat.
10. **Voltage vs. Current Source:** Ideal voltage source maintains constant terminal voltage regardless of load ($R_s = 0$); ideal current source supplies constant current regardless of load ($R_p = \infty$).

---

### PART – B (5 × 4 = 20 Marks)

1. **Maximum Power Transfer Theorem:** A DC source with Thevenin equivalent $(V_{th}, R_{th})$ delivers maximum power to load $R_L$ when **$R_L = R_{th}$**, giving $P_{\max} = \frac{V_{th}^2}{4 R_{th}}$. For AC circuits, $Z_L = Z_{th}^*$ (complex conjugate).
2. **Power in $12\,\Omega$ Resistor by Superposition Theorem:**
   - **Case 1 ($32\text{ V}$ active, $4\text{ A}$ open):** Right $6\,\Omega + 9\,\Omega = 15\,\Omega$ in parallel with $12\,\Omega \implies R_p = \frac{12 \times 15}{27} = \frac{20}{3}\,\Omega$. Total $R = 4 + \frac{20}{3} = \frac{32}{3}\,\Omega$. Source current $I = \frac{32}{32/3} = 3\text{ A}$. Current in $12\,\Omega$:
     $$I_{12}' = 3 \times \frac{15}{12 + 15} = \frac{5}{3}\text{ A (downward)}$$
   - **Case 2 ($4\text{ A}$ active, $32\text{ V}$ shorted):** Left side is $(12 \parallel 4) + 6 = 3 + 6 = 9\,\Omega$, in parallel with right $9\,\Omega$. So $4\text{ A}$ splits equally ($2\text{ A}$ left through $6\,\Omega$), then divides between $12\,\Omega$ and $4\,\Omega$:
     $$I_{12}'' = 2 \times \frac{4}{12 + 4} = 0.5\text{ A (downward)}$$
   - **Total Current & Power:** $I_{12} = \frac{5}{3} + 0.5 = \frac{13}{6}\text{ A}$.
     $$P_{12\Omega} = \left(\frac{13}{6}\right)^2 \times 12 = \frac{169}{3} \approx \mathbf{56.33\text{ W}}$$
3. **Ideal vs. Practical Transformer:** Ideal has zero winding resistance, zero core loss, infinite permeability, and no leakage flux ($\eta = 100\%$); Practical has winding $R_1, R_2$, leakage reactances $X_1, X_2$, core losses $P_i$, and finite magnetizing current.
4. **Torque-Slip Characteristic of 3-Phase Induction Motor:** Plot $T$ vs. $s$ ($s=0$ at synchronous speed, $s=1$ at standstill): linear rise for $0 < s < s_m$, peak $T_{\max}$ at $s_m = R_2/X_2$, and $T \propto 1/s$ drop for $s > s_m$.
5. **Single-Phase Rectifier with R Load:** Half-wave (1 diode, $V_{dc} = V_m/\pi$, ripple $1.21$) and Full-wave Bridge (4 diodes, $V_{dc} = 2V_m/\pi$, ripple $0.482$) waveforms and working.
6. **Synchronous Generators:** Stator armature with 3-phase windings; Salient-pole or Cylindrical rotor with DC excitation rotating at $N_s = 120f/P$ induces balanced 3-phase EMFs in the stator.
7. **$100\text{ V}, 80\text{ W}$ Lamp on $230\text{ V}, 50\text{ Hz}$ Supply:**
   - Rated lamp current: $I = \frac{80}{100} = 0.8\text{ A}$.
   - Inductor drop: $V_L = \sqrt{230^2 - 100^2} = \sqrt{42900} \approx 207.12\text{ V}$.
   - **Series Inductance:** $X_L = \frac{207.12}{0.8} \approx 258.90\,\Omega \implies L = \frac{258.90}{2\pi(50)} \approx \mathbf{0.824\text{ H}}$.
   - **Parallel Capacitor for Unity PF:** $I_C = I \sin\phi = 0.8 \times \frac{207.12}{230} \approx 0.7204\text{ A}$.
     $$X_C = \frac{230}{0.7204} \approx 319.26\,\Omega \implies C = \frac{1}{2\pi(50)(319.26)} \approx \mathbf{9.97\,\mu\text{F}}$$

---

### PART – C (3 × 10 = 30 Marks)

1. **Star ($Y$) and Delta ($\Delta$) Relations:**
   - *Star:* $I_L = I_{ph}$, $V_L = \sqrt{3} V_{ph}$ (line voltage leads phase voltage by $30^\circ$).
   - *Delta:* $V_L = V_{ph}$, $I_L = \sqrt{3} I_{ph}$ (line current lags phase current by $30^\circ$).
   - *3-Phase Power (both):* $P = \sqrt{3} V_L I_L \cos\phi$, $Q = \sqrt{3} V_L I_L \sin\phi$, $S = \sqrt{3} V_L I_L$.
2. **Single-Phase Inverter:** Half-bridge (2 switches + split DC source, $V_o = \pm V_{dc}/2$) and Full-bridge (4 switches $S_1$–$S_4$ + antiparallel feedback diodes, $V_o = \pm V_{dc}$ square wave or PWM AC output).
3. **Equivalent Circuit of Transformer:** Exact equivalent circuit ($R_1, jX_1$, shunt branch $R_0 \parallel jX_m$, ideal transformer, $R_2, jX_2$) and approximate circuit referred to primary ($R_{01} = R_1 + R_2'$, $X_{01} = X_1 + X_2'$).
4. **Single-Phase Induction Motor:** Stator has main + auxiliary winding; single-phase supply creates a **pulsating** (not rotating) field, which by **Double Revolving Field Theory** splits into forward and backward rotating fields (zero net starting torque). Split-phase / Capacitor-start auxiliary winding creates $90^\circ$ phase shift for self-starting.
5. **Types of Earthing:** Plate Earthing, Pipe Earthing (most common, 38 mm GI pipe with charcoal & salt layers), Rod Earthing, and Strip/Wire Earthing — protects humans and equipment by providing a low-resistance path for fault current.

---

## Paper 2: B.Tech. I-Sem (Main/Back) Exam — 2025 (`1E3108`)

### PART – A (10 × 2 = 20 Marks)

1. **Define apparent power and power factor.**  
   - **Apparent Power ($S$):** Product of RMS voltage and RMS current in an AC circuit: $S = V_{\text{rms}} I_{\text{rms}}$ (unit: **VA** or **kVA**).  
   - **Power Factor ($\cos\phi$):** Ratio of Real Power ($P$) to Apparent Power ($S$), i.e., $\cos\phi = \frac{P}{S} = \frac{R}{Z}$, where $\phi$ is the phase angle between voltage and current.

2. **Write the EMF equation of a transformer and define each term.**  
   $$E = 4.44 \, f \, N \, \Phi_m \text{ Volts}$$
   where $f$ = supply frequency (Hz), $N$ = number of turns in the winding ($N_1$ or $N_2$), and $\Phi_m$ = maximum flux in the core (Webers).

3. **If the length of a wire of resistance $R$ is uniformly stretched to $n$ times its original value, what is its new resistance?**  
   Volume $V = A \cdot L$ remains constant, so $L' = nL \implies A' = A/n$.  
   $$R' = \rho \frac{L'}{A'} = \rho \frac{nL}{A/n} = n^2 \left(\rho \frac{L}{A}\right) = \mathbf{n^2 R}$$

4. **Name and state the principle on which a transformer works.**  
   It works on **Faraday's Law of Mutual Induction**: an alternating current in the primary winding produces an alternating magnetic flux in the core, which links with the secondary winding and induces an EMF ($e = M \frac{di}{dt}$).

5. **State the torque-slip characteristic of an Induction motor.**  
   $$T \propto \frac{s E_2^2 R_2}{R_2^2 + (s X_2)^2}$$
   - For small slip ($s X_2 \ll R_2$): $T \propto s$ (linear region).  
   - Maximum torque occurs at $s_m = R_2 / X_2$.  
   - For large slip ($s X_2 \gg R_2$): $T \propto 1/s$ (hyperbolic/unstable region).

6. **Write the full form of MCB. Where is it used?**  
   **MCB = Miniature Circuit Breaker.** It is used in domestic and commercial distribution boards to automatically trip and protect circuits against **overload** and **short-circuit** faults.

7. **What is the significance of reactive power?**  
   Reactive power ($Q = V I \sin\phi$, in **VAR**) oscillates between source and load without doing real work, but is essential to establish and maintain **magnetic fields** in inductive loads (motors, transformers) and **electric fields** in capacitors.

8. **What do you understand by lamination in a transformer?**  
   The transformer core is built from thin, insulated silicon-steel sheets (**laminations**, $0.35$–$0.5\text{ mm}$ thick) stacked together rather than a solid block, increasing electrical resistance to **reduce eddy current loss**.

9. **Distinguish between a rectifier and an inverter.**  
   A **Rectifier** converts **AC to DC** (e.g., diode bridge), whereas an **Inverter** converts **DC to AC** (e.g., UPS/solar inverters using MOSFETs/IGBTs).

10. **What are the transformer losses?**  
    1. **Core / Iron Losses ($P_i$):** Hysteresis loss + Eddy current loss (constant, independent of load).  
    2. **Copper Losses ($P_{cu}$):** $I_1^2 R_1 + I_2^2 R_2$ in the windings (varies as square of load current).

---

### PART – B (5 × 4 = 20 Marks)

#### Q.1 Power factor of RLC series circuit ($R = 5\,\Omega$, $X_L = 8\,\Omega$, $X_C = 12\,\Omega$)
- Net reactance: $X = X_L - X_C = 8 - 12 = -4\,\Omega$ (capacitive, since $X_C > X_L$).
- Impedance: $Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{5^2 + (-4)^2} = \sqrt{25 + 16} = \sqrt{41} \approx 6.403\,\Omega$.
- **Power Factor:**
  $$\cos\phi = \frac{R}{Z} = \frac{5}{\sqrt{41}} \approx \mathbf{0.781 \text{ (leading)}}$$

#### Q.2 Current through $5\,\Omega$ resistance using Thevenin's Theorem
*(Assuming battery `+` terminals are on the left/top as drawn.)*
1. **Remove $5\,\Omega$ load** between node $A$ (top) and reference $G$ (bottom, $0\text{ V}$). Let node $B$ be the top of the $2\,\Omega$ vertical resistor.
2. **Find $V_{th} = V_A$ using Nodal Analysis:**
   - At node $A$: $\frac{V_A - 100}{10} + \frac{(V_A - 50) - V_B}{2} = 0 \implies 6 V_A - 5 V_B = 350$
   - At node $B$: $\frac{V_B - (V_A - 50)}{2} + \frac{V_B}{2} + \frac{V_B - 50}{3} = 0 \implies 3 V_A - 8 V_B = 50$
   - Solving: $11 V_B = 250 \implies V_B = \frac{250}{11}\text{ V}$, and
     $$V_{th} = V_A = \frac{850}{11} \approx \mathbf{77.27\text{ V}}$$
3. **Find $R_{th}$** (short all voltage sources):
   - Right side: $2\,\Omega \parallel 3\,\Omega = 1.2\,\Omega$, in series with $2\,\Omega \implies 3.2\,\Omega$.
   - Parallel with left $10\,\Omega$:
     $$R_{th} = 10 \parallel 3.2 = \frac{10 \times 3.2}{13.2} = \frac{80}{33} \approx \mathbf{2.424\,\Omega}$$
4. **Load Current:**
   $$I_{5\Omega} = \frac{V_{th}}{R_{th} + 5} = \frac{850/11}{80/33 + 5} = \frac{2550}{245} \approx \mathbf{10.41\text{ A}}$$

#### Q.3 Construction & Operating Principle of a DC Machine
- **Construction:** Yoke (outer frame), Field Poles & Field Windings (create main flux), Armature Core (slotted laminated cylinder), Armature Winding, **Commutator** (split copper ring converting AC $\leftrightarrow$ DC), and Carbon Brushes.
- **Operating Principle:**
  - *As Generator:* Rotating armature conductors cut magnetic flux, inducing EMF $E_g = \frac{\Phi Z N}{60} \frac{P}{A}$ (Faraday's law); commutator rectifies internal AC to DC at brushes.
  - *As Motor:* Current-carrying armature conductors in a magnetic field experience Lorentz force $F = B I L$, producing torque $T \propto \Phi I_a$; commutator reverses current every half-turn to keep torque unidirectional.

#### Q.4 Derive Transformer EMF Equation & Why Constant-Flux Device
- Let flux $\Phi(t) = \Phi_m \sin(\omega t)$. Induced EMF per turn:
  $$e = -\frac{d\Phi}{dt} = -\omega \Phi_m \cos(\omega t) = 2\pi f \Phi_m \sin(\omega t - 90^\circ)$$
- Maximum EMF per turn $E_m = 2\pi f \Phi_m$; RMS value per turn $= \frac{2\pi f \Phi_m}{\sqrt{2}} = 4.44 f \Phi_m$.
- For $N$ turns: **$E = 4.44 f N \Phi_m$**.
- **Constant Flux Device:** Neglecting tiny primary drop, $V_1 \approx E_1 = 4.44 f N_1 \Phi_m \implies \Phi_m \propto \frac{V_1}{f}$. Since $V_1$ and $f$ are constant, core flux $\Phi_m$ remains practically constant from no-load to full-load (secondary current $I_2$ is balanced by an opposing primary component $I_2'$).

#### Q.5 Structure of NPN and PNP Transistors
- **NPN Transistor:** A thin, lightly doped **P-type Base** sandwiched between a heavily doped **N-type Emitter** and a moderately doped, larger **N-type Collector**. Majority carriers are **electrons** (faster mobility).
- **PNP Transistor:** A thin **N-type Base** sandwiched between a **P-type Emitter** and **P-type Collector**. Majority carriers are **holes**.
- In active mode, the Emitter-Base junction is **forward-biased** and the Collector-Base junction is **reverse-biased**, giving $I_E = I_B + I_C$.

#### Q.6 Short Note on Commutators
A **Commutator** is a cylindrical assembly of wedge-shaped hard-drawn copper segments insulated from each other by thin **mica** sheets, mounted on the DC machine shaft. It acts as a **mechanical rectifier** in a DC generator (converting induced AC in armature coils into unidirectional DC at the brushes) and as a **mechanical inverter** in a DC motor (reversing coil current as it passes the magnetic neutral axis to maintain unidirectional torque).

#### Q.7 Star-to-Delta and Delta-to-Star Transformation
- **Delta ($\Delta$: $R_{12}, R_{23}, R_{31}$) to Star ($Y$: $R_1, R_2, R_3$):**
  $$R_1 = \frac{R_{12} R_{31}}{R_{12} + R_{23} + R_{31}}, \quad R_2 = \frac{R_{12} R_{23}}{R_{12} + R_{23} + R_{31}}, \quad R_3 = \frac{R_{23} R_{31}}{R_{12} + R_{23} + R_{31}}$$
- **Star ($Y$) to Delta ($\Delta$):**
  $$R_{12} = R_1 + R_2 + \frac{R_1 R_2}{R_3}, \quad R_{23} = R_2 + R_3 + \frac{R_2 R_3}{R_1}, \quad R_{31} = R_3 + R_1 + \frac{R_3 R_1}{R_2}$$

---

### PART – C (3 × 10 = 30 Marks)

#### Q.1 Synchronous Generator (Alternator): Construction & Working
- **Construction:**
  - **Stator (Armature):** Stationary laminated silicon-steel core with 3-phase windings placed in slots ($120^\circ$ apart) — easy to insulate for high voltages and extract power without slip rings.
  - **Rotor (Field):** Rotating DC electromagnet. Two types: **Salient Pole** (large diameter, short axial length, low-speed hydro turbines) and **Non-Salient / Cylindrical** (small diameter, long axial length, high-speed steam/gas turbines).
- **Working:** Prime mover rotates the rotor at synchronous speed $N_s = \frac{120 f}{P}$. DC excitation on the rotor produces a rotating magnetic field that cuts the stationary stator conductors, inducing balanced 3-phase EMFs at frequency $f$.

#### Q.2 $R = 100\,\Omega$ in Series with Choke Coil ($V = 400\text{ V}, 50\text{ Hz}$, $V_R = 200\text{ V}$, $V_{\text{coil}} = 300\text{ V}$)
1. Circuit current: $I = \frac{V_R}{R} = \frac{200}{100} = 2\text{ A}$.
2. Impedances: $Z_{\text{coil}} = \frac{300}{2} = 150\,\Omega$, $Z_{\text{total}} = \frac{400}{2} = 200\,\Omega$.
3. Using $V^2 = (V_R + V_r)^2 + V_L^2 = V_R^2 + 2 V_R V_r + V_{\text{coil}}^2$:
   $$400^2 = 200^2 + 2(200) V_r + 300^2 \implies 160000 = 130000 + 400 V_r \implies V_r = 75\text{ V}$$
   Internal resistance of coil: $r = \frac{75}{2} = 37.5\,\Omega$.
4. **Power consumed by choke coil:** $P_{\text{coil}} = V_r \cdot I = 75 \times 2 = \mathbf{150\text{ W}}$.
5. **Power factor of choke coil:** $\cos\phi_{\text{coil}} = \frac{r}{Z_{\text{coil}}} = \frac{37.5}{150} = \mathbf{0.25\text{ (lagging)}}$.
6. **Power factor of circuit:** $\cos\phi_{\text{circuit}} = \frac{R + r}{Z_{\text{total}}} = \frac{100 + 37.5}{200} = \mathbf{0.6875\text{ (lagging)}}$.

#### Q.3 Superposition Theorem for Current in $40\,\Omega$ Resistance
Top-left node $A$ is at $50\text{ V}$ and top-right node $B$ is at $10\text{ V}$ (the $20\,\Omega$ resistor is directly across the ideal sources and does not affect the $5\,\Omega$–$40\,\Omega$–$5\,\Omega$ tee). Let midpoint be $M$:
- **Case 1 ($50\text{ V}$ active, $10\text{ V}$ shorted):** $5\,\Omega \parallel 40\,\Omega = \frac{200}{45} = \frac{40}{9}\,\Omega$.
  $$V_M' = 50 \times \frac{40/9}{5 + 40/9} = \frac{400}{17}\text{ V} \implies I_{40}' = \frac{400/17}{40} = \frac{10}{17}\text{ A (downward)}$$
- **Case 2 ($10\text{ V}$ active, $50\text{ V}$ shorted):** By symmetry,
  $$V_M'' = 10 \times \frac{40/9}{5 + 40/9} = \frac{80}{17}\text{ V} \implies I_{40}'' = \frac{80/17}{40} = \frac{2}{17}\text{ A (downward)}$$
- **Total Current in $40\,\Omega$:**
  $$I_{40} = \frac{10}{17} + \frac{2}{17} = \frac{12}{17} \approx \mathbf{0.706\text{ A (downward)}}$$

#### Q.4 Overload/Short-Circuit Protection & ELCB
- **Overload & Short-Circuit Protection:** Excess current causes $I^2 R t$ heating, melting insulation and causing fires or equipment damage. Protective devices (Fuses, MCBs, MCCBs) detect sustained overcurrent (thermal bimetal strip) or sudden short-circuit surges (magnetic solenoid) and interrupt the circuit rapidly.
- **ELCB (Earth Leakage Circuit Breaker):** Detects dangerous leakage currents flowing from live parts to earth (e.g., through a person or faulty appliance body) and trips within milliseconds to prevent **electric shock and electrocution**.

#### Q.5 Household Electricity Bill Calculation
- **Total Connected Load:**
  $$(8 \times 20) + (4 \times 75) + 40 + 150 + 1500 + 1800 + 900 = 4850\text{ W} = 4.85\text{ kW}$$
- **Monthly Energy Consumption** ($50\%$ average loading, 24 hrs/day, 30 days):
  $$E = 4.85\text{ kW} \times 0.50 \times 24\text{ h/day} \times 30\text{ days} = \mathbf{1746\text{ kWh (units)}}$$
- **Bill Calculation:**
  - First 800 units @ ₹4 = ₹3,200
  - Next 500 units @ ₹5 = ₹2,500
  - Remaining $1746 - 1300 = 446$ units @ ₹6 = ₹2,676
  - Fixed meter charge = ₹150
  - **Total Monthly Bill** $= 3200 + 2500 + 2676 + 150 =$ **₹8,526**

---

## Paper 3: B.Tech. II-Sem (Main/Back) Exam — 2024 (`2E3209`)

### PART – A (10 × 2 = 20 Marks)
1. **Kirchhoff's Laws:** KCL ($\sum I = 0$ at node) & KVL ($\sum V = 0$ in loop).
2. **Norton's Theorem:** Any linear two-terminal network can be replaced by a current source $I_N$ (short-circuit current) in parallel with $R_N$ ($= R_{th}$).
3. **Stretched Wire Resistance:** $R' = \mathbf{n^2 R}$.
4. **RMS & Average Value of Stepped Waveform** ($T = 3$: $0$–$1\text{ s}: 0\text{ V}$, $1$–$2\text{ s}: 10\text{ V}$, $2$–$3\text{ s}: 20\text{ V}$):
   $$V_{\text{avg}} = \frac{0(1) + 10(1) + 20(1)}{3} = \mathbf{10\text{ V}}, \qquad V_{\text{rms}} = \sqrt{\frac{0^2(1) + 10^2(1) + 20^2(1)}{3}} = \sqrt{\frac{500}{3}} \approx \mathbf{12.91\text{ V}}$$
5. **Series Resonance Condition:** $X_L = X_C \implies \omega L = \frac{1}{\omega C} \implies f_r = \frac{1}{2\pi\sqrt{LC}}$.
6. **3-Phase Delta Relations:** $V_L = V_{ph}$, $I_L = \sqrt{3} I_{ph}$, $P = \sqrt{3} V_L I_L \cos\phi$.
7. **Transformer Working Principle:** Mutual electromagnetic induction between primary and secondary windings on a common magnetic core.
8. **Voltage Regulation:** $\%VR = \frac{E_2 - V_2}{E_2} \times 100 = \frac{I_2(R_{02}\cos\phi \pm X_{02}\sin\phi)}{E_2} \times 100$.
9. **BJT as an Amplifier:** Biased in the **active region**; a small base current change $\Delta I_B$ causes a large collector current change $\Delta I_C = \beta \Delta I_B$ across load resistor $R_C$, yielding high voltage gain.
10. **Function of Commutator:** Mechanical rectifier (generator: AC $\to$ DC) / mechanical inverter (motor: keeps torque unidirectional).

---

### PART – B (5 × 4 = 20 Marks)
1. **Find Voltage of Point A w.r.t. Point B ($V_{AB}$):**
   - Left loop current: $I_1 = \frac{10}{5 + 3} = 1.25\text{ A} \implies V_{\text{left } 3\Omega} = 1.25 \times 3 = 3.75\text{ V}$ (`+` at `A`, `-` at bottom).
   - Right loop: `5 A` source drives `5 A` upward through right `3 Ω` $\implies V_{\text{right } 3\Omega} = 5 \times 3 = 15\text{ V}$ (`-` at top, `+` at `B`).
   - Tracing from `B` to `A`: up right `3 Ω` ($-15\text{ V}$), across `8 V` source ($+8\text{ V}$ assuming `+` on bottom-left as drawn), up left `3 Ω` ($+3.75\text{ V}$):
     $$V_{AB} = -15 + 8 + 3.75 = \mathbf{-3.25\text{ V}}$$
2. **Thevenin's Theorem for $5\,\Omega$:** Identical to 2025 Part B Q.2 $\implies I_{5\Omega} \approx \mathbf{10.41\text{ A}}$.
3. **Pure Inductance $90^\circ$ Lag & Zero Average Power:**
   - Applied $v(t) = V_m \sin(\omega t) = L \frac{di}{dt} \implies i(t) = \frac{V_m}{\omega L} \sin(\omega t - 90^\circ) = I_m \sin(\omega t - 90^\circ)$ (lags by $90^\circ$).
   - Instantaneous power: $p(t) = v(t)i(t) = \frac{V_m I_m}{2} \sin(2\omega t)$, whose average over one complete cycle is **zero**.
4. **Phasor Diagram of Single-Phase Transformer (Lagging PF):** Start with $\Phi_m$ as reference; $E_1, E_2$ lag $\Phi_m$ by $90^\circ$; $I_2$ lags $V_2$ by $\phi_2$; $I_0 = I_w + I_\mu$; $I_1 = I_0 + I_2'$; $V_1 = -E_1 + I_1(R_1 + jX_1)$.
5. **Household Electricity Bill:** Identical to 2025 Part C Q.5 $\implies$ **₹8,526**.

---

### PART – C (3 × 10 = 30 Marks)
1. **Maximum Power Transfer for $R_L$:**
   - Left `10 V` ideal source fixes Node 1 (top of `10 Ω` and `4 Ω`) at $+10\text{ V}$.
   - **Find $R_{th}$** (short `10 V`, `12 V`, `8 V`, `6 V`; open `4 A`):
     $R_{th} = (2 \parallel 5) + 2 = \frac{10}{7} + 2 = \frac{24}{7} \approx \mathbf{3.429\,\Omega} = R_L$.
   - **Find $V_{th}$:** Let Node 2 be top of `5 Ω + 8 V`:
     $$\frac{V_2 - (10 - 12)}{2} + \frac{V_2 - 8}{5} = 0 \implies 7 V_2 = 6 \implies V_2 = \frac{6}{7}\text{ V}$$
     $$V_{th} = V_2 - 6 = \frac{6}{7} - 6 = -\frac{36}{7} \approx -5.143\text{ V}$$
   - **Maximum Power:**
     $$P_{\max} = \frac{V_{th}^2}{4 R_{th}} = \frac{(36/7)^2}{4(24/7)} = \frac{27}{14} \approx \mathbf{1.929\text{ W}}$$
2. **Short Notes:**
   - **(a) SFU (Switch Fuse Unit):** Combined manually operated switch and HRC fuse for main distribution isolation and fault protection.
   - **(b) MCCB (Molded Case Circuit Breaker):** Heavy-duty breaker (up to 1000+ A) with adjustable thermal-magnetic trip settings.
   - **(c) ELCB:** Earth Leakage Circuit Breaker preventing electric shock by tripping on earth-fault currents.
   - **(d) Types of Earthing:** Plate, Pipe, Rod, and Strip earthing.
3. **IGBT Construction, Working & Characteristics:** Combines MOSFET's high-impedance voltage-controlled **gate** with BJT's low on-state conduction loss. 4-layer PNPN structure (Collector, Emitter, Gate); used in motor drives, EVs, and inverters.
4. **Choke Coil + $100\,\Omega$ Resistor:** Identical to 2025 Part C Q.2 $\implies P_{\text{coil}} = \mathbf{150\text{ W}}$, $\text{PF}_{\text{coil}} = \mathbf{0.25\text{ lag}}$, $\text{PF}_{\text{circuit}} = \mathbf{0.6875\text{ lag}}$.
5. **Three-Phase Synchronous Motor:** Stator produces rotating magnetic field at $N_s = 120f/P$; rotor (DC-excited) locks onto the stator field via magnetic attraction, running at **constant synchronous speed** ($N = N_s$, zero slip) from no-load to full-load. Not inherently self-starting (requires damper/amortisseur winding or pony motor).

---

## Paper 4: B.Tech. I-Sem (Main/Back) Exam — 2023 (`1E3108`)

### PART – A (10 × 2 = 20 Marks)
1. **Phasor Representation of Power:** Complex power $\mathbf{S} = \mathbf{V}\mathbf{I}^* = P + jQ$, forming the power triangle ($S^2 = P^2 + Q^2$).
2. **KVL:** $\sum V = 0$ around any closed loop.
3. **Fuse:** Thin sacrificial metal wire that melts under overcurrent to break the circuit.
4. **Torque-Slip Characteristics:** $T \propto s$ (low slip), peak at $s_m = R_2/X_2$, $T \propto 1/s$ (high slip).
5. **Transformer EMF Equation:** $E = 4.44 f N \Phi_m$.
6. **Transformer Losses:** Core losses (Hysteresis + Eddy current) and Copper losses ($I^2 R$).
7. **BJT:** Bipolar Junction Transistor — 3-terminal (E, B, C) current-controlled semiconductor device (NPN/PNP) using both electrons and holes.
8. **Induction Motor Working Principle:** Rotating stator magnetic field cuts stationary rotor conductors, inducing rotor EMF and current (Faraday's & Lenz's laws), producing electromagnetic torque chasing synchronous speed.
9. **MCB:** Miniature Circuit Breaker for automatic overload and short-circuit protection.
10. **Resonance:** Condition where $X_L = X_C$, $Z = R$ (minimum in series), and power factor is unity ($f_r = \frac{1}{2\pi\sqrt{LC}}$).

---

### PART – B (5 × 4 = 20 Marks)

1. **Maximum Power Transfer Theorem:** $R_L = R_{th}$, $P_{\max} = \frac{V_{th}^2}{4 R_{th}}$.
2. **Find $V_{CE}$ and $V_{AG}$:**
   - Branch `B-H` is a single bridge with no return path, so $I_{BH} = 0\text{ A}$.
   - Left loop current: $I_1 = \frac{20}{6 + 5 + 9} = 1\text{ A} \implies V_{BC} = 5\text{ V}$, $V_{CD} = 9\text{ V}$.
   - Right loop current: $I_2 = \frac{40}{8 + 5 + 7} = 2\text{ A} \implies V_{EH} = 10\text{ V}$, $V_{HG} = 14\text{ V}$.
   - Taking $V_H = 0\text{ V}$ and $V_B - V_H = 10\text{ V}$ (`+` on `B` side):
     $V_B = 10\text{ V}$, $V_C = 10 - 5 = 5\text{ V}$, $V_D = 5 - 9 = -4\text{ V}$, $V_A = -4 + 20 = 16\text{ V}$; $V_E = 10\text{ V}$, $V_G = -14\text{ V}$.
   - **$V_{CE} = V_C - V_E = 5 - 10 = \mathbf{-5\text{ V}}$**
   - **$V_{AG} = V_A - V_G = 16 - (-14) = \mathbf{30\text{ V}}$**
3. **For $v = 230 \sin(314t)$:**
   - Frequency: $f = \frac{\omega}{2\pi} = \frac{314}{2\pi} \approx \mathbf{50\text{ Hz}}$
   - Maximum value: $V_m = \mathbf{230\text{ V}}$
   - Average value: $V_{\text{avg}} = \frac{2 V_m}{\pi} = \frac{460}{\pi} \approx \mathbf{146.42\text{ V}}$
   - RMS value: $V_{\text{rms}} = \frac{V_m}{\sqrt{2}} = \frac{230}{\sqrt{2}} \approx \mathbf{162.63\text{ V}}$
4. **Construction of Single-Phase Transformer:** Laminated silicon-steel Core (Core-type vs. Shell-type), Primary & Secondary copper windings, Insulating oil & Conservator tank, Breather (silica gel), Buchholz relay, Bushings.
5. **DC Machine Construction & Working:** Same as 2025 Part B Q.3.
6. **IGBT in Detail:** Same as 2024 Part C Q.3 (MOSFET gate + BJT collector-emitter, 4-layer PNPN, high efficiency).
7. **Energy Consumption Calculations:** $\text{Energy (kWh)} = \frac{\text{Wattage} \times \text{Hours} \times \text{Days}}{1000}$, multiplied by per-unit slab tariff + fixed charges (e.g., a $1000\text{ W}$ heater used 2 hrs/day for 30 days = $60\text{ kWh}$).

---

### PART – C (3 × 10 = 30 Marks)
1. **Superposition Theorem in $40\,\Omega$:** Identical to 2025 Part C Q.3 $\implies I_{40} = \frac{12}{17} \approx \mathbf{0.706\text{ A}}$.
2. **Star & Delta 3-Phase Balanced Circuits:** Same as Jan-2026 Part C Q.1.
3. **Tests on Single-Phase Transformer & Equivalent Circuit:**
   - **Open-Circuit (OC) Test (on LV side, HV open):** Measures **Core Loss ($P_i = W_0$)** and shunt parameters $R_0 = \frac{V_0}{I_w}$, $X_m = \frac{V_0}{I_\mu}$.
   - **Short-Circuit (SC) Test (on HV side, LV shorted at reduced voltage):** Measures **Full-load Copper Loss ($P_{cu} = W_{sc}$)** and series parameters $R_{02} = \frac{W_{sc}}{I_{sc}^2}$, $Z_{02} = \frac{V_{sc}}{I_{sc}}$, $X_{02} = \sqrt{Z_{02}^2 - R_{02}^2}$.
4. **Characteristics of DC Motors:**
   - *Shunt Motor:* Constant flux $\implies$ nearly constant speed ($T \propto I_a$); used in lathes, fans.
   - *Series Motor:* $\Phi \propto I_a \implies T \propto I_a^2$ (very high starting torque, dangerous at no-load); used in traction, cranes.
   - *Compound Motor:* Cumulative & Differential; combines high starting torque with safe no-load speed.
5. **Types of Earthing:** Plate, Pipe, Rod, and Strip earthing with neat diagrams.
