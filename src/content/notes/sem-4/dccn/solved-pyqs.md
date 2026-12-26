---
title: "Solved PYQs"
subject: "DCCN"
semester: 4
year: 2
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Data Communication and Computer Networks (RTU Semester 4 — 4AID4-07, Code 4E1307) for April–May 2026, 2025, and 2024."
topics:
  - "OSI & TCP/IP Models, Topologies, Line Coding & Guided Media"
  - "Error Detection & Correction (Checksum, CRC, FEC) and ARQ Protocols"
  - "MAC Protocols (ALOHA, CSMA/CD, CSMA/CA)"
  - "IPv4/IPv6 Addressing, Subnetting, ARP, RARP & RIP"
  - "Transport Layer (TCP, UDP, Congestion Control, Leaky/Token Bucket)"
  - "Application Layer (HTTP, DNS, SMTP, FTP, WWW)"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 4 Data Communication and Computer Networks** (`4AID4-07`, Paper Code `4E1307`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. IV-Sem (Main/Back) Exam April–May 2026 (`4E1307`)

- **Course / Subject:** `4AID4-07` Data Communication and Computer Networks (`CS, IT, AID, CAI, CCS, CDS, CIT, CSR`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Differentiate Analog and Digital signal.
**Answer:**  
- **Analog Signal:** Continuous in both time and amplitude, taking infinitely many values within a range (e.g., sine wave, voice).
- **Digital Signal:** Discrete in time and amplitude, representing binary data using finite discrete voltage levels (`0` and `1`).

---

#### Q.2 What is peer-to-peer process?
**Answer:**  
**Peer-to-peer processes** are corresponding entities at the **same layer** on two communicating devices (e.g., Transport layer on host A and Transport layer on host B) that communicate logically using a shared protocol.

---

#### Q.3 Define piggybacking.
**Answer:**  
**Piggybacking** is a technique in bidirectional data communication where an acknowledgment (ACK) for a received frame is attached to an outgoing data frame instead of sending a separate ACK frame, saving bandwidth.

---

#### Q.4 Differentiate between single bit error and burst bit error.
**Answer:**  
- **Single-Bit Error:** Only **1 bit** of a given data unit (byte/frame) is altered from `0` to `1` or `1` to `0`.
- **Burst Error:** **2 or more bits** in the data unit are altered, not necessarily consecutively, measured from the first corrupted bit to the last.

---

#### Q.5 What is Jitter?
**Answer:**  
**Jitter** is the variation in packet arrival times (delay variation) across a network. High jitter degrades real-time applications such as VoIP and video streaming.

---

#### Q.6 What is the use of RJ-45 connector?
**Answer:**  
An **RJ-45 (Registered Jack 45)** is an 8-pin modular connector used to terminate **twisted-pair Ethernet cables** (Cat5e/Cat6) to connect computers, switches, and routers in wired LANs.

---

#### Q.7 Write uses of Leaky Bucket Algorithm.
**Answer:**  
The **Leaky Bucket algorithm** is used in network traffic management for:
1. **Traffic Shaping:** Smooths bursty traffic into a steady, constant-rate output stream.
2. **Congestion Control:** Prevents sudden bursts from overwhelming downstream routers and links.

---

#### Q.8 Write any two differences between UDP and TCP.
**Answer:**  
1. **Connection:** TCP is **connection-oriented** (3-way handshake); UDP is **connectionless**.
2. **Reliability:** TCP guarantees reliable, ordered delivery with ACKs and retransmissions; UDP provides best-effort, unreliable delivery with lower overhead.

---

#### Q.9 Differentiate gateway and routers.
**Answer:**  
- **Router:** Operates at the **Network Layer (Layer 3)** to forward IP packets between networks using the same protocol family.
- **Gateway:** Operates up to the **Application Layer (Layer 7)** as a protocol converter connecting networks with completely different architectures/protocols.

---

#### Q.10 Write use of checksum to find errors in data packets.
**Answer:**  
The **checksum** detects data corruption during transmission: the sender sums fixed-size data words using 1's complement arithmetic and sends the complemented sum; the receiver recomputes the sum including the checksum and accepts the packet only if the result is all `1`s (complement `0`).

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain OSI reference model with suitable diagram.
**Answer:**  
The **OSI (Open Systems Interconnection)** model (ISO standard) divides network communication into **7 layered abstractions**:

```text
  +---------------------------------------+
  | 7. Application Layer (HTTP, SMTP, DNS)|  <- User/App interface
  +---------------------------------------+
  | 6. Presentation Layer (Encrypt/Comp.) |  <- Syntax & semantics
  +---------------------------------------+
  | 5. Session Layer (Dialog/Sync)        |  <- Session management
  +---------------------------------------+
  | 4. Transport Layer (TCP, UDP)         |  <- Process-to-process delivery
  +---------------------------------------+
  | 3. Network Layer (IP, Routing)        |  <- Logical addressing & routing
  +---------------------------------------+
  | 2. Data Link Layer (MAC, Framing)     |  <- Node-to-node framing & error ctrl
  +---------------------------------------+
  | 1. Physical Layer (Bits, Signals)     |  <- Raw bit transmission on medium
  +---------------------------------------+
```

- **Layers 1–3 (Lower/Media Layers):** Handle physical transmission, framing, and routing across networks.
- **Layer 4 (Transport):** Bridges network and user layers with end-to-end reliability and flow control.
- **Layers 5–7 (Upper/Host Layers):** Manage sessions, data formatting/encryption, and user applications.

---

#### Q.2 What is topology? Explain types of topologies with suitable diagram.
**Answer:**  
**Network topology** is the physical or logical geometric arrangement of nodes and links in a computer network.

1. **Bus Topology:** All nodes share a single backbone cable. Simple and cheap, but a backbone break halts the whole network.
2. **Star Topology:** All nodes connect to a central hub/switch. Easy to manage and fault-tolerant per link, but the central hub is a single point of failure.
3. **Ring Topology:** Each node connects to two neighbors forming a closed loop; tokens circulate to grant transmission rights.
4. **Mesh Topology:** Every node has dedicated point-to-point links to every other node (full mesh: $n(n-1)/2$ links). Highest reliability, highest cabling cost.
5. **Tree / Hybrid Topology:** Hierarchical combination of star and bus topologies used in enterprise networks.

```text
  Star:      N1          Ring:   N1 --- N2        Bus:  N1   N2   N3
              |                  |      |               |    |    |
        N4--[Hub]--N2            N4 --- N3           ================
              |
             N3
```

---

#### Q.3 Describe selective repeat ARQ with example.
**Answer:**  
**Selective Repeat ARQ** is a sliding-window error-control protocol in which **only the corrupted or lost frames are retransmitted**, while subsequent valid out-of-order frames are buffered at the receiver.

- **Window Sizes:** Both sender and receiver maintain equal window sizes $W_s = W_r \le 2^{m-1}$ (where $m$ is sequence number bits).
- **Example (Window size = 4):**
  1. Sender transmits Frames `0, 1, 2, 3`.
  2. Frame `1` is lost; Frames `0, 2, 3` arrive safely.
  3. Receiver delivers Frame `0`, **buffers** Frames `2` and `3`, and sends **`NAK 1`** (Negative Acknowledgment for Frame 1).
  4. Sender retransmits **only Frame `1`**.
  5. Upon receiving Frame `1`, the receiver delivers `1, 2, 3` in order to the upper layer and advances the window.

---

#### Q.4 Explain ARP and RARP address mapping protocols.
**Answer:**  
1. **ARP (Address Resolution Protocol):**  
   Maps a known **32-bit IPv4 logical address** to an unknown **48-bit MAC (physical) address** within a LAN.
   - *Working:* Host A broadcasts an **ARP Request** (`"Who has IP X?"`). Host B with IP X responds with a unicast **ARP Reply** containing its MAC address. Host A caches this in its ARP table.
2. **RARP (Reverse Address Resolution Protocol):**  
   Maps a known **48-bit MAC address** to an unknown **IPv4 address** (used historically by diskless workstations at boot).
   - *Working:* Client broadcasts a **RARP Request** with its MAC address; a RARP server replies with the assigned IP address. *(Largely superseded by BOOTP and DHCP.)*

---

#### Q.5 Consider the delay of pure ALOHA versus slotted ALOHA at low load. Which one is less? Explain your answer.
**Answer:**  
At **low load** (very few collisions), **Pure ALOHA has less delay** than Slotted ALOHA.

**Explanation:**
- In **Pure ALOHA**, a station transmits **immediately** whenever a frame is ready, so average waiting delay at near-zero load is **$0$**.
- In **Slotted ALOHA**, a station **must wait until the beginning of the next time slot** even if the channel is completely idle. Since frames arrive randomly within a slot of duration $T_{\text{slot}}$, the average waiting time before transmission is **$T_{\text{slot}} / 2$**.
- Therefore, at very low traffic, Pure ALOHA achieves lower latency (even though Slotted ALOHA has double the maximum throughput, $36.8\%$ vs. $18.4\%$).

---

#### Q.6 Write short note on: (a) CSMA/CD, (b) Architecture of WWW.
**Answer:**

**(a) CSMA/CD (Carrier Sense Multiple Access with Collision Detection):**  
Used in wired IEEE 802.3 Ethernet LANs:
1. **Carrier Sense:** Station listens to the medium before transmitting.
2. **Multiple Access:** Multiple stations share the common bus.
3. **Collision Detection:** While transmitting, the station monitors the channel; if a collision is detected, it stops immediately, sends a **jam signal**, and waits a random time using **Binary Exponential Backoff** before retrying.

**(b) Architecture of WWW (World Wide Web):**  
Follows a **distributed client–server architecture**:
- **Web Client (Browser):** Renders HTML/CSS/JS and sends HTTP/HTTPS requests using URLs.
- **Web Server:** Hosts resources/documents and returns HTTP responses (e.g., Apache, Nginx).
- **DNS:** Resolves domain names to server IP addresses.
- **Core Standards:** **URL** (Uniform Resource Locator), **HTTP/HTTPS** (transfer protocol), and **HTML** (document representation).

---

#### Q.7 What is guided transmission media? Explain Coaxial cable.
**Answer:**  
**Guided transmission media** use a physical solid conductor or waveguide (copper or glass fiber) to direct electromagnetic signals along a specific path from sender to receiver (e.g., twisted pair, coaxial cable, optical fiber).

**Coaxial Cable:**
- **Structure (inside out):** Central copper core $\to$ insulating dielectric layer $\to$ braided metallic mesh shield (blocks EMI) $\to$ outer protective plastic jacket.
- **Properties:** Supports higher bandwidth and longer distances than twisted pair due to superior shielding against electromagnetic interference (EMI) and crosstalk.
- **Types & Uses:** Thinnet/Thicknet (legacy Ethernet), RG-6/RG-59 (Cable TV and broadband internet).

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain the working of the following CSMA protocols in detail: (a) 1-Persistent, (b) Non-Persistent, (c) p-Persistent.
**Answer:**  
All **CSMA (Carrier Sense Multiple Access)** protocols follow *"listen before talk"* to reduce collisions, differing in what a station does when the channel is sensed busy or idle:

**(a) 1-Persistent CSMA:**
- Station senses the channel continuously.
- If **idle**, it transmits immediately with **probability $1$**.
- If **busy**, it keeps sensing continuously until the channel becomes idle, then transmits immediately.
- *Trade-off:* High channel utilization at low load, but **highest collision probability** if two or more stations wait for the channel to become free and transmit simultaneously.

**(b) Non-Persistent CSMA:**
- If **idle**, station transmits immediately.
- If **busy**, instead of sensing continuously, it waits for a **random backoff time** and senses again.
- *Trade-off:* **Reduces collisions** significantly compared to 1-persistent, but introduces **idle channel wastage** and higher delay at low loads.

**(c) p-Persistent CSMA (used in slotted channels):**
- Station senses the channel:
  - If **idle**, it transmits with **probability $p$**, and defers to the next slot with probability $q = 1 - p$.
  - If it defers and the next slot is also idle, it repeats the $p / (1-p)$ decision.
  - If **busy**, it waits until the channel becomes idle or backs off.
- *Trade-off:* Balances collision reduction and channel efficiency (used in Wi-Fi / IEEE 802.11 variants).

---

#### Q.2 Explain TCP header format. Differentiate TCP and UDP.
**Answer:**

**TCP Header Format (Minimum 20 bytes, up to 60 bytes with options):**
```text
 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|          Source Port          |       Destination Port        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                        Sequence Number                        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                    Acknowledgment Number                      |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|  Data |       |U|A|P|R|S|F|                                   |
| Offset| Resvd |R|C|S|S|Y|I|            Window Size            |
|       |       |G|K|H|T|N|N|                                   |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|           Checksum            |         Urgent Pointer        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                    Options (0 - 40 bytes)                     |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
```
- **Source & Destination Port (16 bits each):** Identify sending/receiving application processes.
- **Sequence Number (32 bits):** Byte offset of the first data byte in the segment.
- **Acknowledgment Number (32 bits):** Next byte sequence number expected by the receiver.
- **Data Offset / HLEN (4 bits):** Header length in 32-bit words.
- **Control Flags (6 bits):** `URG`, `ACK`, `PSH`, `RST`, `SYN`, `FIN`.
- **Window Size (16 bits):** Receiver buffer size for flow control.
- **Checksum (16 bits) & Urgent Pointer (16 bits):** Error detection and urgent data marker.

**TCP vs. UDP:**

| Feature | TCP | UDP |
| :--- | :--- | :--- |
| **Connection** | Connection-oriented | Connectionless |
| **Reliability** | Reliable (ACKs, retransmission) | Unreliable (best-effort) |
| **Header Size** | 20–60 bytes | Fixed 8 bytes |
| **Ordering & Flow Ctrl** | Guaranteed in-order; sliding window | No ordering; no flow/congestion control |
| **Speed / Overhead** | Slower, higher overhead | Faster, minimal overhead |
| **Applications** | HTTP, FTP, SMTP, SSH | DNS, VoIP, Video Streaming, DHCP |

---

#### Q.3 What is ALOHA? Explain pure and slotted ALOHA + Numerical.
**Answer:**  
**ALOHA** is an early random-access MAC protocol (developed at the University of Hawaii) allowing multiple stations to share a common broadcast channel without central coordination.

1. **Pure ALOHA:**
   - Stations transmit frames at **any arbitrary time** without synchronization.
   - Vulnerable time $= 2 T_{\text{fr}}$.
   - Throughput: $S = G \cdot e^{-2G}$, with maximum efficiency **$18.4\%$** at $G = 0.5$.
2. **Slotted ALOHA:**
   - Time is divided into discrete slots of duration $T_{\text{fr}}$; transmissions start **only at slot boundaries**.
   - Vulnerable time $= T_{\text{fr}}$ (halved).
   - Throughput: $S = G \cdot e^{-G}$, with maximum efficiency **$36.8\%$** at $G = 1$.

**Numerical Solution:**
- Frame size $L = 200\text{ bits}$, Channel bandwidth $R = 200\text{ kbps} = 200,000\text{ bps}$.
- Frame transmission time:
  $$T_{\text{fr}} = \frac{200}{200,000} = 0.001\text{ s} = 1\text{ ms}$$
- System frame generation rate $\lambda = 1000\text{ frames/s}$.
- Average frames generated per frame time ($G$):
  $$G = \lambda \times T_{\text{fr}} = 1000 \times 0.001 = \mathbf{1}$$
- **Pure ALOHA Throughput:**
  $$S = G \cdot e^{-2G} = 1 \cdot e^{-2(1)} = e^{-2} \approx \mathbf{0.1353} \quad (\mathbf{13.53\%})$$
  In frames/sec: $1000 \times 0.1353 = \mathbf{135.34\text{ frames/sec}}$.

---

#### Q.4 Write short note on: (a) DNS, (b) Sliding window protocol, (c) Stop and wait ARQ.
**Answer:**

**(a) DNS (Domain Name System):**  
A hierarchical, distributed naming system that translates human-readable domain names (e.g., `www.example.com`) into IP addresses using Root, TLD (`.com`, `.org`), and Authoritative name servers over UDP/TCP port 53.

**(b) Sliding Window Protocol:**  
A flow-control and error-control mechanism allowing the sender to transmit up to $W$ unacknowledged frames continuously before waiting for ACKs, maximizing link utilization on high-delay channels. Used in Go-Back-N, Selective Repeat, and TCP.

**(c) Stop-and-Wait ARQ:**  
The simplest ARQ protocol where the sender transmits **one frame** and stops, waiting for an ACK before sending the next. A timer triggers retransmission if the frame or ACK is lost, and 1-bit sequence numbers (`0`/`1`) prevent duplicate frames.

---

#### Q.5 Explain the IPv4 header with IPv6 header. Also write the difference between IPv4 and IPv6.
**Answer:**

**IPv4 Header (20–60 bytes):** Contains Version (4), IHL (4), Type of Service (8), Total Length (16), Identification (16), Flags (3), Fragment Offset (13), TTL (8), Protocol (8), Header Checksum (16), Source IP (32), Destination IP (32), and Options.

**IPv6 Header (Fixed 40 bytes):** Simplified fixed-length header containing Version (4), Traffic Class (8), Flow Label (20), Payload Length (16), Next Header (8), Hop Limit (8), Source Address (128 bits), and Destination Address (128 bits). *(Checksum, fragmentation fields, and options were removed to speed up router forwarding.)*

**Difference between IPv4 and IPv6:**

| Feature | IPv4 | IPv6 |
| :--- | :--- | :--- |
| **Address Size** | 32 bits ($\approx 4.3 \times 10^9$ addresses) | 128 bits ($\approx 3.4 \times 10^{38}$ addresses) |
| **Notation** | Dotted-decimal (`192.168.1.1`) | Colon-hexadecimal (`2001:0db8::1`) |
| **Header Length** | Variable (20–60 bytes) | Fixed (40 bytes) |
| **Header Checksum** | Present (recomputed at every hop) | Removed (handled by L2 & L4) |
| **Fragmentation** | Performed by sender and routers | Performed only by sender |
| **Security (IPsec)** | Optional | Built-in support |
| **Configuration** | Manual / DHCP | Stateless Auto-Configuration (SLAAC) / DHCPv6 |

---

## Paper 2: B.Tech. IV-Sem (Main / Back) Exam. 2025 (`4E1307`)

- **Course / Subject:** `4AID4-07` Data Communication and Computer Networks (`CS, IT, AID, CAI, CCS, CDS, CIT`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Name any three common network topologies.
**Answer:**  
Three common network topologies are **Star Topology**, **Bus Topology**, and **Ring Topology** (also Mesh and Tree).

---

#### Q.2 What is the purpose of communication protocols in a computer network?
**Answer:**  
Communication protocols define standardized rules for **syntax, semantics, and timing** of data exchange, enabling heterogeneous devices to format, transmit, detect errors, and interpret messages reliably.

---

#### Q.3 Which layers of the OSI model are combined into a single layer in the TCP/IP model?
**Answer:**  
1. **Application, Presentation, and Session** layers of OSI are combined into the **Application Layer** in TCP/IP.
2. **Data Link and Physical** layers of OSI are combined into the **Network Interface (Host-to-Network) Layer**.

---

#### Q.4 What is line coding, and why is it important in digital communication?
**Answer:**  
**Line coding** converts binary data (`0`s and `1`s) into electrical voltage pulses (digital signals). It is important for **clock synchronization**, DC-component elimination, error detection, and efficient bandwidth usage.

---

#### Q.5 What are the three main factors that affect the performance of a communication system?
**Answer:**  
1. **Bandwidth** (maximum data capacity).
2. **Throughput** (actual successful data rate achieved).
3. **Latency / Delay** (propagation, transmission, queuing, and processing delays).

---

#### Q.6 Differentiate between IPv4 and IPv6 addressing. Mention one advantage of IPv6.
**Answer:**  
IPv4 uses **32-bit** dotted-decimal addresses, whereas IPv6 uses **128-bit** colon-hexadecimal addresses.  
**Advantage of IPv6:** Vast address space eliminating IP exhaustion and NAT dependency (plus simplified fixed 40-byte header).

---

#### Q.7 What is Quality of Service (QoS)?
**Answer:**  
**Quality of Service (QoS)** is the ability of a network to prioritize and guarantee specific performance levels—such as bandwidth, low latency, low jitter, and low packet loss—for critical traffic (e.g., VoIP, video).

---

#### Q.8 What is Forward Error Correction (FEC), and how is it different from error detection methods?
**Answer:**  
**FEC** adds redundant parity bits (e.g., Hamming code) allowing the receiver to **both detect and correct** errors without retransmission, whereas error detection (CRC, checksum) only detects errors and requests retransmission.

---

#### Q.9 What is congestion control, and why is it important in the network layer?
**Answer:**  
**Congestion control** regulates traffic entering the network to prevent router buffer overflow. It is important to avoid **packet loss, excessive queuing delay, and throughput collapse**.

---

#### Q.10 What is the Stop-and-Wait ARQ protocol?
**Answer:**  
**Stop-and-Wait ARQ** is a flow/error control protocol where the sender transmits one frame at a time and waits for an acknowledgment (ACK) before sending the next, retransmitting on timeout.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain the concept of data rate limitations in signal transmission and one factor that influences it.
**Answer:**  
**Data rate** (bps) is the speed at which bits can be transmitted over a channel, fundamentally bounded by physical channel limits:
- **Nyquist Bit Rate (Noiseless Channel):** $C = 2 B \log_2 L$, where $B$ is bandwidth and $L$ is signal levels.
- **Shannon Capacity (Noisy Channel):** $C = B \log_2(1 + \text{SNR})$.

**Influencing Factor — Bandwidth ($B$):**  
Wider channel bandwidth allows faster signal transitions per second, directly increasing the maximum achievable bit rate; conversely, narrow bandwidth causes Inter-Symbol Interference (ISI) and limits throughput.

---

#### Q.2 Define modulation and mention one advantage of using digital modulation techniques.
**Answer:**  
**Modulation** is the process of varying a property (amplitude, frequency, or phase) of a high-frequency **carrier wave** in accordance with the instantaneous value of a baseband **message signal**.

**Advantage of Digital Modulation (ASK, FSK, PSK, QAM):**  
**Superior noise immunity and error control**—digital signals can be regenerated cleanly at repeaters and protected using error-correcting codes and encryption, unlike analog modulation where noise accumulates cumulatively.

---

#### Q.3 What are the two main types of errors in data transmission? Provide a brief explanation of each.
**Answer:**  
1. **Single-Bit Error:**  
   Only **one bit** in a data unit is flipped (`0` $\to$ `1` or `1` $\to$ `0`). Less common in serial transmission unless noise spikes are shorter than one bit duration.
2. **Burst Error:**  
   **Two or more bits** in a data unit are corrupted (measured from first to last erroneous bit). Much more common in high-speed networks because impulse noise lasts longer than a single bit duration.

---

#### Q.4 What is the main difference between CSMA/CD and CSMA/CA in managing data collisions?
**Answer:**

| Feature | CSMA/CD (Collision Detection) | CSMA/CA (Collision Avoidance) |
| :--- | :--- | :--- |
| **Network Type** | Wired LANs (Ethernet 802.3) | Wireless LANs (Wi-Fi 802.11) |
| **Approach** | **Detects** collisions *after* they start, aborts, and backs off | **Prevents** collisions *before* transmission using IFS timers, random backoff, and optional RTS/CTS |
| **Why Needed** | Wired NICs can listen while transmitting | Wireless radios cannot easily detect collisions while transmitting (hidden node problem) |

---

#### Q.5 Explain the difference between unicast, multicast, and broadcast communication.
**Answer:**  
1. **Unicast (One-to-One):** A single sender transmits packets to **one specific receiver** (e.g., loading a webpage via HTTP).
2. **Multicast (One-to-Many):** A single sender transmits packets to a **specific subscribed group** of receivers simultaneously (e.g., live IPTV stream, Class D IP `224.0.0.0–239.255.255.255`).
3. **Broadcast (One-to-All):** A single sender transmits packets to **every host** on the local network segment (e.g., ARP Request to `255.255.255.255`).

---

#### Q.6 Briefly describe the leaky bucket and token bucket algorithms and their role in traffic management.
**Answer:**  
1. **Leaky Bucket Algorithm:**  
   Incoming packets enter a fixed-size queue (bucket) and leak out at a **strictly constant rate** regardless of input bursts; excess packets when the bucket is full are discarded. Smooths bursty traffic into a steady flow.
2. **Token Bucket Algorithm:**  
   Tokens are generated into a bucket at a steady rate $r$ (up to capacity $C$). A packet needs tokens equal to its size to transmit. **Allows controlled bursts** when tokens have accumulated, offering greater flexibility than Leaky Bucket.

---

#### Q.7 List and briefly describe any two protocols used for email transmission.
**Answer:**  
1. **SMTP (Simple Mail Transfer Protocol — Port 25/587):**  
   A **push protocol** used to send outgoing emails from a client to a mail server and relay messages between mail servers.
2. **IMAP (Internet Message Access Protocol — Port 143/993) / POP3 (Port 110/995):**  
   **Pull protocols** used by recipients to retrieve emails from their mail server. IMAP keeps emails synchronized on the server across multiple devices, whereas POP3 typically downloads and deletes them from the server.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 IPv4 Subnetting Numerical (`255.255.255.192` & `192.168.10.65/26`)
**Problem Statement:**  
Given the IPv4 subnet mask `255.255.255.192`:
(a) How many subnets and hosts per subnet can be created?
(b) Identify the network address and broadcast address for the IP `192.168.10.65/26`.

**Solution:**

**(a) Number of Subnets and Hosts per Subnet:**
- Subnet mask `255.255.255.192` in binary:  
  `11111111.11111111.11111111.11000000` $\implies$ `/26` prefix.
- Assuming a default Class C network (`/24`):
  - **Subnet bits ($s$):** $26 - 24 = 2$ bits.
  - **Number of subnets:** $2^s = 2^2 = \mathbf{4\text{ subnets}}$.
- **Host bits ($h$):** $32 - 26 = 6$ bits.
  - **Usable hosts per subnet:** $2^h - 2 = 2^6 - 2 = 64 - 2 = \mathbf{62\text{ hosts/subnet}}$.

**(b) Network and Broadcast Address for `192.168.10.65/26`:**
- Block size $= 256 - 192 = 64$.
- The four subnets are:
  1. `192.168.10.0` – `192.168.10.63`
  2. `192.168.10.64` – `192.168.10.127`
  3. `192.168.10.128` – `192.168.10.191`
  4. `192.168.10.192` – `192.168.10.255`
- Since `65` falls in the second block (`64` to `127`):
  - **Network Address:** **`192.168.10.64`**
  - **Broadcast Address:** **`192.168.10.127`**
  - *(Usable host range: `192.168.10.65` to `192.168.10.126`)*

---

#### Q.2 A network experiences packet loss due to congestion. Suggest and explain two congestion control techniques the network layer can implement to mitigate this issue.
**Answer:**  
Two effective Network-Layer congestion control techniques are:

1. **Random Early Detection (RED) — Active Queue Management:**
   - Instead of waiting for a router's buffer to fill completely (tail drop), RED monitors the **average queue length**.
   - When the average queue length exceeds a minimum threshold $\text{TH}_{\min}$, RED probabilistically drops (or marks via ECN) incoming packets before the buffer overflows.
   - *Benefit:* Signals TCP senders early to reduce their congestion windows, preventing global synchronization and severe packet loss.

2. **Traffic Shaping & Policing (Token Bucket / Choke Packets):**
   - **Token Bucket:** Enforces agreed bandwidth limits at ingress routers by regulating burst rates while smoothing traffic entering the core network.
   - **Choke Packets / ECN (Explicit Congestion Notification):** When a router detects congestion, it sets the ECN bit in the IP header (or sends an ICMP Source Quench/choke packet) so the sender throttles its transmission rate proactively.

---

#### Q.3 Sliding Window Error Handling (`Window = 4`, frames `0, 1, 2, 3` sent, frame `1` lost)
**Answer:**

**(a) How Go-Back-N (GBN) handles the error:**
- Receiver expects frames strictly **in order**.
- Frame `0` is accepted (`ACK 1` sent).
- Frame `1` is lost.
- When Frames `2` and `3` arrive out of order, the receiver **discards both** and keeps re-sending `ACK 1` (or waits for timeout).
- When the sender's timer for Frame `1` expires, the sender **retransmits Frame `1` and all subsequent frames (`1, 2, 3`)** in the window.

**(b) How Selective Repeat (SR) handles the error:**
- Receiver accepts out-of-order frames within its window.
- Frame `0` is accepted and delivered.
- Frame `1` is lost; receiver detects the gap when Frame `2` arrives, sends **`NAK 1`**, and **buffers Frames `2` and `3`**.
- Upon receiving `NAK 1` (or timeout), the sender **retransmits only Frame `1`**.
- Once Frame `1` arrives, the receiver delivers `1, 2, 3` in sequence to the upper layer.

---

#### Q.4 A user reports that they cannot reach a website using its domain name, but accessing it via its IP address works fine. Diagnose and explain the most likely cause of this issue and propose a troubleshooting method.
**Answer:**

**Diagnosis & Root Cause:**  
Because direct IP connectivity works, Layer 1–4 routing and TCP/HTTP connectivity are healthy. The failure is specifically in **DNS (Domain Name System) resolution**—the client cannot translate the domain name (e.g., `example.com`) into its IPv4/IPv6 address.  
Possible causes:
- Misconfigured or unreachable DNS server IP on the client.
- Corrupted local DNS cache.
- Firewall blocking **UDP/TCP port 53**.
- Expired/misconfigured DNS records on the authoritative DNS server.

**Troubleshooting Method:**
1. **Test DNS Resolution:** Run `nslookup <domain>` or `dig <domain>` to verify whether the configured DNS server responds.
2. **Test Alternate Public DNS:** Query a known resolver (e.g., `nslookup example.com 8.8.8.8`) to isolate whether the issue is the local ISP/router DNS or the domain itself.
3. **Flush Local DNS Cache:** Run `ipconfig /flushdns` (Windows) or `sudo systemd-resolve --flush-caches` (Linux).
4. **Verify Network/Firewall Config:** Check `/etc/resolv.conf` or adapter DNS settings and ensure port `53` is not blocked.

---

#### Q.5 Slotted ALOHA Numerical
**Problem Statement:**  
A network using Slotted ALOHA has a frame generation rate of $200\text{ frames/second}$. If the time slot duration is $5\text{ ms}$, calculate the probability of successful transmission using $P = G \times e^{-G}$, where $G$ is the average number of frames generated per time slot.

**Solution:**
- Frame generation rate $\lambda = 200\text{ frames/second}$.
- Slot duration $T_{\text{slot}} = 5\text{ ms} = 5 \times 10^{-3}\text{ s} = 0.005\text{ s}$.
- Average frames generated per slot:
  $$G = \lambda \times T_{\text{slot}} = 200 \times 0.005 = \mathbf{1}$$
- Probability of successful transmission:
  $$P = G \times e^{-G} = 1 \times e^{-1} = \frac{1}{e} \approx \mathbf{0.3679} \quad (\mathbf{36.79\%})$$

---

## Paper 3: B.Tech. IV-Sem (Main/Back) Exam. 2024 (`4E1307`)

- **Course / Subject:** `4AID4-07` Data Communication and Computer Networks (`CS, IT, AID, CAI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is the use of RJ-45 connector?
**Answer:**  
An **RJ-45** is an 8-pin modular plug used to connect **twisted-pair Ethernet cables** to NICs, switches, and routers in wired LANs.

---

#### Q.2 What are the differences between star and ring topology?
**Answer:**  
- **Star:** All nodes connect to a central hub/switch; a single cable fault affects only one node, but hub failure brings down the network.
- **Ring:** Nodes connect in a closed point-to-point loop; data/tokens travel unidirectionally, and a single node/cable break disrupts the ring (unless dual-ring).

---

#### Q.3 Define the Data Rate.
**Answer:**  
**Data rate** (bit rate) is the number of bits transmitted per second over a communication channel, measured in **bps, kbps, or Mbps**.

---

#### Q.4 How we detect the error in packet at the transport layer?
**Answer:**  
At the Transport Layer (TCP/UDP), errors are detected using a **16-bit Internet Checksum** computed over a pseudo-header, the transport header, and the payload data.

---

#### Q.5 What is Piggy backing?
**Answer:**  
**Piggybacking** embeds an acknowledgment (`ACK`) inside an outgoing data frame in full-duplex communication to reduce control-frame overhead.

---

#### Q.6 List the four functions of the Network Layer.
**Answer:**  
1. Logical addressing (IP addressing).
2. Routing (path selection via RIP/OSPF/BGP).
3. Packet forwarding (switching from input to output interface).
4. Fragmentation & congestion control.

---

#### Q.7 What do you mean by Quality of Services?
**Answer:**  
**Quality of Service (QoS)** refers to mechanisms that control network resources to guarantee required **bandwidth, low latency, low jitter, and reliability** for specific traffic classes.

---

#### Q.8 Define the segmentation at the transport layer.
**Answer:**  
**Segmentation** is the process of breaking large application-layer messages into smaller transport-layer units (**segments**) with sequence numbers so they fit within network MTU limits and can be reassembled in order.

---

#### Q.9 What is port number?
**Answer:**  
A **port number** is a 16-bit unsigned integer (`0–65535`) used by TCP/UDP to identify a specific **process or application service** running on a host (e.g., HTTP = `80`, SSH = `22`).

---

#### Q.10 SMTP is a push protocol. Justify the statement.
**Answer:**  
**SMTP** is called a **push protocol** because the **sending** client/server actively initiates the TCP connection and *pushes* the email message to the receiving mail server (unlike POP3/IMAP, where the recipient *pulls* mail).

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Line Encoding Waveforms for `01110110`
**Answer:**  
**Need for Line Encoding:** Converts digital bits into physical voltage waveforms for transmission, providing **clock synchronization**, DC balance, and noise immunity.

For the 8-bit sequence **`0 1 1 1 0 1 1 0`** (assuming initial level `+` for NRZ-I and Differential Manchester):

| Bit | `0` | `1` | `1` | `1` | `0` | `1` | `1` | `0` | Rule Summary |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **(a) NRZ-L** | `+` | `-` | `-` | `-` | `+` | `-` | `-` | `+` | `0` = High (`+`), `1` = Low (`-`) |
| **(b) NRZ-I** | `+` | `-` | `+` | `-` | `-` | `+` | `-` | `-` | `1` = Invert level; `0` = No change |
| **(c) Polar RZ** | `-0` | `+0` | `+0` | `+0` | `-0` | `+0` | `+0` | `-0` | `1` = `+` then `0`; `0` = `-` then `0` |
| **(d) Manchester** | `+-` | `-+` | `-+` | `-+` | `+-` | `-+` | `-+` | `+-` | `0` = High-to-Low; `1` = Low-to-High |
| **(e) Diff. Manchester** | `-+` | `-+` | `+-` | `-+` | `+-` | `+-` | `-+` | `+-` | `0` = Transition at start; `1` = No transition at start (always mid-bit transition) |

---

#### Q.2 Internet Checksum Numerical (`1001 1100 1010 0011`)
**Answer:**  
**Internet Checksum:** Divides data into $k$-bit words, sums them using **1's complement arithmetic** (wrapping carry-out bits around to the LSB), and takes the **1's complement** of the final sum.

**Calculation for 4-bit words `1001`, `1100`, `1010`, `0011`:**
1. `1001 + 1100 = 10101` $\xrightarrow{\text{wrap carry } 1}$ `0101 + 1 = 0110`
2. `0110 + 1010 = 10000` $\xrightarrow{\text{wrap carry } 1}$ `0000 + 1 = 0001`
3. `0001 + 0011 = 0100`
4. **Checksum (1's complement of `0100`):** **`1011`**

*(Verification at receiver: `0100 + 1011 = 1111` $\to$ complement `0000` $\implies$ No error.)*

---

#### Q.3 Consider the delay of pure ALOHA versus slotted ALOHA at low load. Which one is less? Explain your answer.
**Answer:**  
At **low load**, **Pure ALOHA has less delay**.  
In Pure ALOHA, a station transmits immediately as soon as a frame is generated (zero waiting delay at negligible load). In Slotted ALOHA, even on an idle channel, a station must wait for the next slot boundary, incurring an average waiting delay of $T_{\text{slot}}/2$.

---

#### Q.4 Explain the working of Routing Information Protocol (RIP). Why do you think RIP uses UDP instead of TCP?
**Answer:**  
**Working of RIP:**
- RIP is a **Distance-Vector routing protocol** using **hop count** as its metric (maximum valid hop count = $15$; $16$ = unreachable).
- Each router maintains a routing table and broadcasts its entire distance vector to immediate neighbors every **30 seconds** (Bellman-Ford algorithm).

**Why RIP uses UDP (Port 520) instead of TCP:**
- RIP sends periodic updates every 30 seconds anyway; if a packet is lost, the next update automatically repairs the table, so TCP's connection setup, ACKs, and retransmission overhead are unnecessary.
- UDP also supports **broadcast/multicast** to neighbors, whereas TCP is strictly unicast.

---

#### Q.5 Why does the maximum packet lifetime, $T$, have to be large enough to ensure that not only the packet but also its acknowledgments have vanished?
**Answer:**  
If a delayed packet from an old connection (or previous wrap-around of sequence numbers) arrives after a new connection starts with the same socket pair and sequence numbers, it could be accepted as valid data (**delayed duplicate problem**). Similarly, if a lingering **ACK** from the old connection arrives late, the sender might falsely treat it as an acknowledgment for a new segment, corrupting connection state or causing premature termination. Setting $T$ (or $2\text{MSL}$ in TCP) larger than the lifetime of both packets and their ACKs prevents this ambiguity.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Assume that an application-layer protocol is written to use the services of UDP. Can the application-layer protocol use the services of TCP without change?
**Answer:**  
**No**, an application-layer protocol designed for UDP generally **cannot** run over TCP without modification, for the following reasons:
1. **Message Boundaries vs. Byte Stream:** UDP preserves discrete **datagram boundaries** (each `recv()` reads one complete message). TCP provides an **unstructured byte stream** with no message boundaries—the application must add framing (length prefixes or delimiters) to separate messages.
2. **Connection Management:** UDP is connectionless (`sendto`/`recvfrom`); TCP requires explicit connection setup (`connect`/`accept`) and teardown.
3. **Multicast / Broadcast Support:** UDP supports broadcasting/multicasting (e.g., DHCP, mDNS), which TCP cannot do at all.
4. **Latency & Head-of-Line Blocking:** Real-time UDP apps tolerate packet loss but not TCP's retransmission stalls.

---

#### Q.2 Go-Back-N ARQ Satellite Link Numerical
**Problem Statement:**  
A $20\text{ kbps}$ satellite link has a propagation delay of $400\text{ ms}$. The transmitter employs Go-Back-N ARQ with $N = 10$. Each frame is $100\text{ bytes}$ long. What is the maximum data rate possible?

**Solution:**
- Channel bandwidth $R = 20\text{ kbps} = 20,000\text{ bps}$.
- Frame size $L = 100\text{ bytes} = 800\text{ bits}$.
- Frame transmission time:
  $$T_t = \frac{L}{R} = \frac{800}{20,000} = 0.04\text{ s} = 40\text{ ms}$$
- Propagation delay $T_p = 400\text{ ms}$.
- Ratio $a$:
  $$a = \frac{T_p}{T_t} = \frac{400}{40} = 10$$
- Since window size $N = 10 < 1 + 2a = 1 + 20 = 21$, the channel is underutilized and efficiency is:
  $$\eta = \frac{N}{1 + 2a} = \frac{10}{21} \approx 0.4762 \quad (47.62\%)$$
- **Maximum Data Rate (Throughput):**
  $$\text{Throughput} = \eta \times R = \frac{10}{21} \times 20\text{ kbps} \approx \mathbf{9.52\text{ kbps}} \quad (\mathbf{9523.8\text{ bps}})$$

---

#### Q.3 Compare and contrast the IPv4 header with the IPv6 header. Create a table to compare each field.
**Answer:**

| IPv4 Header Field | Size | IPv6 Equivalent / Status | Size (IPv6) |
| :--- | :---: | :--- | :---: |
| **Version** | 4 bits | **Version** (value `6`) | 4 bits |
| **IHL (Header Length)** | 4 bits | *Removed* (IPv6 header is fixed 40 bytes) | — |
| **Type of Service (ToS)** | 8 bits | **Traffic Class** | 8 bits |
| **Total Length** | 16 bits | **Payload Length** (excludes 40-byte header) | 16 bits |
| **Identification, Flags, Offset** | 32 bits | *Moved to Fragment Extension Header* | — |
| **Time to Live (TTL)** | 8 bits | **Hop Limit** | 8 bits |
| **Protocol** | 8 bits | **Next Header** | 8 bits |
| **Header Checksum** | 16 bits | *Removed* (delegated to L2 & L4) | — |
| **Source Address** | 32 bits | **Source Address** | 128 bits |
| **Destination Address** | 32 bits | **Destination Address** | 128 bits |
| **Options & Padding** | Variable | *Moved to Extension Headers* | — |
| *(Not in IPv4)* | — | **Flow Label** (QoS flow identification) | 20 bits |

---

#### Q.4 Token Bucket Burst Duration Numerical
**Problem Statement:**  
A computer on a $6\text{-Mbps}$ network is regulated by a token bucket. The token bucket is filled at a rate of $1\text{ Mbps}$. It is initially filled to capacity with $8\text{ megabits}$. How long can the computer transmit at the full $6\text{ Mbps}$?

**Solution:**
- Maximum network output rate $M = 6\text{ Mbps}$.
- Token fill rate $r = 1\text{ Mbps}$.
- Initial bucket capacity $C = 8\text{ Mb}$.
- During a full-rate burst of duration $S$ seconds, net token depletion rate is $(M - r)$:
  $$C + r \cdot S = M \cdot S \implies S = \frac{C}{M - r}$$
  $$S = \frac{8\text{ Mb}}{6\text{ Mbps} - 1\text{ Mbps}} = \frac{8}{5} = \mathbf{1.6\text{ seconds}}$$

---

#### Q.5 Explain the request and response message format of the HTTP protocol.
**Answer:**  
HTTP messages are plain-text ASCII messages consisting of a **Start Line**, **Header Lines**, a **Blank Line** (`CRLF`), and an optional **Message Body**.

**1. HTTP Request Message Format:**
```text
GET /index.html HTTP/1.1          <-- Request Line (Method SP URL SP Version)
Host: www.example.com             <-- Header Lines (Name: Value)
User-Agent: Mozilla/5.0
Accept: text/html
                                  <-- Blank Line (CRLF)
[Optional Request Body]           <-- Body (used in POST/PUT)
```
- **Methods:** `GET`, `POST`, `PUT`, `DELETE`, `HEAD`.

**2. HTTP Response Message Format:**
```text
HTTP/1.1 200 OK                   <-- Status Line (Version SP Status-Code SP Phrase)
Content-Type: text/html           <-- Header Lines
Content-Length: 1024
                                  <-- Blank Line (CRLF)
<html>...</html>                  <-- Response Body (requested resource)
```
- **Status Codes:** `200 OK`, `301 Moved Permanently`, `404 Not Found`, `500 Internal Server Error`.
