---
title: "Unit 3: Transformers"
subject: "BEE"
semester: 2
year: 1
unitNumber: 3
description: "Complete RTU 1st Year (1FY3-08/2FY3-08) Basic Electrical Engineering Unit 3 notes: Ideal & Practical Transformer, EMF Equation, Equivalent Circuit & OC/SC Tests, Losses (Iron & Copper), Voltage Regulation, Efficiency, Maximum Efficiency Condition, and All-Day Efficiency."
topics:
  - "Ideal & Practical Transformer"
  - "EMF Equation & Transformation Ratio"
  - "Equivalent Circuit & OC/SC Tests"
  - "Losses in Transformers"
  - "Voltage Regulation & Efficiency"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Working Principle, Ideal & Practical Transformer

A **Transformer** is a static electrical device that transfers AC electrical energy from one circuit to another at the **same frequency** through **mutual electromagnetic induction** (changing voltage and current levels).

- **Construction**: Two electrically isolated windings (**Primary** $N_1$, **Secondary** $N_2$) wound on a **laminated silicon steel core** (silicon reduces hysteresis loss; thin laminations reduce eddy current loss).
  - *Core-Type*: Windings surround the core (easier cooling, high voltage).
  - *Shell-Type*: Core surrounds the windings (better mechanical protection, shorter magnetic path).

### Ideal vs. Practical Transformer

| Feature | Ideal Transformer | Practical Transformer |
| :--- | :--- | :--- |
| **Winding Resistance** | Zero ($R_1 = R_2 = 0$) | Finite ($R_1, R_2 > 0 \implies I^2 R$ copper loss) |
| **Magnetic Leakage** | Zero leakage flux | Finite leakage reactances ($X_1, X_2$) |
| **Core Permeability & Loss** | $\mu = \infty$, zero core loss ($I_0 = 0$) | Finite $\mu$, requires no-load current $I_0$, has hysteresis & eddy losses |
| **Efficiency** | $100\%$ ($V_1 I_1 = V_2 I_2$) | $95\%\text{-}99\%$ |

### Transformation Ratio ($K$)
$$K = \frac{N_2}{N_1} = \frac{E_2}{E_1} = \frac{I_1}{I_2}$$
- $K > 1$ ($N_2 > N_1$): **Step-Up Transformer**
- $K < 1$ ($N_2 < N_1$): **Step-Down Transformer**

---

## 2. EMF Equation of a Transformer

Let the sinusoidal flux in the core be $\phi = \Phi_m \sin(\omega t) = \Phi_m \sin(2\pi f t)$, where $\Phi_m = B_m A$ ($B_m$ = max flux density, $A$ = core cross-sectional area).

By Faraday's Law, instantaneous induced EMF in $N$ turns:
$$e = -N\frac{d\phi}{dt} = -N\omega\Phi_m \cos(\omega t) = 2\pi f N \Phi_m \sin\left(\omega t - \frac{\pi}{2}\right)$$
Maximum EMF $E_m = 2\pi f N \Phi_m$. Dividing by $\sqrt{2}$ gives the **RMS EMF Equation**:
$$E_1 = 4.44\,f N_1 \Phi_m = 4.44\,f N_1 B_m A, \qquad E_2 = 4.44\,f N_2 \Phi_m = 4.44\,f N_2 B_m A$$
*(Note: EMF per turn $\frac{E_1}{N_1} = \frac{E_2}{N_2} = 4.44\,f \Phi_m$ is identical on both sides.)*

**Solved Example**: *A $50\text{ Hz}$ single-phase transformer has $N_1 = 500$ turns and $N_2 = 100$ turns, with core area $A = 200\text{ cm}^2$ and $B_m = 1.2\text{ T}$. Find $E_1$ and $E_2$.*
- $\Phi_m = B_m A = 1.2 \times (200 \times 10^{-4}) = 0.024\text{ Wb}$.
- $E_1 = 4.44 \times 50 \times 500 \times 0.024 = \mathbf{2664\text{ V}}$; $E_2 = 2664 \times \frac{100}{500} = \mathbf{532.8\text{ V}}$.

---

## 3. Equivalent Circuit & OC / SC Tests

### No-Load Operation ($I_2 = 0$)
Primary draws a small no-load current $I_0$ ($2\text{-}5\%$ of rated current) with two perpendicular components:
- **Core-Loss (Working) Component ($I_w$)**: $I_w = I_0 \cos\phi_0$ (supplies iron loss $P_i = V_1 I_0 \cos\phi_0$; represented by $R_0 = \frac{V_1}{I_w}$).
- **Magnetizing Component ($I_m$)**: $I_m = I_0 \sin\phi_0$ (produces flux $\Phi_m$; represented by $X_0 = \frac{V_1}{I_m}$).
$$I_0 = \sqrt{I_w^2 + I_m^2}$$

### Referring Impedances & Approximate Equivalent Circuit
To combine primary and secondary into one circuit, refer secondary quantities to the primary side ($K = N_2 / N_1$):
$$R_2' = \frac{R_2}{K^2}, \qquad X_2' = \frac{X_2}{K^2}, \qquad V_2' = \frac{V_2}{K}, \qquad I_2' = K I_2$$
Equivalent resistance and reactance referred to primary:
$$R_{01} = R_1 + R_2' = R_1 + \frac{R_2}{K^2}, \qquad X_{01} = X_1 + X_2' = X_1 + \frac{X_2}{K^2}, \qquad Z_{01} = \sqrt{R_{01}^2 + X_{01}^2}$$
*(Similarly, referred to secondary: $R_{02} = R_2 + K^2 R_1$, $X_{02} = X_2 + K^2 X_1$.)*

### Open-Circuit (OC) and Short-Circuit (SC) Tests
- **OC Test** (performed on **LV side** at rated voltage, HV open): Measures **Iron/Core Loss ($P_i$)** and shunt parameters $R_0, X_0$.
- **SC Test** (performed on **HV side** at reduced voltage to circulate rated current, LV shorted): Measures **Full-Load Copper Loss ($P_{cu(\text{FL})}$)** and series parameters $R_{01}, X_{01}$.

---

## 4. Losses in Transformers

1. **Core (Iron) Losses ($P_i$)** — **Constant** (independent of load, depends on voltage/frequency):
   - **Hysteresis Loss**: $P_h = \eta B_m^{1.6} f V$ (minimized using silicon steel).
   - **Eddy Current Loss**: $P_e = k_e B_m^2 f^2 t^2 V$ (minimized using thin insulated laminations).
2. **Copper ($I^2 R$) Losses ($P_{cu}$)** — **Variable** (depends on load current squared):
   $$P_{cu} = I_1^2 R_1 + I_2^2 R_2 = I_1^2 R_{01} = x^2 P_{cu(\text{FL})}$$
   where $x = \frac{\text{Load kVA}}{\text{Rated kVA}}$ is the fractional load.

---

## 5. Voltage Regulation & Efficiency

### A. Voltage Regulation
Change in secondary terminal voltage from no-load ($E_2$) to full-load ($V_2$) at constant primary voltage:
$$\%\text{Regulation} = \frac{E_2 - V_2}{E_2} \times 100 \approx \frac{I_2 (R_{02}\cos\phi \pm X_{02}\sin\phi)}{E_2} \times 100$$
- Use **$+$** for **lagging** power factor (positive regulation).
- Use **$-$** for **leading** power factor (can give zero or negative regulation).
- **Zero Regulation Condition** (leading PF): $\tan\phi = \frac{R_{02}}{X_{02}}$.

### B. Efficiency ($\eta$)
$$\eta = \frac{\text{Output Power}}{\text{Input Power}} = \frac{x \cdot (\text{VA rating}) \cdot \cos\phi}{x \cdot (\text{VA rating}) \cdot \cos\phi + P_i + x^2 P_{cu(\text{FL})}} \times 100\%$$

### Condition for Maximum Efficiency ($\eta_{\max}$)
Differentiating $\eta$ w.r.t. load current/fraction $x$ and setting $\frac{d\eta}{dx} = 0$ yields:
$$\text{Iron Loss} = \text{Copper Loss} \implies P_i = x^2 P_{cu(\text{FL})}$$
- **Load fraction for $\eta_{\max}$**: $x_{\max} = \sqrt{\frac{P_i}{P_{cu(\text{FL})}}}$, so $\text{kVA}_{\text{at }\eta_{\max}} = \text{Rated kVA} \times \sqrt{\frac{P_i}{P_{cu(\text{FL})}}}$.

### All-Day Efficiency ($\eta_{\text{all-day}}$)
Used for distribution transformers (primaries energized 24 hours a day):
$$\eta_{\text{all-day}} = \frac{\text{Energy Output in kWh over 24 hours}}{\text{Energy Output in kWh} + \text{Energy Losses in kWh over 24 hours}}$$

**Solved Example**: *A $50\text{ kVA}$ transformer has $P_i = 500\text{ W}$ and full-load $P_{cu} = 800\text{ W}$. Find (a) efficiency at full-load $0.8\text{ PF}$ and (b) kVA load for maximum efficiency.*
- **(a)** $\eta_{\text{FL}} = \frac{50000 \times 0.8}{50000 \times 0.8 + 500 + 800} \times 100 = \frac{40000}{41300} \times 100 = \mathbf{96.85\%}$.
- **(b)** $\text{kVA}_{\max} = 50 \times \sqrt{\frac{500}{800}} = 50 \times 0.7906 = \mathbf{39.53\text{ kVA}}$.

---

## Quick Exam Revision Checklist

- **EMF Equation**: $E = 4.44\,f N \Phi_m = 4.44\,f N B_m A$.
- **OC Test** (LV side) $\to P_i,\ R_0,\ X_0$; **SC Test** (HV side) $\to P_{cu(\text{FL})},\ R_{01},\ X_{01}$.
- **Losses**: Iron ($P_i = P_h + P_e$, constant) vs Copper ($P_{cu} = x^2 P_{cu(\text{FL})}$, variable).
- **Max Efficiency**: Occurs when **Iron Loss = Copper Loss** ($x = \sqrt{P_i / P_{cu(\text{FL})}}$).
- **Voltage Regulation**: $\frac{I_2(R_{02}\cos\phi \pm X_{02}\sin\phi)}{E_2}$ ($+$ lag, $-$ lead).
