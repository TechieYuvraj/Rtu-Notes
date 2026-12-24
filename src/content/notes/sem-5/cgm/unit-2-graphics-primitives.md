---
title: "Unit 2: Graphics Primitives"
subject: "CGM"
semester: 5
year: 3
unitNumber: 2
description: "Complete RTU B.Tech (5IT4-04) Computer Graphics & Multimedia Unit 2 notes: Scan Conversion (DDA, Bresenham Line, Midpoint Circle & Ellipse), Fill Area Primitives (Inside-Outside Tests, Scan-Line Polygon Fill, Boundary-Fill & Flood-Fill), Character Generation, Line/Area/Character Attributes, and Aliasing & Anti-Aliasing."
topics:
  - "Scan Conversion: DDA & Bresenham's Line Algorithms"
  - "Midpoint Circle & Midpoint Ellipse Algorithms"
  - "Fill Area Primitives: Inside-Outside, Scan-Line, Boundary & Flood Fill"
  - "Character Generation & Primitive Attributes"
  - "Aliasing & Introduction to Anti-Aliasing"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Scan Conversion of Lines (DDA & Bresenham)

**Scan Conversion (Rasterization)** is the process of converting continuous geometric primitives (points, lines, circles, ellipses) into discrete pixel coordinates on a raster grid.

### A. Digital Differential Analyzer (DDA) Line Algorithm
Given endpoints $(x_1, y_1)$ and $(x_2, y_2)$, let $\Delta x = x_2 - x_1$ and $\Delta y = y_2 - y_1$:
1. $\text{steps} = \max(|\Delta x|, |\Delta y|)$
2. $x_{\text{inc}} = \frac{\Delta x}{\text{steps}}, \qquad y_{\text{inc}} = \frac{\Delta y}{\text{steps}}$
3. Starting at $(x, y) = (x_1, y_1)$, repeat $\text{steps}$ times: plot $(\text{round}(x), \text{round}(y))$, then $x \leftarrow x + x_{\text{inc}}$, $y \leftarrow y + y_{\text{inc}}$.
- **Limitation**: Uses floating-point addition and `round()`, making it slower and prone to cumulative rounding drift.

### B. Bresenham's Line Algorithm ($0 < m < 1$)
Uses **pure integer arithmetic** (fast hardware implementation) by tracking a decision parameter $p_k$ proportional to $(d_1 - d_2)$:
- **Initial Decision Parameter**:
  $$p_0 = 2\Delta y - \Delta x$$
- **At each step $k$** ($x_k$ increments by $1$):
  - **If $p_k < 0$**: Plot $(x_k + 1,\; y_k)$, and $p_{k+1} = p_k + 2\Delta y$.
  - **If $p_k \ge 0$**: Plot $(x_k + 1,\; y_k + 1)$, and $p_{k+1} = p_k + 2\Delta y - 2\Delta x$.

**Worked Example**: Digitize line from $(20, 10)$ to $(30, 18)$:
- $\Delta x = 10$, $\Delta y = 8 \implies 2\Delta y = 16$, $2\Delta y - 2\Delta x = -4$.
- $p_0 = 16 - 10 = \mathbf{6} \ge 0 \implies$ plot $(21, 11)$, $p_1 = 6 - 4 = 2$.
- $p_1 = 2 \ge 0 \implies$ plot $(22, 12)$, $p_2 = 2 - 4 = -2$.
- $p_2 = -2 < 0 \implies$ plot $(23, 12)$, $p_3 = -2 + 16 = 14$, and so on up to $(30, 18)$.

---

## 2. Midpoint Circle & Midpoint Ellipse Algorithms

### A. Midpoint Circle Algorithm
Uses **8-way symmetry**: computing one octant $(x, y)$ from $x = 0$ to $x = y$ gives $(\pm x, \pm y)$ and $(\pm y, \pm x)$ (shifted by center $(x_c, y_c)$).
- Circle function: $f_{\text{circle}}(x, y) = x^2 + y^2 - r^2$.
- **Start**: $(x_0, y_0) = (0, r)$, initial parameter $p_0 = 1 - r$ (integer).
- **At each step $k$** while $x_k < y_k$:
  - **If $p_k < 0$**: Next point $(x_k + 1,\; y_k)$, $\quad p_{k+1} = p_k + 2x_{k+1} + 1$.
  - **If $p_k \ge 0$**: Next point $(x_k + 1,\; y_k - 1)$, $\quad p_{k+1} = p_k + 2x_{k+1} + 1 - 2y_{k+1}$.

### B. Midpoint Ellipse Algorithm
Uses **4-way symmetry** $(\pm x, \pm y)$ for $\frac{x^2}{r_x^2} + \frac{y^2}{r_y^2} = 1$, split into two regions in the first quadrant from $(0, r_y)$ to $(r_x, 0)$:
1. **Region 1** ($2r_y^2 x < 2r_x^2 y$, slope $|m| < 1$, unit steps in $x$):
   $$p_{1,0} = r_y^2 - r_x^2 r_y + \frac{1}{4}r_x^2$$
   - If $p_{1,k} < 0$: $(x_k+1, y_k)$, $p_{1,k+1} = p_{1,k} + 2r_y^2 x_{k+1} + r_y^2$.
   - If $p_{1,k} \ge 0$: $(x_k+1, y_k-1)$, $p_{1,k+1} = p_{1,k} + 2r_y^2 x_{k+1} - 2r_x^2 y_{k+1} + r_y^2$.
2. **Region 2** ($2r_y^2 x \ge 2r_x^2 y$, slope $|m| \ge 1$, unit steps in $y$):
   $$p_{2,0} = r_y^2\left(x_0 + \frac{1}{2}\right)^2 + r_x^2(y_0 - 1)^2 - r_x^2 r_y^2$$
   - If $p_{2,k} > 0$: $(x_k, y_k-1)$, $p_{2,k+1} = p_{2,k} - 2r_x^2 y_{k+1} + r_x^2$.
   - If $p_{2,k} \le 0$: $(x_k+1, y_k-1)$, $p_{2,k+1} = p_{2,k} + 2r_y^2 x_{k+1} - 2r_x^2 y_{k+1} + r_x^2$.

---

## 3. Fill Area Primitives

### Inside–Outside Tests
1. **Odd–Even (Parity) Rule**: Draw a ray from point $P$ to infinity; count intersections with polygon edges (not passing through vertices). **Odd** count $\implies$ Inside; **Even** count $\implies$ Outside.
2. **Non-Zero Winding Number Rule**: Assign directions to edges; count $+1$ for right-to-left crossings and $-1$ for left-to-right crossings along the ray. **Non-zero** sum $\implies$ Inside (handles self-intersecting polygons).

### Scan-Line Polygon Filling
- Processes horizontal scan lines from $y_{\min}$ to $y_{\max}$ using an **Edge Table (ET)** and **Active Edge Table (AET)**.
- For each scan line, sort active edge $x$-intersections in ascending order and fill pixel spans between pairs $(x_1, x_2), (x_3, x_4), \dots$
- Incremental update per scan line: $x_{k+1} = x_k + \frac{1}{m}$. At shared vertices where $y$ increases or decreases monotonically, shorten one edge by $1$ scan line to preserve even intersection parity.

### Seed-Fill Algorithms (Boundary-Fill vs. Flood-Fill)
| Algorithm | Stopping Condition | When Used | Connectivity |
| :--- | :--- | :--- | :--- |
| **Boundary-Fill** | Stops when pixel matches **`boundary_color`** | Region enclosed by a single uniform boundary color | **4-connected** (N, S, E, W) or **8-connected** (includes diagonals; may leak through 1-pixel diagonal gaps) |
| **Flood-Fill** | Replaces all connected pixels matching **`old_color`** with `new_color` | Region bounded by **multiple different colors** | 4-connected or 8-connected |

---

## 4. Character Generation & Primitive Attributes

### Character Generation Methods
1. **Bitmap (Raster) Font**: Each character is stored as a fixed rectangular pixel array (fast to render, jagged when scaled).
2. **Outline / Stroke Font**: Characters defined by straight line segments and Bézier/spline curves (e.g., TrueType, PostScript) — scales cleanly to any size.
3. **Starburst Method**: Fixed $24$-line-segment pattern (used in older vector displays).

### Output Primitive Attributes
- **Line Attributes**: **Type** (solid, dashed, dotted), **Width** (thick lines via vertical/horizontal spans + butt/round/projecting caps and miter/round/bevel joins), **Color**, and **Pen/Brush** styles.
- **Area-Fill Attributes**: **Fill Style** (hollow, solid, pattern/hatch), **Pattern Reference Point**, and **Fill/Edge Color**.
- **Character Attributes**: **Font/Typeface**, **Size**, **Color**, **Spacing**, **Orientation** (character up-vector), **Path** (right, left, up, down), and **Alignment**.

---

## 5. Aliasing & Introduction to Anti-Aliasing

- **Aliasing**: Visual artifacts — jagged **"staircase" edges** on diagonal lines/curves, vanishing thin features, or temporal strobing — caused by **undersampling** a continuous image on a discrete pixel grid below the **Nyquist sampling frequency** ($f_s < 2 f_{\max}$).
- **Anti-Aliasing**: Techniques that reduce jaggedness by smoothing intensity transitions along primitive boundaries rather than setting pixels strictly ON or OFF:
  1. **Supersampling (Post-filtering)**: Render at a higher subpixel resolution (e.g., $4 \times 4$ subpixels per pixel) and average the subpixel colors to determine final pixel intensity.
  2. **Area Sampling (Pre-filtering)**: Assign pixel brightness proportional to the **area of the pixel** covered by the line/primitive (treating lines as finite-width rectangles).
  3. **Pixel Phasing**: Micro-shifting pixel positions slightly along scan lines (hardware CRT technique).
