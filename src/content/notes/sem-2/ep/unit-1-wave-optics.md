---
title: "Unit 1: Wave Optics"
subject: "EP"
semester: 2
year: 1
unitNumber: 1
description: "Complete RTU 1st Year (1FY2-02/2FY2-02) Engineering Physics Unit 1 notes: Newton's Rings, Michelson's Interferometer, Fraunhofer Single-Slit Diffraction, Plane Diffraction Grating (Construction, Theory & Spectrum), Rayleigh Criterion & Resolving Power of Grating, and X-Ray Diffraction (Bragg's Law)."
topics:
  - "Newton's Rings"
  - "Michelson's Interferometer"
  - "Fraunhofer Single-Slit Diffraction"
  - "Diffraction Grating: Theory & Spectrum"
  - "Rayleigh Criterion & Resolving Power"
  - "X-Ray Diffraction & Bragg's Law"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Newton's Rings

**Newton's Rings** are concentric alternate dark and bright circular interference fringes formed in a **wedge-shaped thin air film** of radially increasing thickness trapped between a **plano-convex lens** of large radius of curvature ($R$) and an optically flat glass plate.

### Theory (Reflected Light, Normal Incidence)
- Effective optical path difference: $\Delta = 2\mu t + \frac{\lambda}{2}$ (extra $\frac{\lambda}{2}$ phase shift occurs at the air–glass lower boundary).
- At the point of contact ($t = 0$), $\Delta = \frac{\lambda}{2} \implies$ **Central spot is always DARK** in reflected light (and bright in transmitted light).
- From geometry of the lens, $t \approx \frac{r^2}{2R} = \frac{D^2}{8R}$:
  - **Dark Ring Condition** ($2\mu t = n\lambda$):
    $$D_n^2 = \frac{4n\lambda R}{\mu} \implies D_n \propto \sqrt{n}$$
  - **Bright Ring Condition** ($2\mu t = (2n-1)\frac{\lambda}{2}$):
    $$D_n^2 = \frac{2(2n-1)\lambda R}{\mu}$$

### Applications
1. **Wavelength ($\lambda$) of Monochromatic Light**:
   $$\lambda = \frac{D_{n+p}^2 - D_n^2}{4 p R} \quad (\text{in air, } \mu = 1)$$
2. **Refractive Index ($\mu$) of a Liquid**:
   $$\mu = \frac{(D_{n+p}^2 - D_n^2)_{\text{air}}}{(D_{n+p}^2 - D_n^2)_{\text{liquid}}}$$

**Solved Example**: *In a Newton's rings setup, $R = 100\text{ cm}$, $D_5 = 0.30\text{ cm}$ and $D_{15} = 0.62\text{ cm}$ (dark rings). Find $\lambda$.*
$$\lambda = \frac{D_{15}^2 - D_5^2}{4(10)(100)} = \frac{0.62^2 - 0.30^2}{4000} = \frac{0.3844 - 0.09}{4000} = 7.36 \times 10^{-5}\text{ cm} = \mathbf{7360\text{ \AA}}$$

---

## 2. Michelson's Interferometer

An optical instrument based on **division of amplitude** that produces interference fringes by splitting a beam into two perpendicular paths and recombining them.

### Construction & Working
- **Components**: Extended monochromatic source $S$, semi-silvered beam splitter **$G_1$** (at $45^\circ$), **Compensating Plate $G_2$** (identical thickness/material to $G_1$, parallel to $G_1$ so both beams pass through equal glass thickness), fixed mirror $M_2$, movable precision mirror $M_1$, and viewing telescope $T$.
- **Path Difference**: $\Delta = 2d\cos\theta + \frac{\lambda}{2}$ (where $d$ is the air-gap difference between $M_1$ and virtual image $M_2'$).
- **Fringe Shapes**:
  - $M_1$ exactly perpendicular to $M_2$ $\to$ **Circular (Haidinger) fringes** (rings collapse/emerge at center as $M_1$ moves).
  - $M_1$ slightly tilted $\to$ **Localized straight fringes**.
  - White light at $d = 0$ $\to$ **Central achromatic dark fringe** flanked by colored fringes.

### Applications
1. **Wavelength ($\lambda$)**: Moving $M_1$ by $\Delta d$ shifts $N$ fringes: $\Delta d = \frac{N\lambda}{2} \implies \lambda = \frac{2\,\Delta d}{N}$.
2. **Wavelength Separation of Close Doublet ($\Delta\lambda$)**:
   $$\Delta\lambda = \frac{\lambda^2}{2\,\Delta d}$$
   where $\Delta d$ is the mirror movement between two consecutive positions of zero fringe visibility.
3. **Refractive Index / Thickness of Thin Plate**: $2(\mu - 1)t = N\lambda$.

---

## 3. Fraunhofer Diffraction from a Single Slit

When a parallel wavefront of wavelength $\lambda$ passes through a narrow slit of width **$e$**:
- **Resultant Intensity**:
  $$I = I_0 \left(\frac{\sin\alpha}{\alpha}\right)^2, \qquad \alpha = \frac{\pi e \sin\theta}{\lambda}$$
- **Positions of Minima** ($\sin\alpha = 0,\ \alpha \neq 0$):
  $$e\sin\theta = \pm n\lambda \qquad (n = 1, 2, 3, \dots)$$
- **Central Maximum** ($\theta = 0$): Brightest ($I = I_0$).
  - **Angular width** $= 2\theta_1 = \frac{2\lambda}{e}$; **Linear width** on screen at focal length $f$: $W = \frac{2\lambda f}{e}$.
- **Secondary Maxima**: Occur approximately at $\alpha = \pm \frac{3\pi}{2}, \pm \frac{5\pi}{2}, \dots$, i.e., $e\sin\theta \approx \pm(2n+1)\frac{\lambda}{2}$, with rapidly decreasing intensities ($1 : \frac{4}{9\pi^2} : \frac{4}{25\pi^2} \approx 1 : 0.045 : 0.016$).

---

## 4. Plane Diffraction Grating

### Construction & Theory
- **Construction**: An optically plane glass plate ruled with $N$ very fine, parallel, equidistant opaque lines using a diamond point (typically $5000\text{-}15000\text{ lines/inch}$).
- **Grating Element ($e + d$)**: Sum of one slit width ($e$) and one opaque line width ($d$). If there are $N'$ lines per cm, then $e + d = \frac{1}{N'}\text{ cm}$.
- **Grating Equation (Principal Maxima)**:
  $$(e + d)\sin\theta = n\lambda \qquad (n = 0, \pm 1, \pm 2, \dots)$$
- **Maximum Order ($n_{\max}$)**: Since $\sin\theta \le 1$, $n_{\max} = \left\lfloor \frac{e+d}{\lambda} \right\rfloor$.
- **Absent Spectra**: An $n$-th order principal maximum is missing if it coincides with a single-slit minimum ($\frac{e+d}{e} = \frac{n}{m}$).
- **Dispersive Power ($\frac{d\theta}{d\lambda}$)**: $\frac{d\theta}{d\lambda} = \frac{n}{(e+d)\cos\theta}$.

### Grating Spectrum (White Light)
- **$n = 0$ (Central Maximum)**: All wavelengths have $\theta = 0 \implies$ **pure white** image.
- **$n = 1, 2, \dots$**: Since $\sin\theta \propto \lambda$, **violet ($\lambda_V \approx 4000\text{ \AA}$) is closest to the center** and **red ($\lambda_R \approx 7500\text{ \AA}$) is farthest** (opposite to a prism spectrum!). Higher orders may overlap.

---

## 5. Rayleigh Criterion & Resolving Power

- **Rayleigh Criterion for Limit of Resolution**: Two close spectral lines (or point sources) are **just resolved** when the **central maximum** of the diffraction pattern of one falls directly on the **first minimum** of the diffraction pattern of the other.
- **Resolving Power of a Diffraction Grating**: Ability to separate two close wavelengths $\lambda$ and $\lambda + d\lambda$:
  $$\text{R.P.} = \frac{\lambda}{d\lambda} = n\,N$$
  where $n$ = order of the spectrum and $N$ = **total number of ruled lines** illuminated on the grating.

---

## 6. X-Ray Diffraction & Bragg's Law

X-rays have wavelengths ($\lambda \approx 0.1\text{-}10\text{ \AA}$) comparable to interatomic spacings in crystals, so crystal lattice planes act as a natural **3D diffraction grating**.

### Bragg's Law
When parallel X-rays strike crystal planes of interplanar spacing $d$ at **glancing angle $\theta$** (angle with the crystal plane, *not* the normal):
- Path difference between rays reflected from two consecutive planes is $2 d \sin\theta$.
- Constructive interference (Bragg reflection peak) occurs when:
  $$2\,d\sin\theta = n\lambda \qquad (n = 1, 2, 3, \dots)$$

**Solved Example**: *X-rays of wavelength $1.54\text{ \AA}$ give a first-order Bragg reflection at glancing angle $\theta = 30^\circ$. Find the interplanar spacing $d$.*
$$d = \frac{n\lambda}{2\sin\theta} = \frac{1 \times 1.54}{2 \sin 30^\circ} = \frac{1.54}{2 \times 0.5} = \mathbf{1.54\text{ \AA}}$$

---

## Quick Exam Revision Checklist

- **Newton's Rings**: Central spot dark; $D_n^2 = 4n\lambda R/\mu$; $\lambda = \frac{D_{n+p}^2 - D_n^2}{4pR}$.
- **Michelson**: Compensating plate $G_2$; $\lambda = \frac{2\Delta d}{N}$; $\Delta\lambda = \frac{\lambda^2}{2\Delta d}$.
- **Single Slit**: Minima $e\sin\theta = n\lambda$; central max width $\frac{2\lambda}{e}$.
- **Grating**: $(e+d)\sin\theta = n\lambda$; **Resolving Power** $= \frac{\lambda}{d\lambda} = nN$.
- **Bragg's Law**: $2d\sin\theta = n\lambda$ ($\theta$ is the glancing angle).
