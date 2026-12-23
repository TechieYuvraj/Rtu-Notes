---
title: "Unit 1.2: Angle Modulation (FM & PM)"
subject: "POC"
semester: 4
year: 2
unitNumber: 1.2
description: "Complete RTU Principles of Communication (POC) Unit 1.2 notes: Angle Modulation, Phase Modulation (PM), Frequency Modulation (FM), Single-Tone FM, Bessel Functions, Carson's Rule, NBFM vs WBFM, Direct & Armstrong Generation, and FM Demodulation."
topics:
  - "Angle Modulation (FM & PM)"
  - "Single-Tone FM & Modulation Index"
  - "Bessel Functions & Carson's Rule"
  - "NBFM vs WBFM"
  - "FM Generation & Demodulation"
  - "Pre-Emphasis & De-Emphasis"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction to Angle Modulation

In **Angle Modulation**, the **amplitude** of the carrier wave remains **constant**, while its **phase or frequency** is varied in accordance with the message signal $m(t)$:
$$s(t) = A_c \cos(\theta_i(t))$$
where $\theta_i(t)$ is the **instantaneous phase**, and the **instantaneous frequency** $f_i(t)$ is:
$$f_i(t) = \frac{1}{2\pi} \frac{d\theta_i(t)}{dt}$$

Angle modulation has two forms: **Phase Modulation (PM)** and **Frequency Modulation (FM)**.

---

## 2. Phase Modulation (PM) & Frequency Modulation (FM)

### Phase Modulation (PM)
The instantaneous phase varies linearly with $m(t)$:
$$\theta_i(t) = 2\pi f_c t + k_p m(t)$$
$$s_{PM}(t) = A_c \cos\big(2\pi f_c t + k_p m(t)\big)$$
where $k_p$ is the **phase sensitivity** ($\text{rad/Volt}$).

### Frequency Modulation (FM)
The instantaneous frequency varies linearly with $m(t)$:
$$f_i(t) = f_c + k_f m(t)$$
where $k_f$ is the **frequency sensitivity** ($\text{Hz/Volt}$). Integrating $f_i(t)$ gives:
$$\theta_i(t) = 2\pi f_c t + 2\pi k_f \int_0^t m(\tau)\,d\tau$$
$$s_{FM}(t) = A_c \cos\left(2\pi f_c t + 2\pi k_f \int_0^t m(\tau)\,d\tau\right)$$

> **Relationship between FM and PM:** Passing $m(t)$ through an **integrator** before a Phase Modulator produces **FM**. Passing $m(t)$ through a **differentiator** before a Frequency Modulator produces **PM**.

---

## 3. Single-Tone FM & Modulation Index

For a single-tone message $m(t) = A_m \cos(2\pi f_m t)$:
- **Peak Frequency Deviation**: $\Delta f = k_f A_m$
- **FM Modulation Index ($\beta$)**:
  $$\beta = \frac{\Delta f}{f_m} = \frac{k_f A_m}{f_m}$$
- **Time-Domain Equation**:
  $$s_{FM}(t) = A_c \cos\big(2\pi f_c t + \beta \sin(2\pi f_m t)\big)$$

Unlike AM (where $\mu \le 1$), **$\beta$ in FM can be greater than 1**.

---

## 4. Spectral Characteristics, Power & Carson's Rule

### Bessel Function Expansion
Expanding single-tone FM using Bessel functions of the first kind $J_n(\beta)$ gives an **infinite** number of sidebands at $f_c \pm n f_m$:
$$s_{FM}(t) = A_c \sum_{n=-\infty}^{\infty} J_n(\beta) \cos\big(2\pi (f_c + n f_m) t\big)$$

### Total Average Power
Because the carrier amplitude $A_c$ is constant (and $\sum_{n=-\infty}^{\infty} J_n^2(\beta) = 1$), the total transmitted power of an FM wave is **constant and independent of $\beta$**:
$$P_t = \frac{A_c^2}{2}$$

### Bandwidth of FM: Carson's Rule
Although an FM spectrum is theoretically infinite, higher-order sidebands decay rapidly. **Carson's Rule** approximates the practical transmission bandwidth as:
$$BW \approx 2(\Delta f + f_m) = 2 f_m (\beta + 1)$$

### Narrowband FM (NBFM) vs. Wideband FM (WBFM)
| Feature | Narrowband FM (NBFM) | Wideband FM (WBFM) |
| :--- | :--- | :--- |
| **Modulation Index ($\beta$)** | $\beta \ll 1$ (typically $\beta < 0.3$) | $\beta \gg 1$ (e.g., commercial FM radio $\beta \approx 5$) |
| **Bandwidth** | $\approx 2f_m$ (same as AM) | $2(\Delta f + f_m)$ (much larger than AM) |
| **Noise Immunity** | Moderate | **Excellent** (trades bandwidth for higher SNR) |
| **Applications** | Mobile/police radio, first stage of Armstrong FM | FM broadcasting ($88–108\text{ MHz}$), TV audio |

---

## 5. Comparison: AM vs. FM

| Parameter | Amplitude Modulation (AM) | Frequency Modulation (FM) |
| :--- | :--- | :--- |
| **Varied Parameter** | Carrier Amplitude | Carrier Frequency |
| **Transmitted Power** | Increases with $\mu$: $P_c(1 + \mu^2/2)$ | Constant: $A_c^2/2$ |
| **Bandwidth** | Fixed: $2f_m$ | Larger: $2(\Delta f + f_m)$ |
| **Noise Immunity** | Poor (noise affects amplitude directly) | **High** (amplitude limiters strip noise) |
| **Circuit Complexity** | Simple & low cost | More complex |

---

## 6. Generation & Demodulation of FM

### FM Generation Methods
1. **Direct Method**: Directly varies the frequency of an oscillator using the message signal—e.g., **Varactor Diode Modulator** or **Voltage-Controlled Oscillator (VCO)**. Simple, but carrier frequency stability is lower.
2. **Indirect Method (Armstrong Method)**:
   - First generates **NBFM** (using a balanced modulator + $90^\circ$ phase shifter, keeping carrier stability via a crystal oscillator).
   - Passes the NBFM signal through **Frequency Multipliers** ($\times n$) and mixers to scale $\Delta f$ and $\beta$ up to **WBFM**.

### FM Demodulation Methods
1. **Slope Detector / Balanced Slope Detector**: Converts frequency variations into amplitude variations using tuned LC circuits, followed by an envelope detector.
2. **Foster–Seeley Discriminator & Ratio Detector**: Phase-shift discriminators; Ratio Detector also provides built-in amplitude limiting.
3. **Phase-Locked Loop (PLL)**: Locks a VCO onto the incoming FM frequency; the VCO control voltage directly recovers $m(t)$.

### Pre-Emphasis and De-Emphasis
In FM, noise power spectral density increases quadratically with frequency ($f^2$), degrading high-frequency audio components.
- **Pre-Emphasis (Transmitter)**: High-pass filter boosts high-frequency message components *before* modulation.
- **De-Emphasis (Receiver)**: Complementary low-pass filter attenuates high frequencies *after* demodulation, restoring the original signal while suppressing high-frequency noise.

---

## 7. RTU Exam Important Questions (Unit 1.2)

1. Derive the time-domain expression for **Single-Tone FM** and define **Modulation Index ($\beta$)** and **Peak Frequency Deviation ($\Delta f$)**.
2. State **Carson's Rule** for FM bandwidth and differentiate between **NBFM** and **WBFM**.
3. Prove that the **total average power** of an FM signal is constant and independent of $\beta$.
4. Explain **Armstrong's Indirect Method** of generating Wideband FM with a neat block diagram.
5. Compare **AM** and **FM** systems. Explain the role of **Pre-emphasis and De-emphasis** in FM.
