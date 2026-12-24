---
title: "Unit 2: Source Coding Schemes for Data Compaction"
subject: "ITC"
semester: 5
year: 3
unitNumber: 2
description: "Complete RTU B.Tech (6IT5-11) Information Theory & Coding Unit 2 notes: Prefix Codes & Kraft Inequality, Huffman Coding, Shannon-Fano Coding, Lempel-Ziv (LZ78) Coding, Channel Capacity (DMC & Shannon-Hartley), Channel Coding Theorem, and Shannon Limit (-1.59 dB)."
topics:
  - "Prefix Codes & Kraft Inequality"
  - "Huffman Coding"
  - "Shannon-Fano Coding"
  - "Lempel-Ziv (LZ) Coding"
  - "Channel Capacity & Shannon-Hartley Theorem"
  - "Shannon's Channel Coding Theorem & Shannon Limit"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Prefix Codes & Kraft Inequality

Source coding removes redundancy from a source to represent data with the fewest bits per symbol.

- **Uniquely Decodable Code**: Any sequence of codewords can be decoded back into the original source symbols unambiguously.
- **Prefix Code (Instantaneous Code)**: A uniquely decodable code in which **no codeword is a prefix of any other codeword**. Each symbol can be decoded immediately upon reading its last bit without lookahead.

### Kraft Inequality
For a $D$-ary prefix code (for binary, $D = 2$) with codeword lengths $l_1, l_2, \dots, l_M$, a prefix code exists **if and only if**:
$$\sum_{i=1}^{M} D^{-l_i} \le 1$$

---

## 2. Huffman Coding

**Huffman coding** (David Huffman, 1952) produces an **optimal** variable-length binary prefix code — achieving the minimum possible average codeword length $\bar{L}$ for a given symbol probability distribution.

### Algorithm
1. List all source symbols in **descending order of probability**.
2. Combine the **two symbols with the smallest probabilities** into a single composite node whose probability is their sum.
3. Re-sort the list and repeat Step 2 until only one root node (probability $= 1.0$) remains.
4. Assign binary digits **`0`** and **`1`** to the two branches at each merge (e.g., `0` to higher/top branch, `1` to lower/bottom branch) and read codes from root to leaf.

### Worked Example (Huffman Code)
Given symbols $\{x_1, x_2, x_3, x_4, x_5\}$ with probabilities $P = \{0.4, 0.2, 0.2, 0.1, 0.1\}$:
1. Merge $x_4 (0.1)$ and $x_5 (0.1) \to N_1 (0.2)$.
2. Remaining: $x_1(0.4), x_2(0.2), x_3(0.2), N_1(0.2)$. Merge $x_3(0.2)$ and $N_1(0.2) \to N_2(0.4)$.
3. Remaining: $x_1(0.4), N_2(0.4), x_2(0.2)$. Merge $N_2(0.4)$ and $x_2(0.2) \to N_3(0.6)$? Wait — merge the two smallest ($0.4$ and $0.2$): $x_2(0.2)$ and $N_2(0.4)$ (or $x_1$ and $x_2$ if tied). Merging $x_2(0.2)$ and $N_2(0.4) \to N_3(0.6)$.
4. Merge $x_1(0.4)$ and $N_3(0.6) \to \text{Root}(1.0)$.

| Symbol | $P(x_i)$ | Huffman Code | Length $l_i$ |
| :---: | :---: | :---: | :---: |
| $x_1$ | $0.4$ | `0` | $1$ |
| $x_2$ | $0.2$ | `10` | $2$ |
| $x_3$ | $0.2$ | `110` | $3$ |
| $x_4$ | $0.1$ | `1110` | $4$ |
| $x_5$ | $0.1$ | `1111` | $4$ |

- **Entropy**: $H(X) = -(0.4\log_2 0.4 + 2\times 0.2\log_2 0.2 + 2\times 0.1\log_2 0.1) = \mathbf{2.122\text{ bits/symbol}}$.
- **Average Length**: $\bar{L} = 0.4(1) + 0.2(2) + 0.2(3) + 0.1(4) + 0.1(4) = \mathbf{2.2\text{ bits/symbol}}$.
- **Efficiency**: $\eta = \frac{H(X)}{\bar{L}} = \frac{2.122}{2.2} = \mathbf{96.45\%}$.

---

## 3. Shannon–Fano Coding

**Shannon–Fano coding** is a **top-down** variable-length prefix coding method (suboptimal compared to Huffman in some cases).

### Algorithm
1. Arrange symbols in **descending order of probability**.
2. Partition the list into **two groups** whose total probabilities are as nearly equal as possible.
3. Assign **`0`** to all symbols in the upper group and **`1`** to all symbols in the lower group.
4. Recursively apply Steps 2–3 to each subgroup until every subgroup contains a single symbol.

### Worked Example (Same Distribution $P = \{0.4, 0.2, 0.2, 0.1, 0.1\}$)
- Split 1: $\{x_1 (0.4)\}$ (`0`) vs $\{x_2, x_3, x_4, x_5 (0.6)\}$ (`1`) — or $\{x_1, x_2 (0.6)\}$ (`0`) vs $\{x_3, x_4, x_5 (0.4)\}$ (`1`).
- Using $\{x_1, x_2 (0.6)\}$ (`0`) and $\{x_3, x_4, x_5 (0.4)\}$ (`1`):
  - Upper: $x_1 \to$ `00`, $x_2 \to$ `01`.
  - Lower: split $\{x_3 (0.2)\}$ (`10`) and $\{x_4, x_5 (0.2)\}$ (`11`) $\implies x_4 \to$ `110`, $x_5 \to$ `111`.
- Average length: $\bar{L} = 0.4(2) + 0.2(2) + 0.2(2) + 0.1(3) + 0.1(3) = \mathbf{2.2\text{ bits/symbol}}$ ($\eta = 96.45\%$).

| Feature | Huffman Coding | Shannon–Fano Coding |
| :--- | :--- | :--- |
| **Tree Construction** | **Bottom-up** | **Top-down** |
| **Optimality** | Always **optimal** (minimum $\bar{L}$) | Suboptimal (may yield slightly larger $\bar{L}$) |
| **Uniqueness** | Non-unique (tie-breaking affects variance) | Non-unique (partitioning choice) |

---

## 4. Lempel–Ziv (LZ) Coding

Huffman and Shannon–Fano require **prior knowledge of source symbol probabilities**. **Lempel–Ziv (LZ)** coding is a **universal, dictionary-based lossless compression** algorithm that adapts dynamically without knowing source statistics beforehand (basis of `gzip`, `zip`, `PNG`, `GIF`).

### LZ78 Parsing Algorithm
1. Maintain a dictionary of previously seen phrases (initialized with empty string at index $0$).
2. Scan the input stream to find the **longest prefix** already in the dictionary (say at index $k$), followed by the next unseen symbol $c$.
3. Output the pair **`(k, c)`** (index of prefix + new symbol) and add `phrase(k) + c` to the dictionary at the next available index.

### Worked Example (LZ78 Binary Stream)
Encode the binary stream: `0 0 0 1 0 1 1 1 0 0 1 0 1 0 0 1 0 1`

| Step | Substring Parsed | Dictionary Index | Prefix Index + New Bit | Output Codeword (Binary Index + Bit) |
| :---: | :--- | :---: | :---: | :--- |
| 1 | `0` | 1 | `(0, 0)` | `0000` (index `0` + `0`) |
| 2 | `00` | 2 | `(1, 0)` | `0010` |
| 3 | `1` | 3 | `(0, 1)` | `0001` |
| 4 | `01` | 4 | `(1, 1)` | `0011` |
| 5 | `11` | 5 | `(3, 1)` | `0111` |
| 6 | `001` | 6 | `(2, 1)` | `0101` |
| 7 | `010` | 7 | `(4, 0)` | `1000` |
| 8 | `0101` | 8 | `(7, 1)` | `1111` |

- *(LZ77 uses a sliding window `(offset, length, next_char)` instead of an explicit dictionary; LZW improves LZ78 by pre-loading all single characters and outputting only dictionary indices.)*

---

## 5. Channel Capacity & Shannon–Hartley Theorem

### Discrete Channel Capacity ($C$)
The **channel capacity** of a DMC is the maximum mutual information achievable over all valid input probability distributions $P(X)$:
$$C = \max_{P(X)} I(X; Y) \quad \text{bits/channel use}$$
- **Binary Symmetric Channel (BSC)** with error probability $p$:
  $$C_{\text{BSC}} = 1 - H_b(p) = 1 + p\log_2 p + (1-p)\log_2(1-p)$$
- **Binary Erasure Channel (BEC)** with erasure probability $\alpha$:
  $$C_{\text{BEC}} = 1 - \alpha$$

### Shannon–Hartley Theorem (Continuous AWGN Channel)
For a band-limited channel of bandwidth $B$ (in $\text{Hz}$) corrupted by Additive White Gaussian Noise (AWGN) with average signal power $S$ and noise power $N = N_0 B$:
$$C = B \log_2\left(1 + \frac{S}{N}\right) = B \log_2\left(1 + \frac{S}{N_0 B}\right) \quad \text{bits/second}$$
where $N_0$ is the single-sided noise power spectral density ($\text{W/Hz}$).

---

## 6. Shannon's Channel Coding Theorem & Shannon Limit

### Channel Coding Theorem (Noisy Channel Coding Theorem)
Let a discrete memoryless source have information rate $R$ (bits/sec) and a channel have capacity $C$ (bits/sec):
1. **If $R \le C$**: By using sufficiently long error-correcting codes (block length $n \to \infty$), it is possible to transmit information over the noisy channel with an **arbitrarily small probability of error ($P_e \to 0$)**.
2. **If $R > C$**: Reliable communication is **impossible** ($P_e$ is bounded away from zero regardless of coding complexity).

### Shannon Limit ($-1.59\text{ dB}$)
Consider the Shannon–Hartley capacity at the threshold $R = C$, where $S = E_b R = E_b C$ ($E_b$ is energy per bit):
$$\frac{C}{B} = \log_2\left(1 + \frac{E_b}{N_0} \cdot \frac{C}{B}\right)$$
Solving for $\frac{E_b}{N_0}$:
$$\frac{E_b}{N_0} = \frac{2^{C/B} - 1}{C/B}$$
As bandwidth **$B \to \infty$**, spectral efficiency $\frac{C}{B} \to 0$. Using $\lim_{x \to 0}\frac{2^x - 1}{x} = \ln 2$:
$$\left(\frac{E_b}{N_0}\right)_{\min} = \ln 2 \approx 0.693 \implies 10\log_{10}(0.693) \approx \mathbf{-1.59\text{ dB}}$$
This fundamental bound (**$-1.59\text{ dB}$**) is the **Shannon Limit**: no reliable digital communication is possible over an AWGN channel if $\frac{E_b}{N_0} < -1.59\text{ dB}$, even with infinite bandwidth.

---

## 7. Quick Formulas & Solved Example

> [!TIP]
> **Key Unit 2 Formulas**
> - Kraft Inequality: $\sum D^{-l_i} \le 1$
> - Coding Efficiency: $\eta = \frac{H(X)}{\bar{L}}$
> - Shannon–Hartley Capacity: $C = B\log_2(1 + S/N)$
> - Shannon Limit: $(E_b/N_0)_{\min} = \ln 2 \approx -1.59\text{ dB}$

**Example (Shannon–Hartley):** A standard telephone channel has bandwidth $B = 3.4\text{ kHz}$ and $\text{SNR} = 30\text{ dB}$. Find its channel capacity $C$.
- $\text{SNR}_{\text{dB}} = 10\log_{10}(S/N) = 30 \implies S/N = 10^3 = 1000$.
- $C = 3400 \log_2(1 + 1000) = 3400 \times 9.967 \approx \mathbf{33.89\text{ kbps}}$.
