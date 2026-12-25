---
title: "Unit 3: Deadlock and Device Management"
subject: "OS"
semester: 5
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (5IT4-03) Operating System Unit 3 notes: Deadlock Characterization, Resource Allocation Graph (RAG), Deadlock Prevention, Avoidance (Banker's Algorithm), Detection & Recovery, Device Characteristics & Drivers (DMA/Interrupts), and Disk Scheduling Algorithms (FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK)."
topics:
  - "Shared Resources & Deadlock Characterization"
  - "Resource Allocation Graph (RAG)"
  - "Deadlock Prevention, Avoidance (Banker's Algorithm) & Detection"
  - "Device Management, Drivers & I/O Handling"
  - "Disk Scheduling Algorithms & Policies"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Shared Resources & Deadlock Characterization

A **deadlock** is a permanent blocking state in which a set of processes are each waiting for a resource currently held by another process in the same set, so none can proceed.

### Four Necessary Conditions (Coffman Conditions)
Deadlock can occur **if and only if** all four conditions hold simultaneously:
1. **Mutual Exclusion**: At least one resource is held in a non-sharable mode (only one process can use it at a time).
2. **Hold and Wait**: A process is holding at least one resource while waiting to acquire additional resources held by others.
3. **No Preemption**: Resources cannot be forcibly taken away; they are released only voluntarily by the holding process.
4. **Circular Wait**: A closed chain of processes $\{P_0, P_1, \dots, P_n\}$ exists such that $P_i$ waits for a resource held by $P_{(i+1)\bmod(n+1)}$.

---

## 2. Resource Allocation Graph (RAG) Models

A **Resource Allocation Graph** $G = (V, E)$ models resource allocation:
- **Vertices ($V$)**: Process nodes $P = \{P_1, \dots, P_n\}$ (circles) and Resource type nodes $R = \{R_1, \dots, R_m\}$ (rectangles with dots for instances).
- **Edges ($E$)**:
  - **Request Edge** ($P_i \to R_j$): $P_i$ has requested an instance of $R_j$.
  - **Assignment Edge** ($R_j \to P_i$): An instance of $R_j$ is allocated to $P_i$.

### Cycle Interpretation
- **No cycle in RAG**: **No deadlock**.
- **Cycle present & single instance per resource**: Cycle is **necessary and sufficient** for deadlock.
- **Cycle present & multiple instances per resource**: Cycle is **necessary but NOT sufficient** (a process outside the cycle might release an instance).

---

## 3. Deadlock Prevention, Avoidance & Detection

### A. Deadlock Prevention
Guarantees deadlock never occurs by invalidating at least one Coffman condition:
- **Mutual Exclusion**: Use sharable resources where possible (e.g., read-only files, spooling for printers).
- **Hold and Wait**: Require a process to request **all** needed resources before execution starts, or release held resources before requesting new ones (low resource utilization).
- **No Preemption**: If a process holding resources is denied a new request, forcibly release its currently held resources.
- **Circular Wait (Most Practical)**: Impose a strict **global linear ordering** $F(R)$ on all resource types and require processes to request resources only in strictly increasing order of $F(R)$.

### B. Deadlock Avoidance — Banker's Algorithm
Avoidance dynamically checks whether granting a request keeps the system in a **Safe State** (a sequence $\langle P_1, \dots, P_n \rangle$ exists where every $P_i$ can finish with currently available resources plus resources held by $P_1, \dots, P_{i-1}$). An **unsafe state** does not guarantee deadlock, but *may* lead to it.

**Banker's Algorithm Data Structures** ($n$ processes, $m$ resource types):
- `Available[m]`: Currently free instances of each resource.
- `Max[n][m]`: Maximum demand of each process.
- `Allocation[n][m]`: Currently allocated resources.
- `Need[n][m] = Max[n][m] - Allocation[n][m]`: Remaining resources needed.

**Worked Example (Banker's Safety Check)**:
Suppose $3$ resource types $(A, B, C)$ have `Available = [3, 3, 2]`:

| Process | `Allocation` $(A,B,C)$ | `Max` $(A,B,C)$ | `Need = Max - Alloc` |
| :---: | :---: | :---: | :---: |
| $P_0$ | `0 1 0` | `7 5 3` | `7 4 3` |
| $P_1$ | `2 0 0` | `3 2 2` | `1 2 2` |
| $P_2$ | `3 0 2` | `9 0 2` | `6 0 0` |
| $P_3$ | `2 1 1` | `2 2 2` | `0 1 1` |
| $P_4$ | `0 0 2` | `4 3 3` | `4 3 1` |

1. `Work = [3, 3, 2]`. $P_1$ (`Need = 1 2 2 <= Work`) runs $\to$ `Work = [3,3,2] + [2,0,0] = [5, 3, 2]`.
2. $P_3$ (`Need = 0 1 1 <= Work`) runs $\to$ `Work = [5,3,2] + [2,1,1] = [7, 4, 3]`.
3. $P_4$ (`Need = 4 3 1 <= Work`) runs $\to$ `Work = [7, 4, 5]`.
4. $P_0$ (`Need = 7 4 3 <= Work`) runs $\to$ `Work = [7, 5, 5]`.
5. $P_2$ (`Need = 6 0 0 <= Work`) runs $\to$ `Work = [10, 5, 7]`.
- **Safe Sequence**: $\langle P_1, P_3, P_4, P_0, P_2 \rangle$ exists $\implies$ System is in a **Safe State**.

### C. Deadlock Detection & Recovery
- **Detection**: For single-instance resources, convert RAG to a **Wait-For Graph** (collapse resource nodes) and detect cycles ($O(n^2)$). For multi-instance resources, run a matrix detection algorithm similar to Banker's Safety check using `Request` instead of `Need`.
- **Recovery**:
  1. **Process Termination**: Abort all deadlocked processes, or abort one by one until the cycle breaks.
  2. **Resource Preemption**: Select a low-cost victim, roll back to a safe checkpoint, and prevent starvation by counting rollbacks in victim cost.

---

## 4. Device Management: Devices, Drivers & I/O Handling

### Device Characteristics
- **Character Devices** (stream of bytes, no addressing: keyboard, mouse, serial port) vs **Block Devices** (fixed-size addressable blocks: HDD, SSD, USB).
- **Sequential Access** (tape) vs **Random/Direct Access** (disk, SSD); **Dedicated** (printer) vs **Sharable** (disk).

### I/O Handling Techniques
1. **Programmed I/O (Polling)**: CPU repeatedly checks device status register (`busy-waiting`); wastes CPU cycles.
2. **Interrupt-Driven I/O**: Device controller raises a hardware **interrupt** when ready; CPU runs other processes in the meantime.
3. **Direct Memory Access (DMA)**: A **DMA controller** transfers entire blocks directly between I/O device and RAM without CPU intervention, interrupting the CPU only once per block (essential for high-speed disks/NICs).

### Device Drivers & Kernel Buffering
- **Device Driver**: Device-specific kernel module that translates OS generic I/O calls (`read`, `write`, `ioctl`) into hardware controller register commands, isolating the OS from hardware heterogeneity.
- **Buffering** (smooths speed mismatches), **Caching** (keeps fast copies in RAM), and **Spooling** (queues jobs on disk for dedicated devices like printers).

---

## 5. Disk Scheduling Algorithms & Policies

Total disk I/O time $= \text{Seek Time (arm movement)} + \text{Rotational Latency} + \text{Transfer Time}$. **Seek time** dominates, so disk scheduling minimizes total head movement.

| Algorithm | Policy | Pros & Cons |
| :--- | :--- | :--- |
| **FCFS** | Services requests in arrival order | Fair, no starvation; large head swings |
| **SSTF** | Picks request closest to current head | Low average seek time; can cause **starvation** |
| **SCAN (Elevator)** | Scans toward one disk end (`0` or `199`), then reverses | Bounded wait, no starvation |
| **C-SCAN** | Scans one direction (`0 -> 199`), jumps back to `0` without servicing on return | More uniform wait time than SCAN |
| **LOOK / C-LOOK** | Like SCAN / C-SCAN, but reverses at the **last pending request** instead of disk boundary | Saves unnecessary boundary travel |

### Worked Numerical Example
Disk queue (`0–199`): **`98, 183, 37, 122, 14, 124, 65, 67`**, initial head at **`53`** (moving toward **`199`** for SCAN/LOOK):
- **FCFS**: `53 -> 98 -> 183 -> 37 -> 122 -> 14 -> 124 -> 65 -> 67`
  $= 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = \mathbf{640\text{ cylinders}}$.
- **SSTF**: `53 -> 65 -> 67 -> 37 -> 14 -> 98 -> 122 -> 124 -> 183`
  $= 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = \mathbf{236\text{ cylinders}}$.
- **SCAN** (toward `199`): `53 -> 65 -> 67 -> 98 -> 122 -> 124 -> 183 -> 199 -> 37 -> 14`
  $= (199 - 53) + (199 - 14) = 146 + 185 = \mathbf{331\text{ cylinders}}$.
- **C-SCAN** (toward `199`): `53 -> ... -> 199 -> 0 -> 14 -> 37`
  $= (199 - 53) + (199 - 0) + (37 - 0) = 146 + 199 + 37 = \mathbf{382\text{ cylinders}}$.
- **LOOK** (toward `199`): `53 -> ... -> 183 -> 37 -> 14`
  $= (183 - 53) + (183 - 14) = 130 + 169 = \mathbf{299\text{ cylinders}}$.
- **C-LOOK** (toward `199`): `53 -> ... -> 183 -> 14 -> 37`
  $= (183 - 53) + (183 - 14) + (37 - 14) = 130 + 169 + 23 = \mathbf{322\text{ cylinders}}$.
