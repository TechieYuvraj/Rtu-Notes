---
title: "Unit 1: Water"
subject: "EC"
semester: 1
year: 1
unitNumber: 1
description: "Complete RTU 1st Year (1FY2-03/2FY2-03) Engineering Chemistry Unit 1 notes: Impurities & Hardness of Water, EDTA Method, Municipal Water Purification & Breakpoint Chlorination, Boiler Troubles & Internal Treatment, Water Softening (Lime-Soda, Zeolite, Demineralization), and Solved Numericals."
topics:
  - "Hardness of Water & Units"
  - "EDTA Complexometric Method"
  - "Municipal Water Purification & Breakpoint Chlorination"
  - "Boiler Troubles & Internal Treatment"
  - "Water Softening: Lime-Soda, Zeolite & Ion-Exchange"
  - "Solved Numericals (Hardness, EDTA, Lime-Soda, Zeolite)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Common Impurities & Hardness of Water

Natural water contains four main types of impurities:
1. **Suspended Impurities**: Sand, clay, silt, organic matter (removed by sedimentation/filtration).
2. **Dissolved Impurities**: Bicarbonates, chlorides, sulfates of $\text{Ca, Mg, Na}$; dissolved gases ($\text{O}_2, \text{CO}_2, \text{H}_2\text{S}$).
3. **Colloidal Impurities**: Finely divided silica, clay, humic acids ($1\text{–}1000\text{ nm}$).
4. **Biological Impurities**: Bacteria, algae, viruses, protozoa.

### Hardness of Water
**Hardness** is the property of water that prevents lathering with soap due to the presence of dissolved multivalent cations (mainly $\text{Ca}^{2+}$ and $\text{Mg}^{2+}$, plus $\text{Fe}^{2+}, \text{Al}^{3+}, \text{Mn}^{2+}$):
$$2\text{C}_{17}\text{H}_{35}\text{COONa (Soap)} + \text{CaCl}_2 \longrightarrow (\text{C}_{17}\text{H}_{35}\text{COO})_2\text{Ca}\downarrow \text{ (Scum)} + 2\text{NaCl}$$

- **Temporary (Carbonate) Hardness**: Caused by dissolved **bicarbonates** of calcium and magnesium ($\text{Ca(HCO}_3)_2$, $\text{Mg(HCO}_3)_2$). Removed simply by **boiling**:
  $$\text{Ca(HCO}_3)_2 \xrightarrow{\Delta} \text{CaCO}_3\downarrow + \text{H}_2\text{O} + \text{CO}_2\uparrow$$
  $$\text{Mg(HCO}_3)_2 \xrightarrow{\Delta} \text{Mg(OH)}_2\downarrow + 2\text{CO}_2\uparrow$$
- **Permanent (Non-Carbonate) Hardness**: Caused by **chlorides and sulfates** of calcium, magnesium, iron, and aluminum ($\text{CaCl}_2, \text{CaSO}_4, \text{MgCl}_2, \text{MgSO}_4$). Cannot be removed by boiling; requires chemical softening.

### Degree of Hardness ($\text{CaCO}_3$ Equivalent) & Units
Hardness is always expressed in terms of **$\text{CaCO}_3$ equivalents** because $\text{CaCO}_3$ is insoluble and has a convenient molecular weight of **$100$** (equivalent weight = **$50$**):
$$\text{CaCO}_3\text{ equivalent} = \text{Mass of hardness-causing substance} \times \frac{100}{\text{Molecular Weight of substance}}$$

**Units of Hardness**:
$$1\text{ ppm} = 1\text{ mg/L} = 0.1^\circ\text{Fr (French)} = 0.07^\circ\text{Cl (Clarke)}$$
- $1^\circ\text{Fr} = 10\text{ ppm}$
- $1^\circ\text{Cl} = 14.3\text{ ppm}$

---

## 2. Determination of Hardness by EDTA (Complexometric) Method

**Principle**: **Ethylene Diamine Tetraacetic Acid (EDTA)** (used as its disodium salt $\text{Na}_2\text{H}_2\text{Y}$) forms stable $1:1$ colorless soluble complexes with $\text{Ca}^{2+}$ and $\text{Mg}^{2+}$ ions at **$\text{pH } 9\text{–}10$** (maintained by an $\text{NH}_4\text{Cl–NH}_4\text{OH}$ buffer).

**Indicator**: **Eriochrome Black-T (EBT)**.
1. When EBT is added to hard water at $\text{pH } 9\text{–}10$, it forms an unstable **wine-red** metal–EBT complex:
   $$\text{M}^{2+} + \text{EBT} \longrightarrow [\text{M–EBT}] \text{ (Wine Red)}$$
2. During titration with standard EDTA, EDTA displaces EBT from the metal ions to form a more stable colorless $[\text{M–EDTA}]$ complex.
3. At the **endpoint**, all $\text{M}^{2+}$ ions are complexed by EDTA, releasing free EBT indicator, which turns the solution **steel blue**:
   $$[\text{M–EBT}] \text{ (Wine Red)} + \text{EDTA} \longrightarrow [\text{M–EDTA}] \text{ (Colorless)} + \text{EBT} \text{ (Steel Blue)}$$

### Procedure & Calculations
- **Total Hardness**: Titrate $V\text{ mL}$ of raw water sample with $M$-molar EDTA $\to$ volume $V_1\text{ mL}$.
- **Permanent Hardness**: Boil a separate sample to precipitate temporary hardness, filter, and titrate $V\text{ mL}$ of filtrate with EDTA $\to$ volume $V_2\text{ mL}$.
- **Temporary Hardness** = $\text{Total Hardness} - \text{Permanent Hardness}$ (proportional to $V_1 - V_2$).
$$\text{Total Hardness (ppm)} = \frac{V_1 \times M_{\text{EDTA}} \times 100 \times 1000}{V_{\text{sample}}}$$

---

## 3. Municipal Water Supply & Purification

### Requisites of Drinking (Potable) Water
- Clear, colorless, odorless, and pleasant to taste.
- $\text{pH}$ between $6.5$ and $8.5$; $\text{TDS} < 500\text{ ppm}$; Total hardness $< 200\text{ ppm}$.
- Free from toxic heavy metals ($\text{Pb, As, Hg}$) and pathogenic microorganisms ($\text{E. coli} = 0 / 100\text{ mL}$).

### Stages of Purification
1. **Screening**: Removes large floating debris (leaves, plastics, twigs).
2. **Sedimentation**: Water is detained in settling tanks so heavy suspended particles settle by gravity.
   - *Sedimentation with Coagulation*: Fine colloidal particles are destabilized using coagulants like **Alum** ($\text{Al}_2(\text{SO}_4)_3$) or **Ferrous Sulfate** ($\text{FeSO}_4$), forming gelatinous flocs of $\text{Al(OH)}_3$ that trap colloids and settle rapidly.
3. **Filtration**: Water passes through sand/gravel beds (**Slow Sand Filters** or **Rapid Sand Filters**) to remove remaining fine flocs and ~98% of bacteria.
4. **Disinfection (Sterilization)**: Killing disease-causing pathogens using:
   - *Boiling*, *UV radiation*, *Ozonation* ($\text{O}_3$), *Bleaching powder* ($\text{CaOCl}_2$), *Chloramines* ($\text{NH}_2\text{Cl}$), or **Chlorination** ($\text{Cl}_2 + \text{H}_2\text{O} \to \text{HCl} + \text{HOCl}$; hypochlorous acid $\text{HOCl}$ is the active germicide).

### Breakpoint Chlorination
Adding chlorine just sufficient to oxidize organic matter, reducing agents ($\text{Fe}^{2+}, \text{H}_2\text{S}$), and ammonia/chloramines, leaving a slight **free residual chlorine** ($0.2\text{–}0.5\text{ ppm}$) for continued protection against re-contamination.
- **Curve Behavior**: Residual chlorine rises initially (chloramines form) $\to$ drops to a **minimum (breakpoint)** as chloramines and organics are oxidized $\to$ rises linearly afterwards as **free available chlorine** ($\text{HOCl}/\text{OCl}^-$).

---

## 4. Boiler Troubles & Internal Treatment

Using hard/impure water directly in steam boilers causes severe operational hazards:

### 1. Scale and Sludge Formation
- **Sludge**: Soft, loose, slimy precipitate formed inside the boiler (e.g., $\text{MgCO}_3, \text{MgCl}_2, \text{CaCl}_2$). Easily removed by blow-down.
- **Scale**: Hard, sticky, heat-insulating crust adhering strongly to inner boiler walls (caused by $\text{CaSO}_4$, $\text{Ca(OH)}_2$, $\text{Mg(OH)}_2$, and $\text{CaSiO}_3$/$\text{MgSiO}_3$).
- *Disadvantages*: **Wastage of fuel** (poor thermal conductivity), **overheating & bulging/bursting** of boiler plates, clogging of tubes.

**Internal Treatment Methods** (conditioning water *inside* the boiler):
- **Colloidal Conditioning**: Adding organic colloids (tannin, agar-agar) to coat scale crystals so they stay as loose sludge.
- **Phosphate Conditioning**: Adding sodium phosphates ($\text{Na}_3\text{PO}_4$) at $\text{pH } 9.5\text{–}10.5$ to precipitate $\text{Ca}^{2+}$ as soft, non-adherent calcium phosphate sludge:
  $$3\text{CaCl}_2 + 2\text{Na}_3\text{PO}_4 \longrightarrow \text{Ca}_3(\text{PO}_4)_2\downarrow + 6\text{NaCl}$$
- **Calgon Conditioning**: Adding **sodium hexametaphosphate** ($\text{Na}_2[\text{Na}_4(\text{PO}_3)_6]$) which complexes $\text{Ca}^{2+}$ into a soluble, harmless complex $[\text{Na}_2\text{Ca}_2(\text{PO}_3)_6]$.
- **Carbonate Conditioning**: Adding $\text{Na}_2\text{CO}_3$ in low-pressure boilers to precipitate $\text{CaSO}_4$ as loose $\text{CaCO}_3$.

### 2. Priming and Foaming
- **Priming**: Carryover of wet water droplets with steam (*wet steam*) due to high water level, sudden steam demand, or faulty boiler design.
- **Foaming**: Formation of persistent foam/bubbles on the water surface due to **oils, grease, and high dissolved solids**.
- *Prevention*: Maintain proper water level, install mechanical steam purifiers, remove oil with coagulants/anti-foaming agents (castor oil).

### 3. Boiler Corrosion
Decay of boiler steel due to chemical/electrochemical attack by:
- **Dissolved $\text{O}_2$**: Oxidizes iron to rust. *Removal*: Mechanical deaeration or adding **sodium sulfite ($\text{Na}_2\text{SO}_3$)** / **hydrazine ($\text{N}_2\text{H}_4$)**.
- **Dissolved $\text{CO}_2$**: Forms carbonic acid ($\text{H}_2\text{CO}_3$). *Removal*: Deaeration or adding $\text{NH}_4\text{OH}$.
- **Acids from Dissolved Salts**: $\text{MgCl}_2 + 2\text{H}_2\text{O} \to \text{Mg(OH)}_2 + 2\text{HCl}$ (hydrolysis generates corrosive $\text{HCl}$).

### 4. Caustic Embrittlement
**Intergranular cracking** of boiler metal at stressed areas (rivets, bends, joints) caused by high concentrations of **$\text{NaOH}$** (from hydrolysis of residual $\text{Na}_2\text{CO}_3$: $\text{Na}_2\text{CO}_3 + \text{H}_2\text{O} \to 2\text{NaOH} + \text{CO}_2$). Concentrated $\text{NaOH}$ reacts with iron to form sodium ferroate ($\text{Na}_2\text{FeO}_2$), making steel brittle.
- *Prevention*: Replace $\text{Na}_2\text{CO}_3$ with **sodium phosphate** for internal treatment; add **sodium sulfate ($\text{Na}_2\text{SO}_4$)** or **tannin/lignin** to block hairline cracks.

---

## 5. Water Softening Processes

### A. Lime-Soda Process
Chemically converts soluble $\text{Ca}^{2+}$ and $\text{Mg}^{2+}$ salts into insoluble precipitates ($\text{CaCO}_3$ and $\text{Mg(OH)}_2$) using **Slaked Lime ($\text{Ca(OH)}_2$)** and **Soda Ash ($\text{Na}_2\text{CO}_3$)**.
- **Cold Lime-Soda**: Operated at room temperature with a coagulant (Alum/$\text{NaAlO}_2$); residual hardness $\approx 50\text{–}60\text{ ppm}$.
- **Hot Lime-Soda**: Operated at $94^\circ\text{–}100^\circ\text{C}$; faster reaction, no coagulant needed, removes dissolved gases; residual hardness $\approx 15\text{–}30\text{ ppm}$.

**Stoichiometric Formulas** (all quantities in **$\text{CaCO}_3$ equivalents** in $\text{mg/L}$ or $\text{ppm}$, for $V\text{ Liters}$ of water):
$$\text{Lime required (kg)} = \frac{74}{100} \left[\text{Temp Ca}^{2+} + 2(\text{Temp Mg}^{2+}) + \text{Perm Mg}^{2+} + \text{CO}_2 + \text{H}^+ + \text{HCO}_3^- + \text{Fe}^{2+}/\text{Al}^{3+} - \text{NaAlO}_2\right] \times \frac{V}{10^6}$$
$$\text{Soda required (kg)} = \frac{106}{100} \left[\text{Perm Ca}^{2+} + \text{Perm Mg}^{2+} + \text{H}^+ + \text{Fe}^{2+}/\text{Al}^{3+} - \text{HCO}_3^-\right] \times \frac{V}{10^6}$$

### B. Zeolite (Permutit) Process
Uses **Sodium Zeolite ($\text{Na}_2\text{O}\cdot\text{Al}_2\text{O}_3\cdot x\text{SiO}_2\cdot y\text{H}_2\text{O}$, written $\text{Na}_2\text{Ze}$)** to exchange $\text{Na}^+$ ions for $\text{Ca}^{2+}$ and $\text{Mg}^{2+}$:
$$\text{Na}_2\text{Ze} + \text{Ca(HCO}_3)_2 \longrightarrow \text{CaZe} + 2\text{NaHCO}_3$$
$$\text{Na}_2\text{Ze} + \text{MgSO}_4 \longrightarrow \text{MgZe} + \text{Na}_2\text{SO}_4$$
- **Regeneration**: Exhausted $\text{CaZe}/\text{MgZe}$ bed is regenerated with **$10\%$ brine ($\text{NaCl}$) solution**:
  $$\text{CaZe} + 2\text{NaCl} \longrightarrow \text{Na}_2\text{Ze} + \text{CaCl}_2$$
- *Advantages*: Residual hardness $< 10\text{ ppm}$, compact, no sludge.
- *Limitations*: Does **not** remove anions ($\text{HCO}_3^-, \text{Cl}^-, \text{SO}_4^{2-}$) or acidic/turbid water; increases $\text{Na}^+$ content (risk of caustic embrittlement in high-pressure boilers).

### C. Demineralization (Ion-Exchange) Process
Removes **all cations and anions** to produce ultra-pure deionized water (hardness $< 2\text{ ppm}$), ideal for high-pressure boilers:
1. **Cation Exchanger ($\text{RH}_2$)** (acidic resin): Exchanges all cations for $\text{H}^+$:
   $$\text{RH}_2 + \text{CaCl}_2 \longrightarrow \text{RCa} + 2\text{HCl}$$
2. **Anion Exchanger ($\text{R'(OH)}_2$)** (basic resin): Exchanges all anions ($\text{Cl}^-, \text{SO}_4^{2-}$) for $\text{OH}^-$:
   $$\text{R'(OH)}_2 + 2\text{HCl} \longrightarrow \text{R'Cl}_2 + 2\text{H}_2\text{O}$$
3. **Degasifier**: Removes dissolved $\text{CO}_2$ under vacuum/spray.
- **Regeneration**: Cation resin with **dil. $\text{HCl}$ or $\text{H}_2\text{SO}_4$**; Anion resin with **dil. $\text{NaOH}$**.

---

## 6. Solved Numerical Problems

### Numerical 1: Hardness Calculation
*A water sample contains $\text{Ca(HCO}_3)_2 = 16.2\text{ mg/L}$, $\text{Mg(HCO}_3)_2 = 7.3\text{ mg/L}$, $\text{CaSO}_4 = 13.6\text{ mg/L}$, and $\text{MgCl}_2 = 9.5\text{ mg/L}$. Calculate temporary and permanent hardness.*

- $\text{Ca(HCO}_3)_2$ (MW $162$): $16.2 \times \frac{100}{162} = 10\text{ ppm}$
- $\text{Mg(HCO}_3)_2$ (MW $146$): $7.3 \times \frac{100}{146} = 5\text{ ppm}$
- $\text{CaSO}_4$ (MW $136$): $13.6 \times \frac{100}{136} = 10\text{ ppm}$
- $\text{MgCl}_2$ (MW $95$): $9.5 \times \frac{100}{95} = 10\text{ ppm}$
- **Temporary Hardness** = $10 + 5 = \mathbf{15\text{ ppm}}$
- **Permanent Hardness** = $10 + 10 = \mathbf{20\text{ ppm}}$
- **Total Hardness** = $15 + 20 = \mathbf{35\text{ ppm}}$

### Numerical 2: EDTA Method
*$50\text{ mL}$ of hard water required $20\text{ mL}$ of $0.01\text{ M}$ EDTA. After boiling, $50\text{ mL}$ required $12\text{ mL}$ of $0.01\text{ M}$ EDTA. Find total, permanent, and temporary hardness.*
- $\text{Total Hardness} = \frac{20 \times 0.01 \times 100 \times 1000}{50} = \mathbf{400\text{ ppm}}$
- $\text{Permanent Hardness} = \frac{12 \times 0.01 \times 100 \times 1000}{50} = \mathbf{240\text{ ppm}}$
- $\text{Temporary Hardness} = 400 - 240 = \mathbf{160\text{ ppm}}$

### Numerical 3: Lime-Soda Process
*Calculate lime and soda required for $10,000\text{ L}$ of water containing $\text{Ca(HCO}_3)_2 = 40.5\text{ ppm}$, $\text{Mg(HCO}_3)_2 = 36.5\text{ ppm}$, $\text{MgSO}_4 = 30\text{ ppm}$, $\text{CaSO}_4 = 34\text{ ppm}$.*
- Convert to $\text{CaCO}_3$ equivalents:
  - $\text{Temp Ca}^{2+} = 40.5 \times \frac{100}{162} = 25\text{ ppm}$
  - $\text{Temp Mg}^{2+} = 36.5 \times \frac{100}{146} = 25\text{ ppm}$
  - $\text{Perm Mg}^{2+} = 30 \times \frac{100}{120} = 25\text{ ppm}$
  - $\text{Perm Ca}^{2+} = 34 \times \frac{100}{136} = 25\text{ ppm}$
- $\text{Lime} = \frac{74}{100} [25 + 2(25) + 25] \times \frac{10000}{10^6} = 0.74 \times 100 \times 0.01 = \mathbf{0.74\text{ kg}}$
- $\text{Soda} = \frac{106}{100} [25 + 25] \times \frac{10000}{10^6} = 1.06 \times 50 \times 0.01 = \mathbf{0.53\text{ kg}}$

### Numerical 4: Zeolite Process
*A zeolite softener was exhausted after softening $20,000\text{ L}$ of hard water and required $150\text{ L}$ of $\text{NaCl}$ solution containing $50\text{ g/L}$ of $\text{NaCl}$ for regeneration. Find the hardness of water.*
- Total $\text{NaCl}$ used = $150 \times 50 = 7500\text{ g}$
- $\text{CaCO}_3$ equivalent of $\text{NaCl}$ (EW $58.5$): $7500 \times \frac{50}{58.5} = 6410.26\text{ g} = 6.41 \times 10^6\text{ mg}$
- $\text{Hardness} = \frac{6.41 \times 10^6\text{ mg}}{20,000\text{ L}} = \mathbf{320.5\text{ ppm}}$

---

## Quick Exam Revision Checklist

- **Hardness**: $\text{CaCO}_3$ eq $= \text{mass} \times \frac{100}{\text{MW}}$; $1\text{ ppm} = 1\text{ mg/L} = 0.1^\circ\text{Fr} = 0.07^\circ\text{Cl}$.
- **EDTA**: $\text{pH } 9\text{–}10$ ($\text{NH}_4\text{Cl–NH}_4\text{OH}$ buffer), **EBT indicator** (Wine Red $\to$ Steel Blue).
- **Boiler Troubles**: Scale vs Sludge; Phosphate & Calgon conditioning; Priming vs Foaming; Caustic Embrittlement ($\text{NaOH}$).
- **Softening**: **Lime-Soda** ($74/100$ & $106/100$); **Zeolite** (regenerated by $10\%\ \text{NaCl}$); **Ion-Exchange** (regenerated by $\text{HCl/H}_2\text{SO}_4$ and $\text{NaOH}$).
