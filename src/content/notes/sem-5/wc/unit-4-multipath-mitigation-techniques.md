---
title: "Unit 4: Multipath Mitigation Techniques"
subject: "WC"
semester: 5
year: 3
unitNumber: 4
description: "Adaptive equalization, linear and non-linear equalizers (DFE, MLSE), Zero-Forcing and LMS algorithms, micro and macrodiversity, diversity combining (SC, EGC, MRC), error probability with diversity, and RAKE receiver."
topics:
  - "Equalization & Adaptive Equalization"
  - "Linear vs. Non-Linear Equalizers (DFE & MLSE)"
  - "Zero-Forcing (ZF) & LMS Algorithms"
  - "Microdiversity vs. Macrodiversity"
  - "Diversity Combining Techniques (SC, EGC, MRC)"
  - "Error Probability with Diversity Reception"
  - "RAKE Receiver"
status: "published"
updatedAt: "2026-12-24"
---

# Unit 4: Multipath Mitigation Techniques

> **RTU Syllabus (`5IT5-11` — 06 Hours):**  
> *Multipath Mitigation Techniques: Equalisation – Adaptive equalization, Linear and Non-Linear equalization, Zero forcing and LMS Algorithms. Diversity – Micro and Macrodiversity, Diversity combining techniques, Error probability in fading channels with diversity reception, Rake receiver.*

---

## 1. Equalization

When a wireless channel is **frequency-selective** ($B_s > B_c$ or $T_s < \sigma_\tau$), multipath time dispersion causes adjacent symbols to overlap, creating **Inter-Symbol Interference (ISI)**. **Equalization** compensates for the channel's amplitude and phase distortion at the receiver to cancel ISI.

### 1.1 Adaptive Equalization
Because a mobile wireless channel varies continuously with time, a fixed equalizer cannot track changing multipath delays and gains. An **Adaptive Equalizer** dynamically updates its filter coefficients (weights) $\mathbf{w}_k$ in two operating modes:
1. **Training Mode:** The transmitter sends a known **training sequence** (preamble/pilots). The receiver compares the equalizer output $y_k$ with the known reference $d_k$ to compute error $e_k = d_k - y_k$ and converge the weights.
2. **Tracking (Decision-Directed) Mode:** Once trained, actual user data is transmitted. The equalizer uses the **sliced/detected symbol** $\hat{d}_k$ as the reference to continuously track slow channel variations.

```
x(t) ---> [ Equalizer Filter w_k ] ---> y_k ---> [ Decision Slicer ] ---> d_hat_k
                  ^                         |                                 |
                  |                         +-------(-) <----- (e_k) <--------+
                  |                                             |
                  +------------ [ Adaptive Algorithm ] <--------+
```

---

## 2. Linear vs. Non-Linear Equalizers

### 2.1 Linear Equalizers
A **Linear Equalizer** uses only linear filtering (no feedback of past symbol decisions). Most commonly implemented as a **Transversal (FIR) Tapped-Delay-Line Filter** with tap spacing $T_s$ (symbol-spaced) or $T_s/2$ (fractionally spaced):

$$y_k = \sum_{n = -N_1}^{N_2} w_n^* \, x_{k - n} = \mathbf{w}^H \mathbf{x}_k$$

- **Advantage:** Simple structure and low computational complexity.
- **Disadvantage (Noise Enhancement):** A linear equalizer acts as the inverse of the channel $H_{\text{eq}}(f) \approx 1/H_c(f)$. If the channel has **deep spectral nulls** ($|H_c(f)| \ll 1$), the equalizer applies huge gain at those frequencies, **severely amplifying additive noise**.

### 2.2 Non-Linear Equalizers
Non-linear equalizers use **past symbol decisions** or sequence estimation to cancel ISI *without* inverting spectral nulls, avoiding severe noise enhancement.

1. **Decision Feedback Equalizer (DFE):**
   - Consists of two FIR filters:
     - **Feedforward Filter (FFF):** Cancels *precursor* ISI (interference from future symbols) and shapes channel phase.
     - **Feedback Filter (FBF):** Uses **already detected (noise-free) past symbols** $\hat{d}_{k-1}, \hat{d}_{k-2}, \dots$ to subtract *postcursor* ISI directly without amplifying noise!
   - *Limitation:* **Error propagation**—if a decision error occurs, it feeds back into the FBF for several symbols.

2. **Maximum Likelihood Sequence Estimation (MLSE / Viterbi Equalizer):**
   - Optimal non-linear equalizer; models the ISI channel as a Finite State Machine (trellis) and uses the **Viterbi Algorithm** to find the most likely transmitted sequence $\hat{\mathbf{d}}$ minimizing Euclidean distance.
   - Used in **2G GSM** (16-state Viterbi equalizer).
   - *Limitation:* Complexity grows exponentially as $M^L$ (where $M$ = constellation size, $L$ = channel memory length).

---

## 3. Equalization Algorithms: Zero-Forcing (ZF) & LMS

### 3.1 Zero-Forcing (ZF) Algorithm
- **Objective:** Force ISI to **exact zero** at all sampling instants $t = k T_s$ (except $k = 0$), ignoring noise.
- In the frequency domain, the ZF equalizer transfer function is the exact inverse of the channel:

$$H_{\text{ZF}}(f) = \frac{1}{H_c(f)}$$

- **Drawback:** At frequencies where $|H_c(f)| \to 0$ (deep spectral fades), $|H_{\text{ZF}}(f)| \to \infty$, causing **unacceptable noise amplification**. Thus, ZF performs poorly in severe multipath fading.

### 3.2 Least Mean Squares (LMS) Algorithm (MMSE Criterion)
Instead of forcing ISI to zero, the **Minimum Mean Square Error (MMSE)** criterion minimizes the **combined** error from ISI and noise:

$$J(\mathbf{w}) = \mathbb{E}\left[ |e_k|^2 \right] = \mathbb{E}\left[ |d_k - \mathbf{w}_k^H \mathbf{x}_k|^2 \right]$$

The **LMS algorithm** (Widrow–Hoff) uses stochastic gradient descent to iteratively update the weight vector $\mathbf{w}_k$ without requiring matrix inversion:

1. **Filter Output:** $y_k = \mathbf{w}_k^H \mathbf{x}_k$
2. **Error Signal:** $e_k = d_k - y_k$
3. **Weight Update:**
   $$\mathbf{w}_{k+1} = \mathbf{w}_k + \mu \, e_k^* \, \mathbf{x}_k$$

where $\mu$ is the **step-size parameter** controlling convergence speed and stability:

$$0 < \mu < \frac{2}{\lambda_{\max}}$$

($\lambda_{\max}$ is the largest eigenvalue of the input autocorrelation matrix $\mathbf{R} = \mathbb{E}[\mathbf{x}_k \mathbf{x}_k^H]$).

- **Pros:** Very low complexity $\mathcal{O}(N)$ per iteration, numerically stable, avoids noise explosion at spectral nulls.
- **Cons:** Slower convergence when the channel has a large eigenvalue spread ($\lambda_{\max}/\lambda_{\min}$), compared to **RLS (Recursive Least Squares)** which converges faster at $\mathcal{O}(N^2)$ complexity.

---

## 4. Diversity: Microdiversity & Macrodiversity

**Diversity** combats fading by providing the receiver with **$M$ independent (uncorrelated) copies** of the same transmitted signal. If one path undergoes a deep fade, the probability that *all* $M$ paths fade simultaneously is negligibly small:

$$p_{\text{all fade}} = p^M \ll p$$

### 4.1 Types of Diversity Domains
- **Space (Antenna) Diversity:** Multiple antennas separated by $\Delta d \ge \lambda/2$ (at mobile) or several wavelengths (at elevated BS).
- **Frequency Diversity:** Transmitting on carriers separated by $\Delta f > B_c$.
- **Time Diversity:** Transmitting replicas separated by $\Delta t > T_c$ (implemented via **interleaving + FEC**).
- **Polarization & Angle Diversity:** Using orthogonal polarizations (vertical/horizontal) or directional beams.

### 4.2 Microdiversity vs. Macrodiversity

| Feature | Microdiversity | Macrodiversity |
| :--- | :--- | :--- |
| **Impairment Mitigated** | **Small-scale multipath fading** (Rayleigh/Rician) | **Large-scale shadowing** (Log-Normal building/terrain blockage) |
| **Antenna Separation** | Small ($\ge \lambda / 2$, few centimeters) at a single BS/MS | Large (hundreds of meters to km) using **multiple BS sites** |
| **Example** | Dual-antenna MIMO/Rx diversity on a phone or tower | Soft handoff in CDMA, CoMP (Coordinated Multi-Point) in LTE/5G |

---

## 5. Diversity Combining Techniques

Suppose $M$ independent Rayleigh-fading branches have instantaneous SNRs $\gamma_1, \gamma_2, \dots, \gamma_M$, each with equal average branch SNR $\bar{\gamma}$.

### 5.1 Selection Combining (SC)
- Continuously monitors all $M$ branches and **selects only the single branch with the highest instantaneous SNR**:
  $$\gamma_{\text{SC}} = \max(\gamma_1, \gamma_2, \dots, \gamma_M)$$
- **Average Output SNR:**
  $$\bar{\gamma}_{\text{SC}} = \bar{\gamma} \sum_{k=1}^{M} \frac{1}{k}$$
  *(For $M=2$: $1.5\,\bar{\gamma}$; for $M=4$: $2.08\,\bar{\gamma}$ — diminishing returns!)*
- **Pros:** Simplest hardware (only **one RF receiver chain** needed if switching before demodulation).

### 5.2 Scanning / Feedback Combining
- Scans through the $M$ branches in a fixed sequence until it finds one whose SNR exceeds a preset threshold $\gamma_{\text{th}}$, and stays on it until SNR drops below $\gamma_{\text{th}}$.
- Simpler than SC (no simultaneous monitoring of all branches), slightly lower SNR gain.

### 5.3 Equal Gain Combining (EGC)
- **Co-phases** all $M$ branch signals (removing channel phase $\theta_k$) and sums them with **equal weights** ($|w_k| = 1$):
  $$y_{\text{EGC}} = \sum_{k=1}^{M} r_k$$
- Requires $M$ receiver chains and phase tracking, but no amplitude estimation. Performance is very close to MRC (within $\sim 1\text{ dB}$).

### 5.4 Maximal Ratio Combining (MRC)
- **Optimal linear combiner** maximizing output SNR. Weights each branch proportional to its **complex conjugate channel gain** $w_k = h_k^*$ (stronger branches get higher weight, weak/noisy branches are attenuated):
  $$y_{\text{MRC}} = \sum_{k=1}^{M} h_k^* \, r_k$$
- **Instantaneous Output SNR:** Sum of individual branch SNRs:
  $$\gamma_{\text{MRC}} = \sum_{k=1}^{M} \gamma_k$$
- **Average Output SNR:** Scales **linearly** with $M$:
  $$\bar{\gamma}_{\text{MRC}} = M \bar{\gamma}$$

| Technique | Co-Phasing Required? | Amplitude Weighting? | Average SNR ($M$ branches) | Complexity |
| :--- | :---: | :---: | :--- | :--- |
| **Selection (SC)** | No | Picks best 1 | $\bar{\gamma}\sum_{k=1}^M \frac{1}{k}$ | Low |
| **Equal Gain (EGC)** | Yes | Equal ($1$) | $\bar{\gamma}\left(1 + (M-1)\frac{\pi}{4}\right)$ | Medium |
| **Maximal Ratio (MRC)** | Yes | Optimal ($h_k^*$) | **$M \bar{\gamma}$** (Maximum) | High ($M$ RF chains) |

---

## 6. Error Probability in Fading Channels with Diversity

Recall from Unit 3 that without diversity ($M = 1$), coherent BPSK in Rayleigh fading suffers an inverse-linear error decay:

$$P_b(M=1) \approx \frac{1}{4\bar{\gamma}_b}$$

With **$M$-branch MRC diversity** over i.i.d. Rayleigh fading branches, the output SNR $\gamma_b = \sum_{k=1}^M \gamma_k$ follows a **Chi-square (Erlang) distribution** with $2M$ degrees of freedom. At high SNR ($\bar{\gamma}_b \gg 1$), the average BER becomes:

$$P_b(M) \approx \binom{2M - 1}{M} \left( \frac{1}{4\bar{\gamma}_b} \right)^M$$

- **Diversity Order = $M$:** On a log–log BER vs. SNR curve, the slope steepens from $-1$ ($10\text{ dB/decade}$) to **$-M$** ($10/M\text{ dB/decade}$), dramatically lowering the SNR needed for $P_b = 10^{-5}$!
- **Outage Probability with Selection Combining:** The probability that *all* $M$ branches fall below threshold $\gamma_{\text{th}}$ is:
  $$P_{\text{out, SC}} = \left( 1 - \exp\left(-\frac{\gamma_{\text{th}}}{\bar{\gamma}}\right) \right)^M$$

---

## 7. RAKE Receiver

In wideband **Direct-Sequence Spread Spectrum (DSSS) / CDMA** systems, the spreading chip duration $T_c = 1/W$ is much smaller than the channel delay spread ($T_c \ll \sigma_\tau$). As a result, multipath components arriving more than $T_c$ seconds apart are **resolvable** (uncorrelated due to low PN-code autocorrelation outside $\pm T_c$).

### 7.1 Principle & Architecture
Instead of treating delayed multipath echoes as destructive ISI, the **RAKE Receiver** (Price & Green, 1958) uses **$M$ parallel correlators ("fingers")**—resembling the tines of a garden rake—to collect energy from the $M$ strongest multipath components and combine them constructively!

```
                  +--> [ PN(t - tau_1) Correlator ] --(w_1*)--+
                  |                                           |
Received r(t) ----+--> [ PN(t - tau_2) Correlator ] --(w_2*)--+---> [ MRC Combiner ] ---> Decision
                  |                                           |
                  +--> [ PN(t - tau_M) Correlator ] --(w_M*)--+
```

### 7.2 Operation Steps
1. **Searcher Finger:** Scans the delay profile to locate the $M$ strongest multipath delays $\tau_1, \tau_2, \dots, \tau_M$.
2. **Despreading Fingers:** Each finger $m$ multiplies $r(t)$ by a time-aligned local PN code $c(t - \tau_m)$ and integrates over one symbol period $T_s$.
3. **Channel Estimation & MRC:** Each finger estimates the complex channel gain $h_m$, weights its output by $h_m^*$, and sums all fingers via **Maximal Ratio Combining (MRC)**.

> **Key Benefit:** A RAKE receiver achieves **inherent multipath (time) diversity** of order $M$ using a single antenna, turning multipath propagation into a signal-boosting advantage in 3G WCDMA / cdmaOne.

---

## 8. Solved Numerical: MRC vs. SC Diversity Gain

**Problem:** A mobile receiver uses $M = 4$ independent Rayleigh-fading diversity branches, each with average branch SNR $\bar{\gamma} = 10\text{ dB}$. Compare the average output SNR (in dB) for **Selection Combining (SC)** and **Maximal Ratio Combining (MRC)**.

**Solution:**
1. Convert $\bar{\gamma}$ to linear scale: $\bar{\gamma} = 10^{10/10} = 10$.
2. **Selection Combining (SC):**
   $$\bar{\gamma}_{\text{SC}} = \bar{\gamma} \sum_{k=1}^{4} \frac{1}{k} = 10 \left(1 + \frac{1}{2} + \frac{1}{3} + \frac{1}{4}\right) = 10 \times 2.0833 = 20.833$$
   $$\bar{\gamma}_{\text{SC, dB}} = 10\log_{10}(20.833) = \mathbf{13.19\text{ dB}} \quad (\text{Gain} = 3.19\text{ dB})$$
3. **Maximal Ratio Combining (MRC):**
   $$\bar{\gamma}_{\text{MRC}} = M \bar{\gamma} = 4 \times 10 = 40$$
   $$\bar{\gamma}_{\text{MRC, dB}} = 10\log_{10}(40) = \mathbf{16.02\text{ dB}} \quad (\text{Gain} = 6.02\text{ dB})$$

---

## 9. Important RTU Exam Questions (Unit 4)

1. **What is adaptive equalization? Explain training mode and decision-directed mode with a block diagram.**
2. **Compare Linear Equalizers and Decision Feedback Equalizers (DFE). Why do linear equalizers suffer from noise enhancement?**
3. **Explain the Zero-Forcing (ZF) and Least Mean Squares (LMS) equalization algorithms, stating their cost functions and weight update rules.**
4. **Distinguish between Microdiversity and Macrodiversity. Explain Space, Frequency, and Time diversity.**
5. **Compare Selection Combining (SC), Equal Gain Combining (EGC), and Maximal Ratio Combining (MRC), deriving the average output SNR for SC and MRC.**
6. **Explain the principle, block diagram, and working of a RAKE receiver in CDMA systems.**
