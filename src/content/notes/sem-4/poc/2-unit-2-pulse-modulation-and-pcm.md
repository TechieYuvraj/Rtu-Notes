---
title: "Unit 2: Pulse Analog Modulation & TDM"
subject: "POC"
semester: 4
year: 2
unitNumber: 2
description: "Complete RTU 4IT3-04 (POC) Unit 2 notes: Ideal Sampling, Sampling Theorem, Aliasing, Interpolation, Natural & Flat-Top Sampling in Time/Frequency Domains, PAM, PWM, PPM, and Time Division Multiplexing (TDM)."
topics:
  - "Sampling Theorem & Aliasing"
  - "Signal Interpolation"
  - "Natural & Flat-Top Sampling"
  - "PAM, PWM & PPM"
  - "Time Division Multiplexing (TDM)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Ideal Sampling & Sampling Theorem

**Sampling** converts a continuous-time analog signal $m(t)$ into a discrete-time sequence $m(nT_s)$ by taking values every $T_s$ seconds (sampling frequency $f_s = 1/T_s$).

- **Ideal (Impulse) Sampling**: Multiplies $m(t)$ by a periodic Dirac impulse train $\delta_{T_s}(t) = \sum_{n=-\infty}^{\infty}\delta(t - nT_s)$:
  $$m_\delta(t) = \sum_{n=-\infty}^{\infty} m(nT_s)\,\delta(t - nT_s)$$
- **Frequency Domain**: Sampling creates periodic replicas of $M(f)$ every $f_s$:
  $$M_\delta(f) = f_s \sum_{k=-\infty}^{\infty} M(f - k f_s)$$

### Nyquist Sampling Theorem
A bandlimited signal with maximum frequency $f_m$ can be **completely reconstructed** from its samples if and only if:
$$f_s \ge 2f_m$$
- **Nyquist Rate**: $f_N = 2f_m$
- **Nyquist Interval**: $T_N = \frac{1}{2f_m}$

### Aliasing & Interpolation (Reconstruction)
- **Aliasing**: When $f_s < 2f_m$, adjacent spectral replicas $M(f - kf_s)$ overlap, causing high-frequency components to fold into low frequencies. Prevented by an **Anti-Aliasing Low-Pass Filter** (cutoff $f_m$) before sampling.
- **Interpolation**: Passing $m_\delta(t)$ through an ideal reconstruction LPF ($H(f) = T_s\,\text{rect}(f / 2f_m)$) interpolates the discrete samples using **$\text{sinc}$ functions**:
  $$m(t) = \sum_{n=-\infty}^{\infty} m(nT_s)\,\text{sinc}\left(\frac{t - nT_s}{T_s}\right)$$

---

## 2. Natural & Flat-Top Sampling

1. **Natural Sampling**: Multiplies $m(t)$ by a finite-width rectangular pulse train of width $\tau$ and period $T_s$. The tops of the pulses follow the waveform of $m(t)$.
   - Spectrum is weighted by $\text{sinc}(k f_s \tau)$—no amplitude distortion of $M(f)$, only scaling.
2. **Flat-Top Sampling**: Practical sample-and-hold circuit where each pulse has constant amplitude $m(nT_s)$ for duration $\tau$.
   - Introduces **Aperture Effect** (multiplying the spectrum by $\tau\,\text{sinc}(f\tau)$), which attenuates high frequencies; corrected at the receiver by an **Equalizer** with response $1/\text{sinc}(f\tau)$.

---

## 3. PAM, PWM, and PPM Modulation Schemes

| Parameter | PAM (Pulse Amplitude) | PWM (Pulse Width / Duration) | PPM (Pulse Position) |
| :--- | :--- | :--- | :--- |
| **Varied Quantity** | Pulse **Amplitude** | Pulse **Width / Duration** | Pulse **Position** (delay) |
| **Constant Quantity** | Width & Position | Amplitude & Position | Amplitude & Width |
| **Noise Immunity** | Low (noise alters amplitude) | **High** | **Highest** |
| **Transmitted Power** | Varies with $m(t)$ | Varies with pulse width | **Constant** |
| **Sync Required?** | No | No | Yes (reference clock) |

---

## 4. Time Division Multiplexing (TDM)

**TDM** allows multiple bandlimited signals to share a **single communication channel** by interleaving their samples into distinct **time slots** within a recurring **Frame**.

- **Commutator (Transmitter)**: Electronic switch rotating at $f_s$, sequentially sampling $N$ input channels ($m_1(t), m_2(t), \dots, m_N(t)$) in each frame of duration $T_s$.
- **Decommutator (Receiver)**: Synchronized switch separating the interleaved samples back to their respective reconstruction LPFs.
- **Guard Time**: Small blank interval between adjacent time slots to prevent inter-channel crosstalk.
- **TDM vs. FDM**: TDM separates users in **time** (uses full channel bandwidth per slot; ideal for digital/PCM), whereas FDM separates users in **frequency** (continuous time per channel; ideal for analog AM/FM).

---

## 5. RTU Exam Important Questions (Unit 2)

1. State and prove the **Sampling Theorem** in time and frequency domains. Explain **Aliasing** and **Sinc Interpolation**.
2. Compare **Ideal, Natural, and Flat-Top Sampling** in time and frequency domains. Explain the **Aperture Effect**.
3. Explain **PAM, PWM, and PPM** generation, detection, and comparison.
4. Explain **Time Division Multiplexing (TDM)** with a neat block diagram and compare **TDM vs. FDM**.
