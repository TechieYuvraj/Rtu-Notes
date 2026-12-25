---
title: "Unit 5: Memory Organization"
subject: "CAO"
semester: 6
year: 3
unitNumber: 5
description: "Complete RTU B.Tech (6IT4-04) Computer Architecture & Organization Unit 5 notes: Memory hierarchy, main & auxiliary memory, associative memory (CAM), cache memory (mapping, write policies, AMAT), virtual memory, and multiprocessors (interconnection structures, arbitration, synchronization, cache coherence, UMA/NUMA)."
topics:
  - "Memory Hierarchy, Main & Auxiliary Memory"
  - "Associative Memory (CAM)"
  - "Cache Memory (Mapping, Replacement & Write Policies)"
  - "Virtual Memory, Paging & TLB"
  - "Multiprocessors & Interconnection Structures"
  - "Inter-Processor Arbitration, Synchronization & Cache Coherence"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 5: Memory Organization

> **RTU Syllabus (`6IT4-04: Computer Architecture and Organization` — SN 6, 08 Hours):**  
> *Memory Organization: Memory Hierarchy, Main Memory, Auxiliary Memory, Associative Memory, Cache Memory, Virtual Memory. Multiprocessors: Characteristics of Multiprocessors, Interconnection Structures, Inter-processor Arbitration, Inter-processor Communication and Synchronization, Cache Coherence, Shared Memory Multiprocessors.*

---

## 1. Memory Hierarchy, Main & Auxiliary Memory

### 1.1 Memory Hierarchy
No single memory technology is simultaneously fast, huge, and cheap. A **Memory Hierarchy** organizes storage in levels so that faster, smaller, costlier memories sit closest to the CPU, exploiting **Locality of Reference**:
- **Temporal Locality:** Recently accessed items are likely to be accessed again soon (loops, variables).
- **Spatial Locality:** Items near a recently accessed address are likely to be accessed soon (arrays, sequential code).

```
      [ CPU Registers ]       (Fastest, ~1 ns, Bytes–KB, Highest cost/bit)
            |
      [ Cache (L1/L2/L3) ]    (SRAM, ~2–10 ns, KB–MB)
            |
      [ Main Memory (RAM) ]   (DRAM, ~50–100 ns, GB)
            |
      [ Auxiliary Storage ]   (SSD/HDD/Tape, ms, TB, Lowest cost/bit)
```

### 1.2 Main Memory & Auxiliary Memory
- **Main Memory:**
  - **SRAM (Static RAM):** Uses 6-transistor flip-flops; no refresh needed; very fast; used in **Caches**.
  - **DRAM (Dynamic RAM):** Uses 1 transistor + 1 capacitor; high density, cheaper, requires periodic **refresh**; used for **Main Memory**.
  - **ROM (PROM, EPROM, EEPROM/Flash):** Non-volatile storage for bootstrap firmware.
- **Auxiliary Memory:** Magnetic Disks (HDD: Seek Time + Rotational Latency + Transfer Time), Magnetic Tapes (sequential backup), and Solid-State Drives (NAND Flash).

---

## 2. Associative Memory (Content-Addressable Memory — CAM)

Unlike RAM (accessed by *address*), an **Associative Memory** is accessed **simultaneously in parallel by its data content**.

### Hardware Organization
For an $m$-word $\times$ $n$-bit associative memory:
- **Argument Register (`A`):** $n$ bits — holds the search pattern.
- **Key Register (`K`):** $n$ bits — acts as a **bit-mask** (`1` = compare this bit position, `0` = ignore/don't care).
- **Match Register (`M`):** $m$ bits — `M[i] = 1` if word $i$ matches `A` on all masked positions (`K[j] = 1`).

#### Match Logic
For word $i$ and bit $j$, let $x_j = A_j F_{ij} + A_j' F_{ij}'$ (XNOR equality). Including the Key bit $K_j$:

$$M_i = \prod_{j=1}^{n} (x_j + K_j')$$

- **Application:** High-speed **TLBs**, fully associative caches, and network router forwarding tables.

---

## 3. Cache Memory

A small, ultra-fast SRAM positioned between CPU and Main Memory.
- **Hit Ratio ($h$):** Fraction of memory accesses found in cache ($1 - h$ = Miss Ratio).
- **Average Memory Access Time (AMAT):**
  $$T_{\text{avg}} = h \cdot T_c + (1 - h)(T_c + T_m) = T_c + (1 - h)T_m$$
  *(where $T_c$ = cache access time, $T_m$ = main memory access time).*

### 3.1 Cache Mapping Techniques
Suppose Main Memory has $2^n$ words, Cache has $2^k$ lines/blocks, and each block has $2^w$ words ($w$ = **Block Offset** bits):

1. **Direct Mapping:**
   - Memory block $j$ maps to **only one** cache line: $i = j \bmod 2^k$.
   - Physical Address Split: **`Tag (n - k - w)` | `Index (k)` | `Offset (w)`**.
   - *Pros:* Simplest hardware, fast lookup. *Cons:* High conflict misses if two active blocks map to the same index.
2. **Associative (Fully Associative) Mapping:**
   - Any memory block can be placed in **any** cache line (CAM lookup).
   - Physical Address Split: **`Tag (n - w)` | `Offset (w)`**.
   - *Pros:* Zero conflict misses. *Cons:* Expensive parallel tag comparators.
3. **$v$-Way Set-Associative Mapping:**
   - Cache is divided into $S = 2^s$ sets, each holding $v$ lines ($2^k = v \times 2^s$). A memory block maps to set $j \bmod S$ and can occupy any of the $v$ lines in that set.
   - Physical Address Split: **`Tag (n - s - w)` | `Set Index (s)` | `Offset (w)`**.
   - Balances low conflict misses with reasonable hardware cost.

### 3.2 Solved Numerical: Cache Address Breakdown
**Problem:** A computer has a **$16\text{ MB}$** ($2^{24}\text{ B}$) byte-addressable main memory and a **$64\text{ KB}$** ($2^{16}\text{ B}$) cache with **$64\text{ B}$** ($2^6\text{ B}$) blocks. Find the `Tag`, `Index`, and `Offset` bits for (a) Direct Mapping and (b) 4-Way Set-Associative Mapping.

**Solution:**
- Physical address length $n = 24$ bits.
- Block offset $w = \log_2(64) = \mathbf{6\text{ bits}}$.
- Number of cache lines $= \frac{64\text{ KB}}{64\text{ B}} = 1024 = 2^{10}$.
- **(a) Direct Mapping:** Index $k = \mathbf{10\text{ bits}}$, Tag $= 24 - 10 - 6 = \mathbf{8\text{ bits}}$.
- **(b) 4-Way Set-Associative:** Number of sets $= \frac{1024}{4} = 256 = 2^8 \implies$ Set Index $s = \mathbf{8\text{ bits}}$, Tag $= 24 - 8 - 6 = \mathbf{10\text{ bits}}$.

### 3.3 Write & Replacement Policies
- **Write-Through:** Updates both cache and main memory on every write (always consistent, slower writes; uses a write buffer).
- **Write-Back:** Updates only cache and sets a **Dirty Bit (`D = 1`)**; writes back to main memory only when the dirty block is evicted (faster, complex coherence).
- **Replacement Policies:** **LRU** (Least Recently Used), **FIFO**, and **Random**.

---

## 4. Virtual Memory

**Virtual Memory** creates the illusion of a huge main memory (larger than physical RAM) by storing programs on disk and loading only active **Pages** into physical RAM **Frames (Blocks)**.
- **Address Mapping:** CPU generates a **Virtual Address** (`Page Number | Offset`). The MMU translates `Page Number` $\to$ `Frame Number` using a **Page Table**.
- **TLB (Translation Lookaside Buffer):** A small associative cache storing recent `(Page, Frame)` translations to avoid an extra main-memory lookup for the Page Table.
- **Page Fault:** Occurs when the referenced page's **Present/Valid bit = `0`** in the Page Table. The OS traps, loads the page from disk into a free frame (evicting a victim page via **LRU / FIFO / Optimal** if RAM is full), updates the Page Table, and restarts the instruction.

---

## 5. Multiprocessors & Interconnection Structures

### 5.1 Characteristics of Multiprocessors
A **multiprocessor** (MIMD) contains two or more CPUs sharing access to common memory and I/O under one integrated OS, offering higher **throughput** and **fault tolerance**:
- **Tightly Coupled (Shared Memory):** Processors share a global physical memory; fast inter-processor communication.
- **Loosely Coupled (Distributed Memory):** Each processor has private local memory; communicates via message passing over a network (multicomputer).

### 5.2 Interconnection Structures
1. **Time-Shared Common Bus:** Single bus connecting all CPUs, memory modules, and IOPs. Lowest cost, but the bus is a **bandwidth bottleneck**.
2. **Multiport Memory:** Each memory module has separate ports for every processor (priority logic inside memory; expensive cabling).
3. **Crossbar Switch:** Grid of $P \times M$ crosspoint switches allowing **simultaneous non-blocking transfers** between all $P$ CPUs and $M$ memory modules. Cost scales as $O(P \cdot M)$.
4. **Multistage Switching Network (Omega Network):** Uses $2\times 2$ interchange switches across $\log_2 N$ stages to connect $N$ processors to $N$ memories at lower $O(N \log N)$ cost.
5. **Hypercube ($n$-Cube):** $2^n$ nodes, each connected to $n$ neighbors (diameter $= n$).

---

## 6. Arbitration, Synchronization & Cache Coherence

### 6.1 Inter-Processor Bus Arbitration
Resolves simultaneous bus requests from multiple processors:
- **Static Arbitration:**
  - *Serial (Daisy-Chaining):* Priority fixed by physical proximity to the arbiter.
  - *Parallel Arbitration:* Central priority encoder grants bus to highest-priority requester.
- **Dynamic Arbitration:** Priorities change dynamically to prevent starvation (**Time-Slice**, **Polling**, **LRU**, **FIFO / Rotating Priority**).

### 6.2 Communication & Synchronization
- **Mutual Exclusion:** Multiple CPUs accessing shared data (e.g., a shared queue) must synchronize using **semaphores** and atomic hardware instructions such as **`Test-and-Set (TSL)`** (atomically reads a lock variable and sets it to `1` in one indivisible memory cycle).

### 6.3 Cache Coherence
When multiple processors have **private caches** and share a common main memory, modifying a shared variable $X$ in CPU 1's cache leaves CPU 2's cache (and/or main memory) with **stale (inconsistent) data**.

#### Hardware Solutions (Snoopy Cache Protocols)
Each cache controller "snoops" (monitors) the shared bus for memory writes:
1. **Write-Invalidate (e.g., MSI, MESI Protocols):** When CPU 1 writes to $X$, it broadcasts an **invalidate signal** on the bus, forcing all other caches to mark their copies of $X$ as **Invalid (`I`)**.
   - *MESI States:* **M**odified, **E**xclusive, **S**hared, **I**nvalid.
2. **Write-Update (Write-Broadcast):** CPU 1 broadcasts the new value of $X$ on the bus so all other caches holding $X$ update their copies immediately (higher bus traffic).

### 6.4 Shared Memory Multiprocessor Architectures
- **UMA (Uniform Memory Access / SMP):** All CPUs experience equal access latency to shared memory (symmetric).
- **NUMA (Non-Uniform Memory Access):** Memory is physically distributed across nodes; accessing *local* memory is faster than *remote* memory (scales to many processors).
- **COMA (Cache-Only Memory Architecture):** All local memories act as large caches (attraction memories) with no fixed home location for data.

---

## 7. Important RTU Exam Questions (Unit 5)

1. **Explain the Memory Hierarchy and Locality of Reference. Differentiate between SRAM and DRAM.**
2. **Draw and explain the hardware organization and match logic of an Associative Memory (CAM).**
3. **Explain Direct, Associative, and Set-Associative cache mapping techniques with a numerical example.**
4. **What is Virtual Memory? Explain Paging, Page Faults, and the role of the TLB.**
5. **Compare Interconnection Structures in multiprocessors (Common Bus, Crossbar Switch, Multistage Omega Network).**
6. **What is the Cache Coherence problem? Explain Write-Invalidate (MESI) and Write-Update snoopy protocols.**
