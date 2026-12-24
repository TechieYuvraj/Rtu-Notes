---
title: "Unit 3: Digital Signaling For Fading Channels"
subject: "WC"
semester: 5
year: 3
unitNumber: 3
description: "Structure of a wireless communication link, Offset-QPSK, pi/4-DQPSK, MSK, GMSK, error performance in fading channels, and OFDM principles (Cyclic Prefix, Windowing, and PAPR)."
topics:
  - "Structure of a Wireless Communication Link"
  - "Offset-QPSK (OQPSK)"
  - "pi/4-DQPSK"
  - "Minimum Shift Keying (MSK)"
  - "Gaussian Minimum Shift Keying (GMSK)"
  - "Error Performance in Fading Channels"
  - "OFDM Principle: Cyclic Prefix, Windowing & PAPR"
status: "published"
updatedAt: "2026-12-24"
---

# Unit 3: Digital Signaling For Fading Channels

> **RTU Syllabus (`5IT5-11` — 05 Hours):**  
> *Digital Signaling For Fading Channels: Structure of a wireless communication link, Principles of Offset-QPSK, $\pi/4$-DQPSK, Minimum Shift Keying, Gaussian Minimum Shift Keying, Error performance in fading channels, OFDM principle – Cyclic prefix, Windowing, PAPR.*

---

## 1. Structure of a Wireless Communication Link

A digital wireless communication link consists of:
1. **Transmitter:**
   - **Source & Channel Encoder:** Compresses information and adds FEC redundancy.
   - **Interleaver:** Scrambles bit order across time/frequency to break up burst errors caused by deep fades.
   - **Digital Modulator & Pulse Shaping:** Maps bits to baseband symbols $(I, Q)$ and shapes pulses to limit occupied bandwidth.
   - **RF Up-Converter & Power Amplifier (PA):** Translates baseband to carrier $f_c$ and amplifies power for antenna radiation.
2. **Wireless Channel:** Introduces path loss, shadowing, multipath fading (ISI), Doppler spread, and AWGN.
3. **Receiver:**
   - **LNA & RF Down-Converter:** Amplifies weak signal and shifts back to baseband/IF.
   - **Matched Filter, Synchronizer & Equalizer:** Recovers timing/carrier phase and mitigates ISI.
   - **Demodulator, De-interleaver & Channel Decoder:** Recovers transmitted bits.

### Key Modulation Requirements in Wireless Systems
- **High Spectral Efficiency ($\text{bps/Hz}$):** Maximizes data rate in scarce RF spectrum.
- **Constant (or Near-Constant) Envelope:** Allows the use of power-efficient **nonlinear Class-C / saturated Power Amplifiers** without **spectral regrowth** (regeneration of out-of-band sidelobes after pulse shaping).
- **Robustness to Fading & Multipath:** Low Bit Error Rate (BER) at low $E_b/N_0$.

---

## 2. Offset-QPSK (OQPSK / Staggered QPSK)

### 2.1 Limitation of Conventional QPSK
In standard QPSK, the in-phase ($I$) and quadrature ($Q$) bit streams change simultaneously every symbol period $T_s = 2T_b$. When both $I$ and $Q$ invert at the same instant (e.g., $+1,+1 \to -1,-1$), the carrier undergoes a **$180^\circ$ phase shift**, passing directly through the origin (zero envelope). Passing such a filtered signal through a nonlinear PA causes severe **spectral regrowth**.

### 2.2 Principle of OQPSK
**Offset-QPSK (OQPSK)** eliminates $180^\circ$ phase transitions by **offsetting (delaying) the $Q$-channel bit stream by half a symbol period** ($T_b = T_s / 2$) relative to the $I$-channel:

$$s_{\text{OQPSK}}(t) = I(t)\cos(2\pi f_c t) - Q(t - T_b)\sin(2\pi f_c t)$$

### Key Properties
- Because $I$ and $Q$ cannot switch simultaneously, the maximum phase change at any bit boundary ($T_b$) is **$\pm 90^\circ$** (never $180^\circ$).
- The signal trajectory never passes through the origin, keeping envelope variations much smaller and suppressing spectral regrowth in nonlinear amplifiers.
- **BER and Spectral Efficiency** are identical to conventional QPSK in linear AWGN channels.

---

## 3. $\pi/4$-DQPSK

**$\pi/4$-Differential QPSK** is a linear modulation scheme that compromises between QPSK and OQPSK: it avoids $180^\circ$ phase jumps while still permitting **noncoherent differential detection** (no complex carrier phase recovery needed in fast fading).

### 3.1 Principle of Operation
- Uses **two QPSK constellations** offset by $\pi/4$ ($45^\circ$) from each other.
- Odd symbols are selected from constellation $A$ ($\{0, \pi/2, \pi, 3\pi/2\}$) and even symbols from constellation $B$ ($\{\pi/4, 3\pi/4, 5\pi/4, 7\pi/4\}$).
- Thus, the phase change $\Delta \phi_k$ between consecutive symbols is restricted to:

$$\Delta \phi_k \in \left\{ \pm \frac{\pi}{4}, \ \pm \frac{3\pi}{4} \right\}$$

| Dibit ($I_k, Q_k$) | Phase Shift $\Delta \phi_k$ |
| :---: | :---: |
| `00` | $+\pi/4$ |
| `01` | $+3\pi/4$ |
| `10` | $-\pi/4$ |
| `11` | $-3\pi/4$ |

### Key Properties
- **No $180^\circ$ phase transitions** (maximum shift is $\pm 135^\circ$), so the envelope never hits zero.
- **Differential Detection:** Information is carried in phase *differences* $\Delta \phi_k$, enabling simple baseband differential or FM discriminator detection (ideal for mobile fading).
- **Applications:** 2G North American TDMA (IS-54/IS-136), PDC, and TETRA.

---

## 4. Minimum Shift Keying (MSK)

**MSK** is a special case of **Continuous Phase Frequency Shift Keying (CPFSK)** with modulation index **$h = 0.5$**.

### 4.1 Mathematical Principle
In binary FSK, two frequencies $f_1 = f_c + \Delta f / 2$ and $f_0 = f_c - \Delta f / 2$ represent bits `1` and `0`. The modulation index is $h = \Delta f \cdot T_b$.
- For **orthogonal coherent detection** with **minimum** frequency spacing, $h = 0.5$:
  $$\Delta f = f_1 - f_0 = \frac{1}{2 T_b} = \frac{R_b}{2}$$

The MSK signal is written as:

$$s_{\text{MSK}}(t) = A \cos\left( 2\pi f_c t + b_k \frac{\pi t}{2 T_b} + \phi_k \right), \quad k T_b \le t \le (k+1)T_b$$

where $b_k \in \{+1, -1\}$ and $\phi_k$ is chosen to keep the phase continuous at every bit boundary $t = k T_b$.

### 4.2 Equivalence to OQPSK with Half-Sinusoidal Pulse Shaping
Expanding the cosine shows MSK is equivalent to **OQPSK** using half-sinusoid weighting instead of rectangular pulses:

$$s_{\text{MSK}}(t) = I(t)\cos\left(\frac{\pi t}{2 T_b}\right)\cos(2\pi f_c t) - Q(t)\sin\left(\frac{\pi t}{2 T_b}\right)\sin(2\pi f_c t)$$

### Key Properties
- **Constant Envelope:** Zero amplitude fluctuation; ideal for nonlinear Class-C PAs.
- **Continuous Phase:** Phase changes linearly by $\pm \pi/2$ over each $T_b$, eliminating sharp spectral sidelobes.
- **Null-to-Null Bandwidth:** $B_{\text{null}} = 1.5 R_b$ (narrower sidelobes than QPSK's $2 R_b$, though wider main lobe than QPSK's $R_b$).
- **BER:** Same as BPSK/QPSK in AWGN: $P_b = Q\left(\sqrt{2E_b/N_0}\right)$.

---

## 5. Gaussian Minimum Shift Keying (GMSK)

Although MSK has continuous phase, its phase slope has sharp corners at bit transitions, leaving out-of-band sidelobes too high for tightly packed cellular channels (like GSM).

### 5.1 Principle of GMSK
**GMSK** passes the rectangular NRZ data stream through a **Gaussian Low-Pass Filter (GLPF)** *before* applying it to an MSK (FM) modulator:

```
[NRZ Data (+1/-1)] -> [Gaussian LPF (BTb)] -> [FM Modulator (h = 0.5)] -> [GMSK Signal]
```

The impulse response of the Gaussian filter is:

$$h(t) = \frac{\sqrt{\pi}}{\alpha} \exp\left(-\frac{\pi^2 t^2}{\alpha^2}\right), \quad \text{where } \alpha = \frac{\sqrt{\ln 2}}{\sqrt{2}\, B}$$

### 5.2 The $BT_b$ Product Trade-Off
GMSK is characterized by the dimensionless **bandwidth-bit-period product $BT_b$**, where $B$ is the $3\text{ dB}$ bandwidth of the Gaussian filter:
- **Smaller $BT_b$** (e.g., $BT_b = 0.3$ in GSM):
  - **Narrower RF spectrum** and much lower adjacent-channel interference.
  - Pulse spreads over multiple bit periods, introducing **controlled Inter-Symbol Interference (ISI)**, which slightly degrades BER ($\sim 0.5 - 1\text{ dB}$ penalty at $BT_b = 0.3$).
- **Larger $BT_b$** ($BT_b \to \infty$): Approaches standard MSK (no ISI, wider spectrum).

### Key Properties
- **Constant Envelope** (retains nonlinear PA compatibility).
- **High Spectral Compactness** ($99\%$ power within $\sim 0.9 R_b$ for $BT_b = 0.3$).
- **Applications:** **2G GSM** ($BT_b = 0.3$), DECT ($BT_b = 0.5$), Bluetooth (GFSK).

---

## 6. Error Performance in Fading Channels

In an **AWGN** channel, the BER of coherent BPSK decays **exponentially** with SNR $\gamma_b = E_b/N_0$:

$$P_{b,\text{AWGN}} = Q\left(\sqrt{2\gamma_b}\right) \approx \frac{1}{2}\exp(-\gamma_b)$$

In a **Rayleigh flat-fading** channel, the instantaneous SNR $\gamma_b = \alpha^2 E_b / N_0$ is an exponential random variable with mean $\bar{\gamma}_b = \mathbb{E}[\alpha^2] E_b / N_0$. Averaging the conditional error probability over the Rayleigh fading PDF $p(\gamma_b) = \frac{1}{\bar{\gamma}_b}\exp(-\gamma_b / \bar{\gamma}_b)$ yields:

| Modulation Scheme | Exact / High-SNR BER in Rayleigh Fading |
| :--- | :--- |
| **Coherent BPSK** | $P_b = \frac{1}{2}\left(1 - \sqrt{\frac{\bar{\gamma}_b}{1 + \bar{\gamma}_b}}\right) \approx \frac{1}{4\bar{\gamma}_b}$ |
| **Differential BPSK (DPSK)** | $P_b = \frac{1}{2(1 + \bar{\gamma}_b)} \approx \frac{1}{2\bar{\gamma}_b}$ |
| **Coherent BFSK** | $P_b = \frac{1}{2}\left(1 - \sqrt{\frac{\bar{\gamma}_b}{2 + \bar{\gamma}_b}}\right) \approx \frac{1}{2\bar{\gamma}_b}$ |
| **Noncoherent BFSK** | $P_b = \frac{1}{2 + \bar{\gamma}_b} \approx \frac{1}{\bar{\gamma}_b}$ |

### Crucial Insight: Exponential vs. Inverse-Linear Decay
- In AWGN, $P_b$ falls **exponentially** ($\sim e^{-\gamma_b}$): achieving $P_b = 10^{-3}$ requires $\sim 6.8\text{ dB}$ for BPSK.
- In Rayleigh fading, $P_b$ falls only **inversely linearly** ($\propto 1/\bar{\gamma}_b$): achieving $P_b = 10^{-3}$ requires $\bar{\gamma}_b \approx 250 \approx \mathbf{24\text{ dB}}$!
- Therefore, **diversity** and **error-control coding** (Unit 4) are essential to restore exponential-like decay in fading channels.

---

## 7. Orthogonal Frequency Division Multiplexing (OFDM)

### 7.1 OFDM Principle
Wideband single-carrier systems suffer severe ISI when $B_s > B_c$ (frequency-selective fading). **OFDM** divides a high-rate data stream of bandwidth $B$ into **$N$ parallel low-rate substreams** modulated onto **$N$ orthogonal subcarriers** spaced by:

$$\Delta f = \frac{1}{T_u}$$

where $T_u$ is the useful OFDM symbol duration. Because each subcarrier has bandwidth $\Delta f \ll B_c$, **each subcarrier experiences flat fading** (no ISI within subcarriers), and adjacent subcarrier spectra overlap orthogonally without Inter-Carrier Interference (ICI).

- **Digital Implementation:** Modulation/demodulation of $N$ subcarriers is performed efficiently in baseband using **$N$-point IFFT** at the transmitter and **$N$-point FFT** at the receiver.

### 7.2 Cyclic Prefix (CP)
To eliminate residual ISI from multipath delay spread $\tau_{\max}$ between consecutive OFDM symbols, a **Guard Interval** of length $T_{\text{cp}} \ge \tau_{\max}$ is prepended to each symbol.
- Instead of leaving the guard interval blank (zero-padding), **Cyclic Prefix** copies the **last $N_{\text{cp}}$ samples** of the IFFT output to the **front** of the OFDM symbol (total symbol duration $T_{\text{sym}} = T_u + T_{\text{cp}}$).
- **Two Major Functions of CP:**
  1. **Eliminates ISI:** Multipath echoes from the previous symbol fall inside the CP and are discarded at the receiver before the FFT.
  2. **Eliminates ICI (Circular Convolution):** Makes the linear convolution of the channel appear as **circular convolution** over the FFT window $T_u$, so subcarriers remain strictly orthogonal and equalization reduces to a simple **single-tap complex multiplication per subcarrier**!
- *Trade-off:* CP introduces a power/rate overhead of $\frac{T_{\text{cp}}}{T_u + T_{\text{cp}}}$.

### 7.3 Windowing
Standard rectangular pulse shaping of each OFDM symbol produces $\text{sinc}(f)$ frequency sidelobes that decay slowly ($\propto 1/f$), causing out-of-band (OOB) emission and sensitivity to frequency offsets.
- **Windowing** applies a smooth taper (typically a **Raised Cosine window** with roll-off duration $T_w$) at the edges of the extended OFDM symbol.
- This accelerates spectral roll-off ($\propto 1/f^3$ or faster), significantly reducing **Adjacent Channel Interference (ACI)** at the cost of a small cyclic suffix/prefix extension.

### 7.4 Peak-to-Average Power Ratio (PAPR)
Because an OFDM time-domain signal $x[n]$ is the sum of $N$ independent modulated subcarriers, occasionally all $N$ subcarriers align in phase, producing a very large instantaneous amplitude spike.

$$\text{PAPR} = \frac{\max_{0 \le t < T_u} |x(t)|^2}{\mathbb{E}\left[ |x(t)|^2 \right]}$$

For $N$ subcarriers with equal power, the theoretical maximum is **$\text{PAPR}_{\max} = N$** (or $10\log_{10} N\text{ dB}$, e.g., $30\text{ dB}$ for $N = 1024$).

#### Why High PAPR is a Problem
- Forces the transmitter **Power Amplifier (PA)** to operate with a large **input back-off (IBO)** in its linear region, drastically reducing PA power efficiency and battery life.
- Otherwise, nonlinear PA clipping causes **in-band distortion (BER degradation)** and **out-of-band spectral regrowth**.

#### PAPR Reduction Techniques
1. **Clipping and Filtering:** Clips peaks above a threshold and filters out-of-band regrowth (simple, but adds some in-band distortion).
2. **Selected Mapping (SLM) & Partial Transmit Sequences (PTS):** Generates multiple candidate phase-rotated representations and transmits the one with the lowest PAPR (requires side information).
3. **DFT-Spread OFDM (SC-FDMA):** Applies an $M$-point DFT precoder before the $N$-point IFFT, giving single-carrier-like low PAPR (used in **4G LTE Uplink**).

---

## 8. Comparison of Wireless Modulation Schemes

| Scheme | Envelope | Max Phase Jump | Detection | Key Advantage |
| :--- | :--- | :--- | :--- | :--- |
| **OQPSK** | Nearly constant | $\pm 90^\circ$ | Coherent | Avoids $180^\circ$ zero-crossings |
| **$\pi/4$-DQPSK** | Low fluctuation | $\pm 135^\circ$ | Differential / Coherent | Simple noncoherent detection in fading |
| **MSK** | **Constant** | Continuous ($\pm 90^\circ/T_b$) | Coherent | Nonlinear PA friendly, $h = 0.5$ |
| **GMSK** | **Constant** | Continuous (smoothed) | Coherent / Discriminator | Ultra-compact spectrum (GSM) |
| **OFDM** | **High PAPR** | Multi-carrier | FFT + 1-tap FEQ | Immune to frequency-selective fading |

---

## 9. Important RTU Exam Questions (Unit 3)

1. **Explain the principle of Offset-QPSK (OQPSK). How does it overcome the drawback of conventional QPSK?**
2. **Explain $\pi/4$-DQPSK with its constellation diagram and phase transition table. Why is it suitable for mobile channels?**
3. **What is MSK? Show how it can be interpreted as CPFSK with $h = 0.5$ and as OQPSK with sinusoidal pulse shaping.**
4. **Explain GMSK with a neat block diagram. Discuss the role and trade-off of the $BT_b$ product.**
5. **Compare the BER performance of BPSK in AWGN and Rayleigh flat-fading channels. Why is the power penalty so large in fading?**
6. **Explain the principle of OFDM. Discuss the roles of Cyclic Prefix (CP), Windowing, and the causes and mitigation of PAPR.**
