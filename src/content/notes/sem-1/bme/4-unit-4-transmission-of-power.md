---
title: "Unit 4: Transmission of Power"
subject: "BME"
semester: 1
year: 1
unitNumber: 4
description: "Complete RTU 1st Year (1FY3-07/2FY3-07) BME Unit 4 notes: Introduction to Power Transmission, Types of Belt Drives (Open, Crossed, Compound, V-Belt), Rope Drives (Fiber & Wire Ropes), Gears (Spur, Helical, Bevel, Worm, Rack & Pinion), Gear Terminology & Gear Trains."
topics:
  - "Introduction to Power Transmission"
  - "Belt Drives: Types, Velocity Ratio & Slip"
  - "Rope Drives: Fiber & Wire Ropes"
  - "Gears: Classification & Types"
  - "Gear Trains & Terminology"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction to Power Transmission

Mechanical **Power Transmission** refers to transferring mechanical energy (torque and rotational motion) from a prime mover (electric motor, IC engine, turbine) to a driven machine (lathe, pump, conveyor, vehicle wheels).

Power transmission elements are broadly divided into:
- **Flexible Drives**: **Belt drives**, **Rope drives**, and **Chain drives** — used for moderate-to-large center distances.
- **Rigid (Positive) Drives**: **Gears** — used for small center distances requiring exact velocity ratios and high power.

---

## 2. Belt Drives

A **Belt Drive** transmits power between two shafts by friction between a flexible belt and pulleys mounted on the shafts (except timing belts, which use teeth).

### Types of Belts
1. **Flat Belt**: Rectangular cross-section; used for moderate power over long center distances (up to $8\text{–}10\text{ m}$).
2. **V-Belt**: Trapezoidal cross-section running in V-grooved pulleys; wedging action increases friction, allowing **higher power** over **short center distances** with minimal slip.
3. **Circular / Round Belt**: Circular cross-section for light loads (sewing machines, small instruments).
4. **Timing (Toothed) Belt**: Has teeth on the inner surface meshing with toothed pulleys; **positive drive** with **zero slip** (camshaft drives, printers, CNC machines).

### Types of Belt Drives

| Type | Arrangement & Characteristics |
| :--- | :--- |
| **Open Belt Drive** | Both shafts are parallel and rotate in the **same direction**. Tight side at bottom, slack side at top (increases wrap angle). |
| **Crossed (Twisted) Belt Drive** | Shafts are parallel and rotate in **opposite directions**. Belt crosses itself, giving a larger angle of contact (higher power) but more belt wear at the crossing point. |
| **Quarter-Turn (Right-Angle) Drive** | Used for shafts at $90^\circ$ to each other (non-intersecting). |
| **Belt Drive with Idler Pulley** | Adds an **idler (jockey) pulley** on the slack side to increase wrap angle and maintain belt tension. |
| **Compound Belt Drive** | Uses multiple intermediate shafts/pulleys to achieve a **very large speed reduction/increase** without oversized pulleys. |
| **Stepped (Cone) Pulley Drive** | Multi-stepped pulleys allow easy **speed changing** by shifting the belt between steps (e.g., conventional lathes, drill presses). |

### Key Formulas & Concepts
- **Velocity Ratio (VR)**:
  $$\frac{N_2}{N_1} = \frac{d_1}{d_2} \quad \text{(neglecting belt thickness } t \text{ and slip } s\text{)}$$
  With belt thickness $t$ and total percentage slip $s$:
  $$\frac{N_2}{N_1} = \frac{d_1 + t}{d_2 + t} \left(1 - \frac{s}{100}\right)$$
- **Slip**: Relative motion between belt and pulley due to insufficient friction; reduces driven shaft speed.
- **Creep**: Slight relative motion caused by unequal elastic stretching of the belt as it moves from the tight side ($T_1$) to the slack side ($T_2$).
- **Belt Tension Ratio & Power Transmitted**:
  $$\frac{T_1}{T_2} = e^{\mu \theta}, \qquad P = (T_1 - T_2)\,v \quad \text{(Watts)}$$
  where $\mu$ = coefficient of friction, $\theta$ = angle of lap (rad), and $v = \frac{\pi d N}{60}\text{ m/s}$.

---

## 3. Rope Drives

**Rope Drives** are used when large amounts of power must be transmitted over **long distances** where flat belts would be impractical. Ropes run in **V-grooved pulleys** (typical groove angle $45^\circ$).

### Types of Rope Drives
1. **Fiber Rope Drives** (*Cotton, Manila, Hemp, Synthetic*):
   - Used for indoor power transmission over distances up to $60\text{ m}$ (textile mills, workshops).
   - Flexible, quiet, and absorbs shock loads well.
2. **Wire Rope Drives** (*High-tensile steel wires twisted into strands around a hemp/steel core*):
   - Used for **heavy loads, outdoor applications, and vertical hoisting** (elevators, cranes, mine hoists, cable cars, suspension bridges).
   - Advantages: Very high strength-to-weight ratio, withstands shock, reliable (outer wire wear warns before total failure).

---

## 4. Gears & Gear Trains

A **Gear** is a toothed wheel that meshes with another toothed wheel to transmit torque and motion **positively (without slip)** at an exact velocity ratio.

### Classification & Types of Gears

| Shaft Orientation | Gear Type | Key Features & Applications |
| :--- | :--- | :--- |
| **Parallel Shafts** | **Spur Gear** | Straight teeth parallel to axis. Simple, cheap, no axial thrust, noisy at high speed. *(Clocks, washing machines, simple gearboxes)* |
| **Parallel Shafts** | **Helical Gear** | Teeth cut at a helix angle $\beta$. Gradual engagement $\to$ **quiet, smooth, high load**, but produces **axial thrust**. *(Automobile gearboxes)* |
| **Parallel Shafts** | **Double-Helical / Herringbone** | Two opposite helical gears joined together; **cancels axial thrust**. *(Heavy turbines, rolling mills)* |
| **Parallel (Rotational $\leftrightarrow$ Linear)** | **Rack & Pinion** | Pinion (circular gear) meshes with a straight toothed bar (rack) to convert rotary motion to linear motion. *(Car steering, lathe carriage)* |
| **Intersecting Shafts** | **Bevel Gear** (Straight / Spiral) | Conical teeth connecting shafts usually at $90^\circ$. **Mitre gears** are equal-sized bevel gears at $90^\circ$. *(Automobile differential, hand drills)* |
| **Skew (Non-Parallel, Non-Intersecting)** | **Worm & Worm Wheel** | Screw-like worm drives a toothed wheel. Gives **very high speed reduction** ($20:1$ to $100:1$) in a compact space and can be **self-locking**. *(Elevators, conveyors, steering)* |
| **Skew Shafts** | **Hypoid Gear** | Offset spiral bevel gears; quiet and strong. *(Rear-axle drive in automobiles)* |

### Important Gear Terminology
- **Pitch Circle**: Imaginary circle that rolls without slip with the mating gear's pitch circle; its diameter is the **Pitch Circle Diameter ($d$)**.
- **Module ($m$)**: Ratio of pitch diameter (in mm) to the number of teeth ($T$):
  $$m = \frac{d}{T}$$
  *(Two meshing gears MUST have the **same module**.)*
- **Circular Pitch ($p_c$)**: Distance along the pitch circle from one tooth point to the corresponding point on the next tooth ($p_c = \frac{\pi d}{T} = \pi m$).
- **Addendum & Dedendum**: Radial height of tooth *above* the pitch circle (addendum) and depth *below* the pitch circle (dedendum).
- **Pressure Angle ($\phi$)**: Angle between the common normal at the contact point and the common tangent to the pitch circles (standard: $20^\circ$ or $14.5^\circ$).

### Gear Trains
A **Gear Train** is a combination of two or more meshing gears used to transmit power and achieve desired speed ratios:
1. **Simple Gear Train**: Only **one gear per shaft**. Intermediate gears are *idler gears* (they affect direction of rotation, not the overall speed ratio: $\frac{N_{\text{last}}}{N_{\text{first}}} = \frac{T_{\text{first}}}{T_{\text{last}}}$).
2. **Compound Gear Train**: At least one intermediate shaft carries **two gears** rotating together at the same speed, enabling large velocity ratios in compact space:
   $$\text{Speed Ratio} = \frac{N_1}{N_{\text{last}}} = \frac{\text{Product of teeth on driven gears}}{\text{Product of teeth on driving gears}}$$
3. **Reverted Gear Train**: A compound gear train where the **input and output shafts are coaxial** (e.g., manual automobile transmission, clocks).
4. **Epicyclic (Planetary) Gear Train**: Axes of one or more gears (planet gears) revolve around a central **sun gear** via a **carrier arm** (very compact, high reduction ratios, used in automatic transmissions & differentials).

---

## 5. Comparison: Belt vs. Rope vs. Gear Drives

| Parameter | Belt Drive | Rope Drive | Gear Drive |
| :--- | :--- | :--- | :--- |
| **Type of Drive** | Friction (except timing belt) | Friction | **Positive (zero slip)** |
| **Center Distance** | Medium to long | **Very long** | **Short** |
| **Velocity Ratio** | Approximate (due to slip/creep) | Approximate | **Exact & constant** |
| **Power Capacity** | Low to moderate | High (wire ropes) | **Very high** |
| **Cost & Maintenance** | Low cost, simple maintenance | Moderate | High initial cost, needs lubrication |

---

## Quick Exam Revision Checklist

- **Belt Drives**: Open (same direction) vs Crossed (opposite direction); V-belt wedging effect; $T_1/T_2 = e^{\mu\theta}$; $P = (T_1 - T_2)v$; **Slip vs Creep**.
- **Rope Drives**: Fiber ropes (indoor, up to 60 m) vs Wire ropes (cranes, elevators, hoists).
- **Gears**: **Spur** (parallel, straight), **Helical** (quiet, axial thrust), **Herringbone** (no axial thrust), **Bevel** (intersecting shafts), **Worm & Wheel** (skew shafts, huge reduction, self-locking), **Rack & Pinion** (rotary $\leftrightarrow$ linear).
- **Module ($m = d/T$)**: Must be identical for meshing gears.
- **Gear Trains**: Simple (1 gear/shaft), Compound (2 gears on intermediate shaft), Reverted (coaxial input/output), Epicyclic (planetary).
