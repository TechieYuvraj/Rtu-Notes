---
title: "Unit 2: Surveying & Levelling"
subject: "BCE"
semester: 1
year: 1
unitNumber: 2
description: "Complete RTU 1st Year (1FY3-09/2FY3-09) BCE Unit 2 notes: Principles & Types of Surveying, Plans, Maps & Scales, Linear Measurements & Tape Corrections, Compass Surveying, Bearings, Latitude & Departure, Total Station, Levelling (HI & Rise-Fall Methods), and Contour Maps."
topics:
  - "Principles, Types, Maps & Scales"
  - "Linear Measurements & Tape Corrections"
  - "Compass Surveying, Bearings & Total Station"
  - "Levelling (HI & Rise-Fall Methods)"
  - "Contour Maps & Characteristics"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Surveying: Object, Principles, Types & Scales

**Surveying** is the art and science of determining the relative positions (horizontal & vertical) of points on, above, or beneath the Earth's surface to prepare plans, maps, and sections.

### Two Fundamental Principles
1. **Working from Whole to Part**: Establish a high-precision primary control network first, then fill in minor details—preventing cumulative error propagation.
2. **Locating a Point by At Least Two Measurements**: A new point $C$ is fixed from two known points $A, B$ using two distances, two angles, or one distance + one angle.

### Plane vs. Geodetic Surveying
- **Plane Surveying**: Earth's curvature is neglected (surface assumed flat); used for small areas ($< 250\text{ km}^2$).
- **Geodetic Surveying**: Earth's curvature is taken into account using spherical trigonometry; used for large national surveys ($> 250\text{ km}^2$).

### Site Plans, Plans, Maps & Scales
- **Plan**: Large-scale orthographic projection of a small area (e.g., building plan) showing true horizontal dimensions.
- **Site Plan**: Detailed drawing of a specific construction plot showing boundaries, setbacks, utilities, and north direction.
- **Map**: Small-scale representation of a large geographical area (e.g., India map).
- **Scale & Representative Fraction ($RF$)**: $RF = \frac{\text{Distance on Drawing}}{\text{Corresponding Ground Distance}}$ (unitless, e.g., $1:1000$). Common units: $1\text{ hectare} = 10^4\text{ m}^2$, $1\text{ km}^2 = 100\text{ hectares}$.

---

## 2. Linear Measurements & Tape Corrections

- **Instruments**: Chains ($20\text{ m}, 30\text{ m}$), Tapes (Linen, Metallic, Steel, **Invar**—lowest thermal expansion), Ranging Rods ($2\text{-}3\text{ m}$), Arrows, Pegs, Cross-Staff / Optical Square (for $90^\circ$ offsets).
- **Ranging**: Aligning intermediate points on a straight survey line—**Direct Ranging** (ends intervisible) vs. **Indirect / Reciprocal Ranging** (hill/obstruction blocks line of sight).
- **Measurements on Sloping Ground**:
  - *Direct*: **Stepping Method** (measuring short horizontal segments).
  - *Indirect*: Horizontal distance $D = l \cos\theta = \sqrt{l^2 - h^2}$.
- **Obstructions**: Chaining obstructed (river $\to$ similar triangles); Vision obstructed (hill $\to$ reciprocal ranging); Both obstructed (building $\to$ parallel offset rectangle).

### Tape Corrections (Applied to Measured Length $L$)

| Correction | Formula | Sign |
| :--- | :--- | :---: |
| **Temperature ($C_t$)** | $C_t = \alpha (T_m - T_0) L$ | $+$ if $T_m > T_0$; $-$ if $T_m < T_0$ |
| **Pull / Tension ($C_p$)** | $C_p = \frac{(P - P_0)L}{AE}$ | $+$ if $P > P_0$; $-$ if $P < P_0$ |
| **Sag ($C_s$)** | $C_s = -\frac{w^2 L^3}{24 P^2}$ | Always **negative** |
| **Slope ($C_{sl}$)** | $C_{sl} = -(1 - \cos\theta)L \approx -\frac{h^2}{2L}$ | Always **negative** |

*(**Conventional Symbols**: Standardized graphic icons for roads, railways, rivers, trees, buildings, and benchmarks on survey maps.)*

---

## 3. Angular Measurements, Compass & Total Station

- **Instruments**: **Prismatic Compass**, **Surveyor's Compass**, **Theodolite**, and **Total Station** (combines an electronic theodolite + EDM [Electronic Distance Measurement] + microprocessor to measure angles, slope/horizontal distances, and 3D coordinates $(X, Y, Z)$ digitally).

### Bearings & Compass Surveying
- **Whole Circle Bearing (WCB)**: Measured clockwise from **North** ($0^\circ$ to $360^\circ$) — used in **Prismatic Compass**.
- **Quadrantal / Reduced Bearing (QB / RB)**: Measured from North or South toward East or West ($0^\circ$ to $90^\circ$, e.g., $\text{N }30^\circ\text{ E}$) — used in **Surveyor's Compass**.
- **Fore Bearing (FB) & Back Bearing (BB)**: $BB = FB \pm 180^\circ$ ($+$ if $FB < 180^\circ$, $-$ if $FB > 180^\circ$).
- **Local Attraction**: Deflection of magnetic needle by nearby iron/power lines (detected when $|FB - BB| \ne 180^\circ$).
- **True Bearing**: $\text{True Bearing} = \text{Magnetic Bearing} \pm \text{Magnetic Declination}$ ($+$ for East, $-$ for West).

### Latitude & Departure of a Line
For a traverse line of length $l$ and reduced bearing $\theta$:
$$\text{Latitude } (L) = l \cos\theta \quad (+N, -S), \qquad \text{Departure } (D) = l \sin\theta \quad (+E, -W)$$
*(For a closed traverse, $\sum L = 0$ and $\sum D = 0$; closing error $e = \sqrt{(\sum L)^2 + (\sum D)^2}$.)*

---

## 4. Levelling & Contour Maps

**Levelling** determines the **relative elevations (Reduced Levels, RL)** of points with respect to a **Datum** (Mean Sea Level, MSL) starting from a known **Benchmark (BM)** using a **Dumpy / Auto Level** and **Levelling Staff**.

- **Backsight (BS)**: First staff reading on a point of known RL.
- **Foresight (FS)**: Last staff reading before shifting the instrument.
- **Intermediate Sight (IS)**: Readings between BS and FS.

### Two Methods of Reducing Levels
1. **Height of Instrument (HI) Method**:
   - $HI = RL_{\text{BM}} + BS$, and $RL_{\text{point}} = HI - IS \text{ (or } FS\text{)}$.
   - *Arithmetic Check*: $\sum BS - \sum FS = \text{Last } RL - \text{First } RL$. *(Fast, fewer calculations; no check on IS.)*
2. **Rise and Fall Method**:
   - $\text{Prev Reading} - \text{Curr Reading} = + \text{Rise}$ (or $- \text{Fall}$).
   - *Arithmetic Check*: $\sum BS - \sum FS = \sum \text{Rise} - \sum \text{Fall} = \text{Last } RL - \text{First } RL$ *(checks every single IS reading)*.

### Contour Maps
- **Contour Line**: Imaginary line joining points of **equal elevation**.
- **Contour Interval**: Constant vertical distance between consecutive contours.
- **Characteristics of Contours**:
  1. Closely spaced contours $\implies$ **steep slope**; widely spaced $\implies$ **gentle slope**.
  2. Closed concentric contours with **higher values inside** $\implies$ **Hill**; **lower values inside** $\implies$ **Pond / Depression**.
  3. Contour lines **never cross** each other (except in an overhanging cliff or cave).

---

## Important RTU Exam Questions

1. State the **two basic principles of surveying** and differentiate between **Plane and Geodetic Surveying**.
2. Explain **tape corrections** (Temperature, Pull, Sag, Slope) with formulas and solve a numerical on corrected length.
3. Differentiate between **Prismatic Compass and Surveyor's Compass**, and convert **WCB to QB** (and vice versa).
4. Explain **Local Attraction**, **Latitude & Departure**, and the working of a **Total Station**.
5. Compare **Height of Instrument (HI)** and **Rise & Fall** methods of levelling, and reduce a given level-book table.
6. What is a **Contour Map**? State the **characteristics of contour lines** with neat sketches.
