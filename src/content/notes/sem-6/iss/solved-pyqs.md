---
title: "Solved PYQs"
subject: "ISS"
semester: 6
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Information Security Systems (RTU Semester 6 — 6AID4-03 / 6CAI4-03 / 6CS4-03, Code 6E7103 / 61N0403) for April/May 2026, May 2025, and 2023–24."
topics:
  - "Security Goals, Attacks (Passive/Active), Threats & Firewalls/IDS"
  - "Classical Ciphers (Playfair, Vigenère, Hill, Transposition)"
  - "Symmetric Cryptography (DES, Triple DES, AES, Block Cipher Modes)"
  - "Number Theory (Euler's Totient, Extended Euclidean, Primitive Roots) & Asymmetric Crypto (RSA, ElGamal)"
  - "Hash Functions, MAC/HMAC/CMAC & Digital Signatures (ElGamal, DSA)"
  - "Network & Web Security (SSL/TLS, HTTPS, SSH, IPsec, Public-Key Certificates, SQL Injection)"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 6 Information Security Systems** (`6AID4-03` / `6CAI4-03` / `6CS4-03`, Paper Code `6E7103` / `61N0403`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. VI-Sem. (Main/Back) Examination, April/May 2026 (`6E7103`)

- **Course / Subject:** `6AID4-03` Information Security Systems (`CS, IT, AID, CAI, CIT, CCS, CDS, CSR`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Define the terms: Cryptography and Steganography.
**Answer:**
- **Cryptography:** The science of transforming readable plaintext into unreadable ciphertext using mathematical algorithms and keys to ensure confidentiality, integrity, and authentication.
- **Steganography:** The technique of hiding the *very existence* of a secret message inside an ordinary cover medium (image, audio, video, or text).

---

#### Q.2 Define the terms: Cryptanalysis and Brute-force attack.
**Answer:**
- **Cryptanalysis:** The study of analyzing cryptographic algorithms and ciphertexts to discover weaknesses and recover plaintext or secret keys without knowing the key.
- **Brute-Force Attack:** An exhaustive search attack that tries every possible key in the keyspace until the correct plaintext is found.

---

#### Q.3 Define Relative Prime (Co-Prime) Numbers. State their properties using mathematical expression.
**Answer:**  
Two integers $a$ and $b$ are **relatively prime (co-prime)** if their Greatest Common Divisor is $1$: $\gcd(a, b) = 1$.  
**Properties:**
1. There exist integers $x, y$ such that $ax + by = 1$ (Bézout's identity).
2. $a$ has a modular multiplicative inverse modulo $b$ ($a^{-1} \bmod b$ exists).

---

#### Q.4 Differentiate between Symmetric cipher and Asymmetric cipher with suitable examples.
**Answer:**
- **Symmetric Cipher:** Uses a **single shared secret key** for both encryption and decryption; fast, ideal for bulk data (e.g., **AES, DES**).
- **Asymmetric Cipher:** Uses a **public–private key pair** (encrypt with public key, decrypt with private key); solves key distribution and enables digital signatures (e.g., **RSA, ElGamal**).

---

#### Q.5 Define Euler's Totient Function $\phi(n)$ and evaluate $\phi(400)$.
**Answer:**  
**Euler's Totient Function $\phi(n)$** counts the positive integers less than or equal to $n$ that are relatively prime to $n$.  
For $n = 400 = 2^4 \times 5^2$:
$$\phi(400) = 400 \left(1 - \frac{1}{2}\right)\left(1 - \frac{1}{5}\right) = 400 \times \frac{1}{2} \times \frac{4}{5} = \mathbf{160}$$

---

#### Q.6 What is Triple DES algorithm? Explain in brief.
**Answer:**  
**Triple DES (3DES / TDEA)** strengthens DES against brute-force attacks by applying the DES cipher three times in an **Encrypt–Decrypt–Encrypt (`EDE`)** sequence: $C = E_{K_3}(D_{K_2}(E_{K_1}(P)))$, providing 112-bit (2-key) or 168-bit (3-key) effective security.

---

#### Q.7 What is Cryptographic Hash Function? Write down its properties.
**Answer:**  
A **cryptographic hash function** $H(M)$ maps an arbitrary-length message into a fixed-length digest (e.g., SHA-256).  
**Properties:**
1. **Pre-image resistance** (one-way)
2. **Second pre-image resistance** (weak collision resistance)
3. **Strong collision resistance** (hard to find $M_1 \neq M_2$ with $H(M_1)=H(M_2)$)

---

#### Q.8 What is Transposition Cipher? Explain with suitable example.
**Answer:**  
A **transposition cipher** encrypts plaintext by **rearranging (permuting) the positions** of characters without altering their identities.  
*Example (Rail Fence, depth 2):* `"HELLO"` $\to$ Row 1: `H L O`, Row 2: `E L` $\to$ Ciphertext: **`HLOEL`**.

---

#### Q.9 What is SSH? Explain in brief.
**Answer:**  
**SSH (Secure Shell)** is a cryptographic network protocol (TCP port 22) that provides encrypted, authenticated remote login, command execution, and secure file transfer (`SCP`/`SFTP`) over unsecured networks.

---

#### Q.10 Define Primitive Root of a Prime $p$. List all Primitive Roots over $Z_5$.
**Answer:**  
An integer $g$ is a **primitive root** modulo prime $p$ if its powers $g^1, g^2, \dots, g^{p-1} \pmod p$ generate all non-zero elements of $Z_p^*$.  
For $p = 5$ ($Z_5^* = \{1, 2, 3, 4\}$, order $= 4$):
- $g = 1$: $1^1 = 1$ (order 1 — No)
- $g = 2$: $2^1=2,\; 2^2=4,\; 2^3=3,\; 2^4=1$ (**Yes**, generates $\{1,2,3,4\}$)
- $g = 3$: $3^1=3,\; 3^2=4,\; 3^3=2,\; 3^4=1$ (**Yes**, generates $\{1,2,3,4\}$)
- $g = 4$: $4^1=4,\; 4^2=1$ (order 2 — No)  
**Primitive roots of $Z_5$:** **`2` and `3`**.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Define Security Attacks. What are the different categories of Passive and Active Attacks?
**Answer:**  
A **security attack** is any unauthorized action that compromises the security (CIA triad) of information owned by an organization.

1. **Passive Attacks** (eavesdropping/monitoring; hard to detect, no data alteration):
   - *Release of Message Contents:* Reading confidential emails/traffic.
   - *Traffic Analysis:* Observing communication patterns, frequency, and message lengths even when encrypted.
2. **Active Attacks** (altering data streams or creating false streams; easier to detect):
   - *Masquerade:* Impersonating an authorized entity.
   - *Replay:* Capturing valid data and retransmitting it later for unauthorized effect.
   - *Modification of Messages:* Altering, delaying, or reordering legitimate packets.
   - *Denial of Service (DoS):* Flooding a server/network to block legitimate users.

---

#### Q.2 Monoalphabetic vs. Polyalphabetic Cipher & Vigenère Decryption
**Answer:**
- **Monoalphabetic Cipher:** Maps each plaintext letter to a single fixed ciphertext letter (e.g., Caesar Cipher); vulnerable to frequency analysis.
- **Polyalphabetic Cipher:** Uses multiple substitution alphabets controlled by a repeating key (e.g., Vigenère Cipher), flattening letter frequency distributions.

**Vigenère Decryption:** $P_i = (C_i - K_i) \bmod 26$  
- Ciphertext: `M H V H S F F I U E B C Q R J W`
- Key (`UNIVERSE` repeated): `U N I V E R S E U N I V E R S E`
- Subtracting ($A=0 \dots Z=25$):
  - `M(12)-U(20) = -8 = 18 (S)`, `H(7)-N(13) = 20 (U)`, `V(21)-I(8) = 13 (N)` ...
  - Full computation yields: **`SUNMOONEARTHMARS`** (`SUN MOON EARTH MARS`).

---

#### Q.3 Using the Extended Euclidean Algorithm, find the Multiplicative Inverse of `7 mod 187`.
**Solution:**  
Apply Euclidean division:
1. $187 = 26 \times 7 + 5 \implies 5 = 187 - 26(7)$
2. $7 = 1 \times 5 + 2 \implies 2 = 7 - 1(5)$
3. $5 = 2 \times 2 + 1 \implies 1 = 5 - 2(2)$

Back-substitute to express $1$ in terms of $187$ and $7$:
$$
\begin{aligned}
1 &= 5 - 2(7 - 1 \cdot 5) = 3(5) - 2(7) \\
  &= 3(187 - 26 \cdot 7) - 2(7) = 3(187) - 80(7)
\end{aligned}
$$
Taking modulo $187$:
$$-80 \times 7 \equiv 1 \pmod{187} \implies (-80 + 187) = \mathbf{107}$$
*(Check: $7 \times 107 = 749 = 4 \times 187 + 1 \equiv 1 \pmod{187}$.)*

---

#### Q.4 Perform Encryption and Decryption using RSA Algorithm ($p = 5, q = 13, e = 11, M = 10$).
**Solution:**
1. **Key Generation:**
   - $n = p \times q = 5 \times 13 = \mathbf{65}$
   - $\phi(n) = (p-1)(q-1) = 4 \times 12 = \mathbf{48}$
   - Public exponent $e = 11$ ($\gcd(11, 48) = 1$).
   - Private key $d = e^{-1} \bmod 48$: $11 \times 35 = 385 = 8 \times 48 + 1 \implies \mathbf{d = 35}$.
2. **Encryption ($C = M^e \bmod n$):**
   $$C = 10^{11} \bmod 65$$
   Since $10^2 = 100 \equiv 35 \pmod{65}$, $10^4 \equiv 35^2 = 1225 \equiv 55 \equiv -10 \pmod{65}$, $10^8 \equiv 100 \equiv 35 \pmod{65}$:
   $$10^{11} = 10^8 \cdot 10^2 \cdot 10^1 \equiv 35 \times 35 \times 10 \equiv 55 \times 10 = 550 \equiv \mathbf{30} \pmod{65}$$
3. **Decryption ($M = C^d \bmod n$):**
   $$M = 30^{35} \bmod 65 = \mathbf{10}$$

---

#### Q.5 List all the Block Cipher Modes of Operation and explain any one in detail.
**Answer:**  
**Five Standard Modes:**
1. **ECB** (Electronic Codebook)
2. **CBC** (Cipher Block Chaining)
3. **CFB** (Cipher Feedback)
4. **OFB** (Output Feedback)
5. **CTR** (Counter Mode)

**CBC (Cipher Block Chaining) Mode:**  
Each plaintext block $P_i$ is XORed with the previous ciphertext block $C_{i-1}$ (and an Initialization Vector `IV` for $P_1$) before encryption: $C_i = E_K(P_i \oplus C_{i-1})$. Decryption reverses this: $P_i = D_K(C_i) \oplus C_{i-1}$. Identical plaintext blocks produce different ciphertexts, hiding patterns.

---

#### Q.6 Explain Message Authentication Codes (MACs) based on Hash Functions (HMAC).
**Answer:**  
**HMAC (Hash-based MAC)** uses a cryptographic hash function $H$ (e.g., SHA-256) combined with a shared secret key $K$ to verify both **data integrity** and **authenticity**:
$$\text{HMAC}(K, M) = H\big((K^+ \oplus \text{opad}) \parallel H((K^+ \oplus \text{ipad}) \parallel M)\big)$$
where $K^+$ is $K$ zero-padded to block size $b$, `ipad` $= \text{0x36}$ repeated, and `opad` $= \text{0x5C}$ repeated. The nested two-pass hashing resists length-extension attacks.

---

#### Q.7 Explain the Distribution of Public Keys using Public-key Certificates scheme.
**Answer:**  
A **Public-Key Certificate** (e.g., **X.509**) binds a user's identity to their public key, digitally signed by a trusted **Certificate Authority (CA)**:
1. User generates a key pair and submits identity + public key to the CA.
2. CA verifies identity and signs the certificate (`CA_Sign(ID, Public_Key, Validity)`).
3. Any party can verify the certificate offline using the **CA's well-known public key** without contacting a central server for every session, preventing Man-in-the-Middle (MitM) key substitution.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 (a) Playfair Cipher (`K = "remember"`, `PT = "universe"`) & (b) Hill Cipher (`K = [[9,4],[5,7]]`, `PT = "mars"`).
**Solution:**

**(a) Playfair Cipher:**  
$5 \times 5$ matrix using unique letters of `"remember"` (`R, E, M, B`) followed by remaining letters (`I/J` combined):
```text
R  E  M  B  A
C  D  F  G  H
I  K  L  N  O
P  Q  S  T  U
V  W  X  Y  Z
```
Digraphs of `"universe"`: `UN`, `IV`, `ER`, `SE`:
- `UN` $\to$ `TO` (rectangle)
- `IV` $\to$ `PR` (same column, shift down)
- `ER` $\to$ `ME` (same row, shift right)
- `SE` $\to$ `QM` (rectangle)  
**Ciphertext:** **`TOPRMEQM`**

**(b) Hill Cipher ($K = \begin{pmatrix} 9 & 4 \\ 5 & 7 \end{pmatrix}$, `PT = "mars"`):**
1. **Encryption:** `m=12, a=0, r=17, s=18`:
   - `ma` $\begin{pmatrix}12\\0\end{pmatrix}$: $\begin{pmatrix}9&4\\5&7\end{pmatrix}\begin{pmatrix}12\\0\end{pmatrix} = \begin{pmatrix}108\\60\end{pmatrix} \equiv \begin{pmatrix}4\\8\end{pmatrix} \pmod{26} \to$ `EI`
   - `rs` $\begin{pmatrix}17\\18\end{pmatrix}$: $\begin{pmatrix}9&4\\5&7\end{pmatrix}\begin{pmatrix}17\\18\end{pmatrix} = \begin{pmatrix}225\\211\end{pmatrix} \equiv \begin{pmatrix}17\\3\end{pmatrix} \pmod{26} \to$ `RD`  
   **Ciphertext:** **`EIRD`**
2. **Decryption:**  
   - $\det(K) = 9(7) - 4(5) = 63 - 20 = 43 \equiv 17 \pmod{26}$.
   - $17^{-1} \bmod 26 = 23$ (since $17 \times 23 = 391 = 15 \times 26 + 1$).
   - $K^{-1} = 23 \begin{pmatrix} 7 & -4 \\ -5 & 9 \end{pmatrix} \bmod 26 = \begin{pmatrix} 5 & 12 \\ 15 & 25 \end{pmatrix}$.
   - `EI` $\begin{pmatrix}4\\8\end{pmatrix} \to \begin{pmatrix}12\\0\end{pmatrix}$ (`MA`), `RD` $\begin{pmatrix}17\\3\end{pmatrix} \to \begin{pmatrix}17\\18\end{pmatrix}$ (`RS`) $\implies$ **`MARS`**.

---

#### Q.2 What is AES? Explain the Transformation Stages involved in Encryption and Decryption of AES.
**Answer:**  
**AES (Advanced Encryption Standard / Rijndael)** is a symmetric block cipher operating on **128-bit blocks** ($4 \times 4$ byte State matrix) using **128-, 192-, or 256-bit keys** ($10, 12,$ or $14$ rounds).

**Four Transformation Stages per Round:**
1. **`SubBytes`:** Non-linear byte substitution using an S-box (provides confusion). *(Inverse: `InvSubBytes`)*
2. **`ShiftRows`:** Cyclically shifts rows $0, 1, 2, 3$ left by $0, 1, 2, 3$ bytes respectively (diffusion across columns). *(Inverse: `InvShiftRows`)*
3. **`MixColumns`:** Multiplies each column by a fixed polynomial matrix over $\text{GF}(2^8)$ (omitted in the final round). *(Inverse: `InvMixColumns`)*
4. **`AddRoundKey`:** Bitwise XORs the State with the 128-bit round key (self-inverse).

---

#### Q.3 ElGamal Encryption & Decryption Numerical
**Solution:**
- **Part 1 (Encryption):** $q = 19, \alpha = 13, X_B = 5, k = 6, M = 17$:
  - Public key $Y_B = \alpha^{X_B} \bmod q = 13^5 \bmod 19 = \mathbf{14}$.
  - Shared key $K = Y_B^k \bmod q = 14^6 \bmod 19 = \mathbf{7}$.
  - $C_1 = \alpha^k \bmod q = 13^6 \bmod 19 = \mathbf{11}$.
  - $C_2 = (M \cdot K) \bmod q = (17 \times 7) \bmod 19 = 119 \bmod 19 = \mathbf{5}$.
  - **Ciphertext:** **$(C_1, C_2) = (11, 5)$**.
- **Part 2 (Decryption):** $q = 19, \alpha = 10, X_B = 7, (C_1, C_2) = (11, 13)$:
  - Recover $K = C_1^{X_B} \bmod q = 11^7 \bmod 19 = \mathbf{11}$.
  - $K^{-1} \bmod 19 = 11^{-1} \bmod 19 = \mathbf{7}$ (since $11 \times 7 = 77 = 4 \times 19 + 1$).
  - $M = (C_2 \cdot K^{-1}) \bmod 19 = (13 \times 7) \bmod 19 = 91 \bmod 19 = \mathbf{15}$.

---

#### Q.4 Explain ElGamal Digital Signature Scheme in detail with suitable diagrams. State its main limitation.
**Answer:**
1. **Key Generation:** Choose prime $q$, primitive root $\alpha$, private key $X_A < q-1$, and public key $Y_A = \alpha^{X_A} \bmod q$.
2. **Signing (message hash $m$):** Pick random $k$ with $\gcd(k, q-1)=1$:
   - $S_1 = \alpha^k \bmod q$
   - $S_2 = k^{-1}(m - X_A S_1) \bmod (q - 1)$
   - Signature is $(S_1, S_2)$.
3. **Verification:** Compute $V_1 = \alpha^m \bmod q$ and $V_2 = (Y_A^{S_1} S_1^{S_2}) \bmod q$. Valid iff $V_1 = V_2$.

**Main Limitation:** Signature size is **twice the modulus size** (two numbers $S_1, S_2$), and **reusing $k$** immediately leaks the private key $X_A$.

---

#### Q.5 Draw the SSL Protocol Stack and explain all protocols associated with upper two layers.
**Answer:**
```text
+--------------------+------------------------+------------------------+
| Handshake Protocol | Change Cipher Spec     | Alert Protocol         |  <- Upper Layer
+--------------------+------------------------+------------------------+
|                    SSL Record Protocol                               |  <- Lower Layer
+----------------------------------------------------------------------+
|                    TCP (Transport Layer)                             |
+----------------------------------------------------------------------+
```
- **Handshake Protocol:** Authenticates server/client via X.509 certificates, negotiates cipher suite, and establishes shared master secret.
- **Change Cipher Spec Protocol:** Sends a single 1-byte message signaling both sides to switch to the newly negotiated encryption keys.
- **Alert Protocol:** Conveys SSL errors and warnings (`warning` or `fatal` severity, e.g., `bad_certificate`, `close_notify`).

---

## Paper 2: B.Tech. VI-Sem. (Main/Back) Exam., May 2025 (`6E7103`)

- **Course / Subject:** `6CAI4-03` Information Security Systems (`CS, IT, AID, CAI, CIT, CCS, CDS`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is difference between Cryptography and Cryptanalysis?
**Answer:**  
**Cryptography** designs secure ciphers to protect data, whereas **Cryptanalysis** analyzes and breaks ciphers to recover keys/plaintext without authorization.

#### Q.2 What is difference between stream and block ciphers?
**Answer:**  
**Stream ciphers** encrypt 1 bit/byte at a time using a keystream (e.g., RC4); **Block ciphers** encrypt fixed-size blocks (e.g., 128-bit AES) as a whole.

#### Q.3 What are Confusion and Diffusion in Cryptography?
**Answer:**  
**Confusion** hides the relationship between key and ciphertext (via substitution/S-boxes); **Diffusion** spreads each plaintext bit's influence across many ciphertext bits (via permutation).

#### Q.4 What are strength of DES algorithm?
**Answer:**  
Strong non-linear S-boxes (resistant to differential cryptanalysis), 16 Feistel rounds providing thorough avalanche effect, and high hardware speed (though 56-bit key is now vulnerable to brute force).

#### Q.5 What is difference between public key and private key cryptosystems?
**Answer:**  
**Private-key (Symmetric)** uses one shared secret key (fast, bulk data); **Public-key (Asymmetric)** uses a public/private pair (key exchange, digital signatures).

#### Q.6 Write any two applications of public key cryptography.
**Answer:**  
1. **Digital Signatures** (authentication & non-repudiation).
2. **Secure Key Exchange** (e.g., Diffie–Hellman / RSA key transport in TLS).

#### Q.7 What is cryptographic hash function? Write its any two properties.
**Answer:**  
Maps arbitrary-length data to a fixed-size digest. **Properties:** One-way (pre-image resistance) and collision resistance.

#### Q.8 What are the requirements of Message Authentication Codes?
**Answer:**  
Resistance against forgery without the secret key, collision resistance, and sensitivity to any single-bit modification in the message.

#### Q.9 Write any four general means of authenticating a user's identity.
**Answer:**  
1. Something you **know** (password/PIN)
2. Something you **have** (smart card/OTP token)
3. Something you **are** (fingerprint/face biometrics)
4. Something you **do** (voice/typing dynamics)

#### Q.10 What is HTTPS?
**Answer:**  
**HTTPS (HTTP Secure)** is HTTP layered over **SSL/TLS** (port 443), providing encrypted, integrity-checked, and server-authenticated web communication.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Hill Cipher Encryption & Decryption (`K = [[3,2],[8,5]]`, `PT = "Code"`).
**Solution:**  
`C=2, o=14, d=3, e=4`:
1. **Encryption:**
   - `Co` $\begin{pmatrix}2\\14\end{pmatrix}$: $\begin{pmatrix}3&2\\8&5\end{pmatrix}\begin{pmatrix}2\\14\end{pmatrix} = \begin{pmatrix}34\\86\end{pmatrix} \equiv \begin{pmatrix}8\\8\end{pmatrix} \pmod{26} \to$ `II`
   - `de` $\begin{pmatrix}3\\4\end{pmatrix}$: $\begin{pmatrix}3&2\\8&5\end{pmatrix}\begin{pmatrix}3\\4\end{pmatrix} = \begin{pmatrix}17\\44\end{pmatrix} \equiv \begin{pmatrix}17\\18\end{pmatrix} \pmod{26} \to$ `RS`  
   **Ciphertext:** **`IIRS`**
2. **Decryption:**
   - $\det(K) = 3(5) - 2(8) = -1 \equiv 25 \pmod{26}$; $25^{-1} \bmod 26 = 25$ (i.e. $-1$).
   - $K^{-1} = -1 \begin{pmatrix} 5 & -2 \\ -8 & 3 \end{pmatrix} \bmod 26 = \begin{pmatrix} 21 & 2 \\ 8 & 23 \end{pmatrix}$.
   - Multiplying `II` and `RS` by $K^{-1} \bmod 26$ recovers **`CODE`**.

---

#### Q.2 Explain AES key expansion algorithm with suitable diagram.
**Answer:**  
**AES Key Expansion** takes a 128-bit (4-word) cipher key (`w[0..3]`) and generates **44 32-bit words** (`w[0..43]`, i.e., 11 round keys of 128 bits):
- If $i \bmod 4 \neq 0$: $w[i] = w[i-4] \oplus w[i-1]$.
- If $i \bmod 4 = 0$: $w[i] = w[i-4] \oplus g(w[i-1])$, where function **$g$** performs:
  1. **`RotWord`:** 1-byte circular left shift.
  2. **`SubWord`:** S-box substitution on each of the 4 bytes.
  3. **`Rcon[i/4]`:** XOR with round constant to eliminate symmetry.

---

#### Q.3 ElGamal Encryption & Decryption ($q=19, \alpha=13, X_A=5, M=15, k=6$).
**Solution:**
1. **Key Generation:** $Y_A = 13^5 \bmod 19 = \mathbf{14}$.
2. **Encryption:**
   - $K = Y_A^k \bmod q = 14^6 \bmod 19 = \mathbf{7}$.
   - $C_1 = 13^6 \bmod 19 = \mathbf{11}$.
   - $C_2 = (15 \times 7) \bmod 19 = 105 \bmod 19 = \mathbf{10}$.  
   **Ciphertext:** **$(11, 10)$**.
3. **Decryption:**
   - $K = C_1^{X_A} \bmod q = 11^5 \bmod 19 = \mathbf{7}$; $7^{-1} \bmod 19 = \mathbf{11}$.
   - $M = (C_2 \cdot K^{-1}) \bmod 19 = (10 \times 11) \bmod 19 = 110 \bmod 19 = \mathbf{15}$.

---

#### Q.4 Explain Cipher-Based Message Authentication Code (CMAC) with suitable diagram.
**Answer:**  
**CMAC** is a block-cipher-based MAC (using AES/3DES) that fixes CBC-MAC's variable-length forgery flaw by deriving two subkeys $K_1, K_2$ from key $K$ and XORing $K_1$ (if the last block is complete) or $K_2$ (if padded) into the final block before encrypting.

---

#### Q.5 Explain SSL Record Protocol with suitable diagram.
**Answer:**  
The **SSL Record Protocol** provides confidentiality and integrity for upper-layer SSL messages:
`Application Data` $\to$ **Fragment** ($\le 16\text{ KB}$) $\to$ **Compress** (optional) $\to$ **Add MAC** (HMAC) $\to$ **Encrypt** (symmetric cipher) $\to$ **Prepend SSL Record Header** (Type, Version, Length) $\to$ **TCP**.

---

#### Q.6 Explain the Electronic Code Book (ECB) block cipher mode of operation.
**Answer:**  
In **ECB mode**, each plaintext block $P_i$ is encrypted independently with the same key $K$ ($C_i = E_K(P_i)$). Parallelizable and no error propagation, **but** identical plaintext blocks produce identical ciphertexts, leaking structural patterns.

---

#### Q.7 Explain the application of cryptographic hash function for digital signature.
**Answer:**  
Signing a large message directly with RSA/ElGamal is slow. Instead, the sender computes a compact **hash digest $H(M)$** and signs only $H(M)$ with their private key ($S = \text{Sign}_{K_{\text{priv}}}(H(M))$). The receiver hashes the received message and verifies $S$ against $H(M)$ using the sender's public key.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 What are security attacks? Explain different types of security attacks.
*(See Paper 1, Part B, Q.1 above for Passive Attacks — Release of Message Contents, Traffic Analysis — and Active Attacks — Masquerade, Replay, Modification, DoS.)*

---

#### Q.2 Explain the internal structure of single round of DES algorithm.
**Answer:**  
DES uses a **16-round Feistel network** on 64-bit blocks split into 32-bit halves $(L_{i-1}, R_{i-1})$:
$$L_i = R_{i-1}, \quad R_i = L_{i-1} \oplus F(R_{i-1}, K_i)$$
**Feistel Function $F(R_{i-1}, K_i)$:**
1. **Expansion (`E-table`):** Expands 32-bit $R_{i-1}$ to 48 bits.
2. **Key Mixing:** XORs 48-bit expanded block with 48-bit round subkey $K_i$.
3. **Substitution (`8 S-Boxes`):** Splits into eight 6-bit chunks; each S-box maps 6 bits $\to$ 4 bits (total 32 bits, providing non-linear confusion).
4. **Permutation (`P-box`):** Permutes the 32 bits for diffusion before XORing with $L_{i-1}$.

---

#### Q.3 RSA Algorithm Encryption & Decryption ($p=5, q=31, e=13, M=5$).
**Solution:**
1. $n = p \times q = 5 \times 31 = \mathbf{155}$.
2. $\phi(n) = (5 - 1)(31 - 1) = 4 \times 30 = \mathbf{120}$.
3. Private key $d = 13^{-1} \bmod 120$: $13 \times 37 = 481 = 4 \times 120 + 1 \implies \mathbf{d = 37}$.
4. **Encryption:** $C = 5^{13} \bmod 155$:
   - Notice $5^3 = 125$, $5^4 = 625 = 4(155) + 5 \equiv 5 \pmod{155}$!
   - Thus $5^{13} = (5^4)^3 \cdot 5 \equiv 5^3 \cdot 5 = 5^4 \equiv \mathbf{5} \pmod{155}$.
5. **Decryption:** $M = 5^{37} \bmod 155 \equiv \mathbf{5}$.

---

#### Q.4 Explain the Digital Signature Algorithm (DSA) with diagrams showing signing and verifying.
**Answer:**  
**DSA (FIPS 186)** uses global parameters $(p, q, g)$, private key $x$, and public key $y = g^x \bmod p$:
- **Signing:** Compute $h = H(M)$, choose random $k \in [1, q-1]$, compute:
  $$r = (g^k \bmod p) \bmod q, \quad s = \big(k^{-1}(h + xr)\big) \bmod q$$
- **Verifying:** Compute $w = s^{-1} \bmod q$, $u_1 = (h \cdot w) \bmod q$, $u_2 = (r \cdot w) \bmod q$, and $v = \big((g^{u_1} y^{u_2}) \bmod p\big) \bmod q$. Signature is valid iff **$v = r$**.

---

#### Q.5 Explain the Public-key certificates technique for distribution of public keys.
*(See Paper 1, Part B, Q.7 above.)*

---

## Paper 3: B.Tech. VI-Sem. Main Examination 2023–24 (`61N0403`)

- **Course / Subject:** `6CS4-03` Information Security Systems (`CSE, IT, AI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Define Botnets.
**Answer:**  
A **botnet** is a network of compromised internet-connected computers (**bots/zombies**) remotely controlled by a **botmaster** via Command-and-Control (C&C) servers to launch DDoS attacks or spam.

#### Q.2 What do you understand by cryptanalysis?
**Answer:**  
**Cryptanalysis** is the science of breaking cryptographic systems to recover plaintext or keys without authorized access.

#### Q.3 Differentiate stream ciphers and block ciphers.
**Answer:**  
**Stream ciphers** process 1 bit/byte at a time; **Block ciphers** process fixed-size blocks (64/128 bits).

#### Q.4 Define cryptography with its types.
**Answer:**  
**Cryptography** secures communication via mathematical encoding. Types: **Symmetric-key**, **Asymmetric-key**, and **Hash functions**.

#### Q.5 What are the roles of the public key and private key?
**Answer:**  
**Public key** (shared openly) encrypts messages or verifies signatures; **Private key** (kept secret) decrypts messages or signs data.

#### Q.6 What do you understand by 'Authentication'?
**Answer:**  
**Authentication** verifies the claimed identity of a user, device, or message origin before granting access.

#### Q.7 Define DOS attack with example.
**Answer:**  
A **Denial of Service (DoS)** attack overwhelms a target's bandwidth or CPU so legitimate users cannot access it (e.g., **SYN Flood** exhausting server connection tables).

#### Q.8 Why should we prefer HTTPS over HTTP?
**Answer:**  
**HTTPS** encrypts data via TLS, prevents eavesdropping/tampering, and authenticates the website via SSL certificates, whereas HTTP sends plaintext.

#### Q.9 What is 'Phishing attack'?
**Answer:**  
A **phishing attack** uses deceptive emails or fake websites impersonating trusted entities to trick victims into revealing passwords, OTPs, or financial details.

#### Q.10 What is the role of firewall in system security?
**Answer:**  
A **firewall** monitors and filters incoming/outgoing network traffic based on predefined security rules, acting as a barrier between trusted internal networks and untrusted external networks.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Differentiate worms, viruses, Trojans and spyware briefly.
**Answer:**
- **Virus:** Attaches to a host executable/file and spreads when the user runs it.
- **Worm:** Standalone self-replicating malware that spreads automatically over networks without user action.
- **Trojan Horse:** Disguises itself as legitimate software to trick users into installing backdoors (does not self-replicate).
- **Spyware:** Covertly monitors user activity, keystrokes, and credentials and sends them to attackers.

#### Q.2 Construct a Playfair matrix with key `'largest'`.
**Answer:**  
Unique letters of `"largest"`: `L, A, R, G, E, S, T`, followed by remaining alphabet (`I/J` combined):
```text
L  A  R  G  E
S  T  B  C  D
F  H  I  K  M
N  O  P  Q  U
V  W  X  Y  Z
```

#### Q.3 Explain the 'avalanche' effect with example.
**Answer:**  
The **avalanche effect** is a desirable cipher/hash property where flipping **a single bit** in the plaintext or key causes approximately **50% of the output ciphertext/hash bits** to flip unpredictably (e.g., in AES/DES/SHA-256).

#### Q.4 How does key size strengthen DES algorithm?
**Answer:**  
Standard DES uses a 56-bit key ($2^{56}$ keyspace, breakable by brute force). Increasing effective key size via **Triple DES (112/168 bits)** exponentially expands the keyspace to $2^{112}$ or $2^{168}$, making exhaustive search computationally infeasible.

#### Q.5 Differentiate spoofing and sniffing attacks.
**Answer:**
- **Spoofing (Active):** Forging a source identity (IP, MAC, DNS, or email) to impersonate a trusted party.
- **Sniffing (Passive):** Capturing and inspecting unencrypted network packets passing across a network segment.

#### Q.6 In SSL and TLS, why is there a separate Change Cipher Spec protocol rather than including it in the Handshake protocol?
**Answer:**  
Separating **Change Cipher Spec** into its own record-layer protocol allows the **SSL Record Layer** to immediately detect the 1-byte switch boundary and apply the new cipher/keys right after the record arrives, without needing to parse complex variable-length Handshake messages inside the Record Layer.

#### Q.7 What do you understand by SQL Injection? How can database security be achieved?
**Answer:**  
**SQL Injection (SQLi)** inserts malicious SQL code into untrusted user inputs (e.g., `' OR '1'='1`) to manipulate backend queries and bypass authentication or dump tables.  
**Prevention:** Use **Parameterized Queries (Prepared Statements)**, strict input validation, principle of least privilege on DB accounts, and WAF filtering.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Describe security goals in detail.
**Answer:**  
The core security goals are the **CIA Triad** plus Accountability:
1. **Confidentiality:** Ensures sensitive data is readable only by authorized parties (via encryption, IAM).
2. **Integrity:** Guarantees data is not altered in transit or storage without detection (via hashes, HMAC, digital signatures).
3. **Availability:** Ensures systems and data remain accessible to authorized users when needed (via redundancy, DDoS mitigation).
4. **Authentication & Non-Repudiation:** Verifies identities and prevents senders from denying having sent a signed message.

#### Q.2 Explain AES encryption process with block diagram.
*(See Paper 1, Part C, Q.2 above for `SubBytes`, `ShiftRows`, `MixColumns`, `AddRoundKey`.)*

#### Q.3 Explain digital signature and its requirements, what happens if a 'K' value used in creating a DSA signature is compromised?
**Answer:**  
A **digital signature** provides message authentication, integrity, and non-repudiation.  
**If random `k` in DSA is compromised (leaked or reused):**  
Since $s = k^{-1}(H(M) + xr) \bmod q$, an attacker knowing $k, r, s, H(M)$ can directly solve for the **signer's private key $x$**:
$$x = \big((sk - H(M)) \cdot r^{-1}\big) \bmod q$$
completely breaking the signer's identity!

#### Q.4 What services are provided by IPsec? Explain in detail and why does 'ESP' include a padding field?
**Answer:**  
**IPsec** secures IP packets at Layer 3 using **AH (Authentication Header)** and **ESP (Encapsulating Security Payload)** in **Transport** or **Tunnel** mode, providing:
1. **Access Control & Connectionless Integrity**
2. **Data Origin Authentication & Anti-Replay Protection** (sequence numbers)
3. **Confidentiality** (encryption via ESP) & **Limited Traffic Flow Confidentiality**

**Why ESP includes a Padding field:**
1. Aligns plaintext to the block cipher's block size (e.g., 8/16 bytes for 3DES/AES).
2. Aligns the `Next Header` and `Pad Length` fields to a 32-bit boundary.
3. Conceals the true payload length to resist traffic-length analysis.

#### Q.5 Write short notes on: (i) Cookies, (ii) Intrusion detection system.
**Answer:**
- **(i) Cookies:** Small key-value text files stored by web browsers on behalf of servers to maintain HTTP session state, user preferences, and authentication tokens (`HttpOnly`, `Secure`, `SameSite` flags protect against XSS/CSRF).
- **(ii) Intrusion Detection System (IDS):** Monitors network traffic (**NIDS**) or host logs (**HIDS**) for malicious signatures or anomalous behavior and alerts administrators (unlike an IPS, which actively blocks traffic).
