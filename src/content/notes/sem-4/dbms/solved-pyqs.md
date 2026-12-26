---
title: "Solved PYQs"
subject: "DBMS"
semester: 4
year: 2
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Database Management System (RTU Semester 4 — 4AID4-05 / 4CAI4-05, Code 4E1305) for April–May 2026, 2025, and 2024."
topics:
  - "ER Model, Relational Model & Relational Algebra"
  - "SQL Queries, Joins, Aggregation & Triggers"
  - "Functional Dependencies, Closures & Normalization (1NF, 2NF, 3NF, BCNF)"
  - "Transactions, ACID Properties & Serializability"
  - "Concurrency Control (Lock-Based, Timestamp, Wait-Die, Wound-Wait)"
  - "Database Recovery (Log-Based, Immediate/Deferred Update, Shadow Paging) & Deadlock Handling"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 4 Database Management System** (`4AID4-05` / `4CAI4-05`, Paper Code `4E1305`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. IV-Sem (Main/Back) Exam April–May 2026 (`4E1305`)

- **Course / Subject:** `4AID4-05` Database Management System (`CS, IT, AID, CAI, CCS, CDS, CIT, CSR`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Define DBMS.
**Answer:**  
A **Database Management System (DBMS)** is a software system that enables users to define, create, store, retrieve, update, and manage interrelated data efficiently and securely (e.g., MySQL, PostgreSQL, Oracle).

---

#### Q.2 What is DBA? Mention the functionalities of DBA.
**Answer:**  
A **Database Administrator (DBA)** is the person responsible for managing and controlling the entire database environment.  
**Functionalities:** Schema definition, security & authorization, backup & recovery, performance tuning, and storage management.

---

#### Q.3 Why do we need normalization?
**Answer:**  
**Normalization** is needed to eliminate **data redundancy** and prevent **insertion, update, and deletion anomalies**, ensuring data integrity and consistent relational schema design.

---

#### Q.4 Define entity and attribute in ER model.
**Answer:**  
- **Entity:** A real-world distinguishable object or concept with independent existence (e.g., `Student`, `Course`).
- **Attribute:** A property or characteristic that describes an entity (e.g., `Roll_No`, `Name`, `Age`).

---

#### Q.5 What is weak entity and strong entity?
**Answer:**  
- **Strong Entity:** Has its own primary key to uniquely identify its instances (e.g., `Employee`).
- **Weak Entity:** Lacks a sufficient primary key of its own and depends on an owner (strong) entity for identification (e.g., `Dependent` of an `Employee`).

---

#### Q.6 What is selection and projection operation in relational algebra?
**Answer:**  
- **Selection ($\sigma_p(R)$):** Filters **rows (tuples)** from relation $R$ that satisfy predicate $p$.
- **Projection ($\pi_{A_1, \dots, A_k}(R)$):** Extracts specific **columns (attributes)** from relation $R$ and eliminates duplicate tuples.

---

#### Q.7 What is a nested query in SQL? What are the types of nested queries?
**Answer:**  
A **nested query (subquery)** is a SQL query embedded inside another SQL query (`SELECT`, `INSERT`, `UPDATE`, or `DELETE`).  
**Types:**
1. **Non-correlated (Independent) Subquery:** Executes once before the outer query.
2. **Correlated Subquery:** References columns from the outer query and executes once per outer row.

---

#### Q.8 Define functional dependency with the help of an example.
**Answer:**  
A **Functional Dependency (FD)** $X \to Y$ in relation $R$ means that if two tuples agree on attribute(s) $X$, they must also agree on attribute(s) $Y$.  
*Example:* In `Student(Roll_No, Name, Dept)`, `Roll_No -> Name` because each roll number uniquely determines the student's name.

---

#### Q.9 What is a transaction?
**Answer:**  
A **transaction** is a logical unit of database work consisting of one or more read/write operations that must execute **atomically** (either all operations succeed or none take effect) while preserving database consistency.

---

#### Q.10 What is deadlock in DBMS?
**Answer:**  
**Deadlock** is a state where two or more transactions wait indefinitely for each other to release locks on data items held by one another, preventing any of them from proceeding.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain File System vs DBMS.
**Answer:**

| Basis | Traditional File System | DBMS |
| :--- | :--- | :--- |
| **Data Redundancy** | High; same data duplicated across files | Controlled and minimized via normalization |
| **Data Consistency** | Poor; updates in one file may miss others | High; centralized control keeps data consistent |
| **Data Independence** | Tightly coupled; program depends on file format | Logical and physical data independence |
| **Concurrency Control** | Not supported; concurrent writes corrupt files | Built-in locking/timestamping prevents conflicts |
| **Security & Integrity** | Basic OS file permissions only | Fine-grained access control & integrity constraints |
| **Crash Recovery** | Manual; high risk of data loss | Automatic log/checkpoint-based recovery |

---

#### Q.2 Describe key constraints and participation constraints in ER model.
**Answer:**  
1. **Key Constraints (Cardinality Ratios):**  
   Specify the maximum number of relationship instances an entity can participate in:
   - **1:1 (One-to-One):** Each entity in $A$ associates with at most one in $B$ (e.g., `Department` managed by one `Manager`).
   - **1:N (One-to-Many):** One entity in $A$ associates with many in $B$, but each in $B$ with at most one in $A$ (e.g., `Department` has many `Employees`).
   - **M:N (Many-to-Many):** Entities in both sets can associate with multiple entities in the other (e.g., `Student` enrolls in `Course`).
2. **Participation Constraints:**  
   Specify whether every entity in an entity set *must* participate in a relationship:
   - **Total Participation (Double Line):** Every entity must participate in at least one relationship instance (e.g., every `Loan` must belong to a `Customer`).
   - **Partial Participation (Single Line):** Some entities may not participate (e.g., not every `Employee` manages a `Department`).

---

#### Q.3 Explain different types of joins in relational algebra.
**Answer:**  
A **Join** combines related tuples from two relations $R$ and $S$:
1. **Theta Join ($R \bowtie_\theta S$):** Combines tuples from $R$ and $S$ satisfying an arbitrary condition $\theta$ (e.g., $R.A < S.B$).
2. **Equijoin:** A special Theta Join where $\theta$ uses only equality (`=`) comparisons.
3. **Natural Join ($R \bowtie S$):** Automatically joins on all common attributes with equal values and removes duplicate columns.
4. **Outer Joins** (retain unmatched tuples padded with `NULL`):
   - **Left Outer Join ($R \bowtie_{\text{left}} S$):** Keeps all tuples from $R$.
   - **Right Outer Join ($R \bowtie_{\text{right}} S$):** Keeps all tuples from $S$.
   - **Full Outer Join ($R \bowtie_{\text{full}} S$):** Keeps all tuples from both $R$ and $S$.

---

#### Q.4 Explain about the following clauses with example queries: (i) Group by, (ii) Order by, (iii) Aggregation functions.
**Answer:**

1. **`GROUP BY`:** Groups rows sharing identical values in specified columns so aggregate functions can be computed per group.
   ```sql
   SELECT dept_id, COUNT(*) AS emp_count
   FROM Employee
   GROUP BY dept_id;
   ```
2. **`ORDER BY`:** Sorts the query result set in ascending (`ASC`, default) or descending (`DESC`) order.
   ```sql
   SELECT emp_name, salary
   FROM Employee
   ORDER BY salary DESC;
   ```
3. **Aggregation Functions:** Perform calculations on a set of rows and return a single summary value (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`).
   ```sql
   SELECT AVG(salary) AS avg_sal, MAX(salary) AS max_sal
   FROM Employee;
   ```

---

#### Q.5 Explain Boyce-Codd Normal Form (BCNF).
**Answer:**  
A relation schema $R$ is in **Boyce-Codd Normal Form (BCNF)** if and only if for every non-trivial functional dependency $X \to Y$ holding in $R$ (where $Y \not\subseteq X$):
- **$X$ is a superkey of $R$.**

**How BCNF differs from 3NF:**  
3NF allows $X \to Y$ if $Y$ is a prime attribute (part of a candidate key), even if $X$ is not a superkey. BCNF removes this exception, making it strictly stronger than 3NF and eliminating all redundancy caused by functional dependencies.

*Example:* In `Enroll(Student, Course, Instructor)` with FDs `{Student, Course} -> Instructor` and `Instructor -> Course`, `Instructor` is not a superkey, so it violates BCNF and is decomposed into `(Instructor, Course)` and `(Student, Instructor)`.

---

#### Q.6 Describe ACID properties of a transaction.
**Answer:**  
Every database transaction must satisfy four **ACID** properties:
1. **Atomicity (*"All or Nothing"*):** Either all operations of a transaction are reflected in the database, or none are (if it fails, changes are rolled back).
2. **Consistency:** Execution of a transaction in isolation preserves all database integrity constraints, moving the database from one valid state to another.
3. **Isolation:** Concurrent transactions execute without interfering with each other; intermediate uncommitted results are hidden from other transactions.
4. **Durability:** Once a transaction commits, its changes persist permanently in non-volatile storage, even after power loss or system crash.

---

#### Q.7 Explain conflict serializability with the help of an example.
**Answer:**  
Two operations in a schedule **conflict** if they belong to different transactions, access the **same data item**, and at least one is a **write** (`R-W`, `W-R`, or `W-W`).  
A schedule $S$ is **conflict serializable** if it can be transformed into a serial schedule by swapping non-conflicting operations, which is equivalent to its **precedence (serialization) graph** being **acyclic**.

**Example:**  
Consider schedule $S$:
- $T_1$: `R(A)`, `W(A)`
- $T_2$: `R(A)`, `W(A)`
- Order in $S$: $T_1:R(A) \to T_2:R(A) \to T_1:W(A) \to T_2:W(A)$.
- Conflicts:
  - $T_1:R(A)$ before $T_2:W(A)$ $\implies$ edge $T_1 \to T_2$.
  - $T_2:R(A)$ before $T_1:W(A)$ $\implies$ edge $T_2 \to T_1$.
- Since the precedence graph has a cycle ($T_1 \to T_2 \to T_1$), $S$ is **not conflict serializable**.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Design an ER diagram for a university database and explain all components.
**Answer:**  
A **University Database** models students, courses, instructors, departments, and classrooms.

```text
  +------------+          (1)  belongs_to  (N)          +-------------+
  | Department |--------------------------------------->|   Student   |
  +------------+                                        +-------------+
   |  (Dept_ID*, DName, Budget)                           |  (Roll_No*, Name, DOB)
   |                                                      |
   | (1) offers                                           | (M)
   v (N)                                                  v
  +------------+    (N)   enrolls_in (M)                (enrolls)
  |   Course   |<-----------------------------------------+
  +------------+
   |  (Course_ID*, Title, Credits)
   | (N)
   | taught_by
   v (1)
  +------------+
  | Instructor |  (Inst_ID*, Name, Salary)
  +------------+
```
*(Key attributes marked with `*`)*

**Components Explained:**
1. **Entities:**
   - `Department`: Attributes `Dept_ID` (PK), `DName`, `Budget`.
   - `Student`: Attributes `Roll_No` (PK), `Name`, `DOB`, `Address`.
   - `Course`: Attributes `Course_ID` (PK), `Title`, `Credits`.
   - `Instructor`: Attributes `Inst_ID` (PK), `Name`, `Salary`.
2. **Relationships & Cardinalities:**
   - `belongs_to` (`1:N`): One department has many students; each student belongs to one department.
   - `offers` (`1:N`): One department offers multiple courses.
   - `enrolls_in` (`M:N`): A student can enroll in many courses, and each course has many students (can have descriptive attribute `Grade`).
   - `taught_by` (`N:1`): Each course is taught by an instructor; an instructor can teach multiple courses.
3. **Constraints:** Primary keys uniquely identify entity instances; `Student` has total participation in `belongs_to`.

---

#### Q.2 a) Draw and explain the detailed system architecture of DBMS. b) What are the advantages of DBMS?
**Answer:**

**a) Detailed System Architecture of DBMS:**
```text
+-------------------------------------------------------------------+
|   Naive Users     |  Application Programmers |  Sophisticated/DBA |
+-------------------+--------------------------+--------------------+
         |                       |                        |
         v                       v                        v
+-------------------------------------------------------------------+
|                        QUERY PROCESSOR                            |
|  [DDL Interpreter]  [DML Compiler & Optimizer]  [Query Eval Eng]  |
+-------------------------------------------------------------------+
                                 |
                                 v
+-------------------------------------------------------------------+
|                        STORAGE MANAGER                            |
|  [Auth & Integrity] [Transaction Mgr] [File Mgr] [Buffer Mgr]     |
+-------------------------------------------------------------------+
                                 |
                                 v
+-------------------------------------------------------------------+
|                         DISK STORAGE                              |
|     [Data Files]    [Data Dictionary]    [Indices]   [Stats]      |
+-------------------------------------------------------------------+
```
1. **Users & Interfaces:** Naive users (forms), programmers (embedded SQL), analysts (SQL queries), and DBA (admin tools).
2. **Query Processor:**
   - *DDL Interpreter:* Parses DDL statements and stores metadata in the Data Dictionary.
   - *DML Compiler & Optimizer:* Translates DML queries into low-level execution plans and chooses the lowest-cost plan.
   - *Query Evaluation Engine:* Executes the chosen plan.
3. **Storage Manager:**
   - *Authorization & Integrity Manager:* Enforces permissions and constraints.
   - *Transaction Manager:* Ensures ACID properties and concurrency control.
   - *File & Buffer Manager:* Manages disk space allocation and caching pages in RAM.
4. **Disk Storage:** Stores actual tables, metadata (Data Dictionary), B+/hash indices, and statistical data.

**b) Advantages of DBMS:**
1. **Controlled Redundancy & Consistency:** Avoids duplicate data and update anomalies.
2. **Data Sharing & Concurrency Control:** Supports simultaneous multi-user access safely.
3. **Data Security & Integrity:** Enforces user roles, constraints, and validation rules.
4. **Backup & Recovery:** Automatic recovery from hardware/software failures.
5. **Data Independence:** Applications remain insulated from storage changes.

---

#### Q.3 Explain normalization process with 1NF and 2NF with examples.
**Answer:**  
**Normalization** is the systematic process of decomposing relations with anomalies into smaller, well-structured relations without losing information.

1. **First Normal Form (1NF):**  
   A relation is in **1NF** if all attribute domains contain only **atomic (indivisible) values**—no repeating groups or multi-valued attributes.  
   - *Unnormalized:* `Student(Roll_No, Name, Phones)` where `Phones = {9811..., 9822...}`.
   - *1NF:* Split into separate rows:
     `(101, "Aman", 9811...)` and `(101, "Aman", 9822...)`.

2. **Second Normal Form (2NF):**  
   A relation is in **2NF** if it is in **1NF** and has **no partial dependency** (every non-prime attribute is fully functionally dependent on the *entire* candidate key, not a proper subset of it).  
   - *Example (Not in 2NF):* `Enroll(Student_ID, Course_ID, Course_Title, Grade)` with candidate key `(Student_ID, Course_ID)`.
     Here, `Course_ID -> Course_Title` is a **partial dependency** (depends only on `Course_ID`).
   - *Decompose into 2NF:*
     - `Course(Course_ID, Course_Title)`
     - `Enroll(Student_ID, Course_ID, Grade)`
     Now every non-prime attribute depends on the full key of its table.

---

#### Q.4 Explain Wait/Die and Wound/Wait Schemes in transaction management.
**Answer:**  
**Wait-Die** and **Wound-Wait** are **timestamp-based deadlock prevention schemes**. Each transaction $T_i$ receives a unique timestamp $\text{TS}(T_i)$ at startup; smaller timestamp means an **older** transaction. Suppose $T_i$ requests a lock currently held by $T_j$:

1. **Wait-Die Scheme (Non-preemptive):**
   - **If $T_i$ is older than $T_j$ ($\text{TS}(T_i) < \text{TS}(T_j)$):** $T_i$ **waits** for $T_j$ to release the lock.
   - **If $T_i$ is younger than $T_j$ ($\text{TS}(T_i) > \text{TS}(T_j)$):** $T_i$ **dies** (aborts/rolls back) and restarts later with its *original* timestamp.
   - *Rule:* Only older transactions wait for younger ones.

2. **Wound-Wait Scheme (Preemptive):**
   - **If $T_i$ is older than $T_j$ ($\text{TS}(T_i) < \text{TS}(T_j)$):** $T_i$ **wounds** $T_j$ ($T_j$ is forced to abort/roll back and release the lock; $T_i$ proceeds).
   - **If $T_i$ is younger than $T_j$ ($\text{TS}(T_i) > \text{TS}(T_j)$):** $T_i$ **waits** for $T_j$.
   - *Rule:* Older transactions preempt younger ones; younger ones wait.

**Why deadlock is impossible:** In both schemes, wait edges always point monotonically in one timestamp direction (older $\to$ younger in Wait-Die; younger $\to$ older in Wound-Wait), so a cycle can never form.

---

#### Q.5 a) Differentiate specialization and generalization. b) SQL Queries on Sailor–Boats–Reserves.
**Answer:**

**a) Specialization vs. Generalization:**

| Basis | Specialization | Generalization |
| :--- | :--- | :--- |
| **Approach** | **Top-Down** design approach | **Bottom-Up** design approach |
| **Concept** | Splits a higher-level entity into lower-level sub-entities based on distinct characteristics | Combines multiple lower-level entities with common attributes into one superclass |
| **Purpose** | Adds specialized attributes/relationships to subsets | Reduces redundancy by factoring out common attributes |
| **Example** | `Employee` specialized into `Developer` and `Manager` | `Car` and `Truck` generalized into `Vehicle` |

**b) SQL Queries:**  
Schema: `Sailor(sid, sname, age, rating)`, `Boats(bid, bname, bcolor)`, `Reserves(sid, bid, day)`

**i) Find the sailors who have reserved a red boat:**
```sql
SELECT DISTINCT S.sid, S.sname
FROM Sailor S
JOIN Reserves R ON S.sid = R.sid
JOIN Boats B ON R.bid = B.bid
WHERE B.bcolor = 'red';
```

**ii) Find the names of the sailors who have reserved at least two boats:**
```sql
SELECT S.sname
FROM Sailor S
JOIN Reserves R ON S.sid = R.sid
GROUP BY S.sid, S.sname
HAVING COUNT(DISTINCT R.bid) >= 2;
```

**iii) Find the colors of the boats reserved by 'Mohan':**
```sql
SELECT DISTINCT B.bcolor
FROM Boats B
JOIN Reserves R ON B.bid = R.bid
JOIN Sailor S ON R.sid = S.sid
WHERE S.sname = 'Mohan';
```

---

## Paper 2: B.Tech. IV-Sem (Main / Back) Exam. 2025 (`4E1305`)

- **Course / Subject:** `4AID4-05` Database Management System (`CS, IT, AID, CAI, CCS, CDS, CIT`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Why is a DBMS preferred over a traditional file system?
**Answer:**  
A DBMS eliminates data redundancy, ensures data consistency and integrity, supports concurrent multi-user access, provides fine-grained security, and offers automated crash recovery—none of which traditional file systems provide effectively.

---

#### Q.2 What is the difference between a weak entity and a strong entity?
**Answer:**  
A **strong entity** has its own primary key and exists independently (e.g., `Customer`), whereas a **weak entity** depends on an identifying strong entity and uses a partial key + owner's key for identification (e.g., `Loan_Payment`).

---

#### Q.3 Name any two operations of relational algebra with example.
**Answer:**  
1. **Selection ($\sigma$):** $\sigma_{\text{age} > 20}(\text{Student})$ selects students older than 20.
2. **Projection ($\pi$):** $\pi_{\text{name}, \text{dept}}(\text{Student})$ retrieves only student names and departments.

---

#### Q.4 What is ODBC? How does it differ from JDBC?
**Answer:**  
- **ODBC (Open Database Connectivity):** Microsoft's C/C++-based standard API for accessing databases across platforms.
- **JDBC (Java Database Connectivity):** Java's platform-independent API for connecting Java applications to databases. JDBC is object-oriented and pure-Java, whereas ODBC is procedural (C-based).

---

#### Q.5 Explain the concepts of Primary Key.
**Answer:**  
A **Primary Key** is a minimal attribute (or set of attributes) chosen to uniquely identify every tuple in a relation. It must satisfy two rules: **uniqueness** (no duplicates) and **non-nullability** (`NOT NULL`).

---

#### Q.6 What is Concurrency?
**Answer:**  
**Concurrency** in DBMS is the simultaneous execution of multiple transactions accessing the same shared database, improving throughput and resource utilization while requiring concurrency control to prevent anomalies.

---

#### Q.7 Draw a neat diagram of database system architecture.
**Answer:**
```text
[Users/Apps] ---> [Query Processor (DDL/DML/Optimizer)]
                           |
                           v
                  [Storage Manager (Tx/File/Buffer Mgr)]
                           |
                           v
                  [Disk Storage (Data/Dictionary/Indices)]
```

---

#### Q.8 What is Entity? Explain with example.
**Answer:**  
An **Entity** is any distinguishable real-world object, person, place, or event about which data is stored in a database. *Example:* `Student` with attributes `(Roll_No, Name, Branch)`.

---

#### Q.9 What is the need of Serializability in transaction processing?
**Answer:**  
**Serializability** ensures that an interleaved (concurrent) execution of transactions produces the exact same final database state as some serial (one-at-a-time) execution, guaranteeing database consistency.

---

#### Q.10 Explain role of Triggers in SQL programming.
**Answer:**  
A **Trigger** is a stored procedural block that automatically executes (`BEFORE` or `AFTER`) when a specific DML event (`INSERT`, `UPDATE`, `DELETE`) occurs on a table—used for auditing, enforcing complex business rules, and maintaining derived values.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain binary, ternary and weak entity relationship with examples.
**Answer:**  
1. **Binary Relationship (Degree 2):** Involves two entity sets.  
   *Example:* `Student` — `enrolls_in` — `Course`.
2. **Ternary Relationship (Degree 3):** Simultaneously links three entity sets when binary relationships cannot capture the combined constraint.  
   *Example:* `Supplier` — `supplies` — `Part` — `Project` (records which supplier supplies which part to which project).
3. **Weak Entity (Identifying) Relationship:** Links a weak entity set to its owner strong entity set (drawn with a double diamond).  
   *Example:* `Employee` (strong) — `has` (identifying relationship) — `Dependent` (weak entity identified by `Emp_ID` + `Dep_Name`).

---

#### Q.2 Define the following with example: (a) Aggregation in E-R model, (b) Data Integrity.
**Answer:**  
**(a) Aggregation in E-R Model:**  
Aggregation is an abstraction mechanism that treats a relationship set (along with its participating entities) as a single higher-level entity so it can participate in another relationship.  
*Example:* An `Employee` works on a `Project` (`Works_On` relationship). Treating `(Employee, Works_On, Project)` as an aggregate entity lets a `Manager` **monitor** the entire work assignment.

**(b) Data Integrity:**  
Data integrity refers to the accuracy, completeness, and consistency of data throughout its lifecycle, enforced via constraints:
- *Entity Integrity:* Primary key cannot be `NULL`.
- *Referential Integrity:* Foreign key must match a primary key in the referenced table or be `NULL`.
- *Domain Integrity:* Values must belong to the defined type/range (e.g., `age >= 18`).

---

#### Q.3 What is Boyce-Codd Normal Forms & 3-NF in detail?
**Answer:**  
1. **Third Normal Form (3NF):**  
   A relation $R$ is in 3NF if it is in 2NF and has **no transitive dependencies** of non-prime attributes on any candidate key. Formally, for every non-trivial FD $X \to A$:
   - Either $X$ is a superkey, **OR**
   - $A$ is a prime attribute (part of some candidate key).
   *Example:* `Emp(Emp_ID, Dept_ID, Dept_Loc)` has `Emp_ID -> Dept_ID` and `Dept_ID -> Dept_Loc` (transitive dependency). Decomposing into `(Emp_ID, Dept_ID)` and `(Dept_ID, Dept_Loc)` achieves 3NF.

2. **Boyce-Codd Normal Form (BCNF):**  
   A stricter version of 3NF where for every non-trivial FD $X \to A$, **$X$ must be a superkey** (the prime-attribute exception of 3NF is removed).  
   - Every BCNF relation is in 3NF, but not every 3NF relation is in BCNF.
   - BCNF guarantees zero FD-based redundancy; 3NF always guarantees lossless-join and dependency-preserving decomposition, whereas BCNF may occasionally sacrifice dependency preservation.

---

#### Q.4 Describe relational algebra selection and projection with example.
**Answer:**  
1. **Selection ($\sigma$):**  
   A unary horizontal filtering operator $\sigma_p(R)$ that returns all tuples from $R$ satisfying boolean condition $p$ (using `=`, `<`, `>`, `AND`, `OR`, `NOT`).  
   - *Example:* $\sigma_{\text{dept}='CS' \land \text{cgpa} \ge 8.0}(\text{Student})$ returns CS students with CGPA $\ge 8.0$.

2. **Projection ($\pi$):**  
   A unary vertical filtering operator $\pi_{A_1, A_2, \dots, A_k}(R)$ that returns only the specified columns and automatically removes duplicate rows (since relational algebra operates on sets).  
   - *Example:* $\pi_{\text{sname}, \text{cgpa}}(\text{Student})$ returns only student names and CGPAs.

---

#### Q.5 What is shadow paging? Explain in detail.
**Answer:**  
**Shadow Paging** is a log-free database recovery technique that maintains two page tables during a transaction's lifetime:
1. **Current Page Table:** Points to the modified pages written on disk during the transaction.
2. **Shadow Page Table:** Points to the original, unmodified pages as of the last consistent state; it is never modified during the transaction.

**Working:**
- When a transaction modifies a page, a **new copy** of that page is allocated on free disk blocks, and the **Current Page Table** is updated to point to it (leaving the original page intact via the Shadow Page Table).
- **On Commit:** The Current Page Table is atomically made the new Shadow Page Table by updating a single pointer on disk, and old unreferenced pages are freed.
- **On Crash/Abort:** Simply discard the Current Page Table; the Shadow Page Table still points to the consistent pre-transaction state (no undo/redo log needed).

**Limitation:** High data fragmentation (pages scatter on disk) and difficulty supporting concurrent transactions.

---

#### Q.6 What is transaction? Explain its ACID properties?
**Answer:**  
A **transaction** is a logical unit of execution (sequence of `read`/`write` operations) that transforms the database from one consistent state to another.

**ACID Properties:**
- **Atomicity:** All-or-nothing execution managed by the Transaction/Recovery Manager.
- **Consistency:** Preserves all integrity constraints before and after execution.
- **Isolation:** Concurrent transactions appear to execute serially without reading dirty/uncommitted data.
- **Durability:** Committed updates survive system crashes via non-volatile logs/storage.

---

#### Q.7 Compare lock-based and timestamp-based concurrency control.
**Answer:**

| Feature | Lock-Based Protocol | Timestamp-Based Protocol |
| :--- | :--- | :--- |
| **Mechanism** | Uses shared/exclusive locks (`S`, `X`) before data access | Assigns unique timestamps $\text{TS}(T_i)$ to order transactions |
| **Deadlock** | **Possible** (e.g., 2PL can deadlock; needs detection/prevention) | **Deadlock-free** (no waiting; conflicting txns abort immediately) |
| **Waiting vs. Abort** | Transactions wait for locks to be released | Conflicting transactions abort and restart with a new timestamp |
| **Starvation** | Possible if locks are unfairly scheduled | Possible if a transaction repeatedly aborts |
| **Best Suited For** | General OLTP workloads with moderate contention | Low-contention or distributed systems |

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain Entity Relationship model. Draw E-R diagram for university management system with complete labelling.
**Answer:**  
The **Entity-Relationship (ER) Model** (introduced by Peter Chen) is a high-level conceptual data model that represents real-world objects (**Entities**), their properties (**Attributes**), and associations among them (**Relationships**) visually before mapping to relational tables.

**ER Diagram for University Management System:**
```text
+------------+  (Dept_ID*, DName)
| Department |
+------------+
  | (1)                | (1)
  | offers             | has_faculty
  v (N)                v (N)
+------------+       +------------+
|   Course   |       |  Faculty   | (Fac_ID*, Name, Designation)
+------------+       +------------+
  ^ (M)                | (1)
  | enrolls_in         | teaches
  | (Grade)            v (N)
  |                  (Course)
+------------+
|  Student   | (Roll_No*, Name, Email, DOB)
+------------+
```
- **Entities & Keys:** `Department(Dept_ID*)`, `Course(Course_ID*, Title, Credits)`, `Faculty(Fac_ID*, Name, Designation)`, `Student(Roll_No*, Name, Email, DOB)`.
- **Relationships:** `offers` (`1:N`), `has_faculty` (`1:N`), `teaches` (`1:N`), `enrolls_in` (`M:N` with descriptive attribute `Grade`).

---

#### Q.2 Functional Dependencies & BCNF Decomposition
**Problem Statement:**  
What are functional dependencies? Give a relation $R(A, B, C, D)$ with dependencies $F = \{A \to B,\; B \to C,\; C \to D\}$, decompose it into **BCNF** and explain the process.

**Solution:**  
A **Functional Dependency (FD)** $X \to Y$ states that the value of attribute set $X$ uniquely determines the value of attribute set $Y$ in relation $R$.

**Step 1: Find Candidate Keys of $R(A, B, C, D)$:**  
Compute attribute closure of $A$:
$$A^+ = \{A\} \xrightarrow{A \to B} \{A, B\} \xrightarrow{B \to C} \{A, B, C\} \xrightarrow{C \to D} \{A, B, C, D\}$$
Since $A$ does not appear on the RHS of any FD, $A$ must be in every candidate key. Thus, the **only candidate key is $A$**.

**Step 2: Check BCNF Violations:**  
For BCNF, the LHS of every non-trivial FD must be a superkey (must contain $A$):
- $A \to B$: $A$ is a superkey (Satisfies BCNF).
- $B \to C$: $B$ is **not** a superkey (**Violates BCNF**).
- $C \to D$: $C$ is **not** a superkey (**Violates BCNF**).

**Step 3: Decompose into BCNF:**
1. Pick $C \to D$ (violates BCNF):  
   Decompose $R(A, B, C, D)$ into:
   - **$R_1(C, D)$** with FD $C \to D$ (Key: $C$ $\implies$ **in BCNF**).
   - **$R_2(A, B, C)$** with FDs $A \to B,\; B \to C$ (Key: $A$).
2. Check $R_2(A, B, C)$:  
   $B \to C$ violates BCNF because $B$ is not a superkey of $R_2$. Decompose $R_2(A, B, C)$ into:
   - **$R_{2a}(B, C)$** with FD $B \to C$ (Key: $B$ $\implies$ **in BCNF**).
   - **$R_{2b}(A, B)$** with FD $A \to B$ (Key: $A$ $\implies$ **in BCNF**).

**Final BCNF Decomposition:**
$$R_1(C, D),\quad R_{2a}(B, C),\quad R_{2b}(A, B)$$
All three relations are in **BCNF**, and the decomposition is both **lossless-join** (common attributes $C$ and $B$ are keys in $R_1$ and $R_{2a}$) and **dependency-preserving** (all original FDs $A \to B$, $B \to C$, $C \to D$ are preserved).

---

#### Q.3 Explain different types of concurrency control technique. Compare their advantages and disadvantages.
**Answer:**  
Concurrency control techniques coordinate simultaneous transactions to preserve serializability and isolation:

1. **Lock-Based Protocols (Two-Phase Locking — 2PL):**
   - Transactions acquire Shared (`S`) or Exclusive (`X`) locks before reading/writing.
   - *Strict 2PL:* Holds all exclusive locks until commit/abort.
   - *Pros:* Guarantees conflict serializability; easy to implement.
   - *Cons:* Can cause deadlocks and lock-waiting overhead.
2. **Timestamp-Ordering Protocols:**
   - Assigns each transaction a unique timestamp $\text{TS}(T_i)$ and orders conflicting operations by timestamp.
   - *Pros:* Completely deadlock-free.
   - *Cons:* Higher abort/restart rate under high contention; possible starvation.
3. **Validation-Based (Optimistic) Protocols:**
   - Executes in three phases: Read $\to$ Validation $\to$ Write. Checks for conflicts only at commit time.
   - *Pros:* Zero locking overhead; fast when conflicts are rare.
   - *Cons:* Costly rollbacks if conflicts occur frequently.
4. **Multiversion Concurrency Control (MVCC):**
   - Maintains multiple versions of a data item so readers never block writers and writers never block readers.
   - *Pros:* High read concurrency (used in PostgreSQL, Oracle).
   - *Cons:* Extra storage overhead and garbage collection of old versions.

---

#### Q.4 SQL Table Creation & Operations on `Employee`
**Problem Statement:**  
Create a table called `Employee` that contains attributes `(EMPNO, ENAME, JOB, MGR, SAL)` and execute:
1. Add a column `commission` with domain to the `Employee` table.
2. Insert any five records into the table.
3. Update the column details of `job`.
4. Rename a column of `Employee` table using `ALTER` command.
5. Delete the employee whose `Empno` is `105`.

**Solution:**

```sql
-- Create Table
CREATE TABLE Employee (
    EMPNO INT PRIMARY KEY,
    ENAME VARCHAR(50) NOT NULL,
    JOB   VARCHAR(30),
    MGR   INT,
    SAL   DECIMAL(10, 2)
);

-- (1) Add column commission
ALTER TABLE Employee
ADD commission DECIMAL(10, 2);

-- (2) Insert five records
INSERT INTO Employee (EMPNO, ENAME, JOB, MGR, SAL, commission) VALUES
(101, 'Aarav', 'Manager',   NULL, 75000.00, 5000.00),
(102, 'Bhavna', 'Analyst',  101,  50000.00, 2000.00),
(103, 'Chirag', 'Developer',101,  55000.00, NULL),
(104, 'Divya',  'Clerk',    102,  30000.00, 500.00),
(105, 'Eshan',  'Salesman', 101,  35000.00, 3000.00);

-- (3) Update the column details of JOB
UPDATE Employee
SET JOB = 'Senior Developer'
WHERE EMPNO = 103;

-- (4) Rename a column using ALTER command
ALTER TABLE Employee
RENAME COLUMN SAL TO SALARY;

-- (5) Delete employee whose EMPNO is 105
DELETE FROM Employee
WHERE EMPNO = 105;
```

---

#### Q.5 Explain the recovery schemes in database. Also explain deadlock handling.
**Answer:**

**A. Database Recovery Schemes:**
1. **Log-Based Recovery (Deferred & Immediate Update):**  
   Maintains a write-ahead log (`<Ti, Start>`, `<Ti, X, old, new>`, `<Ti, Commit>`) on stable storage:
   - *Deferred Update (NO-UNDO / REDO):* Writes are buffered until commit; on crash, uncommitted txns need no undo, committed txns are redone.
   - *Immediate Update (UNDO / REDO):* Updates may reach disk before commit; on crash, uncommitted txns are undone using old values and committed txns are redone.
2. **Checkpointing:** Periodically flushes dirty buffers and writes a `<checkpoint>` record to limit how far back the log must be scanned during recovery.
3. **Shadow Paging:** Uses a Current Page Table and Shadow Page Table so uncommitted changes never overwrite original pages.

**B. Deadlock Handling:**
1. **Deadlock Prevention:** Ensures at least one Coffman condition cannot hold—e.g., **Wait-Die** and **Wound-Wait** timestamp schemes, or locking all items upfront.
2. **Deadlock Detection & Recovery:** Builds a **Wait-For Graph (WFG)** periodically; a cycle indicates deadlock. Recovery selects a **victim transaction** (lowest rollback cost) and rolls it back (partial or total) to break the cycle.
3. **Deadlock Timeout:** Aborts a transaction if it waits longer than a fixed timeout threshold.

---

## Paper 3: B.Tech. IV-Sem (Main/Back) Exam. 2024 (`4E1305`)

- **Course / Subject:** `4CAI4-05` Database Management System (`CS, IT, AID, CAI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 How candidate key is different from super key?
**Answer:**  
A **Super Key** is any attribute set that uniquely identifies tuples (may contain extra redundant attributes), whereas a **Candidate Key** is a **minimal super key** with no redundant attributes.

---

#### Q.2 Differentiate between structured and unstructured data.
**Answer:**  
- **Structured Data:** Organized in fixed schemas/tables with rows and columns (e.g., SQL tables, CSVs).
- **Unstructured Data:** Lacks a predefined schema or tabular format (e.g., images, videos, emails, PDFs).

---

#### Q.3 What do you mean by Attributes?
**Answer:**  
**Attributes** are descriptive properties or characteristics of an entity or relationship (e.g., `Emp_ID`, `Name`, and `Salary` are attributes of `Employee`).

---

#### Q.4 Explain the concepts of Primary Key.
**Answer:**  
A **Primary Key** is a chosen candidate key that uniquely identifies each row in a table; it cannot contain duplicate values or `NULL`.

---

#### Q.5 List out any three responsibilities of Database Administrator.
**Answer:**  
1. Defining and modifying the database schema.
2. Managing user accounts, security, and access permissions.
3. Performing regular backups, crash recovery, and performance tuning.

---

#### Q.6 What is Indexing?
**Answer:**  
**Indexing** is a data-structure technique (such as B+ Trees or Hash Indexes) used to locate database records quickly without scanning every row in a table.

---

#### Q.7 What is Weak Entity set and Strong Entity set?
**Answer:**  
- **Strong Entity Set:** Has its own primary key (represented by a single rectangle).
- **Weak Entity Set:** Cannot be uniquely identified by its own attributes alone and depends on an owner strong entity (represented by a double rectangle).

---

#### Q.8 Define query language.
**Answer:**  
A **query language** is a specialized language used by users to request, retrieve, and manipulate data in a database (e.g., SQL, Relational Algebra, Tuple Relational Calculus).

---

#### Q.9 Define instance and schema.
**Answer:**  
- **Schema:** The overall logical design/blueprint of the database (rarely changes).
- **Instance:** The actual snapshot of data stored in the database at a particular moment in time (changes frequently).

---

#### Q.10 Define null values.
**Answer:**  
A **`NULL`** value represents a missing, unknown, or inapplicable attribute value in a tuple—it is distinct from zero (`0`) or an empty string (`""`).

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Define transaction. Explain various states of transaction with suitable diagram.
**Answer:**  
A **transaction** is a single logical unit of database work that accesses and updates data items while preserving ACID properties.

**Transaction State Diagram:**
```text
               +---(Read/Write)---> [ Partially Committed ] ---(Success)---> [ Committed ]
               |                               |
  [ Active ] --+                               | (Failure)
               |                               v
               +-------(Failure)---------> [ Failed ] ---> [ Aborted ] ---> (Restart / Kill)
```
1. **Active:** Initial state while the transaction is executing read/write operations.
2. **Partially Committed:** Final statement has executed, but changes are not yet permanently flushed to disk.
3. **Committed:** All updates are permanently saved; cannot be rolled back.
4. **Failed:** Normal execution can no longer proceed due to error or system crash.
5. **Aborted:** Changes are rolled back to restore the pre-transaction state; transaction is either killed or restarted.

---

#### Q.2 What is Data Model? Explain its types.
**Answer:**  
A **Data Model** is a collection of conceptual tools for describing data, data relationships, data semantics, and consistency constraints.

**Types of Data Models:**
1. **Relational Model:** Represents data as 2D tables (relations) of rows and columns (e.g., MySQL, PostgreSQL).
2. **Entity-Relationship (ER) Model:** Conceptual model using entities, attributes, and relationships for database design.
3. **Object-Based / Object-Relational Model:** Combines object-oriented concepts (encapsulation, inheritance) with relational storage.
4. **Semi-Structured Data Model:** Allows individual data items of the same type to have different attributes (e.g., JSON, XML, MongoDB).
5. **Legacy Models:** Hierarchical (tree structure) and Network (graph structure) models.

---

#### Q.3 What is DBMS? Write difference between File System and DBMS.
**Answer:**  
A **DBMS** is software for creating, storing, querying, and managing databases efficiently and securely.

| Parameter | File System | DBMS |
| :--- | :--- | :--- |
| **Redundancy** | High duplication | Controlled via normalization |
| **Data Independence** | Absent | Logical & physical independence |
| **Concurrency** | No built-in control | Locking / MVCC / Timestamps |
| **Recovery** | Manual | Automated logs & checkpoints |
| **Querying** | Custom programs required | Declarative SQL queries |

---

#### Q.4 Explain the Three-level Architecture of DBMS. Also mention its advantages.
**Answer:**  
The **ANSI/SPARC Three-Level Architecture** separates user views from physical storage:

```text
  [ External Level ]  --->  View 1   |   View 2   |   View 3   (User-specific views)
           |
  [ Conceptual Level ] --->  Logical Schema (All tables, constraints, relationships)
           |
  [ Internal Level ]   --->  Physical Schema (Files, indices, B+ trees, disk blocks)
```
1. **External Level (View Level):** Describes only the portion of the database relevant to a specific user/group, hiding the rest.
2. **Conceptual Level (Logical Level):** Describes *what* data is stored and relationships across the entire database, independent of physical storage.
3. **Internal Level (Physical Level):** Describes *how* data is physically stored on disk (compression, encryption, indexing).

**Advantages:**
- **Logical Data Independence:** Conceptual schema changes do not break user views.
- **Physical Data Independence:** Changing file storage or indices does not affect the logical schema or applications.
- **Security:** External views restrict sensitive data from unauthorized users.

---

#### Q.5 Discuss the clear difference between specialization and generalization with the help of an example. Is it possible to represent their difference with the help of an E-R diagram? Explain.
**Answer:**  
- **Specialization (Top-Down):** Divides a general entity `Person` into specialized sub-entities `Student` and `Faculty` with extra attributes (`Roll_No`, `Salary`).
- **Generalization (Bottom-Up):** Merges common features of `Savings_Account` and `Current_Account` into a superclass `Account`.

**Can their difference be represented in an ER diagram?**  
**No, not visually.** Both specialization and generalization use the exact same EER notation—a triangle/circle labeled **`ISA`** (or `d`/`o` for disjoint/overlapping) pointing from subclasses to the superclass. The difference lies strictly in the **design direction** (top-down vs. bottom-up) followed by the database designer, not in the final diagram notation.

---

#### Q.6 Discuss the different types of database failures that may occur in a database environment.
**Answer:**  
1. **Transaction Failure:**
   - *Logical Error:* Invalid input, data not found, overflow, or constraint violation.
   - *System Error:* Deadlock victim abort or timeout.
2. **System Crash (Soft Crash):** Power failure, OS panic, or hardware fault causes loss of volatile RAM (buffer contents), while non-volatile disk storage remains intact.
3. **Disk / Media Failure (Hard Crash):** Physical head crash or bad sectors destroy data on disk; recovered using archive backups + logs.
4. **Network / Communication Failure:** Link loss in distributed databases causing partitioned or incomplete distributed transactions.

---

#### Q.7 Differentiate between immediate update and deferred update recovery techniques.
**Answer:**

| Basis | Deferred Update | Immediate Update |
| :--- | :--- | :--- |
| **When Disk is Updated** | Only **after** transaction commits | **During** transaction execution (before commit) |
| **Log Operations Needed** | **NO-UNDO / REDO** | **UNDO / REDO** |
| **On Crash (Uncommitted)** | Nothing to undo on disk | Must **UNDO** changes using old values in log |
| **On Crash (Committed)** | **REDO** using new values in log | **REDO** using new values in log |
| **Buffer Overhead** | High (must buffer all writes until commit) | Lower (buffers can flush anytime via WAL) |

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 (a) SQL Queries on Employee–Position–Duty_allocation. (b) Recoverable & Cascadeless Schedules.
**Answer:**

**(a) SQL Queries:**  
Tables: `Employee(emp_no, name, skill, pay_rate)`, `Position(posting_no, skill)`, `Duty_allocation(posting_no, emp_no, day, shift)`

**i) Get employee whose rate of pay is more than or equal to the rate of pay of employee `"XYZ"`:**
```sql
SELECT emp_no, name, pay_rate
FROM Employee
WHERE pay_rate >= (
    SELECT pay_rate
    FROM Employee
    WHERE name = 'XYZ'
);
```

**ii) Find the employee with the lowest pay rate:**
```sql
SELECT emp_no, name, pay_rate
FROM Employee
WHERE pay_rate = (SELECT MIN(pay_rate) FROM Employee);
```

**iii) Get a count of different employee on each shift:**
```sql
SELECT shift, COUNT(DISTINCT emp_no) AS employee_count
FROM Duty_allocation
GROUP BY shift;
```

**(b) Recoverable & Cascadeless Schedules:**
1. **Recoverable Schedule:** A schedule where if transaction $T_j$ reads a value written by $T_i$, then **$T_i$ must commit before $T_j$ commits**. Otherwise, if $T_i$ aborts after $T_j$ has committed, $T_j$ cannot be rolled back (dirty commit).
   - *Example:* $T_1:W(A) \to T_2:R(A) \to T_1:\text{Commit} \to T_2:\text{Commit}$ is recoverable.
2. **Cascadeless Schedule (ACA):** A schedule where every transaction reads **only committed data** (if $T_j$ reads $A$ written by $T_i$, $T_i$ commits *before* $T_j$ reads $A$). This prevents **cascading rollbacks** (where one abort forces many dependent transactions to abort). Every cascadeless schedule is recoverable.

---

#### Q.2 (a) What are relational set operators? Explain with example. (b) What are the challenges in the database design?
**Answer:**

**(a) Relational Set Operators:**  
Set operators combine two **union-compatible** relations $R$ and $S$ (same number of attributes and compatible domains):
1. **Union ($R \cup S$):** All tuples present in $R$, $S$, or both (duplicates eliminated).  
   *Example:* $\text{CS\_Students} \cup \text{IT\_Students}$.
2. **Intersection ($R \cap S$):** Tuples present in **both** $R$ and $S$.  
   *Example:* $\text{Football\_Team} \cap \text{Cricket\_Team}$.
3. **Set Difference ($R - S$):** Tuples in $R$ that are **not** in $S$.  
   *Example:* $\text{All\_Students} - \text{Graduated\_Students}$.
4. **Cartesian Product ($R \times S$):** Pairs every tuple of $R$ with every tuple of $S$ (does not require union compatibility).

**(b) Challenges in Database Design:**
1. **Incomplete or Changing Requirements:** Evolving business rules require flexible schemas.
2. **Balancing Normalization vs. Performance:** Over-normalization increases expensive joins; under-normalization causes redundancy/anomalies.
3. **Scalability & Concurrency:** Designing schemas and indices that handle high read/write throughput without lock contention.
4. **Security & Privacy Compliance:** Protecting sensitive fields while keeping queries efficient.
5. **Data Migration & Integration:** Consolidating heterogeneous legacy data cleanly.

---

#### Q.3 (a) What is log based recovery? Explain immediate database modification technique. (b) Relational algebra operations.
**Answer:**

**(a) Log-Based Recovery & Immediate Database Modification:**  
**Log-based recovery** records every database modification in an append-only **log** on stable storage before applying changes to the database (**Write-Ahead Logging / WAL**). Log records include `<Ti, Start>`, `<Ti, X, V_old, V_new>`, `<Ti, Commit>`, and `<Ti, Abort>`.

**Immediate Database Modification:**
- Allows a transaction to write updated blocks to disk **before** it commits.
- Requires both **`UNDO`** and **`REDO`** during crash recovery:
  - **UNDO:** Any transaction $T_i$ with `<Ti, Start>` in the log but **no** `<Ti, Commit>` is rolled back by restoring `V_old` in reverse log order.
  - **REDO:** Any transaction $T_i$ with both `<Ti, Start>` and `<Ti, Commit>` is reapplied using `V_new` in forward log order to guarantee durability.

**(b) Relational Algebra Operations:**
1. **Rename ($\rho_{S(B_1, \dots, B_n)}(R)$):** Renames a relation $R$ to $S$ and/or its attributes. *Example:* $\rho_{\text{EmpCopy}}(\text{Employee})$.
2. **Natural Join ($R \bowtie S$):** Joins $R$ and $S$ on all common attributes with matching values and drops duplicate columns. *Example:* $\text{Student} \bowtie \text{Department}$.
3. **Projection ($\pi_{A_1, \dots, A_k}(R)$):** Selects specified columns and removes duplicates. *Example:* $\pi_{\text{name}, \text{sal}}(\text{Employee})$.
4. **Grouping ($\gamma_{G; F(A)}(R)$ — Extended RA):** Groups tuples by attributes $G$ and computes aggregate $F(A)$ per group. *Example:* ${}_{\text{dept}}\gamma_{\text{AVG(sal)}}(\text{Employee})$.

---

#### Q.4 (a) Compute Closure of $F$ for $R(A,B,C,D,E)$. (b) Short notes on Multi-valued dependencies & 3NF.
**Answer:**

**(a) Closure Computation for $R = (A, B, C, D, E)$, $F = \{A \to BC,\; CD \to E,\; B \to D,\; E \to A\}$:**

1. **Candidate Keys (via Attribute Closures):**
   - $A^+ = \{A, B, C, D, E\}$ (since $A \to BC$, $B \to D$, $CD \to E$) $\implies$ **$A$ is a candidate key**.
   - $E^+ = \{E, A, B, C, D\}$ (since $E \to A$) $\implies$ **$E$ is a candidate key**.
   - $(BC)^+ = \{B, C, D, E, A\}$ (since $B \to D$, $CD \to E$, $E \to A$) $\implies$ **$BC$ is a candidate key**.
   - $(CD)^+ = \{C, D, E, A, B\}$ (since $CD \to E$, $E \to A$, $A \to BC$) $\implies$ **$CD$ is a candidate key**.

2. **Closure of Functional Dependencies ($F^+$) using Armstrong's Axioms:**
   - **Decomposition on $A \to BC$:** $A \to B$, $A \to C$.
   - **Transitivity:**
     - $A \to B$ and $B \to D \implies A \to D$.
     - $A \to C, A \to D$ (so $A \to CD$) and $CD \to E \implies A \to E$.
     - $E \to A$ and $A \to BC \implies E \to B,\; E \to C,\; E \to BC$.
     - $E \to A$ and $A \to D \implies E \to D$.
   - **Pseudotransitivity:**
     - $B \to D$ and $CD \to E \implies BC \to E$, and hence $BC \to A$.
     - $CD \to E$ and $E \to A \implies CD \to A$, and hence $CD \to B$.
   - Plus all **trivial** dependencies $X \to Y$ where $Y \subseteq X$ (by Reflexivity) and **augmented** dependencies $XZ \to YZ$ for any $Z \subseteq R$.

**(b) Short Notes:**
- **i) Multi-Valued Dependency (MVD):** Denoted $X \twoheadrightarrow Y$, an MVD holds in $R(X, Y, Z)$ when for a given value of $X$, the set of $Y$ values is independent of the set of $Z$ values. MVDs cause redundancy not addressed by BCNF and are resolved by **Fourth Normal Form (4NF)**.
- **ii) 3NF (Third Normal Form):** A relation is in 3NF if it is in 2NF and for every non-trivial FD $X \to A$, either $X$ is a superkey or $A$ is a prime attribute. Eliminates transitive dependencies of non-prime attributes.

---

#### Q.5 Write short notes on: (i) Deadlock Handling, (ii) Database Recovery schemes, (iii) Triggers and Active Databases, (iv) Schema Refinement and Functional Dependencies.
**Answer:**

1. **(i) Deadlock Handling:** Handled via **Prevention** (Wait-Die, Wound-Wait timestamp schemes), **Detection & Recovery** (Wait-For Graph cycle detection + victim rollback), or **Timeouts**.
2. **(ii) Database Recovery Schemes:** Ensure atomicity and durability across crashes using **Log-Based Recovery** (WAL with Deferred or Immediate update), **Checkpointing** (limits log scan), and **Shadow Paging** (dual page tables).
3. **(iii) Triggers and Active Databases:** An **active database** automatically responds to events using **ECA (Event–Condition–Action)** rules implemented as **Triggers** (`BEFORE`/`AFTER` `INSERT`, `UPDATE`, `DELETE`) for auditing, validation, and derived-data maintenance.
4. **(iv) Schema Refinement and Functional Dependencies:** **Schema refinement** uses **Functional Dependencies (FDs)** to detect redundancy and anomalies in relational tables and decompose them into higher normal forms (1NF, 2NF, 3NF, BCNF) while preserving lossless joins.
