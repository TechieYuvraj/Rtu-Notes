---
title: "Unit 1.2: Introduction to security attacks"
subject: "ISS"
semester: 6
year: 3
unitNumber: 1.2
description: "Complete RTU B.Tech (6IT4-03) Information Security System Unit 1.2 notes: Symmetric Cipher Model, Classical Encryption Techniques (Substitution & Transposition Ciphers), Cryptanalysis, and Stream vs. Block Ciphers."
topics:
  - "Symmetric Cipher Model & Terminology"
  - "Substitution Ciphers (Caesar, Monoalphabetic, Playfair, Hill, Vigenere, Vernam)"
  - "Transposition Ciphers (Rail Fence & Columnar)"
  - "Cryptanalysis & Attack Models"
  - "Stream Ciphers vs. Block Ciphers"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 1.2: Classical Encryption Techniques, Cryptanalysis, Stream & Block Ciphers

> **RTU Syllabus (`6IT4-03: Information Security System` - SN 2, Part 2):**  
> *Classical encryption techniques - substitution ciphers and transposition ciphers, cryptanalysis, stream and block ciphers.*

---

## 1. Symmetric Cipher Model & Terminology

In **Symmetric (Single-Key / Conventional) Encryption**, both sender and receiver share the **same secret key** $K$.

- **Plaintext ($P$):** Original intelligible message.
- **Encryption Algorithm ($E$):** Performs substitutions and transformations on plaintext.
- **Secret Key ($K$):** Input to $E$ and $D$, independent of the plaintext and algorithm.
- **Ciphertext ($C$):** Scrambled, unintelligible output: $C = E(K, P)$.
- **Decryption Algorithm ($D$):** Reverse of encryption: $P = D(K, C)$.

**Requirements for Secure Symmetric Encryption:**
1. Strong encryption algorithm (even if an opponent knows $E$ and has ciphertexts, they cannot recover $P$ or $K$ — **Kerckhoffs's Principle**).
2. Secure distribution and protection of the secret key $K$.

---

## 2. Classical Substitution Ciphers

A **Substitution Cipher** replaces each letter (or group of letters) of the plaintext with another letter, number, or symbol.

### 2.1 Caesar Cipher (Shift Cipher)
Replaces each letter with the letter $k$ positions further down the alphabet (modulo $26$, where $A=0, B=1, \dots, Z=25$):
$$C = E(k, p) = (p + k) \bmod 26, \qquad P = D(k, c) = (c - k) \bmod 26$$
- **Example:** With $k = 3$, `"HELLO"` $\to$ `"KHOOR"`.
- **Weakness:** Key space is only $25$ non-trivial shifts; trivially broken by **brute-force attack**.

### 2.2 Monoalphabetic Substitution Cipher
Maps each plaintext letter to an arbitrary, fixed ciphertext letter (any permutation of 26 letters).
- **Key space:** $26! \approx 4 \times 10^{26}$ keys (immune to brute force).
- **Weakness:** Vulnerable to **frequency analysis** (e.g., in English, `'E'` $\approx 12.7\%$, `'T'` $\approx 9.1\%$, common digrams `"TH"`, `"HE"`).

### 2.3 Playfair Cipher (Digram Substitution)
Encrypts **pairs of letters (digrams)** using a $5 \times 5$ key matrix (combining `I` and `J` into one cell):
1. Construct the $5 \times 5$ matrix with unique keyword letters first, followed by remaining alphabet letters.
2. Prepare plaintext in pairs; insert a filler (`X`) between repeated letters in a pair (e.g., `"BALLOON"` $\to$ `"BA LX LO ON"`), and pad trailing single letter with `X`.
3. **Rules:**
   - **Same row:** Replace each letter with the letter to its right (wrap around).
   - **Same column:** Replace each letter with the letter below it (wrap around).
   - **Rectangle (different row & column):** Replace each letter with the letter in its own row and the other letter's column.

### 2.4 Hill Cipher (Polygraphic Linear Cipher)
Encrypts blocks of $m$ letters using matrix multiplication modulo $26$:
$$C = (K \cdot P) \bmod 26, \qquad P = (K^{-1} \cdot C) \bmod 26$$
where $K$ is an invertible $m \times m$ key matrix ($\gcd(\det(K), 26) = 1$).
- **Strength:** Completely hides single-letter frequencies.
- **Weakness:** Vulnerable to **known-plaintext attack** (solving linear equations modulo 26).

### 2.5 Polyalphabetic Ciphers (Vigenère Cipher)
Uses **multiple substitution rules** across the message to flatten letter frequency distribution. With repeating keyword $K = k_0 k_1 \dots k_{m-1}$:
$$C_i = (P_i + K_{i \bmod m}) \bmod 26, \qquad P_i = (C_i - K_{i \bmod m}) \bmod 26$$
- **Weakness:** Repeating key period $m$ can be found using **Kasiski examination** or **Index of Coincidence**, reducing it to $m$ Caesar ciphers.

### 2.6 Vernam Cipher & One-Time Pad (OTP)
- **Vernam Cipher:** Bitwise XOR of plaintext with a keystream: $C_i = P_i \oplus K_i$.
- **One-Time Pad:** Uses a **truly random key** at least as long as the plaintext, **never reused**. Proven **unconditionally secure** (Shannon's Perfect Secrecy), because every plaintext of the same length is equally likely given $C$.
- **Practical Limitation:** Key generation and secure distribution of a key as long as the message.

---

## 3. Classical Transposition Ciphers

A **Transposition Cipher** does **not** change the identity of letters; it **rearranges (permutes) their positions**.

### 3.1 Rail Fence Cipher
Write plaintext diagonally down and up across $d$ "rails" (rows), then read off row by row.
- **Example ($d = 2$, plaintext `"MEETME"`):**
  - Rail 1: `M . E . M .` $\to$ `MEM`
  - Rail 2: `. E . T . E` $\to$ `ETE`
  - Ciphertext: `"MEMETE"`.

### 3.2 Row / Columnar Transposition Cipher
1. Write plaintext row-by-row into a rectangle of fixed width (number of columns = key length).
2. Read off columns in the order specified by a numeric/alphabetic key.
- **Example:** Key `4 3 1 2` (read col 3, then col 4, then col 2, then col 1).
- Can be made stronger via **Double Transposition** (applying columnar transposition twice).
- **Detection:** Letter frequencies in ciphertext match normal language frequencies exactly.

### 3.3 Steganography (Brief Note)
Unlike cryptography (which scrambles a message so it cannot be understood), **steganography** hides the very existence of the message (e.g., LSB insertion in images, invisible ink).

---

## 4. Cryptanalysis & Attack Models

**Cryptanalysis** is the art and science of breaking ciphers (recovering plaintext or key without knowing the secret key).

### 4.1 Types of Cryptanalytic Attacks (Ordered from Least to Most Information)
| Attack Type | Information Known to Attacker |
| :--- | :--- |
| **Ciphertext-Only Attack (COA)** | Encryption algorithm + ciphertext(s) only. |
| **Known-Plaintext Attack (KPA)** | Algorithm + ciphertext + one or more matching $(P, C)$ pairs. |
| **Chosen-Plaintext Attack (CPA)** | Attacker can choose arbitrary plaintexts and obtain their ciphertexts. |
| **Chosen-Ciphertext Attack (CCA)** | Attacker can choose ciphertexts and obtain their decrypted plaintexts. |

### 4.2 Unconditional vs. Computational Security
- **Unconditional Security:** Ciphertext does not contain enough information to determine the plaintext uniquely, regardless of computing power (only **One-Time Pad** achieves this).
- **Computational Security:** Breaking the cipher requires either:
  1. Cost exceeding the value of the encrypted information, OR
  2. Time exceeding the useful lifetime of the information.

---

## 5. Stream Ciphers vs. Block Ciphers

Modern symmetric ciphers are divided into **Stream Ciphers** and **Block Ciphers**:

| Feature | Stream Cipher | Block Cipher |
| :--- | :--- | :--- |
| **Unit of Processing** | 1 bit or 1 byte at a time | Fixed-size block (e.g., 64-bit DES, 128-bit AES) |
| **Mechanism** | Generates pseudorandom keystream XORed with plaintext ($C_i = P_i \oplus K_i$) | Applies substitution-permutation / Feistel rounds to entire block |
| **Speed & Memory** | Very fast, minimal memory/hardware | Slower per small unit, requires buffering full block |
| **Error Propagation** | 1-bit error in $C$ affects only 1 bit in $P$ | 1-bit error in $C$ scrambles entire decrypted block (avalanche effect) |
| **Diffusion** | Low (each bit encrypted independently) | High (each plaintext bit affects many ciphertext bits) |
| **Examples** | RC4, ChaCha20, A5/1 | DES, 3DES, AES, Blowfish |
| **Use Cases** | Real-time streaming (voice, video, TLS) | File encryption, disk encryption, database records |

---

## 6. RTU Exam Practice Questions

1. **Short Answer:** Define Substitution and Transposition ciphers with one example of each.
2. **Numerical:** Encrypt the plaintext `"RTU KOTA"` using the **Caesar Cipher** with key $k = 5$, and also using the **Playfair Cipher** with keyword `"SECURITY"`.
3. **Medium Answer:** Explain the **Vigenère Cipher** and **One-Time Pad**. Why is the One-Time Pad unconditionally secure yet impractical?
4. **Medium Answer:** What is **Cryptanalysis**? Explain Ciphertext-Only, Known-Plaintext, Chosen-Plaintext, and Chosen-Ciphertext attacks.
5. **Long Answer:** Differentiate between **Stream Ciphers** and **Block Ciphers** in detail with examples and applications.
