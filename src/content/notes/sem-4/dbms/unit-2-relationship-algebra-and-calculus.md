---
title: "Unit 2: Relational Algebra, Calculus & SQL"
subject: "DBMS"
semester: 4
year: 2
unitNumber: 2
description: "Complete RTU 4th Sem (4CS4-05) DBMS Unit 2 notes: Relational Algebra (Selection, Projection, Set Ops, Joins, Division), Tuple & Domain Relational Calculus, Expressive Power, SQL, Nested & Correlated Queries, Aggregates, NULLs, Embedded/Dynamic SQL, ODBC, JDBC, and Triggers."
topics:
  - "Relational Algebra & Joins"
  - "Division & Renaming"
  - "Tuple & Domain Calculus"
  - "Basic & Nested SQL Queries"
  - "Aggregates & NULL Values"
  - "Embedded SQL, ODBC & JDBC"
  - "Triggers & Active Databases"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction to Relational Algebra

**Relational Algebra** is a **procedural** query language—it specifies *what* data to retrieve and *how* to compute it using a sequence of operations on relations (tables). Every operation takes one or two relations as input and produces a new relation as output.

Throughout this unit, consider the sample schema:
- `Student(sid, sname, age, branch)`
- `Course(cid, cname, credits)`
- `Enrolls(sid, cid, grade)`

---

## 2. Selection ($\sigma$) and Projection ($\pi$)

### Selection ($\sigma$) — Horizontal Filtering
Selects **rows (tuples)** that satisfy a given predicate $P$.
- **Syntax**: $\sigma_{P}(R)$
- **Example**: Find all students in the `CSE` branch with age $> 20$:
  $$\sigma_{\text{branch} = \text{'CSE'} \land \text{age} > 20}(\text{Student})$$
- **Properties**: Commutative ($\sigma_{P_1}(\sigma_{P_2}(R)) = \sigma_{P_2}(\sigma_{P_1}(R))$); degree (number of columns) remains unchanged.

### Projection ($\pi$) — Vertical Filtering
Selects specific **columns (attributes)** and automatically eliminates duplicate rows (since a relation is a set).
- **Syntax**: $\pi_{A_1, A_2, \dots, A_k}(R)$
- **Example**: List names and branches of all students:
  $$\pi_{\text{sname}, \text{branch}}(\text{Student})$$
- **Combined Example**: Names of `CSE` students:
  $$\pi_{\text{sname}}(\sigma_{\text{branch} = \text{'CSE'}}(\text{Student}))$$

---

## 3. Set Operations & Renaming ($\rho$)

Binary set operations ($R \cup S$, $R \cap S$, $R - S$) require $R$ and $S$ to be **Union-Compatible**:
1. Both $R$ and $S$ must have the **same arity** (same number of attributes).
2. Corresponding attributes must have **compatible domains** (same data types).

| Operation | Symbol | Meaning |
| :--- | :--- | :--- |
| **Union** | $R \cup S$ | Tuples in $R$, or in $S$, or in both (duplicates removed) |
| **Intersection** | $R \cap S$ | Tuples present in both $R$ and $S$ ($R \cap S = R - (R - S)$) |
| **Set Difference** | $R - S$ | Tuples in $R$ but **not** in $S$ |
| **Cartesian Product** | $R \times S$ | Combines every tuple of $R$ with every tuple of $S$ (degree $= \deg(R) + \deg(S)$, rows $= |R| \times |S|$) |

### Renaming ($\rho$)
Renames a relation and/or its attributes—essential for self-joins or resolving attribute name conflicts:
$$\rho_{S(A_1, A_2, \dots, A_n)}(E)$$
*Example*: $\rho_{\text{Temp}(\text{id}, \text{name})}(\pi_{\text{sid}, \text{sname}}(\text{Student}))$

---

## 4. Joins and Division ($\div$)

### Joins
A **Join** combines related tuples from two relations based on a condition.

1. **Theta Join ($\bowtie_\theta$)**: Selection on a Cartesian product with arbitrary condition $\theta$:
   $$R \bowtie_\theta S = \sigma_\theta(R \times S)$$
2. **Equi-Join**: A Theta Join where $\theta$ contains only equality (`=`) comparisons.
3. **Natural Join ($\bowtie$)**: Equi-Join on **all common attributes** with identical names, keeping only **one** copy of each common attribute:
   $$\text{Student} \bowtie \text{Enrolls}$$
4. **Outer Joins**: Preserve unmatched tuples by padding missing columns with `NULL`:
   - **Left Outer Join** ($R \mathbin{\text{LOJ}} S$): Keeps all tuples of $R$.
   - **Right Outer Join** ($R \mathbin{\text{ROJ}} S$): Keeps all tuples of $S$.
   - **Full Outer Join** ($R \mathbin{\text{FOJ}} S$): Keeps all tuples of both $R$ and $S$.

### Division ($\div$)

> **RTU Exam Tip:** Division is the standard operator for **"for all"** queries (e.g., *"Find students enrolled in ALL courses"*).

Given $R(A, B)$ and $S(B)$, $R \div S$ returns all $A$-values in $R$ that are associated with **every** $B$-value in $S$:
$$R \div S = \pi_A(R) - \pi_A((\pi_A(R) \times S) - R)$$

*Example*: Find `sid` of students enrolled in every course in `Course`:
$$\pi_{\text{sid}, \text{cid}}(\text{Enrolls}) \div \pi_{\text{cid}}(\text{Course})$$

---

## 5. Relational Calculus & Expressive Power

**Relational Calculus** is a **non-procedural (declarative)** query language—it specifies *what* data to retrieve without specifying *how* to compute it.

### 1. Tuple Relational Calculus (TRC)
Variables range over **tuples** of a relation:
$$\{ t \mid P(t) \}$$
- **Example**: Find names of `CSE` students:
  $$\{ t.\text{sname} \mid t \in \text{Student} \land t.\text{branch} = \text{'CSE'} \}$$
- Uses quantifiers **$\exists$ (there exists)** and **$\forall$ (for all)**:
  $$\{ s.\text{sname} \mid s \in \text{Student} \land \exists e \in \text{Enrolls} (e.\text{sid} = s.\text{sid} \land e.\text{cid} = \text{'CS405'}) \}$$

### 2. Domain Relational Calculus (DRC)
Variables range over **domain values (individual column values)** rather than whole tuples:
$$\{ \langle x_1, x_2, \dots, x_n \rangle \mid P(x_1, x_2, \dots, x_n) \}$$
- **Example**: Find `sid` and `sname` of students with `age > 20`:
  $$\{ \langle id, name \rangle \mid \exists a, b (\langle id, name, a, b \rangle \in \text{Student} \land a > 20) \}$$

### Expressive Power & Safety
- **Unsafe Queries**: Expressions like $\{ t \mid \neg(t \in \text{Student}) \}$ can produce an **infinite** result. A calculus expression is **safe** if every value in its output comes from the finite domain of the database.
- **Codd's Theorem (Expressive Power)**: Basic **Relational Algebra** and **Safe TRC / Safe DRC** have the **exact same expressive power**. Any query expressible in one can be expressed in the other (a language with this power is called **relationally complete**).

---

## 6. Basic SQL Queries & Set Operations

### Structure of a Basic SQL Query
```sql
SELECT [DISTINCT] target_list
FROM relation_list
[WHERE condition]
[GROUP BY grouping_attributes]
[HAVING group_condition]
[ORDER BY sort_attributes [ASC | DESC]];
```

**Logical Evaluation Order**: `FROM` $\rightarrow$ `WHERE` $\rightarrow$ `GROUP BY` $\rightarrow$ `HAVING` $\rightarrow$ `SELECT` $\rightarrow$ `DISTINCT` $\rightarrow$ `ORDER BY`.

### SQL Set Operations (`UNION`, `INTERSECT`, `EXCEPT`)
By default, SQL set operators **eliminate duplicates** (use `ALL` like `UNION ALL` to retain duplicates):

```sql
-- Students in CSE OR enrolled in CS405
SELECT sid FROM Student WHERE branch = 'CSE'
UNION
SELECT sid FROM Enrolls WHERE cid = 'CS405';

-- Students in CSE AND enrolled in CS405
SELECT sid FROM Student WHERE branch = 'CSE'
INTERSECT
SELECT sid FROM Enrolls WHERE cid = 'CS405';

-- Students in CSE who are NOT enrolled in CS405
SELECT sid FROM Student WHERE branch = 'CSE'
EXCEPT
SELECT sid FROM Enrolls WHERE cid = 'CS405';
```

---

## 7. Nested, Correlated Queries & Set-Comparison Operators

### Nested Queries (Subqueries)
A query inside another query's `WHERE`, `FROM`, or `SELECT` clause. The inner query executes **once** before the outer query.

```sql
-- Find students enrolled in 'DBMS'
SELECT sname
FROM Student
WHERE sid IN (
  SELECT sid
  FROM Enrolls
  WHERE cid = (SELECT cid FROM Course WHERE cname = 'DBMS')
);
```

### Correlated Nested Queries
The inner query references a column from the **outer query**, so the inner query is re-evaluated **once for every row** of the outer query.

```sql
-- Find students who have enrolled in at least one course
SELECT s.sname
FROM Student s
WHERE EXISTS (
  SELECT 1
  FROM Enrolls e
  WHERE e.sid = s.sid
);
```

### Set-Comparison Operations
- **`IN` / `NOT IN`**: Checks set membership.
- **`EXISTS` / `NOT EXISTS`**: Checks whether the subquery returns at least one row (or zero rows).
- **`ANY` / `SOME`**: True if comparison holds for **at least one** value returned by the subquery (`> ANY` means greater than the minimum).
- **`ALL`**: True if comparison holds for **every** value returned by the subquery (`> ALL` means greater than the maximum).

```sql
-- Students older than ALL 'IT' branch students
SELECT sname
FROM Student
WHERE age > ALL (SELECT age FROM Student WHERE branch = 'IT');
```

---

## 8. Aggregate Operators & NULL Values

### Aggregate Functions
SQL provides five built-in aggregate operators: `COUNT(*)`, `COUNT(col)`, `SUM(col)`, `AVG(col)`, `MIN(col)`, `MAX(col)`.

```sql
-- Branch-wise student count and average age for branches with > 10 students
SELECT branch, COUNT(*) AS total_students, AVG(age) AS avg_age
FROM Student
GROUP BY branch
HAVING COUNT(*) > 10;
```

| `WHERE` Clause | `HAVING` Clause |
| :--- | :--- |
| Filters **individual rows** *before* `GROUP BY` | Filters **groups** *after* `GROUP BY` |
| Cannot contain aggregate functions (`AVG`, `COUNT`) | Typically contains aggregate functions |

### NULL Values & Three-Valued Logic
`NULL` represents an **unknown** or **inapplicable** value.
- Comparisons with `NULL` (e.g., `age = NULL` or `age > 18` when `age` is `NULL`) evaluate to **`UNKNOWN`**, not `TRUE` or `FALSE`.
- Always test for `NULL` using **`IS NULL`** or **`IS NOT NULL`**.
- **Aggregates & NULL**: All aggregate functions **ignore `NULL` values**, except `COUNT(*)`, which counts all rows including `NULL`s.

---

## 9. Embedded SQL, Dynamic SQL, ODBC & JDBC

### Embedded SQL (Static SQL)
SQL statements embedded directly inside a host programming language (like C/C++ or Java) using the `EXEC SQL` prefix and preprocessed before compilation.
- **Host Variables**: Shared variables prefixed with `:` (e.g., `:student_id`).
- **SQLCA (SQL Communication Area)**: Structure holding status codes (`SQLCODE`, `SQLSTATE`).
- **Cursors**: Needed because SQL returns *sets of rows* while host languages process *one record at a time* (`DECLARE`, `OPEN`, `FETCH`, `CLOSE`).

```c
EXEC SQL BEGIN DECLARE SECTION;
  int v_sid;
  char v_name[50];
EXEC SQL END DECLARE SECTION;

EXEC SQL DECLARE s_cur CURSOR FOR
  SELECT sid, sname FROM Student WHERE branch = 'CSE';
EXEC SQL OPEN s_cur;
EXEC SQL FETCH s_cur INTO :v_sid, :v_name;
EXEC SQL CLOSE s_cur;
```

### Dynamic SQL
Unlike Embedded SQL (where queries are fixed at compile time), **Dynamic SQL** constructs and compiles SQL strings at **runtime**—ideal for flexible search forms or database tools.
- Key statements: `PREPARE` (compile query string) and `EXECUTE` / `EXECUTE IMMEDIATE`.

### ODBC and JDBC
- **ODBC (Open Database Connectivity)**: Microsoft's C/C++ standard API using a **Driver Manager** and DB-specific drivers so one application can talk to MySQL, Oracle, or SQL Server without rewriting code.
- **JDBC (Java Database Connectivity)**: Java's standard API (`java.sql.*`) for connecting Java applications to relational databases using `DriverManager`, `Connection`, `Statement` / `PreparedStatement`, and `ResultSet`.

---

## 10. Triggers and Active Databases

An **Active Database** automatically monitors database events and executes predefined rules without user intervention using the **ECA (Event–Condition–Action)** model.

A **Trigger** is a stored procedure automatically invoked by the DBMS when a specified event (`INSERT`, `UPDATE`, `DELETE`) occurs on a table.

### Components of a Trigger
1. **Event**: `BEFORE` or `AFTER` an `INSERT`, `UPDATE`, or `DELETE`.
2. **Condition**: Optional `WHEN` predicate checked before running the action.
3. **Action**: SQL block executed once per statement (`FOR EACH STATEMENT`) or once per affected row (`FOR EACH ROW`, with access to `OLD` and `NEW` row values).

```sql
-- Trigger to log every new student enrollment automatically
CREATE TRIGGER log_enrollment
AFTER INSERT ON Enrolls
FOR EACH ROW
BEGIN
  INSERT INTO AuditLog(action_type, sid, cid, action_time)
  VALUES ('ENROLLED', NEW.sid, NEW.cid, CURRENT_TIMESTAMP);
END;
```

---

## 11. RTU Exam Important Questions (Unit 2)

1. Explain all **Relational Algebra** operators ($\sigma, \pi, \rho, \cup, -, \times, \bowtie, \div$) with suitable examples.
2. Differentiate between **Natural Join**, **Equi-Join**, and **Outer Joins** (Left, Right, Full) with examples.
3. What is the **Division ($\div$)** operator in Relational Algebra? Write a relational algebra query using division.
4. Compare **Tuple Relational Calculus (TRC)** and **Domain Relational Calculus (DRC)**. Explain **Codd's Theorem** on expressive power.
5. Differentiate between **Nested Queries** and **Correlated Nested Queries** with SQL examples using `IN`, `EXISTS`, `ANY`, and `ALL`.
6. Explain **`GROUP BY`**, **`HAVING`**, and how **`NULL` values** behave in SQL conditions and aggregate functions.
7. What are **Embedded SQL** and **Cursors**? How does **Dynamic SQL** differ from Static SQL?
8. Explain **ODBC** and **JDBC** architectures.
9. What is an **Active Database**? Define a **Trigger** (ECA model) and write an SQL trigger example.
