---
title: "Unit 1: Distributed Systems"
subject: "DS"
semester: 6
year: 3
unitNumber: 1
description: "Complete RTU B.Tech (6IT4-06) Distributed System Unit 1 notes: Features, Nodes & Computation Paradigms, Models, OS Types (Centralized, NOS, DOS, Cooperative), Design Issues, Transparency, DCE, Logical/Vector Clocks, Happened-Before Relation, and Chandy-Lamport Snapshot."
topics:
  - "Distributed Systems: Features, Nodes, Paradigms & Models"
  - "Types of OS (Centralized, NOS, DOS, Cooperative) & Design Issues"
  - "Transparency, Architecture Models & DCE"
  - "Time, Clocks & Event Precedence (Lamport & Vector Clocks)"
  - "Recording Global State (Chandy-Lamport Snapshot)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 1: Distributed Systems — Concepts, Architectures & Theoretical Issues

> **RTU Syllabus (`6IT4-06: Distributed System` - SN 2, 09 Hours):**  
> *Distributed Systems: Features of distributed systems, nodes of a distributed system, Distributed computation paradigms, Model of distributed systems, Types of Operating systems: Centralized Operating System, Network Operating Systems, Distributed Operating Systems and Cooperative Autonomous Systems, design issues in distributed operating systems. Systems Concepts and Architectures: Goals, Transparency, Services, Architecture Models, Distributed Computing Environment (DCE). Theoretical issues in distributed systems: Notions of time and state, states and events in a distributed system, time, clocks and event precedence, recording the state of distributed systems.*

---

## 1. Distributed Systems: Features, Nodes & Paradigms

A **Distributed System** is a collection of independent, autonomous computers connected by a network that communicate via message passing and appear to its users as a **single coherent system**.

### 1.1 Key Features of Distributed Systems
1. **No Shared Memory / No Global Clock:** Nodes communicate solely over a network; each node has its own local clock.
2. **Concurrency:** Multiple nodes execute simultaneously and share resources.
3. **Independent Failures:** One node or network link can fail while others continue operating (partial failure).
4. **Resource Sharing:** Hardware (printers, storage), software, and data are shared across nodes.
5. **Scalability:** Ability to expand in size (more users/nodes), geography, and administration.
6. **Openness & Heterogeneity:** Standard protocols allow diverse hardware, OSs, and languages to interoperate.

### 1.2 Nodes of a Distributed System
Each **node** is an autonomous computing unit containing a processor, local memory, and a network interface. Nodes may act as **Compute/Worker Nodes**, **Storage/Database Nodes**, **Coordinator/Master Nodes**, or **Client/Gateway Nodes**.

### 1.3 Distributed Computation Paradigms
- **Message Passing:** Low-level explicit `send()` and `receive()` primitives (e.g., MPI, sockets).
- **Client-Server:** Server provides services; clients send requests and wait for replies.
- **Peer-to-Peer (P2P):** Symmetric nodes act as both client and server (e.g., BitTorrent, IPFS).
- **Remote Procedure Call (RPC) / Distributed Objects (RMI):** Invoking functions/methods on remote nodes as if local.
- **Event-Driven / Publish-Subscribe:** Decoupled producers publish events to a broker; subscribers react asynchronously.
- **Data-Parallel / MapReduce:** Distributing large data chunks across nodes for parallel `Map` and `Reduce` stages.

### 1.4 Models of Distributed Systems
1. **Interaction Model:**
   - *Synchronous:* Known upper bounds on message delay, clock drift, and execution speed.
   - *Asynchronous:* No bounds on message delay or processing time (models the Internet).
2. **Failure Model:**
   - *Crash / Fail-Stop:* Node halts permanently.
   - *Omission:* Messages lost in send/receive buffers.
   - *Timing:* Responses arrive too late (in synchronous systems).
   - *Byzantine (Arbitrary):* Node behaves maliciously or sends conflicting/corrupted data.
3. **Security Model:** Protects processes and communication channels against eavesdropping, tampering, and unauthorized access.

---

## 2. Types of Operating Systems & Design Issues

### 2.1 Comparison of OS Types

| Feature | Centralized OS | Network OS (NOS) | Distributed OS (DOS) | Cooperative Autonomous Systems |
| :--- | :--- | :--- | :--- | :--- |
| **Image to User** | Single machine | Multiple distinct machines | **Single virtual machine** | Autonomous cooperating nodes |
| **OS Instances** | 1 kernel | Independent OS per node | Single unified OS across nodes | Independent OS + middleware |
| **Resource Sharing** | Local hardware | Explicit (e.g., `ssh`, mapped drives) | Transparent & automatic | Protocol/service-based cooperation |
| **Scalability** | Low (hardware limit) | High | Moderate (tight coupling) | Very high |
| **Examples** | Single-node Linux/Windows | Linux + NFS/SMB | Amoeba, Plan 9 | Microservices, P2P, Grid/Cloud |

### 2.2 Design Issues in Distributed Operating Systems
1. **Transparency:** Hiding distribution details from users and applications.
2. **Reliability & Fault Tolerance:** Availability via replication, failover, and atomic transactions.
3. **Flexibility:** Microkernel vs. monolithic kernel designs for easy extension.
4. **Performance:** Minimizing network communication latency (batching, caching, local execution).
5. **Scalability:** Avoiding centralized bottlenecks (centralized tables, single master algorithms).
6. **Security:** Authentication, authorization, and encrypted communication over untrusted networks.

---

## 3. Systems Concepts, Architectures & DCE

### 3.1 Goals & Eight Types of Transparency (ISO/ODP)
| Transparency Type | What It Hides |
| :--- | :--- |
| **Access** | Differences in data representation and how a resource is accessed |
| **Location** | Where a resource is physically located |
| **Migration** | That a resource may move to another location |
| **Relocation** | That a resource may move **while in use** |
| **Replication** | That a resource is replicated across multiple nodes |
| **Concurrency** | That multiple users share a resource simultaneously |
| **Failure** | Failure and recovery of a resource |
| **Persistence** | Whether a resource is in volatile memory or on disk |

### 3.2 Architecture Models
- **Layered Architecture:** Services organized in vertical layers (e.g., OSI network stack).
- **Object-Based Architecture:** Loosely coupled objects communicating via RPC/RMI (e.g., CORBA).
- **Data-Centered Architecture:** Processes communicate through a shared repository (distributed filesystem, tuple space).
- **Event-Based Architecture:** Components communicate via event propagation (pub/sub).

### 3.3 Distributed Computing Environment (DCE)
Developed by the **Open Software Foundation (OSF)**, **DCE** is a vendor-neutral **middleware** layer sitting between the host OS/network and distributed applications. Its core services include:
1. **DCE Threads:** Portable user-space multithreading (POSIX threads foundation).
2. **DCE RPC:** Remote Procedure Call facility with Interface Definition Language (IDL).
3. **Directory Service:** Cell Directory Service (CDS) + Global Directory Service (GDS/DNS/X.500).
4. **Distributed Time Service (DTS):** Synchronizes clocks across nodes.
5. **Security Service:** Authentication (Kerberos-based), authorization (ACLs), and encrypted RPC.
6. **Distributed File Service (DFS):** Unified global filesystem across machines.

---

## 4. Theoretical Issues: Time, Clocks & Global State

### 4.1 States and Events in a Distributed System
- Each process $P_i$ executes a sequence of **events**: **internal events**, **message send events** ($\text{send}(m)$), and **message receive events** ($\text{recv}(m)$).
- **Local State ($LS_i$):** State of process $P_i$'s memory/variables at a given point.
- **Global State ($GS$):** Collection of all local states $\{LS_1, \dots, LS_n\}$ plus the states of all communication channels $\{CS_{ij}\}$ (messages in transit).

### 4.2 Lamport's Happened-Before Relation ($\to$)
Because there is no global clock, **Leslie Lamport (1978)** defined causal ordering via the **happened-before relation** ($a \to b$):
1. **Same Process:** If $a$ and $b$ are events in the same process and $a$ occurs before $b$, then $a \to b$.
2. **Message Passing:** If $a = \text{send}(m)$ and $b = \text{recv}(m)$ for the same message $m$, then $a \to b$.
3. **Transitivity:** If $a \to b$ and $b \to c$, then $a \to c$.
- If neither $a \to b$ nor $b \to a$, the events are **concurrent ($a \parallel b$)**.

### 4.3 Lamport's Logical Clocks
Each process $P_i$ maintains a scalar counter $C_i$ (initially $0$):
1. Before each internal or send event in $P_i$: $C_i \leftarrow C_i + 1$.
2. When $P_i$ sends message $m$, it attaches timestamp $t = C_i$.
3. When $P_j$ receives $(m, t)$:
   $$C_j \leftarrow \max(C_j, t) + 1$$
- **Property:** $a \to b \implies C(a) < C(b)$ (Clock Consistency).
- **Limitation:** The converse is **false** ($C(a) < C(b)$ does **not** imply $a \to b$).

### 4.4 Vector Clocks
To capture causality in **both directions**, each process $P_i$ maintains a vector $V_i[1 \dots n]$ of length $n$:
1. Before an internal or send event in $P_i$: $V_i[i] \leftarrow V_i[i] + 1$.
2. Send $(m, V_i)$ with the message.
3. On receiving $(m, V_m)$ at $P_j$:
   - For all $k = 1 \dots n$: $V_j[k] \leftarrow \max(V_j[k], V_m[k])$.
   - Then $V_j[j] \leftarrow V_j[j] + 1$.
- **Exact Causality:** $a \to b \iff V(a) < V(b)$ (element-wise $\le$ and strictly $<$ in at least one index).

### 4.5 Recording Global State: Chandy-Lamport Snapshot Algorithm
A **Consistent Global State (Consistent Cut)** ensures that if a `recv(m)` event is included in the snapshot, the corresponding `send(m)` event is also included (no orphan messages).

**Chandy-Lamport Algorithm** (assumes reliable FIFO channels):
1. Initiator $P_i$ records its own local state $LS_i$, sends a special **`MARKER`** message on all outgoing channels, and starts recording incoming messages on all incoming channels.
2. When process $P_j$ receives a `MARKER` on incoming channel $c$:
   - **If $P_j$ has NOT yet recorded its state:**
     - Record local state $LS_j$.
     - Record channel $c$'s state as **empty ($\emptyset$)**.
     - Send `MARKER` on all outgoing channels and start recording on all *other* incoming channels.
   - **If $P_j$ HAS already recorded its state:**
     - Stop recording on channel $c$; the recorded sequence of messages on $c$ since $P_j$ took its snapshot is channel $c$'s state $CS_{kj}$.
3. Algorithm terminates when every process has recorded its local state and received `MARKER` on every incoming channel.

---

## 5. RTU Exam Practice Questions

1. **Short Answer:** Define a Distributed System and list its key features. What are the failure models in distributed systems?
2. **Medium Answer:** Compare **Centralized OS, Network OS (NOS), Distributed OS (DOS), and Cooperative Autonomous Systems**, and discuss design issues in DOS.
3. **Medium Answer:** List and explain the **eight types of Transparency** in distributed systems. Briefly describe the **DCE** architecture and its components.
4. **Long Answer:** Explain **Lamport's Happened-Before relation**, **Lamport's Logical Clocks**, and **Vector Clocks**. Why are Vector Clocks superior to Lamport Clocks?
5. **Long Answer:** Explain the **Chandy-Lamport Distributed Snapshot Algorithm** for recording a consistent global state with a neat example.
