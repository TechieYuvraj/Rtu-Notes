---
title: "Unit 4: Transport Layer"
subject: "DCCN"
semester: 4
year: 2
unitNumber: 4
description: "Complete RTU 4th Sem (4CS4-07) DCCN Unit 4 notes: Transport Service, Elements of Transport Protocols, UDP, TCP (Header, 3-Way Handshake, Flow & Congestion Control), Quality of Service (QoS), Leaky Bucket, and Token Bucket Algorithms."
topics:
  - "Transport Service & Ports"
  - "Elements of Transport Protocols"
  - "UDP (User Datagram Protocol)"
  - "TCP (Header, Handshake & Congestion)"
  - "QoS, Leaky Bucket & Token Bucket"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Transport Service

While the Network Layer provides **host-to-host** delivery, the **Transport Layer** provides **process-to-process** delivery between running applications on those hosts.

- **Port Numbers (16-bit, `0–65535`)**:
  - *Well-Known Ports (`0–1023`)*: Reserved for standard services (`HTTP: 80`, `HTTPS: 443`, `DNS: 53`, `SMTP: 25`).
  - *Registered Ports (`1024–49151`)*: Assigned to user/vendor applications.
  - *Ephemeral / Dynamic Ports (`49152–65535`)*: Temporary client ports.
- **Socket Address**: Combination of `(IP Address, Port Number)`.
- **Multiplexing & Demultiplexing**: Combines data from multiple application sockets at the sender and delivers incoming segments to the correct socket at the receiver.

---

## 2. Elements of Transport Protocols

1. **Addressing**: Uses Transport Service Access Points (**TSAPs** / Port numbers) to identify specific application endpoints.
2. **Connection Establishment (Three-Way Handshake)**:
   - Prevents old duplicate connection requests from causing errors:
     1. Client $\to$ Server: `SYN` (seq = $x$)
     2. Server $\to$ Client: `SYN + ACK` (seq = $y$, ack = $x + 1$)
     3. Client $\to$ Server: `ACK` (ack = $y + 1$)
3. **Connection Release**:
   - *Asymmetric Release*: Either side disconnects abruptly (may lose in-flight data).
   - *Symmetric Release*: Each direction closes independently (`FIN` / `ACK` four-way teardown). *(Subject to the **Two-Army Problem**, solved practically using timers.)*
4. **Error & Flow Control**: Sliding window with sequence numbers and checksums ensures reliable, in-order delivery without overwhelming the receiver's buffer.
5. **Multiplexing & Crash Recovery**: Upward multiplexing (many transport connections sharing one network connection) and downward multiplexing (splitting one high-speed connection across multiple network paths).

---

## 3. User Datagram Protocol (UDP)

**UDP** is a **connectionless, unreliable, lightweight** transport protocol offering minimal overhead over IP.

### UDP Header Format (Fixed 8 Bytes)
| Field | Size | Purpose |
| :--- | :--- | :--- |
| **Source Port** | 16 bits | Port of sending process |
| **Destination Port** | 16 bits | Port of receiving process |
| **UDP Length** | 16 bits | Total length of UDP header + data (min 8 bytes) |
| **Checksum** | 16 bits | Optional (IPv4) / Mandatory (IPv6) error check including IP pseudo-header |

- **Use Cases**: Real-time audio/video streaming, **VoIP**, **DNS**, **DHCP**, **SNMP**, and online gaming—where low latency matters more than retransmitting lost packets.

---

## 4. Transmission Control Protocol (TCP)

**TCP** is a **connection-oriented, reliable, full-duplex byte-stream** protocol.

### TCP Segment Header (20–60 Bytes)
- **Source & Destination Port** (16 bits each)
- **Sequence Number** (32 bits): Byte number of the first data byte in this segment.
- **Acknowledgment Number** (32 bits): Next byte expected from the peer.
- **HLEN** (4 bits): Header length in 32-bit words.
- **Control Flags** (6 bits): `URG`, `ACK`, `PSH`, `RST`, `SYN`, `FIN`.
- **Window Size** (16 bits): Receiver's advertised buffer space (`rwnd`) for **Flow Control**.
- **Checksum** (16 bits, mandatory) & **Urgent Pointer** (16 bits).

### TCP Flow Control vs. Congestion Control
- **Flow Control (Receiver-driven)**: Uses sliding window (`rwnd`) so a fast sender does not overflow a slow receiver's buffer. *(Silly Window Syndrome is prevented using Nagle's algorithm and Clark's solution.)*
- **Congestion Control (Network-driven)**: Uses **Congestion Window (`cwnd`)**, limiting unacknowledged data to $\min(\text{rwnd}, \text{cwnd})$:
  1. **Slow Start**: `cwnd` doubles every RTT (exponential growth) until reaching threshold `ssthresh`.
  2. **Congestion Avoidance (AIMD)**: `cwnd` grows linearly (+1 MSS per RTT).
  3. **Fast Retransmit & Fast Recovery**: On **3 duplicate ACKs**, immediately retransmit the lost segment and halve `cwnd` (`ssthresh = cwnd / 2`); on **Timeout**, reset `cwnd = 1` MSS.

### Comparison: TCP vs. UDP
| Feature | TCP | UDP |
| :--- | :--- | :--- |
| **Connection** | Connection-oriented (3-way handshake) | Connectionless |
| **Reliability** | Reliable (ACKs, retransmissions, ordering) | Unreliable (best-effort) |
| **Header Size** | 20–60 bytes | **8 bytes (fixed)** |
| **Flow & Congestion Control** | Yes | No |
| **Speed / Overhead** | Slower, higher overhead | **Faster, minimal overhead** |
| **Examples** | HTTP/HTTPS, FTP, SMTP, SSH | DNS, DHCP, VoIP, Video Streaming |

---

## 5. Quality of Service (QoS), Leaky Bucket & Token Bucket

**Quality of Service (QoS)** measures a network's ability to guarantee **Bandwidth**, **Delay**, **Jitter**, and **Reliability** for multimedia and real-time flows.

### 1. Leaky Bucket Algorithm
Models a bucket with a small hole at the bottom:
- Incoming packets (bursty, variable rate) are placed in a finite queue (the bucket).
- Packets leak out onto the network at a **constant, fixed rate**.
- If a packet arrives when the bucket is full, it **overflows (is dropped)**.
- *Limitation*: Does not allow idle hosts to save up bandwidth for future bursts.

### 2. Token Bucket Algorithm
Models a bucket that holds **tokens** instead of packets:
- Tokens are generated at a steady rate $r$ and stored in a bucket of capacity $B$ (excess tokens are discarded).
- To transmit a packet of size $L$ bytes (or 1 packet), the host must **consume $L$ tokens** from the bucket.
- *Advantage*: If the host is idle, tokens accumulate up to $B$, allowing **controlled bursts** of traffic when needed while still bounding the long-term average rate.

| Feature | Leaky Bucket | Token Bucket |
| :--- | :--- | :--- |
| **Output Rate** | Strictly **constant** | Allows **controlled bursts** up to capacity $B$ |
| **Idle Credit** | No credits saved when idle | Saves tokens up to $B$ when idle |
| **Overflow Action** | Drops excess incoming packets | Discards excess tokens (packets wait or drop if empty) |

---

## 6. RTU Exam Important Questions (Unit 4)

1. Explain the **Elements of Transport Protocols** (Addressing, Three-Way Handshake, Connection Release, Flow Control).
2. Draw and explain the **UDP Header** and **TCP Segment Header** formats.
3. Explain **TCP Congestion Control** (Slow Start, Congestion Avoidance, Fast Retransmit, and Fast Recovery).
4. Compare **TCP and UDP** in detail.
5. Explain **Quality of Service (QoS)** and compare the **Leaky Bucket** and **Token Bucket** traffic-shaping algorithms.
