---
title: "Solved PYQs"
subject: "DIP"
semester: 6
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Digital Image Processing (RTU Semester 6 — 6AID3-01 / 6CS3-01, Code 6E7101) for April/May 2026, May 2025, and 2024."
topics:
  - "Image Formation, Sampling, Quantization & Fundamental Steps in DIP"
  - "Intensity Transformations, Histogram Equalization, Spatial & Frequency Filtering"
  - "Color Image Models (RGB, CMYK, HSI, HMMD) & Pseudo-Coloring"
  - "Image Restoration, Degradation Function & Wiener (MMSE) Filtering"
  - "Image Compression (Huffman, Arithmetic, LZW, RLE, DCT/JPEG, Redundancies)"
  - "Image Segmentation (Edge Detection, Thresholding, Hough Transform, Region Splitting/Merging)"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 6 Digital Image Processing** (`6AID3-01` / `6CS3-01`, Paper Code `6E7101`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. VI-Sem. (Main/Back) Examination, April/May 2026 (`6E7101`)

- **Course / Subject:** `6AID3-01` Digital Image Processing (`CS, IT, AID, CAI, CDS, CCS, CIT, CSD, CSR`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Explain image formation in the eye.
**Answer:**  
Light reflected from an object enters the cornea and pupil, is focused by the flexible crystalline lens onto the **retina** (inverted real image), where **rods** (low-light) and **cones** (color/detail) convert light into neural signals sent to the brain via the optic nerve.

---

#### Q.2 Explain about image acquisition using a circular sensor strip.
**Answer:**  
A **circular sensor strip** (ring of sensors, e.g., in medical **CT / MRI** scanners) surrounds an object; an X-ray source rotates around the object while sensors opposite the source capture 1D projection slices, which are reconstructed into a 2D cross-sectional image.

---

#### Q.3 What are the advantages of filtering in frequency domain?
**Answer:**  
1. Spatial convolution becomes simple **element-wise multiplication** ($G(u,v) = H(u,v)F(u,v)$).
2. Faster for large kernels using the **FFT** ($O(N^2 \log N)$).
3. Easy to isolate periodic noise and design frequency-selective (low-pass, high-pass, notch) filters.

---

#### Q.4 What is Pseudo-colouring?
**Answer:**  
**Pseudo-coloring (false coloring)** assigns specific colors to ranges of monochrome grayscale intensities based on a mapping function (intensity slicing or RGB transformations) to help humans visually distinguish subtle details in X-rays, thermal, or satellite images.

---

#### Q.5 What is meant by image restoration?
**Answer:**  
**Image restoration** is an objective process that recovers an original degraded image $f(x,y)$ from an observed image $g(x,y)$ by modeling the **degradation function $H$** and additive **noise $\eta(x,y)$** and applying inverse/Wiener filtering.

---

#### Q.6 How to estimate the degradation function by experimentation?
**Answer:**  
Capture the degraded image of a known **point source (impulse)** using the same imaging system setup. Since the Fourier transform of an impulse is a constant $A$, the degradation transfer function is $H(u,v) = G(u,v) / A$.

---

#### Q.7 Define redundancy. Write the various types of redundancy techniques.
**Answer:**  
**Data redundancy** is the presence of unnecessary or duplicate bits in an image representation ($R_D = 1 - 1/C_R$).  
**Types:**
1. **Coding Redundancy** (suboptimal variable-length codes)
2. **Spatial & Temporal Redundancy** (inter-pixel correlation)
3. **Irrelevant Information** (psychovisual data ignored by human vision)

---

#### Q.8 What is image compression? Why it is needed?
**Answer:**  
**Image compression** reduces the number of bits required to represent an image by removing redundancies. It is needed to save **storage space** and reduce **transmission bandwidth/time** over networks.

---

#### Q.9 What is meant by image segmentation?
**Answer:**  
**Image segmentation** partitions a digital image into meaningful, non-overlapping regions or objects (based on intensity discontinuity or similarity) to simplify subsequent analysis and object recognition.

---

#### Q.10 Explain how a point can be detected in an image?
**Answer:**  
An isolated point differs sharply from its 8 neighbors and is detected using a $3 \times 3$ **Laplacian point-detection mask**:
$$w = \begin{bmatrix} -1 & -1 & -1 \\ -1 & 8 & -1 \\ -1 & -1 & -1 \end{bmatrix}$$
A point is detected at $(x, y)$ if $|R(x, y)| \ge T$ (where $T$ is a positive threshold).

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain the basic concepts of sampling and quantization in the generation of digital image.
**Answer:**  
A continuous image $f(x, y)$ must be digitized in both coordinates and amplitude:
1. **Sampling:** Discretizes the continuous **spatial coordinates** $(x, y)$ into an $M \times N$ grid of discrete picture elements (**pixels**). Higher sampling rate increases spatial resolution.
2. **Quantization:** Discretizes the continuous **intensity/amplitude values** into $L = 2^k$ discrete gray levels (e.g., $k=8 \implies 0$ to $255$). Higher bit-depth $k$ prevents false contouring.

```text
  Continuous Image f(x,y) ---> [ Sampling (x,y) ] ---> [ Quantization (Amplitude) ] ---> Digital Image M x N
```

---

#### Q.2 Write the difference between wavelet transform and Fourier transform.
**Answer:**

| Feature | Fourier Transform (FT) | Wavelet Transform (WT) |
| :--- | :--- | :--- |
| **Basis Functions** | Infinite-duration **sinusoids** ($e^{-j2\pi ux}$) | Finite-duration, localized **wavelets** ($\psi_{a,b}(t)$) |
| **Localization** | **Frequency only** (loses spatial/time location) | **Both Space (Time) and Frequency** |
| **Resolution** | Fixed resolution across all frequencies | **Multiresolution** (good time at high freq, good freq at low freq) |
| **Applications** | Global frequency filtering, periodic noise removal | JPEG 2000 compression, denoising, edge/feature detection |

---

#### Q.3 Determine the convolution and correlation between $f(x,y)$ and $g(x,y)$.
**Given:** $f(x, y)$ is a $5 \times 5$ unit impulse with `1` at center $(2, 2)$ and `0` elsewhere; $g(x, y) = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$.

**Solution (Zero-padded $5 \times 5$ output):**
1. **Correlation ($f \star g$):** Slides $g$ directly over $f$ without rotating $g$. Because $f$ is `1` only at $(2,2)$, $(f \star g)(x,y) = g(2-x, 2-y)$ produces $g$ **rotated by $180^\circ$** around the center:
   $$f \star g = \begin{bmatrix} 0 & 0 & 0 & 0 & 0 \\ 0 & 9 & 8 & 7 & 0 \\ 0 & 6 & 5 & 4 & 0 \\ 0 & 3 & 2 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

2. **Convolution ($f * g$):** Rotates $g$ by $180^\circ$ first and then correlates, reproducing an exact unrotated copy of $g$ at the impulse position:
   $$f * g = \begin{bmatrix} 0 & 0 & 0 & 0 & 0 \\ 0 & 1 & 2 & 3 & 0 \\ 0 & 4 & 5 & 6 & 0 \\ 0 & 7 & 8 & 9 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

---

#### Q.4 Explain in detail about the HSI and CMYK color spaces.
**Answer:**
1. **HSI (Hue, Saturation, Intensity) Color Space:**  
   Decouples intensity (achromatic) from color information (chromatic), matching human visual perception:
   - **Hue ($H$):** Dominant wavelength/pure color angle ($0^\circ$–$360^\circ$: Red $=0^\circ$, Green $=120^\circ$, Blue $=240^\circ$).
   - **Saturation ($S$):** Purity of the color (amount of white light mixed in; $0$ = gray, $1$ = pure color).
   - **Intensity ($I$):** Brightness component $I = \frac{R+G+B}{3}$, independent of $H$ and $S$.
2. **CMYK (Cyan, Magenta, Yellow, Black) Color Space:**  
   A **subtractive color model** used in color printing:
   - Ideal CMY relates to RGB as $C = 1-R,\; M = 1-G,\; Y = 1-B$.
   - Because mixing equal C, M, Y inks yields muddy brown rather than true black, **Black ($K$)** is added: $K = \min(C, M, Y)$, saving expensive colored ink and sharpening printed text.

---

#### Q.5 What are the different types of mean filters used for noise reduction? Explain.
**Answer:**  
Mean filters smooth local intensity variations over an $m \times n$ neighborhood $S_{xy}$:
1. **Arithmetic Mean Filter:** $\hat{f}(x,y) = \frac{1}{mn} \sum_{(s,t)\in S_{xy}} g(s,t)$ — blurs image and reduces **Gaussian/uniform** noise.
2. **Geometric Mean Filter:** $\hat{f}(x,y) = \left[\prod_{(s,t)\in S_{xy}} g(s,t)\right]^{1/mn}$ — preserves edge details better than arithmetic mean.
3. **Harmonic Mean Filter:** $\hat{f}(x,y) = \frac{mn}{\sum \frac{1}{g(s,t)}}$ — removes **salt** noise (bright spikes) and Gaussian noise, fails on pepper noise.
4. **Contraharmonic Mean Filter:** $\hat{f}(x,y) = \frac{\sum g(s,t)^{Q+1}}{\sum g(s,t)^Q}$ — removes **pepper** noise for $Q > 0$ and **salt** noise for $Q < 0$.

---

#### Q.6 With an example, explain about Huffman coding.
**Answer:**  
**Huffman coding** is a lossless variable-length prefix coding algorithm that assigns **shorter bit codes to more frequent symbols** and **longer codes to rarer symbols**, eliminating coding redundancy.

*Example:* Symbols `{A: 0.4, B: 0.3, C: 0.2, D: 0.1}`:
1. Merge lowest two (`C=0.2, D=0.1` $\to 0.3$).
2. Merge next lowest (`B=0.3, CD=0.3` $\to 0.6$).
3. Merge (`A=0.4, BCD=0.6` $\to 1.0$).
4. Assign `0/1` to branches: **`A = 0`**, **`B = 10`**, **`C = 110`**, **`D = 111`**.  
Average length $= 0.4(1) + 0.3(2) + 0.2(3) + 0.1(3) = 1.9\text{ bits/symbol}$ (vs. $2$ bits fixed-length).

---

#### Q.7 Explain the basics of intensity thresholding in image segmentation.
**Answer:**  
**Intensity thresholding** separates foreground objects from the background by comparing each pixel $f(x, y)$ against a threshold $T$:
$$g(x, y) = \begin{cases} 1 \text{ (foreground)} & \text{if } f(x, y) > T \\ 0 \text{ (background)} & \text{if } f(x, y) \le T \end{cases}$$
- **Global Thresholding:** Uses a single constant $T$ for the entire image (e.g., Otsu's method) when illumination is uniform.
- **Variable / Adaptive Thresholding:** Computes a local $T(x,y)$ per neighborhood when lighting varies unevenly across the image.
- **Multiple Thresholding:** Uses $T_1, T_2$ to segment multiple distinct intensity classes.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Enlist various fundamental steps in Digital Image Processing with neat block diagram and explain them in detail.
**Answer:**

```text
  [ Image Acquisition ] ---> [ Image Enhancement ] ---> [ Image Restoration ]
                                                                 |
  [ Color Processing ] <--- [ Wavelets/Multires. ] <--- [ Compression ]
           |
           v
  [ Morphological Proc. ] ---> [ Segmentation ] ---> [ Representation & Desc. ] ---> [ Object Recognition ]
```
1. **Image Acquisition:** Capturing a physical scene via sensors and digitizing it (sampling + quantization).
2. **Image Enhancement:** Subjective improvement of contrast/sharpness for human viewing (histogram equalization, smoothing).
3. **Image Restoration:** Objective mathematical removal of known blur/noise using degradation models.
4. **Color Image Processing:** Processing RGB, CMYK, and HSI color channels.
5. **Wavelets & Multiresolution Processing:** Representing images at multiple resolution scales.
6. **Compression:** Reducing storage/bandwidth via lossless or lossy coding (JPEG, JPEG 2000).
7. **Morphological Processing:** Extracting shape components (erosion, dilation, opening, closing).
8. **Segmentation:** Partitioning the image into constituent objects/regions.
9. **Representation & Description:** Converting segmented regions into boundary/region descriptors (chain codes, moments).
10. **Object Recognition:** Assigning class labels to detected objects using descriptors/ML.

---

#### Q.2 Discuss how the various filter masks are generated to sharpen images in spatial filters.
**Answer:**  
**Sharpening spatial filters** highlight fine details and edges using **spatial differentiation** (first- and second-order derivatives):
1. **Second-Order Derivative — Laplacian Mask:**  
   $\nabla^2 f = [f(x+1,y)+f(x-1,y)+f(x,y+1)+f(x,y-1)] - 4f(x,y)$ yields the 4-neighbor isotropic mask:
   $$L_4 = \begin{bmatrix} 0 & 1 & 0 \\ 1 & -4 & 1 \\ 0 & 1 & 0 \end{bmatrix}, \quad L_8 = \begin{bmatrix} 1 & 1 & 1 \\ 1 & -8 & 1 \\ 1 & 1 & 1 \end{bmatrix}$$
   Sharpened image: $g(x,y) = f(x,y) - \nabla^2 f(x,y)$ (or $+$, depending on center sign).
2. **Unsharp Masking & High-Boost Filtering:**  
   Subtract a blurred image $\bar{f}$ from original: $g_{\text{mask}} = f - \bar{f}$, then add back: $g = f + k \cdot g_{\text{mask}}$ ($k=1$ unsharp masking; $k>1$ high-boost).
3. **First-Order Derivative — Gradient Operators:**  
   **Roberts** ($2\times 2$ diagonal), **Prewitt** ($3\times 3$), and **Sobel** ($3\times 3$ with center weight `2` for smoothing) compute $\nabla f = \sqrt{G_x^2 + G_y^2}$.

---

#### Q.3 Discuss the minimum mean square error filtering which includes both the degradation function and statistical characteristics of noise into the restoration process.
**Answer:**  
**Minimum Mean Square Error (Wiener) Filtering** models both the image and noise as random processes and finds an estimate $\hat{f}$ that minimizes the statistical mean square error $e^2 = E\{(f - \hat{f})^2\}$.

In the frequency domain, the **Wiener Filter** is given by:
$$\hat{F}(u, v) = \left[ \frac{1}{H(u,v)} \cdot \frac{|H(u,v)|^2}{|H(u,v)|^2 + S_\eta(u,v) / S_f(u,v)} \right] G(u, v)$$
- $H(u, v)$: Degradation transfer function.
- $S_\eta(u, v) = |N(u, v)|^2$: Power spectrum of noise.
- $S_f(u, v) = |F(u, v)|^2$: Power spectrum of the undegraded image.
- **Practical Approximation:** When $S_\eta / S_f$ is unknown, it is replaced by a constant $K$:
  $$\hat{F}(u, v) = \left[ \frac{H^*(u, v)}{|H(u,v)|^2 + K} \right] G(u, v)$$
**Advantage over Inverse Filtering:** Prevents division-by-zero blowup when $H(u, v) \to 0$ in noisy regions.

---

#### Q.4 What are the different types of image compression? Discuss the different image compression standards.
**Answer:**
1. **Types of Image Compression:**
   - **Lossless (Error-Free):** Reconstructs exact original pixels ($f = \hat{f}$); e.g., Huffman, LZW, Arithmetic, RLE (compression ratio ~2:1–3:1). Used in medical/legal imaging.
   - **Lossy:** Discards psychovisually redundant high-frequency data for much higher compression (10:1–50:1); e.g., DCT/Transform coding.
2. **Image Compression Standards:**
   - **JPEG (Joint Photographic Experts Group):** Uses $8\times 8$ **DCT**, quantization tables, zig-zag scan, RLE, and Huffman coding for continuous-tone still images.
   - **JPEG 2000:** Replaces DCT with **Discrete Wavelet Transform (DWT)** and EBCOT arithmetic coding, offering higher quality and multiresolution scalability without blocking artifacts.
   - **PNG / GIF / TIFF:** Lossless standards using DEFLATE/LZW for graphics and archival images.
   - **MPEG / H.264 / HEVC:** Video compression adding motion-compensated temporal prediction.

---

#### Q.5 What is meant by edge linking? Why Edge Linking is Necessary? Explain edge linking using local and global processing.
**Answer:**  
**Edge linking** connects fragmented edge pixels produced by edge detectors into continuous, meaningful object boundaries.  
**Why Necessary:** Noise, non-uniform illumination, and occlusions break ideal edges into disconnected segments.

1. **Local Processing:**  
   Analyzes pixels in a small neighborhood (e.g., $3 \times 3$) around an edge pixel $(x, y)$. Two edge pixels $(x, y)$ and $(x', y')$ are linked if:
   - **Gradient Magnitude similarity:** $|\|\nabla f(x,y)\| - \|\nabla f(x',y')\|| \le E$
   - **Gradient Direction similarity:** $|\alpha(x,y) - \alpha(x',y')| \le A$
2. **Global Processing (Hough Transform):**  
   Maps each edge point $(x_i, y_i)$ in image space into a sinusoidal curve $\rho = x_i \cos\theta + y_i \sin\theta$ in $(\rho, \theta)$ **parameter space** (accumulator array). Collinear edge points intersect at the same $(\rho_0, \theta_0)$ accumulator cell, linking broken collinear segments globally even across large gaps.

---

## Paper 2: B.Tech. VI-Sem. (Main/Back) Exam. May 2025 (`6E7101`)

- **Course / Subject:** `6AID3-01` Digital Image Processing (`CS, IT, AID, CAI, CDS, CCS, CIT, CSD`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Discuss about contrast stretching and intensity slicing.
**Answer:**
- **Contrast Stretching:** Expands a narrow range of low-contrast input gray levels across the full display range $[0, L-1]$ using a piecewise-linear transform.
- **Intensity Slicing:** Highlights a specific band $[A, B]$ of gray levels in bright white or color while suppressing or keeping other levels unchanged.

---

#### Q.2 What are the types of image enhancement available?
**Answer:**
1. **Spatial Domain Methods:** Direct pixel manipulation (point transforms, histogram equalization, spatial smoothing/sharpening).
2. **Frequency Domain Methods:** Modifying the 2D Fourier transform (LPF, HPF, homomorphic filtering).

---

#### Q.3 What are the types of edge detection operators available?
**Answer:**
- **First-order (Gradient) operators:** Roberts, Prewitt, Sobel.
- **Second-order operators:** Laplacian, Laplacian of Gaussian (LoG / Marr–Hildreth), and Canny edge detector.

---

#### Q.4 What is the role of Hough Transform in global processing?
**Answer:**  
The **Hough Transform** detects global geometric shapes (lines, circles) across disconnected or noisy edge pixels by voting in a quantized parameter space (accumulator array).

---

#### Q.5 Why noise is always considered to be additive in images?
**Answer:**  
Sensor thermal noise, electronic shot noise, and quantization errors are independent of the true scene signal and superpose linearly onto pixel intensities ($g(x,y) = H[f(x,y)] + \eta(x,y)$).

---

#### Q.6 What is the role of Fourier transform in the context of image processing?
**Answer:**  
The 2D **Fourier Transform** decomposes an image into spatial frequencies (low frequencies = smooth regions, high frequencies = edges/noise), enabling fast convolution, frequency filtering, and restoration.

---

#### Q.7 How do frequency domain filters contribute to image transformation?
**Answer:**  
By multiplying the image spectrum $F(u,v)$ with a filter $H(u,v)$: **Low-Pass Filters** blur/smooth noise, **High-Pass Filters** sharpen edges, and **Band-Reject/Notch Filters** remove periodic interference.

---

#### Q.8 What is the significance of Wavelet Transforms?
**Answer:**  
**Wavelet Transforms** provide joint **spatial and frequency localization** and **multiresolution analysis**, making them ideal for JPEG 2000 compression, denoising, and multi-scale feature extraction.

---

#### Q.9 What is the concept of degradation function?
**Answer:**  
The **degradation function $H$** mathematically models physical distortions (motion blur, atmospheric turbulence, lens defocus) acting on an ideal image $f(x,y)$ before noise is added.

---

#### Q.10 Identify the types of redundancies in image compression.
**Answer:**  
1. Coding redundancy
2. Spatial & temporal redundancy
3. Irrelevant (psychovisual) information

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Show the bit plane slicing of the given $3 \times 3$ image.
**Given Image (3-bit values `0`–`7`):**
$$\begin{bmatrix} 7 & 6 & 5 \\ 4 & 3 & 2 \\ 1 & 1 & 0 \end{bmatrix} \xrightarrow{\text{3-bit binary}} \begin{bmatrix} 111 & 110 & 101 \\ 100 & 011 & 010 \\ 001 & 001 & 000 \end{bmatrix}$$

- **Bit-Plane 2 (MSB):** $\begin{bmatrix} 1 & 1 & 1 \\ 1 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$
- **Bit-Plane 1 (Middle):** $\begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$
- **Bit-Plane 0 (LSB):** $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 1 & 0 \end{bmatrix}$

---

#### Q.2 Prove whether the Fourier Transform of a discrete time signal is continuous or discrete. Explain with an example.
**Answer:**  
The Discrete-Time Fourier Transform (**DTFT**) of a discrete-time signal $x[n]$ is **continuous and periodic** in frequency $\omega$:
$$X(\omega) = \sum_{n=-\infty}^{\infty} x[n]\, e^{-j\omega n}$$
Because $\omega \in [-\pi, \pi]$ is a continuous real variable and $e^{-j(\omega + 2\pi)n} = e^{-j\omega n}$, $X(\omega)$ is **continuous** and periodic with period $2\pi$.  
*Example:* For $x[n] = a^n u[n]$ ($|a| < 1$), $X(\omega) = \frac{1}{1 - a e^{-j\omega}}$, which is a smooth, continuous complex function of $\omega$. *(Only when $X(\omega)$ is sampled at $N$ points do we get the discrete **DFT**.)*

---

#### Q.3 Explain HSI color model with an appropriate figure. Explain the conversion procedure from RGB color space to HSI color space.
**Answer:**  
*(See Paper 1, Part B, Q.4 for HSI model explanation.)*  
**RGB to HSI Conversion (for normalized $R, G, B \in [0, 1]$):**
1. **Intensity ($I$):**
   $$I = \frac{R + G + B}{3}$$
2. **Saturation ($S$):**
   $$S = 1 - \frac{3}{R + G + B} \min(R, G, B)$$
3. **Hue ($H$):**
   $$\theta = \cos^{-1}\!\left(\frac{\frac{1}{2}[(R-G) + (R-B)]}{\sqrt{(R-G)^2 + (R-B)(G-B)}}\right)$$
   $$H = \begin{cases} \theta & \text{if } B \le G \\ 360^\circ - \theta & \text{if } B > G \end{cases}$$

---

#### Q.4 Describe how homomorphic filtering separates illumination and reflectance components.
**Answer:**  
An image $f(x, y)$ is the product of slowly varying **illumination $i(x, y)$** (low frequency) and rapidly varying **reflectance $r(x, y)$** (high frequency):
$$f(x, y) = i(x, y) \cdot r(x, y)$$
1. **Take natural log** to convert multiplication into addition:
   $$z(x, y) = \ln f(x, y) = \ln i(x, y) + \ln r(x, y)$$
2. **Apply 2D DFT:** $Z(u, v) = F_i(u, v) + F_r(u, v)$.
3. **Filter with $H(u, v)$** (attenuates low frequencies $\gamma_L < 1$, amplifies high frequencies $\gamma_H > 1$): $S(u, v) = H(u, v) Z(u, v)$.
4. **Inverse DFT & Exponentiate:** $g(x, y) = \exp(\mathcal{F}^{-1}\{S(u, v)\})$, yielding uniform illumination and enhanced contrast/edges.

---

#### Q.5 Write notes on Run length encoding and Shift codes.
**Answer:**
1. **Run-Length Encoding (RLE):** Replaces consecutive runs of identical pixel values with `(value, count)` pairs (e.g., `AAAAABBBCC` $\to$ `(A,5)(B,3)(C,2)`). Very effective for bi-level (fax) and cartoon images.
2. **Shift Codes:** A lossless variable-length coding method using $m$-bit codewords (`0` to $2^m-2$ for top symbols, and a special shift symbol `2^m - 1` to switch to a lower-probability block), avoiding complex Huffman tree tables.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Histogram Equalization Numerical ($5 \times 5$ Image Segment)
**Given $5 \times 5$ Image ($N = 25$ pixels, values $15$ to $20$, using $L-1 = 20$):**

| Gray Level $r_k$ | Count $n_k$ | PDF $p(r_k) = n_k/25$ | CDF $c(r_k)$ | $s_k = \text{round}(20 \times c(r_k))$ |
| :---: | :---: | :---: | :---: | :---: |
| 15 | 7 | 0.28 | 0.28 | $\text{round}(5.6) = \mathbf{6}$ |
| 16 | 4 | 0.16 | 0.44 | $\text{round}(8.8) = \mathbf{9}$ |
| 17 | 3 | 0.12 | 0.56 | $\text{round}(11.2) = \mathbf{11}$ |
| 18 | 4 | 0.16 | 0.72 | $\text{round}(14.4) = \mathbf{14}$ |
| 19 | 2 | 0.08 | 0.80 | $\text{round}(16.0) = \mathbf{16}$ |
| 20 | 5 | 0.20 | 1.00 | $\text{round}(20.0) = \mathbf{20}$ |

**Equalized $5 \times 5$ Image:**
$$\begin{bmatrix} 20 & 20 & 20 & 14 & 9 \\ 6 & 6 & 9 & 14 & 6 \\ 6 & 6 & 16 & 6 & 11 \\ 9 & 11 & 16 & 14 & 9 \\ 20 & 14 & 11 & 20 & 6 \end{bmatrix}$$
**Inference:** Before equalization, all intensities were tightly clustered in `[15, 20]` (very low contrast). After equalization, intensities spread across `[6, 20]`, significantly improving dynamic range and visual contrast.

---

#### Q.2 Decode the arithmetic coded message `0.23355` + LZW Coding + Redundancies.
**Solution:**  
Intervals: $A:[0.0, 0.2)$, $E:[0.2, 0.5)$, $I:[0.5, 0.6)$, $O:[0.6, 0.8)$, $u:[0.8, 0.9)$, $!:[0.9, 1.0)$.

| Step | Current `[low, high)` | Scaled `val = (0.23355 - low)/range` | Symbol | New `[low, high)` |
| :---: | :--- | :---: | :---: | :--- |
| 1 | `[0.0, 1.0)` | $0.233550 \in [0.2, 0.5)$ | **`E`** | `[0.20000, 0.50000)` |
| 2 | `[0.20, 0.50)` | $(0.23355-0.2)/0.3 = 0.111833 \in [0.0, 0.2)$ | **`A`** | `[0.20000, 0.26000)` |
| 3 | `[0.20, 0.26)` | $(0.23355-0.2)/0.06 = 0.559167 \in [0.5, 0.6)$ | **`I`** | `[0.23000, 0.23600)` |
| 4 | `[0.230, 0.236)` | $(0.23355-0.23)/0.006 = 0.591667 \in [0.5, 0.6)$ | **`I`** | `[0.23300, 0.23360)` |
| 5 | `[0.2330, 0.2336)` | $(0.23355-0.233)/0.0006 = 0.916667 \in [0.9, 1.0)$ | **`!`** | `[0.23354, 0.23360)` |

- **Decoded Message:** **`EAII!`**

**LZW Coding:** Dictionary-based lossless compression that initializes a table with single characters (`0–255`) and dynamically adds newly seen multi-character sequences (`AB`, `BA`, etc.) as single integer codes on the fly (used in GIF and TIFF).

---

#### Q.3 Correlation of Image `I` with Filter `F` and Filter `L` (Zero-Padded $3 \times 3$)
**Given:** $I = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 8 & 1 \\ 1 & 1 & 1 \end{bmatrix}$, $F = \begin{bmatrix} 0 & 1/8 & 0 \\ 1/8 & 1/2 & 1/8 \\ 0 & 1/8 & 0 \end{bmatrix}$, $L = \begin{bmatrix} 0 & 1 & 0 \\ 1 & -4 & 1 \\ 0 & 1 & 0 \end{bmatrix}$.

**(a) Correlation of `I` with smoothing filter `F`:**
- Corner `(0,0)`: $\tfrac{1}{2}(1) + \tfrac{1}{8}(1) + \tfrac{1}{8}(1) = 0.75$
- Edge `(0,1)`: $\tfrac{1}{8}(1) + \tfrac{1}{2}(1) + \tfrac{1}{8}(1) + \tfrac{1}{8}(8) = 1.75$
- Center `(1,1)`: $\tfrac{1}{2}(8) + 4 \times \tfrac{1}{8}(1) = 4.50$
$$\text{Output } (I \star F) = \begin{bmatrix} 0.75 & 1.75 & 0.75 \\ 1.75 & 4.50 & 1.75 \\ 0.75 & 1.75 & 0.75 \end{bmatrix}$$

**(b) Applying Laplacian filter `L` to `I`:**
- Corner `(0,0)`: $-4(1) + 1 + 1 = -2$
- Edge `(0,1)`: $1 - 4(1) + 1 + 8 = 6$
- Center `(1,1)`: $1 + 1 + 1 + 1 - 4(8) = -28$
$$\text{Output } (I \star L) = \begin{bmatrix} -2 & 6 & -2 \\ 6 & -28 & 6 \\ -2 & 6 & -2 \end{bmatrix}$$

---

#### Q.4 Explain: (a) Lookup Table, (b) Additive vs. Subtractive color system, (c) Hue and Saturation, (d) HMMD Color Space.
**Answer:**
- **(a) Lookup Table (LUT):** Precomputed array mapping input pixel values `0..255` to output values in $O(1)$ time (e.g., gamma correction or pseudo-color palettes).
- **(b) Additive vs. Subtractive:** *Additive (RGB)* emits light (monitors/TVs: `R+G+B = White`); *Subtractive (CMY/CMYK)* absorbs light via ink/pigments (printers: `C+M+Y = Black`).
- **(c) Hue & Saturation:** *Hue* is the dominant pure color wavelength; *Saturation* is the color's purity/vividness.
- **(d) HMMD (Hue–Max–Min–Diff) Color Space:** Defined in MPEG-7 using `Hue`, `Max = max(R,G,B)`, `Min = min(R,G,B)`, and `Diff = Max - Min` (closely related to chroma/colorfulness).

---

#### Q.5 Edge Detection on $3 \times 3$ Image `[[1,2,5],[5,5,5],[5,3,2]]`
**Solution (Using Sobel Operator at Center Pixel `(1,1) = 5`):**
- Horizontal Sobel $G_x = \begin{bmatrix}-1&0&1\\-2&0&2\\-1&0&1\end{bmatrix}$:
  $$G_x = (-1)(1) + 1(5) + (-2)(5) + 2(5) + (-1)(5) + 1(2) = -1 + 5 - 10 + 10 - 5 + 2 = 1$$
- Vertical Sobel $G_y = \begin{bmatrix}-1&-2&-1\\0&0&0\\1&2&1\end{bmatrix}$:
  $$G_y = (-1)(1) + (-2)(2) + (-1)(5) + 1(5) + 2(3) + 1(2) = -1 - 4 - 5 + 5 + 6 + 2 = 3$$
- **Gradient Magnitude at center:** $|\nabla f| \approx |G_x| + |G_y| = 1 + 3 = \mathbf{4}$ (or $\sqrt{1^2 + 3^2} = \sqrt{10} \approx \mathbf{3.16}$).

---

## Paper 3: B.Tech. VI-Sem. (Main/Back) Exam. 2024 (`6E7101`)

- **Course / Subject:** `6CS3-01` Digital Image Processing (`CS, IT, AID, CAI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Discuss about contrast stretching and intensity slicing.
*(See Paper 2, Part A, Q.1 above.)*

#### Q.2 How are color images represented digitally?
**Answer:**  
As an $M \times N \times 3$ 3D array (three 2D planes for R, G, and B channels), typically 24 bits/pixel (8 bits per channel).

#### Q.3 What is unsharp masking?
**Answer:**  
Sharpening an image by subtracting a blurred version $\bar{f}$ from the original $f$ and adding the resulting edge mask back: $g = f + (f - \bar{f})$.

#### Q.4 What are intensity transform functions?
**Answer:**  
Point-processing functions $s = T(r)$ mapping each input pixel intensity $r$ directly to output intensity $s$ (e.g., image negatives, log, and power-law/gamma transforms).

#### Q.5 What are the performance metrics for evaluating image compression?
**Answer:**  
**Compression Ratio ($C_R$)**, **Relative Data Redundancy ($R_D$)**, **Mean Square Error (MSE)**, and **Peak Signal-to-Noise Ratio (PSNR)**.

#### Q.6 What is directional derivative? Where it is used?
**Answer:**  
Rate of intensity change along a specific angle $\theta$ ($D_\theta f = \nabla f \cdot \hat{u}$); used in **oriented edge detection** and ridge/corner tracking.

#### Q.7 Differentiate between lossy and lossless compression techniques.
**Answer:**  
**Lossless** preserves exact pixel values ($C_R \sim 2:1$); **Lossy** discards imperceptible details for high compression ($C_R \sim 20:1$).

#### Q.8 State the conditions for Region Splitting and Merging Processes.
**Answer:**  
Split a region $R_i$ into quadrants if predicate $P(R_i) = \text{FALSE}$; merge adjacent regions $R_j, R_k$ if $P(R_j \cup R_k) = \text{TRUE}$; stop when no further split or merge is possible.

#### Q.9 What is spatial filtering?
**Answer:**  
Modifying each pixel's value based on a neighborhood mask/kernel (correlation or convolution) directly in the $(x, y)$ image plane.

#### Q.10 How do frequency domain filters work?
**Answer:**  
Transform $f(x,y)$ via 2D DFT $\to$ multiply $F(u,v)$ by filter transfer function $H(u,v)$ $\to$ take Inverse DFT to get the filtered image.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain what you would expect the result of Sampling and Quantization operations on image.
**Answer:**
- **Coarse Sampling (reducing $M \times N$):** Produces **checkerboard (pixelation) artifacts** and jagged diagonal edges.
- **Coarse Quantization (reducing bit depth $k$):** Produces **false contouring** (artificial step-like bands across smooth intensity gradients).

#### Q.2 Consider a 1-D image $f(x) = [10, 10, 10, 10, 40, 40, 40, 20, 20]$. Calculate first and second order derivatives and locate edge positions.
**Solution:**
- **1st Derivative ($f'(x) = f(x+1) - f(x)$):**
  $$f'(x) = [0,\; 0,\; 0,\; \mathbf{+30},\; 0,\; 0,\; \mathbf{-20},\; 0]$$
  Non-zero values locate edges at indices **3$\to$4** (rising step $+30$) and **6$\to$7** (falling step $-20$).
- **2nd Derivative ($f''(x) = f(x+1) + f(x-1) - 2f(x)$):**
  $$f''(x) = [0,\; 0,\; 0,\; \mathbf{+30},\; \mathbf{-30},\; 0,\; \mathbf{-20},\; \mathbf{+20},\; 0]$$
  **Zero-crossings** (sign changes $+30 \to -30$ and $-20 \to +20$) pinpoint the exact edge locations.

#### Q.3 Explain HSI color model with an appropriate figure and RGB-to-HSI conversion.
*(See Paper 2, Part B, Q.3 above.)*

#### Q.4 Explain the image restoration technique to remove the blur caused by uniform linear motion.
**Answer:**  
If an image undergoes uniform linear motion $(x_0(t) = a t / T,\; y_0(t) = b t / T)$ during exposure time $T$, the degradation function is:
$$H(u, v) = \frac{T}{\pi (ua + vb)} \sin[\pi (ua + vb)]\, e^{-j\pi (ua + vb)}$$
To restore $f(x, y)$, apply **Inverse Filtering** ($\hat{F} = G / H$) in noiseless cases or **Wiener Filtering** ($\hat{F} = \frac{H^*}{|H|^2 + K} G$) when noise is present to avoid zeros of $\sin(\cdot)$.

#### Q.5 What are the derivative operators useful in image segmentation? Explain their role.
**Answer:**  
**First-order (Gradient: Sobel, Prewitt, Roberts)** and **Second-order (Laplacian, LoG)** derivative operators detect intensity discontinuities:
- 1st-order magnitudes peak at edges (thick edges).
- 2nd-order derivatives produce **zero-crossings** at exact edge centers and respond strongly to isolated points/lines.

#### Q.6 Explain any two boundary representation schemes and illustrate with example.
**Answer:**
1. **Chain Codes (Freeman Chain Code):** Represents a boundary as a connected sequence of directional straight-line segments (4-directional `0..3` or 8-directional `0..7`). *Example:* A $2\times 2$ square traced clockwise in 4-connectivity has chain code `0, 3, 2, 1`.
2. **Polygonal Approximations (Minimum Perimeter Polygons):** Approximates a complex boundary with straight line segments within a maximum error tolerance, drastically reducing vertices while preserving shape.

#### Q.7 How do you link edge pixels through global processing? Also explain Hough Transforms.
*(See Paper 1, Part C, Q.5 above.)*

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain expected results on vertical bar image (`Fig. 2`) for: (a) Horizontal gradient, (b) Vertical gradient, (c) Horizontal Sobel, (d) Vertical Sobel.
**Answer:**  
`Fig. 2` consists of **vertical black bars** on a white background (intensity changes horizontally across bar edges, and is constant vertically along each bar):
- **(a) Horizontal Gradient ($\partial f / \partial x$):** Detects **strong vertical edges** (left and right boundaries of every black bar); horizontal top/bottom edges are suppressed.
- **(b) Vertical Gradient ($\partial f / \partial y$):** Produces **zero inside/along the vertical bars** and highlights only the **top and bottom horizontal tips** of the bars.
- **(c) Horizontal Sobel ($G_x$):** Strongly highlights the **vertical edges** of the bars with smoother noise suppression than simple finite differences.
- **(d) Vertical Sobel ($G_y$):** Highlights only the **top and bottom horizontal ends** of the bars; vertical sides vanish.

#### Q.2 Decode arithmetic coded message `0.23355` + LZW coding + Redundancies.
*(See Paper 2, Part C, Q.2 above — decoded message is **`EAII!`**.)*

#### Q.3 Correlation of `I` with `F` and `L`.
*(See Paper 2, Part C, Q.3 above.)*

#### Q.4 (a) Differentiate Correlation and Convolution with example. (b) Derivative operators in segmentation.
**Answer:**
- **(a) Correlation vs. Convolution:** Correlation slides kernel $w$ directly over image $f$ ($\sum w(s,t)f(x+s, y+t)$); Convolution **rotates $w$ by $180^\circ$** first ($\sum w(s,t)f(x-s, y-t)$). For symmetric kernels they are identical; for asymmetric kernels (e.g., $g=[1,2,3]$ with impulse), correlation flips $g$ while convolution preserves $g$.
- **(b) Derivative Operators:** Gradient (Sobel/Prewitt) and Laplacian/LoG locate intensity transitions for edge-based segmentation.

#### Q.5 With a neat block diagram, explain transform based image compression scheme. Give two valid reasons for choosing DCT in JPEG.
**Answer:**

```text
  Input Image ---> [ 8x8 Blocks ] ---> [ Forward DCT ] ---> [ Quantizer ] ---> [ Entropy Encoder ] ---> Compressed Bitstream
```
**Two Reasons for Choosing DCT in JPEG:**
1. **Superior Energy Compaction:** Concentrates nearly all visual image energy into a few low-frequency coefficients (top-left of the $8\times 8$ block), allowing high-frequency coefficients to be quantized to zero.
2. **Real-Valued & Fast Computation:** Unlike DFT (complex numbers), DCT uses real cosine basis functions, avoids boundary-discontinuity artifacts (even symmetric extension), and has fast $O(N \log N)$ hardware/software algorithms.
