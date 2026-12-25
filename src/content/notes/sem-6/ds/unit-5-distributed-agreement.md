---
title: "Unit 5: Distributed Agreement"
subject: "DS"
semester: 6
year: 3
unitNumber: 5
description: "Complete RTU B.Tech (6IT4-06) Distributed System Unit 5 notes: Faults, Failure & Recovery, Byzantine Agreement (3f+1 bound), FLP Impossibility & Randomized Consensus, Replicated Data Management (Atomic Multicast, Update Propagation), and CORBA Case Study (Architecture, RMI, Services)."
topics:
  - "Faults, Failure, Recovery & Byzantine Agreement"
  - "FLP Impossibility of Consensus & Randomized Agreement"
  - "Replicated Data Management, Atomic Multicast & Update Propagation"
  - "CORBA Case Study: Architecture, ORB, IDL, RMI & Services"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 5: Distributed Agreement, Replication & CORBA

> **RTU Syllabus (`6IT4-06: Distributed System` - SN 6, 08 Hours):**  
> *Distributed Agreement: Concept of Faults, failure and recovery, Byzantine Faults, Adversaries, Byzantine Agreement, Impossibility of Consensus and Randomized Distributed Agreement. Replicated Data Management: concepts and issues, Database Techniques, Atomic Multicast, and Update Propagation. CORBA case study: Introduction, Architecture, CORBA RMI, CORBA Services.*

---

## 1. Distributed Agreement & Fault Tolerance

### 1.1 Faults, Errors, Failures & Recovery
- **Fault:** Root cause of an anomaly (hardware defect, software bug, network cut). Classified as **Transient** (occurs once), **Intermittent** (recurs irregularly), or **Permanent** (persists until repaired).
- **Error:** Part of a system's internal state that may lead to failure.
- **Failure:** Event when a system deviates from its specified external behavior.
- **Recovery Techniques:**
  - **Backward Recovery (Rollback):** Periodically save system state (**Checkpointing**) to stable storage; on failure, roll back to a consistent checkpoint (must avoid the **Domino Effect** via coordinated checkpointing).
  - **Forward Recovery:** Correct errors using redundancy without rolling back (e.g., Triple Modular Redundancy — TMR, erasure coding).

### 1.2 Byzantine Faults, Adversaries & Byzantine Agreement
- **Adversary:** A conceptual model of worst-case failures/attacks (e.g., network scheduler delaying messages, or compromised nodes).
- **Byzantine Fault:** A node behaves arbitrarily or maliciously — crashing, omitting messages, or sending **conflicting/forged values** to different peers.

#### The Byzantine Generals Problem (Lamport, Shostak, Pease)
A commanding general and $N - 1$ lieutenant generals must agree on a common plan (`Attack` or `Retreat`), even if up to $f$ generals (possibly the commander) are traitors:
1. **Agreement:** All loyal generals decide on the **same** plan.
2. **Validity:** If the commander is loyal, every loyal lieutenant obeys the commander's order.
3. **Termination:** Every loyal general eventually decides.

- **Fundamental Bound:** With unauthenticated (oral) messages, Byzantine Agreement is possible **if and only if**:
  $$N \ge 3f + 1$$
  *(Example: To tolerate $f = 1$ Byzantine traitor, at least $N = 4$ generals are required; with $N = 3$ and $f = 1$, a loyal lieutenant cannot distinguish a traitorous commander from a traitorous peer!)*
- **Oral Messages Algorithm $OM(f)$:** Uses $f + 1$ rounds of message exchange where each lieutenant relays received values to others and takes the **majority vote** at each level.

### 1.3 FLP Impossibility of Consensus & Randomized Agreement
- **FLP Impossibility Theorem (Fischer, Lynch, Paterson, 1985):**  
  In an **asynchronous** distributed system (arbitrary message delays), **no deterministic consensus protocol can guarantee both safety and liveness** even if **at most one process can fail by crashing ($f = 1$)**.
- **Overcoming FLP:**
  1. **Partial Synchrony / Failure Detectors** (e.g., Paxos, Raft).
  2. **Randomized Distributed Agreement (e.g., Ben-Or's Algorithm):** Relaxes deterministic termination. When nodes cannot reach a clear supermajority, they flip a **random coin** to break symmetry. It **always guarantees safety** and reaches agreement with **probability $1$** in expected finite rounds.

---

## 2. Replicated Data Management

### 2.1 Concepts, Issues & CAP Theorem
Replication stores copies of data on multiple nodes to improve **availability, fault tolerance, and read scalability**.
- **Core Issue (Consistency vs. Availability):** Keeping replicas identical requires synchronization overhead. Under **Brewer's CAP Theorem**, during a network **Partition (P)**, a distributed data store must choose between **Consistency (C)** and **Availability (A)**.

### 2.2 Database Replication Techniques
- **Primary-Copy (Single-Master):** One primary handles all writes and propagates updates to backups (no write-write conflicts; primary is a bottleneck).
- **Multi-Master (Update-Anywhere):** Any replica accepts writes; requires conflict detection/resolution (timestamps, vector clocks, CRDTs).
- **Eager (Synchronous) vs. Lazy (Asynchronous):**
  - *Eager:* Updates all replicas (or a write quorum) before committing via **2PC** (strong consistency, higher latency).
  - *Lazy:* Commits locally and propagates updates asynchronously in the background (**eventual consistency**, fast writes).

### 2.3 Atomic Multicast
**Atomic Multicast** delivers messages to a group of replicas with two guarantees:
1. **All-or-Nothing (Atomicity):** Either **all** non-faulty replicas deliver message $m$, or **none** do.
2. **Total Ordering:** All non-faulty replicas deliver all messages in the **exact same order**.

Atomic multicast allows **Active (State Machine) Replication**: if all replicas start in the same state and execute deterministic operations in the same order, they remain identical.

### 2.4 Update Propagation
1. **What is Propagated?**
   - *Notification (Invalidation):* Only signal that data changed (low bandwidth; used when read-to-write ratio is low).
   - *Data (State):* Send the modified data values (passive replication).
   - *Operation (Command):* Send the update operation to execute locally (active replication).
2. **Pull vs. Push vs. Epidemic (Gossip):**
   - *Push:* Server proactively sends updates to replicas (good when read-to-write ratio is high).
   - *Pull:* Replicas poll server for updates when needed.
   - *Epidemic / Gossip Protocols:* Nodes periodically exchange updates with randomly chosen peers (**anti-entropy** / **rumor mongering**), achieving resilient eventual consistency.

---

## 3. CORBA Case Study

### 3.1 Introduction to CORBA
**CORBA (Common Object Request Broker Architecture)**, standardized by the **Object Management Group (OMG)**, is a vendor-neutral middleware specification enabling **language-independent and platform-independent** communication between distributed objects (e.g., a C++ client invoking a Java server object).

### 3.2 CORBA Architecture
```
  [Client] ──► [IDL Stub] / [DII] ──► [ORB Core] ══(IIOP / TCP)══► [ORB Core] ──► [POA] ──► [IDL Skeleton] ──► [Servant]
```

**Key Architectural Components:**
1. **ORB (Object Request Broker):** Core communication bus that locates target objects, marshals parameters, transmits requests, and returns results transparently.
2. **OMG IDL (Interface Definition Language):** Language-neutral specification of object interfaces (methods, arguments, exceptions). Compiled into **Client Stubs** and **Server Skeletons** for specific languages (C++, Java, Python).
3. **IIOP (Internet Inter-ORB Protocol):** Standard wire protocol (GIOP mapped over TCP/IP) allowing ORBs from different vendors to interoperate.
4. **POA (Portable Object Adapter):** Connects concrete server objects (**Servants**) to the ORB, manages object lifecycle, activation, and **IORs (Interoperable Object References)**.
5. **DII & DSI (Dynamic Invocation / Dynamic Skeleton Interface):** Allow clients/servers to construct and handle calls at runtime without compile-time stubs, using the **Interface Repository (IR)**.

### 3.3 CORBA RMI (Remote Method Invocation Flow)
1. Client obtains an **IOR** (e.g., from the CORBA Naming Service).
2. Client invokes a method on the local **IDL Stub** (or via DII).
3. Stub marshals parameters into **CDR (Common Data Representation)** and passes them to the client ORB.
4. Client ORB sends the request over **IIOP** to the server ORB.
5. Server ORB routes the request via the **POA** to the **IDL Skeleton**, which unmarshals parameters and invokes the **Servant** method.
6. Return value (or exception) follows the reverse path back to the client.

### 3.4 CORBA Services (COS — Common Object Services)
OMG defines 15 standard system-level services built on top of the ORB:
- **Naming Service:** Maps hierarchical human-readable names to IORs (white pages).
- **Trading Service:** Finds objects by properties/capabilities (yellow pages).
- **Event & Notification Services:** Asynchronous publish-subscribe event channels.
- **Transaction Service (OTS):** Distributed ACID transactions with 2PC.
- **Security Service:** Authentication, encryption, and access control.
- **Concurrency Control, Persistence, and Life Cycle Services.**

---

## 4. RTU Exam Practice Questions

1. **Short Answer:** Distinguish between **Fault, Error, and Failure**. Compare Backward and Forward error recovery.
2. **Long Answer:** State the **Byzantine Generals Problem** and explain why $N \ge 3f + 1$ nodes are required to tolerate $f$ Byzantine faults.
3. **Medium Answer:** State the **FLP Impossibility Theorem** for asynchronous consensus. How do **Randomized Distributed Agreement** protocols overcome it?
4. **Long Answer:** Explain **Replicated Data Management**: Eager vs. Lazy replication, **Atomic Multicast**, and **Push/Pull/Epidemic (Gossip)** update propagation.
5. **Long Answer:** Draw and explain the **CORBA Architecture** (ORB, IDL, IIOP, POA, DII/DSI), **CORBA RMI** flow, and any four **CORBA Services**.
