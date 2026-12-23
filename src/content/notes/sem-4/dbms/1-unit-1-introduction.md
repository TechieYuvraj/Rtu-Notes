---
title: "Unit 1: Introduction to Database Systems & ER Model"
subject: "DBMS"
semester: 4
year: 2
unitNumber: 1
description: "Complete RTU 4th Sem (4CS4-05) DBMS Unit 1 notes: Overview & History of DBMS, File System vs DBMS, Architecture, Data Models, ER Model, Key & Participation Constraints, Weak Entities, Class Hierarchies, Aggregation, and Conceptual Design."
topics:
  - "History & Overview of DBMS"
  - "File System vs DBMS"
  - "Structure of a DBMS"
  - "ER Model & Constraints"
  - "Class Hierarchies & Aggregation"
  - "Conceptual Database Design"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Overview and History of DBMS

A **Database** is an organized collection of interrelated data stored electronically so that it can be easily accessed, managed, updated, and controlled.

A **Database Management System (DBMS)** is a software system that acts as an interface between users/applications and the database, enabling users to define, create, query, update, and administer databases safely. Examples include **MySQL**, **PostgreSQL**, **Oracle**, **SQL Server**, and **MongoDB**.

### Brief History of DBMS
- **1960s (Navigational Systems)**: Early systems used **Hierarchical** (IBM IMS) and **Network** (CODASYL DBTG) models, where programmers navigated pointers manually.
- **1970 (Relational Revolution)**: **E. F. Codd** proposed the **Relational Model** in his landmark paper, separating logical data representation from physical storage.
- **1970s–1980s (SQL & Commercial RDBMS)**: IBM's System R introduced **SQL (Structured Query Language)**; Oracle, DB2, and Ingres popularized commercial RDBMSs.
- **1990s (Object-Oriented & Web Scale)**: Object-Relational DBMSs, data warehousing, and OLAP emerged.
- **2000s–Present (NoSQL & Cloud Databases)**: Distributed, horizontally scalable **NoSQL** (MongoDB, Cassandra, Redis) and cloud-native NewSQL systems (Spanner, CockroachDB) evolved for big data and real-time web applications.

---

## 2. File System vs DBMS

Before DBMS, organizations stored data in flat OS files (`.txt`, `.csv`, binary files) managed by custom application programs.

| Feature | Traditional File System | DBMS |
| :--- | :--- | :--- |
| **Data Redundancy** | High — same data duplicated across separate files | Controlled via normalization and centralized schema |
| **Data Inconsistency** | Common when updates occur in one file and not others | Prevented via integrity constraints and single source of truth |
| **Data Isolation** | Difficult to combine data scattered across different file formats | Unified query language (SQL) across all tables |
| **Data Independence** | Tightly coupled; changing file format breaks application code | Logical and physical data independence |
| **Concurrent Access** | Poor; simultaneous writes can corrupt files | Controlled via locking, timestamps, and isolation levels |
| **Security & Authorization** | Basic OS-level file permissions only | Granular user, role, table, and view-level privileges |
| **Crash Recovery** | Manual backup restoration; partial updates leave corrupted state | Automatic atomicity and recovery via transaction logs |
| **Integrity Constraints** | Must be coded separately in every application | Enforced centrally (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK`) |

---

## 3. Advantages of DBMS

1. **Controlled Redundancy & Consistency**: Eliminates duplicate storage and keeps data synchronized.
2. **Data Sharing**: Multiple users and applications can access the same centralized database simultaneously.
3. **Data Integrity & Security**: Enforces domain/referential constraints and role-based access control (RBAC).
4. **Data Abstraction & Independence**: Hides physical storage details from users and applications.
5. **Backup & Recovery**: Guarantees **ACID** properties so crashes never leave half-finished transactions.
6. **Reduced Application Development Time**: Built-in query optimization, indexing, and concurrency save months of custom file-handling code.

---

## 4. Describing and Storing Data in a DBMS

### Data Models
A **Data Model** is a collection of conceptual tools for describing data, data relationships, data semantics, and consistency constraints:
- **Relational Model**: Stores data in 2D tables (**relations**) of rows (**tuples**) and columns (**attributes**).
- **Entity-Relationship (ER) Model**: High-level conceptual model using **Entities**, **Attributes**, and **Relationships** for database design.
- **Object-Oriented / Object-Relational Model**: Extends relational tables with classes, inheritance, and complex types.
- **Semi-Structured / NoSQL Models**: Document (JSON), Key-Value, Column-Family, and Graph models.

### Three-Schema Architecture (Levels of Abstraction)
To achieve data abstraction, a DBMS separates data description into three levels:

1. **External Level (View Level)**: Highest level; defines customized views for specific user groups (e.g., a student sees grades, not faculty payroll).
2. **Conceptual Level (Logical Level)**: Describes *what* data is stored in the entire database, along with entities, data types, relationships, and constraints.
3. **Internal Level (Physical Level)**: Lowest level; describes *how* data is physically stored on disk (B+ trees, hashing, file blocks, compression).

### Data Independence

> **RTU Exam Tip:** Data Independence is one of the most frequently asked 4-mark / 8-mark questions in RTU Sem 4 exams.

- **Logical Data Independence**: The capacity to change the **Conceptual Schema** (e.g., adding a column or splitting a table) without having to rewrite external views or application programs.
- **Physical Data Independence**: The capacity to change the **Internal Schema** (e.g., adding an index, changing file organization, or moving storage) without altering the conceptual schema. *(Physical independence is easier to achieve than logical independence.)*

---

## 5. Queries in DBMS

A DBMS provides specialized sub-languages to define, manipulate, and control data:

- **DDL (Data Definition Language)**: Defines database schema and structure (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`).
- **DML (Data Manipulation Language)**: Retrieves and modifies data (`SELECT`, `INSERT`, `UPDATE`, `DELETE`).
- **DCL (Data Control Language)**: Manages access rights and permissions (`GRANT`, `REVOKE`).
- **TCL (Transaction Control Language)**: Manages transactions (`COMMIT`, `ROLLBACK`, `SAVEPOINT`).

```sql
-- DDL: Define table structure
CREATE TABLE Student (
  roll_no INT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  branch VARCHAR(20)
);

-- DML: Insert and query data
INSERT INTO Student VALUES (101, 'Aarav Sharma', 'CSE');
SELECT name FROM Student WHERE branch = 'CSE';
```

### How a Query is Processed
1. **Parsing & Translation**: Checks SQL syntax, verifies table/attribute names in the system catalog, and translates SQL into an internal **Relational Algebra** expression.
2. **Query Optimization**: The optimizer evaluates multiple execution plans (using indexes, join orders, statistics) and picks the lowest-cost plan.
3. **Evaluation**: The execution engine runs the chosen plan against the Storage Manager and returns the result tuples.

---

## 6. Structure of a DBMS

A DBMS is organized into two major functional subsystems—the **Query Processor** and the **Storage Manager**—backed by **Disk Storage**:

```text
+-------------------------------------------------------------------+
|  Naive Users   |  Application Programmers  |  DBA / Sophisticated |
+----------------+---------------------------+----------------------+
         |                     |                        |
         v                     v                        v
+-------------------------------------------------------------------+
|                        QUERY PROCESSOR                            |
|  [DDL Interpreter]   [DML Compiler]   [Query Evaluation Engine]   |
+-------------------------------------------------------------------+
                               |
                               v
+-------------------------------------------------------------------+
|                       STORAGE MANAGER                             |
|  [Authorization & Integrity]  [Transaction & Concurrency Manager] |
|  [File Manager]               [Buffer Manager]                    |
+-------------------------------------------------------------------+
                               |
                               v
+-------------------------------------------------------------------+
|                         DISK STORAGE                              |
|  [Data Files]  [Data Dictionary]  [Indices]  [Statistical Data]   |
+-------------------------------------------------------------------+
```

### Key Components
- **DDL Interpreter**: Interprets DDL statements and records schema definitions in the **Data Dictionary** (metadata).
- **DML Compiler**: Translates DML queries into low-level evaluation plans and optimizes them.
- **Query Evaluation Engine**: Executes the low-level instructions generated by the DML compiler.
- **Authorization & Integrity Manager**: Verifies user permissions and enforces integrity constraints.
- **Transaction Manager**: Ensures **ACID** properties during concurrent execution and system crashes.
- **File Manager**: Manages allocation of disk space and data structures representing information on disk.
- **Buffer Manager**: Fetches data from disk into main memory (RAM) and decides which pages to cache or evict.
- **Disk Storage Components**:
  - *Data Files*: Store the actual database records.
  - *Data Dictionary*: Stores metadata (table schemas, constraints, user privileges).
  - *Indices*: Provide fast access paths to data items.

---

## 7. Entity-Relationship (ER) Model

The **ER Model** (introduced by Peter Chen) is a high-level conceptual data model used to design databases before converting them into relational tables.

### Overview of Data Design
1. **Requirements Analysis**: Understand what data the organization needs to store and what operations it performs.
2. **Conceptual Design**: Build an **ER Diagram** representing entities, attributes, and relationships.
3. **Logical Design**: Map the ER Diagram to a **Relational Schema** (tables + keys).
4. **Schema Refinement**: Apply **Normalization** (3NF/BCNF) to remove redundancies.
5. **Physical Design**: Choose indexes, clustering, and storage tuning.

### Entities, Attributes, and Entity Sets
- **Entity**: A distinguishable real-world object (e.g., a specific student `Aarav`, a specific course `DBMS`). Represented by a **Rectangle**.
- **Entity Set**: A collection of similar entities sharing the same attributes (e.g., all `Students`).
- **Attributes**: Properties describing an entity. Represented by an **Oval**.
  - **Simple vs. Composite**: Simple cannot be divided (`RollNo`); Composite can be divided into sub-parts (`Name` $\rightarrow$ `FirstName`, `LastName`).
  - **Single-valued vs. Multi-valued**: Single-valued holds one value (`DOB`); Multi-valued holds multiple values (`PhoneNumbers`, represented by a **Double Oval**).
  - **Stored vs. Derived**: Stored is saved directly (`DOB`); Derived is computed from stored attributes (`Age`, represented by a **Dashed Oval**).
  - **Key Attribute**: Uniquely identifies an entity in an entity set (underlined in ER diagrams).

### Relationships and Relationship Sets
- **Relationship**: An association among two or more entities (e.g., `Student` *enrolls in* `Course`). Represented by a **Diamond**.
- **Relationship Set**: A set of relationships of the same type.
- **Descriptive Attributes**: Attributes attached to a relationship itself (e.g., `enroll_date` or `grade` on `Enrolls`).
- **Degree of a Relationship**: Number of participating entity sets—**Unary** (1, recursive), **Binary** (2, most common), or **Ternary** (3).

---

## 8. Features of the ER Model

### 1. Key Constraints (Cardinality Ratios)
Key constraints specify how many entities can be associated with another entity via a relationship:
- **One-to-One (1:1)**: Each entity in $A$ relates to at most one entity in $B$, and vice versa (e.g., `Department` — `HOD`).
- **One-to-Many (1:N)**: One entity in $A$ can relate to many entities in $B$, but each in $B$ relates to at most one in $A$ (e.g., `Department` — `Students`).
- **Many-to-One (N:1)**: Many entities in $A$ relate to at most one entity in $B$.
- **Many-to-Many (M:N)**: Entities in $A$ and $B$ can relate to multiple entities on both sides (e.g., `Student` — `Course`).

*(In ER diagrams, an **arrow** pointing from an entity set into a relationship indicates a "at most one" key constraint.)*

### 2. Participation Constraints
Specifies whether the existence of an entity depends on its being related to another entity via the relationship:
- **Total Participation (Mandatory)**: Every entity in the entity set *must* participate in at least one relationship instance (e.g., every `Student` must belong to a `Department`). Represented by a **Double Line**.
- **Partial Participation (Optional)**: Some entities in the set may *not* participate in the relationship (e.g., not every `Faculty` is a `HOD`). Represented by a **Single Line**.

### 3. Weak Entities
- A **Weak Entity Set** does **not** have enough attributes of its own to form a primary key.
- It depends on an **Owner (Identifying) Entity Set** via an **Identifying Relationship** (with **Total Participation** and a **1:N** mapping from owner to weak entity).
- **Partial Key (Discriminator)**: Attribute(s) that uniquely identify weak entities *belonging to the same owner* (underlined with a **dashed line**).
- **Notation**: Weak Entity = **Double Rectangle**; Identifying Relationship = **Double Diamond**.
- *Example*: `Dependent` (`dep_name`, `age`) depends on `Employee` (`emp_id`). Two employees can both have a dependent named `"Riya"`, so `dep_name` is a partial key; `(emp_id, dep_name)` forms the primary key.

### 4. Class Hierarchies (ISA, Specialization & Generalization)
Class hierarchies organize entity sets into **superclass** and **subclass** relationships using an **ISA** triangle:
- **Specialization (Top-Down)**: Dividing a higher-level entity set into specialized subgroups based on distinguishing features (e.g., `Employee` $\rightarrow$ `Developer`, `Tester`, `Manager`).
- **Generalization (Bottom-Up)**: Combining multiple entity sets sharing common attributes into a single generalized superclass (e.g., `Car` and `Truck` $\rightarrow$ `Vehicle`).
- **Attribute Inheritance**: Subclasses inherit all attributes and relationships of their superclass.
- **Hierarchy Constraints**:
  - **Overlap Constraints**: *Disjoint* (an entity belongs to at most one subclass, e.g., `FullTime` vs `PartTime`) vs. *Overlapping* (an entity can belong to multiple subclasses, e.g., `Student` and `TeachingAssistant`).
  - **Covering Constraints**: *Total* (every superclass entity must belong to at least one subclass) vs. *Partial* (some superclass entities may belong to no subclass).

### 5. Aggregation
- Standard ER models cannot directly form a relationship between an entity and *another relationship*.
- **Aggregation** treats a relationship set (along with its participating entity sets) as a single **higher-level abstract entity** (drawn inside a **dashed box**), which can then participate in another relationship.
- *Example*: A `Project` is `Sponsored_By` a `Department`. Suppose a `Manager` `Monitors` that sponsorship. We aggregate `(Project — Sponsored_By — Department)` into a single unit and connect `Manager` to it via `Monitors`.

---

## 9. Conceptual Database Design with ER Model

Designing a real-world database requires choosing the cleanest ER representation. Key design decisions include:

### 1. Entity vs. Attribute
Should an item (e.g., `Address` or `Phone`) be an attribute of `Employee` or its own entity set?
- Make it an **Entity Set** if:
  - It has multiple sub-attributes or needs to be referenced by multiple entities (e.g., `Department` with `dept_id`, `location`, `budget`).
  - An entity can have multiple instances of it and we need to track attributes on each instance (e.g., `Phone` with `type` and `number`).
- Keep it an **Attribute** if it is a simple atomic/single value describing the entity (`DOB`, `Salary`).

### 2. Entity vs. Relationship
Suppose an `Employee` manages a `Department` with a `budget` and `start_date`.
- If `budget` is a property of the *management assignment* itself (and not of the department permanently), model `Manages` as a **Relationship** with descriptive attribute `budget`.
- If `Policy` or `Contract` needs its own unique ID and participates independently in other relationships, promote it to an **Entity Set**.

### 3. Binary vs. Ternary Relationships
A **Ternary Relationship** connects three entity sets simultaneously (e.g., `Supplier` supplies `Part` to `Project`).
- Do **not** blindly split a ternary relationship into two binary relationships if doing so loses meaning (e.g., knowing *which* supplier supplied *which* part to *which* project together).
- Split into binary relationships (or introduce a weak/associative entity like `SupplyOrder`) only when constraints require expressing binary-only rules (such as a supplier being limited to a specific project regardless of part).

### 4. Aggregation vs. Ternary Relationship
| Aspect | Ternary Relationship | Aggregation |
| :--- | :--- | :--- |
| **Structure** | Single relationship connecting 3 entity sets directly | One binary relationship wrapped as an entity, linked to a 3rd entity |
| **When to Use** | All 3 entities participate symmetrically in one event | A relationship already exists independently, and another entity interacts with *that relationship* |
| **Example** | `Doctor` prescribes `Medicine` to `Patient` | `Manager` monitors `(Department — Sponsors — Project)` |

### 5. Conceptual Design for a Large Enterprise (Example: University System)
When designing an enterprise-scale database (such as a University or Company):
1. **Identify Core Entity Sets**: `Department`, `Instructor`, `Student`, `Course`, `Section`, `Classroom`.
2. **Assign Keys & Attributes**: `dept_name` (PK), `student_id` (PK), `course_id` (PK), `section_id` (partial key of weak entity `Section` owned by `Course`).
3. **Define Relationships & Constraints**:
   - `Department` *(1)* — `Offers` — *(N)* `Course` (Total participation of `Course`).
   - `Instructor` *(1)* — `Heads` — *(1)* `Department` (Partial for `Instructor`, Total for `Department`).
   - `Student` *(M)* — `Enrolls` — *(N)* `Section` (with descriptive attribute `grade`).
   - `Person` **ISA** `{Student, Instructor}` (Overlapping or Disjoint class hierarchy).
4. **Review & Refine**: Check for redundant relationships, promote multi-valued complex attributes to entities, and verify all business rules are captured before mapping to SQL tables.

---

## 10. RTU Exam Important Questions (Unit 1)

1. Compare **Traditional File Processing System** and **DBMS**. List the advantages of using a DBMS.
2. Explain the **Three-Schema Architecture** of DBMS with a neat diagram. Differentiate between **Logical** and **Physical Data Independence**.
3. Draw and explain the **Architecture / Structure of a DBMS** (Query Processor, Storage Manager, and Disk Storage components).
4. Explain **Key Constraints** and **Participation Constraints** in the ER model with suitable diagrams.
5. What is a **Weak Entity Set**? Explain with an example how it differs from a Strong Entity Set.
6. Explain **Specialization**, **Generalization**, and **Aggregation** in the Extended ER (EER) model. Differentiate between **Aggregation** and **Ternary Relationship**.
7. Discuss the design choices in **Conceptual Database Design**: *Entity vs. Attribute* and *Binary vs. Ternary Relationship*.
8. Design an **ER Diagram** for a **University Management System** or **Hospital Management System** showing keys, cardinality, weak entities, and participation constraints.
