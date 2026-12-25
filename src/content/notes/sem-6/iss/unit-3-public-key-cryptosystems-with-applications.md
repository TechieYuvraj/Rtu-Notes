---
title: "Unit 3: Public Key Cryptosystems with Applications"
subject: "ISS"
semester: 6
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (6IT4-03) Information Security System Unit 3 notes: Public-Key Cryptography Requirements & Cryptanalysis, RSA Cryptosystem, Rabin Cryptosystem, ElGamal Cryptosystem, and Elliptic Curve Cryptography (ECC) with worked examples."
topics:
  - "Public-Key Cryptography: Principles, Requirements & Cryptanalysis"
  - "RSA Cryptosystem (Algorithm, Example & Security)"
  - "Rabin Cryptosystem (Blum Primes & CRT Decryption)"
  - "ElGamal Cryptosystem (Discrete Logarithm & Example)"
  - "Elliptic Curve Cryptography (ECC, Point Operations & ECDH)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 3: Public Key Cryptosystems with Applications

> **RTU Syllabus (`6IT4-03: Information Security System` - SN 4, 06 Hours):**  
> *Public Key Cryptosystems with Applications: Requirements and Cryptanalysis, RSA cryptosystem, Rabin cryptosystem, Elgamal cryptosystem, Elliptic curve cryptosystem.*

---

## 1. Public-Key Cryptography: Principles, Requirements & Cryptanalysis

Proposed by **Whitfield Diffie and Martin Hellman (1976)**, **Asymmetric (Public-Key) Cryptography** uses **two mathematically related keys**:
- **Public Key ($PU$):** Shared openly with everyone; used for encryption or signature verification.
- **Private Key ($PR$):** Kept secret by the owner; used for decryption or signing.

### 1.1 Symmetric vs. Asymmetric Cryptography

| Feature | Symmetric Cryptography | Asymmetric (Public-Key) Cryptography |
| :--- | :--- | :--- |
| **Keys Used** | Single shared secret key | Key pair: Public ($PU$) + Private ($PR$) |
| **Key Distribution** | Requires secure channel | Public key can be shared openly |
| **Speed** | Very fast (bit/byte operations) | Much slower (large modular exponentiation) |
| **Digital Signatures** | Not natively supported | Supported natively |
| **Examples** | AES, DES, 3DES, ChaCha20 | RSA, Rabin, ElGamal, ECC |

### 1.2 Applications of Public-Key Cryptosystems
1. **Encryption / Decryption (Confidentiality):** Sender encrypts with receiver's $PU_B$; receiver decrypts with $PR_B$.
2. **Digital Signature (Authentication & Integrity):** Sender signs with $PR_A$; anyone verifies with $PU_A$.
3. **Key Exchange:** Two parties securely establish a shared symmetric session key over an insecure channel (e.g., Diffie-Hellman, ECDH).

### 1.3 Requirements for Public-Key Cryptography (Diffie-Hellman)
1. It is computationally **easy** for a party $B$ to generate a key pair $(PU_B, PR_B)$.
2. It is computationally **easy** for a sender $A$ to compute ciphertext $C = E(PU_B, M)$.
3. It is computationally **easy** for receiver $B$ to decrypt $M = D(PR_B, C)$.
4. It is computationally **infeasible** for an adversary knowing $PU_B$ to determine $PR_B$.
5. It is computationally **infeasible** for an adversary knowing $PU_B$ and $C$ to recover $M$.
6. **Trapdoor One-Way Function:** Easy to compute in one direction, infeasible to invert unless the secret "trapdoor" ($PR_B$) is known.

### 1.4 Cryptanalysis of Public-Key Cryptosystems
- **Brute-Force Key Search:** Always possible in principle; countered by using sufficiently large keys (e.g., 2048+ bits for RSA, 256 bits for ECC).
- **Mathematical Attacks:** Computing $PR$ directly from $PU$ (e.g., integer factorization for RSA/Rabin, discrete logarithm for ElGamal/ECC).
- **Chosen-Plaintext Attack (CPA):** Because $PU$ is public, an attacker can encrypt any guessed plaintext $M'$ and compare with $C$. Countered by **probabilistic padding** (e.g., RSA-OAEP).
- **Timing / Side-Channel Attacks:** Measuring decryption time or power consumption to deduce bits of $PR$; mitigated by constant-time implementations and blinding.

---

## 2. RSA Cryptosystem

Invented by **Rivest, Shamir, and Adleman (1977)**, RSA's security rests on the difficulty of **factoring large composite integers** ($n = p \cdot q$).

### 2.1 RSA Algorithm

#### A. Key Generation
1. Select two large distinct primes $p$ and $q$.
2. Compute modulus $n = p \times q$.
3. Compute Euler's totient $\phi(n) = (p - 1)(q - 1)$.
4. Choose public exponent $e$ such that $1 < e < \phi(n)$ and $\gcd(e, \phi(n)) = 1$.
5. Compute private exponent $d = e^{-1} \bmod \phi(n)$ (i.e., $e \cdot d \equiv 1 \pmod{\phi(n)}$) using the Extended Euclidean Algorithm.
- **Public Key:** $PU = \{e, n\}$
- **Private Key:** $PR = \{d, n\}$ (keep $p, q, \phi(n)$ secret).

#### B. Encryption & Decryption
- **Encryption** (for plaintext $0 \le M < n$):
  $$C = M^e \bmod n$$
- **Decryption:**
  $$M = C^d \bmod n$$

### 2.2 Worked Numerical Example (RSA)
Let $p = 17$ and $q = 11$:
1. $n = 17 \times 11 = 187$.
2. $\phi(n) = (17 - 1)(11 - 1) = 16 \times 10 = 160$.
3. Choose $e = 7$ (since $\gcd(7, 160) = 1$).
4. Find $d$ such that $7d \equiv 1 \pmod{160}$: $7 \times 23 = 161 \equiv 1 \pmod{160}$, so $d = 23$.
   - $PU = \{7, 187\}$, $PR = \{23, 187\}$.
5. **Encrypt** $M = 88$:
   $$C = 88^7 \bmod 187 = 11$$
6. **Decrypt** $C = 11$:
   $$M = 11^{23} \bmod 187 = 88$$

### 2.3 Security of RSA
- **Integer Factorization:** Minimum recommended modulus size is **2048 bits** (1024-bit RSA is deprecated).
- **Small Private Exponent ($d$):** If $d < \frac{1}{3} n^{1/4}$, **Wiener's Attack** can recover $d$ using continued fractions.
- **Textbook RSA Weakness:** Deterministic encryption allows CPA and multiplicative malleability ($E(M_1)E(M_2) = E(M_1 M_2)$). Always use **OAEP (Optimal Asymmetric Encryption Padding)** in practice.

---

## 3. Rabin Cryptosystem

Proposed by **Michael O. Rabin (1979)**, the Rabin cryptosystem is provably as hard to break as **factoring $n = p \cdot q$** (computational equivalence to integer factorization).

### 3.1 Key Generation & Encryption
1. Choose two large primes $p$ and $q$ satisfying the **Blum prime** condition:
   $$p \equiv 3 \pmod 4, \qquad q \equiv 3 \pmod 4$$
2. Compute $n = p \times q$.
   - **Public Key:** $n$
   - **Private Key:** $(p, q)$
3. **Encryption:**
   $$C = M^2 \bmod n$$
   *(Very fast: just one squaring modulo $n$!)*

### 3.2 Decryption (4 Square Roots via CRT)
Because $n = pq$ is composite, $C$ has **four square roots** modulo $n$. Using $p \equiv q \equiv 3 \pmod 4$:
1. Compute roots modulo $p$ and $q$:
   $$m_p = C^{(p+1)/4} \bmod p, \qquad m_q = C^{(q+1)/4} \bmod q$$
2. Use the **Chinese Remainder Theorem (CRT)** (find $y_p, y_q$ with $y_p p + y_q q = 1$) to combine the four sign combinations $(+m_p, +m_q)$, $(+m_p, -m_q)$, $(-m_p, +m_q)$, $(-m_p, -m_q)$:
   $$r_1 = (y_p p m_q + y_q q m_p) \bmod n, \qquad r_2 = n - r_1$$
   $$r_3 = (y_p p m_q - y_q q m_p) \bmod n, \qquad r_4 = n - r_3$$
3. **Ambiguity Resolution:** Add known redundancy (e.g., repeating the last 64 bits of $M$) before encrypting so the receiver can identify the unique valid plaintext among $\{r_1, r_2, r_3, r_4\}$.

### 3.3 Worked Example (Rabin)
Let $p = 7$ ($7 \equiv 3 \pmod 4$), $q = 11$ ($11 \equiv 3 \pmod 4$), so $n = 77$.
- **Encrypt** $M = 20$: $C = 20^2 \bmod 77 = 400 \bmod 77 = 15$.
- **Decrypt** $C = 15$:
  - $m_p = 15^{(7+1)/4} \bmod 7 = 15^2 \bmod 7 = 1^2 = 1$.
  - $m_q = 15^{(11+1)/4} \bmod 11 = 4^3 \bmod 11 = 64 \bmod 11 = 9$.
  - Extended GCD: $(-3)(7) + (2)(11) = 1 \implies y_p = -3, y_q = 2$.
  - $r_1 = (-21 \cdot 9 + 22 \cdot 1) \bmod 77 = -167 \bmod 77 = 64$, $r_2 = 77 - 64 = 13$.
  - $r_3 = (-21 \cdot 9 - 22 \cdot 1) \bmod 77 = -211 \bmod 77 = 20$, $r_4 = 77 - 20 = 57$.
  - The 4 candidates are $\{64, 13, 20, 57\}$, containing the original $M = 20$.

---

## 4. ElGamal Cryptosystem

Proposed by **Taher ElGamal (1985)**, ElGamal encryption is based on the **Diffie-Hellman / Discrete Logarithm Problem (DLP)** in $\mathbb{Z}_p^*$.

### 4.1 Algorithm
1. **Key Generation:**
   - Choose a large prime $p$ and a primitive root (generator) $g$ of $\mathbb{Z}_p^*$.
   - Choose random private key $x \in \{1, 2, \dots, p-2\}$.
   - Compute $y = g^x \bmod p$.
   - **Public Key:** $(p, g, y)$, **Private Key:** $x$.
2. **Encryption** (for plaintext $M \in \mathbb{Z}_p^*$):
   - Choose a fresh random ephemeral integer $k \in \{1, 2, \dots, p-2\}$ for **each** message.
   - Compute ciphertext pair $(C_1, C_2)$:
     $$C_1 = g^k \bmod p, \qquad C_2 = (M \cdot y^k) \bmod p$$
3. **Decryption:**
   - Compute shared secret $s = C_1^x \bmod p$ (note $s = g^{xk} = y^k \bmod p$).
   - Recover $M$:
     $$M = (C_2 \cdot s^{-1}) \bmod p = (C_2 \cdot C_1^{p - 1 - x}) \bmod p$$

### 4.2 Worked Example (ElGamal)
Let $p = 11$, $g = 2$, private key $x = 3$:
- $y = 2^3 \bmod 11 = 8$. Public key: $(11, 2, 8)$.
- **Encrypt** $M = 7$ with random $k = 4$:
  - $C_1 = 2^4 \bmod 11 = 16 \bmod 11 = 5$.
  - $C_2 = (7 \cdot 8^4) \bmod 11 = (7 \cdot 4096) \bmod 11 = (7 \cdot 4) \bmod 11 = 6$.
  - Ciphertext: $(5, 6)$.
- **Decrypt** $(5, 6)$:
  - $s = C_1^x \bmod 11 = 5^3 \bmod 11 = 125 \bmod 11 = 4$.
  - $s^{-1} = 4^{-1} \bmod 11 = 3$ (since $4 \times 3 = 12 \equiv 1 \pmod{11}$).
  - $M = (6 \cdot 3) \bmod 11 = 18 \bmod 11 = 7$.

**Key Properties:** ElGamal is **probabilistic** (encrypting the same $M$ twice with different $k$ yields different ciphertexts), but has **2x ciphertext expansion**. Never reuse $k$!

---

## 5. Elliptic Curve Cryptography (ECC)

Proposed independently by **Neal Koblitz** and **Victor Miller (1985)**, ECC provides the **same security as RSA with dramatically smaller key sizes** (e.g., **256-bit ECC $\approx$ 3072-bit RSA**).

### 5.1 Elliptic Curve Over Prime Field $\mathbb{F}_p$
An elliptic curve $E_p(a, b)$ over prime $p > 3$ consists of points $(x, y)$ satisfying:
$$y^2 \equiv x^3 + ax + b \pmod p$$
together with a special **Point at Infinity ($\mathcal{O}$)** (the additive identity), where $4a^3 + 27b^2 \not\equiv 0 \pmod p$ (ensuring no singular points).

### 5.2 Point Operations (Group Law)
- **Point Negation:** $-P = (x, -y \bmod p)$.
- **Point Addition ($P + Q = R$)** for $P = (x_1, y_1)$, $Q = (x_2, y_2)$, $P \neq \pm Q$:
  $$\lambda = \frac{y_2 - y_1}{x_2 - x_1} \bmod p$$
  $$x_3 = (\lambda^2 - x_1 - x_2) \bmod p, \qquad y_3 = (\lambda(x_1 - x_3) - y_1) \bmod p$$
- **Point Doubling ($2P = R$)** for $P = (x_1, y_1)$, $y_1 \neq 0$:
  $$\lambda = \frac{3x_1^2 + a}{2y_1} \bmod p$$
  $$x_3 = (\lambda^2 - 2x_1) \bmod p, \qquad y_3 = (\lambda(x_1 - x_3) - y_1) \bmod p$$

### 5.3 ECDLP, ECDH & ECC Encryption
- **Elliptic Curve Discrete Logarithm Problem (ECDLP):** Given base point $G$ and $Q = kG$ (scalar multiplication via double-and-add), finding integer $k$ is computationally infeasible.
- **ECDH (Key Exchange):** Alice picks private $n_A$, sends $P_A = n_A G$; Bob picks private $n_B$, sends $P_B = n_B G$. Shared secret is $K = n_A P_B = n_B P_A = n_A n_B G$.
- **ECC Encryption (ElGamal-style):** Encode message as point $P_m$; choose random $k$; send $C = \{kG, P_m + kP_B\}$. Receiver decrypts via $(P_m + kP_B) - n_B(kG) = P_m$.

### 5.4 Comparison of Public-Key Cryptosystems

| Cryptosystem | Hard Problem | Key Size (128-bit sec.) | Encryption Output | Key Advantage |
| :--- | :--- | :---: | :--- | :--- |
| **RSA** | Integer Factorization | 3072 bits | Single block $C$ | Widely deployed, simple |
| **Rabin** | Integer Factorization | 3072 bits | Single block $C$ | Provably equivalent to factoring |
| **ElGamal** | Discrete Logarithm (DLP) | 3072 bits | Pair $(C_1, C_2)$ (2x size) | Probabilistic (semantic security) |
| **ECC** | Elliptic Curve DLP | **256 bits** | Point pair $(kG, P_m + kP_B)$ | Smallest keys, ideal for IoT/mobile |

---

## 6. RTU Exam Practice Questions

1. **Short Answer:** Compare Symmetric and Asymmetric cryptography. State the six requirements of a public-key cryptosystem.
2. **Numerical (RSA):** Given $p = 11, q = 13, e = 7$, find the private key $d$ and encrypt/decrypt plaintext $M = 9$.
3. **Long Answer:** Explain the **Rabin Cryptosystem**. Why does decryption produce four candidate plaintexts, and how is the correct plaintext selected?
4. **Numerical (ElGamal):** Given $p = 11, g = 2$, private key $x = 3$, and random $k = 4$, encrypt $M = 7$ and show the decryption steps.
5. **Long Answer:** Explain **Elliptic Curve Cryptography (ECC)** with point addition and doubling equations, ECDH key exchange, and why ECC is preferred over RSA for constrained devices.
