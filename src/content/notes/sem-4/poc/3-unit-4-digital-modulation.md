---
title: "Unit 4: Digital Modulation Techniques"
subject: "POC"
semester: 4
year: 2
unitNumber: 4
description: "Complete RTU Principles of Communication (POC) Unit 4 notes: Digital Bandpass Modulation, ASK (OOK), BFSK, BPSK, DPSK, QPSK, OQPSK, QAM, Constellation Diagrams, Matched Filter Receiver, Bandwidth & Probability of Error (BER) comparison."
topics:
  - "ASK (OOK) & Bandwidth"
  - "BFSK & Orthogonality"
  - "BPSK & DPSK"
  - "QPSK, OQPSK & QAM"
  - "Matched Filter Receiver"
  - "BER & Scheme Comparison"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction to Digital Bandpass Modulation

In **Digital Bandpass Modulation**, a binary stream modulates the **amplitude**, **frequency**, or **phase** of a high-frequency sinusoidal carrier so it can travel over wireless, optical, or RF channels.

- **Bit Rate ($R_b = 1/T_b$)**: Number of bits transmitted per second.
- **Symbol Rate / Baud Rate ($R_s = 1/T_s$)**: Number of symbols per second. If $M = 2^k$ symbols are used, $k = \log_2 M$ bits per symbol, so $R_s = R_b / k$.
- **Constellation Diagram**: Plots symbols as points in 2D signal space (In-phase $I$ vs. Quadrature $Q$). Larger minimum Euclidean distance $d_{\min}$ between points gives lower **Bit Error Rate (BER)**.

---

## 2. Amplitude Shift Keying (BASK / OOK)

In **Binary ASK** (also called **On-Off Keying, OOK**), the carrier is transmitted for bit `1` and switched off for bit `0`:
$$s(t) = \begin{cases} A_c \cos(2\pi f_c t), & \text{for bit } 1 \\ 0, & \text{for bit } 0 \end{cases}$$

- **Bandwidth**: $BW = 2R_b$ (passband null-to-null bandwidth).
- **Detection**:
  - *Coherent Detection*: Multiplies by local carrier $\cos(2\pi f_c t)$, integrates over $T_b$, and compares to threshold.
  - *Non-Coherent Detection*: Simple **Envelope Detector** + threshold comparator (low cost, slightly worse BER).
- **Probability of Error (Coherent BASK)**:
  $$P_e = Q\left(\sqrt{\frac{E_b}{N_0}}\right)$$
  *(where $E_b$ is the average energy per bit and $Q(x)$ is the Gaussian tail function.)*

---

## 3. Frequency Shift Keying (BFSK)

In **Binary FSK**, bits `1` and `0` are transmitted using two different carrier frequencies $f_1$ and $f_2$:
$$s(t) = \begin{cases} A_c \cos(2\pi f_1 t), & \text{for bit } 1 \\ A_c \cos(2\pi f_2 t), & \text{for bit } 0 \end{cases}$$

- **Orthogonality Condition**: Minimum frequency separation so the two signals are orthogonal over $[0, T_b]$:
  - Coherent BFSK: $\Delta f = |f_1 - f_2| = \frac{1}{2T_b}$ (known as **MSK** at minimum spacing)
  - Non-coherent BFSK: $\Delta f = |f_1 - f_2| = \frac{1}{T_b}$
- **Bandwidth**: $BW = 2R_b + |f_1 - f_2|$ (wider than ASK/PSK).
- **Probability of Error (Coherent BFSK)**:
  $$P_e = Q\left(\sqrt{\frac{E_b}{N_0}}\right)$$
  *(Note: $3\text{ dB}$ worse in $E_b/N_0$ than BPSK because orthogonal signals have distance $d = \sqrt{2E_b}$, whereas antipodal BPSK signals have $d = 2\sqrt{E_b}$.)*

---

## 4. Phase Shift Keying (BPSK, DPSK, QPSK)

### 1. Binary Phase Shift Keying (BPSK)
Uses two **antipodal** phases ($0^\circ$ and $180^\circ$):
$$s(t) = \begin{cases} +A_c \cos(2\pi f_c t), & \text{for bit } 1 \\ -A_c \cos(2\pi f_c t), & \text{for bit } 0 \end{cases}$$
- **Bandwidth**: $BW = 2R_b$
- **Probability of Error**:
  $$P_e = Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$$
  **Best BER performance** among all binary modulation schemes.

### 2. Differential Phase Shift Keying (DPSK)
BPSK requires exact carrier phase recovery at the receiver (a $180^\circ$ phase flip inverts all bits). **DPSK** solves this without needing a coherent local oscillator:
1. **Differential Encoding**: Input bit `1` keeps the phase unchanged; bit `0` (or vice versa) flips the phase by $180^\circ$ relative to the *previous* bit.
2. **Detection**: Compares the received signal in the current interval with the signal from the previous interval (delayed by $T_b$).
- **BER**: $P_e = \frac{1}{2}e^{-E_b/N_0}$ (about $1\text{ dB}$ penalty vs. BPSK at high SNR, but much simpler receiver).

### 3. Quadrature Phase Shift Keying (QPSK)
QPSK encodes **2 bits per symbol** ($k = 2$, $M = 4$ phases: $\pi/4, 3\pi/4, 5\pi/4, 7\pi/4$):
$$s(t) = A_c \cos\left(2\pi f_c t + (2i - 1)\frac{\pi}{4}\right), \quad i = 1, 2, 3, 4$$
- Uses two orthogonal carriers (**In-phase $\cos$** and **Quadrature $\sin$**), each carrying an independent BPSK stream at half the bit rate ($R_s = R_b/2$).
- **Bandwidth**: **$BW = R_b$** — **half the bandwidth of BPSK** (double the spectral efficiency)!
- **BER**: Same as BPSK ($P_e = Q\left(\sqrt{\frac{2E_b}{N_0}}\right)$).
- **OQPSK (Offset QPSK)**: Delays the Q-channel bitstream by $T_b$ (half a symbol) so I and Q never transition simultaneously, preventing $180^\circ$ phase jumps and envelope zero-crossings.

---

## 5. Quadrature Amplitude Modulation (QAM)

**M-QAM** modulates **both amplitude and phase** simultaneously by combining two independent $M$-ASK signals on orthogonal $\cos$ and $\sin$ carriers:
$$s(t) = I_k \cos(2\pi f_c t) - Q_k \sin(2\pi f_c t)$$
- For **16-QAM**, each symbol carries **$4\text{ bits}$** ($R_s = R_b/4$), achieving very high spectral efficiency ($4\text{ bps/Hz}$).
- Widely used in **Wi-Fi (802.11), 4G LTE, 5G NR**, and cable modems (up to 256-QAM / 1024-QAM).

---

## 6. Matched Filter Receiver (Optimal Detection)

In an **Additive White Gaussian Noise (AWGN)** channel, a **Matched Filter** is the linear filter that maximizes the output **Signal-to-Noise Ratio (SNR)** at the sampling instant $t = T$:
- **Impulse Response**: A time-reversed, shifted replica of the input pulse $s(t)$:
  $$h(t) = s(T - t)$$
- **Maximum Output SNR**: Depends **only on the signal energy $E$**, not its waveform shape:
  $$\left(\frac{S}{N}\right)_{\max} = \frac{2E}{N_0}$$

---

## 7. Comparison of Digital Modulation Schemes

| Scheme | Bits / Symbol | Passband Bandwidth | Detection | Coherent BER ($P_e$) |
| :--- | :--- | :--- | :--- | :--- |
| **BASK (OOK)** | 1 | $2R_b$ | Coherent / Envelope | $Q(\sqrt{E_b/N_0})$ |
| **BFSK** | 1 | $2R_b + \Delta f$ | Coherent / Non-coherent | $Q(\sqrt{E_b/N_0})$ |
| **BPSK** | 1 | $2R_b$ | Coherent | **$Q(\sqrt{2E_b/N_0})$** *(Best)* |
| **DPSK** | 1 | $2R_b$ | Differential | $\frac{1}{2}e^{-E_b/N_0}$ |
| **QPSK** | 2 | **$R_b$** | Coherent | **$Q(\sqrt{2E_b/N_0})$** |
| **16-QAM** | 4 | **$R_b / 2$** | Coherent | Higher SNR needed |

---

## 8. RTU Exam Important Questions (Unit 4)

1. Explain **BASK, BFSK, and BPSK** with their waveforms, generation, detection, and constellation diagrams.
2. Derive the **Matched Filter** impulse response $h(t) = s(T - t)$ and show that maximum output SNR equals $2E/N_0$.
3. Explain **QPSK** transmitter and receiver with block diagrams and constellation diagram. Why does QPSK require half the bandwidth of BPSK?
4. What is **DPSK**? Explain differential encoding and detection, and state its advantage over BPSK.
5. Compare **ASK, FSK, BPSK, QPSK, and 16-QAM** in terms of bandwidth, spectral efficiency, and probability of error.
