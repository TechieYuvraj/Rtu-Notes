---
title: "Unit 2: Pumps and IC Engines"
subject: "BME"
semester: 1
year: 1
unitNumber: 2
description: "Complete RTU 1st Year (1FY3-07/2FY3-07) BME Unit 2 notes: Working and Applications of Reciprocating and Centrifugal Pumps, Introduction & Classification of IC Engines, Main Components of IC Engines, and Working of 4-Stroke & 2-Stroke SI/CI Engines."
topics:
  - "Reciprocating Pumps: Working & Applications"
  - "Centrifugal Pumps: Working & Applications"
  - "Introduction & Classification of IC Engines"
  - "Main Components of IC Engines"
  - "Working of 4-Stroke & 2-Stroke IC Engines"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Pumps

A **Pump** is a hydraulic machine that converts **mechanical energy** (from an electric motor or engine) into **hydraulic energy** (pressure and kinetic energy) to lift or transfer liquids from a lower level to a higher level or against pressure.

Pumps are broadly classified into:
1. **Positive Displacement Pumps** (e.g., *Reciprocating Pump*, Gear Pump): Trap a fixed volume of fluid and force it into the discharge pipe.
2. **Rotodynamic Pumps** (e.g., *Centrifugal Pump*): Impart kinetic energy to the fluid via a rotating impeller and convert it into pressure energy.

---

### A. Reciprocating Pump
A **Reciprocating Pump** displaces liquid positively using a piston/plunger moving to and fro inside a cylinder.

- **Main Parts**: Cylinder, piston/plunger, connecting rod & crank mechanism, suction pipe with foot valve, delivery pipe, suction valve, and delivery valve (one-way non-return valves).
- **Working (Single-Acting)**:
  1. **Suction Stroke**: As the crank rotates from $0^\circ$ to $180^\circ$, the piston moves outward, creating a partial vacuum inside the cylinder. Atmospheric pressure forces liquid from the sump up the suction pipe, opening the **suction valve** (delivery valve stays closed).
  2. **Delivery Stroke**: As the crank rotates from $180^\circ$ to $360^\circ$, the piston moves inward, compressing the liquid. The suction valve closes, the **delivery valve** opens, and liquid is forced out under high pressure.
- **Double-Acting Reciprocating Pump**: Liquid acts on **both sides** of the piston, giving two suction and two delivery strokes per crank revolution (smoother discharge).
- **Air Vessels**: Closed chambers fitted on suction and delivery pipes near the cylinder to dampen discharge fluctuations and reduce acceleration head losses.
- **Applications**: High-pressure boiler feedwater, oil drilling mud pumps, hydraulic jacks, chemical dosing, car washing, and small-discharge high-head applications.

---

### B. Centrifugal Pump
A **Centrifugal Pump** raises liquid from a lower level to a higher level by centrifugal action.

- **Main Parts**:
  - **Impeller**: Rotating wheel with backward-curved vanes mounted on a shaft.
  - **Casing**: Airtight spiral (**volute**) or **diffuser** passage surrounding the impeller that gradually increases in area to convert high kinetic energy into pressure energy.
  - **Suction Pipe with Foot Valve & Strainer**: Strainer prevents debris entry; foot valve (non-return valve) retains water in the pump during **priming**.
  - **Delivery Pipe with Regulating Valve**: Controls discharge flow.
- **Working Principle**:
  1. **Priming**: Before starting, the casing and suction pipe are completely filled with liquid to expel air (otherwise air cannot generate sufficient centrifugal head).
  2. **Rotation & Suction**: The electric motor rotates the impeller at high speed, creating a **forced vortex**. Centrifugal force throws liquid radially outward from the eye of the impeller to the casing, creating a **low-pressure zone (vacuum)** at the eye.
  3. **Discharge**: Atmospheric pressure pushes sump liquid into the impeller eye continuously, while high-velocity liquid enters the diverging volute casing where velocity drops and **pressure increases**, pushing liquid up the delivery pipe.
- **Applications**: Domestic water supply, agricultural irrigation, municipal sewage pumping, fire-fighting systems, cooling water circulation in power plants, and chemical/food industries.

### Reciprocating vs. Centrifugal Pump

| Feature | Reciprocating Pump | Centrifugal Pump |
| :--- | :--- | :--- |
| **Working Principle** | Positive displacement (piston/plunger) | Centrifugal force (rotating impeller) |
| **Discharge** | Pulsating (needs air vessels), **low discharge** | Continuous & smooth, **high discharge** |
| **Head / Pressure** | Suitable for **very high heads** | Low to medium heads (multi-stage for high head) |
| **Priming** | Not required (self-priming) | **Mandatory** before starting |
| **Floor Space & Cost** | Large space, heavy, high initial & maintenance cost | Compact, lightweight, low initial & maintenance cost |
| **Fluid Handling** | Only clean fluids (valves wear with slurry) | Can handle muddy/viscous fluids & slurries |

---

## 2. Introduction & Classification of IC Engines

An **Internal Combustion (IC) Engine** is a heat engine in which **combustion of fuel takes place inside the engine cylinder** itself (unlike External Combustion engines such as steam engines/turbines where fuel burns outside in a boiler).

### Classification of IC Engines

| Basis of Classification | Types |
| :--- | :--- |
| **1. Thermodynamic Cycle** | **Otto Cycle** (Spark Ignition), **Diesel Cycle** (Compression Ignition), **Dual Cycle** (Semi-diesel) |
| **2. Number of Strokes per Cycle** | **4-Stroke Engine** (1 power stroke per 2 crankshaft revolutions) vs. **2-Stroke Engine** (1 power stroke per 1 revolution) |
| **3. Fuel Used** | Petrol (Gasoline), Diesel, Gas (CNG/LPG), Dual-fuel / Biofuel |
| **4. Method of Ignition** | **Spark Ignition (SI)** (uses spark plug) vs. **Compression Ignition (CI)** (auto-ignition due to high compression temperature) |
| **5. Cooling System** | Air-cooled (fins, e.g., motorcycles) vs. Water/Liquid-cooled (radiator & water jacket, e.g., cars/trucks) |
| **6. Number & Arrangement of Cylinders** | Single-cylinder vs. Multi-cylinder (Inline, V-type, Opposed/Boxer, Radial) |

---

## 3. Main Components of an IC Engine

1. **Cylinder & Cylinder Block**: Cylindrical chamber in which the piston reciprocates and combustion occurs.
2. **Cylinder Head**: Covers the top of the cylinder; houses **inlet/exhaust valves**, **spark plug** (SI) or **fuel injector** (CI), and combustion chamber.
3. **Piston**: Cylindrical moving component that transmits gas pressure force to the connecting rod.
4. **Piston Rings**:
   - *Compression Rings* (top): Seal the clearance between piston and cylinder wall to prevent gas leakage.
   - *Oil Control Ring* (bottom): Scrapes excess lubricating oil back to the sump.
5. **Connecting Rod**: Links the piston (via **gudgeon/wrist pin**) to the crankshaft (via **crankpin**), converting reciprocating motion into rotary motion.
6. **Crankshaft**: Main rotating shaft that converts reciprocating piston force into useful rotational torque.
7. **Crankcase**: Lower housing enclosing the crankshaft and serving as the lubricating oil sump.
8. **Flywheel**: Heavy rotating wheel mounted on the crankshaft; stores energy during the power stroke and releases it during idle strokes to minimize speed fluctuations.
9. **Valves & Camshaft**: Poppet **inlet and exhaust valves** opened/closed at precise timings by a **camshaft** driven at **half the crankshaft speed** in 4-stroke engines.
10. **Fuel & Ignition Parts**:
    - *SI Engine*: **Carburetor** (or MPFI fuel injector) + **Spark Plug**.
    - *CI Engine*: **Fuel Injection Pump + Fuel Injector** (atomizes diesel at high pressure).

---

## 4. Working of IC Engines

### Key Terminology
- **TDC (Top Dead Center)**: Extreme top position of the piston in the cylinder.
- **BDC (Bottom Dead Center)**: Extreme bottom position of the piston.
- **Stroke ($L$)**: Distance travelled by the piston between TDC and BDC ($L = 2r$).
- **Compression Ratio ($r_c$)**: Ratio of total cylinder volume to clearance volume ($r_c = \frac{V_s + V_c}{V_c}$). Typically $6\text{-}10$ for SI and $14\text{-}22$ for CI engines.

---

### A. Working of 4-Stroke Petrol (SI) Engine (Otto Cycle)
Completes one thermodynamic cycle in **4 piston strokes** ($720^\circ$ or **2 revolutions** of the crankshaft):

1. **Suction (Intake) Stroke**: Piston moves **TDC $\to$ BDC**. Inlet valve opens, exhaust valve closes. Vacuum draws air-fuel mixture from the carburetor/intake manifold into the cylinder.
2. **Compression Stroke**: Piston moves **BDC $\to$ TDC**. Both valves are closed. The air-fuel mixture is compressed adiabatically (pressure & temperature rise). Just before TDC, the **spark plug** ignites the mixture.
3. **Power (Expansion) Stroke**: High-pressure burnt gases push the piston **TDC $\to$ BDC** with both valves closed, producing mechanical work on the crankshaft.
4. **Exhaust Stroke**: Piston moves **BDC $\to$ TDC**. Exhaust valve opens (inlet closed), pushing burnt exhaust gases out of the cylinder.

### B. Working of 4-Stroke Diesel (CI) Engine (Diesel Cycle)
Differs from the SI engine in two key ways:
- **Suction**: Only **fresh air** is drawn into the cylinder.
- **Compression & Ignition**: Air is compressed to a much higher ratio ($14\text{-}22$), raising its temperature above the self-ignition temperature of diesel ($\sim 500^\circ\text{C}$). Near TDC, the **fuel injector** sprays atomized diesel, which **auto-ignites** without a spark plug.

### C. Working of 2-Stroke Engine
Completes one cycle in **2 piston strokes** ($360^\circ$ or **1 revolution** of the crankshaft). Uses **ports** (Inlet, Transfer, Exhaust) instead of valves, controlled by piston movement:
1. **Upward Stroke (Compression & Crankcase Suction)**: Piston moves **BDC $\to$ TDC**, covering transfer and exhaust ports and compressing the charge above it, while uncovering the **inlet port** to draw fresh charge into the crankcase. Ignition occurs near TDC.
2. **Downward Stroke (Power, Exhaust & Transfer)**: Expanding gases push the piston **TDC $\to$ BDC** (power stroke). As the piston descends, it uncovers the **exhaust port** first, then the **transfer port**—fresh compressed charge from the crankcase enters the cylinder and pushes burnt gases out (**scavenging**).

---

### SI vs. CI Engines

| Feature | SI Engine (Petrol) | CI Engine (Diesel) |
| :--- | :--- | :--- |
| **Cycle** | Otto Cycle (constant volume heat addition) | Diesel Cycle (constant pressure heat addition) |
| **Charge Drawn** | Air + Petrol mixture | **Air only** |
| **Ignition** | Spark plug | **Compression heat (auto-ignition)** |
| **Compression Ratio** | Low ($6:1$ to $10:1$) | High ($14:1$ to $22:1$) |
| **Thermal Efficiency** | Lower (~25–30%) | Higher (~35–42%) |
| **Weight & Cost** | Lighter, quieter, lower initial cost | Heavier, noisier, higher initial cost |
| **Applications** | Motorcycles, cars, portable generators | Trucks, buses, tractors, locomotives, DG sets |

### 4-Stroke vs. 2-Stroke Engines

| Feature | 4-Stroke Engine | 2-Stroke Engine |
| :--- | :--- | :--- |
| **Power Strokes** | 1 power stroke per **2 revolutions** | 1 power stroke per **1 revolution** |
| **Valves / Ports** | Poppet valves + camshaft | Ports (Inlet, Transfer, Exhaust) |
| **Flywheel Size** | Heavy (uneven torque) | Lighter (more uniform torque) |
| **Thermal Efficiency** | Higher (complete combustion, no fresh charge loss) | Lower (scavenging loss of fresh charge) |
| **Lubrication & Wear** | Sump lubrication; less wear & pollution | Oil mixed with fuel (mist); higher wear & smoke |

---

## Quick Exam Revision Checklist

- **Reciprocating Pump**: Positive displacement, self-priming, high head/low discharge, uses **air vessels** to smoothen pulsating flow.
- **Centrifugal Pump**: Rotodynamic, requires **priming**, volute casing converts kinetic energy to pressure energy, high discharge/low-to-medium head.
- **IC Engine Components**: Piston rings (compression + oil control), connecting rod, crankshaft, **flywheel** (stores energy during power stroke), camshaft (runs at half crankshaft speed).
- **4-Stroke vs 2-Stroke**: $720^\circ$ (2 rev) with valves vs $360^\circ$ (1 rev) with ports & scavenging.
- **SI vs CI**: Otto cycle + Spark plug ($r_c = 6\text{-}10$) vs Diesel cycle + Fuel injector ($r_c = 14\text{-}22$).
