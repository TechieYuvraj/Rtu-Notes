---
title: "Unit 3: Random Processes, Noise & Line Coding"
subject: "POC"
semester: 4
year: 2
unitNumber: 3
description: "Complete RTU Principles of Communication (POC) Unit 3 notes: Random Processes (SSS, WSS, Ergodicity, Autocorrelation, PSD, LTI filtering), Noise (Thermal, Shot, White, Bandpass Noise, SNR, Noise Figure), Noise in AM/FM, and Line Coding (NRZ, RZ, AMI, Manchester)."
topics:
  - "Random Processes (WSS & Ergodic)"
  - "Autocorrelation & PSD"
  - "Thermal, White & Bandpass Noise"
  - "SNR & Noise Figure"
  - "Noise Performance in AM & FM"
  - "Line Coding Schemes"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Random (Stochastic) Processes

Because both information signals and channel noise are unpredictable over time, we model them as **Random Processes**. A random process $X(t)$ is an **ensemble** (collection) of time functions governed by a probability law.

### Statistical Averages
- **Mean (Ensemble Average)**: $m_X(t) = E[X(t)]$
- **Autocorrelation Function**: Measures how strongly $X(t)$ correlates with itself at two time instants $t_1$ and $t_2$:
  $$R_X(t_1, t_2) = E[X(t_1)\,X(t_2)]$$
- **Cross-Correlation Function**: Measures correlation between two processes $X(t)$ and $Y(t)$:
  $$R_{XY}(t_1, t_2) = E[X(t_1)\,Y(t_2)]$$

### Stationarity & Ergodicity
1. **Strict-Sense Stationary (SSS)**: All joint probability distributions are invariant to any time shift.
2. **Wide-Sense Stationary (WSS)**:
   - Mean is constant: $E[X(t)] = m_X$ (independent of $t$).
   - Autocorrelation depends only on the time difference $\tau = t_2 - t_1$: $R_X(t_1, t_2) = R_X(\tau)$.
   *(Properties of $R_X(\tau)$: $R_X(0) = E[X^2(t)]$ = total average power; $R_X(-\tau) = R_X(\tau)$ (even); $|R_X(\tau)| \le R_X(0)$.)*
3. **Ergodic Process**: A stationary process whose **time averages** equal its **ensemble averages** (allowing us to measure statistics from a single long realization).

### Power Spectral Density (PSD) & LTI Systems
- **Wiener–Khinchin Theorem**: The PSD $S_X(f)$ and Autocorrelation $R_X(\tau)$ of a WSS process form a **Fourier Transform pair**:
  $$S_X(f) = \int_{-\infty}^{\infty} R_X(\tau)\,e^{-j2\pi f\tau}\,d\tau$$
- **Transmission Through an LTI Filter $H(f)$**:
  - Output Mean: $m_Y = m_X \cdot H(0)$
  - Output PSD: $S_Y(f) = |H(f)|^2 \, S_X(f)$

---

## 2. Noise in Communication Systems

**Noise** is any unwanted random electrical disturbance that corrupts a transmitted signal.

### Types of Noise
1. **Thermal (Johnson–Nyquist) Noise**: Caused by random thermal motion of electrons in resistors/conductors. Available noise power in bandwidth $B$:
   $$N = k T B \quad (\text{where } k = 1.38 \times 10^{-23}\text{ J/K},\; T = \text{Temp in Kelvin})$$
2. **Shot Noise**: Caused by discrete random arrival of charge carriers across semiconductor junctions (diodes/transistors).
3. **White Noise (AWGN)**: A WSS process with a **flat PSD** across all frequencies:
   $$S_n(f) = \frac{N_0}{2}\text{ W/Hz}$$
   Its autocorrelation is an impulse: $R_n(\tau) = \frac{N_0}{2}\delta(\tau)$.
4. **Narrowband (Bandpass) Noise**: White noise passed through a bandpass filter centered at $f_c$, represented in **in-phase ($n_c$)** and **quadrature ($n_s$)** components:
   $$n(t) = n_c(t)\cos(2\pi f_c t) - n_s(t)\sin(2\pi f_c t)$$

### SNR, Noise Figure & Friis' Formula
- **Signal-to-Noise Ratio (SNR)**: Ratio of signal power to noise power:
  $$\text{SNR} = \frac{P_S}{P_N}, \quad \text{SNR}_{\text{dB}} = 10\log_{10}\left(\frac{P_S}{P_N}\right)$$
- **Noise Figure ($F$)**: Measures SNR degradation caused by an amplifier/receiver ($F \ge 1$):
  $$F = \frac{\text{SNR}_{\text{in}}}{\text{SNR}_{\text{out}}}, \quad NF_{\text{dB}} = 10\log_{10}(F)$$
- **Equivalent Noise Temperature**: $T_e = T_0(F - 1)$ (with $T_0 = 290\text{ K}$).
- **Friis' Formula (Cascaded Stages)**:
  $$F_{\text{total}} = F_1 + \frac{F_2 - 1}{G_1} + \frac{F_3 - 1}{G_1 G_2} + \dots$$
  *(Hence, the **first stage (LNA)** should have high gain $G_1$ and low noise figure $F_1$.)*

---

## 3. Noise Performance in Analog Systems

The **Figure of Merit ($\gamma$)** compares output SNR to channel (pre-detection) SNR: $\gamma = \frac{\text{SNR}_O}{\text{SNR}_C}$.

| Modulation Scheme | Figure of Merit ($\gamma$) | Remarks |
| :--- | :--- | :--- |
| **DSB-SC / SSB-SC** | $\gamma = 1$ | Coherent detection; no threshold effect |
| **AM (DSB-FC)** | $\gamma = \frac{\mu^2}{2 + \mu^2} \le \frac{1}{3}$ | Poor efficiency; threshold effect in envelope detector |
| **FM (Wideband)** | $\gamma = \frac{3}{2}\beta^2 \cdot \text{(signal factor)}$ | **Trades bandwidth for huge SNR gain** above FM threshold |

---

## 4. Baseband Line Coding Schemes

Before transmitting digital bits (`0`s and `1`s) over a baseband channel, bits are mapped to voltage waveforms (**Line Coding**).

### Desirable Properties of Line Codes
- **Self-Synchronization**: Frequent transitions so the receiver can recover the bit clock.
- **Zero DC Component**: Avoids baseline wander across AC-coupled lines/transformers.
- **Bandwidth Efficiency**: Narrow spectral occupancy.

### Common Line Coding Formats
1. **Unipolar NRZ**: `1` $\rightarrow +V$, `0` $\rightarrow 0$. Simple, but has a large DC component and loses sync on long strings of `0`s or `1`s.
2. **Polar NRZ**: `1` $\rightarrow +V$, `0` $\rightarrow -V$. Lower DC than unipolar, but still loses sync on long runs of identical bits.
3. **Polar RZ (Return-to-Zero)**: `1` $\rightarrow +V$ for half bit then $0$; `0` $\rightarrow -V$ for half bit then $0$. Good clock recovery, but **doubles bandwidth**.
4. **Bipolar AMI (Alternate Mark Inversion)**: `0` $\rightarrow 0$; `1` alternates between $+V$ and $-V$. **Zero DC component** and simple single-error detection.
5. **Manchester (Biphase)**: Guarantees a transition in the **middle of every bit** (`1`: high-to-low, `0`: low-to-high). **Zero DC** and **built-in clock synchronization** (used in Classic Ethernet).

| Line Code | DC Component | Clock Sync | Bandwidth |
| :--- | :--- | :--- | :--- |
| **Unipolar NRZ** | High | Poor | Low ($R_b/2$) |
| **Polar NRZ** | Low (0 for equiprobable) | Poor | Low ($R_b/2$) |
| **Polar RZ** | Low | Good | High ($R_b$) |
| **Bipolar AMI** | **Zero** | Moderate (long `0`s issue) | Low ($R_b/2$) |
| **Manchester** | **Zero** | **Excellent** | High ($R_b$) |

---

## 5. RTU Exam Important Questions (Unit 3)

1. Define **Wide-Sense Stationary (WSS)** and **Ergodic** random processes. State the properties of the **Autocorrelation Function**.
2. State the **Wiener–Khinchin Theorem** and derive the output **PSD** of a WSS process passed through an LTI system.
3. Explain **Thermal Noise**, **White Noise**, and **Narrowband (Bandpass) Noise** representation.
4. Define **Noise Figure ($F$)** and derive **Friis' Formula** for cascaded amplifiers.
5. Compare the **Figure of Merit ($\gamma$)** of **AM**, **DSB-SC**, **SSB-SC**, and **FM**.
6. Sketch and compare **Unipolar NRZ, Polar NRZ, Polar RZ, Bipolar AMI, and Manchester** line coding for the bit sequence `10110010`.
