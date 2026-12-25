---
title: "Unit 4: Distributed Shared Memory"
subject: "DS"
semester: 6
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (6IT4-06) Distributed System Unit 4 notes: NUMA, Multiprocessor Cache Coherence, DSM Implementation, Memory Consistency Models, Distributed Computation & Failures, Mutual Exclusion (Lamport, Ricart-Agrawala, Token), Election (Bully, Ring), Deadlock Handling, and Termination Detection."
topics:
  - "NUMA, Cache Coherence & DSM Implementation"
  - "Memory Consistency Models (Strict, Sequential, Causal, Release)"
  - "Models of Distributed Computation, Causality & Failures"
  - "Distributed Mutual Exclusion & Election Algorithms"
  - "Distributed Deadlock Handling & Termination Detection"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 4: Distributed Shared Memory & Distributed Coordination

> **RTU Syllabus (`6IT4-06: Distributed System` - SN 5, 08 Hours):**  
> *Distributed Shared Memory: Non-Uniform Memory Access Architectures, Memory Consistency Models, Multiprocessor Cache Systems, Distributed Shared Memory, Implementation of DSM systems. Models of Distributed Computation: Preliminaries, Causality, Distributed Snapshots, Modelling a Distributed Computation, Failures in a Distributed System, Distributed Mutual Exclusion, Election, Distributed Deadlock handling, Distributed termination detection.*

---

## 1. Distributed Shared Memory (DSM) & Architectures

### 1.1 Non-Uniform Memory Access (NUMA) Architectures
In a **NUMA** multiprocessor, memory is physically distributed across nodes, but all processors share a single physical address space. Accessing **local memory** is significantly faster than accessing **remote memory** over the interconnect.
- **CC-NUMA (Cache-Coherent NUMA):** Hardware maintains cache coherence across nodes (e.g., via directory-based protocols).

### 1.2 Multiprocessor Cache Systems & Coherence
When multiple processors cache the same memory block, writes by one processor must be reflected in others (**Cache Coherence**):
- **Snoopy Protocols (Bus-based):** Caches monitor a shared bus for read/write broadcasts (e.g., **MESI** — Modified, Exclusive, Shared, Invalid). Does not scale beyond ~16–32 CPUs.
- **Directory-Based Protocols (Scalable):** A central/distributed **directory** tracks which nodes cache each block and sends targeted invalidation/update messages.

### 1.3 Distributed Shared Memory (DSM) & Implementation
**DSM** is a software (or hybrid) abstraction that provides a **single shared virtual address space** across a cluster of physically separate memory nodes communicating via message passing.

#### Implementation Approaches
1. **Page-Based DSM (Virtual Memory, e.g., IVY):**
   - Uses the OS **MMU (Memory Management Unit)** and virtual memory page faults.
   - Pages are replicated across nodes for concurrent reads (**Read-Only**).
   - On a write, a page fault triggers **Write-Invalidate** (invalidate all other copies before writing) or **Write-Update** (broadcast new value to all holders).
   - *False Sharing:* Two nodes modifying **different variables** that happen to lie on the **same memory page** cause excessive page ping-ponging.
2. **Shared-Variable / Object-Based DSM (e.g., Munin, Linda Tuple Space):**
   - Shares only explicitly declared variables/objects or associative tuples (`out`, `in`, `rd`), eliminating false sharing.

---

## 2. Memory Consistency Models

A **Memory Consistency Model** is a contract between the programmer and the DSM/memory system specifying the allowed ordering of memory reads and writes across processes.

| Consistency Model | Rule / Guarantee | Strength |
| :--- | :--- | :--- |
| **Strict Consistency** | Every read returns the value of the most recent write in **absolute global time**. | Strongest (impossible in DS) |
| **Sequential Consistency** | All processes see the **same total order** of all memory operations, preserving each process's program order (Lamport). | Strong (expensive) |
| **Causal Consistency** | **Causally related** writes are seen by all processes in the same order; concurrent writes may be seen in different orders. | Medium |
| **PRAM (FIFO) Consistency** | Writes by a **single process** are seen by all others in the order issued; writes from different processes may interleave differently. | Weak |
| **Release Consistency** | Memory updates are propagated only at explicit **`acquire`** and **`release`** synchronization operations. | Weakest (highest performance) |

---

## 3. Models of Distributed Computation & Failures

### 3.1 Preliminaries, Causality & Modeling
- A distributed computation is modeled as a set of processes $\{P_1, \dots, P_n\}$ communicating over asynchronous channels.
- Events are partially ordered by **Lamport's Happened-Before relation ($\to$)** (causality), visualized via **Space-Time Diagrams** and captured consistently via **Distributed Snapshots** (Chandy-Lamport).

### 3.2 Failures in a Distributed System
1. **Crash / Fail-Stop:** Process halts and never recovers (fail-stop = others can reliably detect the crash).
2. **Omission Failure:** Send-omission or receive-omission (messages dropped).
3. **Timing Failure:** Response arrives outside specified time bounds (synchronous systems).
4. **Byzantine (Arbitrary) Failure:** Process deviates arbitrarily from the protocol, sending forged or conflicting messages.

---

## 4. Distributed Mutual Exclusion

Ensures at most **one process** executes in its **Critical Section (CS)** at any time (**Safety**), without deadlock/starvation (**Liveness**).

### 4.1 Key Algorithms
1. **Centralized Coordinator:** Process sends `REQUEST` to Coordinator, waits for `GRANT`, enters CS, sends `RELEASE`. Simple ($3$ messages/CS), but Coordinator is a single point of failure.
2. **Lamport's Algorithm (Non-Token):** Process broadcasts `(REQUEST, timestamp)` to all $N-1$ nodes, waits for `REPLY` from all, and enters CS when its request is at the head of its queue. Sends `RELEASE` to all on exit. (**$3(N-1)$ messages/CS**).
3. **Ricart-Agrawala Algorithm (Optimized Non-Token):** Eliminates `RELEASE` messages by deferring `REPLY`s! If a node is in CS or has a pending request with a smaller `(timestamp, pid)`, it defers replying until it exits CS. (**$2(N-1)$ messages/CS**).
4. **Maekawa's Algorithm (Quorum/Voting):** Process only requests permission from a voting subset $R_i$ of size $\approx \sqrt{N}$ where every pair of subsets intersects ($R_i \cap R_j \neq \emptyset$). (**$3\sqrt{N}$ to $5\sqrt{N}$ messages/CS**).
5. **Token-Based (Suzuki-Kasami / Token Ring):** A unique **Token** circulates or is requested on demand; only the token holder enters CS. (**$0$ to $N$ messages/CS**).

| Algorithm | Messages per CS | Synchronization Delay | Single Point of Failure? |
| :--- | :---: | :---: | :---: |
| **Centralized** | $3$ | $2T$ | Yes (Coordinator) |
| **Lamport** | $3(N-1)$ | $2T$ | No (any crash blocks) |
| **Ricart-Agrawala** | $2(N-1)$ | $2T$ | No (any crash blocks) |
| **Maekawa** | $3\sqrt{N}$–$5\sqrt{N}$ | $2T$ | No (deadlock-prone without care) |
| **Suzuki-Kasami (Token)** | $0$ or $N$ | $0$ or $2T$ | Token loss |

---

## 5. Leader Election Algorithms

Used to elect a single coordinator among $N$ processes (assuming each process has a unique ID):

### 5.1 Bully Algorithm
When process $P$ notices the coordinator has crashed, it starts an election:
1. $P$ sends `ELECTION` to all processes with **higher IDs**.
2. If no one responds within timeout $T$, $P$ wins and broadcasts `COORDINATOR` to all.
3. If a higher-ID process responds with `OK`, $P$ yields and that higher process starts its own election.
- **Complexity:** $O(N^2)$ messages in the worst case (when lowest-ID node initiates).

### 5.2 Ring Algorithm (Chang-Roberts)
Processes are arranged in a logical ring:
1. Initiator $P$ sends `ELECTION(P)` to its clockwise successor.
2. Each alive node appends its ID (or forwards $\max$) around the ring.
3. When the message returns to $P$, the **highest ID** in the list is chosen as coordinator, and a `COORDINATOR(winner)` message circulates once to inform everyone.
- **Complexity:** $2N$ messages (if single initiator).

---

## 6. Distributed Deadlock Handling & Termination Detection

### 6.1 Distributed Deadlock Handling
Occurs when a cycle of processes waits for resources/messages held by each other across different nodes (**Wait-For Graph — WFG** contains a global cycle).
- **Deadlock Prevention (Timestamp-based):**
  - *Wait-Die (Non-preemptive):* Older process waits for younger; younger requesting older **dies** (aborts).
  - *Wound-Wait (Preemptive):* Older process **wounds** (aborts) younger; younger waits for older.
- **Deadlock Detection (Chandy-Misra-Haas Edge-Chasing Algorithm):**
  - A blocked process sends a **Probe `(i, j, k)`** (`i` = initiator, `j` = sender, `k` = receiver) along outgoing edges of the WFG.
  - If a probe returns to its initiator (`k == i`), a **deadlock cycle is detected**!

### 6.2 Distributed Termination Detection
Determines when a distributed computation has finished (all processes are **passive/idle** AND **no messages are in transit**):
- **Dijkstra-Scholten Algorithm (Diffusing Computations):** Builds a dynamic spanning tree rooted at the initiator. Processes track a deficit counter of unacknowledged computation messages and send `SIGNAL` (ack) back to their parent only when they become passive and their deficit reaches $0$. Termination occurs when the root becomes passive with deficit $0$.
- **Huang's Weight-Throwing Algorithm:** Initiator starts with total weight $W = 1$. Whenever an active process sends a message or spawns work, it splits its weight ($w \to w_1 + w_2$). Upon becoming idle, a process returns its weight to the coordinator. Computation terminates when the coordinator's collected weight equals **$1$**.

---

## 7. RTU Exam Practice Questions

1. **Medium Answer:** Explain **NUMA** architecture and **Distributed Shared Memory (DSM)**. What is **False Sharing** and how is it mitigated?
2. **Long Answer:** Compare **Strict, Sequential, Causal, PRAM, and Release** memory consistency models.
3. **Long Answer:** Explain **Lamport's** and **Ricart-Agrawala's** distributed mutual exclusion algorithms with message complexity.
4. **Medium Answer:** Trace the **Bully** and **Ring** leader election algorithms for 5 processes when the coordinator fails.
5. **Long Answer:** Explain **Chandy-Misra-Haas** distributed deadlock detection and **Huang's / Dijkstra-Scholten** termination detection algorithms.
