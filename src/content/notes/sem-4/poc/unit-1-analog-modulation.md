---
title: "Unit 1: Analog Modulation"
subject: "POC"
semester: 4
year: 2
unitNumber: 1
description: "RTU 4IT3-04 (POC) Unit 1 notes: Concept of Frequency Translation, Amplitude Modulation (Full AM, DSBSC, SSB, VSB) in Time & Frequency Domains, Generation & Demodulation, FDM, Angle Modulation (PM & FM), Pre-emphasis & De-emphasis, and PLL."
topics:
  - "Frequency Translation & FDM"
  - "AM, DSBSC, SSB & VSB"
  - "AM Generation & Demodulation"
  - "Angle Modulation (PM & FM)"
  - "FM Generation & Demodulation"
  - "Pre-Emphasis, De-Emphasis & PLL"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Concept of Frequency Translation & FDM

**Frequency Translation (Modulation)** shifts a baseband message spectrum $M(f)$ from $0\text{ Hz}$ up to a high carrier frequency $\pm f_c$ by multiplying or modulating it with a carrier $c(t) = A_c \cos(2\pi f_c t)$.
- Enables practical antenna sizes ($\lambda / 4$), long-distance RF propagation, and **Frequency Division Multiplexing (FDM)**.
- **FDM**: Translates multiple independent baseband signals to distinct, non-overlapping carrier frequencies ($f_{c1}, f_{c2}, \dots$) separated by **guard bands** so they share a single channel simultaneously.

---

## 2. Amplitude Modulation (Full AM, DSBSC, SSB & VSB)

### 1. Full AM (DSB-FC)
- **Time Domain**: $s_{AM}(t) = A_c [1 + k_a m(t)] \cos(2\pi f_c t)$. For single-tone $m(t) = A_m \cos(2\pi f_m t)$, modulation index $\mu = A_m / A_c$:
  $$s_{AM}(t) = A_c [1 + \mu \cos(2\pi f_m t)] \cos(2\pi f_c t)$$
- **Frequency Domain**: Carrier at $\pm f_c$, Upper Sideband (USB) at $\pm(f_c + f_m)$, Lower Sideband (LSB) at $\pm(f_c - f_m)$. Bandwidth $BW = 2f_m$.
- **Power & Efficiency**: $P_t = P_c\left(1 + \frac{\mu^2}{2}\right)$, $\eta = \frac{\mu^2}{2 + \mu^2}$ ($\eta_{\max} = 33.33\%$ at $\mu = 1$).

### 2. DSB-SC (Double Sideband Suppressed Carrier)
- **Time Domain**: $s(t) = A_c m(t) \cos(2\pi f_c t)$ (carrier suppressed; 100% power in sidebands).
- **Frequency Domain**: $S(f) = \frac{A_c}{2}[M(f - f_c) + M(f + f_c)]$, $BW = 2f_m$.

### 3. SSB (Single Sideband)
- Transmits only **one sideband** (USB or LSB), suppressing the carrier and the other sideband.
- **Frequency Domain**: Bandwidth $BW = f_m$ (50% spectrum saved), 100% power efficiency.

### 4. VSB (Vestigial Sideband)
- Transmits one full sideband plus a small vestige of the other sideband ($BW = f_m + f_v$), used where sharp SSB filtering is impractical (e.g., video/TV signals with low-frequency content).

### Generation & Demodulation of AM Schemes
- **Generation**:
  - *Full AM*: Square-law modulator, Switching modulator.
  - *DSB-SC*: Balanced modulator, Ring modulator.
  - *SSB*: Frequency discrimination (filter) method, Phase-shift method.
  - *VSB*: Asymmetric bandpass filtering of DSB-SC.
- **Demodulation**:
  - *Full AM ($\mu \le 1$)*: **Envelope Detector** (diode + $RC$ filter with $\frac{1}{f_c} \ll RC \ll \frac{1}{f_m}$).
  - *DSB-SC, SSB, VSB*: **Coherent (Synchronous) Detection** using a phase-locked local oscillator $\cos(2\pi f_c t)$ and LPF.

---

## 3. Angle Modulation (PM & FM)

In **Angle Modulation**, carrier amplitude $A_c$ is constant while instantaneous phase $\theta_i(t)$ varies with $m(t)$: $s(t) = A_c \cos(\theta_i(t))$, with instantaneous frequency $f_i(t) = \frac{1}{2\pi}\frac{d\theta_i(t)}{dt}$.

- **Phase Modulation (PM)**:
  $$s_{PM}(t) = A_c \cos\big(2\pi f_c t + k_p m(t)\big)$$
- **Frequency Modulation (FM)**: $f_i(t) = f_c + k_f m(t)$:
  $$s_{FM}(t) = A_c \cos\left(2\pi f_c t + 2\pi k_f \int_0^t m(\tau)\,d\tau\right)$$

### FM Signal in Time & Frequency Domains
- For single-tone $m(t) = A_m \cos(2\pi f_m t)$, peak deviation $\Delta f = k_f A_m$ and modulation index $\beta = \Delta f / f_m$:
  $$s_{FM}(t) = A_c \cos\big(2\pi f_c t + \beta \sin(2\pi f_m t)\big)$$
- **Frequency Domain (Bessel Expansion)**:
  $$s_{FM}(t) = A_c \sum_{n=-\infty}^{\infty} J_n(\beta)\cos\big(2\pi(f_c + n f_m)t\big)$$
  Total average power is constant: $P_t = A_c^2/2$.
- **Bandwidth (Carson's Rule)**: $BW \approx 2(\Delta f + f_m) = 2f_m(\beta + 1)$ (NBFM: $\beta \ll 1, BW \approx 2f_m$; WBFM: $\beta \gg 1$).

### FM Generation, Demodulation, Pre-Emphasis & PLL
- **Generation**:
  - *Direct Method*: VCO / Varactor diode modulator.
  - *Indirect Method (Armstrong)*: Generates NBFM via balanced modulator + $90^\circ$ phase shift, then uses frequency multipliers to obtain WBFM.
- **Demodulation**: Slope detector, Balanced slope detector, Foster–Seeley discriminator, Ratio detector, and **Phase-Locked Loop (PLL)** (locks a VCO to incoming frequency; VCO control voltage recovers $m(t)$).
- **Pre-Emphasis & De-Emphasis**: High-pass pre-emphasis filter boosts high-frequency message components before FM modulation; complementary low-pass de-emphasis filter at the receiver restores the signal while suppressing high-frequency ($f^2$) noise.

---

## 4. RTU Exam Important Questions (Unit 1)

1. Explain **Frequency Translation** and **Frequency Division Multiplexing (FDM)**.
2. Compare **Full AM, DSB-SC, SSB, and VSB** in time and frequency domains, along with their generation and demodulation methods.
3. Derive the time-domain and frequency-domain (Bessel) expressions for **FM** and state **Carson's Rule**.
4. Explain **Direct** and **Indirect (Armstrong)** methods of FM generation, **PLL** demodulation, and **Pre-emphasis / De-emphasis**.
