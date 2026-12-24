---
title: "Unit 3: Cellular Architecture"
subject: "WC"
semester: 5
year: 3
unitNumber: 3
description: "Multiple access techniques (FDMA, TDMA, CDMA) and capacity calculations, cellular concept, frequency reuse, channel assignment, handoff, co-channel/adjacent-channel interference, trunking & Grade of Service, and coverage/capacity improvement."
topics:
  - "Multiple Access Techniques (FDMA, TDMA, CDMA)"
  - "Capacity Calculations"
  - "Cellular Concept & Frequency Reuse"
  - "Channel Assignment Strategies"
  - "Handoff Strategies"
  - "Interference & System Capacity (CCI & ACI)"
  - "Trunking & Grade of Service (Erlang-B / Erlang-C)"
  - "Coverage & Capacity Improvement"
status: "published"
updatedAt: "2026-12-24"
---

# Unit 3: Cellular Architecture

> **RTU Syllabus (`5IT5-11` — 05 Hours):**  
> *Cellular Architecture: Multiple Access techniques – FDMA, TDMA, CDMA – Capacity calculations – Cellular concept – Frequency reuse – Channel assignment – Handoff – Interference & system capacity – Trunking & grade of service – Coverage and capacity improvement.*

---

## 1. Multiple Access Techniques: FDMA, TDMA, CDMA

Multiple access schemes allow many mobile users to share a finite radio spectrum simultaneously without mutual destruction of signals.

### 1.1 Frequency Division Multiple Access (FDMA)
- **Principle:** Total available bandwidth $B_t$ is divided into narrowband, non-overlapping frequency channels of bandwidth $B_c$, separated by **guard bands** $B_{\text{guard}}$. Each user is allocated a dedicated frequency channel for the entire duration of the call.
- **Features:**
  - Continuous transmission; simple synchronization.
  - Requires **duplexers** (in FDD) and sharp RF bandpass filters at base stations.
  - Suffers from **intermodulation distortion** in shared nonlinear power amplifiers.
  - Example: 1G AMPS ($30\text{ kHz}$ channels).

### 1.2 Time Division Multiple Access (TDMA)
- **Principle:** A single radio frequency channel is shared by multiple users in **non-overlapping time slots** organized into repeating **TDMA frames**. Each user transmits in bursts during its assigned slot using the entire channel bandwidth.
- **Features:**
  - Digital transmission with high data burst rates; requires **guard times** and strict time synchronization.
  - **Mobile-Assisted Handoff (MAHO):** Mobile can monitor neighboring base stations during idle slots.
  - Reduced battery consumption (transmitter off during idle slots) and no duplexer required if TDD or half-duplex.
  - Example: 2G GSM ($200\text{ kHz}$ carrier, $8$ time slots per frame).

### 1.3 Code Division Multiple Access (CDMA)
- **Principle:** All users share the **same frequency band simultaneously** for the entire duration, separated by **unique orthogonal or pseudo-random (PN) spreading codes**. Narrowband data (rate $R$) is spread across a wideband spectrum (bandwidth $W \gg R$) using **Direct Sequence Spread Spectrum (DSSS)**.
- **Features:**
  - **Processing Gain:** $G_p = W / R$ suppresses interference from other users and multipath.
  - **Soft Capacity Limit:** Adding more users gradually raises the noise floor rather than causing hard blocking.
  - **Near–Far Problem:** A nearby strong transmitter can drown out a distant weak transmitter; requires **strict fast closed-loop power control**.
  - Supports **Soft Handoff** (make-before-break).
  - Example: IS-95 (cdmaOne), 3G WCDMA/CDMA2000.

### 1.4 Comparison of FDMA, TDMA, and CDMA

| Parameter | FDMA | TDMA | CDMA |
| :--- | :--- | :--- | :--- |
| **Resource Shared** | Frequency bands | Time slots on a carrier | Entire frequency & time via Codes |
| **Synchronization** | Not critical | Strict frame/slot sync required | PN code acquisition & tracking |
| **Guard Overhead** | Guard bands | Guard times + preamble/sync bits | Minimal (code orthogonality) |
| **Power Control** | Not critical | Moderate | **Critical** (near–far problem) |
| **Handoff Type** | Hard handoff | Hard handoff (with MAHO) | **Soft handoff** |
| **Capacity Limit** | Hard (number of channels) | Hard (number of slots) | **Soft** (interference-limited) |

---

## 2. Capacity Calculations

### 2.1 FDMA & TDMA Channel Capacity
For a total allocated spectrum $B_t$, guard band $B_{\text{guard}}$ on each edge, and channel spacing $B_c$:

$$N_{\text{FDMA}} = \left\lfloor \frac{B_t - 2 B_{\text{guard}}}{B_c} \right\rfloor$$

In **TDMA**, if each RF channel of bandwidth $B_c$ carries $m$ time slots, the total number of simultaneous users is:

$$N_{\text{TDMA}} = m \cdot \left\lfloor \frac{B_t - 2 B_{\text{guard}}}{B_c} \right\rfloor$$

#### TDMA Frame Efficiency ($\eta_T$)
If a TDMA frame of duration $T_f$ contains $N_T$ slots, and each slot/frame has overhead bits $b_{\text{OH}}$ (guard bits, sync, tail bits) out of total bits $b_T$:

$$\eta_T = \left( 1 - \frac{b_{\text{OH}}}{b_T} \right) \times 100\%$$

### 2.2 CDMA Capacity Calculation
Consider a single-cell CDMA system with $N$ simultaneous users, total spread bandwidth $W$, data bit rate $R$, and required bit-energy-to-noise-density ratio $(E_b / N_0)_{\text{req}}$. Under perfect power control, each user's signal power is $S$, so the interference from $(N - 1)$ other users is $(N - 1)S$. Neglecting thermal noise (interference-limited):

$$\frac{E_b}{I_0} = \frac{S / R}{(N - 1)S / W} = \frac{W / R}{N - 1}$$

Solving for the maximum number of users $N$:

$$N = 1 + \frac{W / R}{(E_b / I_0)_{\text{req}}}$$

With **voice activity factor** $\alpha$ (typically $\alpha \approx 3/8 = 0.375$ since speakers talk $\sim 37.5\%$ of the time), **other-cell interference factor** $f$ ($\approx 0.55 - 0.6$), and **sectoring gain** $G_{\text{sec}}$ ($= 3$ for $120^\circ$ sectors):

$$N = 1 + \frac{W / R}{(E_b / I_0)_{\text{req}}} \cdot \frac{G_{\text{sec}}}{\alpha (1 + f)}$$

---

## 3. Cellular Concept & Frequency Reuse

Instead of using a single high-power transmitter for an entire city, the **cellular concept** divides the coverage area into small **cells**, each served by a low-power Base Station (BS). The same set of frequencies is reused in spatially separated cells (**Frequency Reuse**) without excessive interference.

### 3.1 Why Hexagonal Cells?
- A circle is the natural radiation pattern of an omnidirectional antenna, but circles either leave **gaps** or **overlap**.
- Among regular polygons that tessellate a plane without gaps or overlaps (equilateral triangle, square, hexagon), the **hexagon** has the **largest area** for a given radius $R$ (fewest base stations needed) and best approximates a circle.

### 3.2 Frequency Reuse & Cluster Size ($N$)
Suppose total available duplex channels = $S$. They are divided among $N$ cells in a **cluster** (no two cells in the same cluster share frequencies), so each cell gets:

$$k = \frac{S}{N} \text{ channels/cell}$$

If the cluster is replicated $M$ times over the service area, **Total System Capacity ($C$)** is:

$$C = M \cdot k \cdot N = M \cdot S$$

#### Valid Cluster Sizes ($N$)
Because hexagonal geometry is symmetric, valid cluster sizes satisfy:

$$N = i^2 + i \cdot j + j^2$$

where $i, j \ge 0$ are non-negative integers. Common cluster sizes: **$N = 1, 3, 4, 7, 9, 12, 13, 16, 19, 21$** (most popular: $N = 7$).

#### Co-Channel Reuse Ratio ($Q$)
To locate the nearest **co-channel cell**, move $i$ cells along any hexagon chain, turn $60^\circ$ counter-clockwise, and move $j$ cells. The distance $D$ between centers of nearest co-channel cells is $D = R\sqrt{3N}$, giving the **Co-Channel Reuse Ratio**:

$$Q = \frac{D}{R} = \sqrt{3N}$$

- **Smaller $N$** $\implies$ smaller $Q$ $\implies$ more channels per cell ($k = S/N$) $\implies$ **higher capacity**, **higher interference**.
- **Larger $N$** $\implies$ larger $Q$ $\implies$ better signal quality ($S/I$), **lower capacity**.

---

## 4. Channel Assignment Strategies

1. **Fixed Channel Assignment (FCA):**
   - Each cell is permanently allocated a predetermined set of voice channels.
   - Any call request when all channels in that cell are busy is **blocked**.
   - *Variation — Borrowing Strategy:* A congested cell may borrow unused channels from a neighboring cell (supervised by the MSC), locking borrowed channels in nearby co-channel cells to avoid interference.

2. **Dynamic Channel Assignment (DCA):**
   - Channels are **not** permanently assigned to cells; all channels reside in a central pool at the MSC.
   - When a call arrives, the BS requests a channel from the MSC, which allocates one based on real-time interference, reuse distance, and traffic metrics.
   - **Pros:** Adapts well to time-varying, non-uniform traffic; lower blocking at moderate loads.
   - **Cons:** Higher signaling/computational overhead at MSC; slightly worse than FCA under heavy uniform load.

---

## 5. Handoff (Handover) Strategies

**Handoff** is the process of transferring an ongoing call/data session from one base station (channel) to another as a mobile station moves across cell boundaries.

### 5.1 Handoff Threshold & Hysteresis
- A handoff is initiated when the received signal strength (RSS) from the current BS drops below a **handoff threshold** $P_{\text{handoff}}$, while remaining above the minimum usable level $P_{\min}$.
- **Handoff Margin:** $\Delta = P_{\text{handoff}} - P_{\min}$.
  - If $\Delta$ is **too small**, the call drops before handoff completes.
  - If $\Delta$ is **too large**, unnecessary handoffs occur (**ping-pong effect** near cell borders).
- **Dwell Time:** The time over which a call may remain in a cell without handoff.

### 5.2 Hard Handoff vs. Soft Handoff
- **Hard Handoff ("Break-Before-Make"):** The current link is released *before* establishing the new link (used in FDMA/TDMA/LTE).
- **Soft Handoff ("Make-Before-Break"):** The mobile simultaneously communicates with two or more base stations before dropping the old one (used in CDMA).

### 5.3 Practical Handoff Enhancements
- **Umbrella Cell Approach:** A large macrocell overlays smaller microcells. High-speed vehicles are served by the umbrella cell (fewer handoffs), while pedestrians use microcells (higher capacity).
- **Prioritizing Handoffs** (users tolerate blocking a new call better than dropping an active call):
  - **Guard Channels:** Reserve a fraction of channels exclusively for handoff requests.
  - **Queuing of Handoff Requests:** Buffer handoff requests during the time interval between $P_{\text{handoff}}$ and $P_{\min}$ until a channel becomes free.

---

## 6. Interference & System Capacity

Interference is the primary capacity-limiting factor in cellular networks.

### 6.1 Co-Channel Interference (CCI)
Occurs between cells using the **same frequency set** (**co-channel cells**). Unlike thermal noise, CCI **cannot** be solved simply by increasing transmitter power (doing so increases interference to neighboring co-channel cells too).

For a hexagonal layout with $i_0$ first-tier co-channel interferers ($i_0 = 6$ for omnidirectional cells) at approximate distance $D$, and path loss exponent $n$:

$$\frac{S}{I} = \frac{S}{\sum_{i=1}^{i_0} I_i} = \frac{R^{-n}}{\sum_{i=1}^{i_0} D_i^{-n}} \approx \frac{(D / R)^n}{i_0} = \frac{(\sqrt{3N})^n}{i_0}$$

*(More accurately in the worst case when the mobile is at the cell edge, two interferers are at $D - R$, two at $D$, and two at $D + R$.)*

- Typical analog AMPS requires $S/I \ge 18\text{ dB}$; for $n = 4$ and $i_0 = 6$, $N = 7$ yields:
  $$\frac{S}{I} = \frac{(\sqrt{21})^4}{6} = \frac{441}{6} = 73.5 \implies 10\log_{10}(73.5) = 18.66\text{ dB} \ge 18\text{ dB}$$

### 6.2 Adjacent Channel Interference (ACI)
Occurs when signals from **adjacent frequency channels** spill into the desired channel due to:
1. **Imperfect receiver bandpass filters** (non-zero sidelobes), and
2. **The Near–Far Effect:** A nearby interfering mobile transmits strongly on an adjacent channel while the desired base station/mobile is far away.

**Mitigation:** Sharp IF/RF filtering, **avoiding assignment of adjacent channels within the same cell** (keeping frequency separation $\ge N$ channels), and **dynamic power control**.

---

## 7. Trunking & Grade of Service (GoS)

**Trunking** exploits the statistical behavior of users: a large population of subscribers shares a relatively small pool of radio channels, because not all users call simultaneously.

### 7.1 Key Traffic Definitions
- **Traffic Intensity per User ($A_u$):** Measured in **Erlangs** (1 Erlang = 1 channel occupied continuously for 1 hour):
  $$A_u = \lambda \cdot H$$
  where $\lambda$ = average call request rate (calls/hour) and $H$ = average call holding time (hours).
- **Total Offered Traffic ($A$):** For $U$ users in a cell/system:
  $$A = U \cdot A_u$$
- **Grade of Service (GoS):** Measure of a user's ability to access a trunked system during the busiest hour (typically $\text{GoS} = 2\% = 0.02$ blocking probability).

### 7.2 Trunking Models
1. **Blocked Calls Cleared (Erlang-B):**
   - No queuing; if all $C$ channels are busy, an arriving call is immediately **blocked/dropped**.
   - Probability of blocking ($\text{GoS}$):
     $$\Pr[\text{blocking}] = \frac{\frac{A^C}{C!}}{\sum_{k=0}^{C} \frac{A^k}{k!}}$$

2. **Blocked Calls Delayed (Erlang-C):**
   - Arriving calls finding all $C$ channels busy are placed in a **queue** until a channel becomes free.
   - Delay probability $\Pr[\text{delay} > 0]$ is given by the Erlang-C formula, and average delay depends on $H$, $C$, and $A$.

> **Trunking Efficiency:** Grouping channels into a **larger single pool** carries disproportionately more traffic per channel for the same GoS than splitting into smaller pools.

---

## 8. Coverage & Capacity Improvement Techniques

As subscriber demand grows, cellular operators increase capacity without acquiring new spectrum using three main techniques:

### 8.1 Cell Splitting
- Subdivides a congested cell of radius $R$ into smaller **microcells** of radius $R/2$ (and lowers BS transmit power accordingly).
- Since cell area scales as $R^2$, halving the radius creates **$4\times$ as many cells** in the same area, **quadrupling capacity** while preserving $D/R$ (and thus $S/I$).
- *Drawback:* Increases handoff rate and requires more BS sites.

### 8.2 Sectoring
- Replaces the omnidirectional antenna at the BS with **directional antennas** ($120^\circ$ for 3-sector or $60^\circ$ for 6-sector cells).
- **Benefit:** Reduces the number of first-tier co-channel interferers $i_0$:
  - Omnidirectional: $i_0 = 6$
  - $120^\circ$ sectoring (3 sectors): $i_0 = 2$ (improves $S/I$ by $6/2 = 3 \approx 4.77\text{ dB}$)
  - $60^\circ$ sectoring (6 sectors): $i_0 = 1$ (improves $S/I$ by $6/1 = 6 \approx 7.78\text{ dB}$)
- Higher $S/I$ allows reducing cluster size $N$ (e.g., from $N = 7$ to $N = 4$ or $3$), increasing per-cell channels!
- *Drawback:* Divides each cell's channel pool among sectors (reduces trunking efficiency) and increases intra-cell handoffs.

### 8.3 Repeaters & Microcell Zone Concept
- **Repeaters:** Bidirectional RF amplifiers used for **coverage extension** into dead zones (tunnels, valleys, indoor buildings). They extend range without adding new capacity.
- **Microcell Zone Concept:** Divides a cell into multiple zones connected via fiber/coax to a single central BS. All zones share the same BS channel pool (no handoffs when moving between zones inside the cell), while only the active zone nearest the mobile transmits—combining **sectoring's interference reduction** with **full trunking efficiency**.

---

## 9. Solved RTU Numerical: Cluster Size & CCI

**Problem:** A cellular system has a total of $S = 350$ duplex channels and operates with path loss exponent $n = 4$. Find the minimum cluster size $N$ required to achieve $S/I \ge 18\text{ dB}$ with omnidirectional antennas ($i_0 = 6$), and determine the number of channels per cell.

**Solution:**
1. Convert $S/I$ from dB to linear ratio:
   $$\left(\frac{S}{I}\right)_{\text{lin}} = 10^{18/10} = 63.1$$
2. Use the first-tier CCI formula for $n = 4$ and $i_0 = 6$:
   $$\frac{S}{I} = \frac{(\sqrt{3N})^4}{6} = \frac{9N^2}{6} = 1.5 N^2 \ge 63.1$$
   $$N^2 \ge \frac{63.1}{1.5} = 42.07 \implies N \ge \sqrt{42.07} \approx 6.49$$
3. Choose the smallest valid cluster size $N = i^2 + ij + j^2 \ge 6.49$:  
   Valid values are $1, 3, 4, 7, 9, \dots \implies$ **$N = 7$**.
4. Channels per cell:
   $$k = \frac{S}{N} = \frac{350}{7} = 50\text{ channels/cell}$$

---

## 10. Important RTU Exam Questions (Unit 3)

1. **Compare FDMA, TDMA, and CDMA multiple access schemes. Derive the capacity formula for a CDMA system.**
2. **Explain the cellular concept and frequency reuse. Derive $Q = D/R = \sqrt{3N}$ and explain why hexagonal cells are preferred.**
3. **Differentiate between Fixed Channel Assignment (FCA) and Dynamic Channel Assignment (DCA).**
4. **What is handoff? Compare hard handoff and soft handoff, and explain strategies to prioritize handoffs.**
5. **Derive the Signal-to-Interference ratio ($S/I$) for Co-Channel Interference. How does sectoring improve $S/I$ and system capacity?**
6. **Define Erlang, Grade of Service (GoS), and Trunking Efficiency. Distinguish between Erlang-B and Erlang-C models.**
7. **Explain cell splitting, sectoring, and the microcell zone concept for improving cellular coverage and capacity.**
