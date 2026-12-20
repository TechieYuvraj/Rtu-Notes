---
title: "Unit 1: Introduction to Database Management System"
subject: "DBMS"
semester: 4
year: 2
unitNumber: 1
description: "Complete RTU 4th Sem DBMS Unit 1 notes: File System vs DBMS, Three-Schema Architecture, Data Independence, Data Models, ER Diagrams, and Keys."
topics:
  - "DBMS vs File System"
  - "3-Schema Architecture"
  - "Data Independence"
  - "Data Models"
  - "ER Model & Keys"
status: "published"
updatedAt: "2026-12-21"
---

## 1. What is a Database & DBMS?

A **Database** is an organized collection of interrelated data stored electronically so that it can be easily accessed, managed, and updated.

A **Database Management System (DBMS)** is software that acts as an interface between users/applications and the database. Examples include **MySQL**, **PostgreSQL**, **Oracle**, and **MongoDB**.

### Key Characteristics of DBMS
- **Data Abstraction**: Hides low-level storage details from users.
- **ACID Properties**: Ensures reliable transactions (Atomicity, Consistency, Isolation, Durability).
- **Concurrent Access**: Multiple users can read/write safely at the same time.
- **Security & Authorization**: Role-based access control prevents unauthorized reads/writes.

---

## 2. File System vs DBMS

Before DBMS, organizations stored data in flat OS files (`.txt`, `.csv`). Here is why DBMS replaced traditional file processing:

| Feature | Traditional File System | DBMS |
| :--- | :--- | :--- |
| **Data Redundancy** | High (same data duplicated across files) | Controlled via normalization |
| **Data Inconsistency** | Common when updates happen in one file only | Prevented by centralized constraints |
| **Data Isolation** | Hard to combine data from multiple file formats | Unified query language (SQL) |
| **Concurrency** | Poor; simultaneous writes corrupt files | Managed via locking & isolation levels |
| **Security** | Basic OS file permissions | Granular row/column/user privileges |
| **Crash Recovery** | Manual backup restore | Automatic via transaction logs |

---

## 3. Three-Schema Architecture (ANSI-SPARC)

The **Three-Schema Architecture** separates the user's view of data from how it is physically stored on disk.

1. **External Level (View Level)**:
   - Highest level; describes only the part of the database relevant to a specific user group (e.g., a student sees grades, not faculty payroll).
2. **Conceptual Level (Logical Level)**:
   - Describes *what* data is stored and the relationships among entities, constraints, and types—independent of physical storage.
3. **Internal Level (Physical Level)**:
   - Lowest level; describes *how* data is stored on disk (B+ trees, hashing, file blocks, compression).

### Data Independence

> **RTU Exam Tip:** Data Independence is one of the most frequently asked 4-mark / 8-mark questions in RTU Sem 4 exams.

- **Logical Data Independence**: Ability to change the **Conceptual Schema** (e.g., adding a new column or splitting a table) without changing external views or application programs.
- **Physical Data Independence**: Ability to change the **Internal Schema** (e.g., moving from SSD to HDD, adding an index) without changing the conceptual schema. *(Easier to achieve than logical independence.)*

---

## 4. Data Models

A **Data Model** is a collection of conceptual tools for describing data, relationships, semantics, and consistency constraints.

- **Relational Model**: Data stored in tables (**relations**) of rows (**tuples**) and columns (**attributes**).
- **Entity-Relationship (ER) Model**: High-level conceptual model using **Entities**, **Attributes**, and **Relationships**—ideal for database design.
- **Object-Oriented Model**: Combines database capabilities with OOP concepts (classes, inheritance, encapsulation).
- **Semi-Structured / NoSQL Models**: Document (JSON/BSON), Key-Value, Column-family, and Graph models.

---

## 5. Entity-Relationship (ER) Model

### Core Building Blocks
- **Entity**: A real-world object with independent existence (e.g., `Student`, `Course`). Represented by a **Rectangle**.
  - **Weak Entity**: Cannot be uniquely identified by its own attributes alone (e.g., `Dependent` of an `Employee`). Represented by a **Double Rectangle**.
- **Attribute**: Property of an entity (e.g., `RollNo`, `Name`). Represented by an **Oval**.
  - *Simple vs Composite* (e.g., `Name` $\rightarrow$ `FirstName`, `LastName`)
  - *Single-valued vs Multi-valued* (e.g., `PhoneNumbers` — Double Oval)
  - *Derived Attribute* (e.g., `Age` derived from `DOB` — Dashed Oval)
- **Relationship**: Association among entities (e.g., `Enrolls`). Represented by a **Diamond**.

### Cardinality Ratios
- **1:1 (One-to-One)**: One department has one HOD.
- **1:N (One-to-Many)**: One department has many students.
- **M:N (Many-to-Many)**: Many students enroll in many courses.

---

## 6. Keys in DBMS

Keys uniquely identify tuples (rows) and establish relationships between tables:

1. **Super Key**: Any set of attributes that uniquely identifies a row.
2. **Candidate Key**: A *minimal* super key (no redundant attribute). A table can have multiple candidate keys.
3. **Primary Key**: The chosen candidate key used as the main identifier (`NOT NULL` and `UNIQUE`).
4. **Alternate Key**: Candidate keys that were *not* chosen as the primary key.
5. **Foreign Key**: An attribute in one table that references the Primary Key of another table to enforce **referential integrity**.

```sql
CREATE TABLE Department (
  dept_id INT PRIMARY KEY,
  dept_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE Student (
  roll_no VARCHAR(20) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  dept_id INT,
  FOREIGN KEY (dept_id) REFERENCES Department(dept_id)
);
```

---

## 7. RTU Exam Important Questions (Unit 1)

1. Compare **Traditional File System** and **DBMS** with suitable examples.
2. Explain the **Three-Schema Architecture** of DBMS with a neat diagram. Define **Logical** and **Physical Data Independence**.
3. Differentiate between **Strong Entity** and **Weak Entity** sets.
4. Define **Super Key, Candidate Key, Primary Key, and Foreign Key** with an SQL example.
5. Draw an **ER Diagram** for a University / Library Management System showing cardinality and participation constraints.
