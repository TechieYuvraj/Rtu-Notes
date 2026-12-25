---
title: "Unit 1: Introduction and History of Operating Systems & Processor Management"
subject: "OS"
semester: 5
year: 3
unitNumber: 1
description: "Complete RTU B.Tech (5IT4-03) Operating System Unit 1 notes: OS History, Structure & Operations, Processes & Threads, Multithreading, CPU Scheduling Algorithms, Inter-Process Communication (IPC), Critical Section, Mutual Exclusion, and Semaphores (wait & signal)."
topics:
  - "OS Introduction, History, Structure & Operations"
  - "Processes, PCB, Threads & Multithreading"
  - "CPU Scheduling & Scheduling Algorithms"
  - "Inter-Process Communication (IPC)"
  - "Critical Section, Mutual Exclusion & Semaphores"
status: "published"
updatedAt: "2026-12-24"
---

## 1. Introduction, History, Structure & Operations of OS

An **Operating System (OS)** is system software that acts as an intermediary between computer hardware and users, functioning as a **resource allocator** (CPU, memory, I/O, files) and a **control program** that ensures safe, efficient execution.

### History & Evolution of Operating Systems
1. **Serial Processing (1940s–50s)**: No OS; programs loaded directly via console/punched cards.
2. **Simple & Spooling Batch Systems**: Jobs grouped into batches to reduce idle CPU time.
3. **Multiprogrammed OS**: Multiple jobs kept in memory simultaneously; when one waits for I/O, CPU switches to another.
4. **Time-Sharing / Multitasking OS**: CPU switches rapidly among interactive users using time slices (e.g., UNIX).
5. **Real-Time (RTOS), Distributed & Mobile OS**: Strict deadline guarantees (hard/soft RTOS), networked nodes, and power-managed mobile platforms (Android/iOS).

### OS Structure & Operations
- **OS Architectures**:
  - **Monolithic**: Entire OS runs in kernel space (fast, e.g., traditional UNIX/Linux).
  - **Layered**: Modular hierarchy where layer $N$ uses only layer $N-1$.
  - **Microkernel**: Minimal kernel (IPC, basic scheduling, memory); drivers/file systems run in user space (high reliability, e.g., QNX, Mach).
  - **Hybrid**: Combines monolithic speed with modular loadable kernel modules (Windows NT, macOS, modern Linux).
- **Dual-Mode Operation**: **User Mode** (mode bit $= 1$) vs **Kernel/Supervisor Mode** (mode bit $= 0$). User programs request privileged OS services via **System Calls** (software interrupts/traps).
- **Processes & Files**: A **process** is a program in execution (active entity with PC, stack, heap, data); a **file** is a named logical collection of related information on secondary storage.

---

## 2. Processes, Threads & Multithreading

### Process States & Process Control Block (PCB)
A process transitions through five states: **New $\to$ Ready $\to$ Running $\to$ Waiting (Blocked) $\to$ Terminated**.
Each process is represented in the kernel by a **PCB** containing: Process ID (PID), Process State, Program Counter (PC), CPU Registers, Scheduling Info, Memory Management Info, and I/O Status.

### Threads & Multithreading
A **thread** is the smallest unit of CPU execution (*lightweight process*) within a process:
- **Shared among threads of the same process**: Code section, data section, heap, open files, signals.
- **Private to each thread**: Thread ID, Program Counter (PC), register set, and **stack**.

| Feature | User-Level Threads (ULT) | Kernel-Level Threads (KLT) |
| :--- | :--- | :--- |
| **Managed By** | User-space thread library (OS unaware) | OS Kernel directly |
| **Context Switch** | Very fast (no kernel mode switch) | Slower (requires kernel mode switch) |
| **Blocking Behavior** | One blocking system call blocks **all** threads | One thread blocking does **not** block others |
| **Multicore Parallelism** | Cannot run on multiple cores simultaneously | True parallel execution across cores |

- **Multithreading Models**: **Many-to-One** (multiple ULTs $\to$ 1 KLT), **One-to-One** (1 ULT $\to$ 1 KLT; used by Linux/Windows), **Many-to-Many** ($M$ ULTs multiplexed onto $N \le M$ KLTs).
- **Benefits**: Responsiveness, resource sharing, economy (cheaper creation/context switch than processes), and multicore scalability.

---

## 3. Process Scheduling & Scheduling Algorithms

### Schedulers & Metrics
- **Long-Term (Job) Scheduler**: Admits jobs from disk into Ready Queue (controls degree of multiprogramming).
- **Short-Term (CPU) Scheduler**: Selects which Ready process gets the CPU next (runs every few milliseconds).
- **Medium-Term Scheduler**: Swaps processes in/out of memory to manage load.
- **Key Metrics**:
  - **Turnaround Time**: $TAT = \text{Completion Time } (CT) - \text{Arrival Time } (AT)$
  - **Waiting Time**: $WT = TAT - \text{Burst Time } (BT)$
  - **Response Time**: Time from arrival to first CPU allocation.

### CPU Scheduling Algorithms
| Algorithm | Mode | Key Mechanism | Pros / Cons |
| :--- | :--- | :--- | :--- |
| **FCFS** | Non-preemptive | Serves in arrival order (FIFO) | Simple; suffers from **Convoy Effect** |
| **SJF / SRTF** | Non-preemptive / Preemptive | Shortest burst / remaining time first | Provably **minimum avg WT**; causes **starvation** of long jobs |
| **Priority** | Both | Highest priority runs first | Flexible; causes starvation (solved by **Aging**) |
| **Round Robin (RR)** | Preemptive | Fixed **time quantum $q$** per turn | Fair, good response time; high overhead if $q$ is too small |
| **MLQ / MLFQ** | Preemptive | Multiple queues (system, interactive, batch) | MLFQ dynamically adjusts priority to prevent starvation |

### Worked Numerical Example
Given 3 processes arriving at $AT = 0$ with Burst Times: $P_1 = 24$, $P_2 = 3$, $P_3 = 3$:
- **FCFS** (Order $P_1, P_2, P_3$): $WT = (0 + 24 + 27)/3 = \mathbf{17.0}$.
- **SJF** (Order $P_2, P_3, P_1$): $WT = (0 + 3 + 6)/3 = \mathbf{3.0}$.
- **Round Robin ($q = 4$)**: Gantt: `P1(0-4), P2(4-7), P3(7-10), P1(10-30)`.
  - $WT(P_1) = 30 - 24 = 6$, $WT(P_2) = 4$, $WT(P_3) = 7 \implies \text{Avg } WT = (6 + 4 + 7)/3 = \mathbf{5.67}$.

---

## 4. Inter-Process Communication (IPC)

Cooperating processes exchange data and synchronize actions using two primary IPC models:
1. **Shared Memory**:
   - A region of memory is mapped into the address space of communicating processes.
   - **Fast** (kernel involved only during setup; subsequent reads/writes are normal memory accesses), but processes must explicitly synchronize (e.g., Producer–Consumer bounded buffer).
2. **Message Passing**:
   - Processes exchange messages via OS kernel primitives `send(msg)` and `receive(msg)`.
   - **No shared memory required** (ideal for distributed systems), easier to synchronize, but slower due to kernel system-call overhead.
   - Variants: **Direct** (naming process) vs **Indirect** (mailboxes/ports); **Synchronous (blocking)** vs **Asynchronous (non-blocking)**.

---

## 5. Critical Section, Mutual Exclusion & Semaphores

When multiple processes/threads concurrently access and modify shared data, the final outcome depends on execution order — a **Race Condition**.
- **Critical Section (CS)**: Code segment where a process accesses shared resources.

### Three Requirements for Critical Section Solution
1. **Mutual Exclusion**: At most **one** process can execute in its CS at any time.
2. **Progress**: If no process is in its CS and some wish to enter, only processes not in their remainder section can decide who enters next, and this selection cannot be postponed indefinitely.
3. **Bounded Waiting**: There must be a finite bound on the number of times other processes are allowed to enter their CS after a process requests entry (prevents starvation).

*(Peterson's Algorithm solves this in software for 2 processes using `flag[2]` and `turn`; modern CPUs use atomic hardware instructions like `TestAndSet` or `CompareAndSwap`.)*

### Semaphores (`wait` and `signal` Procedures)
Proposed by **Edsger Dijkstra**, a **Semaphore ($S$)** is an integer synchronization variable accessed only through two **atomic** operations:

```c
// wait(S) [also called P(S)]
void wait(Semaphore *S) {
    while (S->value <= 0); // Busy wait (or block process in sleep queue)
    S->value--;
}

// signal(S) [also called V(S)]
void signal(Semaphore *S) {
    S->value++;            // Wake up one waiting process if blocked
}
```

- **Binary Semaphore (Mutex)**: $S \in \{0, 1\}$, used for **mutual exclusion** (initialize $S = 1$: `wait(mutex); /* CS */ signal(mutex);`).
- **Counting Semaphore**: $S$ ranges over unrestricted integers, used to control access to **$N$ identical resource instances** (initialize $S = N$).
- **Note**: Replacing busy-waiting (spinlock) with a **waiting queue (`block()` / `wakeup()`)** avoids wasting CPU cycles. Improper ordering of `wait` and `signal` can cause **deadlock**.
