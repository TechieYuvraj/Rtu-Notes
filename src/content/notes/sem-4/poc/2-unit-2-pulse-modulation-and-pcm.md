---
title: "Unit 2: Sampling, Pulse Modulation & PCM"
subject: "POC"
semester: 4
year: 2
unitNumber: 2
description: "Complete RTU Principles of Communication (POC) Unit 2 notes: Sampling Theorem, Aliasing, Ideal/Natural/Flat-Top Sampling, PAM, PWM, PPM, Pulse Code Modulation (PCM), Quantization Noise, SQNR, Companding (u-law & A-law), DPCM, Delta Modulation, and ADM."
topics:
  - "Sampling Theorem & Aliasing"
  - "PAM, PWM & PPM"
  - "Pulse Code Modulation (PCM)"
  - "Quantization & SQNR"
  - "Companding (u-law & A-law)"
  - "DPCM, DM & ADM"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Sampling Process & Nyquist Sampling Theorem

**Sampling** converts a continuous-time analog signal $m(t)$ into a discrete-time signal $m(nT_s)$ by taking snapshots every $T_s$ seconds (sampling frequency $f_s = 1/T_s$).

### Nyquist Sampling Theorem
A bandlimited signal with maximum frequency component $f_m$ can be **completely recovered** from its samples without distortion if and only if:
$$f_s \ge 2f_m$$
- **Nyquist Rate**: Minimum sampling frequency $f_N = 2f_m$.
- **Nyquist Interval**: Maximum sampling period $T_N = \frac{1}{2f_m}$.

### Aliasing Effect
If $f_s < 2f_m$ (undersampling), adjacent spectral replicas overlap, causing high-frequency components to fold into lower frequencies (**aliasing**).
- **Prevention**: Pass $m(t)$ through an **Anti-Aliasing Low-Pass Filter** (cutoff $f_m$) before sampling, and sample slightly above $2f_m$ (guard band).

### Types of Sampling
1. **Ideal (Impulse) Sampling**: Multiplies $m(t)$ with a Dirac impulse train $\delta_{T_s}(t)$. Theoretical only.
2. **Natural Sampling**: Multiplies $m(t)$ with a finite-width pulse train; pulse tops follow the contour of $m(t)$.
3. **Flat-Top Sampling**: Practical sample-and-hold method where each pulse has a constant amplitude equal to $m(nT_s)$. Introduces **Aperture Effect** (high-frequency attenuation), corrected by an equalizer filter.

---

## 2. Analog Pulse Modulation (PAM, PWM, PPM)

In analog pulse modulation, discrete samples modulate a parameter of a periodic pulse train:

| Parameter | PAM (Pulse Amplitude) | PWM (Pulse Width / Duration) | PPM (Pulse Position) |
| :--- | :--- | :--- | :--- |
| **Varied Quantity** | Pulse **Amplitude** | Pulse **Width / Duration** | Pulse **Position** (delay) |
| **Constant Quantity** | Width & Position | Amplitude & Position | Amplitude & Width |
| **Noise Immunity** | Low (noise alters amplitude) | **High** | **Highest** |
| **Transmitted Power** | Varies with $m(t)$ | Varies with pulse width | **Constant** |
| **Sync Needed?** | No | No | Yes (reference clock) |

---

## 3. Pulse Code Modulation (PCM)

**PCM** converts an analog signal into a binary digital bitstream through **three core operations**:

```text
m(t) -> [Anti-Aliasing LPF] -> [Sampler] -> [Quantizer] -> [Encoder] -> Binary Output (0s & 1s)
```

1. **Sampling**: Converts continuous time into discrete-time samples ($f_s \ge 2f_m$).
2. **Quantization**: Rounds each continuous sample amplitude to the nearest of $L = 2^n$ discrete levels (where $n$ = bits per sample).
   - **Step Size ($\Delta$)**: For peak-to-peak range $[-V, +V]$, $\Delta = \frac{2V}{L}$.
3. **Encoding**: Converts each quantized level into an $n$-bit binary codeword.

### Quantization Noise & SQNR
Rounding introduces an irreversible error $q_e$ uniformly distributed in $[-\Delta/2, +\Delta/2]$:
- **Mean Square Quantization Noise Power**:
  $$N_q = \frac{\Delta^2}{12}$$
- **Signal-to-Quantization-Noise Ratio (SQNR)** for a full-scale sinusoidal signal:
  $$\text{SQNR}_{\text{dB}} \approx 6.02n + 1.76\text{ dB}$$
  *(Each extra bit per sample improves SQNR by **~6 dB**.)*

### Bit Rate & Transmission Bandwidth of PCM
- **Bit Rate**: $R_b = n \cdot f_s\text{ bits/sec}$
- **Minimum Transmission Bandwidth**: $BW_{\min} = \frac{R_b}{2} = \frac{n f_s}{2} \ge n f_m$

### Non-Uniform Quantization & Companding
In speech signals, weak amplitudes occur much more often than strong ones. Uniform quantization gives poor SQNR for weak signals.
**Companding** (*Compressing + Expanding*) uses a logarithmic compressor before a uniform quantizer at the transmitter, and an inverse expander at the receiver:
- **$\mu$-Law Companding** (North America, Japan): $\mu = 255$.
- **$A$-Law Companding** (Europe, India): $A = 87.6$.

---

## 4. Differential Pulse Code Modulation (DPCM)

Standard PCM encodes each sample independently, wasting bits when adjacent samples (such as speech or video) are highly correlated.

- **Principle**: DPCM uses a **predictor** to estimate the current sample $\hat{x}[n]$ from past samples, and quantizes/encodes only the **prediction error (difference)**:
  $$e[n] = x[n] - \hat{x}[n]$$
- **Advantage**: Because $e[n]$ has a much smaller dynamic range (variance) than $x[n]$, DPCM achieves the same SQNR using **fewer bits per sample ($n$)**, reducing bit rate and bandwidth.

---

## 5. Delta Modulation (DM) & Adaptive DM (ADM)

### Delta Modulation (DM)
**DM** is a simplified **1-bit DPCM** system that oversamples the signal ($f_s \gg 2f_m$) and transmits only **1 bit per sample** indicating whether the signal went up or down:
- Sends **`1`** if $x[n] > \hat{x}[n]$ (staircase steps **up** by $+\Delta$).
- Sends **`0`** if $x[n] < \hat{x}[n]$ (staircase steps **down** by $-\Delta$).

### Two Major Quantization Errors in DM
1. **Slope Overload Distortion**: Occurs when the input signal changes faster than the staircase can follow:
   $$\left|\frac{dm(t)}{dt}\right|_{\max} > \Delta \cdot f_s$$
   *(Fix: Increase step size $\Delta$ or sampling rate $f_s$.)*
2. **Granular (Hunting) Noise**: Occurs when the input signal is nearly flat, causing the staircase to oscillate by $\pm \Delta$ around the constant level.
   *(Fix: Decrease step size $\Delta$.)*

### Adaptive Delta Modulation (ADM)
Because Slope Overload needs a **large $\Delta$** and Granular Noise needs a **small $\Delta$**, **ADM** dynamically adapts $\Delta$:
- Increases $\Delta$ during consecutive `1`s or `0`s (steep slope).
- Decreases $\Delta$ during alternating `1, 0, 1, 0` (flat region).

| System | Bits / Sample | Sampling Rate | Main Advantage | Main Limitation |
| :--- | :--- | :--- | :--- | :--- |
| **PCM** | $n$ (typically 8) | $\ge 2f_m$ | High quality, TDM-friendly | High bandwidth ($n f_m$) |
| **DPCM** | $n$ (smaller, e.g., 4) | $\ge 2f_m$ | Lower bit rate than PCM | More complex predictor |
| **DM** | **1 bit** | $f_s \gg 2f_m$ | Simplest hardware | Slope overload & granular noise |
| **ADM** | **1 bit** | $f_s \gg 2f_m$ | Solves slope overload & granular noise | Adaptive step-size logic |

---

## 6. RTU Exam Important Questions (Unit 2)

1. State and explain the **Nyquist Sampling Theorem**. What is **Aliasing** and how is it eliminated?
2. Compare **Ideal, Natural, and Flat-Top Sampling**. What is the **Aperture Effect**?
3. Compare **PAM, PWM, and PPM** modulation schemes.
4. Draw the block diagram of a **PCM system**. Derive **Quantization Noise Power ($\Delta^2/12$)** and **$\text{SQNR}_{\text{dB}} \approx 6.02n + 1.76$**.
5. Why is **Companding** used in PCM? Explain **$\mu$-law** and **$A$-law** companding.
6. Explain **DPCM** and **Delta Modulation (DM)**. Discuss **Slope Overload Distortion** and **Granular Noise**, and explain how **ADM** overcomes them.
