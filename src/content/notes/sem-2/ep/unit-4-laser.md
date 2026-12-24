---
title: "Unit 4: Laser"
subject: "EP"
semester: 2
year: 1
unitNumber: 4
description: "Complete RTU 1st Year (1FY2-02/2FY2-02) Engineering Physics Unit 4 notes: Einstein's Theory & Coefficients, Properties of Laser Beam, Population Inversion & Light Amplification, Components of Laser, He-Ne & Semiconductor Lasers, and Applications."
topics:
  - "Einstein's Theory of Laser Action & Einstein's Coefficients"
  - "Properties of a Laser Beam"
  - "Amplification of Light by Population Inversion"
  - "Components of a Laser"
  - "He-Ne Laser: Construction & Working"
  - "Semiconductor Laser: Construction & Working"
  - "Applications of Lasers in Science, Engineering & Medicine"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Einstein's Theory of Laser Action & Einstein's Coefficients

**LASER** stands for **Light Amplification by Stimulated Emission of Radiation**. Consider an atomic system with two energy levels $E_1$ (ground state, population $N_1$) and $E_2$ (excited state, population $N_2$), exposed to radiation of energy density $u(\nu)$ at resonant frequency $\nu = \frac{E_2 - E_1}{h}$.

### Three Radiation–Matter Interaction Processes
1. **Induced / Stimulated Absorption**:
   An atom in $E_1$ absorbs a photon of energy $h\nu = E_2 - E_1$ and jumps to $E_2$.
   $$\text{Rate of absorption: } R_{12} = B_{12}\,N_1\,u(\nu)$$
   where $B_{12}$ is **Einstein's coefficient of stimulated absorption**.

2. **Spontaneous Emission**:
   An excited atom in $E_2$ transitions voluntarily to $E_1$ (after lifetime $\sim 10^{-8}\text{ s}$) emitting a photon of energy $h\nu$ in a **random direction and random phase** (incoherent light).
   $$\text{Rate of spontaneous emission: } R_{21}^{\text{sp}} = A_{21}\,N_2$$
   where $A_{21}$ is **Einstein's coefficient of spontaneous emission**.

3. **Stimulated Emission**:
   An incident photon of energy $h\nu = E_2 - E_1$ triggers an excited atom in $E_2$ to transition to $E_1$, emitting a **second photon** with the **same frequency, phase, polarization, and direction** as the incident photon (coherent amplification).
   $$\text{Rate of stimulated emission: } R_{21}^{\text{st}} = B_{21}\,N_2\,u(\nu)$$
   where $B_{21}$ is **Einstein's coefficient of stimulated emission**.

### Relation Between Einstein's Coefficients
At **thermal equilibrium** at temperature $T$, the upward and downward transition rates balance:
$$R_{12} = R_{21}^{\text{sp}} + R_{21}^{\text{st}}$$
$$B_{12}\,N_1\,u(\nu) = A_{21}\,N_2 + B_{21}\,N_2\,u(\nu)$$
Solving for energy density $u(\nu)$:
$$u(\nu) = \frac{A_{21}\,N_2}{B_{12}\,N_1 - B_{21}\,N_2} = \frac{A_{21}/B_{21}}{\left(\frac{B_{12}}{B_{21}}\right)\frac{N_1}{N_2} - 1}$$
By **Boltzmann's distribution law**:
$$\frac{N_1}{N_2} = e^{\frac{E_2 - E_1}{k_B T}} = e^{\frac{h\nu}{k_B T}}$$
Thus:
$$u(\nu) = \frac{A_{21}/B_{21}}{\left(\frac{B_{12}}{B_{21}}\right)e^{\frac{h\nu}{k_B T}} - 1}$$
Comparing this with **Planck's Blackbody Radiation Law**:
$$u(\nu) = \frac{8\pi h\nu^3}{c^3} \cdot \frac{1}{e^{\frac{h\nu}{k_B T}} - 1}$$
we obtain Einstein's relations:
1. $B_{12} = B_{21}$ (probabilities of stimulated absorption and stimulated emission are equal).
2. $$\frac{A_{21}}{B_{21}} = \frac{8\pi h\nu^3}{c^3}$$

> **Key Implication**: Ratio of spontaneous to stimulated emission is $\frac{R_{21}^{\text{sp}}}{R_{21}^{\text{st}}} = \frac{A_{21}}{B_{21} u(\nu)} = e^{\frac{h\nu}{k_B T}} - 1$. At optical frequencies ($h\nu \gg k_B T$), spontaneous emission dominates under thermal equilibrium, so **population inversion** and an optical cavity are essential for lasing.

---

## 2. Properties of a Laser Beam

1. **High Monochromaticity**: Extremely narrow spectral linewidth ($\Delta\lambda \sim 10^{-3}\text{ to }10^{-5}\text{ nm}$), nearly a single wavelength.
2. **High Coherence**: Both **temporal coherence** (very large coherence length $L_c$, up to hundreds of meters or kilometers) and **spatial coherence** across the beam cross-section.
3. **High Directionality**: Very small angular divergence ($\theta \sim 10^{-3}\text{ rad}$ or less), enabling the beam to travel long distances with minimal spreading.
4. **High Intensity / Brightness**: Because all energy is concentrated into a tiny solid angle and narrow frequency band, a modest $1\text{ mW}$ laser has a much higher spectral brightness than the sun's surface.

---

## 3. Amplification of Light by Population Inversion

Under normal thermal equilibrium ($T > 0$), $N_1 > N_2$ (absorption dominates over stimulated emission).
- **Population Inversion**: A non-equilibrium state achieved by external energy supply (**pumping**) where the population of the upper lasing level exceeds that of the lower lasing level:
  $$N_2 > N_1$$
- **Metastable State**: An excited energy state with an unusually long lifetime ($\tau \sim 10^{-3}\text{ s}$ vs. $10^{-8}\text{ s}$ for ordinary excited states). Atoms accumulate here, making population inversion achievable.
- **Light Amplification (Beer–Lambert Gain)**: When a beam of intensity $I_0$ traverses an active medium of length $l$, its intensity grows as:
  $$I(l) = I_0 e^{\alpha l}$$
  where the gain coefficient $\alpha \propto (N_2 - N_1)$. When $N_2 > N_1$, $\alpha > 0$ and the medium acts as an **optical amplifier**.

### Pumping Mechanisms
- **Optical Pumping**: Using intense flash lamps or another laser (e.g., Ruby laser, Nd:YAG laser).
- **Electrical Discharge Pumping**: Electron impact excitation in gas discharges (e.g., He–Ne laser, $\text{CO}_2$ laser).
- **Electrical Injection Pumping**: Forward-biasing a $p$–$n$ junction (e.g., Semiconductor diode laser).
- **Chemical Pumping**: Exothermic chemical reactions (e.g., HF/DF chemical lasers).

---

## 4. Components of a Laser

Every practical laser consists of three essential components:
1. **Active Medium**: Collection of atoms, molecules, or ions (solid crystal, gas mixture, liquid dye, or semiconductor) capable of supporting population inversion and stimulated emission.
2. **Pumping Source**: External energy source (flash lamp, DC/RF power supply, current source) that excites atoms from the ground state to higher energy levels to establish population inversion.
3. **Optical Resonator (Cavity)**: A pair of parallel mirrors facing each other around the active medium:
   - **Rear Mirror ($M_1$)**: $100\%$ reflecting.
   - **Front / Output Coupler Mirror ($M_2$)**: Partially reflecting ($\sim 95-99\%$ reflecting, $1-5\%$ transmitting).
   - **Standing-Wave Resonance Condition**: For constructive feedback along cavity length $L$,
     $$L = \frac{m\lambda}{2n} \quad (m = 1, 2, 3, \dots)$$
   - **Threshold Condition**: Optical gain in one round trip must balance cavity losses (mirror transmission + absorption/scattering):
     $$R_1 R_2\,e^{2(\alpha - \gamma)L} \ge 1$$

---

## 5. Construction & Working of He–Ne Laser

The **Helium–Neon (He–Ne) laser** is a continuous-wave (CW), **4-level gas laser** emitting primarily at **$632.8\text{ nm}$ (red)**.

### Construction
- **Active Medium**: A quartz discharge tube ($\sim 50\text{ cm}$ long, $2-5\text{ mm}$ diameter) filled with a mixture of **Helium ($85-90\%$)** and **Neon ($10-15\%$)** (ratio roughly $10:1$ or $7:1$) at a total pressure of $\sim 1\text{ torr}$ ($1\text{ mm Hg}$).
- **Pumping Source**: High-voltage DC (or RF) electrical discharge between an anode and cathode inside the tube.
- **Optical Resonator**: Confocal/plane dielectric mirrors ($M_1$ with $100\%$ reflectivity, $M_2$ with $\sim 99\%$ reflectivity) placed outside **Brewster-angle windows** (which produce linearly polarized output with zero reflection loss).

### Working (Energy-Level Mechanism)
1. **Excitation of Helium**: Energetic electrons from the electrical discharge collide with He atoms and excite them to metastable levels **$F_2$ ($2^3S_1$, $19.81\text{ eV}$)** and **$F_3$ ($2^1S_0$, $20.61\text{ eV}$)**.
2. **Resonant Energy Transfer**: Excited He atoms collide elastically with ground-state Ne atoms and transfer their energy to nearly matching Ne levels **$E_4$ ($2s$, $18.70\text{ eV}$)** and **$E_6$ ($3s$, $20.66\text{ eV}$)** (kinetic energy makes up the slight difference). Thus, population inversion is achieved in **Neon** (the active lasing species), while **Helium** acts as the **pumping/helper gas**.
3. **Lasing Transitions in Neon**:
   - $E_6 (3s) \to E_3 (2p)$: emits **$632.8\text{ nm}$** (visible red — main output).
   - $E_6 (3s) \to E_5 (3p)$: emits **$3.39\,\mu\text{m}$** (IR).
   - $E_4 (2s) \to E_3 (2p)$: emits **$1.15\,\mu\text{m}$** (IR).
4. **De-excitation**: Ne atoms in $E_3 (2p)$ decay rapidly ($\sim 10^{-8}\text{ s}$) via spontaneous emission to metastable $E_2 (1s)$, and then return to ground state $E_1$ by colliding with the **narrow tube walls** (hence narrow bore diameter is essential).

- **Advantages**: Continuous wave output, excellent monochromaticity and frequency stability, narrow beam divergence, inexpensive.
- **Limitations**: Low power output ($1-50\text{ mW}$), low efficiency ($< 0.1\%$).

---

## 6. Construction & Working of Semiconductor (Diode) Laser

A **semiconductor laser** (injection laser diode) is a compact, heavily doped **$p$–$n$ junction** made of a **direct-bandgap semiconductor** (such as $\text{GaAs}$ or $\text{AlGaAs}$).

### Construction
- **Active Medium**: Heavily doped ($10^{18}-10^{19}\text{ cm}^{-3}$, degenerate) $p$-type and $n$-type $\text{GaAs}$ junction. Because of heavy doping, the Fermi level lies inside the conduction band on the $n$-side and inside the valence band on the $p$-side.
- **Pumping Source**: Forward-bias DC voltage applied via metallic ohmic contacts on top ($p$) and bottom ($n$) surfaces.
- **Optical Resonator**: Two opposite crystal faces are **cleaved** perpendicular to the junction plane to form natural parallel mirrors (reflectivity $R \approx 32-36\%$ due to high refractive index $n \approx 3.6$ of $\text{GaAs}$). The other two faces are roughened to suppress unwanted modes.

### Working
1. **Unbiased State**: Potential barrier prevents carrier flow across the junction.
2. **Forward Bias (Carrier Injection)**: When forward-biased above threshold current $I_{\text{th}}$, electrons from the $n$-region and holes from the $p$-region are injected into the thin **active/depletion region** ($\sim 1\,\mu\text{m}$ thick).
3. **Population Inversion**: At high injection current, the active region contains a high concentration of electrons in the conduction band and holes in the valence band simultaneously — creating **population inversion**.
4. **Stimulated Emission & Lasing**: Electrons recombine with holes across the bandgap $E_g$, emitting photons of wavelength:
   $$\lambda = \frac{hc}{E_g}$$
   For $\text{GaAs}$ ($E_g \approx 1.43\text{ eV}$), $\lambda \approx 867\text{ nm}$ (near-infrared). Photons bounce between the cleaved faces, stimulating further electron–hole recombination and emerging as a coherent laser beam.

- **Advantages**: Extremely compact, high efficiency ($30-50\%$), low operating voltage ($\sim 1.5-3\text{ V}$), easily modulated at GHz speeds (ideal for optical fiber communication).

---

## 7. Applications of Lasers

| Domain | Key Applications |
| :--- | :--- |
| **Science** | Holography (3D imaging), Raman & laser spectroscopy, interferometry (LIGO gravitational wave detection), laser cooling & trapping, optical atomic clocks. |
| **Engineering & Industry** | Precision cutting, welding, drilling, soldering, 3D printing (selective laser sintering), LiDAR & distance ranging, optical fiber communication, barcode scanning. |
| **Medicine** | LASIK eye surgery & retinal photocoagulation, bloodless surgical scalpel, kidney stone lithotripsy, cancer photodynamic therapy, dermatology & dentistry. |

---

## 8. Solved Numerical Examples & Quick Formulas

> [!TIP]
> **Key Unit 4 Formulas**
> - Photon energy: $\Delta E = E_2 - E_1 = h\nu = \frac{hc}{\lambda}$
> - Boltzmann ratio: $\frac{N_2}{N_1} = e^{-\frac{h\nu}{k_B T}}$
> - Einstein relations: $B_{12} = B_{21}$, $\quad \frac{A_{21}}{B_{21}} = \frac{8\pi h\nu^3}{c^3}$
> - Cavity resonance: $L = \frac{m\lambda}{2n}$
> - Semiconductor laser wavelength: $\lambda = \frac{hc}{E_g} \approx \frac{1240}{E_g(\text{eV})}\text{ nm}$

**Example 1 (Boltzmann Population Ratio):** Calculate the ratio of population of two energy states corresponding to a laser transition of wavelength $\lambda = 632.8\text{ nm}$ at $T = 300\text{ K}$ ($h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s}$, $k_B = 1.38 \times 10^{-23}\text{ J/K}$).
- $\Delta E = \frac{hc}{\lambda} = \frac{6.626 \times 10^{-34} \times 3 \times 10^8}{632.8 \times 10^{-9}} \approx 3.141 \times 10^{-19}\text{ J}$.
- $\frac{\Delta E}{k_B T} = \frac{3.141 \times 10^{-19}}{1.38 \times 10^{-23} \times 300} \approx 75.87$.
- $\frac{N_2}{N_1} = e^{-75.87} \approx \mathbf{1.12 \times 10^{-33}}$ (confirming $N_2 \ll N_1$ at thermal equilibrium).

**Example 2 (Semiconductor Laser Bandgap):** A $\text{GaAlAs}$ semiconductor laser emits light at $\lambda = 800\text{ nm}$. Find its bandgap energy in $\text{eV}$.
- $E_g = \frac{hc}{\lambda e} \approx \frac{1240\text{ eV}\cdot\text{nm}}{800\text{ nm}} = \mathbf{1.55\text{ eV}}$.
