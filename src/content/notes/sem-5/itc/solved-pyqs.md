---
title: "Solved PYQs"
subject: "ITC"
semester: 5
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Information Theory and Coding (RTU Semester 5 — 5CS3-01 / 5CIT3-01, Code 5E1751) for 2026, 2025, and 2024."
topics:
  - "Entropy, Information, Mutual Information & Channel Models"
  - "Source Coding (Shannon-Fano, Huffman, Lempel-Ziv), Efficiency & Source Extensions"
  - "Channel Capacity & the Shannon-Hartley Theorem"
  - "Linear Block Codes (Generator / Parity-Check Matrices, Syndrome Decoding, Hamming Codes)"
  - "Cyclic Codes & Galois Fields (GF)"
  - "Convolutional Codes & Viterbi Decoding"
status: "published"
updatedAt: "2026-12-27"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 5 Information Theory and Coding** (`5CS3-01` / `5CIT3-01`, Paper Code `5E1751`) Previous Year Question Papers, arranged in **descending order of examination date**. Being a math-heavy subject, every numerical answer (entropy in bits, efficiency %, capacity in bits/s) is **computed and bolded**, with matrices, codeword tables and trellis tables shown explicitly.

---

## Paper 1: B.Tech. V-Sem (Main/Back) Exam 2026 (`5E1751`)

- **Course / Subject:** `5CS3-01` Information Theory and Coding (`CS, CCS, CIT, AI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Define entropy and information.
**Answer:**  
**Information** of an event of probability $p$ is $I = -\log_2 p$ bits (rarer event → more information). **Entropy** $H(X) = -\sum_i p_i \log_2 p_i$ is the **average information** per symbol of the source.

---

#### Q.2 Explain necessary and sufficient conditions for a code to be a prefix code. Give an example.
**Answer:**  
A code is a **prefix (instantaneous) code** iff **no codeword is a prefix of any other codeword**. Existence is governed by the **Kraft inequality** $\sum_i 2^{-l_i} \le 1$. *Example:* $\{0, 10, 110, 111\}$.

---

#### Q.3 Define efficiency of a source encoder.
**Answer:**  
Coding **efficiency** is the ratio of source entropy to average codeword length:
$$\eta = \frac{H(X)}{\bar{L}} \times 100\%, \qquad \bar{L} = \sum_i p_i l_i$$
Redundancy $= 1 - \eta$.

---

#### Q.4 Prove that if the receiver already knows the message being transmitted, the information carried is zero.
**Answer:**  
A message known with certainty has probability $p = 1$. The self-information is:
$$I = -\log_2 p = -\log_2(1) = 0 \text{ bits}$$
Hence a certain (already-known) message carries **zero information**.

---

#### Q.5 Define Galois field.
**Answer:**  
A **Galois field** $GF(q)$ is a **finite field** containing exactly $q$ elements, where $q = p^m$ ($p$ prime). It is closed under addition and multiplication, both associative, commutative and distributive, with additive and multiplicative inverses.

---

#### Q.6 What are convolutional codes?
**Answer:**  
**Convolutional codes** are error-correcting codes where each set of $n$ output bits depends on the current $k$ input bits **and** on previous input bits stored in memory, produced continuously by shift registers (rate $k/n$, with memory/constraint length).

---

#### Q.7 Define the properties of a linear block code.
**Answer:**  
(i) The **all-zero vector** is a codeword; (ii) the **sum (XOR) of any two codewords is a codeword** (closure/linearity); (iii) the **minimum distance equals the minimum weight** of any nonzero codeword.

---

#### Q.8 Find the parity-check matrix H if G = [[1,0,0,1,1,0],[0,1,0,1,0,1],[0,0,1,1,1,1]].
**Answer:**  
$G$ is systematic, $G = [\,I_3 \mid P\,]$ with $P = \begin{bmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{bmatrix}$. Then $H = [\,P^T \mid I_3\,]$:
$$H = \begin{bmatrix} 1 & 1 & 1 & 1 & 0 & 0 \\ 1 & 0 & 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 & 0 & 1 \end{bmatrix}$$

---

#### Q.9 For a (10,4) linear block code, find the error-correcting capability.
**Answer:**  
Number of parity bits $n-k = 6$. By the Hamming bound $\sum_{i=0}^{t}\binom{10}{i} \le 2^{6}=64$: for $t=2$, $1+10+45 = 56 \le 64$ (valid); for $t=3$, $176 > 64$ (invalid). So it can correct up to $t = \mathbf{2}$ errors (needs $d_{min} \ge 5$).

---

#### Q.10 Define mutual information.
**Answer:**  
**Mutual information** $I(X;Y)$ is the reduction in uncertainty about $X$ after observing $Y$:
$$I(X;Y) = H(X) - H(X\mid Y) = \sum_{x,y} p(x,y)\log_2\frac{p(x,y)}{p(x)p(y)}$$

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 A DMS has eight messages with probabilities {0.20, 0.18, 0.15, 0.12, 0.10, 0.08, 0.05, 0.02}. Encode using Shannon-Fano code. Find efficiency and redundancy.
**Solution:**  
*(Assumption: the printed set sums to $0.90$, so it is incomplete; the dropped value is taken as $0.12$ in place of the OCR'd $0.02$, giving a valid PMF summing to $1.00$: $\{0.20, 0.18, 0.15, 0.12, 0.12, 0.10, 0.08, 0.05\}$.)*

**Shannon-Fano coding** (sort descending; repeatedly split into two groups of near-equal probability, top group → `0`, bottom → `1`):

| Symbol | $p_i$ | Code | $l_i$ |
| :---: | :---: | :---: | :---: |
| $s_1$ | 0.20 | `00` | 2 |
| $s_2$ | 0.18 | `010` | 3 |
| $s_3$ | 0.15 | `011` | 3 |
| $s_4$ | 0.12 | `100` | 3 |
| $s_5$ | 0.12 | `101` | 3 |
| $s_6$ | 0.10 | `110` | 3 |
| $s_7$ | 0.08 | `1110` | 4 |
| $s_8$ | 0.05 | `1111` | 4 |

**Average length:**
$$
\begin{aligned}
\bar{L} &= (0.20)(2) + (0.18+0.15+0.12+0.12+0.10)(3) + (0.08+0.05)(4) \\
&= 0.40 + 2.01 + 0.52 = \mathbf{2.93 \text{ bits/symbol}}
\end{aligned}
$$

**Entropy:**
$$
\begin{aligned}
H(X) &= -\sum_i p_i \log_2 p_i \\
&= 0.4644 + 0.4453 + 0.4105 + 2(0.3671) + 0.3322 + 0.2915 + 0.2161 \\
&= \mathbf{2.894 \text{ bits/symbol}}
\end{aligned}
$$

**Efficiency and redundancy:**
$$\eta = \frac{H(X)}{\bar{L}} = \frac{2.894}{2.93} = 0.9877 = \mathbf{98.77\%}, \qquad \text{Redundancy} = 1 - \eta = \mathbf{1.23\%}$$

---

#### Q.2 Show that for a binary source entropy is maximum when both messages are equiprobable. Find the maximum and minimum entropy values.
**Solution:**  
For a binary source with $P(x_1) = p$ and $P(x_2) = 1-p$:
$$H(p) = -p\log_2 p - (1-p)\log_2(1-p)$$
Differentiate and set to zero:
$$\frac{dH}{dp} = \log_2\frac{1-p}{p} = 0 \implies \frac{1-p}{p} = 1 \implies p = \tfrac{1}{2}$$
The second derivative is negative, so this is a **maximum**.

- **Maximum entropy** (at $p = 0.5$): $H = -\tfrac12\log_2\tfrac12 - \tfrac12\log_2\tfrac12 = \mathbf{1 \text{ bit/symbol}}$.
- **Minimum entropy** (at $p = 0$ or $p = 1$, a certain outcome): $H = \mathbf{0 \text{ bits/symbol}}$.

---

#### Q.3 Find the expression for channel capacity in the presence of white Gaussian noise; consider the upper limit as bandwidth B increases.
**Solution:**  
By the **Shannon-Hartley theorem**, for bandwidth $B$, signal power $S$ and noise power $N = N_0 B$:
$$C = B\log_2\!\left(1 + \frac{S}{N}\right) = B\log_2\!\left(1 + \frac{S}{N_0 B}\right) \text{ bits/s}$$
As $B \to \infty$, let $x = \dfrac{S}{N_0 B} \to 0$:
$$
\begin{aligned}
C_\infty &= \lim_{B\to\infty} \frac{S}{N_0}\cdot\frac{N_0 B}{S}\log_2\!\left(1 + \frac{S}{N_0 B}\right) \\
&= \frac{S}{N_0}\lim_{x\to 0}\frac{\log_2(1+x)}{x} = \frac{S}{N_0}\log_2 e = \mathbf{1.44\,\frac{S}{N_0}}
\end{aligned}
$$
So capacity does **not** grow without bound; it saturates at $1.44\,S/N_0$ — the **bandwidth-power trade-off**.

---

#### Q.4 For a (6,3) systematic linear block code, C4=d1⊕d3, C5=d1⊕d2⊕d3, C6=d1⊕d2. (a) Construct the generator matrix. (b) Find all code words.
**Solution:**

**(a)** With codeword $[d_1\,d_2\,d_3 \mid C_4\,C_5\,C_6]$, read the parity coefficients into $P$:
$$P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{bmatrix}, \qquad G = [\,I_3 \mid P\,] = \begin{bmatrix} 1 & 0 & 0 & 1 & 1 & 1 \\ 0 & 1 & 0 & 0 & 1 & 1 \\ 0 & 0 & 1 & 1 & 1 & 0 \end{bmatrix}$$

**(b)** Codewords $c = d \cdot G$ for all 8 data words:

| Data $d$ | Parity $C_4C_5C_6$ | Codeword |
| :---: | :---: | :---: |
| 000 | 000 | `000000` |
| 001 | 110 | `001110` |
| 010 | 011 | `010011` |
| 011 | 101 | `011101` |
| 100 | 111 | `100111` |
| 101 | 001 | `101001` |
| 110 | 100 | `110100` |
| 111 | 010 | `111010` |

Minimum nonzero weight $= 3$, so $d_{min} = 3$ (single-error correcting).

---

#### Q.5 Show that for a discrete channel H(X,Y)=H(X|Y)+H(Y) and I(X;Y)=H(X)-H(X|Y).
**Proof:**  
By definition of joint entropy and the product rule $p(x,y) = p(x\mid y)\,p(y)$:
$$
\begin{aligned}
H(X,Y) &= -\sum_{x,y} p(x,y)\log_2 p(x,y) \\
&= -\sum_{x,y} p(x,y)\log_2\big[p(x\mid y)\,p(y)\big] \\
&= -\sum_{x,y} p(x,y)\log_2 p(x\mid y) - \sum_{x,y} p(x,y)\log_2 p(y) \\
&= H(X\mid Y) + H(Y) \qquad \blacksquare
\end{aligned}
$$
**Mutual information** is the uncertainty removed about $X$ by observing $Y$:
$$I(X;Y) = H(X) - H(X\mid Y)$$
which is $\ge 0$, with equality iff $X$ and $Y$ are independent. $\blacksquare$

---

#### Q.6 A Gaussian channel has 1 MHz bandwidth. Calculate the channel capacity if S/N0 = 2×10³ Hz; also find the maximum (infinite-bandwidth) capacity C∞ = 1.44·S/N0.
**Solution:**  
*(Here $S/N_0 = 2\times10^3$ Hz, $B = 10^6$ Hz, and $N = N_0 B$, so $S/N = (S/N_0)/B$.)*

**Finite bandwidth:**
$$\frac{S}{N} = \frac{S/N_0}{B} = \frac{2\times10^3}{10^6} = 2\times10^{-3}$$
$$C = B\log_2\!\left(1 + \frac{S}{N}\right) = 10^6 \times \log_2(1.002) = 10^6 \times 0.002882 = \mathbf{2882 \text{ bits/s}}$$

**Infinite bandwidth:**
$$C_\infty = 1.44\cdot\frac{S}{N_0} = 1.44 \times 2\times10^3 = \mathbf{2880 \text{ bits/s}}$$
(The exact factor $\log_2 e = 1.4427$ gives $C_\infty = 2885$ bits/s.) Since $B \gg S/N_0$, the channel already operates near its power-limited ceiling, so $C \approx C_\infty$.

---

#### Q.7 Two BSCs are cascaded: first BSC correct prob 0.8 (crossover 0.2), second BSC correct prob 0.9 (crossover 0.1). With P(x1)=0.6, P(x2)=0.4, determine the overall transition matrix and find H(X) and H(Z).
**Solution:**  
Transition matrices (rows = input):
$$P_1 = \begin{bmatrix} 0.8 & 0.2 \\ 0.2 & 0.8 \end{bmatrix}, \qquad P_2 = \begin{bmatrix} 0.9 & 0.1 \\ 0.1 & 0.9 \end{bmatrix}$$
**Overall matrix** $P = P_1 P_2$:
$$P = \begin{bmatrix} (0.8)(0.9)+(0.2)(0.1) & (0.8)(0.1)+(0.2)(0.9) \\ (0.2)(0.9)+(0.8)(0.1) & (0.2)(0.1)+(0.8)(0.9) \end{bmatrix} = \begin{bmatrix} 0.74 & 0.26 \\ 0.26 & 0.74 \end{bmatrix}$$
This is an equivalent **BSC with crossover probability 0.26**.

**Source entropy:**
$$H(X) = -0.6\log_2 0.6 - 0.4\log_2 0.4 = 0.4422 + 0.5288 = \mathbf{0.971 \text{ bits}}$$

**Output probabilities:**
$$P(z_1) = (0.6)(0.74) + (0.4)(0.26) = 0.548, \qquad P(z_2) = 0.452$$
$$H(Z) = -0.548\log_2 0.548 - 0.452\log_2 0.452 = 0.4756 + 0.5177 = \mathbf{0.993 \text{ bits}}$$

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 For a (7,4) systematic code with G = [[1,0,0,0,1,1,1],[0,1,0,0,1,1,0],[0,0,1,0,1,0,1],[0,0,0,1,0,1,1]]: find code words for d=1001 and d=1110; decode the received word 1011100, compute the syndrome, and correct any single error.
**Solution:**  
$G = [\,I_4 \mid P\,]$ with $P = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{bmatrix}$, and the parity-check matrix $H = [\,P^T \mid I_3\,]$:
$$H = \begin{bmatrix} 1 & 1 & 1 & 0 & 1 & 0 & 0 \\ 1 & 1 & 0 & 1 & 0 & 1 & 0 \\ 1 & 0 & 1 & 1 & 0 & 0 & 1 \end{bmatrix}$$

**Encoding** (parity $= d\cdot P$, appended to data):
- $d = 1001$: parity $= $ row$_1 \oplus$ row$_4 = [1,1,1]\oplus[0,1,1] = [1,0,0]$ → codeword $= \mathbf{1001100}$.
- $d = 1110$: parity $= $ row$_1 \oplus$ row$_2 \oplus$ row$_3 = [1,1,1]\oplus[1,1,0]\oplus[1,0,1] = [1,0,0]$ → codeword $= \mathbf{1110100}$.

**Decoding** $r = 1011100$. Syndrome $s = H\cdot r^T$:
$$
\begin{aligned}
s_1 &= 1{+}0{+}1{+}0{+}1{+}0{+}0 = 1 \\
s_2 &= 1{+}0{+}0{+}1{+}0{+}0{+}0 = 0 \\
s_3 &= 1{+}0{+}1{+}1{+}0{+}0{+}0 = 1
\end{aligned}
\quad\Rightarrow\quad s = \mathbf{101}
$$
Syndrome $101$ equals **column 3** of $H$ → single error in **bit position 3**. Flipping bit 3 of $r$:
$$\hat{c} = 10\underline{0}1100 = \mathbf{1001100} \implies \text{decoded data} = \mathbf{1001}$$

---

#### Q.2 Explain convolutional codes with an example and decode using Viterbi decoding (rate-1/2 encoder with generators (111,101); show the trellis).
**Solution:**  
A **rate-1/2 convolutional encoder** has $K=3$ (2 memory bits, 4 states). With state $(m_1, m_2)$ = last two inputs and generators $g_1 = 111$, $g_2 = 101$:
$$v_1 = u \oplus m_1 \oplus m_2, \qquad v_2 = u \oplus m_2, \qquad \text{next state} = (u, m_1)$$

**Trellis / state transition table** (output `v1 v2`):

| State | input 0 → (next, out) | input 1 → (next, out) |
| :---: | :---: | :---: |
| 00 | (00, `00`) | (10, `11`) |
| 01 | (00, `11`) | (10, `00`) |
| 10 | (01, `10`) | (11, `01`) |
| 11 | (01, `01`) | (11, `10`) |

**Encoding** message $u = 1\,0\,1$ (flush with `00`), from state 00:
$$u=1 \to 11,\ u=0 \to 10,\ u=1 \to 00,\ \text{flush }0 \to 10,\ \text{flush }0 \to 11$$
Transmitted $= $ `11 10 00 10 11`.

**Viterbi decoding** of received $r = $ `11 10 01 10 11` (one error, 3rd pair). Cumulative Hamming path metrics (survivor shown):

| Stage (rx) | $\mu(00)$ | $\mu(01)$ | $\mu(10)$ | $\mu(11)$ |
| :---: | :---: | :---: | :---: | :---: |
| 1 (`11`) | 2 | – | **0** | – |
| 2 (`10`) | 3 | **0** | 3 | 2 |
| 3 (`01`) | 1 | 2 | 1 | 3 |
| 4 (`10`) | 2 | **1** | 2 | 3 |
| 5 (`11`) | **1** | 3 | 2 | 3 |

The minimum terminal metric is **1** at state 00. Tracing back the survivors gives the input path $1\,0\,1\,0\,0$; dropping the 2 flush bits:
$$\text{Decoded message} = \mathbf{101} \quad (\text{single error corrected})$$

---

#### Q.3 A source {S1,S2} with probabilities 0.8 and 0.2. Obtain the Shannon-Fano code for its 2nd and 3rd extensions and calculate efficiency for each case.
**Solution:**  
First, $H(S) = -0.8\log_2 0.8 - 0.2\log_2 0.2 = 0.2575 + 0.4644 = \mathbf{0.7219}$ bits/symbol.
(First order: codes `0`,`1`, $\bar L = 1$, $\eta = 72.19\%$.)

**2nd extension** (pairs), $H(S^2) = 2H(S) = 1.4439$ bits/pair:

| Pair | $p$ | Code | $l$ |
| :---: | :---: | :---: | :---: |
| $S_1S_1$ | 0.64 | `0` | 1 |
| $S_1S_2$ | 0.16 | `10` | 2 |
| $S_2S_1$ | 0.16 | `110` | 3 |
| $S_2S_2$ | 0.04 | `111` | 3 |

$$\bar{L}_2 = 0.64(1)+0.16(2)+0.16(3)+0.04(3) = 1.56 \text{ bits/pair}$$
$$\eta_2 = \frac{1.4439}{1.56} = \mathbf{92.56\%}$$

**3rd extension** (triples), $H(S^3) = 3H(S) = 2.1658$ bits/triple:

| Triple | $p$ | Code | $l$ |
| :---: | :---: | :---: | :---: |
| $S_1S_1S_1$ | 0.512 | `0` | 1 |
| $S_1S_1S_2$ | 0.128 | `100` | 3 |
| $S_1S_2S_1$ | 0.128 | `101` | 3 |
| $S_2S_1S_1$ | 0.128 | `110` | 3 |
| $S_1S_2S_2$ | 0.032 | `11100` | 5 |
| $S_2S_1S_2$ | 0.032 | `11101` | 5 |
| $S_2S_2S_1$ | 0.032 | `11110` | 5 |
| $S_2S_2S_2$ | 0.008 | `11111` | 5 |

$$\bar{L}_3 = 0.512(1) + 3(0.128)(3) + 3(0.032)(5) + 0.008(5) = 2.184 \text{ bits/triple}$$
$$\eta_3 = \frac{2.1658}{2.184} = \mathbf{99.17\%}$$

**Conclusion:** Efficiency rises with the extension order — $72.19\% \to 92.56\% \to 99.17\%$ — illustrating Shannon's source-coding theorem.

---

#### Q.4 Write short notes on any two: (a) Hamming code, (c) Cyclic Codes.
**Answer:**

**(a) Hamming Code:** A single-error-correcting linear block code with parameters $(n,k) = (2^m - 1,\ 2^m - 1 - m)$ for $m \ge 2$ (e.g. $(7,4)$, $(15,11)$). Its $m \times n$ parity-check matrix $H$ has **all $2^m - 1$ nonzero $m$-bit columns**, so $d_{min} = 3$ ($t = 1$). Decoding: the syndrome $s = H r^T$ directly gives the **binary address** of the erroneous bit.

**(c) Cyclic Codes:** A subclass of linear block codes closed under **cyclic shifts** — if $(c_0 c_1 \dots c_{n-1})$ is a codeword, so is $(c_{n-1} c_0 \dots c_{n-2})$. Each is described by a **generator polynomial** $g(x)$ of degree $n-k$ that divides $x^n - 1$. Encoding $c(x) = m(x)g(x)$; error detection uses the remainder (syndrome) $r(x) \bmod g(x)$. They allow simple **shift-register** encoders/decoders (e.g. CRC, BCH, Reed-Solomon).

---

#### Q.5 State the Shannon-Hartley theorem and its implications. How does channel coding help detect and correct errors? Explain with a parity example.
**Answer:**  
**Shannon-Hartley theorem:** The capacity of a band-limited AWGN channel is
$$C = B\log_2\!\left(1 + \frac{S}{N}\right) \text{ bits/s}$$
where $B$ is bandwidth and $S/N$ the signal-to-noise ratio.

**Implications:**
- Error-free transmission is possible for any rate $R < C$ (with suitable coding); impossible for $R > C$.
- Capacity trades off **bandwidth vs SNR** — the same $C$ can be achieved with large $B$ / low SNR or vice versa.
- As $B \to \infty$, $C \to 1.44\,S/N_0$ (power-limited ceiling).

**Channel coding** adds controlled redundancy so the receiver can detect/correct errors. **Single parity example:** append a parity bit making total 1-count even. Data `1011` has three 1s (odd) → append `1` → `10111` (even). If one bit flips in transit, the received parity becomes **odd**, flagging the error. A single parity bit detects any **odd number of errors** but cannot locate/correct them; richer codes (Hamming, cyclic) add more parity bits to pinpoint and correct them.

---

## Paper 2: B.Tech. V-Sem (Main/Back) Exam Nov/Dec 2025 (`5E1751`)

- **Course / Subject:** `5CS3-01` Information Theory and Coding (`CS, CCS, CIT, AI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Define entropy in information theory.
**Answer:**  
**Entropy** $H(X) = -\sum_i p_i \log_2 p_i$ bits/symbol is the **average information content** (average uncertainty) per symbol emitted by a source. It is maximum when all symbols are equiprobable.

---

#### Q.2 What is mutual information?
**Answer:**  
**Mutual information** $I(X;Y) = H(X) - H(X\mid Y)$ measures the information that the received symbols $Y$ convey about the transmitted symbols $X$ — i.e. the uncertainty about $X$ removed by observing $Y$.

---

#### Q.3 What is the difference between prefix code and block code?
**Answer:**  
A **prefix code** is a variable-length code where no codeword is a prefix of another (instantly decodable). A **block code** maps each fixed-length source block to a fixed-length codeword (equal-length words).

---

#### Q.4 Write a short note on Shannon's source coding theorem.
**Answer:**  
**Shannon's source coding theorem:** the average codeword length per symbol of any uniquely decodable code satisfies $\bar L \ge H(X)$, and $\bar L$ can be made arbitrarily close to $H(X)$ by coding long blocks. Thus $H(X)$ is the fundamental **lower limit** of lossless compression.

---

#### Q.5 Define channel capacity.
**Answer:**  
**Channel capacity** is the maximum mutual information over all input distributions:
$$C = \max_{p(x)} I(X;Y) \text{ bits/symbol}$$
It is the highest rate at which information can be transmitted with arbitrarily low error.

---

#### Q.6 What is meant by the minimum distance of a block code?
**Answer:**  
The **minimum distance** $d_{min}$ is the smallest Hamming distance between any two distinct codewords (equivalently the minimum weight of a nonzero codeword). It fixes the code's power: detect $d_{min}-1$ errors, correct $t = \lfloor (d_{min}-1)/2 \rfloor$.

---

#### Q.7 Define Galois Field (GF) in one line.
**Answer:**  
A **Galois Field** $GF(p^m)$ is a finite field with $p^m$ elements ($p$ prime) in which addition and multiplication are closed, associative, commutative, distributive, and every nonzero element has an inverse.

---

#### Q.8 Write any two properties of cyclic codes.
**Answer:**  
(i) Any **cyclic shift** of a codeword is also a codeword. (ii) Every codeword polynomial is a **multiple of the generator polynomial** $g(x)$, where $g(x)$ divides $x^n - 1$.

---

#### Q.9 What is a convolutional encoder?
**Answer:**  
A **convolutional encoder** is a shift-register machine producing $n$ output bits for every $k$ input bits, where each output depends on the current input **and** on stored previous inputs (memory), giving code rate $k/n$.

---

#### Q.10 Name the three major representations of convolutional codes.
**Answer:**  
(i) **State (transition) diagram**, (ii) **Code tree diagram**, (iii) **Trellis diagram**.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Derive the expression for entropy of a binary source. Explain uncertainty and information with examples.
**Solution:**  
A binary source emits $x_1$ with probability $p$ and $x_2$ with $1-p$. Entropy:
$$H(p) = -p\log_2 p - (1-p)\log_2(1-p) \text{ bits/symbol}$$
- At $p = 0.5$: $H = 1$ bit (**maximum uncertainty** — a fair coin; outcome totally unpredictable).
- At $p = 0$ or $1$: $H = 0$ bit (**no uncertainty** — a certain outcome carries no information).

**Information** of an event is $I = -\log_2 p$: a rare event ($p$ small) carries large information, a common event little. *Example:* "it will snow in a desert" (rare) is far more informative than "the sun rose today" (certain, $I=0$).

---

#### Q.2 Explain Huffman coding with an example.
**Solution:**  
**Huffman coding** builds an optimal prefix code bottom-up: repeatedly merge the **two least-probable symbols** into a node (assigning `0`/`1` to the branches) until one root remains; the code of each symbol is the root-to-leaf label sequence.

*Example:* $p = \{0.4, 0.2, 0.2, 0.1, 0.1\}$.

| Symbol | $p$ | Code | $l$ |
| :---: | :---: | :---: | :---: |
| A | 0.4 | `00` | 2 |
| B | 0.2 | `10` | 2 |
| C | 0.2 | `11` | 2 |
| D | 0.1 | `010` | 3 |
| E | 0.1 | `011` | 3 |

$$\bar{L} = 0.4(2) + 0.2(2) + 0.2(2) + 0.1(3) + 0.1(3) = \mathbf{2.2 \text{ bits}}$$
$$H = 2.122 \text{ bits}, \qquad \eta = \frac{2.122}{2.2} = \mathbf{96.45\%}$$

---

#### Q.3 Describe Shannon-Fano coding with a suitable source and probability table.
**Solution:**  
**Shannon-Fano** procedure: (1) list symbols in **descending probability**; (2) split the list into two groups of nearly equal total probability; (3) assign `0` to the upper group, `1` to the lower; (4) repeat recursively within each group.

*Example (dyadic source):* $p = \{0.5, 0.25, 0.125, 0.125\}$.

| Symbol | $p$ | Code | $l$ |
| :---: | :---: | :---: | :---: |
| $s_1$ | 0.5 | `0` | 1 |
| $s_2$ | 0.25 | `10` | 2 |
| $s_3$ | 0.125 | `110` | 3 |
| $s_4$ | 0.125 | `111` | 3 |

$$\bar{L} = 0.5(1)+0.25(2)+0.125(3)+0.125(3) = 1.75 \text{ bits}$$
$$H = 1.75 \text{ bits} \implies \eta = \mathbf{100\%} \text{ (perfect, since all } p_i \text{ are powers of } \tfrac12).$$

---

#### Q.4 Define linear block codes. Show encoding and decoding using generator and parity-check matrices.
**Solution:**  
A **linear block code** $(n,k)$ maps $k$ data bits to an $n$-bit codeword such that any sum of codewords is a codeword. Systematic form: $G = [\,I_k \mid P\,]$, $H = [\,P^T \mid I_{n-k}\,]$.

*Example — (6,3) code,* $P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{bmatrix}$:
$$G = \begin{bmatrix} 1 & 0 & 0 & 1 & 1 & 1 \\ 0 & 1 & 0 & 0 & 1 & 1 \\ 0 & 0 & 1 & 1 & 1 & 0 \end{bmatrix}, \quad H = \begin{bmatrix} 1 & 0 & 1 & 1 & 0 & 0 \\ 1 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{bmatrix}$$

**Encoding** $d = 101$: $c = d\cdot G = \mathbf{101001}$.

**Decoding** received $r = 001001$ (bit 1 in error). Syndrome:
$$s = H r^T = \mathbf{111}$$
This equals **column 1** of $H$ → error in bit 1. Correcting: $\hat c = 101001$, decoded data $= \mathbf{101}$.

---

#### Q.5 Explain the basic polynomial operations over a Galois Field (GF).
**Solution:**  
Over $GF(2^m)$, elements are polynomials of degree $< m$ with coefficients in $GF(2)$; arithmetic is **modulo a primitive polynomial** $p(x)$ and coefficients are reduced mod 2.

*Using $GF(2^3)$ with $p(x) = x^3 + x + 1$ (so $x^3 \equiv x + 1$):*

- **Addition (XOR of coefficients):**
$$(x^2 + 1) + (x^2 + x) = x + 1$$
- **Multiplication (then reduce mod $p(x)$):**
$$
\begin{aligned}
(x^2 + 1)(x + 1) &= x^3 + x^2 + x + 1 \\
&\equiv (x + 1) + x^2 + x + 1 \pmod{p(x)} \\
&= x^2 \quad (\text{since } x^3 \equiv x+1,\ 1+1=0,\ x+x=0)
\end{aligned}
$$

---

#### Q.6 Construct a cyclic code using a given generator polynomial.
**Solution:**  
For a $(7,4)$ cyclic code, take $g(x) = x^3 + x + 1$ (degree $n-k = 3$, divides $x^7 - 1$).

**Systematic encoding** of message $d = 1000$, i.e. $m(x) = 1$:
$$x^{n-k} m(x) = x^3; \qquad x^3 \bmod g(x) = x + 1 \ \ (\text{remainder / parity})$$
$$c(x) = x^3 m(x) + [\,x^3 m(x) \bmod g(x)\,] = x^3 + (x + 1) = x^3 + x + 1$$
Codeword $[p_0\,p_1\,p_2 \mid d_0 d_1 d_2 d_3] = \mathbf{1101000}$. Repeating for all 16 messages gives the full cyclic code; each codeword polynomial is a multiple of $g(x)$.

---

#### Q.7 Draw the code tree and trellis diagram for a rate-1/2 convolutional code.
**Solution:**  
Using the encoder $g_1 = 111$, $g_2 = 101$ (4 states; `0`→upper branch, `1`→lower, branch label = output `v1 v2`):

**Code tree** (first two input bits from state 00):
```text
                 u=0  00 ─────────── (state 00)
   start 00 ─────┤
                 u=1  11 ─── u=0  10 (state 01)
                          └── u=1  01 (state 11)
```

**Trellis diagram** (states on the left; solid = input 0, dashed = input 1):
```text
          input 0 / out        input 1 / out
  00 ──────── 00 ───────► 00      ╲ 11 ─► 10
  01 ──────── 11 ───────► 00      ╲ 00 ─► 10
  10 ──────── 10 ───────► 01      ╲ 01 ─► 11
  11 ──────── 01 ───────► 01      ╲ 10 ─► 11
```

| State | in 0 → (next, out) | in 1 → (next, out) |
| :---: | :---: | :---: |
| 00 | (00, `00`) | (10, `11`) |
| 01 | (00, `11`) | (10, `00`) |
| 10 | (01, `10`) | (11, `01`) |
| 11 | (01, `01`) | (11, `10`) |

The trellis repeats this stage left-to-right for each input bit; the code tree is its unfolded (non-merging) version.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Discuss the source and channel coding theorems in detail. Derive expressions and give examples.
**Answer:**

**Source coding theorem (noiseless):** For a DMS of entropy $H(X)$, any uniquely decodable binary code has average length $\bar L \ge H(X)$, and codes exist with
$$H(X) \le \bar{L} < H(X) + 1.$$
Coding the $n$-th extension gives $H(X) \le \bar{L}_n/n < H(X) + 1/n \to H(X)$. *Derivation sketch:* minimizing $\bar L = \sum p_i l_i$ subject to Kraft's $\sum 2^{-l_i} \le 1$ (Lagrange multipliers) yields the ideal length $l_i = -\log_2 p_i$, giving $\bar L = H(X)$. *Example:* the dyadic source $\{0.5,0.25,0.125,0.125\}$ achieves $\bar L = H = 1.75$ bits exactly.

**Channel coding theorem (noisy):** For a channel of capacity $C$, if the transmission rate $R < C$ there exist codes with error probability $\to 0$ as block length $\to \infty$; if $R > C$ reliable communication is impossible. Capacity $C = \max_{p(x)} I(X;Y)$. *Example:* a BSC with crossover $p$ has
$$C = 1 + p\log_2 p + (1-p)\log_2(1-p) \text{ bits/symbol},$$
e.g. $p = 0.1 \Rightarrow C = 0.531$ bits/symbol. Rates below this are achievable with coding (e.g. LDPC, turbo codes approach $C$).

---

#### Q.2 Explain Huffman and Lempel-Ziv coding. Compare their compression efficiency.
**Answer:**

**Huffman coding** is a **statistical, fixed-model** method: it needs the symbol probabilities in advance and builds an optimal prefix code by merging the two least-likely symbols repeatedly. It is optimal for symbol-by-symbol coding of a known memoryless source, giving $\bar L$ within 1 bit of $H(X)$.

**Lempel-Ziv (LZ77/LZ78/LZW)** is a **universal, dictionary-based, adaptive** method: it requires **no prior statistics**, instead parsing the stream into previously unseen phrases and building a dictionary on the fly; repeated phrases are replaced by short dictionary indices (pointers).

**Comparison:**

| Aspect | Huffman | Lempel-Ziv |
| :--- | :--- | :--- |
| Model | Needs known probabilities | Universal / adaptive |
| Unit coded | Single symbols | Variable-length phrases |
| Exploits | Symbol frequency | Repetition / correlation |
| Efficiency | Optimal for i.i.d. source | Approaches entropy for long/correlated data; better on real files/text |

For short i.i.d. data Huffman is near-optimal; for long, structured data (text, code) **Lempel-Ziv typically compresses better** because it captures inter-symbol redundancy. It underpins ZIP, GIF and PNG.

---

#### Q.3 Explain systematic and non-systematic linear block codes. How do you convert a non-systematic generator matrix into systematic form?
**Answer:**  
In a **systematic code** the codeword carries the $k$ message bits unchanged plus $(n-k)$ parity bits: $c = [\,d \mid \text{parity}\,]$ and $G = [\,I_k \mid P\,]$. In a **non-systematic code** the message bits are not explicitly present; $G$ is a general full-rank $k \times n$ matrix.

**Conversion to systematic form** applies **elementary row operations** (and, if necessary, column permutations) to reduce $G$ to $[\,I_k \mid P\,]$ — i.e. Gauss-Jordan elimination over $GF(2)$. The resulting code is equivalent (same distance properties).

*Example:*
$$G = \begin{bmatrix} 1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 1 \end{bmatrix} \xrightarrow{R_2 \to R_1 \oplus R_2} \begin{bmatrix} 1 & 1 & 0 & 1 \\ 0 & 1 & 1 & 0 \end{bmatrix} \xrightarrow{R_1 \to R_1 \oplus R_2} \begin{bmatrix} 1 & 0 & 1 & 1 \\ 0 & 1 & 1 & 0 \end{bmatrix} = [\,I_2 \mid P\,]$$
with $P = \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}$.

---

#### Q.4 Describe the working of a cyclic encoder and decoder using generator and parity-check polynomials.
**Answer:**  
A cyclic $(n,k)$ code uses a **generator polynomial** $g(x)$ of degree $n-k$ dividing $x^n-1$, and a **parity-check polynomial** $h(x) = (x^n-1)/g(x)$ of degree $k$.

**Encoder** (systematic, using an $(n-k)$-stage shift register with feedback taps from $g(x)$):
1. Multiply message by $x^{n-k}$: form $x^{n-k}m(x)$.
2. Divide by $g(x)$ to get remainder $r(x)$ (the parity).
3. Codeword $c(x) = x^{n-k}m(x) + r(x)$, which is divisible by $g(x)$.

**Decoder:**
1. Feed received $r'(x)$ into a divider-by-$g(x)$ register; the remainder is the **syndrome** $s(x) = r'(x) \bmod g(x)$.
2. If $s(x) = 0$, no detectable error (since valid codewords satisfy $c(x) \cdot h(x) \equiv 0 \bmod (x^n-1)$).
3. If $s(x) \ne 0$, the syndrome pattern (via a Meggitt decoder / error-trapping) identifies the error location, which is then corrected by XOR. Shift-register realization makes encoding/decoding hardware-efficient.

---

#### Q.5 Explain the Viterbi algorithm for decoding convolutional codes. Derive its logic with an example.
**Answer:**  
The **Viterbi algorithm** is a **maximum-likelihood** decoder that finds the trellis path closest (minimum Hamming distance, for a hard-decision BSC) to the received sequence, efficiently via dynamic programming.

**Logic / steps:**
1. At each trellis stage, for every state compute the **branch metric** (Hamming distance between received bits and each branch's output).
2. Add it to the previous path metric → candidate path metrics.
3. For each state keep only the **survivor** (minimum-metric incoming path); discard the rest (Add-Compare-Select).
4. After the last stage, **trace back** the survivor at the terminal state to recover the input sequence.

**Example** (encoder $g_1=111$, $g_2=101$): transmitted `11 10 00 10 11`, received `11 10 01 10 11` (1 error). The survivor path metrics evolve as:

| Stage (rx) | $\mu(00)$ | $\mu(01)$ | $\mu(10)$ | $\mu(11)$ |
| :---: | :---: | :---: | :---: | :---: |
| 1 (`11`) | 2 | – | **0** | – |
| 2 (`10`) | 3 | **0** | 3 | 2 |
| 3 (`01`) | 1 | 2 | 1 | 3 |
| 4 (`10`) | 2 | **1** | 2 | 3 |
| 5 (`11`) | **1** | 3 | 2 | 3 |

The terminal survivor (state 00, metric **1**) traces back to inputs $1\,0\,1\,0\,0$ → **decoded message `101`**, correcting the single error. Complexity grows linearly with length (vs exponentially for brute force).

---

## Paper 3: B.Tech. V-Sem (Main/Back) Exam 2024 (`5E1751`)

- **Course / Subject:** `5CIT3-01` Information Theory and Coding (`CS, CCS, CIT` — CSE-IoT)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Explain the property of Mutual information.
**Answer:**  
Mutual information is **symmetric** $I(X;Y) = I(Y;X)$, **non-negative** $I(X;Y) \ge 0$ (zero iff $X,Y$ independent), and relates to entropies by $I(X;Y) = H(X) - H(X\mid Y) = H(X)+H(Y)-H(X,Y)$.

---

#### Q.2 Prove the statement "The sun rises in the east" contains zero amount of information.
**Answer:**  
This is a **certain event**, so its probability $p = 1$. The information content is:
$$I = -\log_2 p = -\log_2(1) = 0 \text{ bits}$$
A certain (fully predictable) statement therefore conveys **zero information**.

---

#### Q.3 Define Kraft Inequality.
**Answer:**  
For a uniquely decodable (instantaneous) code over an alphabet of size $D$ with codeword lengths $l_1, \dots, l_q$:
$$\sum_{i=1}^{q} D^{-l_i} \le 1$$
It is the necessary and sufficient condition for a prefix code with those lengths to exist.

---

#### Q.4 What is a Prefix code?
**Answer:**  
A **prefix (instantaneous) code** is a variable-length code in which **no codeword is a prefix** of any other, so a received stream is uniquely and instantly decodable without lookahead. *Example:* $\{0, 10, 110, 111\}$.

---

#### Q.5 Compare Burst error and Random error.
**Answer:**  
A **random error** affects bits independently and scattered in position (e.g. AWGN). A **burst error** affects a contiguous block of bits over a short span (e.g. fading, scratches); burst length = span from first to last error bit.

---

#### Q.6 Explain two properties of a Galois field.
**Answer:**  
(i) It has a **finite number of elements** $q = p^m$ and both operations are closed with inverses. (ii) Its nonzero elements form a **cyclic multiplicative group**, generated by a **primitive element** $\alpha$ whose powers produce all nonzero elements.

---

#### Q.7 Classify the types of Linear block codes.
**Answer:**  
Linear block codes include **Repetition codes, Hamming codes, Cyclic codes** (BCH, Reed-Solomon, CRC), **Reed-Muller codes**, and **LDPC codes**; they may be **systematic** or **non-systematic**.

---

#### Q.8 What is the value of the Syndrome vector for error-free transmission?
**Answer:**  
For an error-free received word, the syndrome is the **all-zero vector**:
$$s = r\,H^T = \mathbf{0}$$
because a valid codeword satisfies $c\,H^T = 0$.

---

#### Q.9 Differentiate between a State diagram and a Trellis diagram.
**Answer:**  
A **state diagram** shows the encoder's states and transitions **without time** (a static graph). A **trellis diagram** unfolds the state diagram **over time**, with one column of states per input interval, showing all possible paths.

---

#### Q.10 Define Standard Array.
**Answer:**  
A **standard array** is a decoding table listing all $2^n$ received words arranged in $2^k$ columns (headed by codewords) and $2^{n-k}$ rows (cosets, each headed by a minimum-weight **coset leader** = correctable error pattern).

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Show that H(X,Y)=H(X|Y)+H(Y), and H(X,Y)=H(X)+H(Y) when X and Y are independent.
**Proof:**  
Using $p(x,y) = p(x\mid y)p(y)$:
$$
\begin{aligned}
H(X,Y) &= -\sum_{x,y} p(x,y)\log_2 p(x,y) \\
&= -\sum_{x,y} p(x,y)\log_2 p(x\mid y) - \sum_{x,y} p(x,y)\log_2 p(y) \\
&= H(X\mid Y) + H(Y)
\end{aligned}
$$
If $X$ and $Y$ are **independent**, then $p(x\mid y) = p(x)$, so $H(X\mid Y) = H(X)$, giving:
$$H(X,Y) = H(X) + H(Y) \qquad \blacksquare$$

---

#### Q.2 Illustrate the concept of Systematic and Non-systematic code.
**Answer:**  
In a **systematic code** the message bits appear unchanged in the codeword plus appended parity: $c = [\,\underbrace{d_1 d_2 d_3}_{\text{data}} \mid \underbrace{p_1 p_2 p_3}_{\text{parity}}\,]$, from $G = [\,I_k \mid P\,]$.
*Example:* data `101` → codeword `101 | 001`.

In a **non-systematic code** the data bits are **not directly visible**; the codeword is a general linear combination of $G$'s rows (e.g. $c = m(x)g(x)$ in a non-systematic cyclic code). Both protect equally, but systematic codes allow the message to be read off directly before correction.

---

#### Q.3 Five outcomes have P = {0.2, 0.2, 0.18, 0.15, 0.05}. Determine the entropy and information rate.
**Solution:**  
*(Assumption: the printed probabilities sum to $0.78$, not $1$. We **normalize** by dividing each by $0.78$ to form a valid PMF.)*

Normalized: $\{0.2564, 0.2564, 0.2308, 0.1923, 0.0641\}$.

**Entropy:**
$$
\begin{aligned}
H(X) &= -\sum_i p_i \log_2 p_i \\
&= 2(0.5035) + 0.4882 + 0.4574 + 0.2541 \\
&= \mathbf{2.207 \text{ bits/symbol}}
\end{aligned}
$$

**Information rate:** $R = r_s \cdot H(X)$, where $r_s$ is the symbol (message) rate. Since $r_s$ is not specified, assuming $r_s = 1$ symbol/s gives $R = \mathbf{2.207 \text{ bits/s}}$ (for any $r_s$, $R = 2.207\,r_s$ bits/s).

---

#### Q.4 Explain the Viterbi algorithm in detail.
**Answer:**  
The **Viterbi algorithm** performs **maximum-likelihood sequence decoding** of convolutional codes on the trellis using dynamic programming:

1. **Branch metric:** at each stage compute the Hamming distance (hard decision) between the received $n$-bit group and each branch's expected output.
2. **Path metric (Add):** add the branch metric to the accumulated metric of the originating state.
3. **Compare-Select:** at every state, retain only the **survivor** — the incoming path with the smallest cumulative metric — and store it.
4. **Trace-back:** after the final stage, start from the state with the minimum metric and follow survivor pointers backward to recover the most likely input sequence.

It reduces the exponential search of all paths to a computation **linear in sequence length**, making ML decoding practical. (A worked trellis example is given in Paper 2, Part C, Q.5.)

---

#### Q.5 A DMS has four messages {1/2, 1/4, 1/8, 1/8}. Construct a Shannon-Fano code and determine its efficiency.
**Solution:**

| Symbol | $p$ | Code | $l$ |
| :---: | :---: | :---: | :---: |
| $s_1$ | 1/2 | `0` | 1 |
| $s_2$ | 1/4 | `10` | 2 |
| $s_3$ | 1/8 | `110` | 3 |
| $s_4$ | 1/8 | `111` | 3 |

**Average length:**
$$\bar{L} = \tfrac12(1) + \tfrac14(2) + \tfrac18(3) + \tfrac18(3) = \mathbf{1.75 \text{ bits}}$$
**Entropy:**
$$H(X) = \tfrac12(1) + \tfrac14(2) + \tfrac18(3) + \tfrac18(3) = 1.75 \text{ bits}$$
**Efficiency:**
$$\eta = \frac{H(X)}{\bar{L}} = \frac{1.75}{1.75} = \mathbf{100\%}$$
(Perfect, since all probabilities are powers of $\tfrac12$.)

---

#### Q.6 A continuous source over a white-Gaussian channel has bandwidth 10 MHz and S/N = 100. What is the channel capacity?
**Solution:**  
By the Shannon-Hartley theorem:
$$
\begin{aligned}
C &= B\log_2\!\left(1 + \frac{S}{N}\right) = 10 \times 10^6 \times \log_2(1 + 100) \\
&= 10^7 \times \log_2(101) = 10^7 \times 6.658 \\
&= \mathbf{6.658 \times 10^7 \text{ bits/s} \ (\approx 66.58 \text{ Mbit/s})}
\end{aligned}
$$

---

#### Q.7 Derive the expression for channel capacity when bandwidth becomes infinite.
**Solution:**  
With $N = N_0 B$, capacity is $C = B\log_2\!\left(1 + \dfrac{S}{N_0 B}\right)$. Let $x = \dfrac{S}{N_0 B}$:
$$
\begin{aligned}
C_\infty &= \lim_{B\to\infty} B\log_2\!\left(1 + \frac{S}{N_0 B}\right) \\
&= \frac{S}{N_0}\lim_{x\to 0}\frac{\log_2(1+x)}{x} = \frac{S}{N_0}\log_2 e \\
&= \mathbf{1.44\,\frac{S}{N_0} \text{ bits/s}}
\end{aligned}
$$
Thus even with infinite bandwidth, capacity is **finite** and limited by signal power to noise-PSD ratio (**Shannon limit**).

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Construct Huffman code for P = {0.49, 0.14, 0.14, 0.07, 0.07, 0.04, 0.02, 0.02, 0.01}. Determine efficiency.
**Solution:**  
Repeatedly merge the two smallest probabilities:

| Symbol | $p$ | Code | $l$ |
| :---: | :---: | :---: | :---: |
| $x_1$ | 0.49 | `0` | 1 |
| $x_2$ | 0.14 | `110` | 3 |
| $x_3$ | 0.14 | `111` | 3 |
| $x_4$ | 0.07 | `1010` | 4 |
| $x_5$ | 0.07 | `1011` | 4 |
| $x_6$ | 0.04 | `1000` | 4 |
| $x_7$ | 0.02 | `100111` | 6 |
| $x_8$ | 0.02 | `10010` | 5 |
| $x_9$ | 0.01 | `100110` | 6 |

**Average length:**
$$
\begin{aligned}
\bar{L} &= 0.49(1) + 2(0.14)(3) + 2(0.07)(4) + 0.04(4) \\
&\quad + 0.02(6) + 0.02(5) + 0.01(6) \\
&= 0.49 + 0.84 + 0.56 + 0.16 + 0.12 + 0.10 + 0.06 = \mathbf{2.33 \text{ bits}}
\end{aligned}
$$
**Entropy:**
$$H(X) = -\sum_i p_i\log_2 p_i = \mathbf{2.314 \text{ bits}}$$
**Efficiency:**
$$\eta = \frac{H(X)}{\bar{L}} = \frac{2.314}{2.33} = \mathbf{99.29\%}$$

---

#### Q.2 The generator polynomial of a (6,3) cyclic code is g(x)=1+x². (a) Find all code words. (b) How many errors can this code correct?
**Solution:**  
*(Note: $g(x) = 1 + x^2$ has degree 2, so with block length $n = 6$ it yields $k = n - \deg g = 4$, i.e. a $(6,4)$ cyclic code — the printed "$(6,3)$" is inconsistent with a degree-2 generator. We honor the generator as printed and generate the $(6,4)$ code; $g(x)=1+x^2$ indeed divides $x^6+1$.)*

**(a)** Non-systematic encoding $c(x) = m(x)\,g(x)$ for all 16 four-bit messages ($m = m_0 m_1 m_2 m_3$), giving $c_j = m_j \oplus m_{j-2}$:

| $m$ | Codeword | $m$ | Codeword |
| :---: | :---: | :---: | :---: |
| 0000 | `000000` | 1000 | `101000` |
| 0100 | `010100` | 1100 | `111100` |
| 0010 | `001010` | 1010 | `100010` |
| 0001 | `000101` | 1001 | `101101` |
| 0110 | `011110` | 1110 | `111110` |
| 0101 | `010001` | 1101 | `111001` |
| 0011 | `001111` | 1011 | `100111` |
| 0111 | `011011` | 1111 | `110011` |

**(b)** The minimum nonzero weight is **2** (e.g. `101000`), so $d_{min} = 2$. Error-correcting capability:
$$t = \left\lfloor \frac{d_{min}-1}{2} \right\rfloor = \left\lfloor \frac{1}{2} \right\rfloor = \mathbf{0}$$
It **corrects 0 errors** but can **detect** $d_{min} - 1 = \mathbf{1}$ (single) error — consistent with $g(x) = (1+x)^2$ producing only even-structured codewords.

---

#### Q.3 Write short notes on: (a) Sequential decoding, (b) Transfer function of a convolutional code.
**Answer:**

**(a) Sequential decoding:** A suboptimal but efficient decoding method for convolutional codes that explores the **code tree** one path at a time, extending the most promising branch guided by the **Fano metric** (which rewards agreement with the received sequence and penalizes added length). Unlike Viterbi (which examines all states each stage), its computational effort is **variable** — small at good SNR, large during noisy bursts (with possible backtracking). It suits codes with **large constraint lengths** where Viterbi's state count is prohibitive. Fano and stack algorithms are the common variants.

**(b) Transfer function of a convolutional code:** Obtained from the **state diagram** by splitting the all-zero state into start/end nodes and labeling each branch with $D^{d}L N^{i}$, where $d$ = output weight, $L$ counts branch length and $N$ = input-1 weight. Solving the signal-flow graph (Mason's rule) yields:
$$T(D, L, N) = \sum_{d} a_d\, D^{d} L^{\ell} N^{n}$$
The exponent of the lowest-order $D$ term gives the code's **free distance** $d_{free}$, and the coefficients enumerate the number of paths of each weight — used to **bound the error probability** of the code.

---

#### Q.4 Consider a (7,4) code with H = [[1,0,1,1,1,0,0],[1,1,0,1,0,1,0],[0,1,1,1,0,0,1]]. (a) Construct code words. (b) Show that this code is a Hamming code.
**Solution:**  
$H = [\,P^T \mid I_3\,]$ with $P^T = \begin{bmatrix} 1 & 0 & 1 & 1 \\ 1 & 1 & 0 & 1 \\ 0 & 1 & 1 & 1 \end{bmatrix}$, so $P = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{bmatrix}$ and $G = [\,I_4 \mid P\,]$.

Parity bits $p = d\cdot P$: $p_1 = m_1\oplus m_3\oplus m_4,\ p_2 = m_1\oplus m_2\oplus m_4,\ p_3 = m_2\oplus m_3\oplus m_4$.

**(a)** All 16 codewords $[m_1m_2m_3m_4 \mid p_1p_2p_3]$:

| Data | Codeword | Data | Codeword |
| :---: | :---: | :---: | :---: |
| 0000 | `0000 000` | 1000 | `1000 110` |
| 0001 | `0001 111` | 1001 | `1001 001` |
| 0010 | `0010 101` | 1010 | `1010 011` |
| 0011 | `0011 010` | 1011 | `1011 100` |
| 0100 | `0100 011` | 1100 | `1100 101` |
| 0101 | `0101 100` | 1101 | `1101 010` |
| 0110 | `0110 110` | 1110 | `1110 000` |
| 0111 | `0111 001` | 1111 | `1111 111` |

**(b)** The columns of $H$ are:
$$[110]^T,\ [011]^T,\ [101]^T,\ [111]^T,\ [100]^T,\ [010]^T,\ [001]^T$$
These are **all $2^3 - 1 = 7$ distinct nonzero 3-bit vectors**. A code whose parity-check matrix has every nonzero $m$-bit column exactly once is, by definition, a **Hamming code** with $n = 2^m-1 = 7$, $k = 4$, $m = 3$ parity bits and $d_{min} = 3$ (single-error correcting). $\blacksquare$

---

#### Q.5 The joint probability matrix is P(X,Y) = [[0.05,0.05,0.02,0.05],[0.15,0.16,0.01,0.09],[0.12,0.03,0.02,0.05],[0.01,0.12,0.01,0.06]]. Compute the conditional and joint entropies.
**Solution:**  
**Marginals** — row sums $P(X)$ and column sums $P(Y)$ (total $= 1.00$):
$$P(X) = \{0.17,\ 0.41,\ 0.22,\ 0.20\}, \qquad P(Y) = \{0.33,\ 0.36,\ 0.06,\ 0.25\}$$

**Joint entropy** (over all 16 entries):
$$H(X,Y) = -\sum_{x,y} p(x,y)\log_2 p(x,y) = \mathbf{3.565 \text{ bits}}$$

**Marginal entropies:**
$$H(X) = -\sum_x p(x)\log_2 p(x) = \mathbf{1.907 \text{ bits}}$$
$$H(Y) = -\sum_y p(y)\log_2 p(y) = \mathbf{1.802 \text{ bits}}$$

**Conditional entropies:**
$$H(X\mid Y) = H(X,Y) - H(Y) = 3.565 - 1.802 = \mathbf{1.763 \text{ bits}}$$
$$H(Y\mid X) = H(X,Y) - H(X) = 3.565 - 1.907 = \mathbf{1.658 \text{ bits}}$$

**Mutual information** (check): $I(X;Y) = H(X) - H(X\mid Y) = 1.907 - 1.763 = \mathbf{0.144 \text{ bits}}$.
