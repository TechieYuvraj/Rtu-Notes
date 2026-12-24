---
title: "Unit 3: Two Dimensional Graphics"
subject: "CGM"
semester: 5
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (5IT4-04) Computer Graphics & Multimedia Unit 3 notes: 2D Transformations (Translation, Rotation, Scaling, Reflection, Shearing), Homogeneous Coordinates & Composite Matrices, 2D Viewing Pipeline & Window-to-Viewport Mapping, Point & Line Clipping (Cohen-Sutherland, Liang-Barsky, NLN), and Polygon Clipping (Sutherland-Hodgman)."
topics:
  - "2D Transformations & Homogeneous Coordinates"
  - "Composite Transformations, Reflection & Shearing"
  - "2D Viewing Pipeline & Window-to-Viewport Transformation"
  - "Line Clipping: Cohen-Sutherland, Liang-Barsky & NLN"
  - "Polygon Clipping: Sutherland-Hodgman & Weiler-Atherton"
status: "published"
updatedAt: "2026-12-24"
---

## 1. 2D Transformations & Homogeneous Coordinates

Representing a 2D point $(x, y)$ in **Homogeneous Coordinates** as a column vector $\begin{bmatrix} x \\ y \\ 1 \end{bmatrix}$ allows Translation, Rotation, and Scaling to all be written uniformly as **$3 \times 3$ matrix multiplications** ($P' = M \cdot P$):

1. **Translation $T(t_x, t_y)$**:
   $$T(t_x, t_y) = \begin{bmatrix} 1 & 0 & t_x \\ 0 & 1 & t_y \\ 0 & 0 & 1 \end{bmatrix} \implies x' = x + t_x,\; y' = y + t_y$$

2. **Rotation $R(\theta)$** *(Counter-clockwise about origin)*:
   $$R(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{bmatrix} \implies \begin{aligned} x' &= x\cos\theta - y\sin\theta \\ y' &= x\sin\theta + y\cos\theta \end{aligned}$$

3. **Scaling $S(s_x, s_y)$** *(Relative to origin)*:
   $$S(s_x, s_y) = \begin{bmatrix} s_x & 0 & 0 \\ 0 & s_y & 0 \\ 0 & 0 & 1 \end{bmatrix} \implies x' = s_x x,\; y' = s_y y$$

---

## 2. Composite Transformations, Reflection & Shearing

Applying transformations $M_1$, then $M_2$, then $M_3$ yields $P' = (M_3 M_2 M_1) P$. Matrix multiplication is **associative** but **not commutative** in general.

- **Rotation about an Arbitrary Pivot Point $(x_p, y_p)$**:
  $$M = T(x_p, y_p) \cdot R(\theta) \cdot T(-x_p, -y_p)$$
- **Scaling about an Arbitrary Fixed Point $(x_f, y_f)$**:
  $$M = T(x_f, y_f) \cdot S(s_x, s_y) \cdot T(-x_f, -y_f)$$

### Reflection ($180^\circ$ / Mirror) Matrices
- **About $x$-axis** ($y \to -y$): $\begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$
- **About $y$-axis** ($x \to -x$): $\begin{bmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$
- **About origin** ($x \to -x, y \to -y$): $\begin{bmatrix} -1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$
- **About line $y = x$** ($x \leftrightarrow y$): $\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

### Shearing
Distorts shape by shifting coordinates proportionally to the other coordinate:
- **$X$-Shear ($sh_x$)**: $x' = x + sh_x \cdot y$, $y' = y \implies SH_x = \begin{bmatrix} 1 & sh_x & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$
- **$Y$-Shear ($sh_y$)**: $x' = x$, $y' = y + sh_y \cdot x \implies SH_y = \begin{bmatrix} 1 & 0 & 0 \\ sh_y & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

---

## 3. 2D Viewing Pipeline & Window-to-Viewport Transformation

### 2D Viewing Pipeline
$$\text{Modeling (MC)} \to \text{World (WC)} \to \text{Viewing (VC)} \to \text{Normalized Viewing (NVC)} \to \text{Device (DC)}$$
- **Window**: Rectangular region in **World Coordinates** specifying *what* is to be viewed.
- **Viewport**: Rectangular region on the **Display Device** specifying *where* it is displayed.

### Window-to-Viewport Mapping
Mapping $(x_w, y_w)$ from window $[xw_{\min}, xw_{\max}] \times [yw_{\min}, yw_{\max}]$ to viewport $[xv_{\min}, xv_{\max}] \times [yv_{\min}, yv_{\max}]$ preserves relative proportions:
$$x_v = xv_{\min} + (x_w - xw_{\min}) s_x, \qquad y_v = yv_{\min} + (y_w - yw_{\min}) s_y$$
where the scaling factors are:
$$s_x = \frac{xv_{\max} - xv_{\min}}{xw_{\max} - xw_{\min}}, \qquad s_y = \frac{yv_{\max} - yv_{\min}}{yw_{\max} - yw_{\min}}$$
*(If $s_x \ne s_y$, the image appears stretched; equal aspect ratios preserve proportions.)*

---

## 4. Point & Line Clipping Algorithms

- **Point Clipping**: A point $(x, y)$ is visible iff $xw_{\min} \le x \le xw_{\max}$ and $yw_{\min} \le y \le yw_{\max}$.

### A. Cohen–Sutherland Line Clipping
Divides the 2D plane into $9$ regions using a **4-bit Region Code (Outcode) `TBRL`** (Top, Bottom, Right, Left):
- Bit 4 (MSB, `T`): $1$ if $y > y_{\max}$
- Bit 3 (`B`): $1$ if $y < y_{\min}$
- Bit 2 (`R`): $1$ if $x > x_{\max}$
- Bit 1 (LSB, `L`): $1$ if $x < x_{\min}$

**Algorithm**:
1. Compute outcodes $C_1, C_2$ for endpoints $P_1, P_2$.
2. **Trivial Accept**: If `C1 == 0000` **AND** `C2 == 0000`, accept line.
3. **Trivial Reject**: If `(C1 & C2) != 0000` (bitwise AND is non-zero), both endpoints lie outside the same boundary $\implies$ reject line.
4. **Subdivide**: Pick an outside endpoint, find its intersection with the corresponding clip edge using $y = y_1 + m(x - x_1)$ or $x = x_1 + (y - y_1)/m$, replace the outside endpoint, and repeat.

### B. Liang–Barsky Line Clipping
Uses parametric line equations $x = x_1 + u\Delta x$, $y = y_1 + u\Delta y$ ($0 \le u \le 1$), where $\Delta x = x_2 - x_1$, $\Delta y = y_2 - y_1$.
The clip conditions form $4$ inequalities $u\,p_k \le q_k$:
- $p_1 = -\Delta x,\; q_1 = x_1 - x_{\min}$ (Left)
- $p_2 = \Delta x,\; q_2 = x_{\max} - x_1$ (Right)
- $p_3 = -\Delta y,\; q_3 = y_1 - y_{\min}$ (Bottom)
- $p_4 = \Delta y,\; q_4 = y_{\max} - y_1$ (Top)

**Algorithm**:
1. If $p_k = 0$ and $q_k < 0$, line is parallel and outside $\implies$ **reject**.
2. Compute $u_1 = \max\left(0,\; \{q_k/p_k \mid p_k < 0\}\right)$ and $u_2 = \min\left(1,\; \{q_k/p_k \mid p_k > 0\}\right)$.
3. If $u_1 > u_2$, **reject**; else clipped endpoints correspond to parameters $u_1$ and $u_2$. *(Faster than Cohen–Sutherland as it computes intersections only once.)*

### C. Nicholl–Lee–Nicholl (NLN) Line Clipping
Partitions the 2D space around endpoint $P_1$ into non-overlapping angular regions (depending on whether $P_1$ is inside, in an edge region, or in a corner region) so it avoids redundant intersection calculations performed by Cohen–Sutherland. Works strictly for **2D** windows.

---

## 5. Polygon Clipping (Sutherland–Hodgman)

### Sutherland–Hodgman Algorithm
Clips a polygon sequentially against all $4$ clip boundaries (Left $\to$ Right $\to$ Bottom $\to$ Top). For each directed edge $V_1 \to V_2$ against a boundary, there are **$4$ cases**:
1. **Inside $\to$ Inside**: Output $V_2$.
2. **Inside $\to$ Outside**: Output intersection point $I$.
3. **Outside $\to$ Outside**: Output **nothing**.
4. **Outside $\to$ Inside**: Output $I$, then $V_2$.

- **Limitation**: Works cleanly for **convex** polygons; clipping **concave** polygons may produce extraneous connecting lines along boundaries (solved by the **Weiler–Atherton** polygon clipping algorithm).

---

## 6. Worked Numerical Example

**Example (Cohen–Sutherland Clipping):** Clip line $P_1(10, 30)$ to $P_2(80, 90)$ against window $(x_{\min}=20, y_{\min}=20)$ and $(x_{\max}=90, y_{\max}=70)$.
- Outcode of $P_1(10, 30)$: $x < 20 \implies$ `0001` (`L`).
- Outcode of $P_2(80, 90)$: $y > 70 \implies$ `1000` (`T`).
- `C1 & C2 = 0001 & 1000 = 0000` (not trivially rejected). Slope $m = \frac{90 - 30}{80 - 10} = \frac{60}{70} = \frac{6}{7}$.
- Clip $P_1$ at Left ($x = 20$): $y = 30 + \frac{6}{7}(20 - 10) = 38.57 \implies P_1'(20, 38.57)$ (`0000`).
- Clip $P_2$ at Top ($y = 70$): $x = 80 + \frac{7}{6}(70 - 90) = 56.67 \implies P_2'(56.67, 70)$ (`0000`).
- Both endpoints are `0000` $\implies$ **Accepted segment**: $(20, 38.57)$ to $(56.67, 70)$.
