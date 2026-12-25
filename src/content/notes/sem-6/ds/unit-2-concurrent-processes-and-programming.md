---
title: "Unit 2: Concurrent Processes and Programming"
subject: "DS"
semester: 6
year: 3
unitNumber: 2
description: "Complete RTU B.Tech (6IT4-06) Distributed System Unit 2 notes: Processes & Threads, Graph Models (Precedence Graphs & Petri Nets), Client/Server Model, Time Services (Cristian, Berkeley, NTP), Synchronization Mechanisms, IPC, Name/Directory Services, and RPC & RMI Case Studies."
topics:
  - "Processes, Threads & Graph Models (Precedence & Petri Nets)"
  - "Client/Server Model & Physical Time Services (Cristian, Berkeley, NTP)"
  - "Synchronization Mechanisms & Concurrent Languages"
  - "IPC: Message Passing, Request/Reply & Transaction Communication"
  - "Name & Directory Services (DNS, LDAP)"
  - "RPC & RMI Case Studies"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 2: Concurrent Processes, IPC, Time Services & RPC/RMI

> **RTU Syllabus (`6IT4-06: Distributed System` - SN 3, 08 Hours):**  
> *Concurrent Processes and Programming: Processes and Threads, Graph Models for Process Representation, Client/Server Model, Time Services, Language Mechanisms for Synchronization, Object Model Resource Servers, Characteristics of Concurrent Programming Languages (Language not included). Inter-process Communication and Coordination: Message Passing, Request/Reply and Transaction Communication, Name and Directory services, RPC and RMI case studies.*

---

## 1. Processes, Threads & Graph Models

### 1.1 Processes and Threads
- **Process:** An executing program with its own **isolated virtual address space**, open files, and system resources (heavyweight context switch).
- **Thread:** The smallest unit of CPU execution within a process. Threads of the same process **share** code, data, and heap, while each has its own **program counter, registers, and stack** (lightweight context switch).
- **Server Threading Models:**
  - *Dispatcher-Worker:* Dispatcher thread reads incoming requests and hands them to idle worker threads.
  - *Team Model:* Each thread handles a specific type of request independently.
  - *Pipeline Model:* Output of one thread feeds into the next stage's thread.

### 1.2 Graph Models for Process Representation
1. **Precedence Graph (Task Graph):**
   A **Directed Acyclic Graph (DAG)** $G = (V, E)$ where vertices $V = \{T_1, \dots, T_n\}$ represent tasks/processes and a directed edge $(T_i \to T_j)$ means $T_i$ must complete before $T_j$ starts.
   - **Bernstein's Conditions for Parallelism:** Two tasks $T_i$ and $T_j$ can execute **concurrently** iff their Read sets $R(\cdot)$ and Write sets $W(\cdot)$ satisfy:
     $$R(T_i) \cap W(T_j) = \emptyset, \quad W(T_i) \cap R(T_j) = \emptyset, \quad W(T_i) \cap W(T_j) = \emptyset$$
2. **Petri Nets:**
   A bipartite directed graph $(P, T, A, M_0)$ used to model concurrency, synchronization, and deadlocks:
   - **Places ($P$, circles):** Represent conditions or resource buffers; hold **tokens** (dots).
   - **Transitions ($T$, bars):** Represent events/actions.
   - **Firing Rule:** A transition is **enabled** if every input place contains at least one token; firing removes 1 token from each input place and deposits 1 token into each output place.

---

## 2. Client/Server Model & Time Services

### 2.1 Client/Server Model
- **Client** initiates a request over the network; **Server** waits for requests, processes them, and sends back a reply.
- **Stateless vs. Stateful Server:** Stateless servers (e.g., HTTP, NFSv3) keep no per-client session state (easy crash recovery); stateful servers (e.g., FTP, database locks) maintain session state for higher efficiency.
- **Iterative vs. Concurrent Server:** Iterative handles one request at a time; Concurrent spawns a thread/process per request.

### 2.2 Time Services (Physical Clock Synchronization)
Each computer has a quartz crystal oscillator with **clock skew** (instantaneous difference between two clocks) and **clock drift** (rate at which a clock deviates from real time).

1. **Cristian's Algorithm (External Synchronization):**
   - Client sends a request at local time $T_0$ to a UTC time server, and receives server time $T_{\text{server}}$ at $T_1$.
   - Client sets its clock to:
     $$T_{\text{client}} = T_{\text{server}} + \frac{T_1 - T_0}{2}$$
     *(Assumes symmetric network delay; if server processing time $I$ is known, use $\frac{T_1 - T_0 - I}{2}$.)*
2. **Berkeley Algorithm (Internal Synchronization):**
   - An elected **time daemon** (coordinator) polls all machines for their clock values, computes a **fault-tolerant average** (discarding outliers), and sends **relative offsets** (`+5ms`, `-3ms`) to each machine. Does not require a UTC receiver.
3. **Network Time Protocol (NTP):**
   - Uses a hierarchical tree of **Strata**: Stratum 0 (atomic/GPS clocks), Stratum 1 (primary servers), Stratum 2+ (secondary clients).
   - Exchanges 4 timestamps $(t_1, t_2, t_3, t_4)$ to estimate clock offset $\theta = \frac{(t_2 - t_1) + (t_3 - t_4)}{2}$ and round-trip delay $\delta = (t_4 - t_1) - (t_3 - t_2)$.

---

## 3. Synchronization Mechanisms & Concurrent Languages

### 3.1 Language Mechanisms for Synchronization
1. **Semaphores (Dijkstra):** Integer variable $S$ accessed via two atomic operations:
   - `wait(S)` (`P`): Decrements $S$; blocks if $S < 0$.
   - `signal(S)` (`V`): Increments $S$; wakes a blocked process if any.
2. **Monitors (Hoare / Java `synchronized`):** High-level construct encapsulating shared data and procedures so **only one thread** can execute inside the monitor at a time. Uses **Condition Variables** (`wait()`, `signal()` / `notify()`) for coordination.
3. **Rendezvous (Ada):** Synchronous message-based synchronization where the caller (`entry` call) and callee (`accept` statement) meet in time to exchange data atomically.

### 3.2 Object Model Resource Servers
In the **Object Model**, shared system resources (files, printers, databases) are encapsulated as **objects** whose internal state is accessible only via well-defined **methods/interfaces**. A Resource Server manages object lifecycle (creation, activation, deactivation), enforces access control, and coordinates concurrent method invocations using locks or transactions.

### 3.3 Characteristics of Concurrent Programming Languages
1. **Concurrency Expression:** Constructs to create/manage concurrent units (`threads`, `goroutines`, `tasks`).
2. **Synchronization Primitives:** Built-in locks, monitors, semaphores, or channels.
3. **Communication Model:** Shared-memory (variables + locks) or message-passing (channels/actors).
4. **Non-Determinism Control:** Guards/select statements (`select` in Go/Ada) to handle arbitrary arrival order.
5. **Modularity & Safety:** Data encapsulation to prevent race conditions and deadlocks.

---

## 4. Inter-Process Communication (IPC) & Coordination

### 4.1 Message Passing
- **Synchronization Semantics:**
  - *Synchronous (Blocking):* Sender blocks until message is received (or buffered); receiver blocks until message arrives.
  - *Asynchronous (Non-Blocking):* Sender continues immediately after handing message to OS buffer.
- **Addressing:** *Direct* (`send(P, msg)`) vs. *Indirect* (via **mailboxes / ports**).
- **Group / Multicast Communication:** One-to-many delivery with ordering guarantees (FIFO, Causal, Total order).

### 4.2 Request/Reply & Transaction Communication
- **Request/Reply Protocol:** Built on three primitives — `doOperation()` (client), `getRequest()`, and `sendReply()` (server). Uses request IDs to filter duplicates and achieve **at-most-once** semantics for non-idempotent operations.
- **Transaction Communication:** Groups multiple remote operations into a single **ACID** unit (**Atomicity, Consistency, Isolation, Durability**) using commit protocols (e.g., Two-Phase Commit) so either all operations succeed or all roll back.

### 4.3 Name and Directory Services
- **Name Service:** Maps human-readable names (e.g., `rtu.ac.in`) to network addresses (`IP:port`).
  - *Iterative Resolution:* Client queries each name server in hierarchy one by one.
  - *Recursive Resolution:* Name server queries downstream servers on behalf of the client.
  - *Example:* **DNS (Domain Name System)**.
- **Directory Service:** Maps **attributes/descriptions** to objects/entries (yellow-pages lookup, e.g., *"find all color printers on Floor 2"*).
  - *Examples:* **X.500**, **LDAP (Lightweight Directory Access Protocol)**, Active Directory.

---

## 5. RPC and RMI Case Studies

### 5.1 Remote Procedure Call (RPC)
**RPC** (Birrell & Nelson) allows a program on one machine to call a procedure on a remote machine transparently, hiding network I/O.

```
  [Client] ──► [Client Stub] ──► [RPC Runtime] ══(Network)══► [RPC Runtime] ──► [Server Stub] ──► [Server]
                 (Marshal)                                                        (Unmarshal)
```

**Execution Steps:**
1. Client calls local **Client Stub** as a normal procedure.
2. Client Stub packs (**marshals**) procedure ID and arguments into a network message.
3. RPC Runtime transmits the message to the server's port (found via a **Binder / Portmapper**).
4. Server Stub **unmarshals** arguments and invokes the actual **Server Procedure**.
5. Result is marshalled back to the Client Stub and returned to the Client.

**RPC Failure Semantics:**
- **Maybe:** Call executed 0 or 1 time (no retransmission).
- **At-Least-Once:** Retransmits until reply arrives; safe only for **idempotent** operations.
- **At-Most-Once:** Server caches replies by request ID to avoid duplicate execution.

### 5.2 Java Remote Method Invocation (RMI)
**RMI** is the object-oriented counterpart to RPC in Java, enabling a client JVM to invoke methods on remote objects in another JVM.
- **Key Components:**
  - `java.rmi.Remote` interface declaring remote methods (throwing `RemoteException`).
  - **Stub (Client Proxy)** & **Remote Reference Layer / Transport Layer**.
  - **`rmiregistry`:** Naming service binding string names to remote object references (`Naming.rebind` / `Naming.lookup`).
- **Parameter Passing:** Primitive types and `Serializable` objects are passed **by value** (copied); `Remote` objects are passed **by remote reference** (stub).

### 5.3 RPC vs. RMI Comparison

| Feature | RPC | RMI |
| :--- | :--- | :--- |
| **Paradigm** | Procedural (calls functions) | Object-Oriented (invokes methods on objects) |
| **Parameters** | Data structures only | Objects (by value or remote reference) |
| **Language Support** | Language-independent (via IDL, e.g., gRPC, Sun RPC) | Java-specific (JVM to JVM) |
| **Binding / Naming** | Portmapper / Directory service | `rmiregistry` |

---

## 6. RTU Exam Practice Questions

1. **Short Answer:** Differentiate between a Process and a Thread. Explain **Bernstein's Conditions** for concurrent execution.
2. **Medium Answer:** Explain **Petri Nets** with their components and firing rule, and show how they model synchronization.
3. **Long Answer:** Explain physical clock synchronization using **Cristian's Algorithm**, **Berkeley Algorithm**, and **NTP**.
4. **Medium Answer:** Differentiate between **Semaphores**, **Monitors**, and **Rendezvous**. Compare **Name Services (DNS)** and **Directory Services (LDAP)**.
5. **Long Answer:** Explain the architecture and working of **RPC** and **Java RMI** as case studies, including marshalling and failure semantics.
