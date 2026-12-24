---
title: "Unit 1: Introduction to Wireless Communication"
subject: "WC"
semester: 5
year: 3
unitNumber: 1
description: "Course objectives, scope, and outcomes of Wireless Communication, evolution of wireless generations (1G to 5G), wired vs. wireless systems, electromagnetic spectrum, duplexing (FDD/TDD), and key challenges."
topics:
  - "Course Objective, Scope & Outcomes"
  - "Evolution of Wireless Generations (1G–5G)"
  - "Wireless Communication System Architecture"
  - "Electromagnetic Spectrum & Frequency Bands"
  - "Wired vs. Wireless Communication"
  - "Duplexing Techniques (FDD & TDD)"
  - "Key Challenges & Applications"
status: "published"
updatedAt: "2026-12-24"
---

# Unit 1: Introduction to Wireless Communication

> **RTU Syllabus (`5IT5-11` — Credit: 2, 2L+0T+0P):**  
> *Introduction: Objective, scope and outcome of the course.*

---

## 1. Course Objective, Scope & Outcomes

### 1.1 Course Objectives
The primary objectives of **Wireless Communication (`5IT5-11`)** are to:
1. **Understand Radio Propagation:** Analyze how electromagnetic waves propagate through free space and complex terrestrial environments (reflection, diffraction, scattering) leading to large-scale path loss and small-scale fading.
2. **Model Wireless Channels:** Characterize time-varying multipath channels using parameters such as delay spread, coherence bandwidth, Doppler spread, and coherence time.
3. **Design Cellular Networks:** Apply cellular concepts—frequency reuse, cell splitting, sectoring, handoff, and trunking efficiency—to maximize capacity over limited radio spectrum.
4. **Evaluate Modulation & Signaling:** Analyze digital modulation performance (BER/SER) over AWGN and fading channels.
5. **Mitigate Channel Impairments:** Apply equalization, diversity (spatial, frequency, time), spread spectrum, and OFDM/RAKE receiver techniques to combat inter-symbol interference (ISI) and deep fades.
6. **Leverage Multiple Antennas (MIMO):** Understand spatial diversity, beamforming, and spatial multiplexing gains in modern wireless standards.

### 1.2 Course Scope
The course bridges physical-layer signal propagation and system-level cellular engineering across five core pillars:
- **Physical Channel Modeling (Unit 2):** Free-space and two-ray path loss models, link budget design, flat vs. frequency-selective fading, fast vs. slow fading.
- **Cellular System Architecture (Unit 3):** Cellular geometry, co-channel/adjacent-channel interference, Erlang capacity, and mobility management.
- **Digital Signaling over Fading Channels (Unit 4):** Performance degradation in Rayleigh/Rician fading compared to AWGN.
- **Multipath Mitigation (Unit 5):** Equalizers, diversity combining (MRC, EGC, SC), spread spectrum (DSSS/FHSS), and OFDM.
- **Multiple-Antenna Systems (Unit 6):** SIMO, MISO, MIMO capacity, diversity-multiplexing trade-off, and space-time coding.

### 1.3 Course Outcomes (COs)
After completing this course, a student will be able to:
- **CO1:** Compute large-scale path loss and design wireless link budgets for given transmitter, receiver, and channel parameters.
- **CO2:** Classify wireless channels (flat vs. frequency-selective, slow vs. fast) from delay spread and Doppler spread metrics.
- **CO3:** Design cellular layouts meeting target Signal-to-Interference Ratios (SIR) and Grade of Service (GoS) using Erlang-B/C models.
- **CO4:** Evaluate bit-error-rate performance of digital modulation schemes in fading environments.
- **CO5:** Select and analyze multipath mitigation and MIMO techniques to achieve reliable high-data-rate wireless links.

---

## 2. Wireless Communication System Architecture

A **wireless communication system** transfers information between two or more points without physical conductors by radiating electromagnetic (EM) waves through an unguided medium (air, vacuum, or water).

```
[Information] -> [Source Encoder] -> [Channel Encoder] -> [Modulator] -> [RF Front-End / PA] -> (Antenna)
                                                                                                    |
                                                                                          Wireless Channel
                                                                                     (Path Loss, Multipath, Noise)
                                                                                                    |
[Destination] <- [Source Decoder] <- [Channel Decoder] <- [Demodulator] <- [RF Front-End / LNA] <- (Antenna)
```

### Core Functional Blocks
1. **Source Encoder / Decoder:** Compresses data (e.g., speech, video) to remove redundancy and save bandwidth.
2. **Channel Encoder / Decoder:** Adds controlled redundancy (e.g., Convolutional, Turbo, LDPC, Polar codes) for Forward Error Correction (FEC) against channel noise and fading.
3. **Modulator / Demodulator:** Maps digital bits onto a high-frequency carrier wave via amplitude, frequency, or phase variations (e.g., BPSK, QPSK, 16-QAM, 64-QAM, OFDM).
4. **RF Front-End:**
   - **Transmitter:** Up-converts baseband signal to RF carrier frequency $f_c$ and amplifies it using a **Power Amplifier (PA)**.
   - **Receiver:** Captures weak RF signal via antenna, amplifies it with minimal added noise using a **Low-Noise Amplifier (LNA)**, and down-converts to baseband.
5. **Antennas:** Transducers converting guided electrical currents into radiated EM waves (and vice versa). Antenna physical size is typically comparable to the wavelength $\lambda = c / f_c$.

---

## 3. Wired vs. Wireless Communication

| Feature | Wired Communication | Wireless Communication |
| :--- | :--- | :--- |
| **Transmission Medium** | Guided (Twisted pair, Coaxial, Optical Fiber) | Unguided (Free space / Atmosphere) |
| **Channel Behavior** | Time-invariant, predictable attenuation | Time-varying, stochastic (multipath fading, shadowing) |
| **Interference** | Minimal (shielded cables, isolated fibers) | High (Co-channel, Adjacent-channel, ISM band noise) |
| **Bandwidth / Spectrum** | Very high (Gbps–Tbps in fiber), private medium | Scarce, strictly regulated, shared among users |
| **Mobility** | Static / Tethered | High mobility (roaming, handoff supported) |
| **Installation Cost** | High infrastructure cost (trenching, cabling) | Lower deployment cost for wide/rural coverage |
| **Security & Privacy** | Physically secure (requires physical tap) | Broadcast nature; vulnerable to eavesdropping & jamming |
| **Power Constraints** | Usually mains-powered | Battery-powered mobile devices (strict energy limits) |

---

## 4. Electromagnetic Spectrum & Frequency Bands

The radio frequency (RF) spectrum spans roughly from $3\text{ kHz}$ to $300\text{ GHz}$. Wavelength $\lambda$ and carrier frequency $f_c$ are related by:

$$\lambda = \frac{c}{f_c}$$

where $c \approx 3 \times 10^8\text{ m/s}$ is the speed of light in vacuum.

### Major Frequency Bands Used in Wireless Systems

| Band | Frequency Range | Wavelength | Typical Applications |
| :--- | :--- | :--- | :--- |
| **VLF / LF / MF** | $3\text{ kHz} - 3\text{ MHz}$ | $100\text{ km} - 100\text{ m}$ | Maritime navigation, AM radio broadcasting |
| **HF (Shortwave)** | $3 - 30\text{ MHz}$ | $100 - 10\text{ m}$ | Long-range skywave (ionospheric) communication, amateur radio |
| **VHF** | $30 - 300\text{ MHz}$ | $10 - 1\text{ m}$ | FM radio ($88 - 108\text{ MHz}$), VHF TV, air traffic control |
| **UHF** | $300\text{ MHz} - 3\text{ GHz}$ | $1\text{ m} - 10\text{ cm}$ | Cellular (2G/3G/4G/5G sub-6), Wi-Fi ($2.4\text{ GHz}$), Bluetooth, GPS ($1.575\text{ GHz}$) |
| **SHF** | $3 - 30\text{ GHz}$ | $10\text{ cm} - 1\text{ cm}$ | Wi-Fi ($5/6\text{ GHz}$), Satellite (C, X, Ku, Ka bands), 5G mid-band & lower mmWave |
| **EHF (mmWave)** | $30 - 300\text{ GHz}$ | $10\text{ mm} - 1\text{ mm}$ | 5G mmWave ($24 - 71\text{ GHz}$), automotive radar ($77\text{ GHz}$), point-to-point backhaul |

> **Spectrum Allocation Trade-off:**  
> - **Lower frequencies** (e.g., $700 - 900\text{ MHz}$) have better wall penetration and wider coverage, but narrower available bandwidth.  
> - **Higher frequencies** (e.g., $28\text{ GHz}$ mmWave) offer huge contiguous bandwidths for multi-Gbps speeds, but suffer severe path loss, atmospheric absorption, and blockage by obstacles.

---

## 5. Evolution of Wireless Generations (1G to 5G)

| Generation | Era | Key Technology / Multiple Access | Primary Services | Typical Peak Data Rate |
| :--- | :--- | :--- | :--- | :--- |
| **1G** | 1980s | Analog FM, FDMA (AMPS, NMT, TACS) | Analog voice only | N/A (analog) |
| **2G** | 1990s | Digital TDMA / CDMA (GSM, IS-95, GPRS/EDGE) | Digital voice, SMS, basic packet data | $9.6\text{ kbps} - 384\text{ kbps}$ |
| **3G** | 2000s | WCDMA, CDMA2000, HSPA | Voice + mobile broadband, video calling | $2\text{ Mbps} - 42\text{ Mbps}$ |
| **4G (LTE)** | 2010s | OFDMA (downlink), SC-FDMA (uplink), MIMO, All-IP | High-speed mobile internet, HD streaming, VoLTE | $100\text{ Mbps} - 1\text{ Gbps}$ |
| **5G (NR)** | 2020s | Massive MIMO, mmWave, Beamforming, Network Slicing | eMBB (ultra-fast data), URLLC (low latency $< 1\text{ ms}$), mMTC (IoT) | $10 - 20\text{ Gbps}$ |

---

## 6. Duplexing Techniques: FDD vs. TDD

Two-way (full-duplex) wireless communication requires separating the **Uplink** (mobile to base station) and **Downlink** (base station to mobile) transmissions so a node's strong transmitter does not saturate its own sensitive receiver.

1. **Frequency Division Duplexing (FDD):**
   - Uses **two separate frequency bands**: $f_{\text{UL}}$ for uplink and $f_{\text{DL}}$ for downlink, separated by a **guard band**.
   - Both directions transmit **simultaneously** (continuous transmission).
   - **Pros:** Low latency, symmetric capacity, well-suited for voice and macro-cellular coverage.
   - **Cons:** Requires paired spectrum; inflexible if traffic is asymmetric (e.g., heavy web/video downloading).

2. **Time Division Duplexing (TDD):**
   - Uses a **single frequency channel** shared by uplink and downlink in **alternating time slots**, separated by a **guard period**.
   - **Pros:** Uses unpaired spectrum; can dynamically adjust UL/DL time-slot ratio for asymmetric traffic; enables **channel reciprocity** (downlink channel estimated directly from uplink pilots, crucial for Massive MIMO).
   - **Cons:** Requires strict network-wide time synchronization; slightly higher latency due to switching.

---

## 7. Key Challenges & Applications

### 7.1 Major Technical Challenges
- **Path Loss & Shadowing:** Signal power decays rapidly with distance $d$ (typically $\propto d^{-n}$, where path loss exponent $n \in [2, 6]$) and is attenuated by buildings/terrain.
- **Multipath Fading:** Multiple reflected/scattered copies of the transmitted signal arrive at different delays and phases, causing constructive or destructive interference (deep fades) and **Inter-Symbol Interference (ISI)**.
- **Doppler Shift:** Relative motion at speed $v$ causes a carrier frequency shift $f_d = \frac{v}{\lambda} \cos\theta$, leading to time-selective fading and carrier synchronization errors.
- **Interference:** Shared spectrum introduces **Co-Channel Interference (CCI)** from neighboring cells reusing the same frequency and **Adjacent Channel Interference (ACI)** from imperfect filtering.
- **Limited Spectrum & Energy:** Radio spectrum is finite and expensive, while mobile handsets and IoT sensors operate on strict battery budgets.

### 7.2 Applications of Wireless Communication
- **Cellular Mobile Networks:** 4G LTE and 5G NR voice/data connectivity.
- **Wireless Local & Personal Area Networks:** Wi-Fi (IEEE 802.11), Bluetooth (IEEE 802.15.1), Zigbee (IEEE 802.15.4).
- **Satellite & Navigation Systems:** GPS/NavIC, Starlink LEO broadband, DTH television.
- **IoT & Smart Infrastructure:** LoRaWAN, NB-IoT, smart grids, V2X (Vehicle-to-Everything) autonomous driving.

---

## 8. Important RTU Exam Questions (Unit 1)

1. **Explain the block diagram of a digital wireless communication system and the function of each block.**
2. **Compare wired and wireless communication systems with respect to channel characteristics, bandwidth, mobility, and security.**
3. **Trace the evolution of cellular wireless networks from 1G to 5G, highlighting access technologies and data rates.**
4. **Differentiate between FDD and TDD duplexing techniques. Why is TDD preferred in Massive MIMO systems?**
5. **What are the major propagation and system-level challenges in wireless communication? Briefly define multipath fading and Doppler spread.**
