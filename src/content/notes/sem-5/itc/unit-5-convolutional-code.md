---
title: "Unit 5: Convolutional Code"
subject: "ITC"
semester: 5
year: 3
unitNumber: 5
description: "Complete RTU B.Tech (6IT5-11) Information Theory & Coding Unit 5 notes: Convolutional Encoders of Different Rates, Generator Polynomials, State Diagram, Code Tree, Code Trellis, Maximum Likelihood Decoding (Viterbi Algorithm), and Free Distance (d_free)."
topics:
  - "Convolutional Encoders of Different Rates"
  - "State Diagram, Code Tree & Code Trellis"
  - "Maximum Likelihood Decoding: The Viterbi Algorithm"
  - "Free Distance (d_free) of a Convolutional Code"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Convolutional Encoders of Different Rates

Unlike block codes (which map independent $k$-bit blocks to $n$-bit blocks), a **convolutional encoder** has **memory**: each $n$-bit output depends on the current $k$ input bits **and** the previous $m$ input blocks stored in shift registers.

### Key Parameters $(n, k, K)$
- **$k$**: Number of input bits shifted in at a time.
- **$n$**: Number of output bits produced per shift ($n > k$).
- **$m$**: Number of memory stages (shift-register depth).
- **Constraint Length ($K$)**: Total number of shifts over which a single input bit can influence the encoder output: $K = m + 1$ (some texts define $K = m$).
- **Code Rate ($R_c$)**:
  $$R_c = \frac{k}{n}$$
  - **Low-rate codes** ($1/2, 1/3, 1/4$): Higher redundancy, stronger error protection (used in deep-space/noisy links).
  - **High-rate codes** ($2/3, 3/4, 5/6$): Obtained using $k > 1$ parallel shift registers or by **puncturing** (periodically omitting selected parity bits from a rate-$1/2$ mother code).

### Generator Sequences & Polynomial ($D$-Domain) Representation
Consider a standard **Rate-$1/2$, $K = 3$ ($m = 2$) Convolutional Encoder** with two modulo-2 adders:
```text
Input m_i --->+--->[ D1 ]---+--->[ D2 ]---+
              |      |      |      |      |
              v      v      v      |      v
             (+)<----+------+      |     (+)  --> v^(1) = m_i + D1 + D2
              |                    |      ^
              +--------------------+------+   --> v^(2) = m_i + D2
```
- **Generator Sequences**: $g^{(1)} = (1, 1, 1)$ and $g^{(2)} = (1, 0, 1)$.
- **Generator Polynomials** (in delay operator $D$):
  $$g^{(1)}(D) = 1 + D + D^2, \qquad g^{(2)}(D) = 1 + D^2$$
- **Output Polynomials**:
  $$c^{(1)}(D) = m(D)\,g^{(1)}(D), \qquad c^{(2)}(D) = m(D)\,g^{(2)}(D)$$
  Interleaved output stream: $\mathbf{c} = (c_0^{(1)} c_0^{(2)},\; c_1^{(1)} c_1^{(2)},\; \dots)$.

**Encoding Example**: Encode $\mathbf{m} = 1\,0\,1$ (with $2$ flushing `0` tail bits: `1 0 1 0 0`):
- $t=0$ ($m=1$, reg `00`): $v^{(1)} = 1\oplus 0\oplus 0 = 1$, $v^{(2)} = 1\oplus 0 = 1 \implies$ `11`
- $t=1$ ($m=0$, reg `10`): $v^{(1)} = 0\oplus 1\oplus 0 = 1$, $v^{(2)} = 0\oplus 0 = 0 \implies$ `10`
- $t=2$ ($m=1$, reg `01`): $v^{(1)} = 1\oplus 0\oplus 1 = 0$, $v^{(2)} = 1\oplus 1 = 0 \implies$ `00`
- $t=3$ ($m=0$, reg `10`): `10`; $t=4$ ($m=0$, reg `01`): `11`
- Encoded output: **`11 10 00 10 11`**.

---

## 2. State Diagram, Code Tree & Code Trellis

The **state** of the encoder is the contents of its $m$ memory registers $(D_1, D_2)$. For $m = 2$, there are $2^2 = 4$ states: $a = 00$, $b = 10$, $c = 01$, $d = 11$.

### State Transition Table ($g^{(1)} = 111,\; g^{(2)} = 101$)
| Current State $(D_1 D_2)$ | Input $m_i$ | Next State $(m_i D_1)$ | Output $(v^{(1)} v^{(2)})$ |
| :---: | :---: | :---: | :---: |
| $a = 00$ | `0` | $a = 00$ | `00` |
| $a = 00$ | `1` | $b = 10$ | `11` |
| $b = 10$ | `0` | $c = 01$ | `10` |
| $b = 10$ | `1` | $d = 11$ | `01` |
| $c = 01$ | `0` | $a = 00$ | `11` |
| $c = 01$ | `1` | $b = 10$ | `00` |
| $d = 11$ | `0` | $c = 01$ | `01` |
| $d = 11$ | `1` | $d = 11$ | `10` |

### 1. State Diagram
A directed graph where nodes are encoder states ($a, b, c, d$) and edges represent transitions labeled `input / output` (e.g., solid line for input `0`, dashed line for input `1`). It compactly captures all transitions independent of time.

### 2. Code Tree
A binary tree rooted at state $a = 00$ that expands horizontally with each input bit (**upward branch = input `0`**, **downward branch = input `1`**).
- Shows every possible encoded sequence explicitly, but grows exponentially ($2^t$ branches at depth $t$), making it impractical for long messages.
- Notice that after depth $K = 3$, the subtree structure **repeats** because states repeat.

### 3. Code Trellis
Obtained by **merging identical states at each time step $t$** in the code tree:
- Vertical axis: the $2^m$ states ($a, b, c, d$).
- Horizontal axis: discrete time steps $t = 0, 1, 2, \dots, L + m$.
- Every state has $2^k$ incoming and $2^k$ outgoing branches, making the trellis ideal for **Viterbi decoding**.

---

## 3. Maximum Likelihood Decoding: The Viterbi Algorithm

### Maximum Likelihood (ML) Principle
Given received sequence $\mathbf{r}$, an ML decoder selects the valid codeword $\hat{\mathbf{c}}$ that maximizes $P(\mathbf{r} \mid \mathbf{c})$.
- For **Hard-Decision Decoding** (BSC): Maximizing $P(\mathbf{r} \mid \mathbf{c})$ is equivalent to **minimizing the Hamming distance** $d(\mathbf{r}, \mathbf{c})$.
- For **Soft-Decision Decoding** (AWGN): Equivalent to minimizing the **Euclidean distance** $\|\mathbf{r} - \mathbf{c}\|^2$.

### The Viterbi Algorithm (Steps)
1. **Initialization ($t = 0$)**: Set Path Metric $\text{PM}(a) = 0$ and $\text{PM}(\text{other states}) = \infty$.
2. **Branch Metric (BM)**: At each step $t$, compute the Hamming distance between the received $n$-bit symbol and each branch's expected $n$-bit output.
3. **Add–Compare–Select (ACS)**:
   - For each state at $t + 1$, add the incoming branch's BM to the predecessor state's PM.
   - **Compare** the candidate path metrics entering that state and **select** only the single path with the **minimum PM** (**survivor path**); discard the higher-metric path.
4. **Traceback**: Once the final tail bits return the trellis to state $a = 00$, trace back along the survivor path from $a$ at the end to $a$ at $t = 0$ to recover the transmitted message bits.

### Worked Viterbi Example
Suppose the encoded sequence `11 10 00 10 11` suffers **1 bit error** at position 3 (received: **`11 10 10 10 11`**):
- **$t = 0 \to 1$** (rx `11`): $a \to a$ (`00`, PM $= 2$); $a \to b$ (`11`, PM $= 0$).
- **$t = 1 \to 2$** (rx `10`):
  - $a \to a$: $2 + d(10, 00) = 3$; $a \to b$: $2 + d(10, 11) = 3$.
  - $b \to c$: $0 + d(10, 10) = \mathbf{0}$; $b \to d$: $0 + d(10, 01) = 2$.
- **$t = 2 \to 3$** (rx `10` — corrupted from `00`):
  - Entering $a$: $\min(a \to a: 3+1=4,\; c \to a: 0+1=\mathbf{1}) \implies$ survivor from $c$ (PM $= 1$).
  - Entering $b$: $\min(a \to b: 3+1=4,\; c \to b: 0+1=\mathbf{1}) \implies$ survivor from $c$ (PM $= 1$).
  - Entering $c$: $\min(b \to c: 3+0=3,\; d \to c: 2+2=4) \implies$ survivor from $b$ (PM $= 3$).
  - Entering $d$: $\min(b \to d: 3+2=5,\; d \to d: 2+0=\mathbf{2}) \implies$ survivor from $d$ (PM $= 2$).
- **$t = 3 \to 4$** (rx `10`) and **$t = 4 \to 5$** (rx `11`, tailing back to $a$):
  - Continuing ACS through $t = 5$ at state $a$ gives minimum final PM $= \mathbf{1}$ along the path **$a \to b \to c \to b \to c \to a$**, whose outputs are `11 10 00 10 11` and decoded input bits are **`1 0 1`** (error corrected!).

---

## 4. Free Distance ($d_{\text{free}}$) of a Convolutional Code

The **Free Distance ($d_{\text{free}}$)** is the minimum Hamming distance between any two distinct valid encoded sequences (or equivalently, the **minimum Hamming weight of any non-zero path that leaves state $a = 00$ and returns to state $a = 00$**):
$$d_{\text{free}} = \min_{\mathbf{c}_1 \ne \mathbf{c}_2} d(\mathbf{c}_1, \mathbf{c}_2) = \min_{\mathbf{c} \ne \mathbf{0}} w(\mathbf{c})$$

### Computing $d_{\text{free}}$ via Transfer Function $T(D)$
Split state $a$ into start $a_0$ and end $a_1$, remove the self-loop $a \to a$, and label each branch with $D^w$ (where $w$ is output weight):
- For our Rate-$1/2$, $K = 3$ encoder:
  - $a_0 \to b$: `11` ($D^2$)
  - $b \to c$: `10` ($D^1$), $\quad b \to d$: `01` ($D^1$)
  - $c \to a_1$: `11` ($D^2$), $\quad c \to b$: `00` ($D^0 = 1$)
  - $d \to c$: `01` ($D^1$), $\quad d \to d$: `10` ($D^1$)
- Shortest non-zero loop $a_0 \to b \to c \to a_1$ has weight $2 + 1 + 2 = \mathbf{5}$.
- Solving the state equations gives the **Transfer Function**:
  $$T(D) = \frac{D^5}{1 - 2D} = D^5 + 2D^6 + 4D^7 + 8D^8 + \dots$$
- The lowest power of $D$ is $5$, so **$d_{\text{free}} = 5$**.

### Error-Correction Capability
A convolutional code with free distance $d_{\text{free}}$ can correct up to **$t$** channel errors over a span of constraint lengths:
$$t = \left\lfloor \frac{d_{\text{free}} - 1}{2} \right\rfloor$$
For $d_{\text{free}} = 5$, $t = \left\lfloor \frac{5 - 1}{2} \right\rfloor = \mathbf{2\text{ errors}}$.
