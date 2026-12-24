---
title: "Unit 1: Fundamentals"
subject: "BME"
semester: 1
year: 1
unitNumber: 1
description: "Complete RTU 1st Year (1FY3-07/2FY3-07) BME Unit 1 notes: Introduction to Mechanical Engineering (Thermal Engineering, Machine Design, Industrial Engineering, Manufacturing Technology), Steam Boilers (Classification & Types), Steam Turbines (Impulse & Reaction), and Classification of Power Plants."
topics:
  - "Introduction to Mechanical Engineering"
  - "Thermal, Design, Industrial & Manufacturing Concepts"
  - "Steam Boilers: Classification & Types"
  - "Steam Turbines: Classification & Types"
  - "Introduction & Classification of Power Plants"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction to Mechanical Engineering

**Mechanical Engineering** is one of the broadest and oldest engineering disciplines. It applies principles of **physics, thermodynamics, mechanics, and materials science** to design, analyze, manufacture, and maintain mechanical systems.

### Core Pillars of Mechanical Engineering

| Domain | Core Focus | Key Concepts & Applications |
| :--- | :--- | :--- |
| **Thermal Engineering** | Heat, energy conversion, and fluid flow | Thermodynamics, heat transfer, fluid mechanics, IC engines, steam/gas turbines, boilers, refrigeration & air conditioning (RAC). |
| **Mechanical Machine Design** | Creating safe, functional, and reliable machine components | Strength of materials, stress/strain analysis, factor of safety, kinematics & dynamics of machines, shafts, gears, bearings, springs, fasteners. |
| **Industrial Engineering** | Optimizing complex processes, systems, and organizations | Operations research, production planning & control (PPC), work study, quality control (TQM, Six Sigma), supply chain, ergonomics. |
| **Manufacturing Technology** | Converting raw materials into finished products | Casting, forming (forging, rolling, extrusion), machining (lathe, milling, drilling, CNC), welding/joining, and additive manufacturing. |

---

## 2. Steam Boilers

A **Steam Boiler** (steam generator) is a closed metallic vessel in which water is heated under pressure by the combustion of fuel (coal, oil, gas, or nuclear/waste heat) to produce steam at a desired pressure and temperature.

### Classification of Steam Boilers

1. **According to Relative Position of Water and Hot Flue Gases**:
   - **Fire-Tube Boilers**: Hot flue gases pass *inside* the tubes surrounded by water (e.g., *Cochran, Lancashire, Cornish, Locomotive*). Suitable for low-to-medium pressure ($< 25\text{ bar}$) and lower steam output.
   - **Water-Tube Boilers**: Water flows *inside* the tubes surrounded by hot flue gases (e.g., *Babcock & Wilcox, Stirling, LaMont, Benson*). Suitable for high pressure ($> 25\text{ bar}$) and high steam generation rates (power plants).
2. **According to Axis of Shell**: Horizontal (*Lancashire*), Vertical (*Cochran*), Inclined.
3. **According to Method of Water Circulation**:
   - *Natural Circulation*: Density difference between hot and cold water (e.g., *Babcock & Wilcox*).
   - *Forced Circulation*: Uses a centrifugal pump (e.g., *LaMont, Benson, Velox*).
4. **According to Pressure**: Low pressure ($< 15\text{ bar}$), Medium pressure ($15\text{-}80\text{ bar}$), High pressure ($> 80\text{ bar}$), Supercritical ($> 221.2\text{ bar}$).
5. **According to Furnace Position**: Internally fired (*Cochran, Lancashire*) vs. Externally fired (*Babcock & Wilcox*).

### Fire-Tube vs. Water-Tube Boilers

| Feature | Fire-Tube Boiler | Water-Tube Boiler |
| :--- | :--- | :--- |
| **Flow** | Hot gases inside tubes, water outside | Water inside tubes, hot gases outside |
| **Operating Pressure** | Low to medium (up to ~25 bar) | High to supercritical (up to 250+ bar) |
| **Steam Generation Rate** | Low (up to ~9 tonnes/hr) | Very high (hundreds of tonnes/hr) |
| **Thermal Efficiency** | Lower (~70–75%) | Higher (~85–90%) |
| **Bursting Risk** | Higher damage due to large shell water volume | Lower risk; localized tube failure |
| **Examples** | Cochran, Lancashire, Locomotive | Babcock & Wilcox, Stirling, Benson |

### Important Types of Boilers
- **Cochran Boiler**: Vertical, multi-tubular, internally fired, natural-circulation fire-tube boiler. Compact; used for small steam demands (process industries).
- **Lancashire Boiler**: Horizontal, stationary, internally fired, natural-circulation fire-tube boiler with **two internal flue tubes**. Reliable, handles fluctuating loads well.
- **Babcock & Wilcox Boiler**: Horizontal, externally fired, natural-circulation **water-tube** boiler with inclined water tubes ($10^\circ\text{-}15^\circ$) connected to uptake/downtake headers and a steam-and-water drum. Widely used in power generation.
- **Benson Boiler**: High-pressure, drumless, forced-circulation, once-through **supercritical** water-tube boiler ($> 221.2\text{ bar}$), avoiding bubble formation.

### Boiler Mountings vs. Accessories
- **Mountings** (*Mandatory for safety*): Water level indicator, pressure gauge, safety valve, fusible plug, blow-off cock, feed check valve, steam stop valve.
- **Accessories** (*Improve efficiency*): Economizer (preheats feedwater using exhaust gas), Air preheater, Superheater (heats saturated steam to superheated steam), Feed pump.

---

## 3. Steam Turbines

A **Steam Turbine** is a rotary prime mover that converts the **thermal/pressure energy of high-pressure steam into mechanical shaft work** (rotational kinetic energy) via expansion through nozzles and blades.

### Classification of Steam Turbines
1. **According to Action of Steam**:
   - **Impulse Turbine** (e.g., *De-Laval, Curtis, Rateau*)
   - **Reaction Turbine** (e.g., *Parsons*)
2. **According to Direction of Steam Flow**: Axial flow (parallel to shaft) vs. Radial flow (*Ljungstrom*).
3. **According to Exhaust Condition**: Condensing (exhaust below atmospheric pressure into a condenser -> higher efficiency) vs. Non-condensing / Back-pressure (exhaust at/above atmospheric pressure for process heating).
4. **According to Number of Stages**: Single-stage vs. Multi-stage (compounded).

### Impulse vs. Reaction Steam Turbines

| Parameter | Impulse Turbine | Reaction Turbine |
| :--- | :--- | :--- |
| **Pressure Drop** | Entirely in **nozzles**; pressure remains **constant** across moving blades | Occurs continuously in both **fixed blades (nozzles)** and **moving blades** |
| **Blade Profile** | Symmetrical (bucket-shaped) | Asymmetrical (aerofoil-shaped) |
| **Steam Velocity** | Very high at nozzle exit; drops in moving blades | Moderate; increases in fixed blades and drops/accelerates relative to moving blades |
| **Power / Stage** | Higher power per stage | Lower power per stage (requires more stages) |
| **Efficiency** | Lower at high capacity | Higher for large power plants |
| **Example** | De-Laval (simple), Curtis, Rateau | Parsons turbine |

> **Compounding of Impulse Turbines**: Single-stage impulse turbines have excessively high rotor speeds (~30,000 rpm). **Compounding** (Velocity compounding, Pressure compounding, or Pressure-Velocity compounding) splits the expansion across multiple stages to reduce rotor speed to practical levels (e.g., 3000 rpm for 50 Hz alternators).

---

## 4. Introduction & Classification of Power Plants

A **Power Plant** is an industrial facility that converts primary energy (chemical, nuclear, hydro, solar, wind) into **electrical energy** using prime movers coupled to alternators (generators).

### Classification of Power Plants

#### A. Conventional (Non-Renewable) Power Plants
1. **Thermal (Steam) Power Plant**:
   - *Fuel*: Coal, oil, or natural gas.
   - *Cycle*: **Rankine Cycle** (Boiler -> Steam Turbine -> Condenser -> Feed Pump).
   - *Pros*: Low capital cost, independent of weather, base-load capable.
   - *Cons*: Air pollution ($\text{CO}_2, \text{SO}_x, \text{NO}_x$, fly ash), high water consumption, depleting fossil fuels.
2. **Nuclear Power Plant**:
   - *Fuel*: Uranium-235 ($\text{U}^{235}$) or Thorium-232 ($\text{Th}^{232}$) undergoing controlled **nuclear fission** inside a reactor.
   - *Working*: Heat from fission generates steam (PWR/BWR) to drive a steam turbine.
   - *Pros*: Huge energy density, near-zero greenhouse emissions during operation.
   - *Cons*: Radioactive waste disposal, high capital cost, radiation safety risks.
3. **Gas Turbine Power Plant**:
   - *Cycle*: **Brayton Cycle** (Compressor -> Combustion Chamber -> Gas Turbine).
   - *Pros*: Quick start-up, compact, ideal for **peak loads**.
   - *Cons*: Lower standalone thermal efficiency (improved via Combined Cycle Gas Turbine — CCGT).
4. **Diesel Power Plant**:
   - Uses a compression-ignition (CI) diesel engine coupled to a generator. Used for **standby/emergency power**, remote areas, and peak loads.

#### B. Non-Conventional (Renewable) Power Plants
1. **Hydroelectric Power Plant**:
   - Converts potential/kinetic energy of stored water (dam/reservoir) via **hydraulic turbines** (*Pelton, Francis, Kaplan*).
   - *Pros*: Clean, low operating cost, long life, quick load response.
   - *Cons*: High initial cost, site-specific, ecological displacement.
2. **Solar Power Plant**:
   - *Solar Photovoltaic (PV)*: Direct conversion of sunlight to DC electricity via semiconductor cells.
   - *Solar Thermal (CSP)*: Mirrors concentrate sunlight to heat fluid/steam driving a turbine.
3. **Wind Power Plant**:
   - Wind turbines convert kinetic energy of wind into mechanical rotation and electricity.
4. **Geothermal & Biomass Power Plants**:
   - *Geothermal*: Harnesses subterranean steam/hot water.
   - *Biomass*: Uses agricultural waste, wood chips, or biogas to generate heat/steam.

---

## Quick Exam Revision Checklist

- **Four Pillars**: Thermal Engineering, Machine Design, Industrial Engineering, Manufacturing Technology.
- **Boilers**: Fire-tube (*Cochran, Lancashire*) vs Water-tube (*Babcock & Wilcox, Benson*); Mountings (safety) vs Accessories (efficiency).
- **Steam Turbines**: **Impulse** (pressure drops only in nozzles, symmetrical blades) vs **Reaction** (pressure drops in both fixed & moving blades, aerofoil blades); **Compounding** reduces high rotor speed.
- **Power Plants**: Conventional (Thermal/Rankine, Nuclear/Fission, Gas/Brayton, Diesel) vs Renewable (Hydro, Solar PV/CSP, Wind, Geothermal, Biomass).
