---
title: "Solved PYQs"
subject: "OS"
semester: 5
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Operating System (RTU Semester 5 — 5CS4-03 / 5AID4-03, Code 5E1753) with full worked solutions for 2026, Nov/Dec 2025, and 2024."
topics:
  - "Processes, Threads, PCB & Process Models"
  - "CPU Scheduling (FCFS, SJF, Round Robin)"
  - "Process Synchronization, Critical Section & Mutual Exclusion"
  - "Deadlocks, Safe States & Banker's Algorithm"
  - "Memory Management, Partitioning, Paging & Fit Algorithms"
  - "Virtual Memory & Page Replacement (FIFO, LRU, Optimal)"
  - "Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN) & File Systems"
status: "published"
updatedAt: "2026-12-27"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 5 Operating System** (`5CS4-03` / `5AID4-03`, Paper Code `5E1753`) Previous Year Question Papers, arranged in **descending order of examination date**. Every numeric problem is worked in full with Gantt charts, frame tables, safe-sequence searches, and head-movement computations.

---

## Paper 1: B.Tech. V-Sem (Main/Back) Exam 2026 (`5E1753`)

- **Course / Subject:** `5CS4-03` Operating System (`Artificial Intelligence`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 List any two objectives of the operating system.
**Answer:**  
Two key objectives are **convenience** (providing a user-friendly, easy-to-use interface that hides hardware complexity) and **efficiency** (managing and allocating system resources such as CPU, memory, and I/O to maximize throughput and utilization).

---

#### Q.2 Define Process Control Block.
**Answer:**  
A **Process Control Block (PCB)** is a data structure maintained by the OS for every process, storing its process ID, state, program counter, CPU registers, scheduling information, memory-management details, and I/O status.

---

#### Q.3 State any two differences between user thread and kernel thread.
**Answer:**  
- **User threads** are managed by a user-level library, are fast to create/switch, but a blocking call blocks the whole process.
- **Kernel threads** are managed by the OS, support true parallelism on multiprocessors, but have higher switching overhead.

---

#### Q.4 Define Thrashing.
**Answer:**  
**Thrashing** is a condition in which a process spends more time paging (swapping pages in and out of memory) than executing, causing severe drops in CPU utilization due to a high page-fault rate.

---

#### Q.5 What is Demand Paging?
**Answer:**  
**Demand paging** is a virtual-memory technique in which a page is loaded into physical memory only when it is actually referenced (a page fault occurs), rather than loading the whole process in advance.

---

#### Q.6 Distinguish Sharable and Dedicated Device.
**Answer:**  
- **Sharable device:** Can be used by several processes concurrently (e.g., disk, memory).
- **Dedicated device:** Can be allocated to only one process at a time until released (e.g., printer, tape drive).

---

#### Q.7 Name the mechanism Android uses to discover and identify activities and services.
**Answer:**  
Android uses **Intents** (together with **Intent Filters** declared in the `AndroidManifest.xml`) to discover, identify, and invoke activities, services, and broadcast receivers at runtime.

---

#### Q.8 What is deadlock? What is starvation? How do they differ?
**Answer:**  
**Deadlock:** a set of processes each waiting indefinitely for a resource held by another. **Starvation:** a process waits indefinitely because others are continually preferred. Deadlocked processes make no progress; a starved process *could* run but never gets scheduled.

---

#### Q.9 What is the significance of using a virtual machine?
**Answer:**  
A **virtual machine** provides isolation, security, and the ability to run multiple operating systems on one physical host, improving resource utilization and supporting testing, portability, and consolidation of servers.

---

#### Q.10 Compare iOS and Android.
**Answer:**  
**iOS** is a closed-source OS by Apple, running only on Apple hardware with apps in Swift/Objective-C. **Android** is open-source (Linux-based) by Google, runs on many vendors' devices, and uses Java/Kotlin apps.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain the evolution of operating systems in detail.
**Answer:**  
Operating systems evolved through the following generations:

1. **Serial Processing (1940s–50s):** No OS; programmers interacted directly with hardware using switches and punched cards. Lots of idle CPU time.
2. **Batch Systems:** Similar jobs were batched together; a resident monitor automatically sequenced jobs, reducing setup time.
3. **Multiprogramming:** Several jobs kept in memory; while one job waits for I/O, the CPU switches to another, maximizing CPU utilization.
4. **Time-Sharing Systems:** CPU time shared among many interactive users via rapid context switching, giving each the illusion of a dedicated machine.
5. **Personal Computer / GUI Systems:** Single-user desktops with graphical interfaces (Windows, macOS).
6. **Distributed, Real-Time & Mobile Systems:** Networked multi-node systems, time-critical real-time OS, and resource-constrained mobile OS (Android, iOS) emerged to meet modern needs.

---

#### Q.2 Explain the seven-state process model and its queuing diagram. Is it possible to have more than one blocked queue; if so, can a process reside in more than one queue?
**Answer:**  
The **seven-state model** extends the five-state model (New, Ready, Running, Blocked/Waiting, Terminated) with two **suspended** states to handle swapping:

1. **New** – process being created.
2. **Ready** – in main memory, waiting for CPU.
3. **Running** – executing on CPU.
4. **Blocked (Waiting)** – in memory, waiting for an event/I/O.
5. **Ready-Suspended** – swapped out to disk but otherwise ready.
6. **Blocked-Suspended** – swapped out to disk and waiting for an event.
7. **Terminated (Exit)** – finished execution.

**Queuing diagram (described):** New → Ready queue → CPU (Running) → either Terminated, back to Ready (time-out), or to a Blocked queue on an I/O/event; swapping moves processes between in-memory and suspended queues.

```text
 New → [Ready Queue] → CPU(Running) → Exit
          ↑   ↑            |
   swap-in|   | timeout    | I/O request
          |   +------------+------→ [Blocked Queue(s)] --event--+
   [Ready-Suspended]      [Blocked-Suspended] <---swap out------+
```

**Yes**, there can be **more than one blocked queue** — typically one queue per event or per I/O device, which improves scheduling efficiency. However, **a process can reside in only one queue at a time**, because at any instant it is waiting for exactly one event or resource.

---

#### Q.3 (i) Distinguish Static and Dynamic Partitioning of memory. (ii) Given partitions 100K, 400K, 200K, 300K, 600K, place processes 112K, 317K, 212K, 62K using First-fit, Best-fit, and Worst-fit. Which is most efficient?
**Solution:**

**(i) Static vs Dynamic Partitioning**

| Static (Fixed) Partitioning | Dynamic (Variable) Partitioning |
| :--- | :--- |
| Memory divided into fixed-size partitions at boot. | Partitions created dynamically to fit each process. |
| Suffers from **internal fragmentation**. | Suffers from **external fragmentation**. |
| Simple to implement; degree of multiprogramming is bounded. | Flexible; better memory utilization. |

**(ii) Placement of processes** (partitions: P1=100K, P2=400K, P3=200K, P4=300K, P5=600K)

**First-fit** (first partition large enough):

| Process | Allocated Partition |
| :---: | :--- |
| 112K | 400K (P2) |
| 317K | 600K (P5) |
| 212K | 300K (P4) |
| 62K  | 100K (P1) |

All placed; 200K partition left free.

**Best-fit** (smallest partition that fits):

| Process | Allocated Partition |
| :---: | :--- |
| 112K | 200K (P3) |
| 317K | 400K (P2) |
| 212K | 300K (P4) |
| 62K  | 100K (P1) |

All placed; **600K partition left completely free**.

**Worst-fit** (largest partition):

| Process | Allocated Partition |
| :---: | :--- |
| 112K | 600K (P5) |
| 317K | 400K (P2) |
| 212K | 300K (P4) |
| 62K  | 200K (P3) |

All placed; 100K partition left free.

**Conclusion:** All three algorithms successfully allocate every process, but **Best-fit is the most efficient** here because it leaves the largest single contiguous block (**600K**) completely free, which is most useful for accommodating a future large process.

---

#### Q.4 (i) Describe paging and its address-translation mechanism. (ii) Compute page faults using FIFO with 3 frames for the string: 5 3 4 0 1 2 3 6 7 5 4 0 1.
**Solution:**

**(i) Paging & Address Translation**  
In **paging**, logical memory is divided into fixed-size **pages** and physical memory into equal-size **frames**. A CPU-generated logical address consists of a **page number (p)** and a **page offset (d)**. The page number indexes the **page table**, which gives the corresponding **frame number (f)**. The physical address is formed by combining the frame number with the offset:

$$
\text{Physical Address} = (f \times \text{frame size}) + d
$$

This eliminates external fragmentation since any free frame can hold any page.

**(ii) FIFO Page Replacement (3 frames)** — string: 5 3 4 0 1 2 3 6 7 5 4 0 1

| Ref | Frame 1 | Frame 2 | Frame 3 | Fault? |
| :-: | :-: | :-: | :-: | :-: |
| 5 | 5 | – | – | Fault |
| 3 | 5 | 3 | – | Fault |
| 4 | 5 | 3 | 4 | Fault |
| 0 | 0 | 3 | 4 | Fault |
| 1 | 0 | 1 | 4 | Fault |
| 2 | 0 | 1 | 2 | Fault |
| 3 | 3 | 1 | 2 | Fault |
| 6 | 3 | 6 | 2 | Fault |
| 7 | 3 | 6 | 7 | Fault |
| 5 | 5 | 6 | 7 | Fault |
| 4 | 5 | 4 | 7 | Fault |
| 0 | 5 | 4 | 0 | Fault |
| 1 | 1 | 4 | 0 | Fault |

Every reference causes a replacement; no page is re-referenced while still resident.

**Total page faults = 13** (hit ratio = 0; all 13 references are faults).

---

#### Q.5 Summarize the major types of Virtual Machines and their implementation.
**Answer:**  
A **virtual machine (VM)** abstracts hardware so that multiple isolated environments run on one physical machine. Major types:

1. **System Virtual Machines (Hardware VMs):** Emulate a complete hardware platform so full guest OSes can run. Implemented via a **hypervisor**:
   - **Type-1 (bare-metal) hypervisor** runs directly on hardware (e.g., VMware ESXi, Xen).
   - **Type-2 (hosted) hypervisor** runs on a host OS (e.g., VirtualBox, VMware Workstation).
2. **Process Virtual Machines (Application VMs):** Provide a platform-independent runtime for a single program (e.g., **JVM**, .NET CLR). Implemented via interpretation or just-in-time compilation of bytecode.
3. **Para-virtualization:** The guest OS is modified to cooperate with the hypervisor for better performance (e.g., Xen para-virtual mode).

Implementation relies on CPU protection rings, trap-and-emulate of privileged instructions, and hardware assists (Intel VT-x, AMD-V).

---

#### Q.6 Explain the design goals and architecture of Android with a neat sketch.
**Answer:**  
**Design goals:** openness, portability across hardware, security through sandboxing, efficient use of limited mobile resources, and a rich application framework for rapid development.

**Layered architecture (bottom-up):**

```text
+-------------------------------------------+
|        System & User Applications         |  (Contacts, Browser, etc.)
+-------------------------------------------+
|        Application Framework              |  (Activity Mgr, Content Providers)
+-------------------------------------------+
|  Libraries (SQLite, OpenGL, WebKit) |  Android Runtime (ART/Dalvik + Core Libs)
+-------------------------------------------+
|        Hardware Abstraction Layer (HAL)   |
+-------------------------------------------+
|        Linux Kernel (drivers, power mgmt) |
+-------------------------------------------+
```

- **Linux Kernel:** core services — process/memory management, drivers, security.
- **HAL:** standard interfaces exposing device hardware to the framework.
- **Native Libraries & Android Runtime (ART):** C/C++ libraries and the runtime that executes app bytecode (DEX) with ahead-of-time compilation.
- **Application Framework:** reusable services (Activity Manager, Package Manager, Content Providers).
- **Applications:** user-facing apps built on the framework.

---

#### Q.7 Define Critical Section and critical resource. Explain the need for enforcing mutual exclusion (echo-function example) in uniprocessor and multiprocessor environments.
**Answer:**  
- **Critical resource:** a shared resource (variable, file, device) that must not be accessed by more than one process at a time.
- **Critical section:** the segment of code in which a process accesses a critical resource.

**Echo-function example:** Consider a shared buffer `chin` used by an echo procedure:

```text
input (chin, keyboard);
chout = chin;
output (chout, display);
```

If process P1 reads a character into `chin`, is preempted before using it, and P2 overwrites `chin` with another character, then when P1 resumes it echoes the **wrong character**. The character entered by P1 is lost.

- **Uniprocessor need:** Even with one CPU, interleaving via preemption can corrupt shared data, so mutual exclusion (e.g., disabling interrupts or using locks) around the critical section is essential.
- **Multiprocessor need:** Multiple CPUs can execute the critical section **truly simultaneously**; disabling interrupts is insufficient, so hardware atomic instructions (Test-and-Set, Compare-and-Swap) or spinlocks are required to enforce mutual exclusion.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain: (a) Demand paging, (b) Segmentation with paging, (c) Thrashing, (d) Global versus local allocation.
**Answer:**

**(a) Demand Paging:** Pages are brought into memory only when referenced. A reference to a non-resident page triggers a **page fault**, the OS fetches the page from disk, updates the page table, and restarts the instruction. It reduces memory usage and startup time but requires valid/invalid bits and page-fault handling.

**(b) Segmentation with Paging:** Combines both schemes — the logical address space is divided into **segments** (logical units like code, stack, data), and each segment is itself **paged**. A logical address is (segment number, page number, offset). The segment table points to a per-segment page table, giving the frame. It eliminates external fragmentation (via paging) while retaining logical grouping (via segmentation).

**(c) Thrashing:** When the degree of multiprogramming is too high, processes do not have enough frames, so page faults occur constantly. The CPU utilization collapses as the system spends almost all its time servicing page faults. It is controlled using the **working-set model** or **page-fault frequency (PFF)** scheme.

**(d) Global vs Local Allocation:**
- **Global replacement:** A faulting process may take a frame from **any** process. Simple, high throughput, but a process's fault rate depends on others' behaviour.
- **Local replacement:** A process selects a replacement frame only from **its own** allocated set. More predictable performance but may under-utilize memory.

---

#### Q.2 A disk has 200 cylinders (0–199), head at 53; queue: 98, 183, 37, 122, 14, 124, 65, 67. Compute total head movement for (a) FCFS and SCAN, (b) C-SCAN.
**Solution:** *(Assumption: for SCAN and C-SCAN the head is moving toward higher-numbered cylinders and travels to the disk end, cylinder 199.)*

**(a) FCFS** — service in request order: 53 → 98 → 183 → 37 → 122 → 14 → 124 → 65 → 67

| Move | Distance |
| :--- | :---: |
| 53→98 | 45 |
| 98→183 | 85 |
| 183→37 | 146 |
| 37→122 | 85 |
| 122→14 | 108 |
| 14→124 | 110 |
| 124→65 | 59 |
| 65→67 | 2 |

**Total head movement (FCFS) = 640 cylinders.**

**SCAN** — head at 53 moves up servicing 65, 67, 98, 122, 124, 183, continues to 199, reverses and services 37, 14.

$$
\text{Total} = (199 - 53) + (199 - 14) = 146 + 185 = \mathbf{331\ \text{cylinders}}
$$

**(b) C-SCAN** — head moves up servicing 65, 67, 98, 122, 124, 183, to 199, jumps to 0, then services 14, 37.

$$
\text{Total} = (199 - 53) + (199 - 0) + (37 - 0) = 146 + 199 + 37 = \mathbf{382\ \text{cylinders}}
$$

---

#### Q.3 Under what circumstances do page faults occur? Describe the actions the OS takes when a page fault occurs.
**Answer:**  
A **page fault** occurs when a process references a page whose valid/invalid bit in the page table is marked **invalid** — i.e., the page is **not currently in physical memory**. Typical circumstances: first reference to a page (demand paging), a page previously swapped out to disk, or an illegal access.

**Actions taken by the OS on a page fault:**

1. **Trap to the OS:** The hardware traps to the operating system; the faulting instruction is suspended.
2. **Validity check:** The OS checks an internal table to decide whether the reference is valid. If invalid (illegal address), the process is terminated.
3. **Find a free frame:** If valid but not in memory, the OS locates a free frame from the free-frame list.
4. **If no free frame:** A **page-replacement algorithm** selects a victim frame; if the victim page is dirty (modified), it is written back to disk.
5. **Schedule disk read:** The required page is read from secondary storage into the chosen frame.
6. **Update tables:** The page table (and frame table) are updated to mark the page as valid and resident.
7. **Restart the instruction:** The interrupted instruction is restarted; the process continues as if nothing happened.

---

#### Q.4 What is the Dining Philosophers Problem? Explain its solution with a suitable example.
**Answer:**  
The **Dining Philosophers Problem** models resource sharing and deadlock. Five philosophers sit around a table; between each pair is a single **chopstick** (five total). A philosopher alternates between **thinking** and **eating**, and needs **both** the left and right chopsticks to eat. Chopsticks are shared, so contention arises.

**Naïve (flawed) solution** — each chopstick is a semaphore:

```text
while (true) {
    wait(chopstick[i]);          // pick left
    wait(chopstick[(i+1) % 5]);  // pick right
    /* eat */
    signal(chopstick[i]);
    signal(chopstick[(i+1) % 5]);
    /* think */
}
```

If all five pick up their **left** chopstick simultaneously, each waits forever for the right — a **deadlock**.

**Deadlock-free solutions:**

1. **Allow at most four philosophers** at the table simultaneously (a counting semaphore of 4) — guarantees at least one can get both chopsticks.
2. **Asymmetric ordering:** Odd-numbered philosophers pick the left chopstick first, even-numbered pick the right first; this breaks the circular-wait condition.
3. **Pick up both chopsticks only if both are free** (inside a critical section / monitor), otherwise release and retry.

*Example:* Using solution (2), philosopher P0 (even) grabs its right chopstick first while P1 (odd) grabs its left; they cannot all hold one and wait circularly, so deadlock is prevented.

---

#### Q.5 With 3 page frames, compute page faults using FIFO for: 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1.
**Solution:** FIFO with 3 frames (oldest-loaded page is replaced first).

| Ref | Frame 1 | Frame 2 | Frame 3 | Fault? |
| :-: | :-: | :-: | :-: | :-: |
| 7 | 7 | – | – | Fault |
| 0 | 7 | 0 | – | Fault |
| 1 | 7 | 0 | 1 | Fault |
| 2 | 2 | 0 | 1 | Fault |
| 0 | 2 | 0 | 1 | Hit |
| 3 | 2 | 3 | 1 | Fault |
| 0 | 2 | 3 | 0 | Fault |
| 4 | 4 | 3 | 0 | Fault |
| 2 | 4 | 2 | 0 | Fault |
| 3 | 4 | 2 | 3 | Fault |
| 0 | 0 | 2 | 3 | Fault |
| 3 | 0 | 2 | 3 | Hit |
| 2 | 0 | 2 | 3 | Hit |
| 1 | 0 | 1 | 3 | Fault |
| 2 | 0 | 1 | 2 | Fault |
| 0 | 0 | 1 | 2 | Hit |
| 1 | 0 | 1 | 2 | Hit |
| 7 | 7 | 1 | 2 | Fault |
| 0 | 7 | 0 | 2 | Fault |
| 1 | 7 | 0 | 1 | Fault |

Hits = 5, Faults = 15.

**Total page faults = 15** (out of 20 references).

---

## Paper 2: B.Tech. V-Sem (Main/Back) Exam Nov/Dec 2025 (`5E1753`)

- **Course / Subject:** `5CS4-03` Operating System
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is an operating system? Give two examples.
**Answer:**  
An **operating system** is system software that manages hardware resources and provides services and an interface between the user and the computer. *Examples:* **Windows** and **Linux** (also Android, macOS).

---

#### Q.2 What is the difference between user mode and kernel mode?
**Answer:**  
In **user mode**, a process runs with restricted privileges and cannot execute privileged instructions. In **kernel mode**, the OS runs with full hardware access to execute privileged instructions and manage resources.

---

#### Q.3 Differentiate between a process and a thread.
**Answer:**  
A **process** is an independent program in execution with its own address space. A **thread** is a lightweight unit of execution within a process that shares the process's code, data, and resources but has its own stack and registers.

---

#### Q.4 What is multithreading? Mention one advantage.
**Answer:**  
**Multithreading** is the ability of a process to execute multiple threads concurrently. *Advantage:* improved responsiveness and resource sharing, since threads share memory and can overlap computation with I/O.

---

#### Q.5 What is virtual memory and its role in memory management?
**Answer:**  
**Virtual memory** is a technique that lets processes execute even when not fully in physical memory, using disk as an extension of RAM. It enables large programs to run, increases multiprogramming, and provides address-space isolation.

---

#### Q.6 What is thrashing in operating systems?
**Answer:**  
**Thrashing** occurs when processes have too few frames, causing a very high page-fault rate. The system spends most of its time swapping pages instead of executing, so CPU utilization sharply drops.

---

#### Q.7 What is a resource allocation graph?
**Answer:**  
A **Resource Allocation Graph (RAG)** is a directed graph with process and resource nodes. A **request edge** goes from a process to a resource; an **assignment edge** goes from a resource to a process. A cycle may indicate deadlock.

---

#### Q.8 What are the necessary conditions for deadlock?
**Answer:**  
Four conditions must hold **simultaneously**: **Mutual Exclusion**, **Hold and Wait**, **No Preemption**, and **Circular Wait**. Breaking any one condition prevents deadlock.

---

#### Q.9 What are access control matrices in file security?
**Answer:**  
An **access control matrix** is a table whose rows are subjects (users/domains) and columns are objects (files/resources); each cell lists the access rights (read, write, execute) that the subject holds on the object.

---

#### Q.10 What is the role of the I/O scheduler in device management?
**Answer:**  
The **I/O scheduler** decides the order in which pending I/O requests are serviced (e.g., disk requests), aiming to minimize seek time, improve throughput, and ensure fairness among competing processes.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 If a file system is corrupted due to a crash, what steps would an OS take to recover? Explain.
**Answer:**  
After a crash, the OS performs **file-system recovery** using the following steps:

1. **Consistency checking:** On reboot, a utility (e.g., `fsck` in UNIX, `chkdsk` in Windows) scans the metadata — directory structures, free-space lists, inode/FAT tables — comparing them against the actual on-disk data.
2. **Repairing inconsistencies:** Lost or unreferenced blocks are reclaimed, duplicate allocations are resolved, and orphaned files are placed in a `lost+found` directory.
3. **Journaling / log replay:** In a **journaling file system**, pending transactions recorded in the log are **redone** (committed) or **rolled back** (incomplete), restoring consistency quickly without a full scan.
4. **Restoring from backup:** If data is unrecoverable, the OS/administrator restores files from the most recent backup or snapshot.

Journaling makes recovery fast and reliable by ensuring metadata updates are atomic.

---

#### Q.2 What happens when a high-priority thread enters a system with a currently running low-priority thread? Explain with a priority-inversion example.
**Answer:**  
In a **preemptive priority** scheduler, when a higher-priority thread becomes ready, it **preempts** the running lower-priority thread, which returns to the ready queue; the high-priority thread gets the CPU.

**Priority Inversion example:** Let there be three threads: **H** (high), **M** (medium), **L** (low).
1. L acquires a lock on a shared resource R and starts executing.
2. H becomes ready, preempts L, but then needs R — it **blocks** waiting for L to release the lock.
3. M (which does not need R) becomes ready and preempts L (since M > L).
4. Now M runs ahead of H indefinitely, so H is effectively waiting behind M — a lower-priority thread — this is **priority inversion**.

**Solution — Priority Inheritance:** While L holds a lock needed by H, L temporarily **inherits H's priority**, so it cannot be preempted by M, finishes quickly, releases R, and H proceeds.

---

#### Q.3 Simulate a scenario where two processes enter the critical section at the same time. How can mutual exclusion solve this?
**Answer:**  
**Scenario (race condition):** Two processes P1 and P2 share a variable `count = 5` and each executes `count = count + 1` using the machine steps `load, increment, store`:

```text
P1: load count (5)        -- preempted here
P2: load count (5); inc (6); store count (6)
P1: inc (6); store count (6)
```

Both entered the update (critical section) "at the same time"; the final value is **6**, but it should be **7** — one update is lost.

**Mutual exclusion solution:** Guard the critical section with a lock/semaphore so only one process executes it at a time:

```text
wait(mutex);        // P2 blocks while P1 is inside
count = count + 1;  // critical section
signal(mutex);
```

Now P1 completes its update (count = 6) and releases the lock before P2 runs (count = 7). Mutual exclusion guarantees the correct result.

---

#### Q.4 A program requires 5 MB of memory, but only 3 MB is available in contiguous blocks. Can it run under paging? Why?
**Answer:**  
The program needs 5 MB total but only 3 MB is **contiguous** — however, paging does **not** require contiguous memory. Under paging, the program is divided into fixed-size pages, and each page can be placed in **any free frame** anywhere in physical memory.

**It can run only if the total free physical memory (contiguous or not) plus available backing store (swap) is sufficient.** With just 3 MB of physical frames free, all 5 MB cannot reside at once, but with **virtual memory / demand paging** the program *can* still execute: only the currently needed pages are kept in the 3 MB of frames while the rest stay on disk and are paged in on demand. Without virtual memory (pure paging with no swapping), 5 MB of frames would be required, so it could not fully reside — but the contiguity of the 3 MB is **not** the limiting factor.

---

#### Q.5 A system has 3 processes and 5 resources. Each process holds 1 and needs 2 more. Will deadlock occur? Justify using the safe-state concept.
**Answer:**  
- Total resource instances = 5.
- Currently allocated = 3 (one per process).
- **Available = 5 − 3 = 2.**
- Each process needs **2 more** to complete.

**Safe-state analysis:** The 2 available instances exactly satisfy the remaining need of **one** process. Give both to, say, P1 → P1 completes and releases all its resources (1 held + 2 just acquired = 3) → **Available becomes 3**. Now P2 needs 2, gets them, completes, releases → Available grows again, and P3 completes similarly.

A **safe sequence** ⟨P1, P2, P3⟩ exists, so the system is in a **safe state** and **deadlock will not occur**. *(It is the special case where total resources* $\ge$ $\sum(\text{max need}_i) - n + 1 = 3(3)-3+1 = 7$*? Here 5 < 7, yet because needs are only 2 each and 2 are free, one process can always proceed — no circular wait forms.)*

---

#### Q.6 Disk requests 40, 180, 10, 150, 90, 110, head at 100. Calculate total head movement using SCAN.
**Solution:** *(Assumption: disk has 200 cylinders (0–199) and the head is moving toward higher-numbered cylinders.)*

Sorted requests: 10, 40, 90, **(100 = head)**, 110, 150, 180.

**SCAN service order from 100 (moving up):** 110 → 150 → 180 → **199 (end)** → 90 → 40 → 10.

$$
\text{Total} = (199 - 100) + (199 - 10) = 99 + 189 = \mathbf{288\ \text{cylinders}}
$$

*(If LOOK is assumed instead — reversing at the last request 180 rather than the disk end — the total would be* $(180-100)+(180-10)=80+170=250$ *cylinders.)*

---

#### Q.7 In a multi-user system, how can file security and user authentication prevent unauthorized access to sensitive logs?
**Answer:**  
A multi-user system protects sensitive logs through layered controls:

1. **User Authentication:** Each user proves identity via passwords, biometrics, OTP, or multi-factor authentication before gaining access, ensuring only legitimate users log in.
2. **Authorization & Access Control:** **Access Control Lists (ACLs)** or permission bits (owner/group/others — read, write, execute) restrict log files so only authorized accounts (e.g., `root`/administrators) can read or modify them.
3. **Principle of Least Privilege:** Normal users get no permissions on system logs; only auditors/admins are granted read access.
4. **Encryption:** Sensitive logs are encrypted at rest so even physical access does not reveal contents.
5. **Auditing & Integrity:** Append-only logging and tamper-evident hashes/digital signatures detect unauthorized modification.

Together, authentication answers "who are you?" and authorization answers "what may you do?", preventing unauthorized access to logs.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Five processes P1–P5 arrive at time 0 with bursts P1=6, P2=8, P3=7, P4=3, P5=4 ms. Using non-preemptive SJF, calculate (a) average waiting time, (b) average turnaround time.
**Solution:** Non-preemptive SJF services the shortest burst first. Order: **P4(3) → P5(4) → P1(6) → P3(7) → P2(8)**.

**Gantt chart:**

```text
| P4 | P5 | P1 | P3 | P2 |
0    3    7   13   20   28
```

| Process | Burst | Completion | Turnaround (= CT) | Waiting (= TAT − Burst) |
| :---: | :---: | :---: | :---: | :---: |
| P4 | 3 | 3 | 3 | 0 |
| P5 | 4 | 7 | 7 | 3 |
| P1 | 6 | 13 | 13 | 7 |
| P3 | 7 | 20 | 20 | 13 |
| P2 | 8 | 28 | 28 | 20 |

$$
\text{Average Waiting Time} = \frac{0 + 3 + 7 + 13 + 20}{5} = \frac{43}{5} = \mathbf{8.6\ \text{ms}}
$$

$$
\text{Average Turnaround Time} = \frac{3 + 7 + 13 + 20 + 28}{5} = \frac{71}{5} = \mathbf{14.2\ \text{ms}}
$$

---

#### Q.2 Page reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2 with 3 frames — number of page faults using LRU.
**Solution:** LRU replaces the page **least recently used**.

| Ref | Frame 1 | Frame 2 | Frame 3 | Fault? |
| :-: | :-: | :-: | :-: | :-: |
| 7 | 7 | – | – | Fault |
| 0 | 7 | 0 | – | Fault |
| 1 | 7 | 0 | 1 | Fault |
| 2 | 2 | 0 | 1 | Fault (evict 7) |
| 0 | 2 | 0 | 1 | Hit |
| 3 | 2 | 0 | 3 | Fault (evict 1) |
| 0 | 2 | 0 | 3 | Hit |
| 4 | 4 | 0 | 3 | Fault (evict 2) |
| 2 | 4 | 0 | 2 | Fault (evict 3) |
| 3 | 4 | 3 | 2 | Fault (evict 0) |
| 0 | 0 | 3 | 2 | Fault (evict 4) |
| 3 | 0 | 3 | 2 | Hit |
| 2 | 0 | 3 | 2 | Hit |

Hits = 4, Faults = 9.

**Total page faults = 9** (out of 13 references).

---

#### Q.3 System with 3 processes, 4 resource types; Available = (3,2,2,1); Max: P1=3221, P2=2111, P3=3221; Allocation: P1=1000, P2=1100, P3=1110. Is the system in a safe state? Justify using Banker's Algorithm.
**Solution:**

**Step 1 — Compute Need = Max − Allocation:**

| Process | Max | Allocation | Need |
| :---: | :---: | :---: | :---: |
| P1 | 3 2 2 1 | 1 0 0 0 | **2 2 2 1** |
| P2 | 2 1 1 1 | 1 1 0 0 | **1 0 1 1** |
| P3 | 3 2 2 1 | 1 1 1 0 | **2 1 1 1** |

**Available (Work) = (3, 2, 2, 1).**

**Step 2 — Safety (safe-sequence) search:**

1. **P1:** Need (2,2,2,1) ≤ Work (3,2,2,1)? **Yes.** Work = Work + Alloc(P1) = (3,2,2,1) + (1,0,0,0) = **(4,2,2,1)**. Finish[P1] = true.
2. **P2:** Need (1,0,1,1) ≤ Work (4,2,2,1)? **Yes.** Work = (4,2,2,1) + (1,1,0,0) = **(5,3,2,1)**. Finish[P2] = true.
3. **P3:** Need (2,1,1,1) ≤ Work (5,3,2,1)? **Yes.** Work = (5,3,2,1) + (1,1,1,0) = **(6,4,3,1)**. Finish[P3] = true.

**Step 3 — Conclusion:** All processes finish, so a **safe sequence** exists:

$$
\langle\, P1,\ P2,\ P3 \,\rangle
$$

**The system is in a SAFE state** — no deadlock will occur.

---

#### Q.4 Access matrix — User1: FileA=R,W, FileB=R, FileC=—; User2: FileA=—, FileB=R,W, FileC=R; User3: FileA=R, FileB=—, FileC=W. (a) Can User2 delete File A? (b) How to allow User1 to write to File C?
**Answer:**

The access matrix:

| | FileA | FileB | FileC |
| :---: | :---: | :---: | :---: |
| **User1** | R, W | R | — |
| **User2** | — | R, W | R |
| **User3** | R | — | W |

**(a) Can User2 delete File A?**  
**No.** User2's entry for FileA is empty (—), meaning User2 has **no access rights** on FileA at all — not even read. Deletion requires an explicit **delete/own** right, which User2 does not possess. Therefore User2 cannot delete FileA.

**(b) Allowing User1 to write to File C:**  
Currently `[User1, FileC] = —`. To grant write access, the **owner of FileC** (or a subject holding the `owner`/`control` right on FileC — here User3 holds write and would need owner right) must add the **W** right to that cell:

$$
[\,\text{User1},\ \text{FileC}\,] : -- \longrightarrow \mathbf{W}
$$

This is done via a **copy/transfer of the write right** or an administrative change to the access matrix, after which User1 can write to FileC.

---

#### Q.5 Design a hierarchical directory structure for a university campus server. Include security and access rules.
**Answer:**  
A **hierarchical (tree-structured) directory** organizes files top-down from a root, grouping by function and user. A suitable layout:

```text
/campus
├── /academics
│   ├── /departments
│   │   ├── /CSE   (course material, results)
│   │   ├── /ECE
│   │   └── /ME
│   └── /examinations   (question papers, marks)
├── /administration
│   ├── /finance        (fees, payroll)
│   └── /hr             (staff records)
├── /users
│   ├── /faculty/<name>
│   └── /students/<roll_no>
└── /public             (notices, timetables)
```

**Security & access rules:**

1. **Root (`/campus`):** writable only by the **system administrator**; read-only traversal for others.
2. **`/users/students/<roll_no>`:** each student is **owner** (read/write/execute) of their own home directory; other students have **no access**; faculty of their department get read access.
3. **`/administration/finance` & `/hr`:** restricted to admin staff (read/write); faculty and students denied — enforced via ACLs and the principle of least privilege.
4. **`/academics/examinations`:** write access only to authorized faculty/exam-cell; students get **no access** until results are published to `/public`.
5. **`/public`:** **read-only** for all authenticated users; writable only by administrators.
6. **General policy:** mandatory **user authentication** at login, group-based permissions (faculty, student, admin groups), encryption of sensitive directories (finance, HR), and audit logging of all accesses.

---

## Paper 3: B.Tech. V-Sem (Main/Back) Exam 2024 (`5E1753`)

- **Course / Subject:** `5AID4-03` Operating System (`CS, IT, AID, CAI, CDS, CIT, CCS`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is Kernel?
**Answer:**  
The **kernel** is the central core of an operating system that runs in privileged mode and manages CPU scheduling, memory, device I/O, and system calls, acting as the bridge between applications and hardware.

---

#### Q.2 What do you mean by system call?
**Answer:**  
A **system call** is the programmatic interface through which a user program requests a service (e.g., file I/O, process creation) from the operating system kernel, causing a controlled switch from user mode to kernel mode.

---

#### Q.3 What is a process control block?
**Answer:**  
A **Process Control Block (PCB)** is the OS data structure that stores all information about a process: PID, process state, program counter, CPU registers, scheduling and memory-management data, and accounting/I/O information.

---

#### Q.4 Define effective access time.
**Answer:**  
**Effective Access Time (EAT)** in demand paging is the average memory-access time accounting for page faults:

$$
\text{EAT} = (1 - p)\times m_a + p \times (\text{page-fault service time})
$$

where $p$ is the page-fault rate and $m_a$ is memory-access time.

---

#### Q.5 Name any five page replacement algorithms.
**Answer:**  
(1) **FIFO** (First-In-First-Out), (2) **Optimal (OPT/MIN)**, (3) **LRU** (Least Recently Used), (4) **LFU** (Least Frequently Used), and (5) **Second-Chance / Clock** algorithm.

---

#### Q.6 What are the various file operations?
**Answer:**  
The basic file operations are: **Create, Open, Read, Write, Reposition (seek), Delete, Truncate,** and **Close** — these are provided by the OS through system calls.

---

#### Q.7 What are safe and unsafe states in a deadlock?
**Answer:**  
A **safe state** is one in which there exists a sequence of process executions (a safe sequence) that lets every process complete without deadlock. An **unsafe state** has no such guarantee and may lead to deadlock.

---

#### Q.8 Define deadlock prevention.
**Answer:**  
**Deadlock prevention** is a strategy that ensures deadlock can never occur by structurally **negating at least one** of the four necessary conditions (mutual exclusion, hold-and-wait, no-preemption, circular-wait).

---

#### Q.9 What is the main function of the Memory Management Unit (MMU)?
**Answer:**  
The **MMU** is the hardware that performs run-time **translation of logical (virtual) addresses to physical addresses**, typically using page tables / relocation registers, and enforces memory protection.

---

#### Q.10 What is the importance of disk scheduling in an operating system?
**Answer:**  
**Disk scheduling** orders pending disk I/O requests to minimize **seek time and rotational latency**, thereby improving disk throughput, reducing average response time, and ensuring fair access among processes.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Differentiate among multiprogramming, multiprocessing and multitasking.
**Answer:**

| Feature | Multiprogramming | Multiprocessing | Multitasking |
| :--- | :--- | :--- | :--- |
| **Idea** | Keep several jobs in memory; CPU switches on I/O wait. | Two or more **CPUs** execute processes truly in parallel. | One CPU rapidly switches among tasks via time-sharing. |
| **CPUs** | Single CPU. | Multiple CPUs/cores. | Single CPU (usually). |
| **Goal** | Maximize CPU utilization. | Increase throughput & reliability. | Give interactive users fast response. |
| **Switching** | On I/O or completion. | Real parallel execution. | Time-slice (quantum) based. |

---

#### Q.2 State the differences between logical and physical address space.
**Answer:**

| Logical (Virtual) Address | Physical Address |
| :--- | :--- |
| Generated by the CPU during program execution. | Actual address in main memory (RAM) hardware. |
| Also called **virtual address**. | Also called **real address**. |
| The set of all logical addresses = **logical address space**. | The set of all physical addresses = **physical address space**. |
| User programs deal with logical addresses. | Loaded by the memory unit; never seen directly by the user. |
| Mapped to physical address by the **MMU**. | Result of MMU translation of a logical address. |

---

#### Q.3 What do you mean by a Deadlock? Explain Banker's algorithm with an example.
**Answer:**  
A **deadlock** is a situation where a set of processes are blocked permanently, each holding a resource and waiting for a resource held by another in the set.

**Banker's Algorithm** is a deadlock-**avoidance** algorithm. Before granting a resource request, it checks whether the resulting state is **safe** (a safe sequence exists). It uses **Available**, **Max**, **Allocation**, and **Need = Max − Allocation** matrices.

**Example** — 3 processes, single resource type with 10 instances:

| Process | Max | Allocation | Need |
| :---: | :---: | :---: | :---: |
| P0 | 7 | 3 | 4 |
| P1 | 4 | 2 | 2 |
| P2 | 9 | 2 | 7 |

Allocated = 7, **Available = 10 − 7 = 3.**

**Safety check:**
- P1 Need 2 ≤ 3 → run P1, release 2+2 → Available = 3 + 2 = 5.
- P0 Need 4 ≤ 5 → run P0, release 3+... → Available = 5 + 3 = 8.
- P2 Need 7 ≤ 8 → run P2.

Safe sequence ⟨P1, P0, P2⟩ exists → the state is **safe**, so requests leading to it are granted.

---

#### Q.4 What is a Directory? What are UFD and MFD? State the operations that can be performed on a directory.
**Answer:**  
A **directory** is a symbol-table-like structure that maps file names to their file-control information (location, attributes). It organizes and keeps track of files on a volume.

- **UFD (User File Directory):** a **per-user** directory containing only that user's files, keeping each user's names private and avoiding naming conflicts.
- **MFD (Master File Directory):** the **top-level** directory that indexes every user's UFD; it is searched by user name to locate the correct UFD.

This forms the **two-level directory** structure (MFD → UFDs → files).

**Directory operations:** Search for a file, Create a file, Delete a file, List a directory, Rename a file, and Traverse the file system.

---

#### Q.5 What is a race condition? Illustrate with an example why a race condition is considered bad design.
**Answer:**  
A **race condition** occurs when two or more processes/threads access shared data concurrently and the final result depends on the **unpredictable order (timing)** of their execution.

**Example:** Two threads increment a shared counter `x = 0` with `x = x + 1` (steps: read, add, write):

```text
T1: read x (0)
T2: read x (0)
T1: add → 1 ; write x (1)
T2: add → 1 ; write x (1)
```

Expected result = 2, but the observed result = **1**; one update is lost.

**Why it is bad design:** The outcome is **non-deterministic** — the program may "work" in testing and fail randomly in production, corrupting shared data (bank balances, counters). Such bugs are extremely hard to reproduce and debug. Correct design must use **synchronization** (locks, semaphores) to make critical sections mutually exclusive.

---

#### Q.6 Three page frames initially empty. For 1,2,3,4,2,1,5,3,2,4,6, calculate page faults using Optimal.
**Solution:** The **Optimal** algorithm replaces the page that will not be used for the **longest time** in the future.

| Ref | Frame 1 | Frame 2 | Frame 3 | Fault? | Victim choice |
| :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | – | – | Fault | – |
| 2 | 1 | 2 | – | Fault | – |
| 3 | 1 | 2 | 3 | Fault | – |
| 4 | 1 | 2 | 4 | Fault | evict 3 (used latest) |
| 2 | 1 | 2 | 4 | Hit | – |
| 1 | 1 | 2 | 4 | Hit | – |
| 5 | 5 | 2 | 4 | Fault | evict 1 (never used again) |
| 3 | 5 | 2 | 3 | Fault | evict 4 (used latest) |
| 2 | 5 | 2 | 3 | Hit | – |
| 4 | 4 | 2 | 3 | Fault | evict 5 (never used again) |
| 6 | 6 | 2 | 3 | Fault | evict 4 (never used again) |

Hits = 3, Faults = 7.

**Total page faults = 7** (out of 11 references).

---

#### Q.7 Explain the performance of demand paging with necessary examples.
**Answer:**  
The performance of demand paging is measured by **Effective Access Time (EAT)**. Let $m_a$ = memory-access time, $p$ = page-fault rate ($0 \le p \le 1$), and $t_{pf}$ = page-fault service time (disk access + swap). Then:

$$
\text{EAT} = (1 - p)\times m_a + p \times t_{pf}
$$

**Example:** Let memory-access time $m_a = 200$ ns and page-fault service time $t_{pf} = 8\,\text{ms} = 8{,}000{,}000$ ns.

- If $p = 0$ (no faults): EAT = 200 ns.
- If $p = 0.001$ (1 fault per 1000 accesses):

$$
\text{EAT} = (0.999)(200) + (0.001)(8{,}000{,}000) = 199.8 + 8000 = 8199.8\ \text{ns}
$$

This is a **40× slowdown** from one fault in a thousand accesses — showing that demand paging performance is **extremely sensitive to the page-fault rate**. To keep slowdown under 10%, $p$ must be kept below roughly $2.5 \times 10^{-6}$. Hence good locality of reference and effective page-replacement algorithms are essential.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 (a) Describe the actions taken by the Kernel to context-switch between processes. (b) For P1(8,prio4), P2(6,1), P3(1,2), P4(9,2), P5(3,3) (arrive at 0), compute average waiting & turnaround time using FCFS, SJF, and RR (quantum = 2).
**Solution:**

**(a) Kernel actions during a context switch:**
1. The kernel is entered via an interrupt, trap, or system call.
2. **Save the state** of the currently running process (program counter, CPU registers, stack pointer) into its **PCB**.
3. Update the process's PCB state (e.g., Running → Ready/Blocked) and move it to the appropriate queue.
4. Invoke the **scheduler** to select the next process from the ready queue.
5. **Load the saved state** (registers, PC) of the selected process from its PCB.
6. Switch memory context (update MMU/page-table base register, flush TLB if required).
7. Resume execution of the new process in user mode. *(Context switch is pure overhead — no useful work is done during it.)*

**(b)** Bursts: P1=8, P2=6, P3=1, P4=9, P5=3. All arrive at t = 0. Order as listed for FCFS/RR.

**(i) FCFS** — order P1, P2, P3, P4, P5:

```text
| P1 | P2 | P3 | P4 | P5 |
0    8   14   15   24   27
```

| Process | Burst | Completion | TAT | WT |
| :---: | :---: | :---: | :---: | :---: |
| P1 | 8 | 8 | 8 | 0 |
| P2 | 6 | 14 | 14 | 8 |
| P3 | 1 | 15 | 15 | 14 |
| P4 | 9 | 24 | 24 | 15 |
| P5 | 3 | 27 | 27 | 24 |

$$
\text{Avg WT} = \frac{0+8+14+15+24}{5} = \frac{61}{5} = \mathbf{12.2\ \text{ms}}, \quad
\text{Avg TAT} = \frac{8+14+15+24+27}{5} = \frac{88}{5} = \mathbf{17.6\ \text{ms}}
$$

**(ii) SJF (non-preemptive)** — order P3(1), P5(3), P2(6), P1(8), P4(9):

```text
| P3 | P5 | P2 | P1 | P4 |
0    1    4   10   18   27
```

| Process | Burst | Completion | TAT | WT |
| :---: | :---: | :---: | :---: | :---: |
| P3 | 1 | 1 | 1 | 0 |
| P5 | 3 | 4 | 4 | 1 |
| P2 | 6 | 10 | 10 | 4 |
| P1 | 8 | 18 | 18 | 10 |
| P4 | 9 | 27 | 27 | 18 |

$$
\text{Avg WT} = \frac{0+1+4+10+18}{5} = \frac{33}{5} = \mathbf{6.6\ \text{ms}}, \quad
\text{Avg TAT} = \frac{1+4+10+18+27}{5} = \frac{60}{5} = \mathbf{12.0\ \text{ms}}
$$

**(iii) Round Robin (quantum = 2)** — order P1, P2, P3, P4, P5:

```text
|P1|P2|P3|P4|P5|P1|P2|P4|P5|P1|P2|P4|P1|P4|P4|
0  2  4  5  7  9 11 13 15 16 18 20 22 24 26 27
```

| Process | Burst | Completion | TAT | WT (=TAT−Burst) |
| :---: | :---: | :---: | :---: | :---: |
| P1 | 8 | 24 | 24 | 16 |
| P2 | 6 | 20 | 20 | 14 |
| P3 | 1 | 5 | 5 | 4 |
| P4 | 9 | 27 | 27 | 18 |
| P5 | 3 | 16 | 16 | 13 |

$$
\text{Avg WT} = \frac{16+14+4+18+13}{5} = \frac{65}{5} = \mathbf{13.0\ \text{ms}}, \quad
\text{Avg TAT} = \frac{24+20+5+27+16}{5} = \frac{92}{5} = \mathbf{18.4\ \text{ms}}
$$

**Summary:** SJF gives the lowest averages; RR gives the highest here but ensures fairness/responsiveness.

---

#### Q.2 What is the Fork system call? What will be the output of the code, and justify it (how many times "1" is printed).
**Code:**

```text
#include<stdio.h>
#include<unistd.h>
int main() {
    if (fork() || fork())
        fork();
    printf("1");
    return 0;
}
```

**Answer:**  
The **`fork()`** system call creates a new child process that is a duplicate of the parent. It returns the **child's PID (> 0)** to the parent, **0** to the child, and **−1** on failure. `printf("1")` is executed by **every** process that reaches it, so we must count the processes.

**Process analysis** (short-circuit `||` — the second operand is evaluated only when the first is `0`/false):

Let the first fork be **F1**, the second (right of `||`) be **F2**, and the if-body fork be **F3**.

1. **Parent A:** F1 returns > 0 (true) → `||` short-circuits (true) → executes **F3**, creating child **D**. → A and D proceed to `printf`.
2. **Child B** (from F1): F1 returns 0 (false) → evaluates **F2**, creating child **C**.
   - **In B:** F2 returns > 0 (true) → condition true → executes **F3**, creating child **E**. → B and E proceed to `printf`.
   - **Child C** (from F2): F2 returns 0 (false) → condition `(0 || 0)` is false → F3 **not** executed. → C proceeds to `printf`.

**Processes reaching `printf`:** A, D, B, E, C = **5 processes.**

**Process tree:**

```text
        A
       / \
     F1   F3
     /      \
    B        D
   / \
  F2  F3
  |    \
  C     E
```

**"1" is printed 5 times** (one per process). *(Note: depending on buffering and scheduling the characters may appear interleaved, but the total count is 5.)*

---

#### Q.3 Disk 0–4999, head at 143, previous request 125 (moving toward higher cylinders). Queue: 86, 1470, 913, 1774, 948, 1509, 1022, 1750, 130. Compute total arm movement for (i) FCFS, (ii) SSTF, (iii) SCAN.
**Solution:** *(Since the previous request was 125 < 143, the head is moving toward higher cylinders; for SCAN it travels up to the disk end, cylinder 4999.)*

**(i) FCFS** — service in request order starting at 143:

| Move | Distance |
| :--- | :---: |
| 143→86 | 57 |
| 86→1470 | 1384 |
| 1470→913 | 557 |
| 913→1774 | 861 |
| 1774→948 | 826 |
| 948→1509 | 561 |
| 1509→1022 | 487 |
| 1022→1750 | 728 |
| 1750→130 | 1620 |

**Total arm movement (FCFS) = 7081 cylinders.**

**(ii) SSTF** — always service the closest request next (start 143):

| Step | Move | Distance |
| :---: | :--- | :---: |
| 1 | 143→130 | 13 |
| 2 | 130→86 | 44 |
| 3 | 86→913 | 827 |
| 4 | 913→948 | 35 |
| 5 | 948→1022 | 74 |
| 6 | 1022→1470 | 448 |
| 7 | 1470→1509 | 39 |
| 8 | 1509→1750 | 241 |
| 9 | 1750→1774 | 24 |

$$
\text{Total} = 13+44+827+35+74+448+39+241+24 = \mathbf{1745\ \text{cylinders}}
$$

**(iii) SCAN** — from 143 moving up (service 913, 948, 1022, 1470, 1509, 1750, 1774), continue to end 4999, reverse and service 130, 86:

$$
\text{Total} = (4999 - 143) + (4999 - 86) = 4856 + 4913 = \mathbf{9769\ \text{cylinders}}
$$

*(If LOOK were assumed — reversing at the last request 1774 instead of 4999 — the total would be* $(1774-143)+(1774-86) = 1631+1688 = 3319$ *cylinders.)*

---

#### Q.4 (a) What is Virtual Memory? How does it differ from cache memory and secondary memory? Discuss its benefits. [6] (b) Discuss the indexed file allocation method with a proper example. [4]
**Answer:**

**(a) Virtual Memory [6]**  
**Virtual memory** is a memory-management technique that gives a program the illusion of a very large (even larger-than-physical) contiguous main memory by keeping only the actively used pages in RAM and the rest on disk (swap), paging them in on demand.

**Differences:**

| Aspect | Virtual Memory | Cache Memory | Secondary Memory |
| :--- | :--- | :--- | :--- |
| **Purpose** | Extend usable address space beyond RAM. | Speed up CPU access to frequently used data. | Permanent bulk storage. |
| **Location** | Logical concept over RAM + disk. | Small, very fast SRAM near CPU. | Disk/SSD, slow but large. |
| **Managed by** | OS (paging/segmentation). | Hardware. | OS file system. |
| **Volatility** | Backing store is non-volatile. | Volatile. | Non-volatile. |

**Benefits:** (1) programs larger than physical memory can run; (2) higher degree of multiprogramming (more processes fit); (3) process isolation and protection; (4) less I/O needed to load/swap programs; (5) efficient process creation (copy-on-write).

**(b) Indexed File Allocation [4]**  
In **indexed allocation**, each file has its own **index block** that holds the list of all disk-block addresses belonging to the file. The directory entry points to this index block; the $i$-th entry of the index block gives the $i$-th data block of the file.

**Example:** File *report* has index block **19**, which contains pointers → {9, 16, 1, 10, 25}. These are the data blocks of the file in order. To read the 3rd block, the OS looks at index-block entry 3 → block 1.

**Advantages:** supports **direct (random) access**, no external fragmentation. **Disadvantage:** the index block itself consumes space and limits maximum file size (solved via multilevel/linked index blocks, as in UNIX inodes).

---

#### Q.5 Write short notes on: (a) Mobile OS, (b) Real-Time OS, (c) Belady's Anomaly, (d) Principle of locality of reference.
**Answer:**

**(a) Mobile OS:** An operating system designed for smartphones/tablets with constraints of limited power, memory, and touch input. It manages cellular/Wi-Fi connectivity, sensors, and app sandboxing while optimizing battery life. Examples: **Android** (Linux-based, open-source) and **iOS** (Apple, closed-source). Features include power management, app stores, and background-task restrictions.

**(b) Real-Time OS (RTOS):** An OS that guarantees responses within strict **time deadlines**. In a **hard RTOS**, missing a deadline is a system failure (e.g., pacemakers, flight control); in a **soft RTOS**, occasional deadline misses only degrade quality (e.g., video streaming). It uses deterministic, priority-based preemptive scheduling with minimal latency.

**(c) Belady's Anomaly:** A counter-intuitive phenomenon in which **increasing the number of page frames increases the number of page faults** for certain reference strings under the **FIFO** page-replacement algorithm. It shows FIFO is not a "stack algorithm." LRU and Optimal (stack algorithms) do not suffer from it.

**(d) Principle of Locality of Reference:** The tendency of a program to access a relatively small, clustered portion of its address space at any given time. **Temporal locality:** a recently accessed location is likely to be accessed again soon (loops, reused variables). **Spatial locality:** locations near a recently accessed address are likely to be accessed soon (arrays, sequential code). Locality is the foundation that makes caching and demand paging effective.

---
