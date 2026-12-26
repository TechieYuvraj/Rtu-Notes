---
title: "Solved PYQs"
subject: "DS"
semester: 6
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Distributed System (RTU Semester 6 — 6CS5-11, Code 6E7136) for May 2025 and 2024."
topics:
  - "Distributed System Architectures, Characteristics & DCE"
  - "Inter-Process Communication (IPC), RPC, RMI & CORBA IDL"
  - "Distributed File Systems (DFS) & Distributed Shared Memory (DSM)"
  - "Clocks, Synchronization, Load Balancing & Distributed Process Scheduling"
  - "Distributed Deadlocks, Concurrency Control & Replication"
  - "Fault Tolerance, Byzantine Agreement & Randomized Consensus"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 6 Distributed System** (`6CS5-11`, Paper Code `6E7136`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. VI-Sem. (Main/Back) Exam., May 2025 (`6E7136`)

- **Course / Subject:** `6CS5-11` Distributed System (El-I) (`CS, IT`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is distributed system?
**Answer:**  
A **distributed system** is a collection of autonomous computers connected over a network that coordinate via message passing and appear to users as a single, coherent system.

---

#### Q.2 What are the key features of distributed system?
**Answer:**  
Resource sharing, openness, concurrency, scalability, fault tolerance, and transparency (access, location, replication, failure).

---

#### Q.3 Differentiate between the RPC and RMI.
**Answer:**
- **RPC (Remote Procedure Call):** Procedural mechanism invoking remote functions/procedures across languages (C/C++), passing primitive/struct data.
- **RMI (Remote Method Invocation):** Object-oriented Java mechanism invoking methods on remote objects, supporting object references and serialization.

---

#### Q.4 Define Load Balancing in distributed system.
**Answer:**  
**Load balancing** dynamically distributes tasks or workloads evenly across multiple nodes in a distributed system so no single node is overloaded while others sit idle, maximizing throughput and minimizing response time.

---

#### Q.5 Differentiate between the process and thread.
**Answer:**
- **Process:** An independent program in execution with its own isolated address space and OS resources; heavy context switch.
- **Thread:** A lightweight execution unit within a process sharing the same address space and resources; fast context switch.

---

#### Q.6 List two advantages of dynamic load sharing.
**Answer:**
1. Adapts automatically to runtime workload fluctuations without manual tuning.
2. Improves overall system utilization, throughput, and average job turnaround time.

---

#### Q.7 What is distributed shared memory?
**Answer:**  
**Distributed Shared Memory (DSM)** is a software/hardware abstraction that provides a single, globally shared virtual address space across physically separate nodes' memories in a distributed system.

---

#### Q.8 How does distributed shared memory improve system performance?
**Answer:**  
DSM caches/replicates frequently read memory pages locally at each node, turning remote accesses into fast local memory reads, while allowing parallel execution across multiple nodes with simpler shared-memory programming.

---

#### Q.9 What is concept of Faults?
**Answer:**  
A **fault** is the underlying root cause (hardware defect, software bug, network drop) that can lead to an **error** (invalid system state) and ultimately a **failure** (deviation from expected service). Types: *Transient, Intermittent, Permanent* (and *Crash, Omission, Timing, Byzantine*).

---

#### Q.10 What are the key issues in managing replicated data?
**Answer:**  
1. Maintaining **data consistency** across replicas (strong vs. eventual consistency).
2. Handling **concurrent updates**, network partitions, replica placement, and failure recovery without split-brain conflicts.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Discuss different types of operating systems used in distributed system.
**Answer:**
1. **Network Operating System (NOS):** Loosely coupled OSes on autonomous machines connected via a network. Users are explicitly aware of remote machines (e.g., SSH, NFS mounts, Windows Server).
2. **Distributed Operating System (DOS):** Tightly coupled single-system-image OS that manages all distributed CPUs, memory, and I/O transparently as one unified machine (e.g., Amoeba, Sprite).
3. **Middleware-Based Distributed System:** Runs a standardized middleware layer (CORBA, DCOM, RMI, gRPC) on top of heterogeneous local NOSes to provide location transparency and uniform IPC.

---

#### Q.2 Explain the role of distributed computing environment.
**Answer:**  
The **Distributed Computing Environment (DCE)** (developed by OSF) is a standardized software framework/middleware that enables heterogeneous computers to interoperate seamlessly:
1. **DCE RPC:** Enables transparent client–server calls across different OS/hardware architectures.
2. **Directory & Naming Service:** Maps logical names to network locations.
3. **Distributed Time Service (DTS):** Synchronizes clocks across nodes.
4. **Security Service (Kerberos):** Provides authentication, authorization, and encrypted communication.
5. **Distributed File Service (DFS):** Provides a unified global file namespace.

---

#### Q.3 Explain Inter-Process Communication Mechanism.
**Answer:**  
**Inter-Process Communication (IPC)** enables processes on separate distributed nodes to exchange data and synchronize using message passing (since there is no physical shared memory):
1. **Primitives:** `send(destination, message)` and `receive(source, message)`.
2. **Synchronization Modes:**
   - *Blocking (Synchronous):* Sender/receiver waits until message transfer completes.
   - *Non-blocking (Asynchronous):* Sender/receiver continues immediately using buffers.
3. **Underlying Protocols:** Built on **TCP** (reliable byte streams), **UDP** (low-overhead datagrams), or higher-level **RPC/RMI/Message Queues**.

---

#### Q.4 What is distributed deadlock handling? Explain it.
**Answer:**  
A **distributed deadlock** occurs when processes across multiple nodes wait circularly for resources/locks held by one another. Because no single node has global state, handling uses:
1. **Prevention:** Assign global timestamps to transactions and apply **Wait-Die** or **Wound-Wait** schemes so cycles cannot form.
2. **Detection (Wait-For Graph / Chandy–Misra–Haas):**
   - *Centralized/Hierarchical:* Nodes send local WFGs to a coordinator to detect global cycles.
   - *Edge-Chasing (Probe Algorithm):* A probe `(initiator, sender, receiver)` travels along wait edges; if it returns to the initiator, a deadlock exists.
3. **Recovery:** Abort a selected victim transaction and release its distributed locks.

---

#### Q.5 Explain the distributed process implementation.
**Answer:**  
**Distributed process management** handles creating, migrating, and scheduling processes across nodes:
1. **Process Creation & Allocation:** Decides which node hosts a new process (static or dynamic load balancing).
2. **Process Migration:** Moves an active process's address space, registers, and open connections from a heavily loaded node to an idle node (using eager, pre-copy, or on-demand page transfer).
3. **Threads & Scheduling:** Uses multithreading at servers to overlap I/O/network latency and coscheduling (gang scheduling) for tightly coupled parallel tasks.

---

#### Q.6 Explain the concept of memory consistency models. Why are they important?
**Answer:**  
A **memory consistency model** is a formal contract between the DSM/memory system and programmers defining the allowed ordering of read and write operations across distributed nodes.
- **Common Models:** *Strict Consistency* (instantaneous global visibility), *Sequential Consistency* (all nodes see the same global interleaving), *Causal Consistency*, and *Release/Weak Consistency* (synchronized at lock acquire/release).
- **Why Important:** Without a well-defined consistency model, replication and caching in DSM would cause nodes to observe out-of-order writes, breaking mutual exclusion and shared data structures.

---

#### Q.7 Discuss the randomized distributed agreement approach and its advantages.
**Answer:**  
By the **FLP Impossibility Theorem**, deterministic consensus cannot be guaranteed in an asynchronous distributed system if even one process can crash. **Randomized agreement** (e.g., Ben-Or's algorithm) breaks symmetry using random coin flips when nodes are undecided.

**Advantages:**
1. **Circumvents FLP Impossibility:** Achieves consensus with **probability $1$** (almost sure termination) even in asynchronous systems with crash/Byzantine faults.
2. **Simple & Resilient:** Avoids complex leader-election deadlocks under adversarial network delays.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain the Architecture Models. How design issue affect the system performance?
**Answer:**  
**Architectural Models** organize responsibilities across distributed nodes:
1. **Client–Server Model:** Dedicated servers provide services to requesting clients (simple, centralized control; server can become a bottleneck).
2. **Peer-to-Peer (P2P) Model:** All nodes act symmetrically as both clients and servers (highly scalable, no single point of failure).
3. **Multi-Tier / Proxy Model:** Splits presentation, application logic, and database tiers, adding caching proxies for speed.
4. **Mobile Code / Mobile Agent Model:** Transfers executable code (applets/agents) to run near the data.

**How Design Issues Affect Performance:**
- **Communication Latency & Serialization:** Chatty fine-grained RPCs degrade throughput; batching and async calls improve it.
- **Load Balancing & Bottlenecks:** Poor partitioning overloads a single coordinator; replication/sharding scales performance.
- **Consistency vs. Availability:** Strong synchronous replication increases write latency; eventual consistency boosts speed.

---

#### Q.2 Explain the language mechanisms for synchronization.
**Answer:**  
Programming languages provide high-level synchronization constructs to coordinate concurrent and distributed processes safely:
1. **Semaphores:** Integer counters with atomic `wait(P)` and `signal(V)` operations for mutual exclusion and signaling.
2. **Monitors (e.g., Java `synchronized`):** Encapsulate shared data and procedures so only one thread executes inside the monitor at a time, using **condition variables** (`wait()`, `notify()`).
3. **CSP / Channels (e.g., Go channels, Ada Rendezvous):** Processes communicate and synchronize simultaneously via synchronous message passing over typed channels (`ch <- val`).
4. **Remote Procedure Calls & Futures/Promises:** Non-blocking async calls return a `Future` object, synchronizing only when `.get()`/`await` is called.

---

#### Q.3 Discuss the design and implementation of a distributed file system.
**Answer:**  
A **Distributed File System (DFS)** (e.g., NFS, AFS, HDFS) allows clients to access remote files transparently as if they were local.

**Design & Implementation Components:**
1. **File Service Architecture:** Splits into **Flat File Service** (unique file IDs, read/write operations), **Directory Service** (maps human-readable names to UFIDs), and **Client Module** (integrates with local VFS).
2. **Naming & Transparency:** Location-transparent and location-independent pathnames (mount tables / global namespace).
3. **Stateful vs. Stateless Server:** Stateless (NFSv3) recovers easily from crashes; Stateful (NFSv4, AFS) enables server-tracked callbacks and locking.
4. **Client Caching & Consistency:** Caches blocks/whole files at clients; maintains consistency via write-through, delayed-write, or AFS **callbacks**.
5. **Replication & Fault Tolerance:** Replicates file blocks across servers/racks for high availability.

---

#### Q.4 Explain the implementation of distributed shared memory systems.
**Answer:**  
**DSM** implements a virtual shared address space over message-passing hardware using three main approaches:
1. **Page-Based (OS/MMU) DSM (e.g., IVY):**
   - Divides shared memory into fixed-size OS pages.
   - Uses local MMU page-fault traps: if a node accesses a missing page, a **page fault** triggers the DSM runtime to fetch the page from its current owner over the network.
   - **Write-Invalidate (Multiple-Reader / Single-Writer):** Allows multiple nodes to cache read-only copies; on a write, all other copies are invalidated before updating.
2. **Shared-Variable / Object-Based DSM (e.g., Orca, Linda):** Shares only structured objects/tuples rather than raw pages, eliminating **false sharing**.
3. **Hardware-Based DSM (NUMA):** Specialized directory-based cache coherence hardware interconnects processor nodes.

---

#### Q.5 What is the Byzantine Agreement? Explain different approaches to solve it.
**Answer:**  
The **Byzantine Agreement (Byzantine Generals Problem)** (Lamport, Shostak, Pease) models consensus in a distributed system where up to $f$ faulty nodes (**traitors**) may behave maliciously—sending conflicting, forged, or silent messages—while honest nodes must agree on the same value.

**Feasibility Condition:** In a synchronous system with $N$ nodes and $f$ Byzantine faults:
- Without digital signatures, agreement is possible **if and only if $N \ge 3f + 1$** (e.g., tolerating $f=1$ traitor requires at least $N=4$ generals).

**Approaches to Solve It:**
1. **Oral-Message Algorithm (`OM(m)`):** Uses $f + 1$ rounds of message relaying and majority voting (`MAJORITY`) among nodes; requires $N \ge 3f + 1$.
2. **Signed-Message Algorithm (`SM(m)`):** Uses cryptographic digital signatures so traitors cannot forge/alter relayed messages; works for any $N \ge f + 2$.
3. **Practical BFT (PBFT):** A 3-phase protocol (*Pre-prepare, Prepare, Commit*) providing state-machine replication with $N \ge 3f + 1$ in partially asynchronous networks.

---

## Paper 2: B.Tech. VI-Sem. (Main/Back) Exam. 2024 (`6E7136`)

- **Course / Subject:** `6CS5-11` Distributed System (EI-I) (`CS, IT`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is a distributed system?
**Answer:**  
A **distributed system** is a network of independent computers that communicate via message passing and appear to users as a single coherent system.

---

#### Q.2 Define distributed computing environment (DCE).
**Answer:**  
**DCE** is an OSF-standardized middleware suite providing RPC, directory naming, distributed time, Kerberos security, and distributed file services across heterogeneous platforms.

---

#### Q.3 Define Inter-process Communication.
**Answer:**  
**IPC** is the set of mechanisms (message passing, sockets, RPC, pipes) that allow processes on the same or different networked machines to exchange data and synchronize.

---

#### Q.4 What are RMI and RPC?
**Answer:**
- **RPC:** Calls a procedure on a remote machine transparently as if it were local.
- **RMI:** Java's object-oriented equivalent that invokes methods on remote objects.

---

#### Q.5 Define distributed file system.
**Answer:**  
A **DFS** allows users on networked machines to store, share, and access files stored on remote servers transparently using standard local file operations.

---

#### Q.6 What is threshold?
**Answer:**  
In distributed load balancing/fault tolerance, a **threshold** is a predefined cutoff metric (e.g., CPU load or queue length) used to classify a node as *underloaded*, *normal*, or *overloaded* to trigger task migration.

---

#### Q.7 What is the difference between shared memory and distributed memory?
**Answer:**
- **Shared Memory:** All processors access a single common physical RAM; fast, simpler programming, limited scalability.
- **Distributed Memory:** Each processor has private local RAM and communicates via network messages; highly scalable.

---

#### Q.8 Which two instructions are required to perform hardware support for mutual exclusion?
**Answer:**  
Atomic read-modify-write hardware instructions: **`Test-and-Set` (`TSL`)** and **`Swap` / `Compare-and-Swap` (`CAS`)**.

---

#### Q.9 Define distributed deadlock.
**Answer:**  
A **distributed deadlock** is a state where two or more processes on different networked nodes wait indefinitely in a cycle for locks/messages held by one another.

---

#### Q.10 What are the disadvantages of Active Replication in distributed systems?
**Answer:**
1. High CPU/network overhead because **every replica** executes every request.
2. Requires **deterministic execution** across all replicas and total-order atomic broadcast.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Briefly explain the disadvantages of distributed system.
**Answer:**
1. **Network Dependency & Latency:** Slow or partitioned networks degrade performance or halt services.
2. **Complex Software & Debugging:** Concurrency, partial failures, and non-deterministic message ordering make testing hard.
3. **Security Risks:** Open network links expose data to eavesdropping and unauthorized access.
4. **Data Consistency Overhead:** Keeping replicated data synchronized adds latency and complexity.

---

#### Q.2 Compare synchronous versus asynchronous execution.
**Answer:**

| Feature | Synchronous Execution | Asynchronous Execution |
| :--- | :--- | :--- |
| **Timing Bounds** | Known upper bounds on processor speed, message delay, and clock drift | **No** fixed upper bounds on execution speed or network delay |
| **Blocking** | Sender/receiver blocks until operation completes | Non-blocking; continues work using callbacks/buffers |
| **Consensus** | Easier (timeouts accurately detect crashes) | Harder (**FLP Impossibility** applies) |
| **Real-World Fit** | Dedicated real-time/LAN clusters | Internet-scale WAN systems |

---

#### Q.3 Distinguish between physical clock and logical clock.
**Answer:**
- **Physical Clock:** Measures real-world wall-clock time (e.g., UTC via NTP/quartz crystals). Suffers from **clock skew and drift** across machines, making exact global ordering difficult.
- **Logical Clock (Lamport Clock / Vector Clock):** Software integer counters capturing **causal "happened-before" ($a \to b$) ordering** of events without needing synchronized physical hardware clocks.

---

#### Q.4 Explain different kinds of problems that are associated with the coordination and agreement in distributed system.
**Answer:**
1. **Leader Election:** Choosing a unique coordinator after a crash (Bully / Ring algorithms).
2. **Distributed Mutual Exclusion:** Ensuring only one node enters a critical section at a time (Ricart–Agrawala, Token Ring).
3. **Consensus & Byzantine Agreement:** Getting all honest nodes to agree on a single value despite crash or malicious faults.
4. **Atomic Commit (2PC / 3PC):** Ensuring distributed transactions either commit everywhere or abort everywhere.

---

#### Q.5 Briefly explain the issues in concurrency control in a distributed system.
**Answer:**
1. **Distributed Deadlocks:** Cyclic lock waits across sites require global WFG or timeout handling.
2. **Clock Synchronization:** Timestamp-ordering protocols need synchronized or Lamport clocks.
3. **Replicated Data Consistency:** Updating multiple copies atomically without stale reads.
4. **Network Partitions:** Partial failures can split nodes into isolated groups, risking conflicting updates.

---

#### Q.6 Briefly explain fault, errors, and failure in distributed system.
**Answer:**  
These form a causal chain: **$\text{Fault} \to \text{Error} \to \text{Failure}$**:
- **Fault:** The root defect or anomaly (e.g., cut cable, software bug, cosmic-ray bit flip).
- **Error:** The manifestation of a fault as an incorrect internal system state (e.g., corrupted packet or wrong variable value).
- **Failure:** Occurs when an error reaches the external service boundary and the system stops meeting its specification.

---

#### Q.7 What do you understand by Byzantine Agreement? Explain.
*(See Paper 1, Part C, Q.5 above.)*

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain the need of Distributed system and also explain its characteristics with example.
**Answer:**  
**Need for Distributed Systems:**
1. **Resource & Data Sharing:** Share expensive hardware (GPUs, printers) and distributed databases globally.
2. **Scalability:** Scale horizontally by adding commodity nodes rather than replacing a single mainframe.
3. **Fault Tolerance & High Availability:** If one node crashes, replicas take over seamlessly.
4. **Inherent Distribution:** Modern organizations, banking ATMs, and CDNs are geographically distributed.

**Key Characteristics (with Examples):**
1. **Transparency** (Access, Location, Replication, Failure): Accessing a Google Drive file without knowing which data center hosts it.
2. **Scalability:** E-commerce sites adding web servers during flash sales.
3. **Concurrency:** Thousands of users querying an online reservation database simultaneously.
4. **Fault Tolerance:** Netflix streaming uninterrupted even if one AWS server fails.
5. **Openness:** Standard REST/HTTP/gRPC protocols letting Linux, Windows, and mobile clients interoperate.

---

#### Q.2 Explain client-server communication model on RPC and its message passing.
**Answer:**  
**RPC (Remote Procedure Call)** hides network message passing behind a normal function call:
1. **Client** calls a local **Client Stub** (`add(5, 3)`).
2. **Client Stub (Marshaling):** Packs procedure name and parameters into a flat network message and sends it via the OS/runtime.
3. **Server Stub (Unmarshaling):** Receives the message, unpacks parameters, and calls the actual **Server Procedure**.
4. **Reply:** Server procedure returns the result to the Server Stub $\to$ marshaled into a reply message $\to$ sent back $\to$ Client Stub unmarshals and returns `8` to the Client.

```text
  [ Client ] ---> [ Client Stub ] ===(Request Msg)===> [ Server Stub ] ---> [ Server Proc ]
  [ Client ] <--- [ Client Stub ] <===(Reply Msg)====  [ Server Stub ] <--- [ Server Proc ]
```

---

#### Q.3 What is distributed process implementation and also explain static process scheduling with communication?
**Answer:**  
*(See Paper 1, Part B, Q.5 for distributed process implementation.)*  
**Static Process Scheduling with Communication:**  
Assigns processes to processors **at compile/load time** before execution begins, using known execution times and inter-process communication (IPC) costs (represented as a Task Graph):
- **Objective:** Minimize total completion time (**makespan**) by balancing **computation load** across nodes while minimizing **inter-node communication overhead**.
- **Strategy:** Heavily communicating tasks are **clustered onto the same processor** (co-located), while independent tasks are spread across separate processors for parallelism (e.g., Graph-Partitioning / List Scheduling).

---

#### Q.4 What are the design and implementation issues in distributed shared memory?
**Answer:**
1. **Granularity (Page/Block Size):** Large pages reduce network trips via spatial locality, but increase **false sharing** (two nodes writing unrelated variables on the same page cause thrashing).
2. **Memory Consistency Model:** Choosing between Strict, Sequential, Causal, or Release Consistency trades programming simplicity for performance.
3. **Coherence Protocol:** Write-Invalidate vs. Write-Update (broadcast) protocols.
4. **Thrashing:** Repeatedly bouncing a page back and forth between two writers; mitigated by pinning pages briefly or using release consistency.
5. **Heterogeneity:** Handling different byte orderings (endianness) and data-type sizes across architectures.

---

#### Q.5 Explain CORBA Interface Definitions Languages.
**Answer:**  
**CORBA (Common Object Request Broker Architecture)** is an OMG middleware standard enabling distributed objects written in different languages (C++, Java, Python) on different OSes to communicate via an **ORB (Object Request Broker)**.

**CORBA IDL (Interface Definition Language):**
- A **language-independent** declarative language used strictly to define the **interfaces** (method signatures, parameter types `in/out/inout`, exceptions, and attributes) of distributed objects—without implementation logic.
- **Role in CORBA:** An **IDL Compiler** compiles the `.idl` file into language-specific **Client Stubs** (proxies) and **Server Skeletons**, automatically generating marshaling/unmarshaling code for IIOP transport.

*Example IDL:*
```text
module BankApp {
    interface Account {
        readonly attribute double balance;
        void deposit(in double amount);
        boolean withdraw(in double amount);
    };
};
```
