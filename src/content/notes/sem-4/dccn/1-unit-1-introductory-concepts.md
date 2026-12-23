---
title: "Unit 1: Introductory Concepts & Physical Layer"
subject: "DCCN"
semester: 4
year: 2
unitNumber: 1
description: "Complete RTU 4th Sem (4CS4-07) DCCN Unit 1 notes: Network Hardware & Software, Topologies, Protocols & Standards, OSI & TCP/IP Models, Analog & Digital Signals, Signal Transmission, Data Rate Limits (Nyquist & Shannon), Performance Measures, Line Coding, Digital Modulation, and Transmission Media."
topics:
  - "Network Hardware & Software"
  - "Topologies"
  - "OSI & TCP/IP Models"
  - "Signals & Impairments"
  - "Nyquist & Shannon Data Rate Limits"
  - "Line Coding & Digital Modulation"
  - "Transmission Media & Multiplexing"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Network Hardware and Network Software

### Network Hardware
Computer networks are classified by **transmission technology** and **geographic scale**:
- **Transmission Technology**:
  - *Broadcast Links*: Single shared communication channel; packets sent by one machine are received by all others (e.g., Wi-Fi, Ethernet bus).
  - *Point-to-Point Links*: Direct connections between pairs of individual machines (e.g., leased lines, router-to-router links).
- **Scale**:
  - **PAN (Personal Area Network)**: $\sim 1–10\text{ m}$ (Bluetooth, USB).
  - **LAN (Local Area Network)**: $\sim 10\text{ m}–1\text{ km}$ (Room, building, campus; high speed, low error rate).
  - **MAN (Metropolitan Area Network)**: $\sim 10\text{ km}$ (City-wide cable/fiber networks).
  - **WAN (Wide Area Network)**: $\sim 100–1000+\text{ km}$ (Country/continent; connects LANs via routers and ISP backbones).

### Network Software
Modern networks are structured as a **hierarchy of layers (protocol stack)** to reduce complexity:
- **Protocol**: A set of rules governing communication between peer entities at the **same layer** on different machines.
- **Interface**: Defines primitive operations and services that a lower layer offers to the upper layer on the **same machine**.
- **Services**:
  - *Connection-Oriented* (e.g., TCP): Setup $\to$ Data Transfer $\to$ Teardown; reliable, ordered.
  - *Connectionless* (e.g., UDP): Each packet carries full destination address and is routed independently; fast, best-effort.

---

## 2. Network Topologies

**Topology** defines the physical or logical arrangement of nodes and links in a network:

| Topology | Structure | Links ($n$ nodes) | Pros | Cons |
| :--- | :--- | :--- | :--- | :--- |
| **Mesh** | Every node connects to every other node | $\frac{n(n-1)}{2}$ | Highest fault tolerance, private links, no congestion | Very expensive cabling & I/O ports |
| **Star** | All nodes connect to a central Hub/Switch | $n$ | Easy to install/troubleshoot; one link failure doesn't stop others | Central switch is a single point of failure |
| **Bus** | All nodes tap into a single backbone cable | $1$ backbone | Low cost, simple for small LANs | Backbone break brings down entire network; collisions |
| **Ring** | Each node connects to two neighbors in a loop | $n$ | Uniform access (token passing) | Single break disrupts ring (unless dual-ring) |
| **Hybrid** | Combination of two or more topologies (e.g., Star-Bus) | Varies | Scalable & flexible for large enterprises | Complex design |

---

## 3. Protocols, Standards, OSI Model & TCP/IP Model

### Protocols and Standards
- **Key Elements of a Protocol**: **Syntax** (format of data), **Semantics** (meaning of bits/control), and **Timing** (when & how fast data is sent).
- **Standards**: *De facto* (adopted by widespread use, e.g., HTTP) vs. *De jure* (legislated by bodies like **ISO, IEEE, IETF, ITU-T**).

### OSI Reference Model (7 Layers)
1. **Physical Layer** *(Bits)*: Transmits raw bitstreams over physical media; defines voltages, bit rate, cables, and connectors.
2. **Data Link Layer** *(Frames)*: Framing, physical addressing (**MAC**), error detection/correction, flow control, and media access control.
3. **Network Layer** *(Packets)*: Logical addressing (**IP**), routing packets from source to destination across multiple networks.
4. **Transport Layer** *(Segments)*: Process-to-process delivery (**Port numbers**), segmentation/reassembly, reliability, flow & congestion control (**TCP/UDP**).
5. **Session Layer**: Establishes, manages, and terminates sessions; dialog control and checkpointing.
6. **Presentation Layer**: Data translation, character encoding (UTF-8), compression, and encryption/decryption.
7. **Application Layer**: Network services directly used by applications (**HTTP, DNS, SMTP, FTP**).

### TCP/IP Model vs. OSI Model
The **TCP/IP (DoD) Model** has 4 layers: **Link (Network Access)**, **Internet**, **Transport**, and **Application**.

| Feature | OSI Model | TCP/IP Model |
| :--- | :--- | :--- |
| **Number of Layers** | 7 Layers | 4 Layers (or 5 in textbook hybrid) |
| **Origin** | Theoretical reference model (ISO) | Practical protocols built first (ARPANET) |
| **Session & Presentation** | Separate layers (5 & 6) | Merged into Application layer |
| **Network Layer** | Supports connection-oriented & connectionless | Connectionless only (IP) |

---

## 4. Physical Layer: Signals & Signal Transmission

### Digital vs. Analog Signals & Periodic Analog Signals
- **Analog Signal**: Continuous in time and amplitude (e.g., human voice).
- **Digital Signal**: Discrete amplitude levels (e.g., binary `0` and `1`).
- **Periodic Analog Signal (Sine Wave)**: $s(t) = A \sin(2\pi f t + \phi)$ characterized by **Peak Amplitude ($A$)**, **Frequency ($f = 1/T$)**, and **Phase ($\phi$)**.
  - **Bandwidth**: Range of frequencies contained in a composite signal: $B = f_{\max} - f_{\min}$.

### Signal Transmission & Digital Data Transmission
- **Digital-to-Digital / Baseband Transmission**: Sends digital signals directly over a channel without modulating a high-frequency carrier.
- **Broadband Transmission**: Modulates digital data onto an analog carrier for bandpass channels.
- **Serial vs. Parallel**: *Parallel* sends $n$ bits simultaneously over $n$ wires (fast, short distance); *Serial* sends 1 bit at a time over 1 wire (**Asynchronous** with start/stop bits, or **Synchronous** with a shared clock).

### Transmission Impairments
1. **Attenuation**: Loss of signal energy over distance, measured in decibels: $\text{dB} = 10\log_{10}(P_2/P_1)$. Compensated using amplifiers/repeaters.
2. **Distortion**: Different frequency components travel at different speeds (delay distortion), changing the pulse shape.
3. **Noise**: Thermal noise, induced noise, crosstalk, and impulse noise corrupting the signal.

---

## 5. Limitations of Data Rate & Performance Measures

### Data Rate Limits
1. **Nyquist Bit Rate (Noiseless Channel)**: Maximum bit rate for bandwidth $B$ and $L$ signal levels:
   $$C = 2 B \log_2 L\text{ bps}$$
2. **Shannon Capacity (Noisy Channel)**: Theoretical upper limit in the presence of AWGN with signal-to-noise ratio $\text{SNR} = P_S / P_N$:
   $$C = B \log_2(1 + \text{SNR})\text{ bps}$$

### Performance Measures
- **Bandwidth**: Maximum theoretical capacity in Hz or bps.
- **Throughput**: Actual data rate achieved in practice ($\le$ Bandwidth).
- **Latency (Delay)**: Total time for a message to travel from source to destination:
  $$\text{Latency} = \text{Propagation Time} + \text{Transmission Time} + \text{Queuing Time} + \text{Processing Delay}$$
  where $\text{Propagation} = \frac{\text{Distance}}{\text{Speed}}$ and $\text{Transmission} = \frac{\text{Message Size}}{\text{Bandwidth}}$.
- **Bandwidth–Delay Product**: $\text{Bandwidth} \times \text{Propagation Delay}$ (number of bits currently "in flight" on the link).
- **Jitter**: Variation in packet arrival times.

---

## 6. Line Coding & Digital Modulation

### Line Coding (Digital-to-Digital Conversion)
- **Unipolar NRZ**: `1` $\to +V$, `0` $\to 0$ (high DC component, poor sync).
- **Polar NRZ-L / NRZ-I**: Uses $+V$ and $-V$ (NRZ-I inverts on `1`).
- **Polar RZ**: Returns to $0$ at mid-bit ($T_b/2$); better clock sync, double bandwidth.
- **Bipolar AMI**: `0` $\to 0$, `1` alternates $\pm V$ (zero DC component).
- **Manchester / Differential Manchester**: Mid-bit transition on every bit (self-clocking, zero DC; used in Ethernet).

### Digital Modulation (Digital-to-Analog Conversion)
- **ASK (Amplitude Shift Keying)**: Varies carrier amplitude for `1` vs `0`.
- **FSK (Frequency Shift Keying)**: Uses two carrier frequencies $f_1, f_2$.
- **PSK (Phase Shift Keying)**: Shifts carrier phase (e.g., BPSK $0^\circ/180^\circ$, QPSK 4 phases).
- **QAM (Quadrature Amplitude Modulation)**: Combines ASK + PSK for high bit rates.

---

## 7. Transmission Media & Digital Transmission System

### Guided (Wired) Media
1. **Twisted-Pair Cable (UTP / STP)**: Two insulated copper wires twisted to cancel electromagnetic interference (crosstalk); standard for Ethernet LANs (Cat5e, Cat6).
2. **Coaxial Cable**: Central copper core, insulator, braided shield, outer jacket; higher bandwidth than UTP (cable TV/broadband).
3. **Fiber-Optic Cable**: Transmits light pulses via **total internal reflection** in a glass core/cladding; immune to EMI, huge bandwidth, longest distance (*Single-mode* vs. *Multi-mode*).

### Unguided (Wireless) Media
- **Radio Waves** ($3\text{ kHz}–1\text{ GHz}$, omnidirectional, penetrates walls — Wi-Fi, FM).
- **Microwaves** ($1–300\text{ GHz}$, directional line-of-sight — satellite, cellular backhaul).
- **Infrared** ($300\text{ GHz}–400\text{ THz}$, short-range line-of-sight, blocked by walls).

### Digital Transmission System (Multiplexing & Switching)
- **Multiplexing**: Sharing one physical link among multiple signals via **FDM** (frequency slots), **WDM** (optical wavelengths), or **TDM** (time slots).
- **Switching**: **Circuit Switching** (dedicated path reserved before data transfer, e.g., PSTN) vs. **Packet Switching** (data split into packets routed independently, e.g., Internet).

---

## 8. RTU Exam Important Questions (Unit 1)

1. Compare **LAN, MAN, and WAN** and explain **Mesh, Star, Bus, and Ring** topologies.
2. Draw and explain the **7 layers of the OSI Reference Model**. Compare **OSI vs. TCP/IP**.
3. State and solve numericals using **Nyquist Bit Rate** and **Shannon Channel Capacity** formulas.
4. Explain **Transmission Impairments** (Attenuation, Distortion, Noise) and **Performance Measures** (Throughput, Latency, Jitter).
5. Sketch **NRZ, RZ, AMI, and Manchester** line coding for a given binary sequence.
6. Compare **Twisted Pair, Coaxial, and Fiber-Optic** cables, and **Circuit Switching vs. Packet Switching**.
