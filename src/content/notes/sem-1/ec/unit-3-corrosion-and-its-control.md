---
title: "Unit 3: Corrosion and its Control"
subject: "EC"
semester: 1
year: 1
unitNumber: 3
description: "Complete RTU 1st Year (1FY2-03/2FY2-03) Engineering Chemistry Unit 3 notes: Definition & Significance of Corrosion, Dry (Chemical) vs Wet (Electrochemical) Corrosion Mechanisms, Galvanic, Concentration & Pitting Corrosion, Galvanization vs Tinning, Cathodic Protection (Sacrificial Anode & Impressed Current), and Design Modifications."
topics:
  - "Definition & Significance of Corrosion"
  - "Chemical (Dry) Corrosion & Pilling-Bedworth Rule"
  - "Electrochemical (Wet) Corrosion Mechanism"
  - "Galvanic, Concentration & Pitting Corrosion"
  - "Protective Coatings: Galvanization & Tinning"
  - "Cathodic Protection & Design Modifications"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Definition & Significance of Corrosion

**Corrosion** is the gradual destruction or deterioration of a metal (or alloy) from its surface inward due to unwanted chemical or electrochemical reaction with its environment. (Example: *Rusting of iron* to reddish-brown hydrated ferric oxide $\text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O}$; *green patina* on copper.)

### Significance (Why Control Matters)
- **Economic Loss**: Billions lost annually in replacing corroded bridges, pipelines, ships, and machinery.
- **Safety Hazards**: Structural failures in boilers, pressure vessels, aircraft, and bridges.
- **Loss of Efficiency & Contamination**: Clogged heat-exchanger tubes, leaking chemical/oil pipelines, and product contamination.

---

## 2. Mechanism of Chemical (Dry) Corrosion

**Dry Corrosion** occurs by direct chemical attack of dry atmospheric gases ($\text{O}_2, \text{SO}_2, \text{CO}_2, \text{Cl}_2, \text{H}_2\text{S}$) on a metal surface in the **absence of moisture**.

### A. Oxidation Corrosion (Most Common)
$$2\text{M} \longrightarrow 2\text{M}^{n+} + 2ne^- \quad (\text{Oxidation at metal/oxide interface})$$
$$\frac{n}{2}\text{O}_2 + 2ne^- \longrightarrow n\text{O}^{2-} \quad (\text{Reduction at oxide/gas interface})$$
$$2\text{M} + \frac{n}{2}\text{O}_2 \longrightarrow \text{M}_2\text{O}_n \quad (\text{Metal oxide scale})$$

**Nature of the Oxide Film — Pilling–Bedworth Rule**:
$$\text{Pilling-Bedworth Ratio} = \frac{\text{Volume of metal oxide formed}}{\text{Volume of metal consumed}}$$
1. **Porous / Non-Protective Film** ($\text{Ratio} < 1$): Film is smaller than the metal consumed $\to$ cracks/pores form, allowing continuous $\text{O}_2$ penetration and rapid corrosion (e.g., $\text{Na, K, Mg, Ca}$).
2. **Non-Porous / Protective Film** ($\text{Ratio} \ge 1$): Film adheres tightly and blocks further oxidation (e.g., $\text{Al}_2\text{O}_3$ on Al, $\text{Cr}_2\text{O}_3$ on Cr, Cu). *(If ratio is much $> 2\text{-}3$, internal stress causes flaking.)*
3. **Volatile Oxide Film**: Oxide evaporates immediately, exposing fresh metal (e.g., $\text{MoO}_3$).
4. **Unstable Oxide Film**: Decomposes back to metal + $\text{O}_2$, so no corrosion occurs (e.g., noble metals $\text{Ag, Au, Pt}$).

### B. Corrosion by Other Gases & Liquid Metals
- **Other Gases**: $\text{Cl}_2$ attacks $\text{Sn}$ (forming volatile $\text{SnCl}_4$) vs. $\text{Ag}$ (forming protective $\text{AgCl}$); $\text{H}_2\text{S}$ attacks steel at high temperatures (**hydrogen embrittlement**).
- **Liquid Metal Corrosion**: Dissolution or internal penetration of solid metal by flowing liquid metal (e.g., liquid sodium/mercury in nuclear reactors).

---

## 3. Mechanism of Electrochemical (Wet) Corrosion

**Wet Corrosion** occurs when a conducting liquid (moisture/electrolyte) is in contact with a metal, or when two dissimilar metals are immersed in an electrolyte. Separate **anodic** and **cathodic** areas form:

- **At Anode (Oxidation — Metal Dissolves)**:
  $$\text{M} \longrightarrow \text{M}^{n+} + ne^-$$
- **At Cathode (Reduction — Two Mechanisms)**:

#### 1. Hydrogen Evolution Mechanism (Acidic Environment, Absence of $\text{O}_2$)
$$2\text{H}^+ + 2e^- \longrightarrow \text{H}_2\uparrow$$
*(Here, the **anodic area is large** and the **cathodic area is small**.)*

#### 2. Oxygen Absorption Mechanism (Neutral / Slightly Alkaline Environment with Dissolved $\text{O}_2$)
Example: **Rusting of Iron** in neutral water/moist air:
- **Anode**: $\text{Fe} \longrightarrow \text{Fe}^{2+} + 2e^-$
- **Cathode**: $\frac{1}{2}\text{O}_2 + \text{H}_2\text{O} + 2e^- \longrightarrow 2\text{OH}^-$
- **Overall**: $\text{Fe}^{2+} + 2\text{OH}^- \longrightarrow \text{Fe(OH)}_2 \xrightarrow{\text{excess O}_2, \text{H}_2\text{O}} \text{Fe}_2\text{O}_3\cdot x\text{H}_2\text{O (Rust)}$
*(Here, the **anodic area is small** and the **cathodic area is large**.)*

---

## 4. Types of Electrochemical Corrosion

### 1. Galvanic Corrosion
Occurs when **two dissimilar metals** are electrically connected and exposed to an electrolyte.
- The metal with the **lower reduction potential (more active)** acts as the **anode** and corrodes; the nobler metal acts as the **cathode** and is protected.
- *Example*: A **copper** rivet in a **steel (iron)** plate $\to$ iron (anode) corrodes rapidly; a **zinc** bolt in a **copper** plate $\to$ zinc corrodes.

### 2. Concentration Cell (Differential Aeration) Corrosion
Occurs when a **single metal** is exposed to different concentrations of oxygen or electrolyte:
- **Rule**: The **poorly oxygenated (less aerated) area becomes the Anode** and corrodes; the well-oxygenated area becomes the Cathode.
- *Examples*:
  - **Waterline Corrosion**: Steel tank partially filled with water corrodes just below the waterline (less $\text{O}_2$).
  - **Crevice Corrosion**: Dirt/bolt heads/washers trap stagnant, oxygen-depleted water, causing rapid corrosion underneath.
  - **Underground Pipelines**: Portion passing through dense clay (low $\text{O}_2$) corrodes faster than portion in loose sand (high $\text{O}_2$).

### 3. Pitting Corrosion
A **localized, accelerated attack** resulting in small, deep holes (**pits**) while the rest of the surface remains intact.
- Caused by localized breakdown of a protective passive oxide film (e.g., by **$\text{Cl}^-$ ions** on stainless steel or aluminum, or under sand/scale deposits).
- Forms a **very small anode (pit)** surrounded by a **very large cathode**, leading to rapid perforation.

---

## 5. Protection from Corrosion

### A. Protective Metallic Coatings: Galvanization vs. Tinning

| Feature | Galvanization | Tinning |
| :--- | :--- | :--- |
| **Coating Metal** | **Zinc ($\text{Zn}$)** on iron/steel | **Tin ($\text{Sn}$)** on iron/steel |
| **Nature of Coating** | **Anodic coating** ($\text{Zn}$ is more active than $\text{Fe}$) | **Cathodic coating** ($\text{Sn}$ is nobler than $\text{Fe}$) |
| **If Coating is Scratched** | **$\text{Zn}$ corrodes sacrificially**; iron remains protected! | **Iron becomes anode** and corrodes **faster** than bare iron! |
| **Toxicity** | Toxic with acidic foods | **Non-toxic** |
| **Applications** | Roofing sheets, buckets, wires, pipes, nuts/bolts | Food/beverage cans, milk containers, cooking utensils |

*Process*: Clean iron by **pickling** (dil. $\text{H}_2\text{SO}_4$) $\to$ dip in molten $\text{Zn}$ ($425^\circ\text{-}430^\circ\text{C}$) or molten $\text{Sn}$ ($240^\circ\text{C}$) with $\text{ZnCl}_2$ flux $\to$ pass through rollers.

---

### B. Cathodic Protection
Forces the entire metallic structure to behave as a **cathode** so it cannot oxidize/corrode:

1. **Sacrificial Anode Protection**:
   - The protected metal (e.g., underground steel pipeline, ship hull, boiler) is connected by an insulated wire to a more active metal (**$\text{Mg, Zn, or Al}$**).
   - The active metal acts as a **sacrificial anode** and corrodes away, supplying electrons to keep the main structure cathodic. Replaced periodically.
2. **Impressed Current Cathodic Protection (ICCP)**:
   - An external **DC power supply** is connected with its negative terminal to the structure (making it cathodic) and its positive terminal to an **inert anode** (graphite, high-silicon iron, platinum) buried in coke breeze backfill. Used for long pipelines and offshore platforms.

---

### C. Modifications in Design
1. **Avoid Galvanic Couples**: Use the same metal, or insert **insulating gaskets/washers** between dissimilar metals.
2. **Area Ratio Rule**: If dissimilar metals must be joined, keep the **anodic area very large** and **cathodic area very small** (never use small steel rivets in large copper sheets).
3. **Avoid Crevices & Sharp Corners**: Use **butt-welding** instead of lap joints or riveted joints; ensure complete drainage of liquids.
4. **Uniform Stress**: Anneal cold-worked parts to prevent stress corrosion.

---

## Quick Exam Revision Checklist

- **Dry Corrosion**: Direct gas attack; **Pilling–Bedworth Rule** ($<1$ porous, $\ge 1$ protective).
- **Wet Corrosion**: Hydrogen evolution (acidic, no $\text{O}_2$) vs Oxygen absorption (neutral/alkaline, rusting of Fe).
- **Differential Aeration**: **Less oxygenated region = Anode** (corrodes).
- **Galvanization ($\text{Zn}$)** = anodic, protects even when scratched; **Tinning ($\text{Sn}$)** = cathodic, non-toxic, rusts faster if scratched.
- **Cathodic Protection**: **Sacrificial anode** ($\text{Mg, Zn, Al}$) vs **Impressed current** (DC + inert anode).
