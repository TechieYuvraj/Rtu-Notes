---
title: "Unit 1.1: Analog Modulation (Amplitude Modulation)"
subject: "POC"
semester: 4
year: 2
unitNumber: 1.1
description: "Complete RTU Principles of Communication (POC) Unit 1.1 notes: Need for Modulation, Amplitude Modulation (DSB-FC), Modulation Index, Power & Efficiency, DSB-SC, SSB-SC, VSB, Envelope Detector, and Superheterodyne Receiver."
topics:
  - "Need for Modulation"
  - "Amplitude Modulation (DSB-FC)"
  - "Power & Efficiency"
  - "DSB-SC, SSB-SC & VSB"
  - "AM Generation & Demodulation"
  - "Superheterodyne Receiver"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction & Need for Modulation

**Modulation** is the process of varying a characteristic (amplitude, frequency, or phase) of a high-frequency **carrier wave** in accordance with the instantaneous value of a low-frequency **message (modulating) signal** $m(t)$.

### Why Is Modulation Needed? (Concept of Frequency Translation)
Modulation performs **frequency translation**—shifting a baseband message spectrum $M(f)$ from $0\text{ Hz}$ up to $\pm f_c$ so it can travel efficiently over a bandpass channel.
1. **Practical Antenna Height**: Efficient radiation requires an antenna of length $\approx \lambda / 4$. For an audio signal at $f = 15\text{ kHz}$, $\lambda = c/f = 20\text{ km}$, requiring an impractical $5\text{ km}$ antenna. Modulating onto a $1\text{ MHz}$ carrier reduces $\lambda/4$ to $75\text{ m}$.
2. **Avoids Signal Mixing & Enables Frequency Division Multiplexing (FDM)**: Baseband audio signals from all transmitters occupy $20\text{ Hz}–20\text{ kHz}$ and would interfere. By translating each message to a distinct carrier frequency ($f_{c1}, f_{c2}, \dots$) separated by guard bands, **FDM** lets multiple channels share a single medium simultaneously.
3. **Long-Distance Transmission**: High-frequency waves travel farther with lower attenuation.
4. **Narrowbanding**: Reduces the fractional bandwidth, simplifying antenna and RF amplifier design.

---

## 2. Amplitude Modulation (AM / DSB-FC)

In **Standard AM (Double Sideband Full Carrier — DSB-FC)**, the amplitude of the carrier $c(t) = A_c \cos(2\pi f_c t)$ varies linearly with the message signal $m(t)$:
$$s_{AM}(t) = A_c [1 + k_a m(t)] \cos(2\pi f_c t)$$

For a **single-tone sinusoidal** message $m(t) = A_m \cos(2\pi f_m t)$:
$$s_{AM}(t) = A_c [1 + \mu \cos(2\pi f_m t)] \cos(2\pi f_c t)$$

### Modulation Index ($\mu$)
$$\mu = k_a A_m = \frac{A_m}{A_c} = \frac{A_{\max} - A_{\min}}{A_{\max} + A_{\min}}$$
- **Under-modulation ($\mu < 1$)**: Envelope faithfully follows $m(t)$; distortion-free detection.
- **Critical modulation ($\mu = 1$)**: $A_{\min} = 0$; maximum undistorted power efficiency.
- **Over-modulation ($\mu > 1$)**: Phase reversals occur, causing **envelope distortion** (cannot be recovered by a simple envelope detector).

### Frequency Spectrum & Bandwidth
Expanding $s_{AM}(t)$:
$$s_{AM}(t) = A_c \cos(2\pi f_c t) + \frac{\mu A_c}{2}\cos(2\pi(f_c + f_m)t) + \frac{\mu A_c}{2}\cos(2\pi(f_c - f_m)t)$$
- **Carrier**: $f_c$
- **Upper Sideband (USB)**: $f_c + f_m$
- **Lower Sideband (LSB)**: $f_c - f_m$
- **Transmission Bandwidth**: $BW = 2f_m$

### Power Relations & Efficiency
- **Carrier Power**: $P_c = \frac{A_c^2}{2R}$ (usually normalized with $R = 1\;\Omega$, so $P_c = \frac{A_c^2}{2}$)
- **Sideband Power**: $P_{USB} = P_{LSB} = \frac{\mu^2}{4} P_c \implies P_{SB} = \frac{\mu^2}{2} P_c$
- **Total Transmitted Power**:
  $$P_t = P_c \left(1 + \frac{\mu^2}{2}\right)$$
- **Modulation Efficiency ($\eta$)**: Fraction of total power carried by the information-bearing sidebands:
  $$\eta = \frac{P_{SB}}{P_t} = \frac{\mu^2}{2 + \mu^2}$$
  At $\mu = 1$, maximum efficiency is **$\eta_{\max} = \frac{1}{3} = 33.33\%$** (meaning 66.67% of power is wasted in the carrier).

---

## 3. DSB-SC, SSB-SC, and VSB

To overcome the low power efficiency and $2f_m$ bandwidth of standard AM, suppressed-carrier and single-sideband schemes are used:

1. **DSB-SC (Double Sideband Suppressed Carrier)**:
   - Suppresses the carrier completely: $s(t) = m(t) \cdot A_c \cos(2\pi f_c t)$.
   - **Efficiency**: **100%** (all power is in the two sidebands), **Bandwidth**: $2f_m$.
   - **Demodulation**: Cannot use an envelope detector; requires **Coherent (Synchronous) Detection** (local oscillator must match carrier frequency and phase).

2. **SSB-SC (Single Sideband Suppressed Carrier)**:
   - Transmits only **one sideband** (USB or LSB) and suppresses the carrier.
   - **Efficiency**: **100%**, **Bandwidth**: **$f_m$** (saves 50% spectrum).
   - **Generation**: *Filter Method* (sharp bandpass filter) or *Phase-Shift Method* (Hilbert transform).

3. **VSB (Vestigial Sideband)**:
   - Transmits one full sideband plus a small "vestige" of the other sideband—used in **Analog TV broadcasting** where video signals have very low-frequency components that make sharp SSB filtering impossible.

| Parameter | AM (DSB-FC) | DSB-SC | SSB-SC | VSB |
| :--- | :--- | :--- | :--- | :--- |
| **Bandwidth** | $2f_m$ | $2f_m$ | $f_m$ | $f_m + f_v$ |
| **Max Efficiency** | $33.3\%$ | $100\%$ | $100\%$ | High |
| **Receiver Complexity** | Simple (Envelope Detector) | Complex (Coherent) | Very Complex | Moderate |

---

## 4. AM Generation & Demodulation

### Generation of AM
- **Square-Law Modulator**: Uses a non-linear device (diode/BJT) followed by a bandpass filter tuned to $f_c$.
- **Switching Modulator**: Uses a diode as a fast switch controlled by the carrier, followed by a bandpass filter.
- **Balanced Modulator**: Generates **DSB-SC** by canceling out the carrier term.

### Demodulation: Envelope Detector
Used for standard AM ($\mu \le 1$). Consists of a **diode** in series with a parallel **$RC$ network**:
- During positive half-cycles, the diode conducts and charges capacitor $C$ to the peak voltage.
- During negative half-cycles, the diode is reverse-biased and $C$ discharges slowly through $R$.
- **Design Condition**:
  $$\frac{1}{f_c} \ll RC \ll \frac{1}{f_m}$$
  - If $RC$ is too small $\rightarrow$ excessive carrier ripple.
  - If $RC$ is too large $\rightarrow$ **diagonal clipping** (capacitor cannot follow fast drops in the message envelope).

---

## 5. Superheterodyne AM Receiver

The **Superheterodyne Receiver** translates every incoming RF signal ($f_s$) to a fixed **Intermediate Frequency ($f_{IF} = 455\text{ kHz}$ for AM)** so that selectivity and amplification are uniform across the band:

```text
[Antenna] -> [RF Amp] -> [Mixer] -> [IF Amp (455 kHz)] -> [Detector] -> [Audio Amp] -> [Speaker]
                            ^
                    [Local Oscillator]
                      (f_LO = f_s + f_IF)
```

- **Image Frequency ($f_{si}$)**: An unwanted frequency that also mixes with $f_{LO}$ to produce $f_{IF}$:
  $$f_{si} = f_s + 2f_{IF}$$
- **Image Rejection**: Handled by the RF stage selectivity before the mixer.

---

## 6. RTU Exam Important Questions (Unit 1.1)

1. Why is **modulation** necessary in communication systems? Derive the expression for an **AM wave** and its **modulation index ($\mu$)**.
2. Derive the **total power** and **transmission efficiency** of a single-tone AM wave. Prove that $\eta_{\max} = 33.33\%$.
3. Compare **AM (DSB-FC)**, **DSB-SC**, **SSB-SC**, and **VSB** in terms of bandwidth, power efficiency, and receiver complexity.
4. Explain the working of an **Envelope Detector** and state the condition on its $RC$ time constant.
5. Draw the block diagram of a **Superheterodyne AM Receiver** and explain **Image Frequency**.
