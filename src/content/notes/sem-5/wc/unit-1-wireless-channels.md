---
title: "Unit 1: Wireless Channels"
subject: "WC"
semester: 5
year: 3
unitNumber: 1
description: "Large-scale path loss (Free Space and Two-Ray models), link budget design, small-scale fading, multipath time dispersion parameters, coherence bandwidth, Doppler spread, coherence time, and flat/frequency-selective/fast/slow fading."
topics:
  - "Large-Scale Path Loss & Propagation Mechanisms"
  - "Free Space & Two-Ray Path Loss Models"
  - "Link Budget Design"
  - "Small-Scale Fading & Multipath Parameters"
  - "Time Dispersion, Coherence Bandwidth, Doppler Spread & Coherence Time"
  - "Flat vs. Frequency-Selective Fading"
  - "Fast vs. Slow Fading"
status: "published"
updatedAt: "2026-12-24"
---

# Unit 1: Wireless Channels

> **RTU Syllabus (`5IT5-11` — 06 Hours):**  
> *Large scale path loss – Path loss models: Free Space and Two-Ray models – Link Budget design – Small scale fading – Parameters of mobile multipath channels – Time dispersion parameters – Coherence bandwidth – Doppler spread & Coherence time – Fading due to Multipath time delay spread (flat fading, frequency selective fading) – Fading due to Doppler spread (fast fading, slow fading).*

---

## 1. Large-Scale vs. Small-Scale Propagation

Wireless channel impairments are broadly categorized into two scales:

1. **Large-Scale Fading (Path Loss & Shadowing):**
   - Describes the variation of **mean received signal power** over large transmitter–receiver ($T$-$R$) separation distances (hundreds of meters to kilometers).
   - **Path Loss:** Deterministic decay of signal power with distance $d$.
   - **Shadowing:** Random variations around the mean path loss caused by large obstacles (buildings, hills, foliage), typically modeled by a **Log-Normal distribution**.

2. **Small-Scale Fading (Multipath Fading):**
   - Describes rapid fluctuations in signal amplitude, phase, and multipath delays over **short distances** (a few wavelengths, $\lambda/2$) or **short time intervals** (milliseconds).
   - Caused by constructive and destructive interference of multiple reflected, diffracted, and scattered signal copies arriving at the receiver.

### Three Basic Propagation Mechanisms
- **Reflection:** Occurs when an EM wave impinges on a smooth object with dimensions much larger than the wavelength ($\gg \lambda$), such as the Earth's surface, building walls, or floors.
- **Diffraction:** Occurs when the radio path is obstructed by a sharp edge or irregular surface; secondary waves bend around the obstacle into the shadow region (Huygens' principle).
- **Scattering:** Occurs when the medium contains objects smaller than or comparable to $\lambda$ (e.g., foliage, street signs, lamp posts, rough surfaces), dispersing energy in many directions.

---

## 2. Large-Scale Path Loss Models

### 2.1 Free Space Propagation Model (Friis Equation)
The **Free Space model** predicts received power when the transmitter and receiver have a clear, unobstructed **Line-of-Sight (LOS)** path with no reflections or atmospheric absorption.

The **Friis Free Space Equation** gives the received power $P_r(d)$ at distance $d$ from the transmitter:

$$P_r(d) = \frac{P_t G_t G_r \lambda^2}{(4\pi)^2 d^2 L}$$

where:
- $P_t$: Transmitted power (W)
- $P_r(d)$: Received power at distance $d$ (W)
- $G_t, G_r$: Transmitter and receiver antenna gains (dimensionless, linear scale)
- $\lambda = c / f_c$: Carrier wavelength (m)
- $d$: $T$-$R$ separation distance (m)
- $L \ge 1$: System loss factor unrelated to propagation (feeder/cable/filter losses; $L = 1$ for no loss)

#### Effective Isotropic Radiated Power (EIRP)
$$\text{EIRP} = P_t G_t \quad (\text{or } \text{EIRP}_{\text{dBm}} = P_{t,\text{dBm}} + G_{t,\text{dBi}})$$

#### Free Space Path Loss ($PL_F$)
Path loss is defined as the ratio of transmitted power to received power (usually for isotropic antennas, $G_t = G_r = 1$, $L = 1$):

$$PL_F(d)\text{ [dB]} = 10 \log_{10} \left( \frac{P_t}{P_r} \right) = -10 \log_{10} \left( \frac{\lambda^2}{(4\pi)^2 d^2} \right) = 20 \log_{10} \left( \frac{4\pi d}{\lambda} \right)$$

In terms of frequency $f_c$ (in MHz) and distance $d$ (in km):

$$PL_F(d)\text{ [dB]} = 32.45 + 20\log_{10}(f_{\text{MHz}}) + 20\log_{10}(d_{\text{km}})$$

#### Far-Field (Fraunhofer) Distance $d_f$
The Friis equation is valid only in the **far-field** region ($d > d_f$), where:

$$d_f = \frac{2 D^2}{\lambda}$$

Here $D$ is the largest physical linear dimension of the transmitting antenna, and additionally $d_f \gg D$ and $d_f \gg \lambda$.

> **Key Property:** In free space, received power falls off as **$1/d^2$** (i.e., **$20\text{ dB/decade}$** or **$6\text{ dB/octave}$**).

---

### 2.2 Two-Ray Ground Reflection Model
A single direct ray rarely suffices in terrestrial mobile communication because the ground reflects a second wave toward the receiver. The **Two-Ray model** sums:
1. The **direct Line-of-Sight (LOS)** ray, and
2. The **ground-reflected** ray.

Let $h_t$ and $h_r$ be the transmitter and receiver antenna heights above ground, separated by horizontal distance $d$.

#### Exact Path Difference & Phase Difference
The path length difference $\Delta$ between the ground-reflected ray and the direct ray (for $d \gg h_t + h_r$) is:

$$\Delta \approx \frac{2 h_t h_r}{d}$$

The corresponding phase difference is:

$$\theta_\Delta = \frac{2\pi \Delta}{\lambda} = \frac{4\pi h_t h_r}{\lambda d}$$

#### Far-Distance Approximation ($d \gg \frac{4\pi h_t h_r}{\lambda}$)
When $d$ is large enough that $\theta_\Delta$ is small ($\sin(\theta_\Delta / 2) \approx \theta_\Delta / 2$) and the ground reflection coefficient $\Gamma \approx -1$, the received power simplifies to:

$$P_r(d) \approx P_t G_t G_r \frac{h_t^2 h_r^2}{d^4}$$

In decibels, the **Two-Ray Path Loss** (for $G_t = G_r = 1$) is:

$$PL_{\text{2-ray}}(d)\text{ [dB]} = 40\log_{10}(d) - \left( 10\log_{10}(G_t) + 10\log_{10}(G_r) + 20\log_{10}(h_t) + 20\log_{10}(h_r) \right)$$

#### Crossover (Break) Distance $d_c$
Equating the Free Space and Two-Ray received power expressions gives the **crossover distance**:

$$d_c = \frac{4\pi h_t h_r}{\lambda}$$

- For $d < d_c$: Signal power fluctuates due to constructive/destructive interference and decays approximately as **$1/d^2$** ($20\text{ dB/decade}$).
- For $d > d_c$: Signal power decays smoothly as **$1/d^4$** (**$40\text{ dB/decade}$**) and becomes **independent of carrier frequency $\lambda$**!

| Feature | Free Space Model | Two-Ray Model ($d > d_c$) |
| :--- | :--- | :--- |
| **Rays Considered** | Direct LOS ray only | Direct LOS + Ground-reflected ray |
| **Power Decay Rate** | $\propto 1/d^2$ ($20\text{ dB/decade}$) | $\propto 1/d^4$ ($40\text{ dB/decade}$) |
| **Frequency Dependence** | Yes ($\propto \lambda^2$) | No (independent of $\lambda$) |
| **Antenna Height Dependence** | No | Yes ($\propto h_t^2 h_r^2$) |

---

### 2.3 Log-Distance & Log-Normal Shadowing Models (Empirical Extension)
In real environments with clutter, average path loss scales with **path loss exponent $n$** ($n = 2$ free space, $n = 2.7 - 3.5$ urban, $n = 4 - 6$ obstructed):

$$\overline{PL}(d)\text{ [dB]} = PL(d_0) + 10 n \log_{10}\left(\frac{d}{d_0}\right)$$

Adding random **Log-Normal Shadowing** $X_\sigma \sim \mathcal{N}(0, \sigma^2)$ (in dB) accounts for terrain/building blockage:

$$PL(d)\text{ [dB]} = PL(d_0) + 10 n \log_{10}\left(\frac{d}{d_0}\right) + X_\sigma$$

---

## 3. Link Budget Design

A **link budget** is an accounting of all power gains and losses from the transmitter to the receiver to ensure reliable communication (adequate SNR / BER) at the target range.

### 3.1 Link Budget Equation (in dB / dBm)

$$P_{r,\text{dBm}} = P_{t,\text{dBm}} + G_{t,\text{dBi}} + G_{r,\text{dBi}} - L_{\text{sys,dB}} - PL(d)_{\text{dB}} - M_{\text{fade,dB}}$$

where:
- $P_{t,\text{dBm}}$: Transmitter output power in dBm ($10\log_{10}(P_t / 1\text{ mW})$)
- $G_{t,\text{dBi}}, G_{r,\text{dBi}}$: Transmitter and receiver antenna gains relative to an isotropic radiator
- $L_{\text{sys,dB}}$: Implementation/cable/connector/body losses
- $PL(d)_{\text{dB}}$: Path loss at distance $d$
- $M_{\text{fade,dB}}$: **Fade Margin** (extra power reserve to tolerate shadowing and multipath fades, ensuring a target outage probability)

### 3.2 Receiver Sensitivity & Link Margin
Thermal noise power at receiver bandwidth $B$ (at $T_0 = 290\text{ K}$) is:

$$N_{\text{dBm}} = -174\text{ dBm/Hz} + 10\log_{10}(B) + NF_{\text{dB}}$$

where $NF_{\text{dB}}$ is the receiver **Noise Figure**. If the minimum required SNR for the chosen modulation is $\text{SNR}_{\min,\text{dB}}$, then **Receiver Sensitivity** is:

$$S_{r,\text{dBm}} = N_{\text{dBm}} + \text{SNR}_{\min,\text{dB}}$$

For successful communication:
$$\text{Link Margin} = P_{r,\text{dBm}} - S_{r,\text{dBm}} \ge 0$$

### 3.3 Solved Numerical: Link Budget
**Problem:** A wireless link operates at $f_c = 2.4\text{ GHz}$ over a free-space distance $d = 10\text{ km}$. Given $P_t = 1\text{ W}$, $G_t = 10\text{ dBi}$, $G_r = 6\text{ dBi}$, $L_{\text{sys}} = 2\text{ dB}$, and receiver sensitivity $S_r = -95\text{ dBm}$. Find the received power $P_r$ and the available fade/link margin.

**Solution:**
1. Convert $P_t$ to dBm:  
   $$P_{t,\text{dBm}} = 10\log_{10}(1000\text{ mW}) = 30\text{ dBm}$$
2. Compute Free Space Path Loss ($f_{\text{MHz}} = 2400$, $d_{\text{km}} = 10$):  
   $$PL_F = 32.45 + 20\log_{10}(2400) + 20\log_{10}(10) = 32.45 + 67.60 + 20.00 = 120.05\text{ dB}$$
3. Compute Received Power:  
   $$P_{r,\text{dBm}} = 30 + 10 + 6 - 2 - 120.05 = -76.05\text{ dBm}$$
4. Compute Link Margin:  
   $$\text{Margin} = P_{r,\text{dBm}} - S_r = -76.05 - (-95) = 18.95\text{ dB}$$

---

## 4. Small-Scale Fading & Multipath Channels

### 4.1 Physical Factors Influencing Small-Scale Fading
1. **Multipath Propagation:** Reflected/scattered waves arrive with random amplitudes, phases, and propagation delays, causing time-spreading (pulse broadening) and signal cancellation.
2. **Speed of the Mobile ($v$):** Motion between $T_x$ and $R_x$ creates a **Doppler shift** on each multipath component, causing rapid temporal variations in channel gain.
3. **Speed of Surrounding Objects:** Moving vehicles/pedestrians alter the scattering geometry over time.
4. **Transmission Bandwidth of Signal ($B_s$):** If $B_s$ exceeds the channel's coherence bandwidth, different frequency components experience different gains/phases (distortion).

---

## 5. Parameters of Mobile Multipath Channels

To classify fading channels, we extract four key parameters from the channel's **Power Delay Profile (PDP)** and **Doppler Power Spectrum**.

### 5.1 Time Dispersion Parameters (from Power Delay Profile)
The **Power Delay Profile** $P(\tau)$ gives the average received power as a function of excess delay $\tau$ relative to the first arriving ray ($\tau_0 = 0$).

1. **Mean Excess Delay ($\bar{\tau}$):** First moment of the PDP:
   $$\bar{\tau} = \frac{\sum_k a_k^2 \tau_k}{\sum_k a_k^2} = \frac{\sum_k P(\tau_k) \tau_k}{\sum_k P(\tau_k)}$$

2. **RMS Delay Spread ($\sigma_\tau$):** Standard deviation (square root of the second central moment) of the PDP:
   $$\sigma_\tau = \sqrt{\overline{\tau^2} - (\bar{\tau})^2}, \quad \text{where } \overline{\tau^2} = \frac{\sum_k P(\tau_k)\tau_k^2}{\sum_k P(\tau_k)}$$
   *Typical values:* $\sigma_\tau \approx 10 - 50\text{ ns}$ (indoors), $1 - 3\text{ }\mu\text{s}$ (urban), up to $10 - 20\text{ }\mu\text{s}$ (hilly terrain).

3. **Maximum Excess Delay ($X\text{ dB}$):** The time span $\tau_X - \tau_0$ beyond which multipath components fall at least $X\text{ dB}$ below the strongest component.

### 5.2 Coherence Bandwidth ($B_c$)
**Coherence bandwidth** is the statistical range of frequencies over which the channel passes all spectral components with approximately equal gain and linear phase (strong frequency correlation). It is inversely proportional to $\sigma_\tau$:

- **For $90\%$ frequency correlation ($\ge 0.9$):**
  $$B_c \approx \frac{1}{50\,\sigma_\tau}$$
- **For $50\%$ frequency correlation ($\ge 0.5$):**
  $$B_c \approx \frac{1}{5\,\sigma_\tau}$$

*(Note: Some texts use $B_c \approx 1 / (2\pi \sigma_\tau)$ for $50\%$ correlation depending on the PDP shape.)*

### 5.3 Doppler Spread ($B_D$)
When a mobile moves at velocity $v$ at angle $\theta$ relative to the incoming wave, the **Doppler shift** is:

$$f_d = \frac{v}{\lambda} \cos\theta = f_m \cos\theta$$

where **$f_m = \frac{v}{\lambda} = \frac{v f_c}{c}$** is the **Maximum Doppler Shift**.

**Doppler Spread ($B_D$)** is the width of the Doppler spectrum over which the received signal spectrum is broadened due to time variations of the channel:

$$B_D \propto f_m \quad (\text{bandwidth span is } [f_c - f_m, f_c + f_m], \text{ width } 2f_m)$$

### 5.4 Coherence Time ($T_c$)
**Coherence time** is the time duration over which the channel impulse response is essentially invariant (two signals arriving within $\Delta t < T_c$ experience strongly correlated fading). It is inversely proportional to $f_m$:

- **Exact Clarke/Jakes 50% correlation definition:**
  $$T_c \approx \frac{9}{16\pi f_m}$$
- **Geometric mean / common RTU rule of thumb:**
  $$T_c \approx \frac{0.423}{f_m} \quad \text{or} \quad T_c \approx \frac{1}{f_m}$$

---

## 6. Types of Small-Scale Fading

Small-scale fading is classified along **two independent dimensions**:
1. **Time Dispersion** (Delay Spread $\sigma_\tau$ vs. Symbol Period $T_s$, or $B_c$ vs. Signal Bandwidth $B_s$).
2. **Time Variation** (Coherence Time $T_c$ vs. Symbol Period $T_s$, or Doppler Spread $B_D$ vs. $B_s$).

### 6.1 Fading Due to Multipath Time Delay Spread

| Type | Condition (Time Domain) | Condition (Frequency Domain) | Physical Effect |
| :--- | :--- | :--- | :--- |
| **Flat Fading** (Frequency-Nonselective) | $T_s \gg \sigma_\tau$ | $B_s \ll B_c$ | All frequency components undergo the same gain/phase; **no ISI**, only amplitude fluctuation (Rayleigh/Rician fading). |
| **Frequency-Selective Fading** | $T_s < \sigma_\tau$ | $B_s > B_c$ | Different frequencies experience different gains/phases; severe **Inter-Symbol Interference (ISI)**; requires equalization/OFDM. |

### 6.2 Fading Due to Doppler Spread

| Type | Condition (Time Domain) | Condition (Frequency Domain) | Physical Effect |
| :--- | :--- | :--- | :--- |
| **Fast Fading** | $T_s > T_c$ | $B_s < B_D$ | Channel impulse response changes **within a single symbol period**; causes pulse distortion and synchronization difficulty. |
| **Slow Fading** | $T_s \ll T_c$ | $B_s \gg B_D$ | Channel remains constant over many symbols; easy channel estimation, but deep fades last longer. |

### 6.3 Summary Classification Matrix

```
                     Time Dispersion (Delay Spread)
                 Bs << Bc (Ts >> sigma_tau)    Bs > Bc (Ts < sigma_tau)
                 --------------------------    ------------------------
Doppler  Ts << Tc |   Flat, Slow Fading      |  Freq-Selective, Slow   |
Spread   Ts > Tc  |   Flat, Fast Fading      |  Freq-Selective, Fast   |
```

> **Note:** In practice, most high-rate cellular systems (e.g., 4G/5G) experience **Frequency-Selective, Slow Fading** at moderate speeds, and mitigate frequency selectivity using **OFDM** (splitting a wideband signal into many narrowband flat-fading subcarriers).

---

## 7. Solved Numerical: Multipath Channel Classification

**Problem:** A mobile terminal moves at $v = 72\text{ km/h}$ communicating at $f_c = 1.8\text{ GHz}$ with symbol rate $R_s = 100\text{ ksymbols/s}$ ($B_s \approx 100\text{ kHz}$). The channel has an RMS delay spread $\sigma_\tau = 2\text{ }\mu\text{s}$. Classify the channel.

**Solution:**
1. **Symbol Duration:**  
   $$T_s = \frac{1}{R_s} = \frac{1}{100 \times 10^3} = 10\text{ }\mu\text{s}$$
2. **Coherence Bandwidth (50% correlation):**  
   $$B_c \approx \frac{1}{5\,\sigma_\tau} = \frac{1}{5 \times 2 \times 10^{-6}} = 100\text{ kHz}$$
   For 90% correlation, $B_c \approx \frac{1}{50\,\sigma_\tau} = 10\text{ kHz}$.  
   Since $T_s = 10\text{ }\mu\text{s}$ is only $5\sigma_\tau$ (not $\gg \sigma_\tau$, and $B_s = 100\text{ kHz} \ge B_c$), the channel exhibits **Frequency-Selective Fading** (borderline/mild ISI; rule of thumb requires $T_s \ge 10\sigma_\tau$ for flat fading).
3. **Maximum Doppler Shift:**  
   $$v = 72\text{ km/h} = 20\text{ m/s}, \quad \lambda = \frac{3 \times 10^8}{1.8 \times 10^9} = 0.1667\text{ m}$$
   $$f_m = \frac{v}{\lambda} = \frac{20}{0.1667} = 120\text{ Hz}$$
4. **Coherence Time:**  
   $$T_c \approx \frac{0.423}{f_m} = \frac{0.423}{120} \approx 3.525\text{ ms}$$
   Since $T_s = 10\text{ }\mu\text{s} \ll T_c = 3.525\text{ ms}$ (and $B_s = 100\text{ kHz} \gg B_D = 120\text{ Hz}$), the channel experiences **Slow Fading**.
5. **Final Classification:** **Frequency-Selective, Slow Fading** channel.

---

## 8. Important RTU Exam Questions (Unit 1)

1. **Derive the Friis Free Space propagation equation and express Free Space Path Loss in dB.**
2. **Explain the Two-Ray Ground Reflection model. Derive the received power for large $T$-$R$ separation and define the crossover distance $d_c$.**
3. **What is a Link Budget? Explain all terms involved (EIRP, path loss, fade margin, receiver sensitivity, noise figure) with a neat example.**
4. **Define mean excess delay, RMS delay spread, coherence bandwidth, Doppler spread, and coherence time.**
5. **Distinguish clearly between (a) Flat fading vs. Frequency-selective fading, and (b) Fast fading vs. Slow fading, stating their time-domain and frequency-domain conditions.**
