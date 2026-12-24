---
title: "Unit 1: Introduction to Information Theory"
subject: "ITC"
semester: 5
year: 3
unitNumber: 1
description: "Complete RTU B.Tech (6IT5-11) Information Theory & Coding Unit 1 notes: Uncertainty, Self-Information & Entropy, Differential Entropy for Continuous Random Variables, Source Coding Theorem, Discrete Memoryless Channels (DMC), Conditional Entropy & Mutual Information."
topics:
  - "Uncertainty, Self-Information & Entropy"
  - "Differential Entropy for Continuous Random Variables"
  - "Shannon's Source Coding Theorem"
  - "Discrete Memoryless Channels (DMC)"
  - "Conditional Entropy & Equivocation"
  - "Mutual Information & Its Properties"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Uncertainty, Self-Information & Entropy

Information theory (founded by **Claude E. Shannon**, 1948) quantifies information mathematically in terms of **uncertainty reduction**.

### Self-Information ($I(x_i)$)
If a discrete source emits symbol $x_i$ with probability $P(x_i)$, the **self-information** (measure of surprise/uncertainty resolved) is:
$$I(x_i) = \log_b\left(\frac{1}{P(x_i)}\right) = -\log_b P(x_i)$$

| Logarithm Base ($b$) | Unit of Information | Conversion |
| :---: | :--- | :--- |
| $b = 2$ | **bit** (binary unit / Shannon) | Standard in digital coding |
| $b = e$ | **nat** (natural unit) | $1\text{ nat} = \log_2 e \approx 1.443\text{ bits}$ |
| $b = 10$ | **Hartley** (decit / ban) | $1\text{ Hartley} = \log_2 10 \approx 3.322\text{ bits}$ |

**Properties of Self-Information**:
1. **Non-negativity**: $I(x_i) \ge 0$ (since $0 \le P(x_i) \le 1$).
2. **Certain event**: If $P(x_i) = 1$, $I(x_i) = 0$ (no surprise, zero information).
3. **Monotonicity**: Less probable events carry more information ($P(x_1) < P(x_2) \implies I(x_1) > I(x_2)$).
4. **Additivity**: For two independent events $x_i$ and $y_j$, $I(x_i, y_j) = I(x_i) + I(y_j)$.

### Entropy ($H(X)$) & Information Rate ($R$)
For a Discrete Memoryless Source (DMS) $X$ emitting $M$ independent symbols $\{x_1, x_2, \dots, x_M\}$ with probabilities $\{P(x_1), \dots, P(x_M)\}$, the **entropy** $H(X)$ is the average self-information per symbol:
$$H(X) = E[I(X)] = -\sum_{i=1}^{M} P(x_i)\log_2 P(x_i) \quad \text{bits/symbol}$$
*(Using the convention $0\log_2 0 = 0$.)*

**Properties of Entropy**:
1. **Bounds**: $0 \le H(X) \le \log_2 M$.
2. **Minimum ($H(X) = 0$)**: Occurs when one symbol is certain ($P(x_k) = 1$, all others $0$).
3. **Maximum ($H(X) = \log_2 M$)**: Occurs when all $M$ symbols are **equally likely** ($P(x_i) = \frac{1}{M}$).
4. **Binary Entropy Function**: For a binary source with probabilities $\{p, 1-p\}$:
   $$H_b(p) = -p\log_2 p - (1-p)\log_2(1-p)$$
   $H_b(p)$ reaches its maximum of $1\text{ bit/symbol}$ at $p = 0.5$.
5. **Information Rate ($R$)**: If the source emits $r$ symbols per second,
   $$R = r \cdot H(X) \quad \text{bits/second}$$

---

## 2. Information Measures for Continuous Random Variables

For a continuous random variable $X$ with probability density function (PDF) $f_X(x)$, the direct discrete entropy diverges to $\infty$. Instead, we define **Differential Entropy ($h(X)$)**:
$$h(X) = -\int_{-\infty}^{\infty} f_X(x)\log_2 f_X(x)\,dx \quad \text{bits}$$

### Key Properties of Differential Entropy
1. Unlike discrete entropy, $h(X)$ **can be negative, zero, or positive** (depends on scale/units of $X$).
2. **Translation Invariance**: $h(X + c) = h(X)$.
3. **Scaling Property**: $h(aX) = h(X) + \log_2|a|$.

### Maximum Differential Entropy Distributions
- **Uniform Distribution** $X \sim U(a, b)$ ($f_X(x) = \frac{1}{b-a}$):
  $$h(X) = \log_2(b - a)$$
  *(Maximizes $h(X)$ among all distributions supported on $[a, b]$.)*
- **Gaussian (Normal) Distribution** $X \sim \mathcal{N}(\mu, \sigma^2)$:
  $$h(X) = \frac{1}{2}\log_2(2\pi e \sigma^2) \quad \text{bits}$$
  *(Among all continuous distributions with a fixed variance $\sigma^2$, the **Gaussian distribution** has the maximum differential entropy.)*

### Relative Entropy (Kullback–Leibler Divergence)
Measures the "distance" from a true distribution $P(x)$ to an approximate distribution $Q(x)$:
$$D_{KL}(P \parallel Q) = \sum_{x} P(x)\log_2\frac{P(x)}{Q(x)} \ge 0$$
*(By Gibbs' inequality, $D_{KL}(P \parallel Q) = 0$ if and only if $P = Q$.)*

---

## 3. Shannon's Source Coding Theorem (Noiseless Coding Theorem)

**Statement**: Given a discrete memoryless source $X$ with entropy $H(X)$, it is possible to encode $X$ into binary codewords such that the average codeword length $\bar{L} = \sum_{i=1}^{M} P(x_i) l_i$ satisfies:
$$H(X) \le \bar{L} < H(X) + \epsilon$$
for any $\epsilon > 0$ (by encoding sufficiently long blocks of $N$ symbols together). Conversely, **no uniquely decodable code can achieve $\bar{L} < H(X)$**.

- **Coding Efficiency ($\eta$)**:
  $$\eta = \frac{H(X)}{\bar{L}} \le 1$$
- **Redundancy ($\gamma$)**:
  $$\gamma = 1 - \eta = \frac{\bar{L} - H(X)}{\bar{L}}$$

---

## 4. Discrete Memoryless Channels (DMC)

A **Discrete Memoryless Channel** is a statistical channel model where the current output symbol $Y$ depends **only** on the current input symbol $X$ (no memory of past inputs/outputs).
- Input alphabet: $X = \{x_1, x_2, \dots, x_m\}$ with prior probabilities $P(x_i)$.
- Output alphabet: $Y = \{y_1, y_2, \dots, y_n\}$.
- **Channel Transition Probability Matrix ($P(Y|X)$)**:
  $$P(Y|X) = \begin{bmatrix} P(y_1|x_1) & P(y_2|x_1) & \cdots & P(y_n|x_1) \\ P(y_1|x_2) & P(y_2|x_2) & \cdots & P(y_n|x_2) \\ \vdots & \vdots & \ddots & \vdots \\ P(y_1|x_m) & P(y_2|x_m) & \cdots & P(y_n|x_m) \end{bmatrix}, \qquad \sum_{j=1}^{n} P(y_j|x_i) = 1$$

### Special Cases of DMC
1. **Noiseless Channel**: Exact 1-to-1 mapping ($P(Y|X)$ is an identity matrix); $H(X|Y) = H(Y|X) = 0$.
2. **Deterministic Channel**: Each input maps to a unique output (each row has one `1`), so $H(Y|X) = 0$.
3. **Lossless Channel**: Each output uniquely identifies its input (each column has one non-zero entry), so $H(X|Y) = 0$.
4. **Binary Symmetric Channel (BSC)**: Binary input/output with crossover (bit-flip) probability $p$:
   $$P(0|0) = P(1|1) = 1 - p, \qquad P(1|0) = P(0|1) = p$$
   Channel capacity of BSC: $C = 1 - H_b(p) = 1 + p\log_2 p + (1-p)\log_2(1-p)\text{ bits/use}$.

---

## 5. Joint Entropy, Conditional Entropy & Mutual Information

### Joint & Conditional Entropy
- **Joint Entropy ($H(X, Y)$)**: Total uncertainty of the pair $(X, Y)$:
  $$H(X, Y) = -\sum_{i=1}^{m}\sum_{j=1}^{n} P(x_i, y_j)\log_2 P(x_i, y_j)$$
- **Conditional Entropy ($H(Y|X)$ — Noise Entropy)**: Average uncertainty about output $Y$ given input $X$:
  $$H(Y|X) = -\sum_{i=1}^{m}\sum_{j=1}^{n} P(x_i, y_j)\log_2 P(y_j|x_i)$$
- **Equivocation ($H(X|Y)$)**: Average uncertainty remaining about transmitted input $X$ after observing received output $Y$:
  $$H(X|Y) = -\sum_{i=1}^{m}\sum_{j=1}^{n} P(x_i, y_j)\log_2 P(x_i|y_j)$$
- **Chain Rule of Entropy**:
  $$H(X, Y) = H(X) + H(Y|X) = H(Y) + H(X|Y)$$

### Mutual Information ($I(X; Y)$)
**Mutual information** measures the average amount of information that observing $Y$ conveys about $X$ (reduction in uncertainty of $X$ due to $Y$):
$$I(X; Y) = H(X) - H(X|Y) = H(Y) - H(Y|X) = H(X) + H(Y) - H(X, Y)$$
In terms of probabilities:
$$I(X; Y) = \sum_{i=1}^{m}\sum_{j=1}^{n} P(x_i, y_j)\log_2\left(\frac{P(x_i, y_j)}{P(x_i)P(y_j)}\right) = D_{KL}\big(P(X,Y) \parallel P(X)P(Y)\big)$$

### Properties of Mutual Information
1. **Symmetry**: $I(X; Y) = I(Y; X)$.
2. **Non-negativity**: $I(X; Y) \ge 0$, with equality iff $X$ and $Y$ are **statistically independent**.
3. **Upper Bound**: $I(X; Y) \le \min\big(H(X), H(Y)\big)$.
4. **Relationship Diagram**:
   ```text
   |<----------- H(X, Y) ----------->|
   |<---- H(X) ----->|
            |<--- H(Y) ------------->|
   +--------+--------+---------------+
   | H(X|Y) | I(X;Y) |    H(Y|X)     |
   +--------+--------+---------------+
   ```

---

## 6. Solved Numerical Examples & Quick Formulas

> [!TIP]
> **Key Unit 1 Formulas**
> - Self-information: $I(x_i) = -\log_2 P(x_i)$
> - Entropy: $H(X) = -\sum P(x_i)\log_2 P(x_i)$, $\quad R = r\cdot H(X)$
> - Gaussian differential entropy: $h(X) = \frac{1}{2}\log_2(2\pi e\sigma^2)$
> - Source coding efficiency: $\eta = \frac{H(X)}{\bar{L}}$
> - Mutual information: $I(X; Y) = H(X) - H(X|Y) = H(Y) - H(Y|X) = H(X) + H(Y) - H(X, Y)$

**Example 1 (Entropy & Information Rate):** A DMS emits four symbols with probabilities $P = \{0.4, 0.3, 0.2, 0.1\}$ at a rate of $r = 1000\text{ symbols/sec}$. Find $H(X)$ and $R$.
- $H(X) = -\big[0.4\log_2(0.4) + 0.3\log_2(0.3) + 0.2\log_2(0.2) + 0.1\log_2(0.1)\big]$
  $= 0.5288 + 0.5211 + 0.4644 + 0.3322 = \mathbf{1.8465\text{ bits/symbol}}$.
- $R = r \cdot H(X) = 1000 \times 1.8465 = \mathbf{1846.5\text{ bits/s}}$.

**Example 2 (BSC Mutual Information):** A BSC has $P(x_0) = 0.5, P(x_1) = 0.5$ and error probability $p = 0.1$. Find $H(Y)$, $H(Y|X)$, and $I(X; Y)$.
- By symmetry, $P(y_0) = P(y_1) = 0.5 \implies H(Y) = 1\text{ bit}$.
- $H(Y|X) = H_b(0.1) = -0.1\log_2(0.1) - 0.9\log_2(0.9) = 0.3322 + 0.1368 = \mathbf{0.469\text{ bits}}$.
- $I(X; Y) = H(Y) - H(Y|X) = 1 - 0.469 = \mathbf{0.531\text{ bits/symbol}}$.
