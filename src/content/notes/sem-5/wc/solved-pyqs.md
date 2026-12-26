---
title: "Solved PYQs"
subject: "WC"
semester: 5
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Wireless Communication (RTU Semester 5 — 5CS5-11 / 5CIT4-11, Code 5E1756) for 2026, Nov/Dec 2025, and 2024."
topics:
  - "Cellular Concepts (Frequency Reuse, Trunking, Grade of Service, Handoff)"
  - "Propagation & Path-Loss Models (Free-Space, Two-Ray, Hata, Fresnel Zone)"
  - "Fading & Multipath (Doppler Spread, Coherence Time/Bandwidth, Delay Spread)"
  - "Multiple Access Techniques (FDMA, TDMA, CDMA) & Capacity"
  - "Digital Modulation (QPSK, OQPSK, MSK, GMSK, OFDM & PAPR)"
  - "Equalization (Zero-Forcing, LMS) & Diversity (MRC, Rake Receiver)"
  - "MIMO, Spatial Multiplexing & Beamforming"
status: "published"
updatedAt: "2026-12-27"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 5 Wireless Communication** (`5CS5-11` / `5CIT4-11`, Paper Code `5E1756`) Previous Year Question Papers, arranged in **descending order of examination date**. Numeric problems show the formula, substitution, and the **bold** final answer with units.

---

## Paper 1: B.Tech. V-Sem (Main/Back) Exam 2026 (`5E1756`)

- **Course / Subject:** `5CS5-11` Wireless Communication (`CS, IT, CIT, CSD`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Define adaptive equalization.
**Answer:**  
**Adaptive equalization** is a technique in which an equalizer filter automatically and continuously adjusts its tap coefficients to track the time-varying mobile channel, thereby compensating for inter-symbol interference (ISI) caused by multipath.

---

#### Q.2 Define Grade of Service (GoS).
**Answer:**  
**Grade of Service** is a measure of congestion in a trunked system, specified as the probability that a call is blocked (Erlang-B) or delayed beyond a set time (Erlang-C) during the busy hour.

---

#### Q.3 What is the function of a rake receiver?
**Answer:**  
A **rake receiver** resolves and separately captures several time-delayed multipath components (using correlators called "fingers"), then coherently combines them to achieve diversity gain and improve SNR in CDMA systems.

---

#### Q.4 Differentiate between fast fading and slow fading.
**Answer:**  
In **fast fading** the channel changes within one symbol duration (coherence time $T_c <$ symbol period), caused by high Doppler. In **slow fading** the channel stays nearly constant over many symbols ($T_c \gg$ symbol period).

---

#### Q.5 What is beamforming?
**Answer:**  
**Beamforming** is a spatial-filtering technique in which an antenna array adjusts the amplitude and phase of each element's signal so that the radiated beam is steered (constructively) toward the desired user and nulled toward interferers.

---

#### Q.6 Write the structure of a basic wireless communication link.
**Answer:**  
Source → Source encoder → Channel encoder → Modulator → Up-converter/RF amplifier → **Transmit antenna** → Wireless channel → **Receive antenna** → RF front-end/down-converter → Demodulator → Channel decoder → Source decoder → Sink.

---

#### Q.7 Write any two differences between FDMA and TDMA.
**Answer:**  
(1) **FDMA** assigns each user a distinct frequency band for all time; **TDMA** assigns each user the full band in distinct time slots. (2) FDMA is continuous transmission; TDMA is bursty and needs synchronization/guard times.

---

#### Q.8 What is PAPR in OFDM?
**Answer:**  
**PAPR (Peak-to-Average Power Ratio)** is the ratio of the peak instantaneous power to the average power of an OFDM signal. High PAPR, from the sum of many subcarriers, forces power-amplifier back-off and causes non-linear distortion.

---

#### Q.9 What are spatial multiplexing and diversity?
**Answer:**  
**Spatial multiplexing** sends independent data streams over multiple antennas to raise data rate (capacity gain). **Diversity** sends the same data over independent fading paths to improve reliability (reduce error probability).

---

#### Q.10 What is Doppler spread?
**Answer:**  
**Doppler spread** $B_D$ is the spectral broadening of the transmitted signal caused by relative motion; it equals the maximum Doppler shift $f_m = v/\lambda$ and determines the channel's time-variation rate.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 What is trunking? Explain its role in cellular systems.
**Answer:**  
**Trunking** allows a large number of users to share a relatively small number of channels on demand, by allocating a free channel for the duration of a call and returning it to the pool when the call ends. It exploits the statistical behaviour of users: not all subscribers are active simultaneously.

**Role in cellular systems:**
- **Spectral efficiency:** A fixed pool of channels serves many more users than a one-channel-per-user assignment.
- **Trade-off with GoS:** As the number of users (offered traffic $A$, in Erlangs) rises for a given number of channels $C$, the probability of blocking (Erlang-B) or delay (Erlang-C) increases. The system is dimensioned for a target **Grade of Service** (typically 2% blocking).
- One **Erlang** = traffic intensity of one channel occupied continuously for one hour. Offered load per user $A_u = \lambda H$, where $\lambda$ = call rate and $H$ = holding time; total $A = U A_u$ for $U$ users.

---

#### Q.2 Discuss the difference between offset-QPSK and π/4-DQPSK.

| Feature | Offset-QPSK (OQPSK) | $\pi/4$-DQPSK |
| :--- | :--- | :--- |
| Phase transitions | Max $\pm 90^\circ$ (I and Q offset by $T_b$ so both can't switch together) | Max $\pm 135^\circ$ |
| Envelope | Avoids $180^\circ$ jumps $\Rightarrow$ small envelope fluctuation | Avoids $180^\circ$ jumps $\Rightarrow$ reduced fluctuation |
| Detection | Coherent only | **Differential** (non-coherent) possible |
| Encoding | Absolute (I, Q offset by half a symbol) | Differential phase; symbols alternate on two QPSK constellations shifted by $\pi/4$ |
| Use | Spread-spectrum, satellite | IS-54/136, Japanese PDC |

**Key point:** OQPSK staggers the Q-channel by half a symbol to suppress $180^\circ$ carrier phase reversals; $\pi/4$-DQPSK rotates the signalling constellation by $\pi/4$ each symbol and uses differential encoding, which both limits phase jumps and permits simple differential detection.

---

#### Q.3 Explain spatial multiplexing in MIMO systems.
**Answer:**  
In a MIMO system with $N_t$ transmit and $N_r$ receive antennas, **spatial multiplexing** splits the high-rate data into $N_t$ independent sub-streams and transmits them simultaneously on the same frequency. The received vector is:

$$
\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}
$$

where $\mathbf{H}$ is the $N_r \times N_t$ channel matrix. Because the rich-scattering channel gives $\mathbf{H}$ a high rank, the receiver can separate the streams (e.g., ZF/MMSE/SIC detection). The capacity grows **linearly** with $\min(N_t, N_r)$:

$$
C \approx \min(N_t, N_r)\, B \log_2(1 + \text{SNR})
$$

Thus data rate multiplies without extra bandwidth or power — the core advantage over diversity (which only improves reliability).

---

#### Q.4 Describe the principle of Gaussian Minimum Shift Keying (GMSK).
**Answer:**  
**GMSK** is a continuous-phase FSK scheme (used in GSM) that passes the NRZ data through a **Gaussian low-pass filter** *before* MSK modulation. The Gaussian pre-filtering smooths the phase trajectory, which:
- Narrows the main lobe and strongly suppresses out-of-band side-lobes (good spectral efficiency).
- Maintains a **constant envelope**, allowing efficient non-linear (Class-C) power amplifiers.

The filter is characterised by the **BT product** (bandwidth × bit period); GSM uses $BT = 0.3$. Smaller $BT$ gives a more compact spectrum but increases ISI. The modulated phase is:

$$
\phi(t) = \frac{\pi}{2T_b}\int_{-\infty}^{t} \left[\sum_k a_k\, g(\tau - kT_b)\right] d\tau
$$

where $g(t)$ is the Gaussian-shaped pulse.

---

#### Q.5 Discuss coherence time and its significance.
**Answer:**  
**Coherence time** $T_c$ is the time duration over which the channel impulse response is essentially invariant — i.e., the time for which two received signals have strong amplitude correlation. It is inversely related to the Doppler spread $f_m$:

$$
T_c \approx \frac{0.423}{f_m}, \qquad f_m = \frac{v}{\lambda}
$$

**Significance:**
- If **symbol duration $T_s > T_c$** → the channel changes within a symbol → **fast (time-selective) fading** → signal distortion.
- If **$T_s \ll T_c$** → **slow fading**, channel is static over the symbol.
- It sets the maximum symbol rate before fast fading and governs how often channel estimation/equalizer updates are needed.

---

#### Q.6 Write the key differences between linear and non-linear equalizers.

| Feature | Linear Equalizer (LE) | Non-Linear Equalizer |
| :--- | :--- | :--- |
| Structure | Transversal FIR filter; output is linear combination of inputs | Uses decision feedback (DFE) or MLSE |
| Severe distortion | Poor; amplifies noise at spectral nulls | Handles deep nulls well |
| Noise enhancement | High (ZF type) | Low (DFE does not invert channel) |
| Complexity | Low | Higher (feedback / Viterbi) |
| Examples | ZF, LMS/RLS linear | DFE, MLSE (Viterbi equalizer) |

**Key point:** Linear equalizers work well only on mild-distortion channels; when the channel has deep spectral nulls (common in mobile multipath), non-linear equalizers (DFE/MLSE) avoid the heavy noise enhancement that cripples linear types.

---

#### Q.7 Explain the zero-forcing equalizer with an example.
**Answer:**  
A **Zero-Forcing (ZF) equalizer** sets its transfer function to the inverse of the channel so that ISI is forced to zero at the sampling instants:

$$
H_{eq}(f) = \frac{1}{H_{ch}(f)}
$$

so that $H_{ch}(f)H_{eq}(f) = 1$ over the signal band.

**Example:** Let the discrete channel be $H(z) = 1 + 0.5z^{-1}$ (one echo at half amplitude). The ZF equalizer is:

$$
H_{eq}(z) = \frac{1}{1 + 0.5z^{-1}} = 1 - 0.5z^{-1} + 0.25z^{-2} - 0.125z^{-3} + \dots
$$

The tap weights $\{1, -0.5, 0.25, -0.125,\dots\}$ cancel the echo and restore a single impulse.

**Drawback:** At frequencies where $H_{ch}(f) \to 0$, $H_{eq}(f) \to \infty$, so noise is strongly amplified (**noise enhancement**).

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Discuss in detail the various multiple access techniques: FDMA, TDMA and CDMA.
**Answer:**

**1. FDMA (Frequency Division Multiple Access):**
- The total bandwidth is divided into non-overlapping frequency sub-bands, one per user, separated by **guard bands**.
- Each user transmits **continuously** on its carrier for the whole call.
- Number of channels: $N = \dfrac{B_t - 2B_{guard}}{B_c}$.
- Features: simple, narrowband, needs duplexers; wasteful if the user is idle; used in first-generation (AMPS) systems.

**2. TDMA (Time Division Multiple Access):**
- Users share the **same carrier** but transmit in distinct, periodic **time slots** within a frame.
- Transmission is **bursty**; requires synchronization, guard times, and a preamble per slot.
- Number of channels: $N = \dfrac{m(B_t - 2B_{guard})}{B_c}$, where $m$ = slots per carrier.
- Features: efficient, allows digital processing and handoff measurement in idle slots; used in GSM, IS-136.

**3. CDMA (Code Division Multiple Access):**
- All users occupy the **same frequency at the same time**; each is assigned a unique high-rate **spreading code** (PN sequence).
- The receiver correlates with the user's code to extract the signal; other users appear as noise (**processing gain** $G_p = W/R$).
- Features: soft capacity, soft handoff, inherent security, resistance to multipath (used with rake receiver); power control is critical to combat the **near-far problem**. Used in IS-95, 3G.

**Comparison:** FDMA → separation in frequency; TDMA → in time; CDMA → by code. CDMA offers the highest spectral efficiency and soft handoff but demands tight power control.

---

#### Q.2 Explain in detail the time-dispersion parameters of mobile multipath channels (mean excess delay, RMS delay spread, coherence bandwidth).
**Answer:**  
A multipath channel spreads a transmitted impulse over time; the **power delay profile (PDP)** $P(\tau)$ describes the received power versus excess delay. Its dispersion is quantified by:

**1. Mean excess delay** $\bar{\tau}$ — the first moment (power-weighted average delay):

$$
\bar{\tau} = \frac{\sum_k P(\tau_k)\,\tau_k}{\sum_k P(\tau_k)}
$$

**2. RMS delay spread** $\sigma_\tau$ — the square-root of the second central moment:

$$
\sigma_\tau = \sqrt{\overline{\tau^2} - (\bar{\tau})^2}, \qquad \overline{\tau^2} = \frac{\sum_k P(\tau_k)\,\tau_k^2}{\sum_k P(\tau_k)}
$$

**3. Coherence bandwidth** $B_c$ — the band of frequencies over which the channel is "flat" (correlated). It is inversely proportional to $\sigma_\tau$:

$$
B_c \approx \frac{1}{5\sigma_\tau}\ (0.5\ \text{correlation}), \qquad B_c \approx \frac{1}{50\sigma_\tau}\ (0.9\ \text{correlation})
$$

**Significance:** If the signal bandwidth $B_s > B_c$ → **frequency-selective (wideband)** fading with ISI (equalizer needed). If $B_s \ll B_c$ → **flat (narrowband)** fading.

**Worked example** (PDP: $0\,\text{dB}$ at $0$, $-10\,\text{dB}$ at $1\,\mu s$, $-20\,\text{dB}$ at $2\,\mu s$):

| $\tau_k\,(\mu s)$ | $P$ (dB) | $P$ (linear) | $P\tau_k$ | $P\tau_k^2$ |
| :-: | :-: | :-: | :-: | :-: |
| 0 | 0 | 1.00 | 0.00 | 0.00 |
| 1 | −10 | 0.10 | 0.10 | 0.10 |
| 2 | −20 | 0.01 | 0.02 | 0.04 |
| **Σ** | | **1.11** | **0.12** | **0.14** |

$$
\begin{aligned}
\bar{\tau} &= \frac{0.12}{1.11} = 0.108\ \mu s \\
\overline{\tau^2} &= \frac{0.14}{1.11} = 0.126\ \mu s^2 \\
\sigma_\tau &= \sqrt{0.126 - 0.108^2} = \sqrt{0.1144} = 0.338\ \mu s \\
B_c &\approx \frac{1}{5\sigma_\tau} = \frac{1}{5 \times 0.338 \times 10^{-6}} = \mathbf{591\ kHz}
\end{aligned}
$$

---

#### Q.3 Describe the working principle of Minimum Shift Keying (MSK) and its advantages.
**Answer:**  
**MSK** is a special form of continuous-phase FSK (and equivalently a form of offset-QPSK with half-sinusoidal pulse shaping). The two signalling frequencies are chosen so that their separation is the **minimum** that keeps them orthogonal over a bit period:

$$
\Delta f = f_1 - f_2 = \frac{1}{2T_b}
$$

giving a **modulation index** $h = \Delta f \cdot T_b = 0.5$.

**Working principle:**
- The transmitted signal is $s(t) = \cos\!\big(2\pi f_c t + \phi(t)\big)$, where the phase changes **linearly** by exactly $\pm \pi/2$ over each bit interval — hence phase is continuous (no abrupt jumps).
- Equivalently (OQPSK view): $s(t) = a_I(t)\cos\!\left(\frac{\pi t}{2T_b}\right)\cos(2\pi f_c t) - a_Q(t)\sin\!\left(\frac{\pi t}{2T_b}\right)\sin(2\pi f_c t)$, with the in-phase and quadrature data offset by $T_b$ and shaped by half-sinusoids.

**Advantages:**
1. **Constant envelope** → permits efficient non-linear amplifiers.
2. **Continuous phase** → compact spectrum with low side-lobes (narrower main lobe than QPSK, faster side-lobe roll-off).
3. **Good bandwidth efficiency** and bit-error performance identical to QPSK ($P_e = Q(\sqrt{2E_b/N_0})$).
4. Self-synchronizing; basis for GMSK (GSM).

---

#### Q.4 Explain the concept of cellular architecture including channel assignment strategies.
**Answer:**

**Cellular architecture:** The coverage area is divided into small hexagonal **cells**, each served by a low-power **base station (BTS)**. Base stations connect to a **Mobile Switching Center (MSC)**, which links to the PSTN. Key ideas:
- **Frequency reuse:** The same set of channels is reused in cells that are far enough apart to keep co-channel interference acceptable. Cells are grouped into **clusters** of size $N$ (where $N = i^2 + ij + j^2$, e.g., 3, 4, 7, 12).
- **Reuse distance:** $D = R\sqrt{3N}$; **reuse ratio** $Q = D/R = \sqrt{3N}$.
- **Cell splitting, sectoring, and microcells** increase capacity.

**Channel Assignment Strategies:**
1. **Fixed Channel Assignment (FCA):** Each cell is permanently allotted a fixed set of channels. Simple, but blocks calls when its channels are busy even if neighbours are free. (A *borrowing* variant lets a congested cell borrow from a neighbour.)
2. **Dynamic Channel Assignment (DCA):** Channels are kept in a central pool at the MSC and allocated on demand based on interference, reuse distance, and traffic. Reduces blocking and adapts to load, but needs continuous real-time computation and signalling.

**Handoff** transfers an in-progress call to a new cell as the mobile moves, maintaining continuity.

---

#### Q.5 Describe transmitter and receiver diversity techniques with block diagrams.
**Answer:**  
**Diversity** combats fading by providing the receiver with multiple independently-faded replicas of the signal, so that the probability of *all* being in a deep fade simultaneously is very small.

**Types of diversity:** space (multiple antennas), frequency, time, polarization, and angle diversity.

**A. Receiver diversity (multiple receive antennas):**
```text
  Ant 1 ──►[Rx 1]──►w1─┐
  Ant 2 ──►[Rx 2]──►w2─┤──►[ Combiner ]──► Detector
  Ant L ──►[Rx L]──►wL─┘
```
Combining methods:
- **Selection Combining:** picks the single branch with highest SNR.
- **Equal-Gain Combining (EGC):** co-phases and sums all branches with unit weights.
- **Maximal-Ratio Combining (MRC):** weights each branch by $w_i = \alpha_i e^{-j\theta_i}$ (proportional to its own amplitude and conjugate phase) → output SNR = sum of branch SNRs (optimum).

**B. Transmit diversity (multiple transmit antennas):**
```text
                     ┌─►[Tx Ant 1]╲
  Data ─►[Space-Time ┤              ╲ (channel)
          Encoder]   └─►[Tx Ant 2]╲ ╲──►[Rx Ant]──►[ST Decoder]──►Data
```
- Uses **Space-Time Coding** (e.g., **Alamouti scheme** with 2 Tx antennas) so that one receive antenna recovers full diversity order 2.
- Valuable on the downlink, where putting multiple antennas at the base station is cheaper than at the handset.

---

## Paper 2: B.Tech. V-Sem (Main/Back) Exam Nov/Dec 2025 (`5E1756`)

- **Course / Subject:** `5CS5-11` Wireless Communication (`CS, IT, CIT, CSD`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Explain the concept of frequency reuse ratio.
**Answer:**  
The **frequency reuse ratio** is $Q = D/R = \sqrt{3N}$, where $D$ is the co-channel reuse distance, $R$ the cell radius, and $N$ the cluster size. A larger $Q$ means less co-channel interference.

---

#### Q.2 What is Doppler spread? How does it affect signal transmission?
**Answer:**  
**Doppler spread** is the spectral broadening equal to the maximum Doppler shift $f_m = v/\lambda$. It causes **time-selective (fast) fading** and random frequency modulation, degrading performance and limiting the usable symbol rate.

---

#### Q.3 What is the difference between narrowband and wideband channels?
**Answer:**  
A **narrowband (flat-fading)** channel has signal bandwidth $B_s < B_c$ (coherence bandwidth) — no ISI. A **wideband (frequency-selective)** channel has $B_s > B_c$, so multipath causes ISI requiring equalization.

---

#### Q.4 Differentiate between fast fading and slow fading.
**Answer:**  
**Fast fading:** coherence time $T_c <$ symbol duration (high Doppler) → channel varies within a symbol. **Slow fading:** $T_c \gg$ symbol duration → channel nearly constant over many symbols.

---

#### Q.5 Define coherence bandwidth and its significance.
**Answer:**  
**Coherence bandwidth** $B_c$ is the frequency range over which the channel gain is correlated (approximately flat), $B_c \approx 1/(5\sigma_\tau)$. It decides whether fading is flat ($B_s < B_c$) or frequency-selective.

---

#### Q.6 What is Offset-QPSK?
**Answer:**  
**OQPSK** is QPSK in which the quadrature (Q) bit stream is delayed by half a symbol relative to the in-phase (I) stream, so only one of I/Q switches at a time, limiting phase jumps to $\pm 90^\circ$ and reducing envelope fluctuation.

---

#### Q.7 What is the purpose of an adaptive equalizer?
**Answer:**  
An **adaptive equalizer** continuously adjusts its tap weights (via LMS/RLS algorithms) to track the time-varying multipath channel and cancel inter-symbol interference, thereby lowering the bit-error rate.

---

#### Q.8 Define spatial multiplexing in MIMO systems.
**Answer:**  
**Spatial multiplexing** transmits independent data sub-streams simultaneously from multiple antennas on the same frequency, increasing capacity by a factor of $\min(N_t, N_r)$ without extra bandwidth.

---

#### Q.9 Define PAPR in OFDM systems.
**Answer:**  
**PAPR** is the ratio of peak to average instantaneous power of the OFDM waveform. Large PAPR, from coherent addition of subcarriers, requires amplifier back-off and leads to non-linear distortion.

---

#### Q.10 Write two differences between FDMA and TDMA.
**Answer:**  
(1) FDMA allocates a **frequency band** per user; TDMA allocates a **time slot** on a shared band. (2) FDMA transmits continuously; TDMA transmits in bursts needing synchronization and guard times.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Describe the Fraunhofer region and provide the relevant mathematical expression.
**Answer:**  
The **Fraunhofer (far-field) region** is the region of an antenna's radiation field where the wavefront is effectively planar and the radiated power density falls as $1/d^2$. Here the free-space path-loss formulas (Friis) are valid. The far-field begins at the **Fraunhofer distance**:

$$
d_f = \frac{2D^2}{\lambda}
$$

where $D$ is the largest physical linear dimension of the antenna and $\lambda$ the wavelength. For validity, $d_f \gg D$ and $d_f \gg \lambda$. Beyond $d_f$, the received power is:

$$
P_r(d) = P_r(d_0)\left(\frac{d_0}{d}\right)^2, \qquad d \ge d_f
$$

---

#### Q.2 A transmitter operates at 80 MHz; its power delay profile has components at delays 0, 1, 2, and 5 μs with relative powers 0, −10, −10, and −20 dB. Find (a) RMS delay spread, (b) mean delay, (c) coherence bandwidth.
**Assumption:** PDP read from the figure as $\{0\,\text{dB}@0,\ -10\,\text{dB}@1\,\mu s,\ -10\,\text{dB}@2\,\mu s,\ -20\,\text{dB}@5\,\mu s\}$.

Convert dB to linear: $0\,\text{dB}=1$, $-10\,\text{dB}=0.1$, $-20\,\text{dB}=0.01$.

| $\tau_k\,(\mu s)$ | $P$ (linear) | $P\tau_k$ | $P\tau_k^2$ |
| :-: | :-: | :-: | :-: |
| 0 | 1.00 | 0.00 | 0.00 |
| 1 | 0.10 | 0.10 | 0.10 |
| 2 | 0.10 | 0.20 | 0.40 |
| 5 | 0.01 | 0.05 | 0.25 |
| **Σ** | **1.21** | **0.35** | **0.75** |

**(b) Mean excess delay:**

$$
\bar{\tau} = \frac{\sum P\tau_k}{\sum P} = \frac{0.35}{1.21} = \mathbf{0.289\ \mu s}
$$

**(a) RMS delay spread:**

$$
\begin{aligned}
\overline{\tau^2} &= \frac{0.75}{1.21} = 0.620\ \mu s^2 \\
\sigma_\tau &= \sqrt{\overline{\tau^2} - \bar{\tau}^2} = \sqrt{0.620 - 0.0837} \\
&= \sqrt{0.536} = \mathbf{0.732\ \mu s}
\end{aligned}
$$

**(c) Coherence bandwidth (0.5 correlation):**

$$
B_c \approx \frac{1}{5\sigma_\tau} = \frac{1}{5 \times 0.732 \times 10^{-6}} = \mathbf{273\ kHz}
$$

---

#### Q.3 With path-loss exponent n = 4, transmit power 30 W, receiver 8 km away, carrier 1.9 GHz, Gt = 2, Gr = 1: find (a) the free-space E-field magnitude, (b) received power using the two-ray model with ht = 40 m, hr = 2 m.
**Solution:**

**(a) Free-space E-field at the receiver:**

$$
|E| = \frac{\sqrt{60\,P_t G_t}}{d} = \frac{\sqrt{60 \times 30 \times 2}}{8000} = \frac{\sqrt{3600}}{8000} = \frac{60}{8000}
$$

$$
\boxed{|E| = 7.5 \times 10^{-3}\ \text{V/m} = \mathbf{7.5\ mV/m}}
$$

**(b) Two-ray ground-reflection received power:**

$$
P_r = \frac{P_t G_t G_r\, h_t^2 h_r^2}{d^4}
$$

$$
\begin{aligned}
P_r &= \frac{30 \times 2 \times 1 \times (40)^2 (2)^2}{(8000)^4} \\
&= \frac{30 \times 2 \times 1600 \times 4}{4.096 \times 10^{15}} \\
&= \frac{3.84 \times 10^{5}}{4.096 \times 10^{15}} = 9.375 \times 10^{-11}\ \text{W}
\end{aligned}
$$

Converting to dBm ($9.375 \times 10^{-11}\,\text{W} = 9.375 \times 10^{-8}\,\text{mW}$):

$$
P_r\,[\text{dBm}] = 10\log_{10}(9.375 \times 10^{-8}) = \mathbf{-70.3\ dBm}
$$

---

#### Q.4 Derive the pdf of y = x² where x is a Rayleigh random variable with pdf $f_x(x) = x\,e^{-x^2/2}$.
**Solution:**  
The transformation $y = x^2$ (with $x \ge 0$) is monotonic, so $x = \sqrt{y}$ and:

$$
\left|\frac{dx}{dy}\right| = \frac{1}{2\sqrt{y}}
$$

Applying the transformation-of-variables rule $f_y(y) = f_x(x)\left|\dfrac{dx}{dy}\right|$:

$$
\begin{aligned}
f_y(y) &= f_x(\sqrt{y}) \cdot \frac{1}{2\sqrt{y}} \\
&= \left(\sqrt{y}\; e^{-y/2}\right) \cdot \frac{1}{2\sqrt{y}} \\
&= \frac{1}{2}\, e^{-y/2}, \qquad y \ge 0
\end{aligned}
$$

$$
\boxed{f_y(y) = \tfrac{1}{2}\,e^{-y/2},\ y \ge 0}
$$

Thus $y = x^2$ is **exponentially distributed** with mean $2$ (equivalently chi-square with 2 degrees of freedom) — i.e., the instantaneous power of a Rayleigh envelope is exponential.

---

#### Q.5 Two-Ray Ground Reflection Model: ht = 30 m, hr = 1.5 m, Pt = 50 W, d = 2 km, f = 900 MHz. Compute the received signal strength in dBm.
**Assumption:** unity antenna gains ($G_t = G_r = 1$).

$$
P_r = \frac{P_t G_t G_r\, h_t^2 h_r^2}{d^4}
$$

$$
\begin{aligned}
P_r &= \frac{50 \times 1 \times 1 \times (30)^2 (1.5)^2}{(2000)^4} \\
&= \frac{50 \times 900 \times 2.25}{1.6 \times 10^{13}} \\
&= \frac{1.0125 \times 10^{5}}{1.6 \times 10^{13}} = 6.328 \times 10^{-9}\ \text{W}
\end{aligned}
$$

Converting to dBm ($6.328 \times 10^{-9}\,\text{W} = 6.328 \times 10^{-6}\,\text{mW}$):

$$
P_r\,[\text{dBm}] = 10\log_{10}(6.328 \times 10^{-6}) = \mathbf{-52.0\ dBm}
$$

*(Note: the two-ray model is independent of frequency; the given 900 MHz is not needed.)*

---

#### Q.6 Explain the principle of OFDM. Discuss how the cyclic prefix and windowing improve performance in fading channels.
**Answer:**  
**OFDM (Orthogonal Frequency Division Multiplexing):** A high-rate data stream is split into $N$ parallel low-rate streams, each modulating one of $N$ **orthogonal subcarriers** spaced by $\Delta f = 1/T_{sym}$. The entire set is generated efficiently by an **IFFT** at the transmitter and recovered by an **FFT** at the receiver. Because each subcarrier is narrowband ($B_{sub} < B_c$), each experiences **flat fading**, converting a frequency-selective wideband channel into many flat subchannels — eliminating complex time-domain equalization.

**Cyclic Prefix (CP):** The last $L$ samples of each OFDM symbol are copied to the front as a guard interval. If CP length $\ge$ channel delay spread, it:
- Absorbs multipath echoes, **eliminating inter-symbol interference (ISI)**.
- Makes linear convolution with the channel appear **circular**, so each subcarrier is simply scaled by $H_k$ — enabling one-tap frequency-domain equalization and preserving **subcarrier orthogonality** (removing inter-carrier interference, ICI).

**Windowing:** Smoothly tapering (e.g., raised-cosine) the edges of each OFDM symbol reduces the abrupt transitions that create large out-of-band spectral side-lobes, thereby **lowering adjacent-channel interference** and improving spectral containment.

---

#### Q.7 Describe the handoff process. A mobile moves at 72 km/h, cell radius 1 km, call lasts 10 minutes. Find the expected number of handoffs.
**Answer:**  
**Handoff process:** As a mobile moves away from its serving base station, the received signal weakens. When it drops below a **handoff threshold** (set above the minimum usable level to leave a margin $\Delta$), the MSC transfers the call to a neighbouring base station with a stronger signal, allocating a new channel there, so the call continues seamlessly. (Hard handoff = break-before-make; soft handoff = make-before-break, used in CDMA.)

**Numerical:**

$$
v = 72\ \text{km/h} = 20\ \text{m/s}, \quad R = 1\ \text{km}, \quad T = 10\ \text{min} = 600\ \text{s}
$$

Distance travelled during the call:

$$
L = vT = 20 \times 600 = 12000\ \text{m} = 12\ \text{km}
$$

A handoff occurs on crossing each cell (a cell spans a diameter $2R = 2$ km):

$$
N_{handoff} = \frac{L}{2R} = \frac{12}{2} = \mathbf{6\ handoffs}
$$

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain multi-antenna systems and compute the optimum weighting coefficients for Maximum Ratio Combining (MRC).
**Answer:**  
**Multi-antenna systems** use arrays at the transmitter and/or receiver to obtain **diversity gain** (reliability), **array/beamforming gain** (SNR), or **multiplexing gain** (rate). A receive-diversity system with $L$ antennas receives $L$ independently faded replicas.

**MRC model:** The signal on branch $i$ is $r_i(t) = g_i\, s(t) + n_i(t)$, where $g_i = \alpha_i e^{j\theta_i}$ is the complex channel gain and $n_i$ is noise of power $N_i$. Each branch is weighted by $w_i$ and summed:

$$
r(t) = \sum_{i=1}^{L} w_i\, r_i(t)
$$

The combined SNR is maximized (by the Cauchy–Schwarz inequality) when each weight is matched to its branch — the **optimum MRC weights** are:

$$
\boxed{\,w_i = \frac{g_i^{*}}{N_i} = \frac{\alpha_i\, e^{-j\theta_i}}{N_i}\,}
$$

i.e., each branch is **co-phased** (via $e^{-j\theta_i}$) and weighted **proportional to its amplitude $\alpha_i$** and inversely to its noise power. For equal noise power $N_0$, $w_i = \alpha_i e^{-j\theta_i}/N_0$. The resulting output SNR is the **sum** of the individual branch SNRs:

$$
\gamma_{MRC} = \sum_{i=1}^{L}\gamma_i = \sum_{i=1}^{L}\frac{\alpha_i^2\, E_s}{N_0}
$$

This is the optimum linear combiner — no other combining scheme gives higher output SNR.

---

#### Q.2 Explain the Hata Model with a suitable example and diagram. Discuss its importance.
**Answer:**  
The **Hata model** is an empirical path-loss formula (derived from Okumura's measurement curves) valid for $150\text{–}1500$ MHz, base-station height $h_{te}=30\text{–}200$ m, mobile height $h_{re}=1\text{–}10$ m, and distance $d = 1\text{–}20$ km.

**Urban median path loss:**

$$
L_{50}(\text{urban})\,[\text{dB}] = 69.55 + 26.16\log_{10}f_c - 13.82\log_{10}h_{te} - a(h_{re}) + \big(44.9 - 6.55\log_{10}h_{te}\big)\log_{10}d
$$

where $f_c$ is in MHz, $d$ in km, and the mobile-antenna correction factor for a small/medium city is:

$$
a(h_{re}) = \big(1.1\log_{10}f_c - 0.7\big)h_{re} - \big(1.56\log_{10}f_c - 0.8\big)\ \text{dB}
$$

Suburban and open-area corrections subtract additional terms.

**Diagram (scenario):**
```text
   [BTS]                                         
    │ h_te = 30 m                                
    █                 ~~~ path loss L50 ~~~      
    █  ))) ───────────────────────────► )))  ┌─┐
    █                                        │M│ h_re = 1.5 m
  ──┴──────────────── d (km) ───────────────┴─┘──
            (urban clutter between)
```

**Example:** $f_c = 900$ MHz, $h_{te}=30$ m, $h_{re}=1.5$ m, $d = 5$ km (small city):

$$
\begin{aligned}
a(h_{re}) &= (1.1\log 900 - 0.7)(1.5) - (1.56\log 900 - 0.8) \\
&= (1.1\times 2.954 - 0.7)(1.5) - (1.56\times 2.954 - 0.8) \\
&= (2.549)(1.5) - (3.808) = 3.82 - 3.81 \approx 0.01\ \text{dB} \\[4pt]
L_{50} &= 69.55 + 26.16(2.954) - 13.82(1.477) - 0.01 \\
&\quad + \big(44.9 - 6.55(1.477)\big)\log_{10}5 \\
&= 69.55 + 77.28 - 20.41 - 0.01 + (35.22)(0.699) \\
&= 126.41 + 24.62 = \mathbf{151.0\ dB}
\end{aligned}
$$

**Importance:** It gives a quick, reliable **median path-loss estimate for cellular planning** (coverage, cell radius, link budget) without ray-tracing, and is the standard macrocell model for 2G/early-3G design.

---

#### Q.3 Explain the Fresnel zone with a diagram. A 6 GHz signal is transmitted over 8 km; a tower at the midpoint has a 10 m obstacle. Does it interfere with the first Fresnel zone?
**Answer:**  
A **Fresnel zone** is one of a series of concentric ellipsoidal regions around the direct line-of-sight (LOS) path between transmitter and receiver. The $n$-th zone contains all paths whose excess length over the direct path is $n\lambda/2$. The **first Fresnel zone** carries most of the energy; an obstacle entering it causes diffraction loss. For good LOS links, at least **60 %** of the first zone should be kept clear.

**Diagram:**
```text
   Tx •＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿• Rx
         ╲   __-- 1st Fresnel zone --__   ╱
          ╲(          r1              )  ╱
           •───────── d1 ─────┼── d2 ─────•
                       obstacle ▲ (height h)
```

**Fresnel-zone radius** at a point with distances $d_1$, $d_2$ from the ends:

$$
r_n = \sqrt{\frac{n\,\lambda\, d_1 d_2}{d_1 + d_2}}
$$

**Numerical:** $f = 6$ GHz $\Rightarrow \lambda = c/f = 3\times10^8 / 6\times10^9 = 0.05$ m. At the midpoint, $d_1 = d_2 = 4000$ m, so $d_1 + d_2 = 8000$ m. First zone ($n=1$):

$$
r_1 = \sqrt{\frac{1 \times 0.05 \times 4000 \times 4000}{8000}} = \sqrt{\frac{0.05 \times 1.6\times10^7}{8000}} = \sqrt{100} = \mathbf{10\ m}
$$

**Conclusion:** The obstacle height (10 m) **equals** the first Fresnel-zone radius (10 m). The obstacle therefore just **reaches the edge of the first Fresnel zone** — it grazes the zone boundary, so it **does marginally obstruct** the first Fresnel zone. Since the recommended clearance is $0.6\,r_1 = 6$ m, a 10 m intrusion into the LOS corridor would cause significant diffraction loss; the link should be re-planned (raise antennas) to restore clearance.

---

#### Q.4 Hexagonal four-cell system, cell radius 1.387 km, 60 channels total, load per user 0.029 Erlang, λ = 1 call/hour, 5 % probability of delay. Compute (a) users per km², (b) probability a delayed call waits > 10 s, (c) probability a call is delayed > 10 s. (Erlang-C.)
**Assumptions (OCR-garbled data reconciled):** 4-cell cluster $\Rightarrow$ channels per cell $C = 60/4 = 15$. The quoted traffic intensities are read as the channel counts; the per-cell offered load is obtained from **Erlang-C** for $C = 15$ and $\Pr[\text{delay}] = 5\%$, which gives $A \approx 9.0$ Erlangs.

**Holding time** from $A_u = \lambda H$:

$$
H = \frac{A_u}{\lambda} = \frac{0.029\ \text{Erlang}}{1\ \text{call/hr}} = 0.029\ \text{hr} = 104.4\ \text{s}
$$

**(a) Users per km²:**

Users per cell:
$$
U = \frac{A}{A_u} = \frac{9.0}{0.029} = 310\ \text{users}
$$

Hexagonal cell area:
$$
A_{cell} = 2.598\,R^2 = 2.598 \times (1.387)^2 = 2.598 \times 1.924 = 5.0\ \text{km}^2
$$

$$
\text{Density} = \frac{U}{A_{cell}} = \frac{310}{5.0} = \mathbf{62\ users/km^2}
$$

**(b) Probability a *delayed* call waits more than 10 s:**

Given a call is delayed, the extra wait is exponential:

$$
\Pr[\text{delay} > t \mid \text{delayed}] = e^{-(C - A)t/H}
$$

$$
= e^{-(15 - 9)\times 10 / 104.4} = e^{-0.575} = \mathbf{0.563\ (56.3\%)}
$$

**(c) Probability a call is delayed *and* waits more than 10 s (overall):**

$$
\Pr[\text{delay} > 10\,\text{s}] = \Pr[\text{delayed}]\times e^{-(C-A)t/H} = 0.05 \times 0.563 = \mathbf{0.0281\ (2.81\%)}
$$

---

#### Q.5 Write short notes on any two: (a) Zero Forcing Scheme, (b) Rake Receiver, (c) DQPSK.
**Answer:**

**(a) Zero-Forcing (ZF) Scheme:**  
A linear equalizer/detector that forces residual ISI (or inter-stream interference in MIMO) to zero by applying the channel inverse. For a SISO channel: $H_{eq}(f) = 1/H_{ch}(f)$. For MIMO: $\hat{\mathbf{x}} = (\mathbf{H}^H\mathbf{H})^{-1}\mathbf{H}^H\,\mathbf{y}$ (pseudo-inverse). It perfectly removes interference but **amplifies noise** where the channel response is small (deep nulls / ill-conditioned $\mathbf{H}$). Simple and low-complexity, but sub-optimal compared to MMSE.

**(b) Rake Receiver:**  
Used in CDMA/DS-SS to exploit resolvable multipath as a diversity source. It has several **"fingers,"** each a correlator synchronized to a different delayed multipath component. Each finger de-spreads one path; the outputs are **co-phased and combined (MRC)**. This recovers energy spread across delays and provides **multipath diversity**, improving SNR and robustness in frequency-selective channels.
```text
 r(t) ─┬─►[corr τ1]─►[weight α1]─┐
       ├─►[corr τ2]─►[weight α2]─┼─►Σ─►decision
       └─►[corr τ3]─►[weight α3]─┘
```

**(c) DQPSK (Differential QPSK):**  
A variant of QPSK where information is encoded in the **phase difference** between successive symbols rather than in absolute phase. The transmitter sets $\theta_k = \theta_{k-1} + \Delta\theta_k$ (dibit $\to$ one of four phase increments). The receiver recovers data from the phase change between consecutive symbols, so **no absolute carrier-phase reference (coherent recovery) is needed** — simpler receivers, more robust to phase ambiguity, at a small BER penalty. The $\pi/4$-DQPSK form limits phase jumps to $\pm 135^\circ$ for smaller envelope variation.

---

## Paper 3: B.Tech. V-Sem (Main/Back) Exam 2024 (`5E1756`)

- **Course / Subject:** `5CIT4-11` Wireless Communication (Elective-I) (`CS, IT, CIT, CSD`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Compare fast fading and slow fading.
**Answer:**  
**Fast fading** — coherence time shorter than symbol duration (high Doppler); channel varies within a symbol. **Slow fading** — coherence time much longer than symbol duration; channel stays constant over many symbols.

---

#### Q.2 Define coherence bandwidth.
**Answer:**  
**Coherence bandwidth** $B_c$ is the range of frequencies over which the channel response is approximately flat (correlated), inversely related to RMS delay spread, $B_c \approx 1/(5\sigma_\tau)$.

---

#### Q.3 What is the CDMA principle?
**Answer:**  
In **CDMA**, all users share the same bandwidth at the same time, each distinguished by a unique orthogonal/pseudo-random **spreading code**. The receiver correlates with the user's code to extract the signal; others appear as noise.

---

#### Q.4 What is frequency reuse?
**Answer:**  
**Frequency reuse** is the use of the same set of frequency channels in different cells separated by enough distance to keep co-channel interference acceptable, greatly increasing system capacity over a service area.

---

#### Q.5 What is the OFDM principle?
**Answer:**  
**OFDM** divides a high-rate stream into many low-rate substreams on closely spaced **orthogonal subcarriers** (generated by IFFT), turning a frequency-selective channel into many flat subchannels and resisting ISI with a cyclic prefix.

---

#### Q.6 Compare wireless and wired communication links.
**Answer:**  
**Wireless:** shared broadcast medium, multipath/fading, mobility, limited spectrum, less secure. **Wired:** guided dedicated medium, stable high bandwidth, negligible fading, more secure, but lacks mobility and needs physical infrastructure.

---

#### Q.7 What is equalisation?
**Answer:**  
**Equalisation** is signal processing at the receiver that compensates for channel-induced inter-symbol interference by applying an inverse/adaptive filter, restoring the transmitted symbols and lowering the error rate.

---

#### Q.8 Define Microdiversity.
**Answer:**  
**Microdiversity** combats *small-scale* (fast multipath) fading using closely spaced resources — e.g., space, polarization, frequency, time, or angle diversity at a single site. (Macrodiversity, by contrast, combats shadowing using widely separated base stations.)

---

#### Q.9 Explain the MIMO principle.
**Answer:**  
**MIMO** uses multiple antennas at both transmitter and receiver. Exploiting the spatial channel matrix $\mathbf{H}$, it provides either **spatial multiplexing** (higher rate) or **diversity** (higher reliability) without extra bandwidth.

---

#### Q.10 What is beamforming?
**Answer:**  
**Beamforming** adjusts the phase/amplitude weights of an antenna array so the combined beam is steered toward the desired user and nulled toward interferers, increasing SNR and reducing interference.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 A mobile moves at 50 m/s at 930 MHz. Find the Doppler spread, coherence time, and appropriate sampling time and distance to predict small-scale fading.
**Solution:**

**Wavelength:**
$$
\lambda = \frac{c}{f_c} = \frac{3\times10^8}{930\times10^6} = 0.3226\ \text{m}
$$

**Doppler spread (maximum Doppler shift):**
$$
f_m = \frac{v}{\lambda} = \frac{50}{0.3226} = \mathbf{155\ Hz}
$$

**Coherence time** (popular rule, $0.5$ correlation):
$$
T_c \approx \frac{0.423}{f_m} = \frac{0.423}{155} = 2.73 \times 10^{-3}\ \text{s} = \mathbf{2.73\ ms}
$$

**Appropriate sampling time:** to track the fading, take at least two samples per coherence time:
$$
\Delta t \le \frac{T_c}{2} = \frac{2.73}{2} = \mathbf{1.36\ ms}
$$

**Sampling distance** (distance moved per sample):
$$
\Delta x = v\,\Delta t = 50 \times 1.36\times10^{-3} = 0.068\ \text{m} = \mathbf{6.8\ cm}
$$

(This spacing is well under $\lambda/2 = 16.1$ cm, so Nyquist spatial sampling of the fading envelope is satisfied.)

---

#### Q.2 Explain the spatial multiplexing system model.
**Answer:**  
Consider a MIMO link with $N_t$ transmit and $N_r$ receive antennas. The data stream is demultiplexed into $N_t$ parallel sub-streams $\mathbf{x} = [x_1,\dots,x_{N_t}]^T$, transmitted simultaneously on the same frequency. The received signal vector is:

$$
\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}
$$

- $\mathbf{H}$ is the $N_r \times N_t$ channel matrix with entries $h_{ij}$ (gain from Tx $j$ to Rx $i$).
- $\mathbf{n}$ is the $N_r \times 1$ AWGN vector.

If $\mathbf{H}$ is full-rank (rich scattering), its singular-value decomposition $\mathbf{H} = \mathbf{U}\boldsymbol{\Sigma}\mathbf{V}^H$ yields $\min(N_t, N_r)$ parallel, independent **eigen-channels**. The receiver recovers the streams via ZF ($\hat{\mathbf{x}} = (\mathbf{H}^H\mathbf{H})^{-1}\mathbf{H}^H\mathbf{y}$), MMSE, or V-BLAST (ordered SIC). Capacity grows as:

$$
C = \sum_{i=1}^{\min(N_t,N_r)} \log_2\!\left(1 + \frac{P_i}{N_0}\sigma_i^2\right)
$$

so throughput scales **linearly** with the number of antennas — the spatial-multiplexing gain.

---

#### Q.3 Explain zero forcing and the LMS algorithm.
**Answer:**

**Zero-Forcing (ZF) equalizer:** Chooses the equalizer so that the combined channel-plus-equalizer response has zero ISI at sampling instants: $H_{eq}(f) = 1/H_{ch}(f)$. It completely removes ISI but **enhances noise** at channel nulls. It is a *fixed* (non-adaptive) design requiring knowledge of the channel.

**LMS (Least Mean Squares) algorithm:** An **adaptive**, gradient-descent method that iteratively updates equalizer tap weights to minimize the mean-square error between the equalizer output $y_k$ and the desired/training symbol $d_k$:

$$
e_k = d_k - \mathbf{w}_k^T \mathbf{x}_k
$$
$$
\boxed{\mathbf{w}_{k+1} = \mathbf{w}_k + \mu\, e_k\, \mathbf{x}_k}
$$

where $\mathbf{x}_k$ is the input vector and $\mu$ the step size ($0 < \mu < 2/\lambda_{max}$ for stability). LMS is simple and robust, tracks time-varying channels, but converges slower than RLS. Unlike ZF, it needs no explicit channel inverse — it learns the weights from data.

---

#### Q.4 Using a suitable schematic, explain Minimum Shift Keying.
**Answer:**  
**MSK** is continuous-phase FSK with modulation index $h = 0.5$, i.e., frequency separation $\Delta f = 1/(2T_b)$ — the minimum that keeps the two tones orthogonal. The phase changes **linearly** by exactly $\pm\pi/2$ per bit, so the signal has constant envelope and continuous phase.

**OQPSK-equivalent schematic:**
```text
            ┌──────► a_I(t) ──►×─ cos(πt/2Tb) ──►×─ cos(2πfc t) ─┐
 Data ─►[S/P]                                                    Σ─► s(t)
            └─(delay Tb)► a_Q(t) ─►×─ sin(πt/2Tb) ─►×─ sin(2πfc t)┘
```

The transmitted waveform:

$$
s(t) = a_I(t)\cos\!\Big(\tfrac{\pi t}{2T_b}\Big)\cos(2\pi f_c t) - a_Q(t)\sin\!\Big(\tfrac{\pi t}{2T_b}\Big)\sin(2\pi f_c t)
$$

The half-sinusoid pulse shaping on the staggered I/Q streams produces the smooth, continuous phase trajectory. **Advantages:** constant envelope, compact spectrum with low side-lobes, and BER equal to QPSK. It is the basis of GMSK used in GSM.

---

#### Q.5 What is trunking? Explain system-capacity trunking and grade of service.
**Answer:**  
**Trunking** lets many users share a small pool of channels on demand, exploiting the fact that users are rarely all active at once. A free channel is assigned for the call duration and released afterward.

**Key quantities:**
- **Traffic intensity (Erlang):** $A_u = \lambda H$ per user ($\lambda$ = calls/hour, $H$ = holding time); total $A = U A_u$.
- One **Erlang** = one channel occupied continuously.

**System-capacity trunking** relates the number of channels $C$, offered traffic $A$, and the target blocking/delay. Two models:
- **Erlang-B (blocked-calls-cleared):** blocked calls are lost.
$$
P_B = \frac{A^C / C!}{\sum_{k=0}^{C} A^k / k!}
$$
- **Erlang-C (blocked-calls-delayed):** blocked calls wait in a queue.
$$
P[\text{delay}] = \frac{A^C}{A^C + C!\,(1 - A/C)\sum_{k=0}^{C-1} A^k/k!}
$$

**Grade of Service (GoS):** the design benchmark for congestion — the probability of blocking (Erlang-B) or of delay beyond a threshold (Erlang-C) during the busy hour. A typical target is **2 % GoS**. Higher capacity (more users for the same $C$) is traded against a worse GoS.

---

#### Q.6 Compare FDMA, TDMA, CDMA.

| Feature | FDMA | TDMA | CDMA |
| :--- | :--- | :--- | :--- |
| Separation | Frequency band | Time slot | Spreading code |
| Transmission | Continuous | Bursty (slots) | Continuous, wideband |
| Bandwidth/user | Narrow | Shared, wider | Full (spread) |
| Synchronization | Not critical | Required | Required (codes) |
| Guard | Guard bands | Guard times | Not needed |
| Capacity limit | Hard | Hard | Soft (interference) |
| Handoff | Hard | Hard | Soft handoff |
| Key issue | Intermod | Timing | Near-far (power control) |
| Example | AMPS | GSM, IS-136 | IS-95, 3G |

---

#### Q.7 What is time dispersion? Discuss multipath time-delay spread.
**Answer:**  
**Time dispersion** is the spreading of a transmitted signal in time as it arrives at the receiver via multiple paths of different lengths (hence different delays). A single transmitted impulse is received as a series of delayed, attenuated copies, described by the **power delay profile (PDP)** $P(\tau)$.

**Multipath time-delay spread parameters:**
- **Mean excess delay:** $\bar{\tau} = \dfrac{\sum_k P(\tau_k)\tau_k}{\sum_k P(\tau_k)}$
- **RMS delay spread:** $\sigma_\tau = \sqrt{\overline{\tau^2} - \bar{\tau}^2}$ — the key single-figure measure of dispersion.
- **Maximum excess delay ($X$ dB):** delay range over which multipath energy stays within $X$ dB of the peak.

**Effect:** Larger $\sigma_\tau$ → smaller coherence bandwidth $B_c \approx 1/(5\sigma_\tau)$. When the signal bandwidth $B_s > B_c$ the channel is **frequency-selective**, causing ISI that must be removed by equalization, OFDM, or a rake receiver. Typical $\sigma_\tau$: $\sim 1\text{–}3\,\mu s$ (urban), tens of ns (indoor).

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Discuss different diversity combining techniques. Using a suitable schematic, explain the Rake receiver.
**Answer:**

**Diversity combining techniques** (combine $L$ independently faded branches):

1. **Selection Combining (SC):** Monitors all branches and selects the one with the highest instantaneous SNR. Simplest; only one branch used at a time. Improvement in mean SNR $\propto \sum_{k=1}^{L} 1/k$.
2. **Switched/Threshold Combining:** Stays on the current branch until its SNR drops below a threshold, then switches. Even simpler, slightly inferior to SC.
3. **Equal-Gain Combining (EGC):** Co-phases all branches and adds them with equal weight. No need to estimate branch amplitudes; performance close to MRC.
4. **Maximal-Ratio Combining (MRC):** Co-phases and weights each branch proportional to its amplitude / inversely to its noise ($w_i = \alpha_i e^{-j\theta_i}/N_0$). **Optimum** — output SNR = sum of branch SNRs.

**Rake Receiver** (multipath diversity in DS-CDMA): Resolvable multipath components (spaced $> T_{chip}$) are captured by parallel **fingers**, each a correlator locked to one path delay; the de-spread finger outputs are weighted (MRC) and summed:

```text
            ┌─►[Correlator τ1]─►[×α1]─┐
            │                          │
 r(t) ──────┼─►[Correlator τ2]─►[×α2]─┼──►Σ──►[Decision]──► data
            │                          │
            └─►[Correlator τ3]─►[×α3]─┘
          (PN code, delayed replicas)
```

Each finger collects energy from one path; combining recovers the total multipath energy and provides diversity, turning multipath (normally harmful) into a benefit.

---

#### Q.2 What is the need for equalization in multipath mitigation? Explain linear and non-linear equalization.
**Answer:**  
**Need for equalization:** In a frequency-selective multipath channel ($B_s > B_c$), delayed echoes cause **inter-symbol interference (ISI)** — each symbol smears into adjacent symbol intervals, producing an irreducible error floor. Equalization applies an (adaptive) filter that inverts or counteracts the channel, removing ISI and recovering the symbols.

**1. Linear Equalization:**  
A transversal FIR filter whose output is a **linear** weighted sum of input samples.
- **Zero-Forcing (ZF):** $H_{eq}(f)=1/H_{ch}(f)$ — nulls ISI but enhances noise at spectral nulls.
- **MMSE linear:** minimizes mean-square error, balancing ISI and noise (better than ZF).
- Weights adapted by **LMS/RLS**. Good for mildly dispersive channels; poor when the channel has deep nulls.

**2. Non-Linear Equalization** (used when distortion is severe):
- **Decision-Feedback Equalizer (DFE):** a feed-forward filter plus a feedback filter that subtracts ISI from **previously detected** symbols. Avoids noise enhancement because it does not invert nulls; subject to error propagation.
- **MLSE (Viterbi equalizer):** estimates the most-likely transmitted sequence using the Viterbi algorithm over the channel trellis. **Optimum** performance, but complexity grows exponentially with channel memory.

**Summary:** Linear equalizers are simple but noise-sensitive on deeply faded channels; non-linear (DFE/MLSE) equalizers handle severe ISI far better at higher complexity.

---

#### Q.3 What is a multiple access technique? Derive the mathematical expression for TDMA and CDMA capacity.
**Answer:**  
A **multiple access technique** lets many users share the common radio resource (spectrum) — by frequency (FDMA), time (TDMA), or code (CDMA) — without undue mutual interference.

**TDMA capacity (number of channels):**  
With total spectrum $B_t$, guard band $B_{guard}$ at each edge, channel bandwidth $B_c$, and $m$ time slots per carrier:

$$
N = \frac{m\,(B_t - 2B_{guard})}{B_c}
$$

Derivation: the usable band $(B_t - 2B_{guard})$ divided by $B_c$ gives the number of carriers; each carrier is time-shared among $m$ users, multiplying the count by $m$.

**CDMA capacity (number of users):**  
All $N$ users share bandwidth $W$; each is received at power $S$ with data rate $R$. The required per-user quality is $E_b/N_0$. For one user, the interference is from the other $(N-1)$ users:

$$
\frac{E_b}{N_0} = \frac{S/R}{(N-1)S / W} = \frac{W/R}{N-1}
$$

Solving for $N$:

$$
\boxed{N = 1 + \frac{W/R}{E_b/N_0} = 1 + \frac{G_p}{E_b/N_0}}
$$

where $G_p = W/R$ is the **processing gain**. Including voice-activity factor $\nu$, sectorization gain $G_A$, and other-cell interference factor $f$:

$$
N \approx \frac{W/R}{E_b/N_0}\cdot\frac{1}{\nu}\cdot\frac{G_A}{1+f}
$$

Thus CDMA capacity is **interference-limited (soft)**, unlike the hard limits of TDMA/FDMA.

---

#### Q.4 What is a communication link? Explain the structure of a wireless communication link. Discuss PAPR.
**Answer:**  
A **communication link** is the end-to-end chain of elements that conveys information from a source to a destination over a medium (here, the radio channel).

**Structure of a wireless communication link:**
```text
 Source ─►[Source   ]─►[Channel  ]─►[Modulator]─►[RF up-conv ]─►((Tx ant))
          [ encoder ]   [ encoder ]              [ & PA      ]
                                                                    │
                                                          wireless channel
                                                          (fading, noise)
                                                                    │
 Sink ◄─[Source   ]◄─[Channel  ]◄─[Demodulator]◄─[RF down-conv]◄((Rx ant))
         [ decoder ]   [ decoder ]               [ & LNA      ]
```
- **Source encoder:** removes redundancy (compression).
- **Channel encoder:** adds controlled redundancy (FEC) for error correction.
- **Modulator:** maps bits to waveforms (QPSK, QAM, OFDM…).
- **RF front-end:** up/down conversion, amplification, filtering.
- **Channel:** introduces path loss, fading, multipath, and noise.
- Receiver chain reverses each operation to deliver the estimated data.

**PAPR (Peak-to-Average Power Ratio):**

$$
\text{PAPR} = \frac{\max|x(t)|^2}{\mathbb{E}\{|x(t)|^2\}}
$$

In OFDM, $N$ subcarriers can add coherently to give peaks up to $N$ times the average, so PAPR is large. High PAPR forces the power amplifier into **back-off** (reducing efficiency) or causes **non-linear distortion** (spectral regrowth, in-band errors). **Reduction techniques:** clipping-and-filtering, selective mapping (SLM), partial transmit sequences (PTS), and coding.

---

#### Q.5 What is path loss? Discuss different path-loss models. Derive the expression for error probability in fading channels with diversity reception.
**Answer:**  
**Path loss** is the reduction in signal power as it propagates from transmitter to receiver, $PL(\text{dB}) = 10\log_{10}(P_t/P_r)$. The general **log-distance** model:

$$
PL(d)\,[\text{dB}] = PL(d_0) + 10\,n\log_{10}\!\left(\frac{d}{d_0}\right) + X_\sigma
$$

where $n$ is the path-loss exponent and $X_\sigma$ a shadowing term (log-normal).

**Path-loss models:**
1. **Free-space (Friis):** $P_r = \dfrac{P_t G_t G_r \lambda^2}{(4\pi d)^2}$, with $n = 2$ (LOS).
2. **Two-ray ground reflection:** $P_r = \dfrac{P_t G_t G_r h_t^2 h_r^2}{d^4}$, $n = 4$ at large $d$ (one ground reflection).
3. **Log-distance / log-normal shadowing:** empirical $n$ (2–6) with Gaussian $X_\sigma$.
4. **Okumura–Hata:** empirical urban/suburban/rural macrocell model, 150–1500 MHz.
5. **COST-231 / Walfisch–Ikegami:** extends Hata to 2 GHz and microcells.

**Error probability in fading with diversity:**  
In a flat Rayleigh-fading channel the instantaneous SNR $\gamma$ is exponential with mean $\bar{\gamma}$. For **BPSK**, instantaneous $P_e = Q(\sqrt{2\gamma})$. Averaging:

$$
\bar{P_e} = \int_0^\infty Q(\sqrt{2\gamma})\,\frac{1}{\bar{\gamma}}e^{-\gamma/\bar{\gamma}}\,d\gamma = \frac{1}{2}\left(1 - \sqrt{\frac{\bar{\gamma}}{1+\bar{\gamma}}}\right)
$$

At high SNR this reduces to $\bar{P_e} \approx \dfrac{1}{4\bar{\gamma}}$ — error falls only **inversely** with SNR (poor).

With **$L$-branch MRC diversity** over independent Rayleigh branches (each mean SNR $\bar{\gamma}$), the combined SNR has a gamma distribution, and:

$$
\bar{P_e} = \left[\frac{1}{2}\left(1 - \mu\right)\right]^{L}\sum_{k=0}^{L-1}\binom{L-1+k}{k}\left[\frac{1}{2}(1+\mu)\right]^{k}, \quad \mu = \sqrt{\frac{\bar{\gamma}}{1+\bar{\gamma}}}
$$

At high SNR this simplifies to:

$$
\boxed{\bar{P_e} \approx \binom{2L-1}{L}\left(\frac{1}{4\bar{\gamma}}\right)^{L}}
$$

The error probability now falls as $\bar{\gamma}^{-L}$ — the **diversity order $L$** gives a much steeper BER-vs-SNR slope, which is the fundamental benefit of diversity reception.
