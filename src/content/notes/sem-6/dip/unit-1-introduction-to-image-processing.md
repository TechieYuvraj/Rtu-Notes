---
title: "Unit 1: Introduction to Image Processing"
subject: "DIP"
semester: 6
year: 3
unitNumber: 1
description: "Complete RTU B.Tech (6IT3-01) Digital Image Processing Unit 1 notes: Digital image representation, pixel relationships, sampling & quantization, fundamental steps in DIP, image acquisition sensors & formation model, and color image representation (RGB, CMY, HSI)."
topics:
  - "Digital Image Representation & Pixel Relationships"
  - "Sampling & Quantization (Spatial & Intensity Resolution)"
  - "Fundamental Steps in Digital Image Processing"
  - "Image Acquisition & Image Formation Model"
  - "Color Image Representation (RGB, CMY/CMYK, HSI)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 1: Introduction to Image Processing

> **RTU Syllabus (`6IT3-01: Digital Image Processing` — SN 1 & 2, 05 Hours):**  
> *Introduction: Objective, scope and outcome of the course. Introduction to Image Processing: Digital Image representation, Sampling & Quantization, Steps in image Processing, Image acquisition, color image representation.*

---

## 1. Digital Image Representation

An **image** is a two-dimensional light-intensity function $f(x, y)$, where $(x, y)$ are spatial coordinates and the value of $f$ at $(x, y)$ is proportional to the brightness (intensity / gray level) at that point.

A **digital image** is obtained when both $(x, y)$ and $f(x, y)$ are finite, discrete quantities. It is stored as an **$M \times N$ matrix** of picture elements (**pixels** or **pels**):

$$f(x, y) = \begin{bmatrix} f(0,0) & f(0,1) & \cdots & f(0, N-1) \\ f(1,0) & f(1,1) & \cdots & f(1, N-1) \\ \vdots & \vdots & \ddots & \vdots \\ f(M-1,0) & f(M-1,1) & \cdots & f(M-1, N-1) \end{bmatrix}$$

### 1.1 Dynamic Range & Storage Requirement
- The number of gray levels $L$ is typically an integer power of $2$:
  $$L = 2^k$$
  where $k$ is the **bit depth** (bits per pixel). For an 8-bit grayscale image, $k = 8 \implies L = 256$ levels (`0` = black to `255` = white).
- **Total Bits Required:**
  $$b = M \times N \times k \text{ bits}$$

| Image Type | Bits/Pixel ($k$) | Intensity Range |
| :--- | :---: | :--- |
| **Binary (Monochrome)** | 1 | `0` (Black) or `1` (White) |
| **Grayscale** | 8 | `0` to `255` |
| **True Color (RGB)** | 24 ($3 \times 8$) | $16.7\text{ million}$ colors |

### 1.2 Basic Relationships Between Pixels
For a pixel $p$ at coordinates $(x, y)$:
- **4-Neighbors ($N_4(p)$):** $(x+1, y),\; (x-1, y),\; (x, y+1),\; (x, y-1)$ (horizontal & vertical).
- **Diagonal Neighbors ($N_D(p)$):** $(x+1, y+1),\; (x+1, y-1),\; (x-1, y+1),\; (x-1, y-1)$.
- **8-Neighbors ($N_8(p)$):** $N_4(p) \cup N_D(p)$.
- **Distance Measures** between $p(x, y)$ and $q(s, t)$:
  1. **Euclidean Distance ($D_e$):** $\sqrt{(x - s)^2 + (y - t)^2}$
  2. **City-Block ($D_4$) Distance:** $|x - s| + |y - t|$
  3. **Chessboard ($D_8$) Distance:** $\max(|x - s|,\; |y - t|)$

---

## 2. Sampling & Quantization

Converting a continuous analog image $f(x, y)$ into digital form requires two discrete operations:

1. **Sampling:** Digitizing the **spatial coordinates $(x, y)$**. Determines the **spatial resolution** ($M \times N$ pixels) of the image.
2. **Quantization:** Digitizing the **amplitude / intensity values $f(x, y)$** into $L = 2^k$ discrete gray levels. Determines the **intensity (gray-level) resolution**.

```
Continuous Image f(x, y) ---> [ Sampling (x, y) ] ---> [ Quantization (f) ] ---> Digital Image Matrix
```

### Visual Artifacts of Insufficient Sampling / Quantization
- **Too Few Samples (Low Spatial Resolution):** Causes **aliasing** and a **checkerboard effect** (blocky, jagged edges).
- **Too Few Gray Levels (Low Intensity Resolution, e.g., $k \le 4$ or $L \le 16$):** Causes **false contouring**—artificial sharp edges/bands appearing in smooth-gradient regions (like a sky or face).

---

## 3. Fundamental Steps in Digital Image Processing

According to Gonzalez & Woods, a complete DIP pipeline comprises ten stages grouped into image-in/image-out (low/mid-level) and image-in/attribute-out (high-level) processes, all interacting with a central **Knowledge Base**:

1. **Image Acquisition:** Capturing the physical scene and digitizing it (scaling/preprocessing).
2. **Image Enhancement:** Improving visual appearance or highlighting features for a specific task (subjective: contrast stretching, histogram equalization, sharpening).
3. **Image Restoration:** Recovering a degraded image using mathematical models of blur and noise (objective).
4. **Color Image Processing:** Exploiting color models (RGB, HSI) for enhancement, filtering, and feature extraction.
5. **Wavelets and Multiresolution Processing:** Representing images at multiple resolutions for compression and pyramidal analysis.
6. **Compression:** Reducing storage space or transmission bandwidth (e.g., Huffman, JPEG, JPEG2000).
7. **Morphological Processing:** Extracting shape-based components (erosion, dilation, boundaries, skeletons).
8. **Segmentation:** Partitioning an image into constituent regions or objects (edge detection, thresholding, region growing).
9. **Representation & Description:** Converting raw pixel regions into compact boundary/region descriptors (chain codes, Fourier descriptors, moments).
10. **Object Recognition:** Assigning a label (e.g., *"vehicle"*, *"tumor"*) to an object based on its descriptors.

---

## 4. Image Acquisition

### 4.1 Simple Image Formation Model
An image $f(x, y)$ is formed by two physical components:
$$f(x, y) = i(x, y) \cdot r(x, y)$$
where:
- **$i(x, y)$ (Illumination):** Amount of source light incident on the scene ($0 < i(x, y) < \infty$).
- **$r(x, y)$ (Reflectance):** Fraction of incident light reflected by objects ($0 \le r(x, y) \le 1$; `0` = total absorption, `1` = total reflection). *(For transmissive media like X-rays, $r$ is replaced by **transmissivity**.)*

### 4.2 Three Types of Image Sensors
1. **Single Imaging Sensor:** A photodiode with a filter; requires **2D mechanical motion** (e.g., rotating drum + linear lead screw) to scan an entire image. High precision, slow.
2. **Sensor Strips (1D Linear Array):** Captures one line at a time; requires 1D motion perpendicular to the strip (e.g., **flatbed scanners**, satellite push-broom sensors, **CT/MRI ring sensors**).
3. **Sensor Arrays (2D CCD / CMOS Matrix):** Thousands of micro-sensors arranged in an $M \times N$ grid; captures the entire 2D image **instantly without mechanical motion** (digital cameras, smartphones).

---

## 5. Color Image Representation

Human vision can distinguish thousands of color shades compared to only a few dozen shades of gray. Color models (**color spaces**) specify colors in a standard 3D coordinate system:

### 5.1 RGB Model (Additive — Monitors & Cameras)
- Based on the three **additive primary colors**: **Red (`R`), Green (`G`), Blue (`B`)**.
- Represented as a unit cube: `(0,0,0)` = Black, `(1,1,1)` = White, with secondary colors **Cyan, Magenta, Yellow** at opposite corners.
- Each pixel is a 3-tuple $(R, G, B)$ — typically $8\text{ bits/channel} = \mathbf{24\text{ bits/pixel}}$.

### 5.2 CMY & CMYK Models (Subtractive — Printers)
- Uses **Cyan (`C`), Magenta (`M`), Yellow (`Y`)** pigments that *absorb* (subtract) red, green, and blue light from white paper:
  $$\begin{bmatrix} C \\ M \\ Y \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} - \begin{bmatrix} R \\ G \\ B \end{bmatrix}$$
- **CMYK** adds **Black (`K`)** ink because mixing equal `C+M+Y` produces muddy dark brown rather than pure black, and black ink is cheaper.

### 5.3 HSI Model (Hue, Saturation, Intensity — Image Processing)
RGB is poor for human-intuitive color manipulation because brightness and color are coupled in all three channels. **HSI** decouples them:
- **Hue (`H`):** Dominant wavelength / pure color ($0^\circ - 360^\circ$, e.g., $0^\circ$ = Red, $120^\circ$ = Green, $240^\circ$ = Blue).
- **Saturation (`S`):** Purity of the color (amount of white light mixed in; $0$ = gray, $1$ = pure color).
- **Intensity (`I`):** Brightness (achromatic component, $I = \frac{R + G + B}{3}$).

> **Advantage of HSI:** Grayscale algorithms (like histogram equalization or sharpening) can be applied directly to the **`I` channel** without distorting the image's hue or saturation!

---

## 6. Solved Numerical: Storage & Pixel Distances

**Problem:**
1. Calculate the uncompressed storage size (in MB) of a **$1024 \times 1024$** 24-bit RGB color image.
2. Find the $D_e$, $D_4$, and $D_8$ distances between pixels $p(2, 3)$ and $q(6, 6)$.

**Solution:**
1. **Storage Size:**
   $$b = 1024 \times 1024 \times 24\text{ bits} = 1024 \times 1024 \times 3\text{ bytes} = \mathbf{3\text{ MB}}$$
2. **Pixel Distances** between $(2, 3)$ and $(6, 6)$:
   - $D_e = \sqrt{(2 - 6)^2 + (3 - 6)^2} = \sqrt{16 + 9} = \mathbf{5}$
   - $D_4 = |2 - 6| + |3 - 6| = 4 + 3 = \mathbf{7}$
   - $D_8 = \max(|2 - 6|,\; |3 - 6|) = \max(4, 3) = \mathbf{4}$

---

## 7. Important RTU Exam Questions (Unit 1)

1. **Explain Sampling and Quantization in digital image processing. What are checkerboard effect and false contouring?**
2. **Draw and explain the block diagram of the fundamental steps in Digital Image Processing.**
3. **Explain the image formation model $f(x, y) = i(x, y) \cdot r(x, y)$ and the three types of image acquisition sensors.**
4. **Define $N_4(p)$, $N_D(p)$, $N_8(p)$, and $D_e, D_4, D_8$ distance measures with an example.**
5. **Compare RGB, CMY/CMYK, and HSI color models. Why is HSI preferred for image processing algorithms?**
