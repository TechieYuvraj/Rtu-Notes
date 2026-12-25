---
title: "Unit 6: Electrical Installations"
subject: "BEE"
semester: 2
year: 1
unitNumber: 6
description: "Complete RTU 1st Year (1FY3-08/2FY3-08) Basic Electrical Engineering Unit 6 notes: Layout of LT Switchgear (SFU, MCB, ELCB/RCCB, MCCB), Types of Earthing (Pipe, Plate, Rod, Strip), Power Measurement (Two-Wattmeter Method), and Elementary Energy Consumption Calculations."
topics:
  - "LT Switchgear: SFU, MCB, ELCB & MCCB"
  - "Types of Earthing (Pipe, Plate, Rod & Strip)"
  - "Power Measurement (Single-Phase & Two-Wattmeter Method)"
  - "Elementary Calculations for Energy Consumption"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 6: Electrical Installations

> **RTU Syllabus (`1FY3-08 / 2FY3-08: Basic Electrical Engineering` - SN 6, 04 Hours):**  
> *Electrical Installations: Layout of LT switchgear: Switch fuse unit (SFU), MCB, ELCB, MCCB, Type of earthing. Power measurement, elementary calculations for energy consumption.*

---

## 1. Layout of LT Switchgear

**LT (Low Tension) Switchgear** operates at voltages up to **$1000\text{ V}$ AC** (typically $230\text{ V}$ 1-phase or $415\text{ V}$ 3-phase) to switch, isolate, control, and protect electrical installations.

```
  [Incoming LT Supply] ──► [Energy Meter] ──► [Main SFU / MCCB] ──► [Busbar]
                                                                       │
       ┌───────────────────────────────────────────────────────────────┤
       ▼                                                               ▼
  [ELCB / RCCB] ──► [MCB Distribution Board] ──► [Lighting & Power Sub-Circuits]
```

### 1.1 Switch Fuse Unit (SFU)
An **SFU** combines a manually operated **isolating switch** and **HRC (High Rupturing Capacity) fuses** in a single enclosure.
- **Operation:** The switch safely makes/breaks normal load current, while the fuse melts to clear high short-circuit currents.
- **Use:** Main incoming isolator for residential/commercial panels and motor starters.

### 1.2 Miniature Circuit Breaker (MCB)
An **MCB** is an automatic electromechanical switch (ratings up to $63\text{ A}$–$100\text{ A}$) that replaces rewirable fuses:
- **Overload Protection (Thermal):** A **bimetallic strip** heats and bends under sustained overcurrent, unlatching the contacts.
- **Short-Circuit Protection (Magnetic):** A **solenoid coil** trips the latch instantaneously (within milliseconds) on sudden fault surges.
- **MCB vs. Fuse:** MCBs are resettable (no replacement needed), faster, and safer to operate.

### 1.3 Molded Case Circuit Breaker (MCCB)
An **MCCB** is a heavy-duty circuit breaker housed in a molded insulating case for higher currents ($100\text{ A}$ to $1600\text{ A}+$):
- Provides thermal-magnetic or microprocessor-based **adjustable trip settings** and high breaking capacity ($25$–$100\text{ kA}$).
- **Use:** Main LT incomers, industrial feeders, and large motors/transformers.

### 1.4 Earth Leakage Circuit Breaker (ELCB) & RCCB
Designed specifically to protect **humans from electric shock** and prevent electrical fires caused by earth leakage:
- **Voltage-Operated ELCB (Older):** Connected between metallic equipment body and earth; trips if body voltage exceeds a safe limit ($\approx 50\text{ V}$).
- **Current-Operated ELCB / RCCB (Residual Current Circuit Breaker — Modern):** Uses a **Core-Balance Current Transformer (CBCT)** around Phase and Neutral wires. Normally $I_{\text{phase}} = I_{\text{neutral}}$ (net flux $= 0$). If leakage current ($I_{\Delta} \ge 30\text{ mA}$) flows to earth, the imbalance induces a secondary current that trips the breaker within $\sim 30\text{ ms}$.

### 1.5 Switchgear Comparison

| Device | Current Rating | Primary Protection | Resettable? |
| :--- | :--- | :--- | :---: |
| **SFU** | $16\text{ A}$–$800\text{ A}$ | Isolation + Short-circuit (HRC fuse) | No (replace fuse) |
| **MCB** | $0.5\text{ A}$–$63\text{ A}$ | Overload + Short-circuit | **Yes** |
| **MCCB** | $100\text{ A}$–$1600\text{ A}$ | Adjustable Overload + High-fault Short-circuit | **Yes** |
| **ELCB / RCCB** | $16\text{ A}$–$100\text{ A}$ ($30$–$300\text{ mA}$ trip) | **Earth leakage / Electric shock** | **Yes** |

---

## 2. Types of Earthing (Grounding)

**Earthing** connects non-current-carrying metallic parts of electrical equipment (and system neutral) directly to the earth mass via a low-resistance conductor.

### Purpose of Earthing
1. **Human Safety:** Keeps exposed metal frames at zero potential during insulation failure, preventing electric shock.
2. **Fault Clearance:** Provides a low-impedance path for fault current so MCBs/fuses trip promptly.
3. **Surge & Lightning Protection:** Safely discharges lightning and switching surges into the ground.

### Four Standard Types of Earthing
1. **Pipe Earthing (Most Common):** A galvanized iron (**GI**) pipe ($38\text{ mm}$ diameter, $2.5$–$3\text{ m}$ long) with holes is buried vertically in a pit surrounded by **alternate layers of charcoal and common salt** (to retain moisture and lower earth resistance). A funnel at the top allows periodic watering.
2. **Plate Earthing:** A copper ($60 \times 60 \times 0.318\text{ cm}$) or GI ($60 \times 60 \times 0.63\text{ cm}$) plate is buried vertically at $\ge 3\text{ m}$ depth surrounded by charcoal and salt layers. Used for high-capacity substations/generators.
3. **Rod Earthing:** Solid copper or GI rods ($12.5$–$20\text{ mm}$ diameter) are hammered directly into sandy or soft soil without digging a large pit.
4. **Strip / Wire Earthing:** Horizontal copper or GI strips ($25 \times 4\text{ mm}$) buried in shallow trenches ($0.5\text{ m}$ deep) — ideal for **rocky soil** where deep vertical excavation is impractical.

---

## 3. Power Measurement

### 3.1 Single-Phase Power Measurement (Wattmeter)
An **electrodynamometer wattmeter** has two coils:
- **Current Coil (CC):** Thick wire, low resistance, connected in **series** with the load.
- **Pressure / Voltage Coil (PC):** Thin wire, high resistance, connected in **parallel** across the supply.
- Deflection is proportional to $V I \cos\phi = P$.

### 3.2 Three-Phase Power: Two-Wattmeter Method
Measures total 3-phase power in any balanced or unbalanced **3-wire** Star or Delta load using two wattmeters ($W_1, W_2$):
- Current coils are placed in lines $R$ and $Y$; pressure coils are connected between $R$–$B$ and $Y$–$B$.
- For a balanced lagging load (phase angle $\phi$):
  $$W_1 = V_L I_L \cos(30^\circ - \phi), \qquad W_2 = V_L I_L \cos(30^\circ + \phi)$$
- **Total Active Power:**
  $$P = W_1 + W_2 = \sqrt{3} V_L I_L \cos\phi$$
- **Power Factor Angle ($\phi$):**
  $$\tan\phi = \sqrt{3} \left(\frac{W_1 - W_2}{W_1 + W_2}\right), \qquad \cos\phi = \cos\!\left[\tan^{-1}\!\left(\sqrt{3}\frac{W_1 - W_2}{W_1 + W_2}\right)\right]$$

#### Effect of Power Factor on Wattmeter Readings
- **$\phi = 0^\circ$ ($\text{PF} = 1$):** $W_1 = W_2$ (equal positive readings).
- **$\phi = 60^\circ$ ($\text{PF} = 0.5$):** $W_2 = 0$, $W_1$ reads total power.
- **$\phi > 60^\circ$ ($\text{PF} < 0.5$):** $W_2$ becomes **negative** (reverse its pressure coil connection and subtract its magnitude).

---

## 4. Elementary Calculations for Energy Consumption

Electrical energy is billed in **Board of Trade (BOT) Units**, where:
$$1 \text{ Unit} = 1\text{ kWh} = 1000\text{ W} \times 1\text{ hour} = 3.6 \times 10^6\text{ Joules}$$

$$\text{Energy (kWh)} = \frac{\text{Power (Watts)} \times \text{Hours used per day} \times \text{Number of days}}{1000}$$

### Worked Example (RTU PYQ Pattern)
A household has: 8 lamps of $20\text{ W}$, 4 fans of $75\text{ W}$, 1 TV of $40\text{ W}$, 1 refrigerator of $150\text{ W}$, 1 AC of $1.5\text{ kW}$, 1 heater of $1.8\text{ kW}$, and 1 washing machine of $900\text{ W}$. Average loading is $50\%$ throughout the day (24 hrs) for 30 days. Fixed meter charge is ₹150; tariff is ₹4/unit for first 800 units, ₹5/unit for next 500 units, and ₹6/unit thereafter. Find the monthly bill.

1. **Total Connected Load:**
   $$P_{\text{total}} = (8 \times 20) + (4 \times 75) + 40 + 150 + 1500 + 1800 + 900 = 4850\text{ W} = 4.85\text{ kW}$$
2. **Monthly Energy Consumption:**
   $$E = 4.85\text{ kW} \times 0.50 \times 24\text{ h/day} \times 30\text{ days} = \mathbf{1746\text{ units (kWh)}}$$
3. **Electricity Bill:**
   - First 800 units @ ₹4 = ₹3,200
   - Next 500 units @ ₹5 = ₹2,500
   - Remaining $1746 - 1300 = 446$ units @ ₹6 = ₹2,676
   - Fixed meter charge = ₹150
   - **Total Monthly Bill** $= 3200 + 2500 + 2676 + 150 =$ **₹8,526**

---

## 5. RTU Exam Practice Questions

1. **Short Answer:** Draw the single-line layout of **LT Switchgear** and state the function of **SFU, MCB, MCCB, and ELCB**.
2. **Long Answer:** Explain **Pipe Earthing** and **Plate Earthing** with neat sketches. Why are charcoal and salt added to an earthing pit?
3. **Long Answer:** Derive the formulas for total 3-phase power and power factor using the **Two-Wattmeter Method**. What happens when $\text{PF} = 0.5$ and $\text{PF} < 0.5$?
4. **Numerical:** A residential building uses 10 LED bulbs ($15\text{ W}$ each) for $6\text{ h/day}$, 5 fans ($70\text{ W}$ each) for $10\text{ h/day}$, and 1 geyser ($2\text{ kW}$) for $1\text{ h/day}$. Calculate the 30-day electricity bill at ₹5.50/unit plus ₹100 fixed charge.
