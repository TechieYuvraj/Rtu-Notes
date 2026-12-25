---
title: "Unit 4: Image Compression"
subject: "DIP"
semester: 6
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (6IT3-01) Digital Image Processing Unit 4 notes: Coding, interpixel & psychovisual redundancy, Huffman coding, Arithmetic coding, lossy compression techniques (DPCM, Transform Coding), and the JPEG compression standard."
topics:
  - "Data Redundancy (Coding, Interpixel & Psychovisual)"
  - "Huffman Coding (with Worked Example)"
  - "Arithmetic Coding (with Worked Example)"
  - "Lossy Compression Techniques (DPCM & Transform Coding)"
  - "JPEG Compression Standard Pipeline"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 4: Image Compression

> **RTU Syllabus (`6IT3-01: Digital Image Processing` — SN 5, 05 Hours):**  
> *Image Compression: Coding redundancy, Interpixel redundancy, Psychovisual redundancy, Huffman Coding, Arithmetic coding, Lossy compression techniques, JPEG Compression.*

---

## 1. Fundamentals & Types of Redundancy

**Image compression** reduces the number of bits required to represent an image by removing redundant or perceptually irrelevant data.

- **Compression Ratio ($C_R$):**
  $$C_R = \frac{n_1}{n_2}$$
  where $n_1$ = bits in original representation and $n_2$ = bits in compressed representation.
- **Relative Data Redundancy ($R_D$):**
  $$R_D = 1 - \frac{1}{C_R}$$

### Three Basic Data Redundancies
1. **Coding Redundancy:**
   - Occurs when fixed-length codes (e.g., 8 bits/pixel) are assigned to gray levels whose probabilities are **non-uniform**.
   - *Removed by:* **Variable-Length Coding (VLC)** such as **Huffman** or **Arithmetic coding** (short codes for frequent symbols, long codes for rare symbols).
2. **Interpixel (Spatial / Temporal) Redundancy:**
   - Adjacent pixels in an image (or consecutive frames in video) are strongly **correlated** and carry predictable information.
   - *Removed by:* **Run-Length Encoding (RLE)**, **Predictive Coding (DPCM)**, or **Transform Coding (DCT/DWT)**.
3. **Psychovisual Redundancy:**
   - The human visual system (HVS) does not respond with equal sensitivity to all visual information—it ignores subtle high-frequency variations and small color differences.
   - *Removed by:* **Quantization** (e.g., in JPEG). Because discarded visual information cannot be recovered, removing psychovisual redundancy results in **lossy compression**.

---

## 2. Huffman Coding (Lossless)

Developed by David Huffman (1952), **Huffman Coding** produces an **optimal instantaneous (prefix-free) variable-length code** for a given set of symbol probabilities—no codeword is a prefix of any other codeword.

### Algorithm
1. List all symbols sorted in **descending** order of probability.
2. Combine the **two symbols with the smallest probabilities** into a single parent node with probability equal to their sum; repeat until one root node (`1.0`) remains.
3. Backtrack from the root to each leaf, assigning **`0`** and **`1`** to the two branches at every merge.

### Worked Example
Suppose a 5-symbol source has probabilities: $a_1: 0.4,\; a_2: 0.2,\; a_3: 0.2,\; a_4: 0.1,\; a_5: 0.1$.

- Merge $a_4(0.1)$ and $a_5(0.1) \to (0.2)$.
- Merge $a_3(0.2)$ and $(0.2) \to (0.4)$.
- Merge $a_2(0.2)$ and $a_1(0.4)$? No—sort remaining $[0.4, 0.4, 0.2]$: merge $a_2(0.2)$ and $(0.4)$? Wait: the two smallest of $\{a_1(0.4), a_2(0.2), (a_3,a_4,a_5)(0.4)\}$ are $a_2(0.2)$ and one $0.4 \to 0.6$, then merge $0.6$ and $0.4 \to 1.0$.

| Symbol | Probability $p_i$ | Huffman Code | Length $l_i$ |
| :---: | :---: | :---: | :---: |
| $a_1$ | $0.4$ | `0` | 1 |
| $a_2$ | $0.2$ | `10` | 2 |
| $a_3$ | $0.2$ | `110` | 3 |
| $a_4$ | $0.1$ | `1110` | 4 |
| $a_5$ | $0.1$ | `1111` | 4 |

- **Average Code Length:** $L_{\text{avg}} = \sum p_i l_i = 0.4(1) + 0.2(2) + 0.2(3) + 0.1(4) + 0.1(4) = \mathbf{2.2\text{ bits/symbol}}$ (vs. $3$ bits fixed-length!).
- **Entropy ($H$):** $H = -\sum p_i \log_2 p_i \approx \mathbf{2.122\text{ bits/symbol}}$.
- **Efficiency:** $\eta = \frac{H}{L_{\text{avg}}} = \frac{2.122}{2.2} \approx \mathbf{96.45\%}$.

---

## 3. Arithmetic Coding (Lossless)

Unlike Huffman coding (which maps each symbol to an integer number of bits), **Arithmetic Coding** maps an **entire sequence of symbols** into a **single floating-point number in $[0, 1)$**, approaching the theoretical Shannon Entropy limit even for skewed probabilities.

### Principle
1. Start with the initial interval $[L, H) = [0, 1)$.
2. Partition $[L, H)$ into sub-intervals proportional to the symbol probabilities.
3. For each incoming symbol $s_k$ with cumulative range $[c_{\text{low}}, c_{\text{high}})$:
   $$W = H - L, \qquad L_{\text{new}} = L + W \cdot c_{\text{low}}, \qquad H_{\text{new}} = L + W \cdot c_{\text{high}}$$
4. Any value inside the final interval $[L_{\text{final}}, H_{\text{final}})$ uniquely identifies the entire message!

### Worked Example
Alphabet $\{a, b, c\}$ with probabilities $p(a) = 0.5\;[0, 0.5)$, $p(b) = 0.3\;[0.5, 0.8)$, $p(c) = 0.2\;[0.8, 1.0)$. Encode **`a b c`**:
1. Symbol **`a`** $[0, 0.5)$: $[0,\; 0.5)$ ($W = 0.5$).
2. Symbol **`b`** $[0.5, 0.8)$: $L = 0 + 0.5(0.5) = 0.25$, $H = 0 + 0.5(0.8) = 0.40 \implies [0.25,\; 0.40)$ ($W = 0.15$).
3. Symbol **`c`** $[0.8, 1.0)$: $L = 0.25 + 0.15(0.8) = 0.37$, $H = 0.25 + 0.15(1.0) = 0.40 \implies \mathbf{[0.37,\; 0.40)}$.
- Transmit any tag in $[0.37, 0.40)$, e.g., **`0.38`**.

---

## 4. Lossy Compression Techniques

When higher compression ratios ($10:1$ to $50:1+$) are required, **lossy compression** discards psychovisually insignificant details while keeping visual quality high (measured by **PSNR** and **RMSE**).

1. **Lossy Predictive Coding (DPCM — Differential Pulse Code Modulation):**
   - Predicts the current pixel $\hat{f}_n$ from previous pixels (e.g., $\hat{f}_n = \text{round}(\alpha f_{n-1})$), computes prediction error $e_n = f_n - \hat{f}_n$, and **quantizes $e_n$** with fewer bits before entropy coding.
2. **Transform Coding:**
   - Applies a reversible linear transform (**2D DCT**, **KLT**, or **DWT**) to $N \times N$ subimages to **decorrelate pixels** and **compact energy** into a few low-frequency coefficients.
   - **Quantizes** high-frequency coefficients coarsely (setting most to zero) and entropy-codes the rest.
   - *Why DCT over KLT?* **KLT** is optimal in MSE, but depends on the image; **DCT** is image-independent, real-valued, and has fast $O(N \log N)$ algorithms.

---

## 5. JPEG Compression Standard

**JPEG (Joint Photographic Experts Group)** is the universal lossy compression standard for continuous-tone still images, using **Baseline Sequential $8 \times 8$ DCT coding**:

```
RGB -> [ YCbCr & 4:2:0 ] -> [ Level Shift (-128) ] -> [ 8x8 2D DCT ] -> [ Quantization ] -> [ Zig-Zag ] -> [ DPCM/RLE + Huffman ]
```

### Step-by-Step JPEG Pipeline
1. **Color Space Conversion & Chroma Subsampling:** Convert `RGB` $\to$ `YCbCr` (`Y` = luminance, `Cb/Cr` = chrominance). Since human eyes are less sensitive to color detail, `Cb` and `Cr` are subsampled (`4:2:0`, reducing chroma data by $75\%$).
2. **Level Shifting:** Shift unsigned 8-bit pixels $[0, 255]$ by subtracting $128$ to center around zero: $[-128, 127]$.
3. **$8 \times 8$ Block Splitting & 2D Forward DCT:** Divide each channel into $8 \times 8$ blocks and compute the 2D DCT, yielding $1$ **DC coefficient** $(0, 0)$ (average block brightness) and $63$ **AC coefficients**.
4. **Quantization (The Only Lossy Step!):** Divide each DCT coefficient $T(u, v)$ by a quantization step $Q(u, v)$ from the **JPEG Quantization Table** (smaller steps for low frequencies, larger steps for high frequencies) and round:
   $$\hat{T}(u, v) = \text{round}\left( \frac{T(u, v)}{Q(u, v)} \right)$$
   Most high-frequency AC coefficients quantize to **`0`**.
5. **Zig-Zag Scanning:** Reorders the $8 \times 8$ matrix diagonally from top-left to bottom-right into a 1D array of $64$ numbers, grouping all trailing zeros together into long runs.
6. **Entropy Coding:**
   - **DC Coefficient:** Encoded differentially (**DPCM**) relative to the previous block's DC value, then Huffman-coded.
   - **AC Coefficients:** Encoded using **Run-Length Encoding (RLE)** as `(zero-run-length, nonzero-value)` pairs (with special `EOB` End-of-Block symbol), then **Huffman-coded**.

---

## 6. Important RTU Exam Questions (Unit 4)

1. **Explain Coding, Interpixel, and Psychovisual redundancies with examples of how each is removed.**
2. **Construct Huffman codes for a given set of symbol probabilities and compute average code length, entropy, and efficiency.**
3. **Explain Arithmetic Coding with a step-by-step numerical example.**
4. **Explain Lossy Predictive Coding (DPCM) and Transform Coding. Why is DCT preferred over KLT?**
5. **Draw and explain every stage of the JPEG Baseline Compression pipeline, highlighting the roles of DCT, Quantization, and Zig-Zag scanning.**
