---
title: "Solved PYQs"
subject: "EP"
semester: 2
year: 1
unitNumber: 99
description: "Complete Solved Previous Year Question Papers (PYQs) for Engineering Physics (RTU 1FY2-02 / 2FY2-02) — 2026, May/June 2025, 2024, and 2023 in descending chronological order with step-by-step numericals and derivations."
topics:
  - "RTU 2E3203 (2026) Solved Paper"
  - "RTU 2E3203 (May/June 2025) Solved Paper"
  - "RTU 1E3102 (2024) Solved Paper"
  - "RTU 2E3203 (2023) Solved Paper"
status: "published"
updatedAt: "2026-12-26"
---

# Engineering Physics (`1FY2-02 / 2FY2-02`) — Solved PYQs

---

## Paper 1: B.Tech. II-Sem (Main/Back) Exam — 2026 (`2E3203`)

### PART – A (10 × 2 = 20 Marks)

1. **In Newton's Ring experiment, why is the central fringe dark in reflected light?**  
   At the point of contact ($t = 0$), the path difference is $2\mu t = 0$, but the ray reflected from the optically denser glass plate undergoes an additional phase change of $\pi$ (equivalent path difference $\lambda/2$), giving total path difference $\lambda/2$ (destructive interference $\implies$ **dark** center).
2. **Bragg's condition for X-ray diffraction:** $2 d \sin\theta = n\lambda$, where $d$ is interplanar spacing, $\theta$ is glancing angle, $n$ is order, and $\lambda$ is X-ray wavelength.
3. **Group velocity:** Velocity with which the envelope (energy/information) of a wave packet propagates: $v_g = \frac{d\omega}{dk}$.
4. **Temporal vs. Spatial Coherence:** *Temporal coherence* measures phase correlation along the propagation direction at different times (related to monochromaticity, $L_c = c\tau_c$); *Spatial coherence* measures phase correlation across different points perpendicular to propagation (related to source size).
5. **Visibility as a measure of coherence:** $V = \frac{I_{\max} - I_{\min}}{I_{\max} + I_{\min}}$ ($0 \le V \le 1$); $V = 1$ indicates complete coherence, $V = 0$ indicates complete incoherence.
6. **Units of Einstein's coefficients:** $A_{21}$ (spontaneous emission): $\text{s}^{-1}$; $B_{12}, B_{21}$ (absorption/stimulated emission): $\text{m}^3 \text{J}^{-1} \text{s}^{-2}$ (in terms of energy density per unit frequency).
7. **Two properties of Laser:** (1) High monochromaticity & temporal coherence; (2) High directionality & intensity.
8. **Fermi-Dirac distribution & value at $E = E_F$:** $f(E) = \frac{1}{e^{(E - E_F)/(k_B T)} + 1}$; at $E = E_F$ (for $T > 0$), $f(E_F) = \frac{1}{e^0 + 1} = \mathbf{0.5}$.
9. **Laplace equation & application:** $\nabla^2 V = 0$; used to find electrostatic potential in charge-free regions (e.g., capacitors, waveguides).
10. **Physical significance of Poynting vector:** $\mathbf{S} = \mathbf{E} \times \mathbf{H}$ ($\text{W/m}^2$) represents the instantaneous **energy flux density** (power flowing per unit area) and its direction of propagation in an electromagnetic field.

---

### PART – B (5 × 4 = 20 Marks)

1. **Newton's Rings ($D_4 = 0.4\text{ cm}$, $D_{12} = 0.7\text{ cm}$):**
   - Using $D_{n+p}^2 - D_n^2 = 4 p \lambda R$:
     $$4(8)\lambda R = 0.7^2 - 0.4^2 = 0.49 - 0.16 = 0.33\text{ cm}^2$$
   - Diameter of $20^{\text{th}}$ dark ring:
     $$D_{20}^2 = D_{12}^2 + 4(8)\lambda R = 0.49 + 0.33 = 0.82\text{ cm}^2 \implies D_{20} = \sqrt{0.82} \approx \mathbf{0.9055\text{ cm}}$$
   - Order of dark ring where $t = \lambda$: $2t = n\lambda \implies 2\lambda = n\lambda \implies n = \mathbf{2}$ ($2^{\text{nd}}$ dark ring).
2. **Resolving Power of a Grating:** $RP = \frac{\lambda}{d\lambda}$. From Rayleigh's criterion, the $n^{\text{th}}$ primary maximum of $\lambda + d\lambda$ coincides with the first minimum adjacent to the $n^{\text{th}}$ maximum of $\lambda$: $N(a+b)\sin\theta = n(\lambda + d\lambda) = n\lambda + \frac{\lambda}{N} \implies \mathbf{RP = \frac{\lambda}{d\lambda} = nN}$.
3. **Time-Independent Schrödinger Equation:** Starting from $\nabla^2 \Psi - \frac{1}{v^2}\frac{\partial^2 \Psi}{\partial t^2} = 0$ with $\Psi(\mathbf{r}, t) = \psi(\mathbf{r}) e^{-i\omega t}$ and $\lambda = \frac{h}{p} = \frac{h}{\sqrt{2m(E - V)}}$:
   $$\nabla^2 \psi + \frac{2m}{\hbar^2}(E - V)\psi = 0$$
4. **Spectral Purity, Coherence Length & Coherence Time:** Spectral purity $Q = \frac{\lambda}{\Delta\lambda}$; coherence time $\tau_c = \frac{1}{\Delta\nu} = \frac{\lambda^2}{c\,\Delta\lambda}$; coherence length $L_c = c\tau_c = \frac{\lambda^2}{\Delta\lambda} = Q\lambda$.
5. **Essential Requirements for Laser & Increasing Stimulated Emission:** Requirements: (1) Active medium with metastable state, (2) **Population inversion** ($N_2 > N_1$), (3) Optical resonator (mirrors), (4) Pumping mechanism. Probability of stimulated emission ($B_{21} u(\nu)$) is increased by raising radiation energy density $u(\nu)$ (via optical resonator) and increasing upper-level population $N_2$.
6. **Hall Effect ($E = 100\text{ V/m}$, $R_H = -0.0125\text{ m}^3\text{C}^{-1}$, $\mu_s = 0.36\text{ m}^2\text{V}^{-1}\text{s}^{-1}$):**
   - Conductivity: $\sigma = n e \mu_s = \frac{\mu_s}{|R_H|} = \frac{0.36}{0.0125} = 28.8\text{ }\Omega^{-1}\text{m}^{-1}$.
   - **Current Density:** $J = \sigma E = 28.8 \times 100 = \mathbf{2880\text{ A/m}^2}$.
7. **Solenoidal & Irrotational Fields:**
   - *Solenoidal:* $\nabla \cdot \mathbf{F} = 0$ (no sources/sinks, closed field lines; e.g., Magnetic flux density $\mathbf{B}$, $\nabla \cdot \mathbf{B} = 0$).
   - *Irrotational:* $\nabla \times \mathbf{F} = \mathbf{0}$ (conservative field; e.g., Electrostatic field $\mathbf{E} = -\nabla V$).

---

### PART – C (3 × 10 = 30 Marks)

1. **Michelson's Interferometer:** Semi-silvered mirror $G_1$ splits beam to mirrors $M_1, M_2$; compensating plate $G_2$ equalizes optical path. Circular fringes (**Haidinger fringes**) form when $M_1$ and $M_2'$ are parallel with air-film separation $d$: $2d\cos\theta = n\lambda$. For small angles, radii of $n^{\text{th}}$ bright ring: $r_n \propto \sqrt{n}$.
2. **Particle in 3D Cubical Box of Side $L$:**
   - Separation of variables gives $\psi_{n_x, n_y, n_z}(x, y, z) = \left(\frac{2}{L}\right)^{3/2}\sin\left(\frac{n_x\pi x}{L}\right)\sin\left(\frac{n_y\pi y}{L}\right)\sin\left(\frac{n_z\pi z}{L}\right)$ and $E = \frac{h^2}{8mL^2}(n_x^2 + n_y^2 + n_z^2)$.
   - *(i) Degeneracy:* Different quantum-number combinations $(n_x, n_y, n_z)$ yielding the **same energy** $E$.
   - *(ii) Order of degeneracy:* Number of distinct states sharing that energy (e.g., $(1,1,2), (1,2,1), (2,1,1)$ give 3-fold degeneracy).
3. **Optical Fiber Structure & Parameters:** Core ($n_1$), Cladding ($n_2 < n_1$), protective Buffer/Jacket; works on **Total Internal Reflection (TIR)**.
   - *Critical Angle:* $\theta_c = \sin^{-1}(n_2 / n_1)$.
   - *Numerical Aperture:* $NA = \sqrt{n_1^2 - n_2^2} = n_1\sqrt{2\Delta}$.
   - *Acceptance Angle:* $\theta_a = \sin^{-1}(NA)$ (half-angle of the **Acceptance Cone**).
4. **Semiconductor Laser:** Direct-bandgap p-n junction (e.g., GaAs) heavily doped so Fermi levels lie inside bands; forward bias injects electrons and holes into the active region (**population inversion**), and cleaved crystal facets act as Fabry-Perot resonator mirrors.
5. **Maxwell's Equations in Free Space ($\rho = 0, \mathbf{J} = \mathbf{0}$):**
   - $\oint \mathbf{E}\cdot d\mathbf{A} = 0 \iff \nabla\cdot\mathbf{E} = 0$ (Gauss's law)
   - $\oint \mathbf{B}\cdot d\mathbf{A} = 0 \iff \nabla\cdot\mathbf{B} = 0$ (no magnetic monopoles)
   - $\oint \mathbf{E}\cdot d\mathbf{l} = -\frac{d\Phi_B}{dt} \iff \nabla\times\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t}$ (Faraday's law)
   - $\oint \mathbf{B}\cdot d\mathbf{l} = \mu_0\varepsilon_0 \frac{d\Phi_E}{dt} \iff \nabla\times\mathbf{B} = \mu_0\varepsilon_0\frac{\partial\mathbf{E}}{\partial t}$ (Ampere-Maxwell law with displacement current)

---

## Paper 2: B.Tech. II-Sem (Main/Back) Exam — May/June 2025 (`2E3203`)

### PART – A (10 × 2 = 20 Marks)
1. **Haidinger Fringes:** Fringes of **equal inclination** ($2\mu t\cos r = n\lambda$) formed with an extended source in a parallel-sided film (observed at infinity/telescope, e.g., Michelson interferometer).
2. **Fresnel vs. Fraunhofer Diffraction:** *Fresnel:* source/screen at finite distance, spherical/cylindrical wavefronts, no lenses. *Fraunhofer:* source/screen at infinite distance, plane wavefronts, uses convex lenses.
3. **Quantum Mechanics:** Branch of physics governing microscopic particles (atoms, electrons) where energy, momentum, and angular momentum are quantized and described by wave functions.
4. **Wave-Particle Duality & Matter Waves:** Light and matter exhibit both wave and particle properties; moving particles of momentum $p$ have de Broglie wavelength $\lambda = h/p$.
5. **Spatial vs. Temporal Coherence:** Same as 2026 Part A Q.4.
6. **Visibility & Spectral Purity:** $V = \frac{I_{\max}-I_{\min}}{I_{\max}+I_{\min}}$; Spectral purity $Q = \frac{\lambda}{\Delta\lambda}$.
7. **Population Inversion & Pumping:** *Population inversion:* $N_2 > N_1$ (more atoms in excited state than ground state). *Pumping:* External energy source (optical, electrical) raising atoms to upper states.
8. **Intrinsic vs. Extrinsic Semiconductors:** *Intrinsic:* Pure semiconductor ($n = p = n_i$). *Extrinsic:* Doped with pentavalent (n-type, $n \gg p$) or trivalent (p-type, $p \gg n$) impurities.
9. **Differential Maxwell's Equations:** $\nabla\cdot\mathbf{D} = \rho$, $\nabla\cdot\mathbf{B} = 0$, $\nabla\times\mathbf{E} = -\frac{\partial\mathbf{B}}{\partial t}$, $\nabla\times\mathbf{H} = \mathbf{J} + \frac{\partial\mathbf{D}}{\partial t}$.
10. **Importance of Displacement Current ($\mathbf{J}_d = \varepsilon_0 \frac{\partial\mathbf{E}}{\partial t}$):** Ensures continuity of current across capacitor gaps and predicts electromagnetic wave propagation at $c = 1/\sqrt{\mu_0\varepsilon_0}$.

---

### PART – B (5 × 4 = 20 Marks)
1. **Grating Angular Separation ($d\theta = 0.01\text{ rad}$, $\theta = 30^\circ$, $\lambda = 5000\text{ \AA}$, $n = 2$):**
   - $(a+b) = \frac{n\lambda}{\sin\theta} = \frac{2 \times 5 \times 10^{-7}}{0.5} = 2 \times 10^{-6}\text{ m}$.
   - $d\lambda = \frac{(a+b)\cos\theta \, d\theta}{n} = \frac{2 \times 10^{-6} \times 0.8660 \times 0.01}{2} = 8.66 \times 10^{-9}\text{ m} = \mathbf{86.6\text{ \AA}}$.
2. **Hall Voltage in Sodium ($V_H = 10^{-6}\text{ V}$, $I = 0.1\text{ A}$, $B = 2\text{ T}$, $t = 5 \times 10^{-5}\text{ m}$, $\sigma = 2.09 \times 10^7\text{ }\Omega^{-1}\text{m}^{-1}$):**
   - **(a) Carrier concentration:** $n = \frac{B I}{e t V_H} = \frac{2 \times 0.1}{(1.6 \times 10^{-19})(5 \times 10^{-5})(10^{-6})} = \mathbf{2.5 \times 10^{28}\text{ m}^{-3}}$.
   - **(b) Mobility:** $\mu = \frac{\sigma}{n e} = \frac{2.09 \times 10^7}{(2.5 \times 10^{28})(1.6 \times 10^{-19})} = \mathbf{5.225 \times 10^{-3}\text{ m}^2\text{V}^{-1}\text{s}^{-1}}$.
3. **Michelson Thin Film ($\mu = 1.6$, $n = 50$, $t = 0.02\text{ mm} = 2 \times 10^{-5}\text{ m}$):**
   $$\lambda = \frac{2(\mu - 1)t}{n} = \frac{2(1.6 - 1)(2 \times 10^{-5})}{50} = 4.8 \times 10^{-7}\text{ m} = \mathbf{4800\text{ \AA}}$$
4. **Poynting Vector & $E_0$ ($P = 500\text{ W}$, $A = 10^{-10}\text{ m}^2$, $\varepsilon_0 = 9 \times 10^{-12}\text{ F/m}$):**
   - $S = \frac{P}{A} = \frac{500}{10^{-10}} = \mathbf{5 \times 10^{12}\text{ W/m}^2}$.
   - $S = \frac{1}{2} c \varepsilon_0 E_0^2 \implies E_0 = \sqrt{\frac{2 \times 5 \times 10^{12}}{3 \times 10^8 \times 9 \times 10^{-12}}} \approx \mathbf{6.086 \times 10^7\text{ V/m}}$.
5. **White Light ($\lambda_1 = 0.4\,\mu\text{m}$ to $\lambda_2 = 0.8\,\mu\text{m}$, $\lambda = 0.6\,\mu\text{m}$, $\Delta\lambda = 0.4\,\mu\text{m}$):**
   - $L_c = \frac{\lambda^2}{\Delta\lambda} = \frac{0.36}{0.4} = \mathbf{0.9\,\mu\text{m}}$; $\tau_c = \frac{L_c}{c} = \mathbf{3 \times 10^{-15}\text{ s}}$; $Q = \frac{\lambda}{\Delta\lambda} = \mathbf{1.5}$.
6. **1D Box Probability between $0.45L$ and $0.55L$:**
   - *Ground state ($n=1$):* $P = \int_{0.45L}^{0.55L} \frac{2}{L}\sin^2\left(\frac{\pi x}{L}\right)dx \approx \mathbf{0.1967}$ ($\approx 0.20$).
   - *First excited state ($n=2$):* $\psi_2(L/2) = 0$; $P = \int_{0.45L}^{0.55L} \frac{2}{L}\sin^2\left(\frac{2\pi x}{L}\right)dx \approx \mathbf{0.0065}$.
7. **Optical Fiber ($n_1 = 1.5$, $\Delta = 0.0005$):**
   - (a) $n_2 = n_1(1 - \Delta) = \mathbf{1.49925}$; (b) $\theta_c = \sin^{-1}(n_2/n_1) \approx \mathbf{88.19^\circ}$; (d) $NA = n_1\sqrt{2\Delta} \approx \mathbf{0.0474}$; (c) $\theta_a = \sin^{-1}(NA) \approx \mathbf{2.72^\circ}$.

---

### PART – C (3 × 10 = 30 Marks)
1. **(a) Newton's Rings vs. Michelson Fringes:** Newton's rings are fringes of **equal thickness** (localized in air film, $r_n \propto \sqrt{n}$, center dark in reflection); Michelson circular fringes are fringes of **equal inclination** (localized at infinity). **(b)** Reflected Newton's rings: $2t + \lambda/2 = n\lambda$ (bright) and $2t = n\lambda$ (dark); using $t \approx \frac{r^2}{2R}$, **$D_n = \sqrt{4n\lambda R}$** (dark).
2. **(a) Semiconductor Laser:** Forward-biased heavily doped direct-bandgap p-n junction with cleaved mirror facets. **(b)** Acceptance angle $\theta_a = \sin^{-1}(\sqrt{n_1^2 - n_2^2})$ and $NA = \sqrt{n_1^2 - n_2^2}$ derived via Snell's law at core-air and core-cladding interfaces.
3. **(a) Poynting Theorem:** From $\nabla \cdot (\mathbf{E} \times \mathbf{H}) = \mathbf{H}\cdot(\nabla\times\mathbf{E}) - \mathbf{E}\cdot(\nabla\times\mathbf{H})$, substituting Maxwell's curl equations yields $-\oint_S (\mathbf{E}\times\mathbf{H})\cdot d\mathbf{A} = \frac{\partial}{\partial t}\int_V \left(\frac{1}{2}\varepsilon E^2 + \frac{1}{2}\mu H^2\right)dV + \int_V \mathbf{E}\cdot\mathbf{J}\,dV$. **(b)** Since $d\phi = \nabla\phi \cdot d\mathbf{r} = 0$ along a level surface $\phi = \text{const}$, $\nabla\phi \perp d\mathbf{r}$ (normal to surface).
4. **(a)** $|\psi|^2$ gives probability density ($\int |\psi|^2 dV = 1$); derive TDSE $i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\nabla^2\Psi + V\Psi$. **(b)** Hall Effect & $R_H = \frac{E_y}{J_x B_z} = \pm\frac{1}{ne}$.
5. **(a)** 3D Box eigenvalues $E = \frac{h^2}{8m}\left(\frac{n_x^2}{a^2} + \frac{n_y^2}{b^2} + \frac{n_z^2}{c^2}\right)$ and eigenfunctions. **(b)** Fermi-Dirac function $f(E) = \frac{1}{e^{(E-E_F)/k_B T} + 1}$; $E_F$ is the highest occupied energy level at $0\text{ K}$.

---

## Paper 3: B.Tech. I-Sem (Main/Back) Exam — 2024 (`1E3102`)

### PART – A (10 × 2 = 20 Marks)
1. **Physical Significance of Divergence & Curl:** *Divergence* ($\nabla\cdot\mathbf{F}$) measures outward flux per unit volume (source/sink strength); *Curl* ($\nabla\times\mathbf{F}$) measures rotation/circulation per unit area.
2. **Maxwell's Equations (Integral, Free Space):** Same as 2026 Part C Q.5.
3. **Eigenfunctions & Eigenvalues:** Solutions $\psi$ of $\hat{H}\psi = E\psi$ where operator $\hat{H}$ acting on $\psi$ returns a constant $E$ (eigenvalue) times $\psi$ (eigenfunction).
4. **Michelson Shift ($\Delta x = 0.030\text{ mm}$, $n = 100$):** $\lambda = \frac{2\Delta x}{n} = \frac{2 \times 0.030 \times 10^{-3}}{100} = 6 \times 10^{-7}\text{ m} = \mathbf{6000\text{ \AA}}$ (**Orange-Red**).
5. **Rayleigh's Criterion:** Two point sources are just resolved when the central maximum of one diffraction pattern falls on the first minimum of the other.
6. **Lowest Energy in 1D Box ($L = 1\text{ \AA}$):** $E_1 = \frac{h^2}{8mL^2} = \frac{(6.626 \times 10^{-34})^2}{8(9.11 \times 10^{-31})(10^{-10})^2} \approx 6.025 \times 10^{-18}\text{ J} \approx \mathbf{37.65\text{ eV}}$.
7. **Optical Fiber ($n_1 = 1.62, n_2 = 1.52$):** $NA = \sqrt{1.62^2 - 1.52^2} = \sqrt{0.314} \approx \mathbf{0.5604}$; $\theta_a = \sin^{-1}(0.5604) \approx \mathbf{34.08^\circ}$.
8. **Spatial & Temporal Coherence:** Same as 2026 Part A Q.4.
9. **Stimulated vs. Spontaneous Emission:** *Spontaneous:* random photon emission without external trigger (incoherent). *Stimulated:* incident photon triggers emission of an identical in-phase, same-direction photon (coherent).
10. **Hall Coefficient ($n = 10^{19}\text{ m}^{-3}$, n-type):** $R_H = -\frac{1}{ne} = -\frac{1}{10^{19} \times 1.6 \times 10^{-19}} = \mathbf{-0.625\text{ m}^3\text{C}^{-1}}$.

---

### PART – B (5 × 4 = 20 Marks)
1. **Plane Transmission Grating:** Glass plate ruled with $N$ equidistant parallel lines; $(a+b)\sin\theta = n\lambda$. White light splits into continuous spectra of orders $n = 1, 2, \dots$ with violet deviated least and red most.
2. **Why Laser Action Fails at High Frequency:** Ratio of spontaneous to stimulated emission rates is $\frac{A_{21}}{B_{21}u(\nu)} = e^{h\nu/k_B T} - 1$. At very high frequencies ($\nu$, e.g., X-rays), $A_{21}/B_{21} = \frac{8\pi h \nu^3}{c^3} \propto \nu^3$, so spontaneous emission dominates overwhelmingly and population inversion is extremely hard to sustain.
3. **Intrinsic Semiconductor ($E_g = 0.7\text{ eV}$, $T = 300\text{ K}$):** $n = p = n_i = 4.83 \times 10^{21} T^{3/2} e^{-E_g / (2 k_B T)} \approx \mathbf{3.3 \times 10^{19}\text{ m}^{-3}}$ (using $k_B T = 0.02585\text{ eV}$; standard Ge value $\approx 2.4 \times 10^{19}\text{ m}^{-3}$).
4. **Optical Fiber ($n_1 = 1.5, n_2 = 1.48$):** $\theta_c = \sin^{-1}(1.48/1.5) \approx \mathbf{80.63^\circ}$; $\Delta = \frac{1.5 - 1.48}{1.5} = \mathbf{0.0133}$; $NA = \sqrt{1.5^2 - 1.48^2} \approx \mathbf{0.2441}$; $\theta_a = \sin^{-1}(0.2441) \approx \mathbf{14.13^\circ}$.
5. **Grating Resolving Power ($L = 6\text{ cm}$, $5000\text{ lines/cm}$, $\lambda = 5000\text{ \AA}$, $n = 1$):** Total lines $N = 6 \times 5000 = 30{,}000$; $RP = nN = \mathbf{30{,}000}$; $d\lambda = \frac{5000}{30{,}000} \approx \mathbf{0.167\text{ \AA}}$.
6. **Potential Gradient ($\phi = xyz$):** $\nabla\phi = yz\hat{i} + xz\hat{j} + xy\hat{k}$; $\nabla \times (\nabla\phi) = \left(\frac{\partial(xy)}{\partial y} - \frac{\partial(xz)}{\partial z}\right)\hat{i} + \dots = (x-x)\hat{i} + (y-y)\hat{j} + (z-z)\hat{k} = \mathbf{0}$ (irrotational).
7. **Fraunhofer Single-Slit Diffraction ($a = 0.3\text{ mm}$, $\lambda = 5890\text{ \AA}$):**
   - *First dark band:* $\sin\theta_1 = \frac{\lambda}{a} = \frac{5.89 \times 10^{-7}}{3 \times 10^{-4}} = 1.963 \times 10^{-3}\text{ rad} \approx \mathbf{0.1125^\circ}$.
   - *Next bright band:* $\sin\theta_1' = \frac{3\lambda}{2a} = 2.945 \times 10^{-3}\text{ rad} \approx \mathbf{0.1687^\circ}$.

---

### PART – C (3 × 10 = 30 Marks)
1. **Newton's Rings ($\Delta D^2 = 4\lambda R / \mu = 0.125\text{ cm}^2$ at $\lambda = 6 \times 10^{-5}\text{ cm}$):**
   - (i) $\lambda' = 4.5 \times 10^{-5}\text{ cm} \implies 0.125 \times \frac{4.5}{6} = \mathbf{0.09375\text{ cm}^2}$.
   - (ii) Liquid $\mu = 1.33 \implies \frac{0.125}{1.33} \approx \mathbf{0.0940\text{ cm}^2}$.
   - (iii) $R' = 2R \implies 2 \times 0.125 = \mathbf{0.250\text{ cm}^2}$.
2. **He-Ne Laser:** Population inversion, optical pumping (RF/DC discharge), He atoms excite Ne atoms via resonant energy transfer (20.61 eV $\to$ 20.66 eV), lasing at **$632.8\text{ nm}$** (red).
3. **Hall Voltage in Sodium:** Same as May/June 2025 Part B Q.2 $\implies n = \mathbf{2.5 \times 10^{28}\text{ m}^{-3}}$, $\mu = \mathbf{5.225 \times 10^{-3}\text{ m}^2\text{V}^{-1}\text{s}^{-1}}$.
4. **Poynting Theorem:** Same as May/June 2025 Part C Q.3(a).
5. **Wave Function & Schrödinger Equations:** Physical significance of $\psi$ (Born interpretation) + derivations of TDSE and TISE.

---

## Paper 4: B.Tech. II-Sem (Main/Back) Exam — 2023 (`2E3203`)

### PART – A (10 × 2 = 20 Marks)
1. **Circular Fringes in Michelson Interferometer:** Formed when $M_1$ and $M_2'$ are parallel ($2d\cos\theta = n\lambda$); central fringe corresponds to $\theta = 0$.
2. **Longest Wavelength in 2nd Order ($d = 3.64\text{ \AA}$, $n = 2$):** $\lambda_{\max} = \frac{2d\sin 90^\circ}{n} = \frac{2(3.64)}{2} = \mathbf{3.64\text{ \AA}}$.
3. **Wave Function & Postulates:** $\psi$ describes quantum state; must be finite, single-valued, continuous, and square-integrable ($\int |\psi|^2 dV = 1$).
4. **Matter Wave & Wave-Particle Duality:** Moving particles exhibit wave nature with $\lambda = h/p$ (de Broglie); dual wave/particle behavior.
5. **Spatial & Temporal Coherence:** Same as 2026 Part A Q.4.
6. **Absorption, Spontaneous & Stimulated Emission:** Excitation via photon absorption vs. random emission vs. coherent photon-triggered emission.
7. **Intrinsic vs. Extrinsic Semiconductors:** Pure ($n=p$) vs. Doped ($n \neq p$).
8. **Faraday's & Biot-Savart Law:** Faraday: $e = -d\Phi_B/dt$; Biot-Savart: $d\mathbf{B} = \frac{\mu_0 I (d\mathbf{l} \times \hat{r})}{4\pi r^2}$.
9. **Threshold Conditions for Laser:** Gain $\ge$ Cavity losses ($R_1 R_2 e^{2(\gamma - \alpha)L} \ge 1$) and population inversion ($N_2 > N_1$).
10. **Fermi-Dirac Function & Fermi Energy:** Same as May/June 2025 Part C Q.5(b).

---

### PART – B (5 × 4 = 20 Marks)
1. **Grating ($5000\text{ \AA}, 5200\text{ \AA}$, $4000\text{ lines/cm}$, $f = 100\text{ cm}$, $n=1$):**
   - $e = \frac{1}{4000}\text{ cm} = 2.5 \times 10^{-6}\text{ m}$; $\sin\theta_1 = 0.2 \implies \tan\theta_1 = 0.2041$; $\sin\theta_2 = 0.208 \implies \tan\theta_2 = 0.2127$.
   - Separation on screen: $\Delta x = f(\tan\theta_2 - \tan\theta_1) = 100(0.2127 - 0.2041) \approx \mathbf{0.86\text{ cm}}$.
2. **1D Box Probability ($L = 25 \times 10^{-10}\text{ m}$, $\Delta x = 5 \times 10^{-10}\text{ m} = 0.2 L$ at center, $n=1$):**
   $$P = \int_{0.4L}^{0.6L} \frac{2}{L}\sin^2\left(\frac{\pi x}{L}\right)dx = 0.2 + \frac{\sin(0.8\pi) - \sin(1.2\pi)}{2\pi} \approx \mathbf{0.387} \text{ (approx. } 0.40\text{)}$$
3. **Laser Energy Difference ($\lambda = 3.4\,\mu\text{m}$):**
   $$\Delta E = \frac{hc}{\lambda} = \frac{12420\text{ eV\AA}}{34000\text{ \AA}} \approx \mathbf{0.365\text{ eV}}$$
4. **Red Cadmium ($\lambda = 694.3\text{ nm}$, $\Delta\lambda = 0.001\text{ nm}$):**
   - $Q = \frac{\lambda}{\Delta\lambda} = \mathbf{6.943 \times 10^5}$; $L_c = \frac{\lambda^2}{\Delta\lambda} \approx \mathbf{0.482\text{ m}}$; $\tau_c = \frac{L_c}{c} \approx \mathbf{1.61\text{ ns}}$.
5. **Potential Gradient ($\phi = xyz$):** Same as 2024 Part B Q.6 ($\nabla\phi = yz\hat{i} + xz\hat{j} + xy\hat{k}$, $\nabla\times\nabla\phi = \mathbf{0}$).
6. **Intrinsic Germanium Conductivity ($n_i = 2.4 \times 10^{19}\text{ m}^{-3}$, $\mu_e = 0.39$, $\mu_p = 0.19$):**
   $$\sigma = n_i e (\mu_e + \mu_p) = (2.4 \times 10^{19})(1.6 \times 10^{-19})(0.39 + 0.19) = \mathbf{2.227\text{ }\Omega^{-1}\text{m}^{-1}}$$
7. **He-Ne Laser Wavelength ($20.66\text{ eV} \to 18.76\text{ eV}$):**
   $$\Delta E = 20.66 - 18.76 = 1.90\text{ eV} \implies \lambda = \frac{12420}{1.90} \approx \mathbf{6537\text{ \AA}} \text{ (or } 653.7\text{ nm)}$$

---

### PART – C (3 × 10 = 30 Marks)
1. **Fraunhofer Single-Slit Diffraction:** Intensity $I = I_0 \left(\frac{\sin\alpha}{\alpha}\right)^2$ where $\alpha = \frac{\pi a\sin\theta}{\lambda}$. Central max at $\alpha = 0$; Minima at $a\sin\theta = \pm m\lambda$ ($m=1,2,\dots$); Secondary maxima at $\tan\alpha = \alpha$ ($\alpha \approx \frac{3\pi}{2}, \frac{5\pi}{2}, \dots$).
2. **Time-Dependent & Time-Independent Schrödinger Wave Equations:** Standard derivations.
3. **He-Ne Laser & Role of He:** He atoms (metastable 20.61 eV) collide inelastically with ground-state Ne atoms to pump them to 20.66 eV (resonant energy transfer), creating population inversion in Ne.
4. **Hall Effect Independence from $B$:** Hall voltage $V_H = \frac{B I}{n e t}$ depends on $B$, whereas **Hall Coefficient $R_H = \frac{E_y}{J_x B_z} = -\frac{1}{ne}$** (or $+\frac{1}{pe}$) is independent of $B$ and inversely proportional to carrier charge density.
5. **Poynting Theorem:** Same as May/June 2025 Part C Q.3(a).
