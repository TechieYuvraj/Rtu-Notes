---
title: "Unit 2: Data Link Layer"
subject: "DCCN"
semester: 4
year: 2
unitNumber: 2
description: "Complete RTU 4th Sem (4CS4-07) DCCN Unit 2 notes: Types of Errors, Detection vs Correction, 2D Parity, Block & Linear Block Coding, Cyclic Codes (CRC), Checksum, FEC, Sliding Window, Piggybacking, Stop-and-Wait, Go-Back-N, Selective Repeat ARQ, Pure & Slotted ALOHA, CSMA/CD, and CSMA/CA."
topics:
  - "Error Types & Detection vs Correction"
  - "2D Parity, Block & Cyclic Codes (CRC)"
  - "Checksum & Forward Error Correction"
  - "Stop-and-Wait, GBN & Selective Repeat ARQ"
  - "Pure & Slotted ALOHA"
  - "CSMA/CD & CSMA/CA"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Error Detection & Correction Fundamentals

The **Data Link Layer** groups bits into **frames** and provides error control and flow control across a physical link.

### Types of Errors
1. **Single-Bit Error**: Only **1 bit** of a data unit changes (`0` $\to$ `1` or `1` $\to$ `0`). Common in parallel transmission.
2. **Burst Error**: **2 or more bits** change; burst length is measured from the first corrupted bit to the last corrupted bit. Much more common in serial communication.

### Detection vs. Correction & Hamming Distance
- **Error Detection**: Receiver only checks *whether* an error occurred and requests retransmission (**ARQ**). Requires minimum Hamming distance $d_{\min} \ge s + 1$ to detect up to $s$ bit errors.
- **Error Correction / Forward Error Correction (FEC)**: Receiver determines the *exact location* of corrupted bits and fixes them without retransmission (e.g., **Hamming Code**, Reed–Solomon). Requires $d_{\min} \ge 2t + 1$ to correct up to $t$ bit errors.

---

## 2. Error Detection & Coding Schemes

### 1. Two-Dimensional (2D) Parity Check
Data is arranged in a matrix of rows and columns. A parity bit is computed for **every row** and **every column**.
- Detects all single-bit errors, all 2-bit and 3-bit errors, and most burst errors (fails only if 4 bits flip in an exact rectangle).

### 2. Block Coding & Linear Block Coding
- **Block Coding**: Divides message into $k$-bit **datawords** and adds $r$ redundant bits to form $n$-bit **codewords** ($n = k + r$).
- **Linear Block Coding**: Any valid codeword is a linear combination (XOR) of other valid codewords ($C = D \cdot G$ mod 2, checked via syndrome $S = R \cdot H^T$).
  - **Hamming Code**: Single-bit error-correcting linear block code where $2^r \ge k + r + 1$.

### 3. Cyclic Codes & Standardized Polynomial Code (CRC)
**Cyclic Redundancy Check (CRC)** treats bitstrings as polynomials over GF(2):
1. Sender & receiver agree on a **$r$-degree Generator Polynomial $G(x)$** (e.g., $x^3 + x + 1 \equiv 1011$).
2. Append $r$ zeros to the $k$-bit dataword $M(x)$ (giving $x^r M(x)$) and perform **modulo-2 division (XOR)** by $G(x)$.
3. Append the $r$-bit remainder (**CRC**) to the dataword and transmit $T(x)$.
4. Receiver divides $T(x)$ by $G(x)$: remainder $= 0 \implies$ **No Error**; non-zero $\implies$ **Error**.

**Standardized CRC Polynomials**:
- **CRC-12**: $x^{12} + x^{11} + x^3 + x^2 + x + 1$
- **CRC-16**: $x^{16} + x^{15} + x^2 + 1$
- **CRC-CCITT**: $x^{16} + x^{12} + x^5 + 1$
- **CRC-32** (Ethernet IEEE 802.3): 32-degree polynomial.

### 4. Checksum
Used in IP, TCP, and UDP:
- **Sender**: Divides data into $m$-bit segments, sums them using **1's complement arithmetic**, and takes the **1's complement** of the sum as the **Checksum**.
- **Receiver**: Sums all segments including the checksum; if the 1's complement of the result is **all `0`s** (i.e., sum is all `1`s), the packet is accepted.

---

## 3. Data Link Protocols (ARQ & Sliding Window)

### Sliding Window & Piggybacking
- **Sliding Window**: Allows the sender to transmit multiple frames before waiting for an acknowledgment, keeping the pipe full.
- **Piggybacking**: In full-duplex communication, instead of sending a separate ACK frame, the receiver attaches (**piggybacks**) the ACK onto its own outgoing data frame—saving bandwidth.

### 1. Stop-and-Wait ARQ
- Sender transmits **1 frame** ($W_s = 1$) and waits for `ACK` before sending the next.
- Uses **1-bit sequence numbers** (`0` and `1`) to detect duplicate frames.
- **Efficiency**: $\eta = \frac{1}{1 + 2a}$, where $a = \frac{T_{\text{prop}}}{T_{\text{trans}}}$.

### 2. Go-Back-N ARQ (GBN)
- Sender window size: **$W_s = 2^m - 1$**; Receiver window size: **$W_r = 1$** (accepts frames strictly in order).
- Uses **cumulative ACKs**. If frame $i$ is lost or damaged, the receiver discards $i+1, i+2, \dots$ and the sender **retransmits frame $i$ and all subsequent frames** in the window.

### 3. Selective Repeat ARQ (SR)
- Sender window size: **$W_s = 2^{m-1}$**; Receiver window size: **$W_r = 2^{m-1}$** (buffers out-of-order frames).
- Uses individual ACKs/NAKs. If frame $i$ is lost, the sender retransmits **only frame $i$**—best efficiency on noisy links, but requires sorting buffer at receiver.

| Protocol | Sender Window ($W_s$) | Receiver Window ($W_r$) | Retransmission on Loss |
| :--- | :--- | :--- | :--- |
| **Stop-and-Wait** | $1$ | $1$ | Only the 1 unacknowledged frame |
| **Go-Back-N** | $2^m - 1$ | $1$ | Lost frame + **all subsequent frames** |
| **Selective Repeat** | $2^{m-1}$ | $2^{m-1}$ | **Only the lost/corrupted frame** |

---

## 4. Multiple Access Protocols (ALOHA & CSMA)

When multiple nodes share a broadcast medium, **MAC protocols** coordinate access to avoid or handle collisions.

### 1. Pure ALOHA & Slotted ALOHA
- **Pure ALOHA**: A station transmits whenever it has a frame. If a collision occurs, it waits a random backoff time and retries.
  - Vulnerable Time $= 2 T_{fr}$
  - Throughput: $S = G e^{-2G} \implies$ **Max Efficiency $S_{\max} = \frac{1}{2e} \approx 18.4\%$** (at $G = 0.5$).
- **Slotted ALOHA**: Time is divided into discrete slots of duration $T_{fr}$; stations transmit **only at slot boundaries**.
  - Vulnerable Time $= T_{fr}$
  - Throughput: $S = G e^{-G} \implies$ **Max Efficiency $S_{\max} = \frac{1}{e} \approx 36.8\%$** (at $G = 1$).

### 2. CSMA/CD (IEEE 802.3 Wired Ethernet)
**"Listen before talk, and listen while talking"**:
1. **Carrier Sense**: Station senses the medium (*1-persistent*, *non-persistent*, or *$p$-persistent*).
2. **Collision Detection**: While transmitting, the station monitors the wire. If a collision is detected, it stops immediately, sends a **Jam Signal**, and runs **Binary Exponential Backoff** before retrying.
- **Minimum Frame Size Condition**: To guarantee collision detection before transmission finishes:
  $$T_{\text{trans}} \ge 2 T_{\text{prop}}$$

### 3. CSMA/CA (IEEE 802.11 Wireless LAN / Wi-Fi)
Wireless stations cannot easily detect collisions while transmitting (due to strong self-signal and the **Hidden Terminal Problem**), so Wi-Fi **avoids** collisions instead:
1. **Interframe Space (IFS)**: If channel is idle, wait **DIFS** before transmitting (short **SIFS** is used for high-priority `ACK`/`CTS`).
2. **Contention Window**: Wait a random backoff slot count.
3. **RTS / CTS Handshaking**: Optional `RTS` (Request to Send) and `CTS` (Clear to Send) frames reserve the channel and solve the **Hidden Terminal Problem**.
4. **Explicit ACK**: Receiver sends `ACK` after `SIFS` upon successful receipt.

---

## 5. RTU Exam Important Questions (Unit 2)

1. Differentiate between **Single-Bit** and **Burst Errors**, and **Error Detection vs. Correction**.
2. Explain **CRC (Cyclic Redundancy Check)** with a numerical polynomial division example.
3. Compare **Stop-and-Wait, Go-Back-N, and Selective Repeat ARQ** (window sizes, efficiency, and buffering).
4. Derive the maximum throughput of **Pure ALOHA ($18.4\%$)** and **Slotted ALOHA ($36.8\%$)**.
5. Explain **CSMA/CD** (with minimum frame size condition) and **CSMA/CA** (with IFS and RTS/CTS).
