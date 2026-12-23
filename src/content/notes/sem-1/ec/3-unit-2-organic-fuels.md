---
title: "Unit 2: Organic Fuels"
subject: "EC"
semester: 1
year: 1
unitNumber: 2
description: "Complete RTU 1st Year (1FY2-03/2FY2-03) Engineering Chemistry Unit 2 notes: Solid Fuels (Coal Classification, Proximate & Ultimate Analysis, Bomb Calorimeter, Otto-Hoffmann Coke Oven), Liquid Fuels (Petroleum Refining, Cracking, Synthetic Petrol, Reforming, Octane & Cetane Number), Gaseous Fuels (Coal Gas, Oil Gas, Junker's Calorimeter), and Solved Numericals."
topics:
  - "Solid Fuels: Coal, Proximate & Ultimate Analysis"
  - "Calorific Value: Bomb Calorimeter & Dulong's Formula"
  - "Metallurgical Coke & Otto-Hoffmann By-Product Oven"
  - "Liquid Fuels: Refining, Cracking, Reforming & Knocking"
  - "Gaseous Fuels: Coal Gas, Oil Gas & Junker's Calorimeter"
  - "Solved Numericals (Calorific Value, Analysis & Combustion)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction & Calorific Value

A **Fuel** is a combustible substance containing carbon as the main constituent that burns in air/oxygen to release a large amount of heat economically.

- **Gross (Higher) Calorific Value (GCV / HCV)**: Total heat liberated when unit mass (or volume) of fuel is completely burnt and the products of combustion are **cooled to room temperature** ($15^\circ\text{C}$), condensing steam into water.
- **Net (Lower) Calorific Value (NCV / LCV)**: Heat liberated when products of combustion are allowed to escape as **vapor** (without condensing steam):
  $$\text{NCV} = \text{GCV} - 0.09 \times \%H \times 587\text{ kcal/kg} \quad (\text{or } 0.09 \times \%H \times 2457\text{ kJ/kg})$$
  *(Since $1\text{ g}$ of $\text{H}_2$ produces $9\text{ g}$ of $\text{H}_2\text{O}$, latent heat of steam $\approx 587\text{ kcal/kg} = 2457\text{ kJ/kg}$.)*

---

## 2. Solid Fuels: Coal & Its Analysis

### Classification of Coal (Coalification Rank)
$$\text{Wood} \longrightarrow \text{Peat} \longrightarrow \text{Lignite} \longrightarrow \text{Bituminous Coal} \longrightarrow \text{Anthracite}$$
*(As rank increases: Carbon % and Calorific Value **increase**; Moisture, Volatile Matter, and Ash **decrease**.)*

### Proximate Analysis of Coal & Significance
Determines four empirical constituents:
1. **Moisture**: Weight loss at $105^\circ\text{–}110^\circ\text{C}$ for 1 hr. *Lower is better* (moisture wastes heat as steam).
2. **Volatile Matter (VM)**: Weight loss when moisture-free coal is heated at $925^\circ \pm 20^\circ\text{C}$ for 7 min in a covered crucible. High VM gives a long smoky flame and lower CV.
3. **Ash**: Non-combustible residue after heating at $725^\circ\text{–}750^\circ\text{C}$ in an open crucible. *Lower is better* (reduces CV, forms clinkers).
4. **Fixed Carbon (FC)**:
   $$\%\text{FC} = 100 - (\%\text{Moisture} + \%\text{VM} + \%\text{Ash})$$
   *Higher FC means higher calorific value and better fuel quality.*

### Ultimate Analysis of Coal & Significance
Determines elemental composition (**C, H, N, S, O**):
- **Carbon & Hydrogen**: Estimated by combustion in a tube (absorbing $\text{CO}_2$ in $\text{KOH}$ and $\text{H}_2\text{O}$ in $\text{CaCl}_2$). Higher C & H $\to$ higher CV.
- **Nitrogen** (*Kjeldahl's method*): Inert, non-combustible; lowers CV (*lower is better*).
- **Sulfur** (*Eschka/Bomb washings*): Releases corrosive $\text{SO}_2/\text{SO}_3$ (acid rain, boiler corrosion) (*lower is better*).
- **Oxygen**: $\%\text{O} = 100 - (\%\text{C} + \%\text{H} + \%\text{N} + \%\text{S} + \%\text{Ash})$. Reduces CV because oxygen is already combined with H as moisture.

### Dulong's Formula (Theoretical CV)
$$\text{GCV} = \frac{1}{100}\left[8080\,C + 34500\left(H - \frac{O}{8}\right) + 2240\,S\right]\text{ kcal/kg}$$

### Bomb Calorimeter (CV of Solid / Non-Volatile Liquid Fuels)
A known mass $m$ of fuel is burnt completely in a strong stainless-steel **bomb** filled with $\text{O}_2$ at $25\text{–}30\text{ atm}$, immersed in a copper calorimeter containing water of mass $W$ (with water equivalent $w$):
$$\text{GCV} = \frac{(W + w)(T_2 - T_1)}{m}\text{ kcal/kg}$$
*(With corrections: $\text{GCV} = \frac{(W+w)(T_2 - T_1 + T_c) - (C_F + C_A)}{m}$, subtracting fuse-wire and acid corrections.)*

---

## 3. Metallurgical Coke & Otto-Hoffmann By-Product Oven

**Metallurgical Coke** is pure, hard, porous, smokeless carbon obtained by **destructive distillation (carbonization)** of bituminous coal at high temperature ($1000^\circ\text{–}1200^\circ\text{C}$) in the absence of air.

### Otto-Hoffmann By-Product Oven Method
- Consists of narrow silica-brick **coking chambers** alternating with **heating flues**, plus **regenerators** underneath to preheat air and fuel gas using waste flue heat (saving fuel).
- Coal is heated to $\sim 1100^\circ\text{C}$ for $14\text{–}20\text{ hours}$ in the absence of air.
- **By-Products Recovered**:
  1. **Coal Tar** (condensed at $150^\circ\text{C}$ — source of benzene, phenol, naphthalene).
  2. **Ammonia ($\text{NH}_3$)** (scrubbed with water/$\text{H}_2\text{SO}_4$ to produce $(\text{NH}_4)_2\text{SO}_4$ fertilizer).
  3. **Naphthalene & Benzol** (scrubbed with petroleum oil).
  4. **$\text{H}_2\text{S}$** (removed by hydrated $\text{Fe}_2\text{O}_3$).
  5. **Purified Coal Gas** (used to heat the oven itself and as industrial fuel).

---

## 4. Liquid Fuels

**Advantages**: High CV, clean burning (no ash), easy storage/piping, instant ignition/control, used in IC engines.

### Mining, Refining & Composition of Petroleum
- **Composition**: Complex mixture of hydrocarbons — paraffins ($\text{C}_n\text{H}_{2n+2}$), naphthenes, and aromatics, plus minor S, N, O compounds.
- **Refining (Fractional Distillation)**: Crude oil (after desalting) is heated to $400^\circ\text{C}$ and fed into a **fractionating column** with bubble-cap trays. Fractions condense at different boiling ranges:
  - *Uncondensed gases* ($<30^\circ\text{C}$: LPG) $\to$ *Petroleum ether* ($30^\circ\text{–}70^\circ\text{C}$) $\to$ *Gasoline/Petrol* ($40^\circ\text{–}120^\circ\text{C}$) $\to$ *Naphtha* ($120^\circ\text{–}180^\circ\text{C}$) $\to$ *Kerosene* ($180^\circ\text{–}250^\circ\text{C}$) $\to$ *Diesel/Gas Oil* ($250^\circ\text{–}320^\circ\text{C}$) $\to$ *Heavy Oil / Lubricating Oil / Asphalt* ($>320^\circ\text{C}$).

### Cracking, Reforming & Synthetic Petrol
- **Cracking**: Breaking high-boiling heavy hydrocarbons into lower-boiling petrol-range hydrocarbons.
  - *Thermal Cracking* (liquid-phase or vapor-phase at high $T, P$).
  - *Catalytic Cracking* (**Fluidized Bed Catalytic Cracking — FCC** using zeolite/alumina-silica catalyst at $500^\circ\text{C}$): gives higher yield and **higher Octane number** petrol.
- **Reforming**: Rearranging straight-chain alkanes into **branched-chain / aromatic hydrocarbons** using $\text{Pt/Al}_2\text{O}_3$ catalyst at $470^\circ\text{–}530^\circ\text{C}$ to boost Octane number.
- **Synthetic Petrol**:
  - *Fischer–Tropsch Process*: $\text{CO} + \text{H}_2$ (water gas) passed over $\text{Co/Fe}$ catalyst at $200^\circ\text{–}300^\circ\text{C}$ gives liquid hydrocarbons.
  - *Bergius Process*: Hydrogenation of powdered coal at $450^\circ\text{C}$ and $200\text{–}250\text{ atm}$.

### Knocking, Octane Number & Cetane Number
- **Knocking (SI Engine)**: Sharp metallic rattling sound caused by premature auto-ignition of the end-gas ahead of the spark flame front. Knocking tendency order:
  $$\text{Straight-chain paraffins} > \text{Branched paraffins} > \text{Olefins} > \text{Naphthenes} > \text{Aromatics}$$
- **Octane Number**: Percentage of **iso-octane** (anti-knock = $100$) in a mixture with **$n$-heptane** (knocks badly = $0$) that matches the knocking behavior of the test petrol.
- **Anti-Knocking Agents**: **TEL** (Tetraethyl Lead, $\text{Pb(C}_2\text{H}_5)_4$ — now phased out due to lead pollution), **MTBE** (Methyl tert-butyl ether), **BTX** (Benzene-Toluene-Xylene), **Ethanol**.
- **Cetane Number (CI / Diesel Engine)**: Percentage of **$n$-cetane** (hexadecane, ignites rapidly = $100$) in a mixture with **$\alpha$-methylnaphthalene** (ignites slowly = $0$) matching the ignition delay of the test diesel. *(Opposite of Octane: straight-chain paraffins give the **highest** Cetane number.)*

---

## 5. Gaseous Fuels & Junker's Calorimeter

**Advantages**: High CV, smokeless/ash-free, complete combustion with minimal excess air, easy distribution via pipelines.

| Gaseous Fuel | Manufacturing Method | Typical Composition | Approx. CV |
| :--- | :--- | :--- | :---: |
| **Coal Gas** | Carbonization of bituminous coal at $1000^\circ\text{C}$ | $\text{H}_2\ (47\%)$, $\text{CH}_4\ (32\%)$, $\text{CO}\ (7\%)$, $\text{C}_2\text{H}_4/\text{N}_2/\text{CO}_2$ | $\sim 4900\text{ kcal/m}^3$ |
| **Oil Gas** | Thermal cracking of kerosene oil in a red-hot cast-iron retort | $\text{CH}_4\ (25\text{–}30\%)$, $\text{H}_2\ (50\text{–}55\%)$, $\text{CO}\ (10\text{–}12\%)$, $\text{CO}_2$ | $\sim 4500\text{–}5400\text{ kcal/m}^3$ |

### Junker's Gas Calorimeter (CV of Gaseous Fuels)
A known volume $V$ of gas (at STP or measured $T, P$) is burnt at a constant rate inside a vertical combustion chamber surrounded by flowing cooling water of mass $W$:
$$\text{GCV} = \frac{W (T_2 - T_1)}{V}\text{ kcal/m}^3, \qquad \text{NCV} = \text{GCV} - \frac{m_{\text{cond}} \times 587}{V}\text{ kcal/m}^3$$
where $m_{\text{cond}}$ is the mass of condensed steam collected during the test.

---

## 6. Solved Numerical Problems

### Numerical 1: Dulong's Formula
*Coal contains $\text{C} = 80\%$, $\text{H} = 5\%$, $\text{O} = 8\%$, $\text{S} = 2\%$, $\text{N} = 1\%$, $\text{Ash} = 4\%$. Calculate GCV and NCV.*
$$\text{GCV} = \frac{1}{100}\left[8080(80) + 34500\left(5 - \frac{8}{8}\right) + 2240(2)\right] = \frac{646400 + 138000 + 4480}{100} = \mathbf{7888.8\text{ kcal/kg}}$$
$$\text{NCV} = 7888.8 - 0.09 \times 5 \times 587 = 7888.8 - 264.15 = \mathbf{7624.65\text{ kcal/kg}}$$

### Numerical 2: Bomb Calorimeter
*$0.75\text{ g}$ of coal burnt in a bomb calorimeter raised the temperature of $2000\text{ g}$ of water (water equivalent $w = 500\text{ g}$) from $25.0^\circ\text{C}$ to $27.4^\circ\text{C}$. Calculate GCV.*
$$\text{GCV} = \frac{(W + w)(T_2 - T_1)}{m} = \frac{(2000 + 500)(27.4 - 25.0)}{0.75} = \frac{2500 \times 2.4}{0.75} = \mathbf{8000\text{ kcal/kg}}$$

### Numerical 3: Junker's Calorimeter
*$0.1\text{ m}^3$ of gas burnt in Junker's calorimeter heated $25\text{ kg}$ of water from $20^\circ\text{C}$ to $38^\circ\text{C}$. Condensed steam collected was $0.025\text{ kg}$. Find GCV and NCV.*
$$\text{GCV} = \frac{25 \times (38 - 20)}{0.1} = \mathbf{4500\text{ kcal/m}^3}$$
$$\text{NCV} = 4500 - \frac{0.025 \times 587}{0.1} = 4500 - 146.75 = \mathbf{4353.25\text{ kcal/m}^3}$$

### Numerical 4: Combustion Air Calculation
*Calculate minimum weight of air required for complete combustion of $1\text{ kg}$ of coal containing $84\%\text{ C}$, $6\%\text{ H}$, $4\%\text{ O}$, $2\%\text{ S}$.*
- $\text{O}_2$ required = $\left(\frac{32}{12} \times 0.84\right) + \left(8 \times 0.06\right) + \left(1 \times 0.02\right) - 0.04 = 2.24 + 0.48 + 0.02 - 0.04 = 2.70\text{ kg}$
- Air contains $23\%$ $\text{O}_2$ by weight $\implies \text{Minimum Air} = 2.70 \times \frac{100}{23} = \mathbf{11.74\text{ kg/kg of fuel}}$

---

## Quick Exam Revision Checklist

- **Calorific Value**: $\text{NCV} = \text{GCV} - 0.09 \times \%H \times 587$; **Dulong's formula**; **Bomb** (solid/liquid) vs **Junker's** (gas).
- **Coal Analysis**: **Proximate** (Moisture, VM, Ash, FC) vs **Ultimate** (C, H, N, S, O).
- **Coke**: **Otto-Hoffmann** regenerative by-product oven recovers tar, $\text{NH}_3$, benzol, naphthalene, $\text{H}_2\text{S}$, coal gas.
- **Liquid Fuels**: FCC cracking, $\text{Pt}$ catalytic reforming, Fischer-Tropsch/Bergius; **Octane** (iso-octane, SI) vs **Cetane** ($n$-cetane, CI).
