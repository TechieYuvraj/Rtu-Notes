---
title: "Unit 4: Digital Modulation"
subject: "POC"
semester: 4
year: 2
unitNumber: 4
description: "RTU 4IT3-04 (POC) Unit 4 notes: Baseband Transmission (RZ/NRZ Line Coding, ISI, Pulse Shaping, Nyquist Criterion, Raised Cosine Spectrum) and Passband Transmission (Geometric Signal Space, Orthogonalization, ASK, PSK, FSK, QPSK, MSK, Coherent Detection & Error Probabilities)."
topics:
  - "Line Coding (RZ & NRZ)"
  - "ISI, Nyquist & Raised Cosine"
  - "Geometric Signal Space & Orthogonalization"
  - "ASK, PSK, FSK, QPSK & MSK"
  - "Coherent Detection & Error Probabilities"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Baseband Transmission: Line Coding, ISI & Pulse Shaping

### Line Coding (RZ & NRZ)
- **Unipolar NRZ**: `1` $\to +V$, `0` $\to 0$ (high DC component, poor clock recovery).
- **Polar NRZ**: `1` $\to +V$, `0` $\to -V$ (zero DC for equiprobable bits, poor sync on long runs).
- **RZ (Return-to-Zero)**: Pulse returns to $0$ halfway through bit period ($T_b/2$); aids clock sync at the cost of double bandwidth.

### Inter-Symbol Interference (ISI) & Nyquist Criterion
When pulses pass through a bandlimited channel, temporal spreading causes adjacent pulses to overlap (**ISI**).
- **Nyquist Criterion for Distortion-Free Baseband Transmission**:
  $$p(nT_b) = \begin{cases} 1, & n = 0 \\ 0, & n \neq 0 \end{cases} \iff \sum_{m=-\infty}^{\infty} P\left(f - \frac{m}{T_b}\right) = T_b$$
- **Ideal Sinc Pulse**: Achieves minimum bandwidth $R_b/2$, but is non-realizable and sensitive to timing jitter.

### Raised Cosine Spectrum (Pulse Shaping)
Uses roll-off factor $0 \le \alpha \le 1$ to achieve $1/t^3$ tail decay and tolerance to timing errors:
$$BW = \frac{R_b}{2}(1 + \alpha)$$

---

## 2. Passband Transmission: Geometric Interpretation & Orthogonalization

- **Geometric Interpretation**: $M$ finite-energy signals $s_1(t), \dots, s_M(t)$ are represented as vectors in an $N$-dimensional Euclidean **Signal Space** ($N \le M$) using orthonormal basis functions $\phi_1(t), \dots, \phi_N(t)$:
  $$s_i(t) = \sum_{j=1}^{N} s_{ij}\,\phi_j(t), \quad \int_0^T \phi_j(t)\phi_k(t)\,dt = \delta_{jk}$$
- **Gram–Schmidt Orthogonalization**: Constructs the orthonormal basis $\{\phi_j(t)\}$ iteratively by subtracting projections of each signal onto previously found basis functions and normalizing.

---

## 3. ASK, PSK, FSK, QPSK & MSK Modulation

1. **ASK (Binary Amplitude Shift Keying / OOK)**: $s_1(t) = A_c\cos(2\pi f_c t)$, $s_0(t) = 0$.
   - Bandwidth: $2R_b$, Coherent $P_e = Q\left(\sqrt{\frac{E_b}{N_0}}\right)$.
2. **PSK (Binary Phase Shift Keying — BPSK)**: Antipodal phases ($0^\circ, 180^\circ$): $s(t) = \pm A_c\cos(2\pi f_c t)$.
   - Bandwidth: $2R_b$, Coherent $P_e = Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$ *(Best binary BER)*.
3. **FSK (Binary Frequency Shift Keying — BFSK)**: Two frequencies $f_1, f_2$ with coherent orthogonal spacing $\Delta f = \frac{1}{2T_b}$.
   - Bandwidth: $2R_b + \Delta f$, Coherent $P_e = Q\left(\sqrt{\frac{E_b}{N_0}}\right)$.
4. **QPSK (Quadrature PSK)**: 2 bits/symbol ($M=4$ phases: $\pi/4, 3\pi/4, 5\pi/4, 7\pi/4$).
   - **Halves bandwidth** to $BW = R_b$ while maintaining BPSK's BER: $P_e = Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$.
5. **MSK (Minimum Shift Keying)**: Continuous-phase FSK (CPFSK) with minimum orthogonal spacing $\Delta f = \frac{1}{2T_b}$ ($h = 0.5$), equivalent to OQPSK with sinusoidal pulse shaping.
   - Constant envelope, low spectral sidelobes, and coherent $P_e = Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$.

### Coherent Detection & Error Probability Summary
Coherent receivers correlate the received signal with local orthonormal basis functions $\phi_j(t)$ over $[0, T_s]$ and pick the closest constellation point (Minimum Euclidean Distance $d_{\min}$): $P_e \propto Q\left(\frac{d_{\min}}{\sqrt{2N_0}}\right)$.

| Scheme | Bits / Symbol | Bandwidth | Coherent $P_e$ |
| :--- | :--- | :--- | :--- |
| **ASK** | 1 | $2R_b$ | $Q(\sqrt{E_b/N_0})$ |
| **FSK** | 1 | $2R_b + \Delta f$ | $Q(\sqrt{E_b/N_0})$ |
| **PSK (BPSK)** | 1 | $2R_b$ | **$Q(\sqrt{2E_b/N_0})$** |
| **QPSK** | 2 | **$R_b$** | **$Q(\sqrt{2E_b/N_0})$** |
| **MSK** | 1 (CPFSK) | $1.5 R_b$ | **$Q(\sqrt{2E_b/N_0})$** |

---

## 4. RTU Exam Important Questions (Unit 4)

1. Compare **RZ and NRZ Line Coding** schemes.
2. State **Nyquist's Criterion** for zero ISI and explain **Raised Cosine** pulse shaping.
3. Explain **Geometric Interpretation of Signals** and **Gram–Schmidt Orthogonalization**.
4. Explain **ASK, PSK, FSK, QPSK, and MSK** with coherent detection and **error probability ($P_e$)** expressions.
