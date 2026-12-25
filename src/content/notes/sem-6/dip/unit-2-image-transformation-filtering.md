---
title: "Unit 2: Image Transformation & Filtering"
subject: "DIP"
semester: 6
year: 3
unitNumber: 2
description: "Complete RTU B.Tech (6IT3-01) Digital Image Processing Unit 2 notes: Intensity transformations, histogram equalization, spatial smoothing & sharpening filters, 2D Fourier transform & properties, frequency domain filters (Ideal, Butterworth, Gaussian), pseudo-coloring, color transforms, and basics of wavelet transforms."
topics:
  - "Intensity Transform Functions (Negative, Log, Gamma, Piecewise)"
  - "Histogram Processing & Equalization"
  - "Spatial Filtering (Smoothing, Median, Laplacian, High-Boost)"
  - "2D Fourier Transform & Properties"
  - "Frequency Domain Filters (ILPF, BLPF, GLPF, HPF)"
  - "Color Models, Pseudo-Coloring & Color Transforms"
  - "Basics of Wavelet Transforms (2D DWT & Haar)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 2: Image Transformation & Filtering

> **RTU Syllabus (`6IT3-01: Digital Image Processing` — SN 3, 06 Hours):**  
> *Image Transformation & Filtering: Intensity transform functions, histogram processing, Spatial filtering, Fourier transforms and its properties, frequency domain filters, colour models, Pseudo colouring, colour transforms, Basics of Wavelet Transforms.*

---

## 1. Intensity Transformation Functions

Intensity (point) transformations operate directly on single pixels: $s = T(r)$, where $r$ is the input intensity and $s$ is the output intensity in $[0, L-1]$.

1. **Image Negatives:** Reverses intensities; enhances white/gray details embedded in dark regions (e.g., medical mammograms):
   $$s = L - 1 - r$$
2. **Log Transformations:** Expands dark pixel values while compressing bright values (ideal for displaying **Fourier spectra** with huge dynamic range):
   $$s = c \log(1 + r)$$
3. **Power-Law (Gamma) Transformations:** Used for **gamma correction** on displays and contrast manipulation:
   $$s = c \, r^\gamma$$
   - $\gamma < 1$: Brightens dark regions (expands low intensities).
   - $\gamma > 1$: Darkens image (expands high intensities).
4. **Piecewise-Linear Transformations:**
   - **Contrast Stretching:** Expands a narrow intensity range to span $[0, L-1]$.
   - **Intensity-Level Slicing:** Highlights a specific range $[A, B]$ of gray levels.
   - **Bit-Plane Slicing:** Separates an 8-bit image into $8$ binary planes (MSB planes carry structural appearance; LSB planes carry fine detail/noise and are used in **watermarking** and compression).

---

## 2. Histogram Processing

For an $M \times N$ image with gray levels $r_k \in [0, L-1]$, the **unnormalized histogram** is $h(r_k) = n_k$ (pixel count at level $r_k$), and the **normalized histogram** (PDF) is:

$$p(r_k) = \frac{n_k}{MN}, \quad k = 0, 1, \dots, L-1$$

### 2.1 Histogram Equalization
Automatically enhances contrast by mapping the input PDF to an approximately **uniform distribution** using the Cumulative Distribution Function (CDF):

$$s_k = T(r_k) = \text{round}\left( (L - 1) \sum_{j=0}^{k} p(r_j) \right)$$

### 2.2 Solved Numerical: Histogram Equalization
**Problem:** Equalize a 3-bit ($L = 8$), $8 \times 8$ ($MN = 64$) image with pixel counts: $n_0=8, n_1=10, n_2=10, n_3=2, n_4=12, n_5=16, n_6=4, n_7=2$.

| $r_k$ | $n_k$ | $p(r_k) = n_k/64$ | $\text{CDF} = \sum p(r_j)$ | $7 \times \text{CDF}$ | Equalized $s_k$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| `0` | 8 | $0.125$ | $0.125$ | $0.875$ | **`1`** |
| `1` | 10 | $0.156$ | $0.281$ | $1.969$ | **`2`** |
| `2` | 10 | $0.156$ | $0.438$ | $3.063$ | **`3`** |
| `3` | 2 | $0.031$ | $0.469$ | $3.281$ | **`3`** |
| `4` | 12 | $0.188$ | $0.656$ | $4.594$ | **`5`** |
| `5` | 16 | $0.250$ | $0.906$ | $6.344$ | **`6`** |
| `6` | 4 | $0.063$ | $0.969$ | $6.781$ | **`7`** |
| `7` | 2 | $0.031$ | $1.000$ | $7.000$ | **`7`** |

*(Levels `2` & `3` merge into `3`; levels `6` & `7` merge into `7`.)*

---

## 3. Spatial Filtering

**Spatial filtering** moves a $(2a+1) \times (2b+1)$ mask (kernel) $w(s, t)$ over every pixel $(x, y)$:

$$g(x, y) = \sum_{s=-a}^{a} \sum_{t=-b}^{b} w(s, t) \, f(x + s, y + t)$$

*(Note: Convolution rotates the mask $w$ by $180^\circ$ before multiplying and summing; for symmetric masks, correlation and convolution are identical.)*

### 3.1 Smoothing (Low-Pass) Spatial Filters
Used for blurring and noise reduction:
1. **Box (Averaging) Filter:** $\frac{1}{9}\begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$ (uniform weights) or **Weighted Averaging** $\frac{1}{16}\begin{bmatrix} 1 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 1 \end{bmatrix}$ (reduces blurring of edges).
2. **Median Filter (Non-Linear Order-Statistic):** Replaces center pixel with the **median** of its neighborhood. **Best filter for Salt-and-Pepper (impulse) noise** while preserving sharp edges!

### 3.2 Sharpening (High-Pass) Spatial Filters
Used to highlight fine details and edges via spatial derivatives:
1. **First-Order Derivative (Gradient $\nabla f$):** Uses **Sobel**, **Prewitt**, or **Roberts** masks to detect edges.
2. **Second-Order Derivative (Laplacian $\nabla^2 f$):** Isotropic (rotation-invariant) operator:
   $$\nabla^2 f = \frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2}$$
   Standard $3\times 3$ masks: $\begin{bmatrix} 0 & 1 & 0 \\ 1 & -4 & 1 \\ 0 & 1 & 0 \end{bmatrix}$ (4-neighbor) or $\begin{bmatrix} 1 & 1 & 1 \\ 1 & -8 & 1 \\ 1 & 1 & 1 \end{bmatrix}$ (8-neighbor).
3. **Unsharp Masking & High-Boost Filtering:**
   $$g_{\text{mask}}(x, y) = f(x, y) - \bar{f}(x, y), \qquad g(x, y) = f(x, y) + k \cdot g_{\text{mask}}(x, y)$$
   ($k = 1$: Unsharp masking; $k > 1$: High-boost filtering).

---

## 4. 2D Discrete Fourier Transform (DFT) & Properties

The 2D DFT converts an $M \times N$ spatial image $f(x, y)$ into the frequency domain $F(u, v)$:

$$F(u, v) = \sum_{x=0}^{M-1} \sum_{y=0}^{N-1} f(x, y) \, e^{-j 2\pi \left(\frac{ux}{M} + \frac{vy}{N}\right)}$$

$$f(x, y) = \frac{1}{MN} \sum_{u=0}^{M-1} \sum_{v=0}^{N-1} F(u, v) \, e^{j 2\pi \left(\frac{ux}{M} + \frac{vy}{N}\right)}$$

- **Magnitude $|F(u,v)|$:** Encodes frequency strength (low frequencies = smooth regions near center; high frequencies = edges/noise).
- **Phase $\phi(u,v)$:** Encodes spatial structure/location of objects.

### Key Properties of 2D DFT
1. **Separability:** A 2D DFT can be computed as $M$ 1D row DFTs followed by $N$ 1D column DFTs (enables fast $O(MN \log(MN))$ 2D **FFT**).
2. **Translation & Centering:** Multiplying $f(x, y)$ by $(-1)^{x+y}$ shifts the DC origin $F(0, 0)$ to the center $(M/2, N/2)$ of the spectrum.
3. **Periodicity:** $F(u, v) = F(u + M, v) = F(u, v + N)$.
4. **Rotation:** Rotating $f(x, y)$ by $\theta$ rotates $F(u, v)$ by the exact same $\theta$.
5. **Convolution Theorem:** Spatial convolution equals frequency-domain multiplication:
   $$f(x, y) * h(x, y) \iff F(u, v) \cdot H(u, v)$$

---

## 5. Frequency Domain Filters

Filtering multiplies the centered DFT $F(u, v)$ by a filter transfer function $H(u, v)$: $G(u, v) = H(u, v) F(u, v)$, then takes the inverse DFT. Let $D(u, v) = \sqrt{(u - M/2)^2 + (v - N/2)^2}$ be the distance from the center and $D_0$ be the **cutoff frequency**.

### 5.1 Low-Pass (Smoothing) Filters
1. **Ideal LPF (ILPF):** $H(u, v) = 1$ if $D(u, v) \le D_0$, else $0$. Sharp cutoff causes severe **ringing artifacts** (Gibbs phenomenon).
2. **Butterworth LPF (BLPF) of order $n$:**
   $$H(u, v) = \frac{1}{1 + \left[ D(u, v) / D_0 \right]^{2n}}$$
   Smooth transition; minimal ringing at low $n$ (e.g., $n = 2$).
3. **Gaussian LPF (GLPF):**
   $$H(u, v) = \exp\left( -\frac{D^2(u, v)}{2 D_0^2} \right)$$
   **Zero ringing** (since the IFT of a Gaussian is also a Gaussian).

### 5.2 High-Pass (Sharpening) Filters
Obtained directly from the corresponding LPF:
$$H_{\text{HP}}(u, v) = 1 - H_{\text{LP}}(u, v)$$
Attenuates low frequencies (DC) and preserves edges/fine details (IHPF, BHPF, GHPF).

---

## 6. Color Models, Pseudo-Coloring & Color Transforms

### 6.1 Pseudo-Coloring (False-Color Processing)
Assigns colors to **monochrome (grayscale) intensities** to make subtle features easier for the human eye to distinguish (used in thermal imaging, X-rays, satellite weather maps):
1. **Intensity Slicing:** Divides grayscale $[0, L-1]$ into slices/planes and assigns a distinct color to each slice (e.g., `0–63` $\to$ Blue, `64–127` $\to$ Green, `128–255` $\to$ Red).
2. **Gray-Level to Color Transformation:** Passes input gray level $f(x, y)$ through **three independent mapping functions** $f_R, f_G, f_B$ (often phase-shifted sinusoids) to produce $(R, G, B)$.

### 6.2 Color Transforms
Processes full-color images using $g(x, y) = T[f(x, y)]$, transforming each color component $(c_1, c_2, c_3) \to (s_1, s_2, s_3)$:
- **Color Complements:** $s_i = 1 - r_i$ in RGB (maps Red $\leftrightarrow$ Cyan, Green $\leftrightarrow$ Magenta, Blue $\leftrightarrow$ Yellow).
- **Color Slicing:** Highlights a sphere/cube of target colors in RGB space while mapping other pixels to neutral gray.
- **Tonal & Color Corrections:** Adjusts brightness/contrast in **HSI (`I` channel)** or **CMYK** space without shifting hue.

---

## 7. Basics of Wavelet Transforms

The Fourier Transform gives global frequency information with **zero spatial localization**; the Short-Time Fourier Transform (STFT) uses a fixed window size, forcing a rigid trade-off between spatial and frequency resolution.

### 7.1 Multiresolution Analysis (MRA) & 2D DWT
The **Discrete Wavelet Transform (DWT)** uses **short windows at high frequencies** (good spatial localization of edges) and **long windows at low frequencies** (good frequency resolution of smooth backgrounds).

- **Haar Wavelet:** The simplest orthonormal wavelet (piecewise constant step functions: scaling $\phi$ = averaging, wavelet $\psi$ = differencing).
- **2D DWT Decomposition (1 Level):** Passes rows and columns through a **Low-Pass (`L`)** and **High-Pass (`H`)** filter bank followed by **downsampling by 2 ($\downarrow 2$)**, splitting the image into **4 subbands**:
  - **`LL` (Approximation):** Coarse low-resolution version of the image (can be decomposed recursively).
  - **`LH` (Horizontal Details):** Horizontal edges.
  - **`HL` (Vertical Details):** Vertical edges.
  - **`HH` (Diagonal Details):** Diagonal edges/corners.

> **Applications:** **JPEG 2000** compression (replaces DCT with 2D DWT, eliminating blocking artifacts), image denoising, and watermarking.

---

## 8. Important RTU Exam Questions (Unit 2)

1. **Explain Log, Power-Law (Gamma), and Bit-Plane Slicing intensity transformations with applications.**
2. **Define Histogram Equalization and perform histogram equalization on a given 3-bit image.**
3. **Compare spatial smoothing (Averaging vs. Median) and sharpening (Laplacian, High-Boost) filters.**
4. **State the 2D DFT pair and explain Separability, Translation, Rotation, and the Convolution Theorem.**
5. **Compare Ideal, Butterworth, and Gaussian Low-Pass and High-Pass frequency domain filters.**
6. **What is Pseudo-Coloring? Explain Intensity Slicing and Gray-Level-to-Color transformation.**
7. **Explain the basics of 2D Wavelet Transform (`LL, LH, HL, HH` subbands) and its advantages over Fourier Transform.**
