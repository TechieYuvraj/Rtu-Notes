---
title: "Unit 5: Image Segmentation & Representation"
subject: "DIP"
semester: 6
year: 3
unitNumber: 5
description: "Complete RTU B.Tech (6IT3-01) Digital Image Processing Unit 5 notes: Point, line & edge detection (Roberts, Prewitt, Sobel, LoG, Canny), thresholding (Global, Otsu, Adaptive), edge linking & Hough transform, region-based segmentation (growing, split & merge), boundary representation (chain codes, signatures, skeletons), and boundary descriptors (shape numbers, Fourier descriptors)."
topics:
  - "Point, Line & Edge Detection (Sobel, Prewitt, LoG, Canny)"
  - "Thresholding (Global, Otsu's Method & Adaptive)"
  - "Edge Linking & Hough Transform"
  - "Region-Based Segmentation (Region Growing, Split & Merge)"
  - "Boundary Representation (Chain Codes, Polygonal, Signatures, Skeletons)"
  - "Boundary Descriptors (Shape Numbers & Fourier Descriptors)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 5: Image Segmentation & Representation

> **RTU Syllabus (`6IT3-01: Digital Image Processing` — SN 6, 05 Hours):**  
> *Image Segmentation & Representation: Point, Line and Edge Detection, Thresholding, Edge and Boundary linking, Hough transforms, Region Based Segmentation, Boundary representation, Boundary Descriptors.*

---

## 1. Point, Line & Edge Detection

**Image segmentation** partitions an image into meaningful regions or objects based on two fundamental intensity properties: **discontinuity** (points, lines, edges) and **similarity** (thresholding, region growing, splitting/merging).

For any $3 \times 3$ spatial mask with weights $w_1 \dots w_9$ over pixels $z_1 \dots z_9$, the response is $R = \sum_{i=1}^{9} w_i z_i$.

### 1.1 Point Detection
Detects isolated pixels whose intensity differs sharply from their uniform background using the Laplacian-like mask:
$$w_{\text{point}} = \begin{bmatrix} -1 & -1 & -1 \\ -1 & 8 & -1 \\ -1 & -1 & -1 \end{bmatrix}$$
An isolated point is detected if **$|R| \ge T$** (where $T > 0$ is a threshold).

### 1.2 Line Detection
Uses four $3 \times 3$ directional masks (Horizontal, $+45^\circ$, Vertical, $-45^\circ$), each summing to `0` with center line weights `+2` and off-line weights `-1`:
$$H = \begin{bmatrix} -1 & -1 & -1 \\ 2 & 2 & 2 \\ -1 & -1 & -1 \end{bmatrix}, \quad V = \begin{bmatrix} -1 & 2 & -1 \\ -1 & 2 & -1 \\ -1 & 2 & -1 \end{bmatrix}$$
If $|R_i| > |R_j|$ for all $j \ne i$ and $|R_i| > T$, the pixel belongs to a line in direction $i$.

### 1.3 Edge Detection
An **edge** is a boundary between two regions with distinct gray levels (step, ramp, or roof edges).

1. **First-Order Derivative (Gradient $\nabla f = [G_x, G_y]^T$):**
   - Magnitude: $M(x, y) = \sqrt{G_x^2 + G_y^2} \approx |G_x| + |G_y|$; Direction: $\alpha(x, y) = \tan^{-1}(G_y / G_x)$.
   - **Roberts Cross-Gradient ($2\times 2$):** $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}, \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ (fast, sensitive to noise).
   - **Prewitt ($3\times 3$):** $G_x = \begin{bmatrix} -1 & -1 & -1 \\ 0 & 0 & 0 \\ 1 & 1 & 1 \end{bmatrix}$ (uniform smoothing).
   - **Sobel ($3\times 3$):** $G_x = \begin{bmatrix} -1 & -2 & -1 \\ 0 & 0 & 0 \\ 1 & 2 & 1 \end{bmatrix}$ (weight `2` at center provides better noise suppression).

2. **Second-Order Derivative — Marr–Hildreth (LoG):**
   - Smooths the image with a Gaussian $G(x,y)$ and applies the Laplacian $\nabla^2$ (**Laplacian of Gaussian — LoG**, "Mexican hat" operator), locating edges at **zero-crossings**.

3. **Canny Edge Detector (Optimal Edge Detector):**
   1. Smooth image with a Gaussian filter to reduce noise.
   2. Compute gradient magnitude and angle using Sobel masks.
   3. **Non-Maximum Suppression (NMS):** Thin wide ridges down to 1-pixel edges by keeping only local maxima along the gradient direction.
   4. **Hysteresis (Double) Thresholding:** Uses $T_H$ (strong edges) and $T_L$ (weak edges); weak edges are kept *only* if connected to strong edges.

---

## 2. Thresholding

Separates foreground objects from background using intensity threshold(s) $T$:
$$g(x, y) = \begin{cases} 1 & \text{if } f(x, y) > T \\ 0 & \text{if } f(x, y) \le T \end{cases}$$

1. **Basic Global Thresholding (Iterative):**
   1. Pick initial $T$ (e.g., mean intensity).
   2. Segment pixels into $G_1$ ($> T$) and $G_2$ ($\le T$); compute their means $\mu_1$ and $\mu_2$.
   3. Update $T_{\text{new}} = \frac{1}{2}(\mu_1 + \mu_2)$ until $|T_{\text{new}} - T| < \Delta T$.
2. **Otsu's Optimal Global Thresholding:**
   - Automatically selects the threshold $k^*$ that **maximizes the between-class variance $\sigma_B^2(k)$**:
     $$\sigma_B^2(k) = P_1(k) P_2(k) \left[ m_1(k) - m_2(k) \right]^2$$
     *(equivalently minimizes within-class variance).*
3. **Adaptive / Local Thresholding:** Computes a separate threshold $T(x, y)$ for each pixel's local neighborhood (essential when **illumination is uneven** across the image).

---

## 3. Edge Linking & Hough Transform

Detected edge pixels are often fragmented due to noise or breaks in illumination. **Edge linking** connects them into meaningful boundaries:

### 3.1 Local Processing
Two edge pixels $(x, y)$ and $(x_0, y_0)$ in a $3\times 3$ neighborhood are linked if both their **gradient magnitude** and **gradient direction** are similar:
$$|M(x, y) - M(x_0, y_0)| \le E \quad \text{and} \quad |\alpha(x, y) - \alpha(x_0, y_0)| \le A$$

### 3.2 Hough Transform (Global Edge Linking)
Finds collinear edge points (or circles/ellipses) globally, even with large gaps or noise.
- Using slope–intercept $y = mx + c$ fails for vertical lines ($m \to \infty$).
- Instead, Hough Transform uses the **normal representation** of a line:
  $$x \cos\theta + y \sin\theta = \rho$$
  where $\rho$ is the perpendicular distance from the origin and $\theta \in [-90^\circ, 90^\circ]$ is its angle.
- **Algorithm:**
  1. Each edge point $(x_i, y_i)$ in image space maps to a **sinusoidal curve** in $(\rho, \theta)$ **accumulator space**.
  2. Quantize $(\rho, \theta)$ into accumulator cells $A(p, q)$ initialized to `0`, and increment every cell along each edge point's curve.
  3. **Collinear points** in $(x, y)$ intersect at a common $(\rho_0, \theta_0)$ cell, producing a high **peak** in $A(p, q)$!

---

## 4. Region-Based Segmentation

1. **Region Growing:**
   - Starts from a set of **seed pixels** and iteratively appends neighboring pixels that satisfy a **homogeneity predicate $Q$** (e.g., $|f(x, y) - \mu_{\text{region}}| \le T$).
   - Stops when no more pixels satisfy $Q$.

2. **Region Splitting and Merging (Quadtree):**
   - Starts with the entire image $R$.
   - **Split:** If a region $R_i$ is **not** homogeneous ($Q(R_i) = \text{FALSE}$), split it into **four disjoint quadrants** (quadtree).
   - **Merge:** Merge any two adjacent regions $R_j, R_k$ if their union is homogeneous ($Q(R_j \cup R_k) = \text{TRUE}$).
   - Repeat until no further splits or merges are possible.

---

## 5. Boundary Representation

Once a region is segmented, its external boundary is represented compactly:

1. **Chain Codes (Freeman 4-Directional & 8-Directional):**
   - Represents a boundary by a connected sequence of unit-length directional segments (`0–3` for 4-connected, `0–7` for 8-connected).
   - **Normalization for Starting Point:** Treat the chain code as a circular number and cyclically shift it to obtain the **minimum-magnitude integer**.
   - **Normalization for Rotation:** Use the **First Difference** (counting counter-clockwise direction changes modulo $4$ or $8$), which is **rotation-invariant**!
2. **Polygonal Approximations:** Approximates a boundary with a minimum-perimeter polygon (MPP) or iterative split/merge segments.
3. **Signatures:** A 1D functional representation of a 2D boundary, most commonly plotting the **radial distance $r(\theta)$ from the centroid** versus angle $\theta$.
4. **Skeletons (Medial Axis Transform — MAT):** Reduces a region to a 1-pixel-wide graph of points equidistant from at least two boundary points (used for OCR and shape matching).

---

## 6. Boundary Descriptors

Descriptors quantify a boundary's geometry for classification:

1. **Simple Geometric Descriptors:**
   - **Boundary Length:** Number of pixels along the contour.
   - **Diameter:** $\max_{i, j} D(p_i, p_j)$ (major axis).
   - **Eccentricity:** Ratio of major axis length to minor axis length (of the minimum enclosing rectangle).
2. **Shape Numbers:**
   - Defined as the **first difference of smallest magnitude** of a Freeman chain code.
   - The **Order $n$** of a shape number is the number of digits in its representation (always even for closed 4-connected boundaries).
3. **Fourier Descriptors:**
   - Treat each $K$-point closed boundary $(x_k, y_k)$ as a sequence of complex numbers:
     $$s(k) = x(k) + j\,y(k), \quad k = 0, 1, \dots, K-1$$
   - Compute the 1D DFT:
     $$a(u) = \sum_{k=0}^{K-1} s(k) \, e^{-j 2\pi u k / K}$$
   - The coefficients $a(u)$ are the **Fourier Descriptors**. Retaining only the first $P \ll K$ low-frequency descriptors reconstructs the global shape while discarding high-frequency noise!
   - **Invariance:** Translation shifts only $a(0)$; Scaling multiplies all $a(u)$ by a constant; Rotation multiplies all $a(u)$ by $e^{j\theta}$ (so $|a(u)|$ is rotation-invariant).

---

## 7. Important RTU Exam Questions (Unit 5)

1. **Explain Point, Line, and Edge detection masks (Roberts, Prewitt, Sobel, LoG, Canny).**
2. **What is Thresholding? Explain Global Iterative Thresholding and Otsu's Method.**
3. **Explain the Hough Transform for edge linking using the $(\rho, \theta)$ normal representation.**
4. **Explain Region Growing and Region Splitting & Merging (Quadtree) with an example.**
5. **Explain Freeman Chain Codes, Shape Numbers, Signatures, and Fourier Descriptors for boundary representation and description.**
