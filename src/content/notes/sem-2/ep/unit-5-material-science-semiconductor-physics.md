---
title: "Unit 5: Material Science & Semiconductor Physics"
subject: "EP"
semester: 2
year: 1
unitNumber: 5
description: "Complete RTU 1st Year (1FY2-02/2FY2-02) Engineering Physics Unit 5 notes: Covalent & Metallic Bonding, Energy Bands & Classification of Solids, Intrinsic & Extrinsic Semiconductors, Fermi-Dirac Distribution & Fermi Energy, Semiconductor Conductivity, and Hall Effect."
topics:
  - "Bonding in Solids: Covalent & Metallic Bonding"
  - "Energy Bands & Classification of Solids"
  - "Intrinsic & Extrinsic Semiconductors"
  - "Fermi-Dirac Distribution & Fermi Energy"
  - "Conductivity in Semiconductors"
  - "Hall Effect: Theory, Hall Coefficient & Applications"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Bonding in Solids: Covalent & Metallic Bonding

Interatomic forces bind atoms in a crystal lattice when attractive and repulsive forces balance at equilibrium spacing $r_0$ (minimum potential energy).

### Covalent Bonding
- **Mechanism**: Formed by **mutual sharing of valence electrons** between neighboring atoms of similar electronegativity so each achieves a stable octet (e.g., $\text{C}$ in diamond, $\text{Si}$, $\text{Ge}$ with $sp^3$ tetrahedral hybridization).
- **Key Properties**:
  - **Directional** bond (fixed bond angles, e.g., $109.5^\circ$ in diamond/$\text{Si}$).
  - High hardness and high melting/boiling points.
  - Poor electrical conductivity at low temperatures (electrons are localized in bonds); behave as insulators or semiconductors.

### Metallic Bonding
- **Mechanism**: Described by the **electron-sea model** — valence electrons detach from individual metal atoms and form a delocalized "free electron gas" surrounding a lattice of positive metal ion cores (e.g., $\text{Cu}$, $\text{Al}$, $\text{Fe}$, $\text{Na}$).
- **Key Properties**:
  - **Non-directional** electrostatic attraction between positive ion cores and the electron sea.
  - Very high **electrical and thermal conductivity** (due to mobile free electrons).
  - **Malleability and ductility** (ion layers can slide without breaking directional bonds) and **metallic luster**.

---

## 2. Energy Bands in Solids & Classification of Solids

In an isolated atom, electrons occupy discrete energy levels. When $N$ atoms are brought close together to form a crystal, outer electron wavefunctions overlap; by the **Pauli Exclusion Principle**, each discrete atomic level splits into $N$ closely spaced levels forming a continuous **energy band**.

- **Valence Band (VB)**: Highest occupied energy band at $T = 0\text{ K}$ (contains valence electrons).
- **Conduction Band (CB)**: Lowest unoccupied or partially filled band above the valence band; electrons here are free to conduct.
- **Forbidden Energy Gap ($E_g$)**: Energy difference between the bottom of the conduction band ($E_c$) and the top of the valence band ($E_v$):
  $$E_g = E_c - E_v$$

| Solid Type | Band Structure & $E_g$ | Electrical Conductivity ($\sigma$) | Examples |
| :--- | :--- | :--- | :--- |
| **Conductors (Metals)** | VB and CB **overlap** ($E_g = 0$) or VB is partially filled. | Very high ($\sim 10^6-10^8\text{ S/m}$); decreases with $T$. | $\text{Cu}$, $\text{Ag}$, $\text{Al}$, $\text{Na}$ |
| **Semiconductors** | Small forbidden gap ($E_g \approx 0.2-2.5\text{ eV}$). | Moderate ($\sim 10^{-4}-10^3\text{ S/m}$); **increases** exponentially with $T$. | $\text{Si}$ ($1.12\text{ eV}$), $\text{Ge}$ ($0.67\text{ eV}$), $\text{GaAs}$ ($1.43\text{ eV}$) |
| **Insulators** | Large forbidden gap ($E_g > 3-5\text{ eV}$). | Extremely low ($\sim 10^{-18}-10^{-10}\text{ S/m}$). | Diamond ($5.5\text{ eV}$), Glass, $\text{SiO}_2$ |

---

## 3. Intrinsic & Extrinsic Semiconductors

### Intrinsic Semiconductors
A chemically pure semiconductor crystal (e.g., pure $\text{Si}$ or $\text{Ge}$) without impurities.
- At $T = 0\text{ K}$, VB is completely full and CB is completely empty (behaves as an insulator).
- At $T > 0\text{ K}$, thermal energy breaks covalent bonds, generating equal numbers of free **electrons** in CB ($n$) and **holes** in VB ($p$):
  $$n = p = n_i$$
  where $n_i$ is the **intrinsic carrier concentration**:
  $$n_i = \sqrt{N_c N_v}\,e^{-\frac{E_g}{2k_B T}}$$
  ($N_c, N_v$ are effective densities of states in CB and VB).
- **Law of Mass Action**: At thermal equilibrium for both intrinsic and extrinsic semiconductors,
  $$n \cdot p = n_i^2$$

### Extrinsic Semiconductors (Doped)
Conductivity of an intrinsic semiconductor is greatly increased by adding controlled impurities (**doping**, typically $1\text{ part in }10^6-10^8$).

1. **$n$-Type Semiconductor**:
   - Doped with **pentavalent (Group V)** donor impurities ($\text{P}$, $\text{As}$, $\text{Sb}$).
   - Four valence electrons form covalent bonds; the fifth loosely bound electron occupies a **donor level ($E_d$)** just below $E_c$ ($\sim 0.01-0.05\text{ eV}$).
   - **Majority carriers**: Electrons ($n \approx N_d$); **Minority carriers**: Holes ($p = \frac{n_i^2}{N_d}$).

2. **$p$-Type Semiconductor**:
   - Doped with **trivalent (Group III)** acceptor impurities ($\text{B}$, $\text{Al}$, $\text{Ga}$, $\text{In}$).
   - Creates a deficiency of one electron (a **hole**), introducing an **acceptor level ($E_a$)** just above $E_v$.
   - **Majority carriers**: Holes ($p \approx N_a$); **Minority carriers**: Electrons ($n = \frac{n_i^2}{N_a}$).

---

## 4. Fermi–Dirac Distribution Function & Fermi Energy

Electrons are spin-$\frac{1}{2}$ fermions obeying the Pauli Exclusion Principle. The probability $f(E)$ that an energy state $E$ is occupied by an electron at absolute temperature $T$ is given by the **Fermi–Dirac distribution function**:
$$f(E) = \frac{1}{e^{\frac{E - E_F}{k_B T}} + 1}$$
where $k_B = 1.38 \times 10^{-23}\text{ J/K} = 8.617 \times 10^{-5}\text{ eV/K}$ and $E_F$ is the **Fermi energy**.

### Physical Significance of Fermi Energy ($E_F$)
1. **At $T = 0\text{ K}$**:
   - For $E < E_F$: $f(E) = 1$ (all states are completely filled).
   - For $E > E_F$: $f(E) = 0$ (all states are completely empty).
   - Thus, $E_F$ is the **maximum energy of an occupied state at $0\text{ K}$**.
2. **At $T > 0\text{ K}$**:
   - At $E = E_F$, $f(E_F) = \frac{1}{e^0 + 1} = \frac{1}{2} = 0.5$.
   - Thus, $E_F$ is the energy level having a **$50\%$ probability of occupation** at any $T > 0\text{ K}$.

### Position of Fermi Level in Semiconductors
- **Intrinsic Semiconductor**: Since $n = p$,
  $$E_F = \frac{E_c + E_v}{2} + \frac{3}{4}k_B T \ln\left(\frac{m_h^*}{m_e^*}\right)$$
  If effective masses $m_e^* \approx m_h^*$, $E_F$ lies **exactly at the middle of the forbidden gap**.
- **$n$-Type Semiconductor**: $E_F$ lies close to the **conduction band** (between $E_d$ and $E_c$ at low $T$):
  $$E_F = E_c - k_B T \ln\left(\frac{N_c}{N_d}\right)$$
  As $T$ increases, $E_F$ shifts downward toward the intrinsic mid-gap level.
- **$p$-Type Semiconductor**: $E_F$ lies close to the **valence band** (between $E_v$ and $E_a$ at low $T$):
  $$E_F = E_v + k_B T \ln\left(\frac{N_v}{N_a}\right)$$
  As $T$ increases, $E_F$ shifts upward toward the intrinsic mid-gap level.

---

## 5. Conductivity in Semiconductors

Under an applied electric field $E$, electrons and holes acquire drift velocities $v_{de} = -\mu_e E$ and $v_{dh} = \mu_h E$, where $\mu_e, \mu_h$ are their **mobilities** ($\text{m}^2/\text{V}\cdot\text{s}$). The total current density is:
$$J = J_e + J_h = (n e \mu_e + p e \mu_h) E = \sigma E$$
Thus, the **electrical conductivity ($\sigma$)** of a semiconductor is:
$$\sigma = e(n\mu_e + p\mu_h)$$

### Special Cases
- **Intrinsic Semiconductor ($n = p = n_i$)**:
  $$\sigma_i = e\,n_i(\mu_e + \mu_h) = C\,e^{-\frac{E_g}{2k_B T}}$$
  Taking natural logs gives $\ln \sigma_i = \ln C - \frac{E_g}{2k_B}\left(\frac{1}{T}\right)$. A plot of $\ln \sigma_i$ vs. $\frac{1}{T}$ is a straight line with slope $m = -\frac{E_g}{2k_B}$, allowing experimental determination of the bandgap $E_g = -2 k_B m$.
- **Extrinsic $n$-Type ($n \approx N_d \gg p$)**: $\sigma_n \approx e\,N_d\,\mu_e$.
- **Extrinsic $p$-Type ($p \approx N_a \gg n$)**: $\sigma_p \approx e\,N_a\,\mu_h$.

---

## 6. Hall Effect: Theory, Hall Coefficient & Applications

**Statement**: When a current-carrying conductor or semiconductor carrying current $I_x$ (along $+x$) is placed in a transverse magnetic field $B_z$ (along $+z$), a transverse electric field (**Hall field $E_H$**) and potential difference (**Hall voltage $V_H$**) develop across the specimen perpendicular to both $I_x$ and $B_z$ (along $\pm y$).

### Theory & Derivation
Consider a rectangular slab of width $w$ (along $y$) and thickness $t$ (along $z$), carrying current $I_x$ with current density $J_x = \frac{I_x}{wt}$:
1. **Lorentz Magnetic Force**: Charge carriers ($q = \pm e$) moving with drift velocity $v_d$ experience a magnetic force $F_B = q v_d B_z$ pushing them toward one face of the slab.
2. **Charge Accumulation & Hall Field**: Charge builds up on opposite faces until the resulting transverse electrostatic force $F_E = q E_H$ balances the magnetic force:
   $$q E_H = q v_d B_z \implies E_H = v_d B_z$$
3. Since $J_x = n q v_d \implies v_d = \frac{J_x}{n q}$:
   $$E_H = \frac{J_x B_z}{n q} = R_H J_x B_z$$

### Hall Coefficient ($R_H$)
$$R_H = \frac{E_H}{J_x B_z} = \frac{1}{n q}$$
- For **$n$-type semiconductor / metals** ($q = -e$):
  $$R_H = -\frac{1}{ne} \quad (\text{negative})$$
- For **$p$-type semiconductor** ($q = +e$, $n = p$):
  $$R_H = +\frac{1}{pe} \quad (\text{positive})$$
- **Hall Voltage ($V_H$)**: Since $V_H = E_H \cdot w$ and $J_x = \frac{I_x}{wt}$:
  $$V_H = R_H \frac{I_x B_z}{t}$$
- **Carrier Mobility ($\mu$)** and **Hall Angle ($\theta_H$)**:
  $$\mu = |R_H|\,\sigma, \qquad \tan\theta_H = \frac{E_H}{E_x} = \mu B_z = \sigma R_H B_z$$

### Applications of Hall Effect
1. **Determination of Semiconductor Type**: Sign of $R_H$ (or polarity of $V_H$) directly identifies $n$-type ($R_H < 0$) vs. $p$-type ($R_H > 0$).
2. **Carrier Concentration**: $n = \frac{1}{e|R_H|}$.
3. **Carrier Mobility**: Combining $R_H$ with conductivity $\sigma$ gives $\mu = |R_H|\sigma$.
4. **Magnetic Field Measurement (Hall Probe / Gaussmeter)**: Since $V_H \propto B_z$, a calibrated semiconductor Hall sensor accurately measures unknown magnetic flux densities.

---

## 7. Solved Numerical Examples & Quick Formulas

> [!TIP]
> **Key Unit 5 Formulas**
> - Mass action law: $np = n_i^2$
> - Fermi–Dirac probability: $f(E) = \frac{1}{e^{(E - E_F)/(k_B T)} + 1}$
> - Conductivity: $\sigma = e(n\mu_e + p\mu_h)$
> - Hall Coefficient: $R_H = \pm\frac{1}{ne} = \frac{V_H t}{I_x B_z}$
> - Mobility from Hall effect: $\mu = |R_H|\sigma$

**Example 1 (Conductivity & Carrier Concentration):** Intrinsic silicon at $300\text{ K}$ has $n_i = 1.5 \times 10^{16}\text{ m}^{-3}$, $\mu_e = 0.13\text{ m}^2/\text{V}\cdot\text{s}$, and $\mu_h = 0.05\text{ m}^2/\text{V}\cdot\text{s}$. Find its intrinsic conductivity $\sigma_i$ and resistivity $\rho_i$.
- $\sigma_i = e\,n_i(\mu_e + \mu_h) = 1.6 \times 10^{-19} \times 1.5 \times 10^{16} \times (0.13 + 0.05) = \mathbf{4.32 \times 10^{-4}\text{ S/m}}$.
- $\rho_i = \frac{1}{\sigma_i} = \frac{1}{4.32 \times 10^{-4}} \approx \mathbf{2314.8\ \Omega\cdot\text{m}}$.

**Example 2 (Hall Effect):** A copper strip $2\text{ cm}$ wide and $1\text{ mm}$ thick carries a current of $10\text{ A}$ in a transverse magnetic field of $1.5\text{ T}$. If $n = 8.5 \times 10^{28}\text{ m}^{-3}$, calculate $R_H$ and Hall voltage $V_H$.
- $R_H = -\frac{1}{ne} = -\frac{1}{8.5 \times 10^{28} \times 1.6 \times 10^{-19}} \approx \mathbf{-7.35 \times 10^{-11}\text{ m}^3/\text{C}}$.
- $|V_H| = \frac{|R_H| I_x B_z}{t} = \frac{7.35 \times 10^{-11} \times 10 \times 1.5}{10^{-3}} \approx \mathbf{1.10 \times 10^{-6}\text{ V}} = \mathbf{1.10\ \mu\text{V}}$.
