---
title: "Unit 5.1: Inter-Symbol Interference (ISI) & Pulse Shaping"
subject: "POC"
semester: 4
year: 2
unitNumber: 5.1
description: "Complete RTU Principles of Communication (POC) Unit 5.1 notes: Inter-Symbol Interference (ISI), Nyquist Criterion for Zero ISI, Ideal Sinc Pulse, Raised Cosine Spectrum & Roll-Off Factor, Eye Pattern, Duobinary Signaling, and Channel Equalization."
topics:
  - "Inter-Symbol Interference (ISI)"
  - "Nyquist Criterion for Zero ISI"
  - "Raised Cosine Pulse Shaping"
  - "Eye Pattern Analysis"
  - "Duobinary & Equalization"
status: "published"
updatedAt: "2026-12-23"
---

## 1. What is Inter-Symbol Interference (ISI)?

When digital pulses are transmitted through a **bandlimited channel**, the channel acts like a low-pass filter and **spreads (smears) each pulse in time**. As a result, the tail of one symbol overlaps into neighboring symbol intervals and corrupts the receiver's sample decision—this distortion is called **Inter-Symbol Interference (ISI)**.

If the received pulse shape is $p(t)$, the sampled output at $t = nT_b$ is:
$$y(nT_b) = a_n\,p(0) + \sum_{k \neq n} a_k\,p\big((n - k)T_b\big) + n(nT_b)$$
- $a_n p(0)$: Desired symbol.
- $\sum_{k \neq n} a_k p((n - k)T_b)$: **ISI term** from all other symbols.
- $n(nT_b)$: Channel noise.

---

## 2. Nyquist Criterion for Zero ISI

To eliminate ISI completely at the sampling instants $t = nT_b$, the overall pulse $p(t)$ must satisfy **Nyquist's First Criterion**:

### Time-Domain Condition
$$p(nT_b) = \begin{cases} 1, & n = 0 \\ 0, & n \neq 0 \end{cases}$$
That is, $p(t)$ must have **zero crossings** at all integer multiples of the symbol period $T_b$ except $t = 0$.

### Frequency-Domain Condition
$$\sum_{m = -\infty}^{\infty} P\left(f - \frac{m}{T_b}\right) = T_b$$

### Ideal Nyquist (Sinc) Pulse
The minimum-bandwidth pulse satisfying Nyquist's criterion is the **Sinc pulse** ($p(t) = \text{sinc}(t/T_b)$), whose spectrum is a brick-wall rectangle of bandwidth:
$$BW_{\min} = \frac{R_b}{2} = \frac{1}{2T_b}$$
- **Why it is impractical**:
  1. Ideal brick-wall filters are physically non-realizable.
  2. $\text{sinc}(t/T_b)$ decays slowly as $1/t$, so even tiny **timing jitter** at the receiver causes huge ISI.

---

## 3. Raised Cosine Spectrum (Practical Pulse Shaping)

To overcome the limitations of the ideal Sinc pulse, practical systems use a **Raised Cosine** filter that trades a small amount of extra bandwidth for rapid $1/t^3$ tail decay.

- **Roll-Off Factor ($\alpha$)**: Controls excess bandwidth ($0 \le \alpha \le 1$).
- **Transmission Bandwidth**:
  $$BW = \frac{R_b}{2}(1 + \alpha)$$
  - At $\alpha = 0$: Reduces to the ideal Sinc pulse ($BW = R_b/2$).
  - At $\alpha = 1$: 100% excess bandwidth ($BW = R_b$), very fast decay and high immunity to timing errors.

---

## 4. Eye Pattern (Eye Diagram)

An **Eye Pattern** is obtained on an oscilloscope by superimposing many received symbol waveforms over a $T_b$ (or $2T_b$) window. It provides an instant visual diagnostic of channel quality:

| Eye Diagram Feature | What It Measures |
| :--- | :--- |
| **Vertical Eye Opening** | **Noise Margin** (larger opening = better immunity to AWGN) |
| **Horizontal Eye Width** | **Timing Jitter Margin** (time interval over which sampling is valid) |
| **Slope of Eye Sides** | **Sensitivity to Timing Error** (steeper slope = higher sensitivity) |
| **Best Sampling Instant** | Time instant where the **vertical eye opening is maximum** |
| **Closed Eye** | Severe **ISI + Noise** causing high Bit Error Rate |

---

## 5. Correlative Coding & Equalization

### Duobinary Signaling (Correlative Coding)
Instead of forcing **zero** ISI, **Duobinary Signaling** introduces a **known, controlled amount of ISI** between two adjacent bits ($y_k = a_k + a_{k-1}$).
- Achieves the **Nyquist minimum bandwidth $R_b/2$** using a physically realizable cosine filter.
- **Precoding** is used at the transmitter to prevent **error propagation** at the receiver.

### Channel Equalization
When channel distortion is unknown or time-varying, an **Equalizer** (adaptive FIR filter) at the receiver inverts the channel response:
- **Zero-Forcing Equalizer**: Forces ISI to zero at sampling instants (may amplify noise at spectral nulls).
- **MMSE (Minimum Mean Square Error) Equalizer**: Minimizes the combined **ISI + Noise** power.

---

## 6. RTU Exam Important Questions (Unit 5.1)

1. What is **Inter-Symbol Interference (ISI)**? State and explain **Nyquist's Criterion** for zero ISI in both time and frequency domains.
2. Why is the ideal **Sinc pulse** impractical? Explain how **Raised Cosine Pulse Shaping** ($\alpha$) solves this problem.
3. What is an **Eye Pattern**? Explain how noise margin, timing jitter, and optimal sampling instant are determined from it.
4. Explain **Duobinary Signaling** and why **precoding** is needed.
