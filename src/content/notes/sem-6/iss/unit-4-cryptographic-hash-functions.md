---
title: "Unit 4: Cryptographic Hash Functions"
subject: "ISS"
semester: 6
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (6IT4-03) Information Security System Unit 4 notes: Cryptographic Hash Functions, Requirements, CBC-based Hashing, SHA, Message Authentication Codes (HMAC, CBC-MAC, CMAC), and Digital Signatures (ElGamal, Schnorr, NIST DSA)."
topics:
  - "Cryptographic Hash Functions & Security Properties"
  - "Hash Functions Based on CBC & Secure Hash Algorithm (SHA)"
  - "Message Authentication Codes (HMAC & CMAC/CBC-MAC)"
  - "Digital Signatures: Properties, Requirements & Security"
  - "Digital Signature Schemes: ElGamal, Schnorr & NIST DSA"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 4: Cryptographic Hash Functions, MACs & Digital Signatures

> **RTU Syllabus (`6IT4-03: Information Security System` - SN 5, 05 Hours):**  
> *Cryptographic Hash Functions, their applications: Simple hash functions, its requirements and security, Hash functions based on Cipher Block Chaining, Secure Hash Algorithm (SHA). Message Authentication Codes, its requirements and security, MACs based on Hash Functions, Macs based on Block Ciphers. Digital Signature, its properties, requirements and security, various digital signature schemes (Elgamal and Schnorr), NIST digital Signature algorithm.*

---

## 1. Cryptographic Hash Functions & Their Applications

A **Cryptographic Hash Function** $H$ maps an arbitrary-length input message $M$ to a fixed-length output $h = H(M)$ called a **hash value** or **message digest** (e.g., 256 bits).

### 1.1 Applications
- **Message Integrity:** Detecting accidental or malicious modification of files/messages.
- **Digital Signatures:** Hashing a large message $M$ first and signing the short digest $H(M)$ ("hash-then-sign").
- **Password Storage:** Storing salted hashes $H(\text{salt} \| \text{password})$ instead of plaintext passwords.
- **Blockchains & Proof-of-Work:** Linking blocks via hash pointers and Merkle trees.

### 1.2 Simple Hash Functions & Why They Fail
A naive hash function takes $n$-bit blocks of the message and computes their **bitwise XOR** (optionally with a 1-bit circular rotation after each block).
- **Flaw:** Easily forged! An attacker can rearrange blocks or insert cancelling blocks to produce the **exact same hash** without knowing any secret.

### 1.3 Requirements and Security of Cryptographic Hash Functions
For a hash function $H$ producing an $n$-bit digest to be cryptographically secure, it must satisfy:
1. **Variable Input Size & Fixed Output Size:** Accepts any message length; outputs fixed $n$ bits.
2. **Efficiency:** Easy and fast to compute $H(M)$ in software/hardware.
3. **Preimage Resistance (One-Way Property):** Given a hash $h$, it is computationally infeasible to find *any* message $M$ such that $H(M) = h$. (Brute force takes $\approx 2^n$ operations.)
4. **Second Preimage Resistance (Weak Collision Resistance):** Given an input $M_1$, it is computationally infeasible to find a different input $M_2 \neq M_1$ such that $H(M_2) = H(M_1)$. (Brute force takes $\approx 2^n$ operations.)
5. **Collision Resistance (Strong Collision Resistance):** It is computationally infeasible to find *any* two distinct inputs $M_1 \neq M_2$ such that $H(M_1) = H(M_2)$.
   - Due to the **Birthday Paradox**, finding a collision requires only $\approx 2^{n/2}$ hash evaluations (e.g., $2^{128}$ for SHA-256).

---

## 2. Hash Functions Based on CBC & Secure Hash Algorithm (SHA)

### 2.1 Hash Functions Based on Cipher Block Chaining (CBC)
A block cipher $E$ can be used to build a compression function (e.g., **Davies-Meyer** or **CBC-residue**):
- **Davies-Meyer Construction:** Breaks message into blocks $M_1, M_2, \dots, M_L$ and updates the chaining state $H_i$ using $M_i$ as the key:
  $$H_i = E_{M_i}(H_{i-1}) \oplus H_{i-1}$$
  where $H_0 = IV$ (fixed initial vector) and $H_L$ is the final digest. XORing $H_{i-1}$ prevents inversion even if $E$ is invertible.

### 2.2 Secure Hash Algorithm (SHA)
Designed by NSA and standardized by NIST, the SHA family follows the **Merkle-Damgård** iterative compression structure (except SHA-3, which uses a sponge construction):

| Algorithm | Output Size (bits) | Block Size (bits) | Rounds | Status |
| :--- | :---: | :---: | :---: | :--- |
| **SHA-1** | 160 | 512 | 80 | Deprecated (collisions found) |
| **SHA-256** | 256 | 512 | 64 | **Secure / Standard** |
| **SHA-512** | 512 | 1024 | 80 | **Secure / Standard** |
| **SHA-3 (Keccak)** | 224/256/384/512 | Variable (Sponge) | 24 | **Secure / Standard** |

#### How SHA-512 Works (Step-by-Step)
1. **Append Padding Bits:** Pad message with a single `1` bit followed by `0` bits so length $\equiv 896 \pmod{1024}$.
2. **Append Length:** Append a 128-bit unsigned integer representing the original message length, making total length a multiple of **1024 bits**.
3. **Initialize Hash Buffer:** Eight 64-bit registers $(a, b, c, d, e, f, g, h)$ initialized to fixed fractional parts of square roots of the first 8 primes.
4. **Process Each 1024-bit Block (80 Rounds):**
   - Expand the 16 64-bit words of the block into 80 words $W_0, \dots, W_{79}$ using bitwise rotations/shifts ($\sigma_0, \sigma_1$).
   - Each round updates $(a, \dots, h)$ using non-linear logical functions ($\text{Ch}$, $\text{Maj}$, $\Sigma_0$, $\Sigma_1$), round constant $K_t$, and word $W_t$.
5. **Output:** Add the final register values to the previous chaining value modulo $2^{64}$; after the last block, concatenate $(H_0 \| \dots \| H_7)$ to form the 512-bit digest.

---

## 3. Message Authentication Codes (MACs)

A **Message Authentication Code (MAC)** (also called a cryptographic checksum or tag) uses a **shared secret key $K$** to provide both **data integrity** and **data origin authentication**:
$$\text{Tag } T = \text{MAC}(K, M)$$
Sender transmits $(M, T)$; receiver recomputes $\text{MAC}(K, M)$ and accepts iff it matches $T$.

### 3.1 MAC Requirements & Security
Even if an attacker observes many $(M_i, T_i)$ pairs (or runs a chosen-message attack), it must be computationally infeasible to:
1. Recover the secret key $K$.
2. Forge a valid tag $T'$ for any new message $M'$ without knowing $K$ (**existential unforgeability**).
3. Find a collision $\text{MAC}(K, M') = \text{MAC}(K, M)$ in a way that enables forgery.

### 3.2 MACs Based on Hash Functions (HMAC)
Simply computing $H(K \| M)$ is vulnerable to **length-extension attacks** on Merkle-Damgård hashes (SHA-1/SHA-256). **HMAC** solves this by hashing twice with inner and outer padded keys:
$$\text{HMAC}(K, M) = H\Big( (K^+ \oplus \text{opad}) \,\|\, H\big((K^+ \oplus \text{ipad}) \,\|\, M\big) \Big)$$
where:
- $K^+$ is $K$ padded with zeros on the left to match the hash block size $b$ (if $|K| > b$, $K$ is hashed first).
- $\text{ipad} = \text{0x36}$ repeated $b/8$ times.
- $\text{opad} = \text{0x5C}$ repeated $b/8$ times.

### 3.3 MACs Based on Block Ciphers (CBC-MAC & CMAC)
- **CBC-MAC (Data Authentication Algorithm / DAA):** Encrypts message blocks $M_1, \dots, M_N$ using a block cipher (e.g., DES/AES) in CBC mode with $IV = 0$, and outputs only the **final ciphertext block** $T = C_N$ as the MAC.
  - *Limitation:* Standard CBC-MAC is **insecure for variable-length messages** (vulnerable to splicing/extension attacks).
- **CMAC (Cipher-based MAC):** Fixes CBC-MAC for arbitrary message lengths by deriving two subkeys $(K_1, K_2)$ from $K$ and XORing $K_1$ (if the last block is complete) or $K_2$ (if padded) into the final block before encryption.

---

## 4. Digital Signatures

A **Digital Signature** is an asymmetric cryptographic mechanism that binds an identity to a message, providing **Authentication, Data Integrity, and Non-Repudiation** (unlike a MAC, which cannot prove origin to a third party because both sender and receiver share $K$).

### 4.1 Properties & Requirements
- **Authentic:** Must convince the recipient that the signer deliberately signed the message.
- **Unforgeable:** Only the holder of the private key can produce a valid signature.
- **Not Reusable:** Signature is tied to a specific message and cannot be moved to another document.
- **Unalterable:** Modifying the message invalidates the signature.
- **Non-Repudiable:** Signer cannot later deny having signed the message.

### 4.2 MAC vs. Digital Signature

| Feature | MAC (e.g., HMAC) | Digital Signature (e.g., DSA) |
| :--- | :--- | :--- |
| **Cryptography Type** | Symmetric (shared secret $K$) | Asymmetric (Private $PR$ to sign, Public $PU$ to verify) |
| **Non-Repudiation** | **No** (both parties know $K$) | **Yes** (only signer knows $PR$) |
| **Verification** | Only by parties sharing $K$ | Publicly verifiable by anyone with $PU$ |
| **Speed** | Very fast | Slower (modular exponentiation) |

---

## 5. Digital Signature Schemes

### 5.1 ElGamal Digital Signature Scheme
Based on the Discrete Logarithm Problem:
1. **Key Generation:** Choose prime $p$, primitive root $g$, private key $x \in [1, p-2]$, and public key $y = g^x \bmod p$.
2. **Signing** (for message hash $m = H(M)$):
   - Choose random ephemeral $k \in [1, p-2]$ such that $\gcd(k, p-1) = 1$.
   - Compute:
     $$S_1 = g^k \bmod p$$
     $$S_2 = k^{-1} (m - x S_1) \bmod (p - 1)$$
   - Signature is $(S_1, S_2)$. *(Never reuse $k$, or $x$ can be solved directly!)*
3. **Verification:**
   - Compute $V_1 = g^m \bmod p$ and $V_2 = (y^{S_1} \cdot S_1^{S_2}) \bmod p$.
   - Signature is valid iff $V_1 \equiv V_2 \pmod p$.

### 5.2 Schnorr Digital Signature Scheme
Improves on ElGamal by working in a smaller prime-order subgroup $q$ (reducing signature size and computation):
1. **Key Generation:** Choose primes $p, q$ with $q \mid (p - 1)$, generator $g$ of order $q$, private key $s \in (0, q)$, public key $v = g^{-s} \bmod p$.
2. **Signing** (message $M$):
   - Pick random $r \in (0, q)$ and compute $x = g^r \bmod p$.
   - Compute $e = H(M \| x)$ and $y = (r + s \cdot e) \bmod q$.
   - Signature is the compact pair $(e, y)$.
3. **Verification:**
   - Compute $x' = (g^y \cdot v^e) \bmod p$.
   - Valid iff $H(M \| x') = e$.

### 5.3 NIST Digital Signature Algorithm (DSA)
Standardized in FIPS 186 (derived from ElGamal & Schnorr):
1. **Global Parameters:** Primes $p$ and $q$ ($q \mid (p - 1)$), and $g = h^{(p-1)/q} \bmod p > 1$.
2. **Keys:** Private key $x \in (0, q)$, public key $y = g^x \bmod p$.
3. **Signing** (message digest $H(M)$):
   - Choose fresh random $k \in (0, q)$.
   - Compute:
     $$r = (g^k \bmod p) \bmod q$$
     $$s = k^{-1} \big(H(M) + x r\big) \bmod q$$
   - Signature is $(r, s)$ (both $< q$, so 320–512 bits total).
4. **Verification:**
   - Check $0 < r < q$ and $0 < s < q$.
   - Compute $w = s^{-1} \bmod q$, $u_1 = H(M) w \bmod q$, $u_2 = r w \bmod q$.
   - Compute $v = \big((g^{u_1} y^{u_2}) \bmod p\big) \bmod q$.
   - Signature is valid iff $v = r$.

---

## 6. RTU Exam Practice Questions

1. **Short Answer:** Define Preimage Resistance, Second Preimage Resistance, and Collision Resistance. What is the Birthday Attack?
2. **Long Answer:** Explain the **Secure Hash Algorithm (SHA-512)** padding, initialization, and round compression structure.
3. **Medium Answer:** What is **HMAC**? Write its mathematical formula and explain why it uses `ipad`, `opad`, and double hashing.
4. **Short Answer:** Differentiate between **CBC-MAC** and **CMAC**. Why is a MAC unable to provide non-repudiation?
5. **Long Answer:** Explain the **ElGamal** and **NIST DSA** digital signature generation and verification algorithms with equations.
