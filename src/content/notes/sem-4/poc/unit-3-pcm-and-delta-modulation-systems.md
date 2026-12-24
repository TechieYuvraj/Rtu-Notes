---
title: "Unit 3: PCM & Delta Modulation Systems"
subject: "POC"
semester: 4
year: 2
unitNumber: 3
description: "RTU 4IT3-04 (POC) Unit 3 notes: Uniform & Non-Uniform Quantization, PCM & Delta Modulation, SQNR in PCM & DM, DPCM, ADM, T1 Carrier System, Matched Filter Detection, and Error Probability in PCM."
topics:
  - "Uniform & Non-Uniform Quantization"
  - "PCM & Delta Modulation (DM)"
  - "SQNR in PCM & DM"
  - "DPCM, ADM & T1 Carrier"
  - "Matched Filter & PCM Error Probability"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Uniform & Non-Uniform Quantization

**Quantization** maps continuous sample amplitudes to $L = 2^n$ discrete levels ($n$ bits/sample).
- **Uniform Quantization**: Constant step size $\Delta = \frac{2V}{L}$ across $[-V, +V]$. Mean square quantization noise power: $N_q = \frac{\Delta^2}{12}$.
- **Non-Uniform Quantization (Companding)**: Uses smaller step sizes for weak signals and larger steps for strong signals to maintain uniform SQNR across the dynamic range (**$\mu$-Law** with $\mu=255$, **$A$-Law** with $A=87.6$).

---

## 2. PCM & Delta Modulation Systems

### Pulse Code Modulation (PCM)
- **Transmitter**: Anti-aliasing LPF $\to$ Sampler ($f_s \ge 2f_m$) $\to$ Quantizer ($L=2^n$) $\to$ Encoder ($n$-bit binary).
- **Channel**: **Regenerative Repeaters** reconstruct clean pulses along the link.
- **Bit Rate & Bandwidth**: $R_b = n f_s$, $BW_{\min} = \frac{n f_s}{2} \ge n f_m$.

### Delta Modulation (DM)
**1-bit DPCM** that oversamples ($f_s \gg 2f_m$) and outputs `1` if $x[n] > \hat{x}[n]$ (step $+\Delta$) or `0` otherwise (step $-\Delta$).
- **Slope Overload Distortion**: $\left|\frac{dm(t)}{dt}\right|_{\max} > \Delta f_s$ ($\Delta$ too small).
- **Granular Noise**: Staircase oscillates by $\pm\Delta$ on flat signals ($\Delta$ too large).

---

## 3. SQNR in PCM & Delta Modulation

- **SQNR in PCM** (full-scale sinusoid):
  $$\text{SQNR}_{\text{PCM}} = \frac{3}{2} 2^{2n} \implies \text{SQNR}_{\text{dB}} \approx 6.02n + 1.76\text{ dB}$$
- **SQNR in Delta Modulation** (sinusoidal input at max slope without overload, $\Delta f_s = 2\pi f_m A_m$):
  $$\text{SQNR}_{\text{DM}} = \frac{3 f_s^3}{8\pi^2 f_m^2 B}$$

---

## 4. DPCM, ADM & T1 Carrier System

- **DPCM**: Quantizes and encodes the prediction error $e[n] = x[n] - \hat{x}[n]$, reducing bits/sample compared to PCM.
- **ADM (Adaptive DM)**: Dynamically adapts step size $\Delta$ (increases during steep slopes to prevent slope overload; decreases during flat regions to reduce granular noise).
- **T1 Carrier System**: Multiplexes **24 PCM voice channels** ($8\text{ kHz} \times 8\text{ bits} = 64\text{ kbps}$ each):
  - Frame = $24 \times 8 + 1\text{ framing bit} = 193\text{ bits}$ at $8000\text{ frames/s}$.
  - Total Bit Rate = $193 \times 8000 = \mathbf{1.544\text{ Mbps}}$.

---

## 5. Matched Filter Detection & Error Probability in PCM

### Matched Filter Detection
Maximizes output SNR in AWGN at $t = T_b$:
- **Impulse Response**: $h(t) = s(T_b - t)$
- **Maximum Output SNR**: $\left(\frac{S}{N}\right)_{\max} = \frac{2E_b}{N_0}$

### Error Probability in PCM System
For polar binary PCM over AWGN:
$$P_e = Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$$
Combined output SNR including quantization noise and channel bit errors:
$$\text{SNR}_o = \frac{3 L^2}{1 + 4(L^2 - 1)P_e}$$

---

## 6. RTU Exam Important Questions (Unit 3)

1. Compare **Uniform** and **Non-Uniform Quantization** ($\mu$-law and $A$-law).
2. Derive **SQNR** in **PCM** ($6.02n + 1.76\text{ dB}$) and **Delta Modulation**.
3. Explain **DPCM**, **DM** (Slope Overload & Granular Noise), and **ADM**.
4. Describe the **T1 Carrier System** and derive its **$1.544\text{ Mbps}$** bit rate.
5. Derive the **Matched Filter** response and **Error Probability in PCM**.
