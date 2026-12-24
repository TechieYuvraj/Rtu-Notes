---
title: "Unit 5: Illumination and Colour Models"
subject: "CGM"
semester: 5
year: 3
unitNumber: 5
description: "Complete RTU B.Tech (5IT4-04) Computer Graphics & Multimedia Unit 5 notes: Light Sources & Basic Illumination Models (Ambient, Diffuse, Phong Specular), Halftone Patterns & Dithering, Properties of Light & CIE Chromaticity Diagram, Colour Models (RGB, YIQ, CMY/CMYK, HSV, HLS), and Colour Selection."
topics:
  - "Light Sources & Basic Illumination Models"
  - "Halftone Patterns & Dithering Techniques"
  - "Properties of Light & CIE Chromaticity Diagram"
  - "Colour Models: RGB, YIQ, CMY, HSV & HLS"
  - "Colour Selection Guidelines"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Light Sources & Basic Illumination Models

### Light Sources
- **Ambient Light**: Uniform, omnidirectional background light from multiple reflections in the environment.
- **Point Light Source**: Emits light equally in all directions from a 3D position; intensity falls off with distance $d$ via **radial attenuation**:
  $$f_{\text{att}}(d) = \min\left(1,\; \frac{1}{a_0 + a_1 d + a_2 d^2}\right)$$
- **Directional (Infinite) Light**: Parallel rays (e.g., sunlight), no distance attenuation.
- **Spotlight**: Conical beam with cutoff angle $\theta_c$ and angular falloff $\cos^{s}\alpha$.

### Basic Illumination Model (Phong Reflection Model)
Let $\mathbf{N}$ be the unit surface normal, $\mathbf{L}$ the unit vector toward the light, $\mathbf{V}$ the unit vector toward the viewer, and $\mathbf{R} = 2(\mathbf{N}\cdot\mathbf{L})\mathbf{N} - \mathbf{L}$ the ideal reflection vector:

1. **Ambient Reflection**: $I_{\text{amb}} = k_a I_A$
2. **Diffuse (Lambertian) Reflection** *(matte surfaces, view-independent)*:
   $$I_{\text{diff}} = k_d I_L \max(0,\; \mathbf{N}\cdot\mathbf{L}) = k_d I_L \cos\theta$$
3. **Specular Reflection (Phong)** *(shiny highlights, view-dependent)*:
   $$I_{\text{spec}} = k_s I_L \max(0,\; \mathbf{R}\cdot\mathbf{V})^{n_s} = k_s I_L \cos^{n_s}\phi$$
   where $n_s$ is the **specular-reflection (shininess) exponent** (large $n_s \implies$ sharp highlight).
4. **Total Illumination**:
   $$I = k_a I_A + f_{\text{att}} I_L \Big[ k_d (\mathbf{N}\cdot\mathbf{L}) + k_s (\mathbf{R}\cdot\mathbf{V})^{n_s} \Big]$$

- **Polygon Shading**: **Flat Shading** (1 normal/color per polygon), **Gouraud Shading** (interpolates vertex intensities — smooth, shows Mach bands), **Phong Shading** (interpolates vertex normals across scan lines — accurate specular highlights).

---

## 2. Halftone Patterns & Dithering Techniques

- **Halftoning**: Represents continuous grayscale intensities on **bi-level** (black/white) output devices (e.g., laser printers) by grouping pixels into an $n \times n$ **halftone cell** (superpixel). An $n \times n$ cell simulates $n^2 + 1$ intensity levels (e.g., $2 \times 2 \implies 5$ levels; $3 \times 3 \implies 10$ levels), trading spatial resolution for tonal levels.
- **Dithering**: Disperses quantization error across neighboring pixels to eliminate harsh color banding without shrinking resolution:
  1. **Ordered Dithering**: Compares pixel intensities against a repeating **Bayer dither threshold matrix** $D_n$.
  2. **Error-Diffusion Dithering (Floyd–Steinberg)**: Propagates quantization error of a pixel to its unprocessed neighbors (weights $\frac{7}{16}$ right, $\frac{3}{16}$ bottom-left, $\frac{5}{16}$ bottom, $\frac{1}{16}$ bottom-right).

---

## 3. Properties of Light & CIE Chromaticity Diagram

### Properties of Light
Visible light spans wavelengths $380\text{ nm}$ (violet) to $750\text{ nm}$ (red), characterized perceptually by:
- **Hue (Dominant Wavelength)**: The perceived color name (red, green, blue).
- **Saturation (Purity)**: Lack of white dilution ($100\%$ = pure spectral color; $0\%$ = gray/white).
- **Luminance (Brightness)**: Total radiated light energy / intensity.

### Standard Primaries & CIE Chromaticity Diagram
In 1931, the **CIE (Commission Internationale de l'Éclairage)** defined three imaginary standard primaries **$X, Y, Z$** so that all visible colors can be matched using non-negative weights. Normalizing gives **chromaticity coordinates**:
$$x = \frac{X}{X + Y + Z}, \qquad y = \frac{Y}{X + Y + Z}, \qquad z = 1 - x - y$$
Plotting $(x, y)$ forms the horseshoe-shaped **CIE Chromaticity Diagram**:
- **Boundary Curve**: Pure monochromatic spectral colors ($380\text{ nm}$ to $700\text{ nm}$); bottom straight edge is the **Line of Purples** (non-spectral mixtures of red + violet).
- **White Point ($C$ / $D_{65}$)**: Near $(0.31, 0.32)$ in the interior.
- **Color Gamut**: Any straight line joins additive mixtures of two colors; a triangle of 3 primaries (e.g., RGB) encloses all colors reproducible by that device.
- **Complementary Colors**: Two colors on opposite sides of a line through the white point mix to produce white.

---

## 4. Intuitive Colour Concepts & Colour Models

| Colour Model | Type | Components | Primary Domain & Key Equations |
| :--- | :--- | :--- | :--- |
| **RGB** | **Additive** | Red, Green, Blue $\in [0, 1]$ | **CRT/LCD/Cameras**; $(0,0,0)=$ Black, $(1,1,1)=$ White. |
| **CMY / CMYK** | **Subtractive** | Cyan, Magenta, Yellow (+ Black $K$) | **Color Printing**; $\begin{bmatrix} C \\ M \\ Y \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} - \begin{bmatrix} R \\ G \\ B \end{bmatrix}$. |
| **YIQ** | **Luminance–Chrominance** | $Y$ (Luminance), $I, Q$ (Chroma) | **NTSC TV** (backward-compatible with B&W TVs via $Y$). |
| **HSV** | **Perceptual (Hexcone)** | Hue $[0^\circ,360^\circ)$, Saturation, Value | **Artists / Color Pickers**; $V=1, S=1$ = pure hue; **Shades** add black, **Tints** add white. |
| **HLS** | **Perceptual (Double Hexcone)** | Hue, Lightness, Saturation | **UI / Design**; $L=0$ Black, $L=1$ White, $L=0.5$ pure hues. |

### RGB $\leftrightarrow$ YIQ Transformation
$$\begin{bmatrix} Y \\ I \\ Q \end{bmatrix} = \begin{bmatrix} 0.299 & 0.587 & 0.114 \\ 0.596 & -0.275 & -0.321 \\ 0.212 & -0.523 & 0.311 \end{bmatrix} \begin{bmatrix} R \\ G \\ B \end{bmatrix}$$

---

## 5. Colour Selection

Effective colour selection in computer graphics and UI design follows perceptual and ergonomic principles:
1. **High Luminance Contrast**: Ensure sufficient contrast between foreground text/symbols and background (avoid placing saturated blue text on dark/red backgrounds due to chromatic aberration in the eye).
2. **Limit Palette Size**: Use $3-5$ harmonious colors (complementary, analogous, or triadic schemes on the HSV wheel) to prevent visual clutter.
3. **Color-Blind Accessibility**: Avoid relying solely on red–green distinctions; pair color with shape, pattern, or brightness differences.
4. **Cultural & Semantic Consistency**: Red = error/stop, Green = success/safe, Yellow = warning.
