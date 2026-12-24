---
title: "Unit 4: Three Dimensional Graphics"
subject: "CGM"
semester: 5
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (5IT4-04) Computer Graphics & Multimedia Unit 4 notes: 3D Display Methods, Polygon Surfaces (Tables, Plane Equations, Meshes), Quadric Surfaces, Splines (Cubic, Hermite, Bezier & B-Spline Curves/Surfaces), 3D Transformations (4x4 Homogeneous Matrices), 3D Viewing Pipeline, Parallel & Perspective Projections, and View Volumes."
topics:
  - "3D Display Methods & Polygon Surfaces"
  - "Quadric Surfaces & Cubic Spline Interpolation"
  - "Bezier & B-Spline Curves and Surfaces"
  - "3D Transformations & Composite Matrices"
  - "3D Viewing Pipeline, View Volumes & Projections"
status: "published"
updatedAt: "2026-12-24"
---

## 1. 3D Display Methods & Polygon Surfaces

### 3D Display Methods
To convey 3D depth on a 2D screen, graphics systems use:
- **Parallel & Perspective Projections**
- **Depth Cueing** (fading intensity with distance)
- **Visible Line & Surface Identification** (hidden-line/surface removal)
- **Surface Rendering** (lighting, shading, textures) & **Stereoscopic / VR Views**

### Polygon Surfaces
1. **Polygon Tables**: Store 3D objects in three linked tables:
   - **Vertex Table**: Coordinates $(x, y, z)$ of each vertex $V_i$.
   - **Edge Table**: Pointers to two endpoint vertices for each edge $E_j$.
   - **Surface (Polygon) Table**: Pointers to edges forming each polygonal face $S_k$.
2. **Plane Equations**: Every planar polygon satisfies:
   $$Ax + By + Cz + D = 0$$
   where the outward surface normal $\mathbf{N} = (A, B, C)$ is computed from three non-collinear vertices $V_1, V_2, V_3$ via cross product: $\mathbf{N} = (V_2 - V_1) \times (V_3 - V_1)$.
   - If $Ax + By + Cz + D < 0$, the point is **inside** (behind) the surface; if $> 0$, **outside** (in front).
3. **Polygon Meshes**: Connected sets of polygons (e.g., **Triangle Strips**, **Quadrilateral Meshes**) approximating curved surfaces efficiently.

---

## 2. Quadric Surfaces & Cubic Spline Interpolation

### Quadric Surfaces
Described by second-degree algebraic equations in $(x, y, z)$:
- **Sphere**: $x^2 + y^2 + z^2 = r^2$
- **Ellipsoid**: $\left(\frac{x}{r_x}\right)^2 + \left(\frac{y}{r_y}\right)^2 + \left(\frac{z}{r_z}\right)^2 = 1$
- **Torus**: $\left(r - \sqrt{x^2 + y^2}\right)^2 + z^2 = r_0^2$

### Spline Representations & Continuity
A **spline** is a piecewise polynomial curve $P(u) = (x(u), y(u), z(u))$, $u \in [0, 1]$:
- **Interpolation**: Curve passes **through** every control point.
- **Approximation**: Curve is **guided by** control points without necessarily passing through interior ones.
- **Continuity Conditions** at segment joints:
  - **Parametric ($C^0, C^1, C^2$)**: $C^0$ = positions match; $C^1$ = first derivatives (tangent vectors) match; $C^2$ = second derivatives match.
  - **Geometric ($G^0, G^1, G^2$)**: Tangent *directions* are proportional ($P_1'(1) = k P_2'(0)$), weaker than $C^1$.

### Cubic Spline Interpolation (Hermite Spline)
Defined by two endpoints $P(0), P(1)$ and two endpoint tangent vectors $P'(0), P'(1)$:
$$P(u) = \begin{bmatrix} u^3 & u^2 & u & 1 \end{bmatrix} M_H \begin{bmatrix} P(0) \\ P(1) \\ P'(0) \\ P'(1) \end{bmatrix}, \qquad M_H = \begin{bmatrix} 2 & -2 & 1 & 1 \\ -3 & 3 & -2 & -1 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 \end{bmatrix}$$
*(Other interpolation splines include **Natural Cubic Splines** and **Cardinal / Catmull–Rom Splines**, which estimate tangents from neighboring points.)*

---

## 3. Bézier & B-Spline Curves and Surfaces

### Bézier Curves & Surfaces
Given $n + 1$ control points $P_0, P_1, \dots, P_n$, the **Bézier curve** of degree $n$ is:
$$P(u) = \sum_{k=0}^{n} P_k \, BEZ_{k,n}(u), \qquad BEZ_{k,n}(u) = \binom{n}{k} u^k (1 - u)^{n - k}, \quad 0 \le u \le 1$$
- **Properties**:
  1. Passes through endpoints $P_0$ ($u=0$) and $P_n$ ($u=1$).
  2. **Convex Hull Property**: Curve lies strictly inside the convex hull of its control points (since $\sum BEZ_{k,n}(u) = 1$ and $BEZ_{k,n} \ge 0$).
  3. Tangent at $P_0$ is along $P_1 - P_0$; tangent at $P_n$ is along $P_n - P_{n-1}$.
  4. **Global Control**: Moving any single control point alters the entire curve.
- **Bézier Surface**: Tensor product over $(u, v) \in [0, 1]^2$:
  $$P(u, v) = \sum_{j=0}^{m}\sum_{k=0}^{n} P_{j,k}\,BEZ_{j,m}(u)\,BEZ_{k,n}(v)$$

### B-Spline Curves & Surfaces
$$P(u) = \sum_{k=0}^{n} P_k \, B_{k, d}(u), \qquad u_{\min} \le u \le u_{\max}$$
where $B_{k, d}(u)$ are **Cox–de Boor** blending functions of order $d$ (degree $d - 1$) defined over a non-decreasing **knot vector** $\{u_0, u_1, \dots, u_{n+d}\}$:
- **Advantages over Bézier**:
  1. **Local Control**: Each control point influences only $d$ curve segments.
  2. **Independent Degree**: Degree $d - 1$ is chosen independently of the number of control points $n + 1$.
  3. **B-Spline Surface**: $P(u, v) = \sum_{j=0}^{m}\sum_{k=0}^{n} P_{j,k}\,B_{j,d_1}(u)\,B_{k,d_2}(v)$.

---

## 4. 3D Transformations & Composite Matrices

Using 3D homogeneous coordinates $\begin{bmatrix} x & y & z & 1 \end{bmatrix}^T$ with **$4 \times 4$ matrices**:

- **3D Translation $T(t_x, t_y, t_z)$**:
  $$T = \begin{bmatrix} 1 & 0 & 0 & t_x \\ 0 & 1 & 0 & t_y \\ 0 & 0 & 1 & t_z \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

- **3D Scaling $S(s_x, s_y, s_z)$**:
  $$S = \begin{bmatrix} s_x & 0 & 0 & 0 \\ 0 & s_y & 0 & 0 \\ 0 & 0 & s_z & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

- **3D Coordinate-Axis Rotations** (Right-handed CCW):
  $$R_z(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta & 0 & 0 \\ \sin\theta & \cos\theta & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad R_x(\theta) = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & \cos\theta & -\sin\theta & 0 \\ 0 & \sin\theta & \cos\theta & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \quad R_y(\theta) = \begin{bmatrix} \cos\theta & 0 & \sin\theta & 0 \\ 0 & 1 & 0 & 0 \\ -\sin\theta & 0 & \cos\theta & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

- **Composite Rotation About an Arbitrary 3D Axis**:
  $$M = T(x_1, y_1, z_1) \cdot R_x^{-1}(\alpha) \cdot R_y^{-1}(\beta) \cdot R_z(\theta) \cdot R_y(\beta) \cdot R_x(\alpha) \cdot T(-x_1, -y_1, -z_1)$$

---

## 5. 3D Viewing Pipeline, View Volumes & Projections

### 3D Viewing Pipeline & Coordinates
$$\text{MC} \to \text{WC} \to \text{VC (Viewing Coordinates)} \to \text{Projection Coordinates} \to \text{NVC} \to \text{DC}$$
Viewing coordinates $(u, v, n)$ are defined by a **View Reference Point (VRP)**, **View-Plane Normal ($\mathbf{N}$)**, and **View-Up Vector ($\mathbf{V}$)**.

### Parallel vs. Perspective Projection

| Feature | Parallel Projection | Perspective Projection |
| :--- | :--- | :--- |
| **Projection Rays** | Parallel to each other (COP at $\infty$) | Converge at **Center of Projection (COP)** |
| **View Volume** | **Rectangular Parallelepiped** | **Frustum** (truncated pyramid) |
| **Foreshortening** | No (preserves true measurements & parallel lines) | Yes (distant objects appear smaller; realistic depth) |
| **Subtypes** | **Orthographic** (Front, Top, Side, Isometric); **Oblique** (Cavalier $\alpha=45^\circ$, Cabinet $\tan\alpha = 2$) | **1-point**, **2-point**, **3-point** (based on vanishing points) |

### General Projection Equations & Matrices
1. **Perspective Projection** (COP at origin, view plane at $z = d$):
   $$x_p = x \left(\frac{d}{z}\right), \qquad y_p = y \left(\frac{d}{z}\right), \qquad M_{\text{persp}} = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 1/d & 0 \end{bmatrix}$$
   *(Homogeneous division by $w = z/d$ yields $(x_p, y_p, d)$.)*
2. **Orthographic Parallel Projection** (onto $z = 0$):
   $$M_{\text{ortho}} = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$
3. **General Oblique Parallel Projection** (direction vector $(dx, dy, dz)$ onto $z = z_{vp}$):
   $$x_p = x + (z_{vp} - z)\frac{dx}{dz}, \qquad y_p = y + (z_{vp} - z)\frac{dy}{dz}$$
