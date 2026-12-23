---
title: "Unit 3: PCM & Delta Modulation Systems"
subject: "POC"
semester: 4
year: 2
unitNumber: 3
description: "Complete RTU 4IT3-04 (POC) Unit 3 notes: Uniform & Non-Uniform Quantization, PCM, Delta Modulation, SQNR in PCM & DM, DPCM, ADM, T1 Carrier System, Matched Filter Detection, and Error Probability in PCM."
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

**Quantization** maps continuous sample amplitudes into a finite set of $L = 2^n$ discrete levels ($n$ bits/sample).

- **Uniform Quantization**: Constant step size $\Delta = \frac{2V}{L}$ across $[-V, +V]$.
  - Quantization error $q_e \in [-\Delta/2, +\Delta/2]$, Mean Square Noise Power: $N_q = \frac{\Delta^2}{12}$.
- **Non-Uniform Quantization (Companding)**: Step size $\Delta$ is small for weak signals and large for strong signals so SQNR stays nearly constant across the dynamic range.
  - **$\mu$-Law** (North America/Japan, $\mu = 255$) and **$A$-Law** (Europe/India, $A = 87.6$).

---

## 2. PCM & Delta Modulation Systems

### Pulse Code Modulation (PCM)
1. **Transmitter**: Anti-Aliasing LPF $\rightarrow$ Sampler ($f_s \ge 2f_m$) $\rightarrow$ Quantizer ($L = 2^n$) $\rightarrow$ Encoder ($n$-bit binary).
2. **Channel**: **Regenerative Repeaters** reconstruct clean pulses along long links, preventing noise accumulation.
3. **Receiver**: Decoder $\rightarrow$ Reconstruction LPF.
- **Bit Rate**: $R_b = n f_s$, **Minimum Bandwidth**: $BW_{\min} = \frac{n f_s}{2} \ge n f_m$.

### Delta Modulation (DM)
**1-bit DPCM** that oversamples ($f_s \gg 2f_m$) and outputs `1` if $x[n] > \hat{x}[n]$ (step $+\Delta$) or `0` otherwise (step $-\Delta$).
- **Slope Overload Distortion**: $\left|\frac{dm(t)}{dt}\right|_{\max} > \Delta f_s$ ($\Delta$ too small).
- **Granular Noise**: Staircase oscillates by $\pm\Delta$ on flat signals ($\Delta$ too large).

---

## 3. SQNR in PCM and Delta Modulation

- **SQNR in PCM** (for full-scale sinusoid):
  $$\text{SQNR}_{\text{PCM}} = \frac{3}{2} 2^{2n} \implies \text{SQNR}_{\text{dB}} \approx 6.02n + 1.76\text{ dB}$$
- **SQNR in Delta Modulation** (for sinusoidal message $A_m \cos(2\pi f_m t)$ at max slope without overload, $\Delta f_s = 2\pi f_m A_m$):
  $$\text{SQNR}_{\text{DM}} = \frac{3 f_s^3}{8\pi^2 f_m^2 B}$$
  *(where $B$ is the post-reconstruction LPF bandwidth; note $\text{SQNR}_{\text{DM}} \propto f_s^3$.)*

---

## 4. DPCM, ADM & T1 Carrier System

- **DPCM (Differential PCM)**: Encodes the prediction error $e[n] = x[n] - \hat{x}[n]$ using fewer bits per sample than PCM.
- **ADM (Adaptive DM)**: Dynamically increases $\Delta$ during steep slopes (eliminating slope overload) and decreases $\Delta$ during flat regions (reducing granular noise).
- **T1 Carrier System**: Classic North American digital TDM hierarchy multiplexing **24 voice channels**:
  - Each voice channel is sampled at $8\text{ kHz}$ with $8\text{ bits/sample}$ ($64\text{ kbps}$).
  - Frame = $24 \times 8 + 1\text{ framing bit} = 193\text{ bits}$ at $8000\text{ frames/s}$.
  - Total T1 Bit Rate = $193 \times 8000 = \mathbf{1.544\text{ Mbps}}$.

---

## 5. Matched Filter Detection & Error Probability in PCM

### Matched Filter Detection
In an AWGN channel, the **Matched Filter** maximizes output SNR at $t = T_b$:
- **Impulse Response**: $h(t) = s(T_b - t)$
- **Maximum Output SNR**: $\left(\frac{S}{N}\right)_{\max} = \frac{2E_b}{N_0}$

### Error Probability in PCM
In a PCM binary link over AWGN (polar signaling with energy $E_b$):
- **Bit Error Probability**:
  $$P_e = Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$$
- **Total Output Noise in PCM**: Combines **Quantization Noise ($N_q$)** and **Channel Bit-Error Noise ($N_{th}$)**:
  $$\text{SNR}_o = \frac{3 L^2}{1 + 4(L^2 - 1)P_e}$$
  *(When $P_e \to 0$, $\text{SNR}_o \to 3L^2/2$ for sinusoids; when $P_e$ rises, bit errors dominate and degrade output SNR sharply — the **PCM Threshold Effect**.)*

---

## 6. RTU Exam Important Questions (Unit 3)

1. Explain **Uniform and Non-Uniform Quantization** ($\mu$-law and $A$-law companding).
2. Derive **SQNR** for both **PCM** ($6.02n + 1.76\text{ dB}$) and **Delta Modulation** ($\propto f_s^3$).
3. Explain **DPCM**, **DM** (Slope Overload & Granular Noise), and **ADM**.
4. Describe the **T1 Carrier System** frame structure and derive its **$1.544\text{ Mbps}$** bit rate.
5. Derive the **Matched Filter** impulse response and explain **Error Probability in PCM**.
