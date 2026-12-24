---
title: "Unit 5: Concurrency Control & Database Recovery"
subject: "DBMS"
semester: 4
year: 2
unitNumber: 5
description: "Complete RTU 4th Sem (4CS4-05) DBMS Unit 5 notes: Lock-Based Protocols (2PL, Strict/Rigorous/Conservative 2PL), Timestamp-Based Protocols & Thomas Write Rule, Validation-Based Protocols, Deadlock Handling (Wait-Die, Wound-Wait, Wait-For Graph), Database Failures, Shadow Paging, Log-Based Recovery (Deferred & Immediate), and Recovery with Concurrent Transactions."
topics:
  - "Lock-Based Protocols & 2PL"
  - "Timestamp & Validation Protocols"
  - "Deadlock Handling"
  - "Database Failures"
  - "Shadow Paging & Log-Based Recovery"
  - "Recovery with Concurrent Transactions"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Lock-Based Protocols

A **Lock** is a mechanism to control concurrent access to a data item $Q$ so that conflicting operations execute in a serializable order.

### Lock Modes & Compatibility Matrix
- **Shared Lock (`S`)**: Obtained before `READ(Q)`. Multiple transactions can hold `S`-locks on $Q$ simultaneously.
- **Exclusive Lock (`X`)**: Obtained before `WRITE(Q)` (allows both read and write). Only **one** transaction can hold an `X`-lock on $Q$.

| Requested \ Held | `S` (Shared) | `X` (Exclusive) |
| :--- | :--- | :--- |
| **`S` (Shared)** | **Yes (Compatible)** | No (Wait) |
| **`X` (Exclusive)** | No (Wait) | No (Wait) |

### Two-Phase Locking (2PL) Protocol
Simple locking alone does not guarantee serializability. **2PL** guarantees **Conflict Serializability** by dividing every transaction's execution into two phases:
1. **Growing Phase**: Transaction may **acquire** locks, but **cannot release** any lock.
2. **Shrinking Phase**: Transaction may **release** locks, but **cannot acquire** any new lock.

*(The point where a transaction acquires its final lock is called the **Lock Point**; transactions are serialized in the order of their lock points.)*

### Variants of 2PL
1. **Strict 2PL**: Holds all **Exclusive (`X`)** locks until the transaction **commits or aborts**. Prevents cascading rollbacks and ensures strict schedules.
2. **Rigorous 2PL**: Holds **both `S` and `X`** locks until commit or abort (most widely used in commercial DBMSs).
3. **Conservative (Static) 2PL**: Requires a transaction to **pre-declare and acquire all locks** before it begins execution. **Deadlock-free**, but reduces concurrency.

---

## 2. Timestamp-Based Protocols

**Timestamp Ordering (TO)** assigns each transaction $T_i$ a unique **Timestamp** $TS(T_i)$ upon entry (using system clock or logical counter). Older transactions have smaller timestamps.

Every data item $Q$ maintains two timestamps:
- **$W\text{-timestamp}(Q)$**: Largest timestamp of any transaction that successfully executed `WRITE(Q)`.
- **$R\text{-timestamp}(Q)$**: Largest timestamp of any transaction that successfully executed `READ(Q)`.

### Basic Timestamp Ordering Rules
1. **When $T_i$ issues `READ(Q)`**:
   - If $TS(T_i) < W\text{-timestamp}(Q)$: $Q$ was already overwritten by a younger transaction $\implies$ **Rollback & Restart $T_i$** with a new timestamp.
   - Else ($TS(T_i) \ge W\text{-timestamp}(Q)$): Execute `READ(Q)` and set $R\text{-timestamp}(Q) = \max(R\text{-timestamp}(Q), TS(T_i))$.
2. **When $T_i$ issues `WRITE(Q)`**:
   - If $TS(T_i) < R\text{-timestamp}(Q)$ or $TS(T_i) < W\text{-timestamp}(Q)$: **Rollback & Restart $T_i$**.
   - Else: Execute `WRITE(Q)` and set $W\text{-timestamp}(Q) = TS(T_i)$.

- **Key Property**: **Deadlock-free** (transactions never wait for locks), though long transactions may face **starvation** due to repeated restarts.

### Thomas Write Rule
An optimization over Basic TO: if $TS(T_i) < W\text{-timestamp}(Q)$ during a `WRITE(Q)` (and $TS(T_i) \ge R\text{-timestamp}(Q)$), the write is **obsolete** (a younger transaction already wrote a newer value). Instead of rolling back $T_i$, **simply ignore the write** and let $T_i$ continue.

---

## 3. Validation-Based (Optimistic) Protocols

**Optimistic Concurrency Control (OCC)** assumes conflicts are rare, so transactions execute without locking and are checked only at commit time. Every transaction $T_i$ goes through **three phases**:

1. **Read Phase**: $T_i$ reads database values and performs all writes on **local temporary variables** (no disk writes yet).
2. **Validation Phase**: Before committing, the DBMS checks if $T_i$'s local writes would violate serializability against concurrent transactions using three timestamps:
   - $Start(T_i)$, $Validation(T_i)$, and $Finish(T_i)$.
   - For any $T_j$ with $Validation(T_j) < Validation(T_i)$, validation succeeds if $Finish(T_j) < Start(T_i)$, OR if $T_j$ finished writing before $T_i$ started validation and $WriteSet(T_j) \cap ReadSet(T_i) = \emptyset$.
3. **Write Phase**: If validation succeeds, local updates are applied to the database. If validation fails, $T_i$ is **aborted and restarted**.

---

## 4. Deadlock Handling

A **Deadlock** occurs when two or more transactions wait indefinitely for locks held by each other (e.g., $T_1$ holds $A$ and waits for $B$; $T_2$ holds $B$ and waits for $A$).

### 1. Deadlock Prevention
Uses transaction timestamps to ensure a wait cycle can never form:
- **Wait-Die Scheme (Non-Preemptive)**:
  - If an **older** transaction $T_i$ requests a lock held by a **younger** $T_j$: **$T_i$ waits**.
  - If a **younger** $T_i$ requests a lock held by an **older** $T_j$: **$T_i$ dies (rolls back)** and restarts with its *original* timestamp.
- **Wound-Wait Scheme (Preemptive)**:
  - If an **older** $T_i$ requests a lock held by a **younger** $T_j$: **$T_i$ wounds (aborts) $T_j$** and takes the lock.
  - If a **younger** $T_i$ requests a lock held by an **older** $T_j$: **$T_i$ waits**.
- **Lock Timeout**: A transaction waiting longer than a threshold automatically aborts.

### 2. Deadlock Detection & Recovery
- **Wait-For Graph (WFG)**: A directed graph $G = (V, E)$ where vertices are active transactions and an edge $T_i \to T_j$ means $T_i$ is waiting for a lock held by $T_j$.
- A deadlock exists **if and only if** the Wait-For Graph contains a **cycle**.
- **Recovery**: Choose a **victim transaction** (minimizing rollback cost: work done so far, locks held, etc.) and **roll it back** (totally or partially to a savepoint).

---

## 5. Database Failures

To design recovery mechanisms, DBMSs classify failures into three categories:
1. **Transaction Failure**:
   - *Logical Error*: Bad input, division by zero, integrity constraint violation.
   - *System Error*: Deadlock abort or resource limit reached.
2. **System Crash**: Power failure, OS panic, or hardware fault that halts the CPU. **Volatile memory (RAM)** is lost, but **non-volatile disk storage** remains intact (Fail-Stop assumption).
3. **Disk / Media Failure**: Disk head crash or storage block corruption destroying data on disk. Recovered using **archival backups** + **logs** on **stable storage**.

---

## 6. Recovery Schemes

### 1. Shadow Paging
- Maintains **two page tables** during a transaction:
  - **Current Page Table**: Updated as the transaction modifies pages (pointing to newly allocated disk blocks).
  - **Shadow Page Table**: Saved on disk at transaction start and **never modified**.
- **On Commit**: The Shadow Page Table pointer is atomically switched to the Current Page Table.
- **On Crash / Abort**: Simply discard the Current Page Table and revert to the Shadow Page Table (**No-UNDO, No-REDO** needed!).
- **Disadvantages**: Causes high **data fragmentation** (clustering is lost) and is difficult to extend to **concurrent transactions**.

### 2. Log-Based Recovery
A **Log** is an append-only sequence of records on stable storage tracking every update:
- `<T_i, start>`: $T_i$ has started.
- `<T_i, X, V_old, V_new>`: $T_i$ updated item $X$ from $V_{old}$ to $V_{new}$.
- `<T_i, commit>` / `<T_i, abort>`: $T_i$ finished.

Two primary log-based strategies:

| Strategy | When Disk Is Modified | Crash Recovery Actions |
| :--- | :--- | :--- |
| **Deferred Modification** *(No-UNDO / REDO)* | Writes are buffered and applied to disk **only after `COMMIT`** | Ignore uncommitted transactions (nothing on disk); **REDO** committed transactions using `V_new`. |
| **Immediate Modification** *(UNDO / REDO)* | Writes may reach disk **before `COMMIT`** (requires **Write-Ahead Logging / WAL**: log record must hit disk before data page) | **UNDO** uncommitted transactions using `V_old` (backward); **REDO** committed transactions using `V_new` (forward). |

### Checkpoints
Scanning the entire log from the beginning after a crash is slow. Periodically, the DBMS creates a **Checkpoint**:
1. Flushes all log records and modified buffer pages to disk.
2. Writes a `<checkpoint L>` record (where $L$ is the list of currently active transactions).
- During recovery, only transactions active at or started *after* the last checkpoint need to be inspected.

---

## 7. Recovery with Concurrent Transactions

When multiple transactions run concurrently (typically under **Strict 2PL**), recovery must coordinate both **committed** and **uncommitted** transactions:

1. **Active Transaction List ($L$)**: At `<checkpoint L>`, the DBMS records all transactions currently active.
2. **Analysis / Forward REDO Phase**:
   - Start from the latest `<checkpoint L>` and scan **forward** to the end of the log.
   - Maintain two lists: `undo-list` (initialized to $L$, adding transactions on `<T_i, start>`, removing on `<T_i, commit>`/`abort>`) and `redo-list`.
   - **REDO** all updates of transactions in `redo-list` (or repeat history for all logged updates in ARIES).
3. **Backward UNDO Phase**:
   - Scan **backward** from the end of the log.
   - For every update belonging to a transaction still in `undo-list`, restore $V_{old}$ and write a **Compensation Log Record (CLR)** so that if a crash occurs *during recovery*, the undo is never repeated.
   - Write `<T_i, abort>` once $T_i$ is completely undone.

---

## 8. RTU Exam Important Questions (Unit 5)

1. Explain **Two-Phase Locking (2PL)** protocol. Differentiate between **Strict 2PL**, **Rigorous 2PL**, and **Conservative 2PL**.
2. Explain **Timestamp-Based Concurrency Control** and **Thomas Write Rule** with examples.
3. Describe the three phases of **Validation-Based (Optimistic) Protocol**.
4. What is a **Deadlock**? Explain **Wait-Die**, **Wound-Wait**, and **Wait-For Graph** deadlock detection.
5. Classify **Database Failures** and explain **Shadow Paging** with its advantages and disadvantages.
6. Differentiate between **Deferred** and **Immediate Database Modification** in Log-Based Recovery. What is **Write-Ahead Logging (WAL)**?
7. Explain how **Checkpoints** and **Recovery with Concurrent Transactions** work in a DBMS.
