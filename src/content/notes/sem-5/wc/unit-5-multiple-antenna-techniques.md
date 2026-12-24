---
title: "Unit 5: Multiple Antenna Techniques"
subject: "WC"
semester: 5
year: 3
unitNumber: 5
description: "MIMO systems, spatial multiplexing, MIMO system model, precoding, beamforming, transmitter and receiver diversity (Alamouti STBC, MRC), Channel State Information (CSI), and MIMO capacity in fading and non-fading channels."
topics:
  - "MIMO Systems & Spatial Multiplexing"
  - "MIMO System Model & SVD Decomposition"
  - "Precoding & Beamforming"
  - "Transmitter & Receiver Diversity (Alamouti STBC)"
  - "Channel State Information (CSIT vs. CSIR)"
  - "MIMO Capacity in Non-Fading & Fading Channels"
status: "published"
updatedAt: "2026-12-24"
---

# Unit 5: Multiple Antenna Techniques

> **RTU Syllabus (`5IT5-11` — 05 Hours):**  
> *Multiple Antenna Techniques: MIMO systems – spatial multiplexing – System model – Pre-coding – Beam forming – transmitter diversity, receiver diversity – Channel state information – capacity in fading and non-fading channels.*

---

## 1. Introduction to Multiple Antenna Systems

Using multiple antennas at the transmitter ($N_t$) and/or receiver ($N_r$) exploits the **spatial dimension** of the wireless channel to improve reliability (diversity gain), data rate (multiplexing gain), or SNR (array gain) without extra bandwidth or transmit power.

| Configuration | Tx Antennas ($N_t$) | Rx Antennas ($N_r$) | Key Capability |
| :--- | :---: | :---: | :--- |
| **SISO** (Single-Input Single-Output) | $1$ | $1$ | Baseline; no spatial diversity or multiplexing |
| **SIMO** (Single-Input Multiple-Output) | $1$ | $>1$ | **Receiver diversity** & array gain (e.g., MRC) |
| **MISO** (Multiple-Input Single-Output) | $>1$ | $1$ | **Transmitter diversity** (Alamouti) & Tx beamforming |
| **MIMO** (Multiple-Input Multiple-Output) | $>1$ | $>1$ | **Spatial multiplexing**, diversity, & beamforming |

---

## 2. MIMO System Model

Consider a narrowband (flat-fading) MIMO system with $N_t$ transmit antennas and $N_r$ receive antennas. The baseband input–output relationship is:

$$\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}$$

where:
- $\mathbf{x} \in \mathbb{C}^{N_t \times 1}$ is the transmitted symbol vector with total power constraint $\mathbb{E}[\mathbf{x}^H \mathbf{x}] \le P_t$.
- $\mathbf{y} \in \mathbb{C}^{N_r \times 1}$ is the received signal vector.
- $\mathbf{n} \in \mathbb{C}^{N_r \times 1} \sim \mathcal{CN}(\mathbf{0}, N_0 \mathbf{I}_{N_r})$ is additive white Gaussian noise.
- $\mathbf{H} \in \mathbb{C}^{N_r \times N_t}$ is the **channel matrix**, where entry $h_{ij}$ is the complex fading gain from transmit antenna $j$ to receive antenna $i$:

$$\mathbf{H} = \begin{bmatrix} h_{11} & h_{12} & \cdots & h_{1 N_t} \\ h_{21} & h_{22} & \cdots & h_{2 N_t} \\ \vdots & \vdots & \ddots & \vdots \\ h_{N_r 1} & h_{N_r 2} & \cdots & h_{N_r N_t} \end{bmatrix}$$

### 2.1 Singular Value Decomposition (SVD) of MIMO Channel
Any channel matrix $\mathbf{H}$ of rank $r \le \min(N_t, N_r)$ can be factored via SVD as:

$$\mathbf{H} = \mathbf{U} \mathbf{\Sigma} \mathbf{V}^H$$

where $\mathbf{U} \in \mathbb{C}^{N_r \times N_r}$ and $\mathbf{V} \in \mathbb{C}^{N_t \times N_t}$ are unitary matrices, and $\mathbf{\Sigma}$ is diagonal containing the non-negative singular values $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0$.

Using **transmit precoding** ($\mathbf{x} = \mathbf{V}\tilde{\mathbf{x}}$) and **receive shaping** ($\tilde{\mathbf{y}} = \mathbf{U}^H \mathbf{y}$), the MIMO channel decomposes into **$r$ parallel, non-interfering SISO eigenchannels**:

$$\tilde{y}_i = \sigma_i \tilde{x}_i + \tilde{n}_i, \quad i = 1, 2, \dots, r$$

---

## 3. Spatial Multiplexing

**Spatial Multiplexing** increases spectral efficiency (data rate) **linearly** with $\min(N_t, N_r)$ without extra bandwidth or total power.

- **Principle:** An incoming high-rate bit stream is demultiplexed into $N_t$ independent substreams and transmitted simultaneously from $N_t$ antennas over the **same frequency and time slot**.
- In a **rich scattering environment**, the channel matrix $\mathbf{H}$ is well-conditioned (full rank $r = \min(N_t, N_r)$), allowing the receiver to separate the streams using:
  1. **Linear Receivers (ZF / MMSE):** Invert $\mathbf{H}$ (ZF: $\mathbf{W}_{\text{ZF}} = (\mathbf{H}^H \mathbf{H})^{-1}\mathbf{H}^H$; MMSE balances noise enhancement).
  2. **Successive Interference Cancellation (SIC / V-BLAST):** Detects the strongest stream first, subtracts its contribution from $\mathbf{y}$, and repeats.
  3. **Maximum Likelihood (ML) Detection:** Optimal, searches all symbol combinations ($\mathcal{O}(M^{N_t})$).

### Diversity–Multiplexing Trade-off
A MIMO link with $N_t \times N_r$ antennas provides a maximum **spatial multiplexing gain** of $\min(N_t, N_r)$ and a maximum **spatial diversity order** of $N_t N_r$. Both cannot be maximized simultaneously; **Zheng–Tse's Diversity–Multiplexing Trade-off (DMT)** states that achieving multiplexing gain $r$ limits diversity gain to:

$$d(r) = (N_t - r)(N_r - r)$$

---

## 4. Precoding & Beamforming

### 4.1 Precoding
**Precoding** multiplies the transmitted symbol vector $\mathbf{s}$ by a precoding matrix $\mathbf{W} \in \mathbb{C}^{N_t \times N_s}$ ($\mathbf{x} = \mathbf{W}\mathbf{s}$) before transmission, using Channel State Information at the Transmitter (CSIT) to:
- Diagonalize the MIMO channel (e.g., SVD precoding $\mathbf{W} = \mathbf{V}$),
- Allocate optimal power across eigenmodes (**Water-Filling algorithm**), or
- Cancel inter-user interference in Multi-User MIMO (**Zero-Forcing / Block Diagonalization**).

### 4.2 Beamforming
**Beamforming** is a special case of rank-1 precoding ($N_s = 1$) where multiple antennas transmit/receive the *same* signal with carefully controlled **phase shifts and amplitudes** (weights $\mathbf{w}$) so that waves add **constructively** in the target user's direction and **destructively** toward interferers.
- **Array Gain:** Increases average received SNR by a factor of $N_t$ (Tx beamforming), $N_r$ (Rx beamforming), or up to $N_t N_r$ (joint Tx/Rx **eigen-beamforming** along the dominant singular vector $\mathbf{v}_1, \mathbf{u}_1$ with gain $\sigma_1^2$).
- **Massive MIMO (5G):** Uses large antenna arrays ($64$–$256+$ elements) to form razor-sharp 3D beams toward individual users.

---

## 5. Transmitter Diversity vs. Receiver Diversity

### 5.1 Receiver Diversity (SIMO)
- Uses $N_r$ receive antennas separated by $\ge \lambda/2$ to obtain $N_r$ independent fading replicas.
- Combined using **SC, EGC, or MRC** (Unit 4), achieving diversity order $N_r$ and array gain $N_r$ (no CSIT required).

### 5.2 Transmitter Diversity (MISO)
Placing multiple antennas on a small handset is difficult; hence, **transmit diversity** places $N_t$ antennas at the base station.
- **With CSIT (Closed-Loop):** Transmit beamforming (MRT) weights antennas by $h_j^* / \|\mathbf{h}\|$.
- **Without CSIT (Open-Loop — Alamouti Space-Time Block Code, STBC):**
  For $N_t = 2, N_r = 1$, Alamouti transmits two symbols $s_1, s_2$ over two time slots:

| Time Slot | Antenna 1 | Antenna 2 |
| :---: | :---: | :---: |
| $t = 1$ | $s_1$ | $s_2$ |
| $t = 2$ | $-s_2^*$ | $s_1^*$ |

At the receiver, linear combining decouples $s_1$ and $s_2$ completely:

$$\tilde{s}_1 = \left(|h_1|^2 + |h_2|^2\right) s_1 + \text{noise}, \quad \tilde{s}_2 = \left(|h_1|^2 + |h_2|^2\right) s_2 + \text{noise}$$

- Achieves **full transmit diversity order $2$** (or $2 N_r$ with $N_r$ Rx antennas) at **rate $1$** with **zero CSIT**, at a $3\text{ dB}$ power penalty compared to $1 \times 2$ MRC (since power is split between 2 Tx antennas).

---

## 6. Channel State Information (CSI)

**CSI** refers to knowledge of the channel matrix $\mathbf{H}$ (amplitudes, phases, delays) at the receiver and/or transmitter.

1. **CSIR (CSI at Receiver):**
   - Acquired via **pilot symbols / training sequences** embedded in the frame.
   - Essential for coherent detection, MRC, and spatial multiplexing decoding.
2. **CSIT (CSI at Transmitter):**
   - **In TDD systems:** Acquired directly via **channel reciprocity** (uplink pilot measurement estimates downlink $\mathbf{H}^T$).
   - **In FDD systems:** Requires receiver estimation followed by **quantized feedback** over an uplink control channel (overhead scales with $N_t \times N_r$).
   - Enables **SVD precoding, water-filling power allocation, and closed-loop beamforming**.

---

## 7. MIMO Capacity in Non-Fading & Fading Channels

### 7.1 Deterministic (Non-Fading / Fixed $\mathbf{H}$) MIMO Capacity
With **no CSIT** (equal power $P_t / N_t$ allocated to each Tx antenna) and perfect CSIR, the Shannon capacity (in $\text{bps/Hz}$) of a fixed channel $\mathbf{H}$ is **Foschini–Telatar's formula**:

$$C = \log_2 \det\left( \mathbf{I}_{N_r} + \frac{\rho}{N_t} \mathbf{H} \mathbf{H}^H \right) = \sum_{i=1}^{r} \log_2\left( 1 + \frac{\rho}{N_t} \sigma_i^2 \right)$$

where $\rho = P_t / N_0$ is the average SNR at each receive antenna and $\sigma_i^2 = \lambda_i(\mathbf{H}\mathbf{H}^H)$ are the eigenvalues of $\mathbf{H}\mathbf{H}^H$.

- **With CSIT (Water-Filling):** Power $P_i$ is allocated dynamically to each eigenmode $i$ proportional to its quality:
  $$C_{\text{CSIT}} = \sum_{i=1}^{r} \log_2\left( 1 + \frac{P_i}{N_0} \sigma_i^2 \right), \quad P_i = \left( \mu - \frac{N_0}{\sigma_i^2} \right)^+$$
  *(Strong eigenmodes get more power; very weak eigenmodes get zero power.)*

#### Special Case: High-SNR Scaling
At high SNR ($\rho \gg 1$), for a full-rank $N \times N$ channel ($N_t = N_r = N$):

$$C \approx N \log_2\left(\frac{\rho}{N}\right) + \sum_{i=1}^{N} \log_2(\sigma_i^2)$$

Capacity scales **linearly with $\min(N_t, N_r)$** (an extra $3\text{ dB}$ SNR adds $\min(N_t, N_r)\text{ bps/Hz}$ instead of just $1\text{ bps/Hz}$ in SISO!).

### 7.2 Capacity in Fading Channels
When $\mathbf{H}$ is random (e.g., i.i.d. Rayleigh fading):
1. **Ergodic Capacity (Fast Fading):** Long-term average rate achievable when coding spans many independent channel realizations:
   $$C_{\text{erg}} = \mathbb{E}_{\mathbf{H}} \left[ \log_2 \det\left( \mathbf{I}_{N_r} + \frac{\rho}{N_t} \mathbf{H} \mathbf{H}^H \right) \right]$$
2. **Outage Capacity (Slow Fading):** Maximum rate $C_{\text{out}}$ guaranteed with probability $1 - P_{\text{out}}$:
   $$\Pr\left[ \log_2 \det\left( \mathbf{I}_{N_r} + \frac{\rho}{N_t} \mathbf{H} \mathbf{H}^H \right) < C_{\text{out}} \right] = P_{\text{out}}$$

---

## 8. Solved Numerical: MIMO Capacity

**Problem:** A $2 \times 2$ MIMO system operates at SNR $\rho = 10\text{ dB}$ ($= 10$). The channel matrix is $\mathbf{H} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$ (two orthogonal parallel links). Find the MIMO capacity without CSIT and compare it with a SISO link at the same SNR.

**Solution:**
1. **SISO Capacity:**
   $$C_{\text{SISO}} = \log_2(1 + \rho) = \log_2(1 + 10) = \log_2(11) \approx \mathbf{3.46\text{ bps/Hz}}$$
2. **MIMO Capacity ($N_t = N_r = 2$, equal power):**
   $$\mathbf{H}\mathbf{H}^H = \mathbf{I}_2 \implies \sigma_1^2 = \sigma_2^2 = 1$$
   $$C_{\text{MIMO}} = \sum_{i=1}^{2} \log_2\left(1 + \frac{10}{2} \cdot 1\right) = 2 \log_2(6) \approx 2 \times 2.585 = \mathbf{5.17\text{ bps/Hz}}$$
   Even with total power split equally, the $2 \times 2$ MIMO system achieves nearly $50\%$ higher capacity at moderate SNR (and approaches $2\times$ at high SNR).

---

## 9. Important RTU Exam Questions (Unit 5)

1. **Draw and explain the MIMO system model $\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}$. Show how SVD decomposes a MIMO channel into parallel SISO subchannels.**
2. **What is spatial multiplexing? Explain the diversity–multiplexing trade-off in MIMO systems.**
3. **Distinguish between precoding and beamforming. How does water-filling power allocation maximize MIMO capacity?**
4. **Explain transmit diversity using the Alamouti Space-Time Block Code (STBC) for $N_t = 2, N_r = 1$.**
5. **What is Channel State Information (CSI)? Compare CSIR and CSIT acquisition in TDD vs. FDD systems.**
6. **Write the MIMO Shannon capacity formula for deterministic (non-fading) and Rayleigh fading channels (ergodic and outage capacity).**
