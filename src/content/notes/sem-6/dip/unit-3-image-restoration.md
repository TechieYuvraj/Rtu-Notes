---
title: "Unit 3: Image Restoration"
subject: "DIP"
semester: 6
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (6IT3-01) Digital Image Processing Unit 3 notes: Image degradation & restoration model, noise models (Gaussian, Rayleigh, Erlang, Exponential, Uniform, Salt-and-Pepper, Periodic), spatial & frequency noise filters, degradation function estimation, inverse filtering, and homomorphic filtering."
topics:
  - "Image Degradation & Restoration Process"
  - "Noise Models (PDFs & Periodic Noise)"
  - "Noise Filters (Mean, Order-Statistic, Adaptive & Notch)"
  - "Estimating the Degradation Function"
  - "Inverse Filtering (and Wiener Overview)"
  - "Homomorphic Filtering"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 3: Image Restoration

> **RTU Syllabus (`6IT3-01: Digital Image Processing` — SN 4, 07 Hours):**  
> *Image Restoration: Image degradation and restoration process, Noise Models, Noise Filters, degradation function, Inverse Filtering, Homomorphism Filtering.*

---

## 1. Image Degradation & Restoration Process

- **Image Enhancement** is largely **subjective** (makes an image look better to a human viewer).
- **Image Restoration** is **objective**: it uses a mathematical model of the degradation $H$ and additive noise $\eta$ to recover an estimate $\hat{f}(x, y)$ of the original uncorrupted image $f(x, y)$.

### Degradation / Restoration Model
In the spatial domain, assuming a linear, position-invariant degradation $h(x, y)$ and additive noise $\eta(x, y)$:

$$g(x, y) = h(x, y) * f(x, y) + \eta(x, y)$$

In the frequency domain (by the Convolution Theorem):

$$G(u, v) = H(u, v) \, F(u, v) + N(u, v)$$

```
f(x, y) ---> [ Degradation H ] ---> (+) ---> g(x, y) ---> [ Restoration Filters ] ---> f_hat(x, y)
                                     ^
                                     |
                                 Noise n(x, y)
```

---

## 2. Noise Models

Noise arises during **image acquisition** (sensor temperature, low illumination) and **transmission** (channel interference). Spatial noise is modeled by the **Probability Density Function (PDF)** $p(z)$ of intensity $z$:

| Noise Model | PDF $p(z)$ | Mean ($\mu$) & Variance ($\sigma^2$) | Primary Physical Source |
| :--- | :--- | :--- | :--- |
| **Gaussian (Normal)** | $\frac{1}{\sqrt{2\pi}\sigma} e^{-(z-\mu)^2/(2\sigma^2)}$ | $\mu$, $\sigma^2$ | Electronic circuit / thermal sensor noise |
| **Rayleigh** | $\frac{2}{b}(z - a) e^{-(z-a)^2/b}$ ($z \ge a$) | $\mu = a + \sqrt{\pi b/4}$ | Range imaging (skewed right) |
| **Erlang (Gamma)** | $\frac{a^b z^{b-1}}{(b-1)!} e^{-az}$ ($z \ge 0$) | $\mu = b/a$, $\sigma^2 = b/a^2$ | Laser imaging |
| **Exponential** | $a e^{-az}$ ($z \ge 0$) | $\mu = 1/a$, $\sigma^2 = 1/a^2$ | Laser speckle ($b=1$ case of Erlang) |
| **Uniform** | $\frac{1}{b - a}$ ($a \le z \le b$) | $\mu = \frac{a+b}{2}$, $\sigma^2 = \frac{(b-a)^2}{12}$ | Quantization error |
| **Impulse (Salt & Pepper)** | $P_a$ at $z = a$, $P_b$ at $z = b$, else $0$ | Bipolar spikes (`0` & `255`) | Memory/ADC bit errors, faulty switches |

- **Periodic Noise:** Spatially dependent sinusoidal interference (e.g., power-line hum or motor interference) producing **pairs of conjugate impulse spikes** in the 2D DFT spectrum $G(u, v)$.

---

## 3. Noise Filters (Restoration with Noise Only)

When blur is absent ($H = 1$), $g(x, y) = f(x, y) + \eta(x, y)$.

### 3.1 Mean Filters (Spatial Domain)
Let $S_{xy}$ be the $m \times n$ neighborhood centered at $(x, y)$:
1. **Arithmetic Mean Filter:** $\hat{f}(x, y) = \frac{1}{mn}\sum_{(s,t)\in S_{xy}} g(s, t)$ — smooths Gaussian/Uniform noise, blurs edges.
2. **Geometric Mean Filter:** $\hat{f}(x, y) = \left[ \prod_{(s,t)\in S_{xy}} g(s, t) \right]^{1/(mn)}$ — similar smoothing, loses less image detail.
3. **Harmonic Mean Filter:** $\hat{f}(x, y) = \frac{mn}{\sum \frac{1}{g(s,t)}}$ — removes **Salt** noise and Gaussian noise well, **fails on Pepper** ($0$) noise.
4. **Contraharmonic Mean Filter:**
   $$\hat{f}(x, y) = \frac{\sum_{(s,t)\in S_{xy}} g(s, t)^{Q + 1}}{\sum_{(s,t)\in S_{xy}} g(s, t)^Q}$$
   - Order $Q > 0$: eliminates **Pepper** (dark) noise.
   - Order $Q < 0$: eliminates **Salt** (bright) noise.
   - $Q = 0 \implies$ Arithmetic Mean; $Q = -1 \implies$ Harmonic Mean.

### 3.2 Order-Statistic Filters
1. **Median Filter:** $\hat{f}(x, y) = \text{median}\{g(s, t)\}$ — **best for Salt-and-Pepper (impulse) noise** with minimal edge blurring.
2. **Max Filter:** $\max\{g(s, t)\}$ — removes Pepper noise (finds brightest points).
3. **Min Filter:** $\min\{g(s, t)\}$ — removes Salt noise (finds darkest points).
4. **Midpoint Filter:** $\frac{1}{2}[\max + \min]$ — best for randomly distributed **Gaussian and Uniform noise**.
5. **Alpha-Trimmed Mean Filter:** Deletes the $d/2$ lowest and $d/2$ highest values in $S_{xy}$ and averages the remaining $mn - d$ pixels — effective for **mixed Gaussian + Impulse noise**.

### 3.3 Frequency-Domain Filters for Periodic Noise
- **Bandreject Filter (Ideal, Butterworth, Gaussian):** Attenuates an annular ring of radius $D_0$ and width $W$ containing periodic noise spikes.
- **Notch Filter (Most Selective):** Rejects (or passes) specific symmetric frequency pairs $(u_0, v_0)$ and $(-u_0, -v_0)$ without distorting valid image frequencies elsewhere.

---

## 4. Estimating the Degradation Function $H(u, v)$

1. **By Observation:** Inspect a small high-contrast subimage $g_s(x, y)$, reconstruct its ideal sharp version $\hat{f}_s(x, y)$ manually, and compute $H_s(u, v) = G_s(u, v) / \hat{F}_s(u, v)$.
2. **By Experimentation:** Pass a known point light source (**impulse** $\delta(x, y)$) through the exact imaging system; its DFT gives $H(u, v) = G(u, v) / A$.
3. **By Mathematical Modeling:**
   - *Atmospheric Turbulence:*
     $$H(u, v) = \exp\left( -k \left(u^2 + v^2\right)^{5/6} \right)$$
   - *Uniform Linear Motion Blur* (displacement $a, b$ over exposure time $T$):
     $$H(u, v) = \frac{T}{\pi (ua + vb)} \sin[\pi(ua + vb)] \, e^{-j\pi(ua + vb)}$$

---

## 5. Inverse Filtering

Given $G(u, v) = H(u, v)F(u, v) + N(u, v)$, **Direct Inverse Filtering** simply divides by $H(u, v)$:

$$\hat{F}(u, v) = \frac{G(u, v)}{H(u, v)} = F(u, v) + \frac{N(u, v)}{H(u, v)}$$

### Major Limitation & Mitigation
- Even when $H(u, v)$ is known exactly, $H(u, v)$ typically becomes **very small or zero at high frequencies**.
- Dividing the noise term $N(u, v)$ by tiny $H(u, v)$ causes **catastrophic noise amplification** that completely swamps $F(u, v)$.
- **Mitigation 1 (Radially Limited Inverse Filtering):** Restrict division to a low-frequency radius $D(u, v) \le D_0$ where $|H(u, v)|$ is not near zero.
- **Mitigation 2 (Wiener / MMSE Filter):** Incorporates the noise-to-signal power ratio $K = S_\eta / S_f$ so zeros in $H(u, v)$ never cause division by zero:
  $$\hat{F}(u, v) = \left[ \frac{H^*(u, v)}{|H(u, v)|^2 + K} \right] G(u, v)$$

---

## 6. Homomorphic Filtering

Recall the illumination–reflectance image formation model:
$$f(x, y) = i(x, y) \cdot r(x, y)$$
- **Illumination $i(x, y)$** varies slowly across the scene $\implies$ dominated by **low frequencies** (causes uneven lighting / high dynamic range).
- **Reflectance $r(x, y)$** varies abruptly at object edges and textures $\implies$ dominated by **high frequencies** (carries structural detail).

Because $i$ and $r$ are **multiplied**, ordinary linear frequency filters cannot separate them. **Homomorphic Filtering** uses the logarithm to convert multiplication into addition:

### Step-by-Step Pipeline
```
f(x,y) -> [ ln ] -> z(x,y) -> [ DFT ] -> Z(u,v) -> [ H(u,v) ] -> S(u,v) -> [ IDFT ] -> s(x,y) -> [ exp ] -> g(x,y)
```

1. **Take Natural Log:** $z(x, y) = \ln f(x, y) = \ln i(x, y) + \ln r(x, y)$.
2. **Take 2D DFT:** $Z(u, v) = F_i(u, v) + F_r(u, v)$.
3. **Multiply by Homomorphic Filter $H(u, v)$:**
   $$H(u, v) = (\gamma_H - \gamma_L) \left[ 1 - \exp\left( -c \frac{D^2(u, v)}{D_0^2} \right) \right] + \gamma_L$$
   Choose **$\gamma_L < 1$** (attenuates low-frequency illumination $\implies$ **compresses dynamic range**) and **$\gamma_H > 1$** (amplifies high-frequency reflectance $\implies$ **enhances contrast & sharpness**).
4. **Take IDFT & Exponential:** $g(x, y) = \exp(s(x, y))$.

---

## 7. Important RTU Exam Questions (Unit 3)

1. **Draw and explain the Image Degradation and Restoration model in spatial and frequency domains.**
2. **Explain any four spatial noise probability density functions (Gaussian, Rayleigh, Uniform, Salt-and-Pepper).**
3. **Compare Arithmetic, Geometric, Harmonic, Contraharmonic Mean, and Median filters for noise removal.**
4. **What is Inverse Filtering? Why does it fail in the presence of noise, and how is it overcome?**
5. **Explain Homomorphic Filtering with a block diagram and transfer function $H(u, v)$. How does it simultaneously compress dynamic range and enhance contrast?**
