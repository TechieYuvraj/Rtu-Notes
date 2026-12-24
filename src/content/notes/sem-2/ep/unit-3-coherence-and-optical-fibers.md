---
title: "Unit 3: Coherence and Optical Fibers"
subject: "EP"
semester: 2
year: 1
unitNumber: 3
description: "Complete RTU 1st Year (1FY2-02/2FY2-02) Engineering Physics Unit 3 notes: Spatial and Temporal Coherence, Coherence Length, Coherence Time & Q-Factor, Fringe Visibility & Spectral Purity, Optical Fiber as Waveguide, Acceptance Angle, Numerical Aperture, and Applications."
topics:
  - "Spatial and Temporal Coherence"
  - "Coherence Length, Coherence Time & Q-Factor"
  - "Visibility as a Measure of Coherence & Spectral Purity"
  - "Optical Fiber as an Optical Waveguide"
  - "Acceptance Angle, Acceptance Cone & Numerical Aperture"
  - "Applications of Optical Fibers"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Coherence: Spatial and Temporal Coherence

**Coherence** is the property of two or more light waves to maintain a **constant phase relationship** with each other over space and time. Stationary, sustained interference patterns are observable only when the interfering beams are coherent.

| Type | Definition | Governing Factor | Experimental Example |
| :--- | :--- | :--- | :--- |
| **Temporal Coherence** (Longitudinal) | Phase correlation between waves at the **same point** in space at **two different instants** of time ($t$ and $t + \tau$). | Monochromaticity / spectral purity ($\Delta\nu$, $\Delta\lambda$). | Michelson Interferometer (path difference $\Delta x = 2d$). |
| **Spatial Coherence** (Transverse / Lateral) | Phase correlation between waves at **two different points** in space at the **same instant** of time. | Finite size of the light source ($s$) and angular spread. | Young's Double-Slit Experiment (slit $S$ illuminating $S_1, S_2$). |

### Spatial Coherence Condition (Young's Double Slit)
If an extended source of width $s$ is placed at distance $D$ from two slits separated by $d$, good spatial coherence is maintained when:
$$d \ll \frac{\lambda D}{s} \quad \text{or} \quad l_s \approx \frac{\lambda}{\theta}$$
where $\theta = s/D$ is the angular diameter of the source and $l_s$ is the **spatial (transverse) coherence length**.

---

## 2. Coherence Time, Coherence Length & Quality ($Q$) Factor

A real light source emits finite wave trains (wave packets) of duration $\tau_c$ rather than an infinite monochromatic wave.

### Coherence Time ($\tau_c$)
The average time interval over which the phase of a light wave remains predictable and constant (duration of a single wave train). It is inversely proportional to the spectral bandwidth $\Delta\nu$:
$$\tau_c = \frac{1}{\Delta\nu}$$

### Coherence Length ($L_c$)
The spatial length of a wave train over which the wave maintains phase coherence (maximum optical path difference for which interference fringes are visible):
$$L_c = c\,\tau_c = \frac{c}{\Delta\nu}$$
Since $\nu = \frac{c}{\lambda}$, differentiating gives $|\Delta\nu| = \frac{c\,\Delta\lambda}{\lambda^2}$, so:
$$L_c = \frac{\lambda^2}{\Delta\lambda}, \qquad \tau_c = \frac{\lambda^2}{c\,\Delta\lambda}$$
- **Typical values**:
  - Ordinary thermal source (Sodium lamp): $\tau_c \sim 10^{-10}\text{ s}$, $L_c \sim 3\text{ cm}$.
  - He–Ne Laser ($\Delta\nu \sim 10^6\text{ Hz}$): $\tau_c \sim 10^{-6}\text{ s}$, $L_c \sim 300\text{ m}$ (up to $\text{km}$ for stabilized lasers).

### Quality Factor ($Q$) for Light
The **Quality Factor ($Q$)** is a dimensionless measure of the **monochromaticity / spectral purity** of a light source, defined as the ratio of the central frequency $\nu$ (or central wavelength $\lambda$) to the spectral line width $\Delta\nu$ (or $\Delta\lambda$):
$$Q = \frac{\nu}{\Delta\nu} = \frac{\lambda}{\Delta\lambda} = \nu\,\tau_c = \frac{L_c}{\lambda}$$
- Physically, $Q$ represents the number of oscillations in a wave train during the coherence time $\tau_c$ (or the number of wavelengths in the coherence length $L_c$).
- Higher $Q \implies$ narrower spectral width $\implies$ higher temporal coherence (e.g., $Q_{\text{laser}} \gg Q_{\text{ordinary source}}$).

---

## 3. Visibility as a Measure of Coherence & Spectral Purity

When two waves of intensities $I_1$ and $I_2$ interfere, the **fringe visibility ($V$)** (Michelson's contrast) quantifies the sharpness of the interference pattern:
$$V = \frac{I_{\max} - I_{\min}}{I_{\max} + I_{\min}}$$
For partially coherent beams with complex degree of coherence $\gamma_{12}(\tau)$ (where $0 \le |\gamma_{12}| \le 1$):
$$I = I_1 + I_2 + 2\sqrt{I_1 I_2}\,|\gamma_{12}(\tau)|\cos\delta$$
$$I_{\max} = I_1 + I_2 + 2\sqrt{I_1 I_2}\,|\gamma_{12}|, \qquad I_{\min} = I_1 + I_2 - 2\sqrt{I_1 I_2}\,|\gamma_{12}|$$
Substituting into the visibility formula:
$$V = \frac{2\sqrt{I_1 I_2}}{I_1 + I_2}\,|\gamma_{12}(\tau)|$$
- **Special Case ($I_1 = I_2$)**:
  $$V = |\gamma_{12}(\tau)|$$
  - **$|\gamma_{12}| = 1 \implies V = 1$**: Perfectly coherent light (sharpest fringes, $I_{\min} = 0$).
  - **$0 < |\gamma_{12}| < 1 \implies 0 < V < 1$**: Partially coherent light.
  - **$|\gamma_{12}| = 0 \implies V = 0$**: Incoherent light (uniform illumination, no fringes).

### Relation to Spectral Purity
As optical path difference $\Delta x = c\tau$ increases in an interferometer, $|\gamma_{12}(\tau)|$ decays toward zero (for a Gaussian/Lorentzian line, $V(\Delta x) \propto e^{-\Delta x / L_c}$). Fringes disappear when $\Delta x \gtrsim L_c = \frac{\lambda^2}{\Delta\lambda}$. Thus, measuring visibility $V$ as a function of path difference directly measures **temporal coherence** and **spectral purity** ($\Delta\lambda$).

---

## 4. Optical Fiber as an Optical Waveguide

An **optical fiber** is a thin, flexible, hair-sized dielectric waveguide (made of ultra-pure silica glass $\text{SiO}_2$ or plastic) that guides light signals over long distances with minimal loss using **Total Internal Reflection (TIR)**.

### Structure of an Optical Fiber
1. **Core**: Innermost cylindrical region of high refractive index ($n_1$), through which light propagates.
2. **Cladding**: Concentric layer surrounding the core with a slightly lower refractive index ($n_2 < n_1$). It ensures TIR at the core–cladding interface, reduces scattering loss, and adds mechanical strength.
3. **Buffer / Protective Jacket**: Outer polymer coating (polyurethane/PVC) protecting the fiber from moisture, abrasion, and mechanical damage.

### Principle of Operation: Total Internal Reflection (TIR)
Light entering the core strikes the core–cladding boundary at an angle $\phi$ (with respect to the normal). For TIR to occur:
1. Light must travel from a **denser medium (core, $n_1$)** to a **rarer medium (cladding, $n_2$)**, i.e., $n_1 > n_2$.
2. The angle of incidence $\phi$ at the core–cladding interface must exceed the **critical angle ($\phi_c$)**:
   $$\sin\phi_c = \frac{n_2}{n_1} \implies \phi > \phi_c = \sin^{-1}\left(\frac{n_2}{n_1}\right)$$

### Types of Optical Fibers
- **Based on Refractive Index Profile**:
  - **Step-Index Fiber**: Core has uniform refractive index $n_1$, dropping abruptly to $n_2$ at the cladding.
  - **Graded-Index (GRIN) Fiber**: Refractive index of the core decreases smoothly (parabolically) from $n_1$ at the axis to $n_2$ at the cladding, reducing **intermodal dispersion** by bending rays continuously.
- **Based on Modes of Propagation**:
  - **Single-Mode Fiber (SMF)**: Small core diameter ($\sim 8-10\,\mu\text{m}$), supports only one mode ($V < 2.405$), negligible modal dispersion, ideal for long-haul high-bandwidth communication.
  - **Multi-Mode Fiber (MMF)**: Larger core diameter ($\sim 50-100\,\mu\text{m}$), supports multiple modes, easier light coupling, used for short-distance links (LANs).

> **V-Number (Normalized Frequency)**: $V = \frac{2\pi a}{\lambda}\text{NA}$ (where $a$ is core radius). Single-mode propagation occurs when $V < 2.405$.

---

## 5. Acceptance Angle & Numerical Aperture (NA)

Consider a step-index optical fiber in an external medium of refractive index $n_0$ (for air, $n_0 = 1$). A ray enters the core at the fiber axis at an angle $\theta_i$ to the axis, refracts at angle $\theta_r$ inside the core, and strikes the core–cladding interface at angle $\phi = 90^\circ - \theta_r$.

### Derivation of Maximum Acceptance Angle ($\theta_a$)
1. **Snell's Law at air–core interface**:
   $$n_0 \sin\theta_i = n_1 \sin\theta_r$$
2. **Condition for TIR at core–cladding interface**:
   For the limiting ray (maximum $\theta_i = \theta_a$), $\phi = \phi_c$, where $\sin\phi_c = \frac{n_2}{n_1}$. Since $\theta_r = 90^\circ - \phi_c$:
   $$\sin\theta_r = \sin(90^\circ - \phi_c) = \cos\phi_c = \sqrt{1 - \sin^2\phi_c} = \sqrt{1 - \frac{n_2^2}{n_1^2}} = \frac{\sqrt{n_1^2 - n_2^2}}{n_1}$$
3. **Substitute into Snell's Law**:
   $$n_0 \sin\theta_a = n_1 \left(\frac{\sqrt{n_1^2 - n_2^2}}{n_1}\right) = \sqrt{n_1^2 - n_2^2}$$
   $$\theta_a = \sin^{-1}\left(\frac{\sqrt{n_1^2 - n_2^2}}{n_0}\right)$$
   For **air ($n_0 = 1$)**:
   $$\theta_a = \sin^{-1}\left(\sqrt{n_1^2 - n_2^2}\right)$$
- **Acceptance Angle ($\theta_a$)**: Maximum angle with the fiber axis at which an entering ray will undergo TIR and propagate along the fiber.
- **Acceptance Cone**: The 3D cone obtained by rotating the acceptance angle $\theta_a$ around the fiber axis (full apex angle $= 2\theta_a$). Rays entering within this cone are guided; rays outside it refract into the cladding and are lost.

### Numerical Aperture ($\text{NA}$)
**Numerical Aperture** measures the **light-gathering capability** of an optical fiber:
$$\text{NA} = n_0 \sin\theta_a = \sqrt{n_1^2 - n_2^2}$$
Using the **fractional refractive index change ($\Delta$)**:
$$\Delta = \frac{n_1 - n_2}{n_1} \ll 1$$
Since $n_1^2 - n_2^2 = (n_1 - n_2)(n_1 + n_2) \approx (n_1 - n_2)(2n_1) = 2n_1^2 \Delta$:
$$\text{NA} \approx n_1 \sqrt{2\Delta}$$

---

## 6. Applications of Optical Fibers

1. **Telecommunications & Networking**: High-bandwidth, low-attenuation long-distance internet, telephone, and cable TV transmission (immune to electromagnetic interference, crosstalk, and tapping).
2. **Medical Diagnostics & Surgery (Endoscopy)**: Flexible fiber-optic bundles (fiberscopes) illuminate and transmit internal body images for minimally invasive examinations and laser surgery.
3. **Optical Fiber Sensors**: Accurate measurement of temperature, pressure, strain, liquid level, and rotation (fiber-optic gyroscopes) in hazardous or high-voltage environments.
4. **Defense & Aerospace**: Lightweight, EMI-immune data links in aircraft, submarines, and missile guidance systems.
5. **Illumination & Industrial Inspection**: Cold-light illumination in microscopes, automotive dashboards, decorative lighting, and inspecting hard-to-reach machinery interiors.

---

## 7. Solved Numerical Examples & Quick Formulas

> [!TIP]
> **Key Unit 3 Formulas**
> - Coherence time & length: $\tau_c = \frac{1}{\Delta\nu} = \frac{\lambda^2}{c\,\Delta\lambda}$, $\quad L_c = c\,\tau_c = \frac{\lambda^2}{\Delta\lambda}$
> - $Q$-factor: $Q = \frac{\nu}{\Delta\nu} = \frac{\lambda}{\Delta\lambda} = \frac{L_c}{\lambda}$
> - Visibility: $V = \frac{I_{\max} - I_{\min}}{I_{\max} + I_{\min}} = \frac{2\sqrt{I_1 I_2}}{I_1 + I_2}|\gamma_{12}|$
> - Critical angle: $\phi_c = \sin^{-1}(n_2/n_1)$
> - Numerical Aperture: $\text{NA} = \sqrt{n_1^2 - n_2^2} \approx n_1\sqrt{2\Delta}$, $\quad \Delta = \frac{n_1 - n_2}{n_1}$
> - Max acceptance angle (in air): $\theta_a = \sin^{-1}(\text{NA})$

**Example 1 (Coherence & $Q$-factor):** A laser beam of wavelength $\lambda = 632.8\text{ nm}$ has a spectral width $\Delta\lambda = 2 \times 10^{-5}\text{ nm}$. Find its coherence length, coherence time, and $Q$-factor.
- $L_c = \frac{\lambda^2}{\Delta\lambda} = \frac{(632.8 \times 10^{-9})^2}{2 \times 10^{-14}} = \frac{4.004 \times 10^{-13}}{2 \times 10^{-14}} \approx \mathbf{20.02\text{ m}}$.
- $\tau_c = \frac{L_c}{c} = \frac{20.02}{3 \times 10^8} \approx \mathbf{6.67 \times 10^{-8}\text{ s}}$.
- $Q = \frac{\lambda}{\Delta\lambda} = \frac{632.8}{2 \times 10^{-5}} = \mathbf{3.164 \times 10^7}$.

**Example 2 (Numerical Aperture & Acceptance Angle):** An optical fiber has core refractive index $n_1 = 1.50$ and cladding refractive index $n_2 = 1.47$. Calculate $\Delta$, $\text{NA}$, $\theta_a$ (in air), and critical angle $\phi_c$.
- $\Delta = \frac{1.50 - 1.47}{1.50} = \mathbf{0.02}$ ($2\%$).
- $\text{NA} = \sqrt{1.50^2 - 1.47^2} = \sqrt{2.25 - 2.1609} = \sqrt{0.0891} \approx \mathbf{0.2985}$.
- $\theta_a = \sin^{-1}(0.2985) \approx \mathbf{17.37^\circ}$.
- $\phi_c = \sin^{-1}\left(\frac{1.47}{1.50}\right) = \sin^{-1}(0.98) \approx \mathbf{78.52^\circ}$.
