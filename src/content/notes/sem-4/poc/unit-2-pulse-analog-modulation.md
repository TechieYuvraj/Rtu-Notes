---
title: "Unit 2: Pulse Analog Modulation"
subject: "POC"
semester: 4
year: 2
unitNumber: 2
description: "RTU 4IT3-04 (POC) Unit 2 notes: Ideal Sampling, Sampling Theorem, Aliasing, Interpolation, Natural & Flat-Top Sampling in Time & Frequency Domains, PAM, PWM, PPM, and Time Division Multiplexing (TDM)."
topics:
  - "Ideal Sampling & Sampling Theorem"
  - "Aliasing & Interpolation"
  - "Natural & Flat-Top Sampling"
  - "PAM, PWM & PPM"
  - "Time Division Multiplexing (TDM)"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Ideal Sampling, Sampling Theorem, Aliasing & Interpolation

### Ideal (Impulse) Sampling
Multiplies a bandlimited signal $m(t)$ (max frequency $f_m$) by a Dirac impulse train $\delta_{T_s}(t) = \sum_{n=-\infty}^{\infty}\delta(t - nT_s)$ with sampling frequency $f_s = 1/T_s$:
- **Time Domain**: $m_\delta(t) = \sum_{n=-\infty}^{\infty} m(nT_s)\,\delta(t - nT_s)$
- **Frequency Domain**: $M_\delta(f) = f_s \sum_{k=-\infty}^{\infty} M(f - k f_s)$

### Nyquist Sampling Theorem
A bandlimited signal with maximum frequency $f_m$ can be **exactly reconstructed** from its samples if and only if:
$$f_s \ge 2f_m$$
- **Nyquist Rate**: $f_N = 2f_m$
- **Nyquist Interval**: $T_N = \frac{1}{2f_m}$

### Aliasing & Interpolation
- **Aliasing**: If $f_s < 2f_m$, spectral copies $M(f - k f_s)$ overlap, folding high frequencies into lower frequencies. Prevented by an **Anti-Aliasing LPF** (cutoff $f_m$) prior to sampling.
- **Interpolation**: Passing $m_\delta(t)$ through an ideal reconstruction LPF ($H(f) = T_s\,\text{rect}(f/2f_m)$) interpolates samples using **$\text{sinc}$** functions:
  $$m(t) = \sum_{n=-\infty}^{\infty} m(nT_s)\,\text{sinc}\left(\frac{t - nT_s}{T_s}\right)$$

---

## 2. Natural & Flat-Top Sampling (Time & Frequency Domains)

1. **Natural Sampling**: Multiplies $m(t)$ by a rectangular pulse train of width $\tau$ and period $T_s$.
   - *Time Domain*: Pulse tops follow the contour of $m(t)$.
   - *Frequency Domain*: $M_{\text{nat}}(f) = \frac{\tau}{T_s}\sum_{k=-\infty}^{\infty}\text{sinc}(k f_s \tau)\,M(f - k f_s)$ (no distortion of $M(f)$ shape).
2. **Flat-Top Sampling**: Practical sample-and-hold circuit holding each sample value $m(nT_s)$ constant for pulse width $\tau$.
   - *Time Domain*: $s(t) = \sum_n m(nT_s)\,h(t - nT_s)$, where $h(t)$ is a rectangular pulse of width $\tau$.
   - *Frequency Domain*: $S(f) = H(f)\,M_\delta(f)$, where $H(f) = \tau\,\text{sinc}(f\tau)e^{-j\pi f\tau}$. The $\text{sinc}(f\tau)$ roll-off causes **Aperture Effect**, corrected by a $1/\text{sinc}(f\tau)$ equalizer.

---

## 3. PAM, PWM, and PPM Modulation Schemes

- **PAM (Pulse Amplitude Modulation)**: Amplitude of pulses varies linearly with $m(nT_s)$. Low noise immunity.
- **PWM (Pulse Width Modulation)**: Width/duration of each pulse varies with $m(nT_s)$ while amplitude is constant. High noise immunity; variable power.
- **PPM (Pulse Position Modulation)**: Position (delay) of constant-width, constant-amplitude pulses varies with $m(nT_s)$. Highest noise immunity and **constant transmitted power**; requires synchronization.

| Parameter | PAM | PWM | PPM |
| :--- | :--- | :--- | :--- |
| **Varied Parameter** | Amplitude | Width | Position |
| **Noise Immunity** | Low | High | **Highest** |
| **Transmitted Power** | Variable | Variable | **Constant** |
| **Sync Required?** | No | No | Yes |

---

## 4. Time Division Multiplexing (TDM)

**TDM** interleaves samples of $N$ bandlimited signals into distinct **time slots** within a recurring **frame** of duration $T_s = 1/f_s$ to share a single channel:
- **Commutator (Transmitter)**: Rotates at $f_s$ to sample each of the $N$ channels sequentially.
- **Decommutator (Receiver)**: Synchronized switch separating interleaved pulses back to individual reconstruction LPFs.
- **Guard Time**: Small blank interval between adjacent slots to prevent crosstalk.

---

## 5. RTU Exam Important Questions (Unit 2)

1. State and prove the **Sampling Theorem**. Explain **Aliasing** and **Sinc Interpolation**.
2. Compare **Natural Sampling** and **Flat-Top Sampling** in time and frequency domains.
3. Explain **PAM, PWM, and PPM** modulation and demodulation schemes.
4. Explain **Time Division Multiplexing (TDM)** with a neat block diagram.
