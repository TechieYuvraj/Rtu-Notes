---
title: "Unit 3: Memory Management"
subject: "OS"
semester: 5
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (5IT4-03) Operating System Unit 3 notes: Contiguous Memory Allocation, Paging & TLB, Page Table Structures (Hierarchical, Hashed, Inverted), Segmentation, Virtual Memory & Demand Paging, Page Replacement Policies (FIFO, LRU, Optimal), Thrashing, and Linux/x86 Case Study."
topics:
  - "Contiguous Memory Allocation & Fragmentation"
  - "Paging, TLB & Page Table Structures"
  - "Segmentation"
  - "Virtual Memory & Demand Paging"
  - "Page Replacement Policies (FIFO, Optimal, LRU)"
  - "Thrashing & Case Study"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Contiguous Memory Allocation

Each process is allocated a single contiguous block of physical memory. The **Memory Management Unit (MMU)** maps logical (CPU) addresses to physical addresses and enforces protection using a **Relocation (Base) Register** and **Limit Register** (valid iff $0 \le \text{logical addr} < \text{limit}$).

### Partitioning & Allocation Policies
- **Fixed (Static) Partitioning**: Memory divided into fixed-size partitions; suffers from **Internal Fragmentation** (unused space *inside* an allocated partition).
- **Dynamic (Variable) Partitioning**: Partitions created dynamically to match process size; suffers from **External Fragmentation** (free memory scattered in small holes, solved by **Compaction** or Paging).
- **Hole Allocation Strategies**:
  - **First Fit**: Allocate the first hole big enough (fast, good utilization).
  - **Best Fit**: Allocate the smallest hole big enough (leaves tiny unusable holes).
  - **Worst Fit**: Allocate the largest hole (leaves larger leftover holes).

---

## 2. Paging, TLB & Page Table Structure

**Paging** eliminates external fragmentation by dividing:
- **Physical Memory** into fixed-size **Frames** ($2^k$ bytes).
- **Logical Memory** into equal-sized **Pages**.

### Address Translation
A logical address of $m$ bits is split into:
- **Page Number ($p$)**: Upper $(m - d)$ bits, indexing into the **Page Table** to get **Frame Number ($f$)**.
- **Page Offset ($d$)**: Lower $d$ bits (unchanged).
$$\text{Physical Address} = (f \times \text{Page Size}) + d$$

### Translation Lookaside Buffer (TLB)
A fast hardware associative cache storing recent $(p \to f)$ mappings. With TLB hit ratio $\alpha$, lookup time $t_{\text{TLB}}$, and memory access time $t_{\text{mem}}$:
$$\text{EAT} = \alpha(t_{\text{TLB}} + t_{\text{mem}}) + (1 - \alpha)(t_{\text{TLB}} + 2\,t_{\text{mem}})$$

### Page Table Structures
1. **Hierarchical (Multi-Level) Paging**: Pages the page table itself (e.g., 2-level paging splits $p$ into $(p_1, p_2)$) so the entire page table need not sit contiguously in RAM.
2. **Hashed Page Tables**: Used for $> 32$-bit address spaces; hashes $p$ into a linked list of $(p, f)$ entries.
3. **Inverted Page Table**: Maintains **one entry per physical frame** ($\langle \text{PID}, p \rangle$) instead of per-process page tables — drastically reduces memory overhead at the cost of slower lookup (mitigated by hashing + TLB).

---

## 3. Segmentation

**Segmentation** reflects the programmer's logical view of memory as variable-sized segments (Code, Global Data, Stack, Heap).
- Logical address: $\langle s, d \rangle$ (**Segment Number $s$**, **Offset $d$**).
- **Segment Table** stores `(Base, Limit)` for each segment:
  - Hardware checks $d < \text{Limit}$; if false, raises a segmentation fault trap.
  - Otherwise, $\text{Physical Address} = \text{Base} + d$.
- **Paged Segmentation** (e.g., Intel x86 / Multics): Segments are divided into fixed-size pages, combining logical protection/sharing with zero external fragmentation.

---

## 4. Virtual Memory & Demand Paging

**Virtual Memory** separates user logical memory from physical RAM, allowing execution of processes larger than physical memory and increasing multiprogramming.

### Demand Paging
Pages are loaded into RAM **only when accessed** during execution ("lazy swapper"). Each page table entry carries a **Valid–Invalid bit** (`v` = in RAM, `i` = not in RAM / on disk).

### Steps in Handling a Page Fault
1. CPU references a page marked `i` (invalid) $\implies$ hardware traps to OS (**Page Fault**).
2. OS checks PCB to verify whether the reference is valid (on backing store) or illegal (terminate process).
3. OS finds a free frame (or runs a **page replacement algorithm** to evict a victim frame, writing it to disk if its **dirty/modify bit** is `1`).
4. OS schedules disk read to load the requested page into the frame.
5. OS updates the page table (`v`), resets the process to Ready, and **restarts the trapped instruction**.

### Effective Access Time (EAT)
For page-fault probability $p$ ($0 \le p \le 1$) and page-fault service time $t_{\text{pf}}$:
$$\text{EAT} = (1 - p)\,t_{\text{mem}} + p\,t_{\text{pf}}$$

---

## 5. Page Replacement Policies

When no free frame is available, the OS selects a victim page to replace:

| Policy | Rule | Belady's Anomaly? | Remarks |
| :--- | :--- | :---: | :--- |
| **FIFO** | Replace oldest page in memory | **Yes** | Simple queue; poor performance |
| **Optimal (OPT)** | Replace page not used for longest time in **future** | No | Lowest possible faults (theoretical benchmark) |
| **LRU** | Replace page unused for longest time in **past** | No | Stack algorithm; approximates OPT using locality |
| **Second-Chance (Clock)** | FIFO + Reference bit `R` (`1` gets second chance, cleared to `0`) | No | Practical hardware approximation of LRU |

*(**Belady's Anomaly**: In FIFO, increasing the number of allocated frames can unexpectedly **increase** the number of page faults.)*

### Worked Numerical Example
Reference string: **`7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2`** with **$3$ frames**:
- **FIFO**: `7 | 7,0 | 7,0,1 | 2,0,1 | (0 hit) | 2,3,1 | 2,3,0 | 4,3,0 | 4,2,0 | 4,2,3 | 0,2,3 | (3 hit) | (2 hit)` $\implies$ **$10$ Page Faults**.
- **Optimal**: `7 | 7,0 | 7,0,1 | 2,0,1 | (0) | 2,0,3 | (0) | 2,4,3 | (2) | (3) | 2,0,3 | (3) | (2)` $\implies$ **$7$ Page Faults**.
- **LRU**: `7 | 7,0 | 7,0,1 | 2,0,1 | (0) | 2,0,3 | (0) | 4,0,3 | 4,0,2 | 4,3,2 | 0,3,2 | (3) | (2)` $\implies$ **$9$ Page Faults**.

---

## 6. Thrashing & Case Study

### Thrashing
If a process does not have enough frames to hold its active pages (**working set**), it continuously page-faults, causing CPU utilization to plummet while disk paging saturates — a state called **Thrashing**.
- **Causes**: Excessive degree of multiprogramming; insufficient frames per process.
- **Prevention**:
  1. **Working-Set Model (Denning)**: Allocate frames equal to the working set $WSS_i$ (unique pages referenced in the last $\Delta$ memory references). If $\sum WSS_i > \text{total frames}$, suspend a process.
  2. **Page-Fault Frequency (PFF)**: Monitor fault rate; allocate more frames if PFF exceeds upper bound, reclaim frames if PFF drops below lower bound.

### Case Study: Linux / x86 Virtual Memory
Modern **x86-64 Linux** uses **4-level (or 5-level) hierarchical paging** with $4\text{ KB}$ base pages (plus $2\text{ MB} / 1\text{ GB}$ huge pages), a hardware **TLB**, and **demand paging** with Copy-on-Write (`fork()`). Physical frames are managed via the **Buddy Allocator** (for contiguous pages, minimizing external fragmentation) and **Slab/SLUB Allocator** (for kernel objects, minimizing internal fragmentation), while page replacement uses a **two-list (Active/Inactive) Clock-Pro / LRU approximation** (`kswapd`).
