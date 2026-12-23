---
title: "Unit 5: Primary Manufacturing Processes"
subject: "BME"
semester: 1
year: 1
unitNumber: 5
description: "Complete RTU 1st Year (1FY3-07/2FY3-07) BME Unit 5 notes: Metal Casting Process (Patterns, Allowances, Molding, Cupola & Electric Furnaces), Metal Forming Processes (Forging, Rolling, Extrusion, Drawing), and Metal Joining Processes (Welding, Gas Cutting, Brazing, Soldering)."
topics:
  - "Metal Casting: Patterns, Molding & Furnaces"
  - "Metal Forming: Forging, Rolling, Extrusion & Drawing"
  - "Metal Joining: Welding & Gas Cutting"
  - "Brazing & Soldering"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Metal Casting Process

**Casting** is a primary manufacturing process in which molten metal is poured into a **mold cavity** of the desired shape, allowed to solidify, and then removed (shakeout) and cleaned (fettling). It is ideal for complex shapes, hollow parts, and very large components (engine blocks, machine beds, pump casings).

### A. Patterns & Pattern Allowances
A **Pattern** is a physical replica of the object to be cast, slightly modified in dimensions to compensate for casting allowances.
- **Common Materials**: Wood (teak, pine — cheap, easy to shape), Metal (cast iron, aluminum — durable for mass production), Plastic, Wax (investment casting).
- **Types of Patterns**: Single-piece (solid), Split (two-piece — cope & drag), Match-plate (mass production), Loose-piece, Cope & Drag, Sweep pattern (symmetrical circular shapes).
- **Pattern Allowances**:
  1. **Shrinkage (Contraction) Allowance**: Compensates for metal shrinkage during cooling/solidification (positive allowance).
  2. **Draft (Taper) Allowance**: Slight taper ($1^\circ\text{–}3^\circ$) on vertical faces for easy pattern withdrawal without damaging the sand mold.
  3. **Machining (Finish) Allowance**: Extra material ($1.5\text{–}6\text{ mm}$) left on surfaces requiring post-casting machining.
  4. **Distortion (Camber) Allowance**: Intentional opposite bend for U/V/T-shaped castings prone to warping.
  5. **Shake (Rapping) Allowance**: Negative allowance to account for mold cavity enlargement when rapping the pattern loose.

### B. Molding & Gating System
- **Molding Sand**: Consists of **Silica sand** ($80\text{–}85\%$), **Clay/Bentonite binder** ($8\text{–}12\%$), **Moisture** ($3\text{–}6\%$), and additives (coal dust, wood flour).
- **Key Properties of Molding Sand**: *Permeability* (allows gases/steam to escape), *Cohesiveness/Strength*, *Refractoriness* (withstands molten metal heat), *Collapsibility* (breaks down during solidification shrinkage).
- **Mold Parts**: **Cope** (top flask), **Drag** (bottom flask), **Core** (sand insert forming hollow cavities), **Gating System** (*Pouring basin $\to$ Sprue $\to$ Runner $\to$ Gate*), and **Riser** (reservoir feeding molten metal to compensate for liquid shrinkage).

### C. Melting Furnaces

| Furnace | Fuel / Heat Source | Primary Metal Melted | Key Features |
| :--- | :--- | :--- | :--- |
| **Cupola Furnace** | **Coke** (with air blast) | **Cast Iron** | Vertical cylindrical shaft; charged with alternate layers of pig iron/scrap, coke, and limestone (flux). |
| **Crucible Furnace** | Oil, gas, or coke | **Non-ferrous metals** (Al, Cu, brass, bronze) | Metal melted inside a refractory crucible (pit or tilting type); clean, small batches. |
| **Electric Arc Furnace (EAF)** | High-current **electric arc** via graphite electrodes | **Steel** & alloy steels | Very high temperatures, precise composition control, large capacity. |
| **Induction Furnace** | **Electromagnetic induction** (eddy currents) | Cast iron, steel, non-ferrous alloys | Rapid melting, zero fuel contamination, high purity, stir-mixing action. |

---

## 2. Metal Forming Processes

**Metal Forming** shapes solid metal by **plastic deformation** under compressive or tensile forces.
- **Hot Working** (*above recrystallization temperature*): Lowers flow stress, refines grain structure, no strain hardening, poorer surface finish/tolerance due to scaling.
- **Cold Working** (*below recrystallization temperature*): Increases strength/hardness (**strain hardening**), excellent surface finish and dimensional accuracy, requires higher forces.

### Four Major Forming Processes

1. **Forging**:
   - Shaping metal by localized **compressive forces** (hammering or pressing).
   - *Types*: **Open-die (Smith) forging** (flat dies, large shafts), **Closed-die / Impression-die forging** (metal fills shaped die cavities — crankshafts, connecting rods, spanners), **Drop forging**, **Press forging**.
   - *Advantage*: Aligns grain flow along part contours, giving superior mechanical strength and toughness.
2. **Rolling**:
   - Passing metal stock between **two or more rotating rolls** to reduce thickness or form structural cross-sections.
   - *Types*: Two-high, Three-high, Four-high (backup rolls prevent deflection), Cluster mill.
   - *Products*: Sheets, plates, foils, bars, rails, and I-beams.
3. **Extrusion**:
   - Forcing a heated billet inside a container through a **shaped die opening** under high compressive ram pressure (like squeezing toothpaste).
   - *Types*: **Direct (Forward) extrusion**, **Indirect (Backward) extrusion**, **Impact extrusion** (collapsible tubes, cans).
   - *Products*: Seamless pipes/tubes, aluminum window frames, complex constant-cross-section profiles.
4. **Drawing**:
   - **Pulling** a rod, wire, or tube through a tapered die under **tensile force** (unlike extrusion, which pushes).
   - *Types*: **Wire drawing** (electrical wires), **Tube drawing**, and **Deep drawing** (sheet metal formed into cups, sinks, beverage cans using a punch and die).

---

## 3. Metal Joining Processes

### A. Welding
**Welding** produces a **permanent, metallurgical bond** between two metal parts by applying heat, pressure, or both, with or without a filler metal.

1. **Arc Welding**: Uses an electric arc ($5000^\circ\text{C+}$) between an electrode and workpiece.
   - *SMAW (Shielded Metal Arc / Stick Welding)*: Consumable flux-coated electrode; versatile, low cost.
   - *TIG (GTAW)*: Non-consumable **tungsten electrode** + inert gas (Argon/Helium); very clean, precision welds (stainless steel, aluminum).
   - *MIG (GMAW)*: Continuous consumable wire spool + shielding gas; fast, semi/fully automatic.
2. **Gas Welding (Oxy-Acetylene)**:
   - Burns oxygen ($\text{O}_2$) and acetylene ($\text{C}_2\text{H}_2$) at $\sim 3200^\circ\text{C}$.
   - *Three Flames*: **Neutral** ($1:1$ — most steels), **Carburizing** (excess $\text{C}_2\text{H}_2$ — high-carbon steel, hard-facing), **Oxidizing** (excess $\text{O}_2$ — brass/bronze).
3. **Resistance Welding**:
   - Uses electrical resistance heat ($H = I^2 R t$) + mechanical pressure; no filler or flux needed.
   - *Types*: **Spot welding** (car bodies, sheet metal), **Seam welding** (leak-proof fuel tanks), **Projection welding**.

### B. Gas Cutting (Oxy-Fuel Cutting)
- Used to cut mild/low-carbon steel plates rapidly.
- **Principle**: A preheating oxy-acetylene flame heats the steel spot to its ignition temperature ($\sim 870^\circ\text{C}$). A high-pressure **pure oxygen jet** is then released, rapidly oxidizing iron into molten iron oxide slag ($\text{Fe}_3\text{O}_4$) and blowing it out of the kerf. *(Not suitable for stainless steel or cast iron due to refractory oxides.)*

### C. Brazing & Soldering
Both join metals using a **non-ferrous filler metal** with a melting point **lower than the base metals** (base metals do NOT melt); filler is drawn into the tight joint gap by **capillary action**.

- **Brazing**: Filler metal (**spelter**, e.g., copper-zinc/silver alloy) melts **above $450^\circ\text{C}$**. Uses **borax** flux. Produces strong joints (bicycle frames, carbide tool tips, HVAC pipes).
- **Soldering**: Filler metal (**solder**, e.g., tin-lead or lead-free Sn-Ag-Cu) melts **below $450^\circ\text{C}$**. Uses **rosin/zinc chloride** flux. Used in **electronics/PCBs**, electrical wiring, and light sheet metal.

### Welding vs. Brazing vs. Soldering

| Feature | Welding | Brazing | Soldering |
| :--- | :--- | :--- | :--- |
| **Base Metal Melting** | **Yes** (melts & fuses) | No | No |
| **Filler Melting Temp.** | Same as base metal | **$> 450^\circ\text{C}$** (below base metal) | **$< 450^\circ\text{C}$** |
| **Joint Strength** | **Highest** (strong as base metal) | Moderate to high | Low (mechanical/electrical) |
| **Flux Used** | Electrode coating / inert gas | Borax | Rosin, $\text{ZnCl}_2$ |
| **Thermal Distortion** | High | Low | Minimal |

---

## Quick Exam Revision Checklist

- **Casting**: Pattern allowances (Shrinkage, Draft, Machining, Distortion, Shake); Sand properties (Permeability, Refractoriness, Collapsibility); **Cupola furnace** for cast iron, **EAF/Induction** for steel.
- **Forming**: **Forging** (compressive hammering/pressing), **Rolling** (rotating rolls), **Extrusion** (pushing through die), **Drawing** (pulling through die).
- **Joining**: **SMAW/TIG/MIG**, **Oxy-acetylene flames** (Neutral, Carburizing, Oxidizing), **Resistance** ($H = I^2 R t$), **Gas cutting** (oxidation via $\text{O}_2$ jet), **Brazing ($>450^\circ\text{C}$)** vs **Soldering ($<450^\circ\text{C}$)**.
