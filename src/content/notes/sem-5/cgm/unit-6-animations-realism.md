---
title: "Unit 6: Animations & Realism"
subject: "CGM"
semester: 5
year: 3
unitNumber: 6
description: "Complete RTU B.Tech (5IT4-04) Computer Graphics & Multimedia Unit 6 notes: Animation sequence design, raster animation, key-frame systems, tweening, morphing, motion specification, tiling, recursive curves (Koch, C-curve, Dragon, space-filling), fractals, L-systems, turtle graphics, and ray tracing."
topics:
  - "Design of Animation Sequences & Animation Functions"
  - "Raster Animation, Key-Frame Systems, Tweening & Morphing"
  - "Motion Specifications (Kinematics & Dynamics)"
  - "Tiling the Plane & Recursively Defined Curves (Koch, C-Curve, Dragon, Space-Filling)"
  - "Fractals, Grammar-Based Models (L-Systems) & Turtle Graphics"
  - "Ray Tracing"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 6: Animations & Realism

> **RTU Syllabus (`5IT4-04: Computer Graphics & Multimedia` — SN 7, 06 Hours):**  
> *Animations & Realism: Design of Animation sequences – animation function – raster animation – key frame systems – motion specification – morphing – tweening. COMPUTER Graphics Realism: Tiling the plane – Recursively defined curves – Koch curves – C curves – Dragons – space filling curves – fractals – Grammar based models – fractals – turtle graphics – ray tracing.*

---

## 1. Design of Animation Sequences

**Computer animation** creates the illusion of motion by displaying a rapid sequence of slightly changing images (typically $24 - 60\text{ frames/second}$). Designing an animation sequence involves four standard steps:

1. **Storyboard Layout:** An outline of the action—contains rough sketches or a list of basic ideas defining motion, scene transitions, and timing.
2. **Object Definitions:** Each participating object (actors, props, background) is defined in terms of basic shapes (polygons, splines) along with its associated movements.
3. **Key-Frame Specifications:** Detailed drawings/models of the scene at **key moments** in the animation (start, end, and major turning points of motion).
4. **Generation of In-Between Frames:** Computing intermediate frames (**tweening**) between consecutive key frames to achieve smooth motion (e.g., $24\text{ fps}$ requires $22$ in-betweens per second between two key frames $1\text{ s}$ apart).

### General Computer-Animation Functions
Animation software provides specialized routines to control:
- Object transformations (translation, rotation, scaling along splines),
- Camera movements (panning, zooming, dolly/tracking shots),
- Color/lighting transitions and rendering pipelines, and
- Synchronization of multiple motion paths and audio tracks.

---

## 2. Raster Animation, Key-Frame Systems, Tweening & Morphing

### 2.1 Raster Animation
On raster-scan systems, animation can be produced directly in the frame buffer:
- **Block Transfer (`BitBlt`):** Moving rectangular blocks of pixel values (sprites) from an off-screen memory buffer to the frame buffer, saving/restoring the background behind them.
- **Color-Table (LUT) Animation:** Cycling or swapping entries in the **Color Lookup Table (CLUT)** without redrawing pixels—ideal for simulating flowing water, blinking lights, or rotating fans at minimal CPU cost.

### 2.2 Key-Frame Systems & Tweening (In-Betweening)
In a **key-frame system**, the animator specifies only the key frames, and the computer generates the intermediate frames by interpolating vertex positions and attributes over normalized time $t \in [0, 1]$:

- **Linear Interpolation:**
  $$P(t) = (1 - t) P_0 + t P_1$$
  *(Produces constant velocity, which looks robotic at starts/stops.)*
- **Non-Linear (Ease-In / Ease-Out) Interpolation:** Uses sinusoidal or cubic/spline functions of $t$ to simulate realistic acceleration and deceleration.

### 2.3 Morphing
**Morphing** (metamorphosis) smoothly transforms one object's **shape and texture** into a completely different object across a sequence of frames (e.g., transforming a car into a tiger).
- **Key Challenge:** The two key-frame shapes may have **different numbers of vertices or edges**.
- **Solution:** Equalize the edge/vertex counts by subdividing edges (adding intermediate vertices) on the simpler shape, establish a 1-to-1 vertex correspondence, and interpolate both vertex coordinates and color/texture values.

---

## 3. Motion Specifications

There are four ways to specify how objects move in an animation:
1. **Direct Motion Specification:** Explicitly specifying geometric transformation parameters (rotation angles, translation vectors) as functions of time.
2. **Goal-Directed Systems:** Specifying the desired end state/action (e.g., *"walk from A to B"*), leaving the system to compute intermediate paths.
3. **Kinematics:** Describes motion (position, velocity, acceleration) **without** considering forces:
   - *Forward Kinematics:* Specify joint angles $\implies$ compute end-effector position.
   - *Inverse Kinematics (IK):* Specify target end-effector position $\implies$ solve for joint angles.
4. **Dynamics (Physically Based Modeling):** Applies Newton's laws ($\mathbf{F} = m\mathbf{a}$), gravity, friction, elasticity, and collision forces to generate realistic motion automatically.

---

## 4. Tiling the Plane & Recursively Defined Curves

### 4.1 Tiling the Plane (Tessellation)
**Tiling** covers an infinite 2D plane completely with one or more geometric shapes (**tiles**) with **no gaps and no overlaps**.
- **Regular Tiling:** Uses a single regular polygon. Only **3 regular polygons** can tile the plane: **equilateral triangles** ($6$ around a vertex), **squares** ($4$), and **regular hexagons** ($3$).
- **Rep-Tiles:** A shape that can be subdivided into smaller congruent copies of itself (used to generate recursive patterns and fractals).

### 4.2 Recursively Defined Curves
A recursive curve starts with an **initiator** (base shape) and repeatedly replaces every straight segment with a **generator** (scaled pattern):

1. **Koch Curve (and Koch Snowflake):**
   - *Initiator:* A line segment (or equilateral triangle for the Snowflake).
   - *Generator:* Divide each segment into $3$ equal parts and replace the middle third with two sides of an equilateral triangle ($4$ segments, each of length $1/3$).
   - After $n$ iterations, total length is $(4/3)^n L \to \infty$ as $n \to \infty$, enclosing a finite area!
   - **Fractal Dimension:** $D = \frac{\ln 4}{\ln 3} \approx \mathbf{1.2619}$.

2. **C-Curve (Lévy C Curve):**
   - *Generator:* Replace each line segment of length $L$ with two segments of length $L/\sqrt{2}$ meeting at a $90^\circ$ angle ($+45^\circ$ and $-45^\circ$ turns).
   - Resembles the letter `C` as recursion depth increases.

3. **Dragon Curve (Heighway Dragon):**
   - Similar to the C-curve, except the $90^\circ$ bend direction **alternates** (left, right, left, right...) along successive segments, creating an intricate non-self-intersecting dragon-like spiral.

4. **Space-Filling Curves (Peano & Hilbert Curves):**
   - Continuous 1D curves that, in the limit $n \to \infty$, pass through **every single point** in a 2D unit square!
   - **Fractal Dimension:** $D = 2$ (they fill a 2D area despite being 1D curves). Used in image compression, spatial indexing, and dithering.

---

## 5. Fractals, Grammar-Based Models & Turtle Graphics

### 5.1 Fractals
Introduced by **Benoit Mandelbrot**, a **fractal** is a geometric object exhibiting **self-similarity** across scales and a **fractional (non-integer) dimension**.
- **Exact Self-Similarity:** Deterministic fractals where magnified parts are exact copies of the whole (Koch curve, Sierpiński triangle).
- **Statistical Self-Similarity:** Random fractals used to model natural terrain, clouds, coastlines, and mountains (fractional Brownian motion, midpoint displacement).
- **Self-Similarity Dimension ($D$):** If a shape splits into $N$ self-similar copies, each scaled down by factor $s$:
  $$N = s^D \implies D = \frac{\ln N}{\ln s}$$
- **Complex-Plane Fractals (Mandelbrot & Julia Sets):** Defined by iterating $z_{n+1} = z_n^2 + c$ and coloring points based on whether $|z_n|$ remains bounded or escapes to $\infty$.

### 5.2 Turtle Graphics
A simple, local-coordinate drawing model using a virtual **"turtle"** with state **$(x, y, \theta)$** (position and heading angle):
- `F`: Move forward by step $d$ while **drawing** a line.
- `f`: Move forward by step $d$ **without** drawing.
- `+`: Turn left by angle $\delta$ ($\theta \leftarrow \theta + \delta$).
- `-`: Turn right by angle $\delta$ ($\theta \leftarrow \theta - \delta$).
- `[` and `]`: **Push / Pop** current turtle state $(x, y, \theta)$ onto a stack (essential for drawing branching trees and plants).

### 5.3 Grammar-Based Models (L-Systems / Lindenmayer Systems)
An **L-System** is a parallel string-rewriting grammar $(V, \omega, P)$ used with Turtle Graphics to model organic growth (plants, ferns, algae) and recursive fractals:
- **$V$ (Alphabet):** Symbols (e.g., `F`, `+`, `-`, `[`, `]`).
- **$\omega$ (Axiom):** Starting string.
- **$P$ (Production Rules):** Applied **simultaneously to all symbols** in parallel at every generation step.

*Example (Koch Curve L-System):*  
- $\omega = \text{`F`}$, angle $\delta = 60^\circ$ (or $90^\circ$ for quadratic Koch)  
- Rule: $\text{`F`} \to \text{`F+F--F+F`}$

---

## 6. Ray Tracing

**Ray Tracing** is a physically based global illumination rendering technique that produces photorealistic images with sharp shadows, mirror reflections, and glass refractions.

### 6.1 Backward (Eye-Based) Ray Tracing
Tracing rays from light sources (**forward ray tracing**) wastes nearly all rays because few ever hit the camera. Instead, **backward ray tracing** shoots a **primary (eye) ray** from the camera through each pixel into the 3D scene to find the closest surface intersection $P$.

### 6.2 Secondary Rays Cast from Intersection Point $P$
1. **Shadow Rays:** Cast from $P$ toward each light source. If blocked by any object before reaching the light, $P$ is in shadow for that light.
2. **Reflected Ray ($\mathbf{R}$):** Cast if the surface is shiny/reflective (mirror, metal), using the law of reflection ($\theta_i = \theta_r$):
   $$\mathbf{R} = \mathbf{I} - 2(\mathbf{I} \cdot \mathbf{N})\mathbf{N}$$
3. **Refracted / Transmitted Ray ($\mathbf{T}$):** Cast if the surface is transparent (glass, water), bent according to **Snell's Law** ($n_1 \sin\theta_1 = n_2 \sin\theta_2$).

The final pixel color sums local illumination (Phong/Blinn-Phong) plus recursively traced reflected and refracted contributions (**Whitted Ray Tracing**), terminating at a maximum recursion depth or negligible ray weight.

- **Advantages:** Accurately renders reflections, refractions, caustics, and sharp shadows; naturally handles hidden-surface removal.
- **Disadvantages:** Computationally expensive ($O(\text{pixels} \times \text{objects} \times \text{depth})$), requiring acceleration structures like **BVH (Bounding Volume Hierarchy)** or **octrees**.

---

## 7. Important RTU Exam Questions (Unit 6)

1. **Explain the four steps in designing an animation sequence. Differentiate between key-frame systems, tweening, and morphing.**
2. **What is raster animation? Explain `BitBlt` and Color-Table (LUT) animation.**
3. **Explain Koch curve, Lévy C-curve, Dragon curve, and Space-Filling curves. Calculate the fractal dimension of the Koch curve.**
4. **What are fractals? Differentiate between exact and statistical self-similarity, and explain L-Systems with Turtle Graphics.**
5. **Explain backward ray tracing with a neat diagram showing primary, shadow, reflected, and refracted rays.**
