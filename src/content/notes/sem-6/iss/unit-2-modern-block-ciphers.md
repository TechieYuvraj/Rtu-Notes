---
title: "Unit 2: Modern block ciphers"
subject: "ISS"
semester: 6
year: 3
unitNumber: 2
description: "Complete RTU B.Tech (6IT4-03) Information Security System Unit 2 notes: Block Cipher Structure & Feistel Design, DES with Example & Strength, Multiple Encryption & 3DES, AES Structure, Transformations & Key Expansion, and Block Cipher Modes of Operation (ECB, CBC, CFB, OFB, CTR)."
topics:
  - "Block Cipher Structure & Design Principles (Feistel)"
  - "Data Encryption Standard (DES) & Strength"
  - "Multiple Encryption & Triple DES (3DES)"
  - "Advanced Encryption Standard (AES): Structure, Transformations & Key Expansion"
  - "Block Cipher Modes of Operation (ECB, CBC, CFB, OFB, CTR)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 2: Modern Block Ciphers

> **RTU Syllabus (`6IT4-03: Information Security System` - SN 3, 06 Hours):**  
> *Modern block ciphers: Block Cipher structure, Data Encryption standard (DES) with example, strength of DES, Design principles of block cipher, AES with structure, its transformation functions, key expansion, example and implementation. Multiple encryption and triple DES, Electronic Code Book, Cipher Block Chaining Mode, Cipher Feedback mode, Output Feedback mode, Counter mode.*

---

## 1. Block Cipher Structure & Design Principles

A **block cipher** operates on a fixed-size block of plaintext (typically 64 or 128 bits) and produces a ciphertext block of the same length under a secret key $K$.

### 1.1 Confusion and Diffusion (Claude Shannon)
- **Diffusion:** Dissipates the statistical structure of the plaintext over the bulk of the ciphertext so that changing 1 bit of plaintext changes roughly half the bits of ciphertext (**Avalanche Effect**). Achieved by permutations/mixing.
- **Confusion:** Makes the relationship between the ciphertext and the symmetric key as complex and non-linear as possible, thwarting key recovery. Achieved by non-linear substitutions (S-boxes).

### 1.2 Feistel Cipher Structure
Proposed by **Horst Feistel**, this structure splits an $n$-bit plaintext block into two halves $(L_0, R_0)$ and executes $r$ identical rounds:

For round $i = 1, 2, \dots, r$:
$$L_i = R_{i-1}$$
$$R_i = L_{i-1} \oplus F(R_{i-1}, K_i)$$
After the final round, the two halves are swapped (in standard Feistel) so that **decryption uses the exact same algorithm** with subkeys applied in reverse order $(K_r, K_{r-1}, \dots, K_1)$:
$$R_{i-1} = L_i, \qquad L_{i-1} = R_i \oplus F(L_i, K_i)$$
*(Notice that $F$ does **not** need to be invertible!)*

### 1.3 Design Principles of Block Ciphers
1. **Block & Key Size:** Larger blocks (e.g., 128-bit) resist codebook/birthday attacks; larger keys ($\ge 128$-bit) resist brute-force attacks.
2. **Number of Rounds ($r$):** Must be large enough that cryptanalysis (differential/linear) is harder than brute force.
3. **Round Function $F$:** Should be non-linear, maximize confusion/diffusion, and satisfy:
   - **Strict Avalanche Criterion (SAC):** Flipping any single input bit flips each output bit with probability $0.5$.
   - **Bit Independence Criterion (BIC):** Output bits should change independently when any single input bit is inverted.
4. **Key Schedule Algorithm:** Subkeys $K_i$ should be complex to deduce from each other or from $K$, avoiding weak/equivalent keys.

---

## 2. Data Encryption Standard (DES)

Adopted by NIST in 1977 (based on IBM's Lucifer), **DES** is a **Feistel block cipher**:
- **Block Size:** 64 bits
- **Key Size:** 56 effective bits (provided as 64 bits where every 8th bit is an odd-parity bit)
- **Rounds:** 16 Feistel rounds with 48-bit round subkeys $K_1, \dots, K_{16}$

### 2.1 DES Encryption Steps
1. **Initial Permutation ($IP$):** Rearranges the 64-bit plaintext block and splits it into $L_0$ (32 bits) and $R_0$ (32 bits).
2. **16 Feistel Rounds:** In round $i$, $R_{i-1}$ (32 bits) and $K_i$ (48 bits) enter the round function $F(R_{i-1}, K_i)$:
   - **Expansion ($E$):** Expands 32-bit $R_{i-1}$ to 48 bits by duplicating edge bits of 4-bit nibbles.
   - **Key Mixing:** $48\text{-bit expanded } R_{i-1} \oplus K_i$.
   - **Substitution (8 S-Boxes):** Splits the 48-bit result into eight 6-bit chunks; each S-box maps 6 bits $\to$ 4 bits (total 32 bits). This is the **only non-linear step** in DES.
   - **Permutation ($P$):** Permutes the 32 S-box output bits to spread them across S-boxes in the next round.
   - **XOR & Swap:** $L_i = R_{i-1}$, $R_i = L_{i-1} \oplus F(R_{i-1}, K_i)$.
3. **32-bit Swap & Inverse Initial Permutation ($IP^{-1}$):** Swap $(L_{16}, R_{16}) \to (R_{16}, L_{16})$ and apply $IP^{-1}$ to obtain the 64-bit ciphertext.

### 2.2 DES Key Schedule
1. **Permuted Choice 1 (PC-1):** Strips 8 parity bits, reducing 64 bits $\to$ 56 bits, split into $C_0$ (28 bits) and $D_0$ (28 bits).
2. **Left Circular Shifts:** In each round, $C_{i-1}$ and $D_{i-1}$ are shifted left by **1 bit** (rounds 1, 2, 9, 16) or **2 bits** (all other rounds).
3. **Permuted Choice 2 (PC-2):** Compresses and permutes 56-bit $(C_i, D_i)$ into the 48-bit subkey $K_i$.

### 2.3 Worked DES S-Box & Round Example
Suppose the 48-bit input after $E(R_{i-1}) \oplus K_i$ has its first 6 bits equal to `101100` entering **S-box $S_1$**:
- **Row index:** Outer bits `(b1, b6)` = `10` in binary = **Row 2**.
- **Column index:** Inner 4 bits `(b2, b3, b4, b5)` = `0110` in binary = **Column 6**.
- Look up $S_1[\text{Row } 2, \text{Col } 6]$: in standard DES $S_1$, Row 2 Col 6 is `2` $\to$ 4-bit binary **`0010`**.
- All eight S-boxes produce $8 \times 4 = 32$ bits, which are permuted by $P$ and XORed with $L_{i-1}$ to form $R_i$.

### 2.4 Strength of DES
- **Key Space ($2^{56}$):** $7.2 \times 10^{16}$ keys. Once considered strong, it is now **insecure against brute-force attacks** (broken in 56 hours by EFF's *Deep Crack* in 1998, and in hours on modern FPGAs/GPUs).
- **Cryptanalytic Resistance:** DES S-boxes were carefully designed to resist **Differential Cryptanalysis** (requires $2^{47}$ chosen plaintexts) and **Linear Cryptanalysis** (requires $2^{43}$ known plaintexts), making brute force the primary practical weakness.

---

## 3. Multiple Encryption & Triple DES (3DES)

### 3.1 Double DES (2DES) & Meet-in-the-Middle Attack
Encrypting twice with two 56-bit keys $(K_1, K_2)$: $C = E(K_2, E(K_1, P))$.
- **Why 2DES fails:** Instead of $2^{112}$ security, it is vulnerable to the **Meet-in-the-Middle (MITM) Attack** using a known $(P, C)$ pair:
  1. Compute $X = E(K_1, P)$ for all $2^{56}$ values of $K_1$ and store $(X, K_1)$ in a hash table.
  2. Compute $Y = D(K_2, C)$ for all $2^{56}$ values of $K_2$ and check for a match $Y = X$.
- Complexity drops from $2^{112}$ to $\approx 2^{57}$ operations!

### 3.2 Triple DES (3DES)
Uses an **Encrypt-Decrypt-Encrypt (EDE)** sequence to avoid MITM while remaining backward-compatible with single DES (when $K_1 = K_2 = K_3$):
- **2-Key 3DES (112-bit key):** $C = E(K_1, D(K_2, E(K_1, P)))$ (provides ~80–112 bits of security).
- **3-Key 3DES (168-bit key):** $C = E(K_3, D(K_2, E(K_1, P)))$ (provides ~112 bits of security against MITM).
- **Limitation:** 3x slower than DES and still uses a small 64-bit block size (vulnerable to Sweet32 birthday attack after $2^{32}$ blocks).

---

## 4. Advanced Encryption Standard (AES)

Adopted by NIST in 2001 (originally **Rijndael**, by Daemen and Rijmen), **AES** is a **Substitution-Permutation Network (SPN)** (non-Feistel) cipher operating on a **128-bit block** arranged as a $4 \times 4$ matrix of bytes called the **State**.

| Variant | Key Size | Block Size | Number of Rounds ($N_r$) |
| :--- | :---: | :---: | :---: |
| **AES-128** | 128 bits (4 words) | 128 bits | 10 |
| **AES-192** | 192 bits (6 words) | 128 bits | 12 |
| **AES-256** | 256 bits (8 words) | 128 bits | 14 |

### 4.1 AES Structure & Transformation Functions
AES begins with an initial `AddRoundKey`, runs $N_r - 1$ full rounds of **4 transformations**, and ends with a final round that **omits `MixColumns`**:

1. **SubBytes (Confusion):**
   - Non-linear byte-by-byte substitution using an invertible $16 \times 16$ **AES S-box** (constructed via multiplicative inverse in $GF(2^8)$ modulo $x^8 + x^4 + x^3 + x + 1$, followed by an affine transformation).
   - *Example:* Input byte `0x53` $\to$ row `5`, col `3` in S-box $\to$ `0xED`.
2. **ShiftRows (Diffusion across rows):**
   - Cyclically shifts each row of the $4 \times 4$ State to the left:
     - Row 0: shift by **0** bytes
     - Row 1: shift by **1** byte
     - Row 2: shift by **2** bytes
     - Row 3: shift by **3** bytes
3. **MixColumns (Diffusion across columns):**
   - Multiplies each column of the State by a fixed matrix over $GF(2^8)$:
     $$\begin{bmatrix} s'_{0,c} \\ s'_{1,c} \\ s'_{2,c} \\ s'_{3,c} \end{bmatrix} = \begin{bmatrix} 02 & 03 & 01 & 01 \\ 01 & 02 & 03 & 01 \\ 01 & 01 & 02 & 03 \\ 03 & 01 & 01 & 02 \end{bmatrix} \begin{bmatrix} s_{0,c} \\ s_{1,c} \\ s_{2,c} \\ s_{3,c} \end{bmatrix}$$
     *(In $GF(2^8)$, `02` multiplication is a left shift by 1 bit, XORed with `0x1B` if the MSB was 1.)*
4. **AddRoundKey:**
   - Bitwise XOR of the 128-bit State with the 128-bit Round Key ($4$ words).

### 4.2 AES Key Expansion (AES-128)
Expands the 16-byte (4-word) cipher key into **44 words** ($W_0, W_1, \dots, W_{43}$) for the initial key addition plus 10 rounds:
- $W_0 \dots W_3$ are the original 4 key words.
- For $i = 4, \dots, 43$:
  - If $i \bmod 4 \neq 0$: $W_i = W_{i-4} \oplus W_{i-1}$.
  - If $i \bmod 4 = 0$: $W_i = W_{i-4} \oplus g(W_{i-1})$, where $g$ performs:
    1. **RotWord:** 1-byte cyclic left shift of the 4-byte word.
    2. **SubWord:** Apply AES S-box to each of the 4 bytes.
    3. **Rcon XOR:** XOR the first byte with the round constant $\text{Rcon}[i/4] = (2^{(i/4)-1} \bmod GF(2^8), 0, 0, 0)$.

### 4.3 Worked AES Mini-Example & Implementation
- **Example (`ShiftRows` + `AddRoundKey`):**  
  If State before `ShiftRows` is:
  $$\begin{bmatrix} a_0 & a_1 & a_2 & a_3 \\ b_0 & b_1 & b_2 & b_3 \\ c_0 & c_1 & c_2 & c_3 \\ d_0 & d_1 & d_2 & d_3 \end{bmatrix} \xrightarrow{\text{ShiftRows}} \begin{bmatrix} a_0 & a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 & b_0 \\ c_2 & c_3 & c_0 & c_1 \\ d_3 & d_0 & d_1 & d_2 \end{bmatrix}$$
  If a byte after `ShiftRows` is `0xD4` and the corresponding `MixColumns` output is XORed with Round Key byte `0xA0`, `AddRoundKey` outputs `s' ^ 0xA0`.
- **Implementation:** In software (32/64-bit CPUs), `SubBytes`, `ShiftRows`, and `MixColumns` can be precomputed into four 1 KB lookup tables (**T-tables**). Modern CPUs include hardware instructions (**Intel/AMD AES-NI**, **ARMv8 Crypto Extensions**) that execute AES rounds in constant time (preventing cache-timing side-channel attacks).

### 4.4 DES vs. AES

| Feature | DES | AES |
| :--- | :--- | :--- |
| **Structure** | Feistel Network | Substitution-Permutation Network (SPN) |
| **Block Size** | 64 bits | 128 bits |
| **Key Size** | 56 bits | 128, 192, or 256 bits |
| **Rounds** | 16 | 10, 12, or 14 |
| **Security** | Broken (brute-forceable) | Secure (standard worldwide) |

---

## 5. Block Cipher Modes of Operation

To encrypt messages longer than a single block (64 or 128 bits), NIST defines **five standard modes of operation**:

### 5.1 Electronic Codebook (ECB)
Each plaintext block is encrypted independently with the same key:
$$C_i = E_K(P_i), \qquad P_i = D_K(C_i)$$
- **Pros:** Simple, parallelizable, no error propagation between blocks.
- **Cons:** Identical plaintext blocks produce identical ciphertext blocks (**leaks patterns** — e.g., the "ECB Penguin"). Not recommended for multi-block data.

### 5.2 Cipher Block Chaining (CBC)
Each plaintext block is XORed with the previous ciphertext block before encryption, using an **Initialization Vector (IV)** for the first block:
$$C_i = E_K(P_i \oplus C_{i-1}), \quad C_0 = IV; \qquad P_i = D_K(C_i) \oplus C_{i-1}$$
- **Pros:** Hides plaintext patterns; decryption is parallelizable.
- **Cons:** Encryption is sequential; 1-bit error in $C_i$ corrupts $P_i$ completely and flips the corresponding bit in $P_{i+1}$.

### 5.3 Cipher Feedback (CFB) Mode
Converts a block cipher into a **self-synchronizing stream cipher** processing $s$-bit segments ($s \le b$, e.g., $s=8$ bits):
$$I_1 = IV, \quad I_i = \text{LSB}_{b-s}(I_{i-1}) \| C_{i-1}; \qquad C_i = P_i \oplus \text{MSB}_s(E_K(I_i))$$
- **Pros:** No padding required; works on byte/character streams.
- **Cons:** Sequential; error in $C_i$ affects subsequent segments until it shifts out of the shift register.

### 5.4 Output Feedback (OFB) Mode
Generates a keystream independently of both plaintext and ciphertext (**synchronous stream cipher**):
$$O_i = E_K(O_{i-1}), \quad O_0 = IV; \qquad C_i = P_i \oplus O_i$$
- **Pros:** Keystream can be precomputed; **no error propagation** (1-bit error in $C_i$ affects only 1 bit in $P_i$).
- **Cons:** Never reuse the same $(K, IV)$ pair; vulnerable to bit-flipping malleability without a MAC.

### 5.5 Counter (CTR) Mode
Encrypts successive values of a **Nonce + Counter** and XORs with plaintext:
$$C_i = P_i \oplus E_K(\text{Nonce} \| \text{Counter}_i), \qquad P_i = C_i \oplus E_K(\text{Nonce} \| \text{Counter}_i)$$
- **Pros:** **Fully parallelizable** for both encryption and decryption; **random access** to any block; no padding needed; uses only $E_K$ (no $D_K$ needed).
- **Cons:** Counter/Nonce pair must **never** be reused with the same key.

### 5.6 Comparison of Block Cipher Modes

| Mode | Type | Parallel Encrypt? | Parallel Decrypt? | Error Propagation | Padding Needed? |
| :--- | :--- | :---: | :---: | :--- | :---: |
| **ECB** | Block | Yes | Yes | Within 1 block | Yes |
| **CBC** | Block | No | Yes | Block $i$ + 1 bit in $i+1$ | Yes |
| **CFB** | Stream | No | Yes | Shift register window | No |
| **OFB** | Stream | No | No | **1 bit only** | No |
| **CTR** | Stream | **Yes** | **Yes** | **1 bit only** | No |

---

## 6. RTU Exam Practice Questions

1. **Short Answer:** Define Confusion and Diffusion. Why does a Feistel cipher not require the round function $F$ to be invertible?
2. **Long Answer:** Explain the complete architecture of **DES** with a neat block diagram, key schedule (PC-1, shifts, PC-2), and S-box lookup example. Discuss the strength of DES.
3. **Medium Answer:** Why is Double DES vulnerable to the **Meet-in-the-Middle attack**? Explain how **Triple DES (3DES)** with 2 keys and 3 keys overcomes this.
4. **Long Answer:** Describe **AES** structure and its four transformation functions (`SubBytes`, `ShiftRows`, `MixColumns`, `AddRoundKey`), along with AES-128 Key Expansion.
5. **Long Answer:** Explain all five block cipher modes of operation (**ECB, CBC, CFB, OFB, CTR**) with diagrams/equations and compare their parallelizability and error propagation.
