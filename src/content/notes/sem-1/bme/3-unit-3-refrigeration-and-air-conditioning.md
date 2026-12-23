---
title: "Unit 3: Refrigeration and Air Conditioning"
subject: "BME"
semester: 1
year: 1
unitNumber: 3
description: "Complete RTU 1st Year (1FY3-07/2FY3-07) BME Unit 3 notes: Introduction to Refrigeration (COP, 1 TR, Refrigerants), Classification & Types of Refrigeration Systems (VCRS, VARS, Air Refrigeration), Air Conditioning Systems (Window, Split, Central, Summer/Winter), and Applications of RAC."
topics:
  - "Introduction to Refrigeration (COP & 1 TR)"
  - "Classification & Types of Refrigeration Systems"
  - "VCRS vs VARS"
  - "Introduction & Classification of Air Conditioning"
  - "Applications of Refrigeration & Air Conditioning"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction to Refrigeration

**Refrigeration** is the process of removing heat from an enclosed space or substance to lower its temperature below the surrounding ambient temperature and maintaining it at that lower temperature (based on the **Clausius Statement** of the Second Law of Thermodynamics: heat cannot flow from a colder body to a hotter body without external work).

### Key Terms & Units
- **Refrigerating Effect ($Q_L$)**: Rate at which heat is absorbed from the cold space.
- **Coefficient of Performance ($\text{COP}$)**: Measure of refrigeration efficiency:
  $$\text{COP} = \frac{\text{Desired Effect (Heat Removed)}}{\text{Work Input}} = \frac{Q_L}{W}$$
  For a **Reversed Carnot Refrigerator** operating between $T_L$ (cold) and $T_H$ (hot) in Kelvin:
  $$\text{COP}_{\text{max}} = \frac{T_L}{T_H - T_L}$$
- **1 Ton of Refrigeration ($1\text{ TR}$)**: The rate of heat removal required to freeze $1\text{ short ton}$ ($907.2\text{ kg}$) of water at $0^\circ\text{C}$ into ice at $0^\circ\text{C}$ in $24\text{ hours}$:
  $$1\text{ TR} \approx 210\text{ kJ/min} = 3.517\text{ kW}$$

### Refrigerants & Desirable Properties
A **refrigerant** is the working fluid that absorbs heat in the evaporator and rejects it in the condenser.
- **Desirable Properties**: Low boiling point, high latent heat of vaporization, non-toxic, non-flammable, non-corrosive, low ODP (Ozone Depletion Potential) & low GWP (Global Warming Potential), and easy leak detection.
- **Common Refrigerants**: **R-134a** (domestic refrigerators, car AC), **R-600a** (isobutane — eco-friendly domestic fridges), **R-410A / R-32** (modern split ACs), **R-717** (Ammonia — industrial cold storage), **R-744** ($\text{CO}_2$).

---

## 2. Classification & Types of Refrigeration Systems

Refrigeration systems are broadly classified into **Non-Cyclic** (ice refrigeration, dry ice) and **Cyclic (Mechanical/Thermal)** systems:

### A. Vapor Compression Refrigeration System (VCRS)
The most widely used refrigeration system in domestic refrigerators, water coolers, and air conditioners. It uses a **mechanical compressor** and operates on four main components:

1. **Compressor** (*1 $\to$ 2, Isentropic Compression*): Compresses low-pressure, low-temperature vapor refrigerant from the evaporator into high-pressure, high-temperature superheated vapor.
2. **Condenser** (*2 $\to$ 3, Isobaric Heat Rejection*): Rejects latent and sensible heat to ambient air or cooling water, condensing the vapor into high-pressure liquid.
3. **Expansion Valve / Capillary Tube** (*3 $\to$ 4, Isenthalpic Throttling*): Drops the pressure and temperature of the liquid refrigerant sharply into a cold low-pressure liquid-vapor mixture.
4. **Evaporator** (*4 $\to$ 1, Isobaric Heat Absorption*): Absorbs heat from the refrigerated space, boiling the refrigerant into low-pressure vapor, which returns to the compressor.

---

### B. Vapor Absorption Refrigeration System (VARS)
A **heat-operated** system that replaces the mechanical compressor with an **absorber, liquid pump, and generator**.
- **Working Pairs**:
  - **Ammonia–Water ($\text{NH}_3\text{–H}_2\text{O}$)**: Ammonia = refrigerant, Water = absorbent (used for temperatures below $0^\circ\text{C}$, e.g., ice plants, cold storage).
  - **Water–Lithium Bromide ($\text{H}_2\text{O–LiBr}$)**: Water = refrigerant, LiBr = absorbent (used for air conditioning $> 0^\circ\text{C}$).
- **Working**: Low-pressure $\text{NH}_3$ vapor from the evaporator is absorbed in cold water inside the **absorber** $\to$ strong solution is pumped by a small **liquid pump** to the **generator** $\to$ external heat (steam, gas, or solar) boils off high-pressure $\text{NH}_3$ vapor $\to$ passes through condenser, expansion valve, and evaporator.

### VCRS vs. VARS

| Feature | VCRS (Vapor Compression) | VARS (Vapor Absorption) |
| :--- | :--- | :--- |
| **Energy Input** | **Mechanical/Electrical work** (compressor) | **Thermal energy** (steam, waste heat, solar) |
| **Moving Parts** | Many (compressor piston/rotary parts) | Very few (only a small solution pump) |
| **COP** | **High** ($2.5 - 5.0$) | **Low** ($0.5 - 1.2$) |
| **Noise & Wear** | Noisier, higher maintenance | Quiet, minimal wear |
| **Part-Load Performance** | Drops significantly at part load | Remains nearly constant |
| **Best Use** | Domestic fridges, split ACs, chillers | Waste-heat recovery, remote/off-grid cooling |

---

### C. Air Refrigeration System (Bell-Coleman / Reversed Brayton Cycle)
- Uses **air** as the working fluid (no phase change).
- **Components**: Compressor $\to$ Cooler (heat exchanger) $\to$ Expander (turbine) $\to$ Refrigerator (cold chamber).
- **Application**: **Aircraft cabin air conditioning**, because air is lightweight, safe, non-toxic, and readily available from the jet engine compressor.

### D. Other Types
- **Steam Jet Refrigeration**: Uses a high-velocity steam ejector to create vacuum over water, causing flash evaporation and chilling (used in large chemical/process plants).
- **Thermoelectric (Peltier) Refrigeration**: Solid-state cooling using the Peltier effect when DC passes through dissimilar semiconductors (mini-fridges, CPU/laser cooling).

---

## 3. Introduction & Classification of Air Conditioning

**Air Conditioning (AC)** is the simultaneous control of four indoor air parameters to provide human comfort or meet industrial process requirements:
1. **Temperature** (heating or cooling)
2. **Humidity** (humidification or dehumidification)
3. **Cleanliness / Purity** (filtration of dust, allergens, odors)
4. **Air Motion & Distribution** (gentle, draft-free circulation)

### Basic Psychrometric Terms
- **Dry Bulb Temperature (DBT)**: Air temperature measured by an ordinary thermometer.
- **Wet Bulb Temperature (WBT)**: Temperature measured by a thermometer covered with a wet wick in moving air (indicates moisture content).
- **Relative Humidity (RH)**: Ratio of actual water vapor pressure to saturation vapor pressure at the same DBT ($\text{comfort range: } 40\%\text{–}60\%\text{ RH}$, $22^\circ\text{C–}25^\circ\text{C}$).
- **Dew Point Temperature (DPT)**: Temperature at which moisture begins to condense when air is cooled at constant pressure.

### Classification of Air Conditioning Systems

#### 1. According to Purpose
- **Comfort AC**: Designed for human thermal comfort in homes, offices, malls, theaters, and vehicles.
- **Industrial AC**: Maintains strict temperature/humidity for manufacturing (textile mills, printing, pharmaceuticals, cleanrooms, precision metrology).

#### 2. According to Season of the Year
- **Summer AC**: **Cooling + Dehumidification** (air passes over a cooling coil below its dew point to drop temperature and condense excess moisture).
- **Winter AC**: **Heating + Humidification** (air passes over a heating coil and a humidifier/steam spray).
- **Year-Round AC**: Combines both heating/cooling and humidification/dehumidification controls for all seasons.

#### 3. According to Arrangement of Equipment
- **Window AC**: Single self-contained unit housing compressor, condenser, evaporator, and fan; mounted in a window/wall opening. Low cost, noisier, suitable for small rooms ($0.75\text{–}2\text{ TR}$).
- **Split AC**: Divided into an **Indoor Unit** (evaporator + blower — quiet) and an **Outdoor Unit** (compressor + condenser + fan) connected by insulated copper refrigerant pipes. Better aesthetics and quieter operation.
- **Packaged AC**: Medium-capacity ($3\text{–}20\text{ TR}$) factory-assembled unit serving halls, restaurants, and small offices via short ducts.
- **Central AC**: Large-scale plant ($> 20\text{ TR}$, often chilled-water VCRS/VARS) located in a plant room, distributing conditioned air through insulated **ducts** and Air Handling Units (AHUs) to entire malls, hospitals, airports, and high-rise buildings.

---

## 4. Applications of Refrigeration & Air Conditioning

### Applications of Refrigeration
- **Food Preservation & Cold Storage**: Fruits, vegetables, meat, fish, dairy, and frozen foods.
- **Ice & Beverage Industries**: Ice plants, breweries, carbonated drinks, ice cream manufacturing.
- **Chemical & Process Industries**: Liquefaction of gases ($\text{O}_2, \text{N}_2$, LPG, LNG), crystallization, controlling exothermic reactions.
- **Medical & Healthcare**: Storage of vaccines, blood plasma, organs, and pharmaceuticals.
- **Cryogenics**: Ultra-low temperature ($< -150^\circ\text{C}$) rocket propellants and superconducting magnets.

### Applications of Air Conditioning
- **Residential & Commercial Comfort**: Homes, offices, hotels, cinemas, shopping malls.
- **Healthcare**: Hospital operation theaters (strict sterility & positive pressure), ICUs, labs.
- **IT & Electronics**: Data centers, server rooms, semiconductor cleanrooms (preventing overheating and static/dust damage).
- **Transport**: Automobiles, metro/railway coaches, ships, and aircraft cabins.
- **Manufacturing**: Textile spinning/weaving (humidity prevents yarn breakage), printing presses, precision machine shops.

---

## Quick Exam Revision Checklist

- **$1\text{ TR}$**: $3.517\text{ kW} \approx 210\text{ kJ/min}$; $\text{COP} = Q_L / W$.
- **VCRS**: Compressor $\to$ Condenser $\to$ Expansion Valve $\to$ Evaporator (work-operated, high COP).
- **VARS**: Absorber + Pump + Generator replace compressor ($\text{NH}_3\text{–H}_2\text{O}$ or $\text{H}_2\text{O–LiBr}$, heat-operated).
- **Air Refrigeration**: Bell-Coleman cycle, used in **aircraft** cooling.
- **AC Controls 4 Parameters**: Temperature, Humidity, Cleanliness, Air Motion.
- **Summer AC** = Cooling + Dehumidification; **Winter AC** = Heating + Humidification; **Window vs Split vs Central AC**.
