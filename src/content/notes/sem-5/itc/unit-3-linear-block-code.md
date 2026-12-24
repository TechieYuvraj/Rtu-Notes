---
title: "Unit 3: Linear Block Code"
subject: "ITC"
semester: 5
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (6IT5-11) Information Theory & Coding Unit 3 notes: Error Correcting Codes, Encoding & Syndrome Decoding of Linear Block Codes, Hamming (7,4) Code, Minimum Distance (d_min) Bounds, and Converting Non-Systematic Matrices to Systematic Form."
topics:
  - "Introduction to Error Correcting Codes"
  - "Encoding of Linear Block Codes (G & H Matrices)"
  - "Syndrome Decoding & Hamming (7,4) Code"
  - "Minimum Distance Consideration & Bounds"
  - "Conversion of Non-Systematic Matrix to Systematic Form"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Introduction to Error Correcting Codes

Channel noise corrupts transmitted bits. **Channel coding** adds controlled redundancy so the receiver can **detect** and/or **correct** errors:
- **ARQ (Automatic Repeat reQuest)**: Receiver detects errors and requests retransmission (requires feedback channel).
- **FEC (Forward Error Correction)**: Receiver detects and **corrects** errors directly using redundant parity bits (no retransmission needed).

### Linear Block Code $(n, k)$
- Message block of **$k$ information bits** $\mathbf{m} = [m_0, m_1, \dots, m_{k-1}]$ is mapped to a **$n$-bit codeword** $\mathbf{c} = [c_0, c_1, \dots, c_{n-1}]$ ($n > k$).
- Number of parity-check bits: $r = n - k$.
- **Code Rate**: $R_c = \frac{k}{n}$.
- **Linearity Property (over $GF(2)$)**: A block code is **linear** if the modulo-2 sum (XOR, $\oplus$) of any two valid codewords is also a valid codeword ($\mathbf{c}_1 \oplus \mathbf{c}_2 \in C$). Consequently, the all-zero vector $\mathbf{0}$ is always a valid codeword.

---

## 2. Coding of Linear Block Codes ($G$ & $H$ Matrices)

### Generator Matrix ($G$) — Encoding
In a **systematic $(n, k)$ linear block code**, the $k$ message bits appear unchanged alongside $n - k$ parity bits:
$$G = \left[ I_k \;\middle|\; P \right]_{k \times n}$$
where $I_k$ is the $k \times k$ identity matrix and $P$ is the $k \times (n-k)$ parity submatrix.
- **Encoding equation** (over $GF(2)$):
  $$\mathbf{c} = \mathbf{m} G = \left[ \mathbf{m} \;\middle|\; \mathbf{m}P \right] = [m_0, \dots, m_{k-1} \mid b_0, \dots, b_{n-k-1}]$$

### Parity-Check Matrix ($H$)
Corresponding to $G = [I_k \mid P]$, the **parity-check matrix** $H$ of size $(n-k) \times n$ is:
$$H = \left[ P^T \;\middle|\; I_{n-k} \right]_{(n-k) \times n}$$
- **Orthogonality Condition**:
  $$G H^T = \mathbf{0}_{k \times (n-k)} \implies \mathbf{c} H^T = \mathbf{0}_{1 \times (n-k)} \quad \forall\, \mathbf{c} \in C$$
*(Note: If $G = [P \mid I_k]$, then $H = [I_{n-k} \mid P^T]$.)*

---

## 3. Decoding of Linear Block Codes (Syndrome Decoding)

Let the transmitted codeword $\mathbf{c}$ be corrupted by an error vector $\mathbf{e} = [e_0, e_1, \dots, e_{n-1}]$ so that the received vector is:
$$\mathbf{r} = \mathbf{c} \oplus \mathbf{e}$$

### Syndrome Vector ($\mathbf{s}$)
The receiver computes the $(n-k)$-bit **syndrome** $\mathbf{s}$:
$$\mathbf{s} = \mathbf{r} H^T = (\mathbf{c} \oplus \mathbf{e}) H^T = \mathbf{c} H^T \oplus \mathbf{e} H^T = \mathbf{0} \oplus \mathbf{e} H^T = \mathbf{e} H^T$$
- **Key Property**: The syndrome $\mathbf{s}$ depends **only on the error pattern $\mathbf{e}$**, not on the transmitted codeword $\mathbf{c}$.
- **If $\mathbf{s} = \mathbf{0}$**: No error detected (or an undetectable error pattern occurred); accept $\hat{\mathbf{c}} = \mathbf{r}$.
- **If $\mathbf{s} \ne \mathbf{0}$**: Error detected. For a **single-bit error** at position $i$ ($e_i = 1$), $\mathbf{s}$ equals the **$i$-th row of $H^T$** (i.e., the **$i$-th column of $H$**).
- **Error Correction**: Look up the minimum-weight error pattern (**coset leader**) $\hat{\mathbf{e}}$ matching $\mathbf{s}$ and compute:
  $$\hat{\mathbf{c}} = \mathbf{r} \oplus \hat{\mathbf{e}}$$

### Worked Example: $(7, 4)$ Hamming Code
Given $n = 7, k = 4, n - k = 3$ with:
$$P = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix} \implies G = \left[ I_4 \mid P \right], \qquad H = \left[ P^T \mid I_3 \right] = \begin{bmatrix} 1 & 0 & 1 & 1 & 1 & 0 & 0 \\ 1 & 1 & 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 1 & 1 & 0 & 0 & 1 \end{bmatrix}$$
1. **Encode** $\mathbf{m} = [1\; 0\; 1\; 1]$:
   - $\mathbf{b} = \mathbf{m}P = [1\oplus 1\oplus 1,\; 1\oplus 1\oplus 0,\; 0\oplus 1\oplus 1] = [1\; 0\; 0]$ (mod 2).
   - Codeword: $\mathbf{c} = [1\; 0\; 1\; 1\; 1\; 0\; 0]$.
2. **Error & Syndrome Decoding**: Suppose bit $2$ (0-indexed) flips during transmission, so $\mathbf{r} = [1\; 0\; \mathbf{0}\; 1\; 1\; 0\; 0]$:
   - $\mathbf{s} = \mathbf{r}H^T = [1\; 1\; 1]$, which matches **column 2** of $H$ ($\implies \hat{\mathbf{e}} = [0\; 0\; 1\; 0\; 0\; 0\; 0]$).
   - Corrected codeword: $\hat{\mathbf{c}} = \mathbf{r} \oplus \hat{\mathbf{e}} = [1\; 0\; 1\; 1\; 1\; 0\; 0] = \mathbf{c}$.

---

## 4. Minimum Distance Consideration ($d_{\min}$)

- **Hamming Weight $w(\mathbf{c})$**: Number of non-zero (`1`) bits in codeword $\mathbf{c}$.
- **Hamming Distance $d(\mathbf{c}_1, \mathbf{c}_2)$**: Number of bit positions in which $\mathbf{c}_1$ and $\mathbf{c}_2$ differ:
  $$d(\mathbf{c}_1, \mathbf{c}_2) = w(\mathbf{c}_1 \oplus \mathbf{c}_2)$$
- **Minimum Distance ($d_{\min}$)**: For a linear block code, $d_{\min}$ equals the **minimum Hamming weight of any non-zero codeword**:
  $$d_{\min} = \min_{\mathbf{c} \ne \mathbf{0}} w(\mathbf{c})$$
  Equivalently, $d_{\min}$ is the **minimum number of columns of $H$ that are linearly dependent** (sum to $\mathbf{0}$ mod 2).

### Error Detection & Correction Capability
1. **Error Detection**: A code can detect up to **$t_d$** errors per block iff:
   $$d_{\min} \ge t_d + 1 \implies t_d = d_{\min} - 1$$
2. **Error Correction**: A code can correct up to **$t$** errors per block iff:
   $$d_{\min} \ge 2t + 1 \implies t = \left\lfloor \frac{d_{\min} - 1}{2} \right\rfloor$$
3. **Important Bounds**:
   - **Singleton Bound**: $d_{\min} \le n - k + 1$.
   - **Hamming (Sphere-Packing) Bound**: For a $t$-error-correcting binary $(n, k)$ code,
     $$2^{n-k} \ge \sum_{i=0}^{t} \binom{n}{i}$$
     *(A code achieving equality is a **perfect code**, e.g., Hamming codes with $t = 1, n = 2^r - 1, k = n - r$.)*

---

## 5. Conversion of Non-Systematic Matrix to Systematic Form

If a generator matrix $G$ is given in **non-systematic form**, it can be converted into systematic form $G_{\text{sys}} = [I_k \mid P]$ using **elementary row operations** over $GF(2)$ (swapping two rows, or replacing row $R_i \leftarrow R_i \oplus R_j$), because row operations preserve the row space (the set of all valid codewords). *(If needed, column permutations produce an equivalent systematic code.)*

### Worked Example
Convert the non-systematic $(6, 3)$ generator matrix $G$ into systematic form $G_{\text{sys}} = [I_3 \mid P]$ and find $H$:
$$G = \begin{bmatrix} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 0 & 1 & 1 & 1 & 1 \end{bmatrix}$$

**Step 1**: Eliminate the `1` in row 3, column 1 using $R_3 \leftarrow R_3 \oplus R_1$:
$$G \sim \begin{bmatrix} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 & 1 & 1 \end{bmatrix}$$

**Step 2**: Eliminate the `1` in row 3, column 2 using $R_3 \leftarrow R_3 \oplus R_2$:
$$G \sim \begin{bmatrix} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 & 1 \end{bmatrix}$$
*(If the left $3 \times 3$ block is singular, swap columns so the first $3$ columns are linearly independent — here swap column 3 and column 6 to form $I_3$ on the left):*
$$\tilde{G} = \begin{bmatrix} 1 & 1 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 1 \\ 0 & 0 & 1 & 0 & 0 & 0 \end{bmatrix}$$

**Step 3**: Eliminate the `1` in row 1, column 2 using $R_1 \leftarrow R_1 \oplus R_2$:
$$G_{\text{sys}} = \begin{bmatrix} 1 & 0 & 0 & 1 & 1 & 1 \\ 0 & 1 & 0 & 0 & 1 & 1 \\ 0 & 0 & 1 & 0 & 0 & 0 \end{bmatrix} = \left[ I_3 \mid P \right]$$

Thus, $P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$ and the corresponding parity-check matrix is:
$$H = \left[ P^T \mid I_3 \right] = \begin{bmatrix} 1 & 0 & 0 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{bmatrix}$$
