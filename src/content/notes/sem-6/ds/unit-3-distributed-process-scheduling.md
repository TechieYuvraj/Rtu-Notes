---
title: "Unit 3: Distributed Process Scheduling"
subject: "DS"
semester: 6
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (6IT4-06) Distributed System Unit 3 notes: Distributed Process Scheduling (Performance Model, Static Scheduling, Dynamic Load Sharing/Balancing, Process Migration), DFS Design, Concurrency Control & Replication, and Case Studies (NFS, GPFS, Windows SMB/DFS, AFS, Coda)."
topics:
  - "System Performance Model & Static Process Scheduling"
  - "Dynamic Load Sharing, Balancing & Process Migration"
  - "Distributed File Systems (Transparencies, Design & Caching)"
  - "Transaction Service, Concurrency Control & Replication"
  - "DFS Case Studies: NFS, GPFS, Windows SMB, AFS & Coda"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 3: Distributed Process Scheduling & Distributed File Systems

> **RTU Syllabus (`6IT4-06: Distributed System` - SN 4, 08 Hours):**  
> *Distributed Process Scheduling: A System Performance Model, Static Process Scheduling with Communication, Dynamic Load Sharing and Balancing, Distributed Process Implementation. Distributed File Systems: Transparencies and Characteristics of DFS, DFS Design and implementation, Transaction Service and Concurrency Control, Data and File Replication. Case studies: Sun network file systems, General Parallel file System and Window's file systems. Andrew and Coda File Systems.*

---

## 1. Distributed Process Scheduling

### 1.1 A System Performance Model
A distributed scheduler assigns processes to nodes to optimize system performance:
- **Metrics:** **Response Time** (submission to first output), **Turnaround Time** (completion - arrival), **Throughput** (jobs/sec), **CPU Utilization**, and **Communication Overhead**.
- **Load Index:** Measures node workload — typically CPU run-queue length, memory pressure, and I/O wait.
- **Queuing Model Intuition:** If arrival rate is $\lambda$ and service rate is $\mu$ ($\rho = \lambda / \mu < 1$), mean response time is $W = \frac{1}{\mu - \lambda}$. Moving jobs from overloaded nodes ($\rho \to 1$) to idle nodes ($\rho \approx 0$) drastically reduces average response time.

### 1.2 Static Process Scheduling with Communication
Assumes task execution times, precedence constraints, and inter-task communication costs are **known in advance** (compile/launch time):
- **Objective:** Minimize total completion time (**makespan**) = Computation Cost + Inter-Node Communication Cost.
- **Graph-Based (Stone's Max-Flow / Min-Cut):** Models modules as nodes, edge weights as IPC costs, and edges to processor terminals as execution costs. Finding a **minimum cut** partitions modules across processors to minimize total execution + communication cost.
- **List Scheduling / Critical Path:** Prioritizes tasks on the longest path in the task DAG and assigns them to minimize earliest finish time.

### 1.3 Dynamic Load Sharing and Balancing
Makes scheduling decisions at **runtime** based on current system load:
- **Load Sharing:** Ensures no node sits idle while another node has queued tasks (coarse-grained).
- **Load Balancing:** Actively strives to **equalize** workload across all nodes (fine-grained).

#### Four Policies of Dynamic Scheduling
1. **Transfer Policy:** Decides *when* a node is eligible to send/receive tasks (using low/high load thresholds $T_{\text{low}}, T_{\text{high}}$).
2. **Selection Policy:** Decides *which* process to transfer (prefer newly arrived, non-preemptive jobs with long remaining runtime and small state).
3. **Location Policy:** Finds a partner node (random, probing $k$ nodes, or shortest-queue).
4. **Information Policy:** When load info is exchanged (*Demand-driven* on threshold crossing, *Periodic*, or *State-change-driven*).

#### Sender-Initiated vs. Receiver-Initiated
- **Sender-Initiated:** Overloaded node searches for an underloaded node. Works best at **light-to-moderate** system loads (at high load, probing wastes network bandwidth).
- **Receiver-Initiated:** Idle/underloaded node polls busy nodes to pull work. Performs better at **high** system loads.
- **Symmetric:** Combines both approaches.

### 1.4 Distributed Process Implementation (Process Migration)
**Process Migration** moves an active process from a source node to a destination node:
1. **Freeze Process** on source node and queue incoming messages.
2. **Transfer Address Space** (code, data, stack):
   - *Eager (Total Copy):* Copy all pages before resuming (simple, high pause time).
   - *Pre-Copy:* Copy pages while process still runs, then stop and copy only dirty pages (low downtime).
   - *Copy-on-Reference (Lazy):* Transfer pages on demand when referenced (leaves residual dependency on source).
3. **Transfer Execution State** (registers, PC, open file descriptors) and **Forward Messages**.
4. **Resume Process** on destination node.

---

## 2. Distributed File Systems (DFS)

A **DFS** allows clients on multiple networked machines to store, access, and share files transparently as if they were on a local disk.

### 2.1 Transparencies & Characteristics
- **Access Transparency:** Same file operations (`open`, `read`, `write`) for local and remote files.
- **Location Transparency:** File pathname does not reveal its physical server location.
- **Mobility / Migration Transparency:** Files can move between servers without changing their names.
- **Performance & Scaling Transparency:** Remains responsive under caching and growing node counts.
- **Fault Tolerance:** Survives client/server crashes without data corruption.

### 2.2 DFS Design & Implementation
- **Three Logical Components:**
  1. **Flat File Service:** Operations on file contents using Unique File Identifiers (UFIDs).
  2. **Directory Service:** Maps human-readable filenames to UFIDs; manages directories.
  3. **Client Module:** Integrates flat file + directory services under a standard OS API (e.g., POSIX/VFS) and manages **client-side caching**.
- **Caching & Consistency:**
  - *Write-Through:* Writes go immediately to server (safe, slower writes).
  - *Delayed-Write (Write-Back):* Writes buffered at client and flushed periodically (fast, risk of data loss on crash).
  - *Write-on-Close:* Changes flushed when file is closed (**session semantics**, used in AFS).
  - *Validation:* Client polling (`stat` check) vs. Server-initiated **Callbacks** (invalidation notices).

---

## 3. Transaction Service, Concurrency Control & Replication

### 3.1 Distributed Transaction Service (2PC)
Ensures **ACID** properties across multiple file/database servers using **Two-Phase Commit (2PC)**:
- **Phase 1 (Voting / Prepare):** Coordinator asks all participants *"Can you commit?"* Participants write logs and reply `VOTE_COMMIT` or `VOTE_ABORT`.
- **Phase 2 (Decision):** If all vote `COMMIT`, coordinator logs `GLOBAL_COMMIT` and sends `COMMIT` to all; otherwise sends `ABORT`.

### 3.2 Concurrency Control
1. **Locking (Two-Phase Locking — 2PL):** Shared (read) and Exclusive (write) locks; growing phase (acquire locks) then shrinking phase (release locks) guarantees serializability.
2. **Timestamp Ordering:** Transactions get unique timestamps; conflicting operations execute strictly in timestamp order.
3. **Optimistic Concurrency Control (OCC):** Execute without locks, then **validate** at commit time for read/write conflicts; abort and retry if conflict detected.

### 3.3 Data and File Replication
Improves **availability, fault tolerance, and read performance**:
- **Passive (Primary-Backup) Replication:** All writes go to a single Primary server, which propagates updates to Backups.
- **Active Replication:** Every replica executes every operation deterministically.
- **Quorum Consensus (Gifford's Algorithm):** For $N$ replicas, assign votes and choose Read Quorum $V_r$ and Write Quorum $V_w$ such that:
  $$V_r + V_w > V_{\text{total}} \quad \text{and} \quad V_w > \frac{V_{\text{total}}}{2}$$
  This guarantees every read overlaps with the latest write, and two writes never conflict.

---

## 4. DFS Case Studies

### 4.1 Sun Network File System (NFS)
- Uses the **VFS (Virtual File System)** layer in Unix/Linux to route calls to local disk or remote NFS servers via **RPC/XDR**.
- **Stateless (NFSv2/v3):** Server stores no client open-file state (crash recovery is trivial — client just retries). Client caches blocks and validates freshness via timestamps (`T_c - T_m`).
- **Stateful (NFSv4):** Adds compound RPCs, integrated locking, and client **delegations** (callbacks).

### 4.2 General Parallel File System (GPFS / IBM Spectrum Scale)
- High-performance **clustered parallel filesystem** for HPC and big data.
- Stripes large files across multiple disks/Network Shared Disks (NSDs) for parallel I/O throughput.
- Uses a **distributed token-based lock manager** for byte-range locking (allowing concurrent writes to different parts of the same file) and write-ahead logging for fast recovery.

### 4.3 Windows File Systems (SMB / CIFS & Windows DFS)
- **SMB (Server Message Block) / CIFS:** **Stateful** application-layer protocol for file/printer sharing in Windows. Uses **Opportunistic Locks (Oplocks)** / **Leases** to let clients cache files aggressively until another client requests conflicting access.
- **Windows DFS:** Provides a unified virtual namespace (`\\Domain\Share`) mapping logical paths to multiple physical SMB servers, plus **DFS Replication (DFSR)** using Remote Differential Compression.

### 4.4 Andrew File System (AFS)
- Designed at CMU for high scalability (thousands of workstations).
- **Whole-File Caching:** On `open()`, the entire file is fetched and cached on the client's **local disk**; reads/writes happen locally; on `close()`, modified files are written back (**session semantics**).
- **Callbacks:** Server tracks which clients cached a file and sends a **callback promise break** only when another client modifies it — dramatically reducing server polling traffic.

### 4.5 Coda File System
- Descendant of AFS designed for **mobile / intermittently connected** clients.
- Supports **Disconnected Operation** via three states:
  1. **Hoarding:** Pre-fetch important files while connected.
  2. **Emulation:** Serve reads/writes locally from cache when disconnected (logging updates in a Client Modification Log).
  3. **Reintegration:** Replay logged updates to servers upon reconnection; uses **optimistic replication** and resolves conflicts automatically or via user tools.

### 4.6 Case Studies Comparison

| System | Server State | Caching Unit | Consistency Mechanism | Key Feature |
| :--- | :--- | :--- | :--- | :--- |
| **Sun NFS (v3)** | Stateless | File blocks | Timer-based polling | VFS + RPC simplicity |
| **GPFS** | Stateful | Striped blocks | Distributed byte-range tokens | Parallel HPC throughput |
| **Windows SMB** | Stateful | Blocks/Files | Oplocks / Leases | Enterprise Windows sharing + DFSR |
| **AFS** | Stateful | **Whole file** (disk) | **Server Callbacks** + write-on-close | Massive scalability |
| **Coda** | Stateful | Whole file (disk) | Optimistic + version vectors | **Disconnected operation** |

---

## 5. RTU Exam Practice Questions

1. **Medium Answer:** Differentiate between **Static** and **Dynamic** process scheduling. Compare **Sender-Initiated** and **Receiver-Initiated** load balancing policies.
2. **Medium Answer:** Explain **Process Migration** and compare Eager, Pre-Copy, and Copy-on-Reference memory transfer strategies.
3. **Long Answer:** Explain **DFS Architecture** (Flat File, Directory, Client module), caching strategies, and **Quorum-Based Replication**.
4. **Long Answer:** Compare **Sun NFS** and **Andrew File System (AFS)** in terms of statefulness, caching granularity, and cache consistency.
5. **Medium Answer:** Write short notes on: **(a)** Coda Disconnected Operation, **(b)** GPFS, and **(c)** Windows SMB/DFS.
