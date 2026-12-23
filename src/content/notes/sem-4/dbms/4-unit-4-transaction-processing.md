---
title: "Unit 4: Transaction Processing"
subject: "DBMS"
semester: 4
year: 2
unitNumber: 4
description: "Complete RTU 4th Sem (4CS4-05) DBMS Unit 4 notes: Transaction States, ACID Properties, Concurrent Executions, Need for Serializability, Conflict vs View Serializability, Precedence Graph Testing, Recoverable & Cascadeless Schedules."
topics:
  - "Transaction States & ACID"
  - "Concurrent Executions"
  - "Need for Serializability"
  - "Conflict vs View Serializability"
  - "Precedence Graph Testing"
  - "Recoverable & Cascadeless Schedules"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction to Transactions & Transaction States

A **Transaction** is a single logical unit of work in a DBMS that accesses and possibly modifies database items. A transaction must either execute **completely** or have **no effect** at all.

Basic operations inside a transaction $T_i$:
- **`READ(X)`**: Transfers data item $X$ from disk into $T_i$'s local buffer in main memory.
- **`WRITE(X)`**: Transfers the modified value of $X$ from $T_i$'s local buffer back to disk.
- **`COMMIT`**: Permanently saves all changes made by $T_i$.
- **`ROLLBACK` / `ABORT`**: Undoes all changes made by $T_i$ if an error occurs.

### Transaction State Diagram
During its lifetime, a transaction transitions through the following states:

```text
                       [Committed]
                           ^
                           | (All writes succeed)
[Active] ---------> [Partially Committed]
   |                       |
   | (Failure)             | (Failure / Crash)
   v                       v
[Failed] -----------> [Aborted]
```

1. **Active**: The initial state while the transaction is executing `READ` and `WRITE` operations.
2. **Partially Committed**: Entered right after the final statement has been executed, before changes are flushed safely to disk.
3. **Committed**: Entered after successful completion; changes are now permanent in the database.
4. **Failed**: Entered if normal execution cannot proceed (e.g., hardware crash, power failure, integrity violation).
5. **Aborted**: Entered after the transaction is rolled back and the database is restored to its state prior to the transaction. From here, the DBMS either **restarts** or **kills** the transaction.

---

## 2. Transaction Properties (ACID Properties)

To guarantee database reliability despite concurrent users and system crashes, every transaction must satisfy four **ACID** properties:

| Property | Meaning | Handled By |
| :--- | :--- | :--- |
| **A — Atomicity** | *"All or nothing"*: Either all operations of the transaction complete, or none are reflected in the database. | Transaction / Recovery Manager |
| **C — Consistency** | Execution of a transaction in isolation must preserve all database integrity constraints (e.g., total money before and after a bank transfer remains equal). | Application Programmer & DBMS Constraints |
| **I — Isolation** | Multiple transactions executing concurrently must not interfere with each other; intermediate results remain hidden until commit. | Concurrency Control Manager |
| **D — Durability** | Once a transaction commits, its changes persist permanently even if a system or power failure occurs immediately afterward. | Recovery Manager (via Logs) |

---

## 3. Concurrent Executions

A **Schedule** is a chronological sequence of operations (`READ`, `WRITE`, `COMMIT`, `ABORT`) from a set of concurrent transactions.
- **Serial Schedule**: Transactions execute one after another with no interleaving (always consistent, but slow).
- **Non-Serial (Concurrent) Schedule**: Operations of multiple transactions are interleaved on the CPU.

### Why Allow Concurrent Executions?
1. **Improved Throughput**: While one transaction waits for slow disk I/O, the CPU executes another transaction.
2. **Reduced Average Response Time**: Short transactions don't get stuck waiting behind long transactions.
3. **Better Resource Utilization**: Keeps CPU and disk busy simultaneously.

### Anomalies in Uncontrolled Concurrency
Without proper isolation, interleaving causes four classic anomalies:
1. **Dirty Read (Write-Read / W-R Conflict)**: $T_2$ reads uncommitted data written by $T_1$, and $T_1$ later aborts.
2. **Lost Update (Write-Write / W-W Conflict)**: $T_1$ and $T_2$ both read $X$ and write new values; the second write overwrites the first.
3. **Unrepeatable Read (Read-Write / R-W Conflict)**: $T_1$ reads $X$ twice and gets two different values because $T_2$ modified $X$ in between.
4. **Phantom Read**: $T_1$ runs a range query twice and sees new rows inserted by $T_2$ on the second run.

---

## 4. Need for Serializability

A concurrent (non-serial) schedule is safe **only if** it leaves the database in the exact same state as some **serial schedule** of the same transactions.
- **Serializability** is the formal criterion for correctness of concurrent schedules.
- With $n$ transactions, there are $n!$ possible serial schedules. A schedule is **serializable** if it is equivalent to *at least one* of those $n!$ serial schedules.

---

## 5. Conflict Serializability vs. View Serializability

### 1. Conflicting Operations
Two operations $O_i$ and $O_j$ **conflict** if and only if:
1. They belong to **different transactions** ($T_i \neq T_j$),
2. They access the **same data item** ($X$), and
3. **At least one** of them is a **`WRITE`** operation (`R-W`, `W-R`, or `W-W`). *(Note: `R-R` never conflicts.)*

### 2. Conflict Serializability
- Two schedules are **Conflict Equivalent** if one can be transformed into the other by swapping adjacent **non-conflicting** operations.
- A schedule $S$ is **Conflict Serializable** if it is conflict equivalent to a serial schedule.

### 3. View Serializability
A weaker (more general) notion of equivalence based on what values transactions *read* and *write*. Two schedules $S_1$ and $S_2$ are **View Equivalent** if:
1. **Initial Read**: If $T_i$ reads the initial value of $X$ in $S_1$, $T_i$ must also read the initial value of $X$ in $S_2$.
2. **Updated Read (Reads-From)**: If $T_i$ reads a value of $X$ written by $T_j$ in $S_1$, $T_i$ must also read the value of $X$ written by $T_j$ in $S_2$.
3. **Final Write**: The transaction that performs the final `WRITE(X)` in $S_1$ must also perform the final `WRITE(X)` in $S_2$.

A schedule is **View Serializable** if it is view equivalent to some serial schedule.

> **RTU Exam Tip:** Every **Conflict Serializable** schedule is **View Serializable**, but the converse is **not** true. A schedule that is View Serializable *without* being Conflict Serializable always contains a **Blind Write** (a transaction writes $X$ without reading $X$ first).

| Feature | Conflict Serializability | View Serializability |
| :--- | :--- | :--- |
| **Basis** | Order of conflicting operations | Values read (initial/updated) & final writes |
| **Testing Complexity** | Easy — $O(V + E)$ via Precedence Graph | **NP-Complete** in general |
| **Relationship** | Strict subset of View Serializable | Superset (allows some schedules with blind writes) |

---

## 6. Testing for Serializability (Precedence Graph)

To test if a schedule $S$ is **Conflict Serializable**, construct a directed **Precedence (Serialization) Graph** $G = (V, E)$:
1. **Vertices ($V$)**: Create one node for each transaction $T_i$ in $S$.
2. **Edges ($E$)**: Add a directed edge $T_i \to T_j$ whenever an operation in $T_i$ **conflicts** with and **precedes** an operation in $T_j$:
   - $T_i$ performs `READ(X)` before $T_j$ performs `WRITE(X)`.
   - $T_i$ performs `WRITE(X)` before $T_j$ performs `READ(X)`.
   - $T_i$ performs `WRITE(X)` before $T_j$ performs `WRITE(X)`.
3. **Decision Rule**:
   - If $G$ contains **no cycle** (DAG), $S$ is **Conflict Serializable**. A **Topological Sort** of $G$ gives the equivalent serial order.
   - If $G$ contains **a cycle**, $S$ is **NOT Conflict Serializable**.

### Worked Example
Consider schedule $S$:
$R_1(A),\; W_1(A),\; R_2(A),\; W_2(A),\; R_2(B),\; W_2(B),\; R_1(B),\; W_1(B)$
- On item $A$: $W_1(A)$ precedes $R_2(A)$ $\implies$ edge **$T_1 \to T_2$**.
- On item $B$: $W_2(B)$ precedes $R_1(B)$ $\implies$ edge **$T_2 \to T_1$**.
- **Cycle**: $T_1 \to T_2 \to T_1 \implies$ **$S$ is NOT Conflict Serializable**.

---

## 7. Recoverable & Cascadeless Schedules

Serializability ensures consistency, while **Recoverability** ensures correctness when transactions **abort/fail**.

### 1. Recoverable Schedule
A schedule is **Recoverable** if whenever transaction $T_j$ reads a data item previously written by $T_i$, **$T_i$ commits before $T_j$ commits**.
- *Why?* If $T_j$ committed before $T_i$ and $T_i$ later aborted, $T_j$ would have committed based on invalid ("dirty") data—which cannot be undone (**Irrecoverable Schedule**).

### 2. Cascading Rollback
Even in a recoverable schedule, if $T_i$ aborts before committing, any transaction $T_j$ that read uncommitted data from $T_i$ must also abort, which can force $T_k$ to abort—a **Cascading Rollback**.

### 3. Cascadeless Schedule (ACA — Avoids Cascading Aborts)
A schedule is **Cascadeless** if for every pair of transactions $T_i$ and $T_j$ where $T_j$ reads a data item written by $T_i$, **$T_i$ commits before $T_j$ performs that `READ`**.
- Every Cascadeless schedule is **automatically Recoverable**.

### 4. Strict Schedule
A schedule is **Strict** if no transaction $T_j$ can **read OR write** a data item $X$ written by $T_i$ until $T_i$ either **commits or aborts**.
- Strict schedules are easy to recover using before-images in undo logs.

### Hierarchy of Schedules
$$\text{Strict} \subset \text{Cascadeless} \subset \text{Recoverable}$$

---

## 8. RTU Exam Important Questions (Unit 4)

1. Draw the **Transaction State Diagram** and explain each state in detail.
2. Explain **ACID Properties** of a transaction with real-world examples.
3. Why are **concurrent executions** needed? Explain **Dirty Read, Lost Update, and Unrepeatable Read** anomalies.
4. Differentiate between **Conflict Serializability** and **View Serializability** with suitable examples.
5. Explain how to test a schedule for **Conflict Serializability** using a **Precedence Graph** (with a numerical example).
6. Define **Recoverable**, **Cascadeless**, and **Strict** schedules. Show that every Cascadeless schedule is Recoverable, and explain **Cascading Rollback**.
