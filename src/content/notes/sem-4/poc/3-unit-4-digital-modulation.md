---
title: "Unit 4: Digital Modulation (Baseband & Passband)"
subject: "POC"
semester: 4
year: 2
unitNumber: 4
description: "Complete RTU 4IT3-04 (POC) Unit 4 notes: Line Coding (RZ, NRZ), Inter-Symbol Interference (ISI), Pulse Shaping, Nyquist Criterion, Raised Cosine Spectrum, Geometric Interpretation & Gram-Schmidt Orthogonalization, ASK, PSK, FSK, QPSK, MSK, Coherent Detection & Error Probabilities."
topics:
  - "Line Coding (RZ & NRZ)"
  - "ISI & Nyquist Criterion"
  - "Raised Cosine Pulse Shaping"
  - "Geometric Signal Space"
  - "ASK, PSK, FSK, QPSK & MSK"
  - "Coherent Detection & BER"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Baseband Transmission: Line Coding (RZ & NRZ)

**Line Coding** maps binary data (`0`s and `1`s) into physical baseband voltage pulses:
- **Unipolar NRZ**: `1` $\to +V$, `0` $\to 0$ (high DC component, poor clock sync).
- **Polar NRZ**: `1` $\to +V$, `0` $\to -V$ (lower DC, still loses sync on long runs).
- **Polar RZ (Return-to-Zero)**: Pulse returns to $0$ at mid-bit ($T_b/2$); better clock sync, double bandwidth.
- **Bipolar AMI**: `0` $\to 0$, `1` alternates $\pm V$ (zero DC component).
- **Manchester (Biphase)**: Mid-bit transition on every bit (`1`: $+V \to -V$, `0`: $-V \to +V$); zero DC & self-clocking.

---

## 2. ISI, Pulse Shaping & Nyquist Criterion

When pulses pass through a bandlimited channel, they spread in time and overlap adjacent bits—causing **Inter-Symbol Interference (ISI)**.

- **Nyquist Criterion for Zero ISI**: The overall pulse $p(t)$ must satisfy $p(nT_b) = 1$ for $n=0$ and $0$ for $n \neq 0$ (equivalently $\sum_m P(f - mR_b) = T_b$).
- **Ideal Sinc Pulse**: Achieves $BW_{\min} = R_b/2$, but is non-realizable and sensitive to timing jitter.
- **Raised Cosine Spectrum**: Practical pulse shaping with **roll-off factor $0 \le \alpha \le 1$**:
  $$BW = \frac{R_b}{2}(1 + \alpha)$$
  Provides rapid $1/t^3$ tail decay and strong immunity to timing errors.

---

## 3. Passband Transmission: Geometric Interpretation & Orthogonalization

- **Geometric Representation**: Any set of $M$ finite-energy signals $s_1(t), \dots, s_M(t)$ can be represented as vectors in an $N$-dimensional Euclidean **Signal Space** ($N \le M$) spanned by orthonormal basis functions $\phi_1(t), \dots, \phi_N(t)$:
  $$s_i(t) = \sum_{j=1}^{N} s_{ij}\,\phi_j(t), \quad \int_0^T \phi_j(t)\phi_k(t)\,dt = \delta_{jk}$$
- **Gram–Schmidt Orthogonalization**: Systematic procedure to construct orthonormal basis functions $\phi_1, \dots, \phi_N$ from any given set of signals $s_1, \dots, s_M$.

---

## 4. Digital Passband Schemes: ASK, PSK, FSK, QPSK & MSK

### 1. Binary ASK (OOK)
$s_1(t) = A_c \cos(2\pi f_c t)$, $s_0(t) = 0$. $BW = 2R_b$, Coherent $P_e = Q\left(\sqrt{\frac{E_b}{N_0}}\right)$.

### 2. Binary PSK (BPSK)
Antipodal phases ($0^\circ, 180^\circ$): $s(t) = \pm A_c \cos(2\pi f_c t)$. $BW = 2R_b$, Coherent $P_e = Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$ *(Best binary BER)*.

### 3. Binary FSK (BFSK)
Two frequencies $f_1, f_2$ separated by $\Delta f = \frac{1}{2T_b}$ (coherent orthogonality). $BW = 2R_b + \Delta f$, Coherent $P_e = Q\left(\sqrt{\frac{E_b}{N_0}}\right)$.

### 4. Quadrature PSK (QPSK)
2 bits/symbol ($M = 4$ phases: $\pi/4, 3\pi/4, 5\pi/4, 7\pi/4$). **Halves bandwidth** to $BW = R_b$ while keeping BPSK's BER: $P_e = Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$.

### 5. Minimum Shift Keying (MSK)
**MSK** is a **continuous-phase FSK (CPFSK)** scheme with the minimum orthogonal frequency separation $\Delta f = \frac{1}{2T_b}$ (modulation index $h = 0.5$).
- Equivalent to **OQPSK with sinusoidal pulse shaping**.
- **Advantages**: Constant envelope (ideal for non-linear RF power amplifiers), continuous phase (compact spectrum with low sidelobes), and same BER as BPSK/QPSK: $P_e = Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$.

| Scheme | Bits / Symbol | Bandwidth | Coherent Error Probability ($P_e$) |
| :--- | :--- | :--- | :--- |
| **BASK** | 1 | $2R_b$ | $Q(\sqrt{E_b/N_0})$ |
| **BFSK** | 1 | $2R_b + \Delta f$ | $Q(\sqrt{E_b/N_0})$ |
| **BPSK** | 1 | $2R_b$ | **$Q(\sqrt{2E_b/N_0})$** |
| **QPSK** | 2 | **$R_b$** | **$Q(\sqrt{2E_b/N_0})$** |
| **MSK** | 1 (CPFSK) | $1.5 R_b$ (main lobe) | **$Q(\sqrt{2E_b/N_0})$** |

---

## 5. RTU Exam Important Questions (Unit 4)

1. Explain **RZ and NRZ Line Coding** schemes and compare their spectral/sync properties.
2. State **Nyquist's Criterion** for zero ISI and explain **Raised Cosine** pulse shaping.
3. Explain **Geometric Representation of Signals** and the **Gram–Schmidt Orthogonalization** procedure.
4. Explain **ASK, BPSK, BFSK, QPSK, and MSK** with constellation diagrams, coherent detection, and error probabilities ($P_e$).
