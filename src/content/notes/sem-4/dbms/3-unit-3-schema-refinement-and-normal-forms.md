---
title: "Unit 3: Schema Refinement & Normal Forms"
subject: "DBMS"
semester: 4
year: 2
unitNumber: 3
description: "Complete RTU 4th Sem (4CS4-05) DBMS Unit 3 notes: Schema Refinement, Redundancy & Anomalies, Functional Dependencies, Armstrong's Axioms, Attribute Closure, Canonical Cover, 1NF, 2NF, 3NF, BCNF, Lossless & Dependency-Preserving Decomposition into BCNF and 3NF."
topics:
  - "Schema Refinement & Anomalies"
  - "Functional Dependencies & Closure"
  - "Armstrong's Axioms & Canonical Cover"
  - "1NF, 2NF, 3NF & BCNF"
  - "Lossless & Dependency Preservation"
  - "Decomposition into BCNF & 3NF"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Introduction to Schema Refinement

**Schema Refinement** is the process of analyzing a relational schema to identify **data redundancies** and **anomalies**, and systematically decomposing large tables into smaller, well-structured relations (**Normalization**).

### Problems Caused by Redundancy (Anomalies)
Consider an unnormalized table `StudentDept(sid, sname, dept_id, dept_name, hod)`:

| `sid` | `sname` | `dept_id` | `dept_name` | `hod` |
| :--- | :--- | :--- | :--- | :--- |
| 101 | Aarav | D1 | CSE | Dr. Rao |
| 102 | Priya | D1 | CSE | Dr. Rao |

1. **Insertion Anomaly**: We cannot insert a new department (`D2`, `ECE`, `Dr. Mehta`) until at least one student enrolls in it (because `sid` is the Primary Key and cannot be `NULL`).
2. **Update Anomaly**: If the HOD of `CSE` changes, we must update *every* row of `D1`. Updating only one row causes **data inconsistency**.
3. **Deletion Anomaly**: If all `CSE` students graduate and their rows are deleted, we accidentally lose all information about the `CSE` department.

**Solution**: Decompose `StudentDept` into `Student(sid, sname, dept_id)` and `Department(dept_id, dept_name, hod)`.

---

## 2. Functional Dependencies (FDs)

A **Functional Dependency** $X \to Y$ (read: "$X$ functionally determines $Y$") states that for any two tuples $t_1$ and $t_2$ in relation $R$:
$$\text{If } t_1[X] = t_2[X], \text{ then } t_1[Y] = t_2[Y]$$

- **Trivial FD**: $X \to Y$ is trivial if $Y \subseteq X$ (e.g., $\{sid, sname\} \to sname$). Always holds.
- **Non-Trivial FD**: $Y \not\subseteq X$ (e.g., $sid \to sname$).
- **Completely Non-Trivial FD**: $X \cap Y = \emptyset$.

### Armstrong's Axioms (Inference Rules)
Given a set of FDs $F$, all logically implied FDs ($F^+$, the **closure of $F$**) can be derived using three sound and complete axioms:

1. **Reflexivity**: If $Y \subseteq X$, then $X \to Y$.
2. **Augmentation**: If $X \to Y$, then $XZ \to YZ$ for any attribute set $Z$.
3. **Transitivity**: If $X \to Y$ and $Y \to Z$, then $X \to Z$.

**Derived Rules**:
- **Union**: If $X \to Y$ and $X \to Z$, then $X \to YZ$.
- **Decomposition**: If $X \to YZ$, then $X \to Y$ and $X \to Z$.
- **Pseudo-transitivity**: If $X \to Y$ and $WY \to Z$, then $WX \to Z$.

### Attribute Closure ($X^+$) & Finding Candidate Keys
The **Attribute Closure** $X^+$ is the set of all attributes functionally determined by $X$ under $F$.

**Algorithm**:
1. Initialize `result = X`.
2. Repeat until `result` stops growing: for each FD $A \to B \in F$, if $A \subseteq \text{result}$, set $\text{result} = \text{result} \cup B$.

- **Super Key**: $X$ is a super key if $X^+ = R$ (all attributes of relation $R$).
- **Candidate Key**: A *minimal* super key (no proper subset of $X$ is a super key).
- **Prime Attribute**: Any attribute that belongs to *at least one* candidate key.
- **Non-Prime Attribute**: Any attribute not part of any candidate key.

### Canonical Cover (Minimal Cover, $F_c$)
A **Canonical Cover** $F_c$ is a simplified, equivalent set of FDs with no redundant attributes or redundant dependencies:
1. Split right-hand sides so every FD has a **single attribute** on the RHS ($X \to A$).
2. Remove **extraneous attributes** from the LHS (if $A \in (X - \{B\})^+$, then $B$ is extraneous in $XB \to A$).
3. Remove **redundant FDs** (if $A \in X^+$ using $F - \{X \to A\}$, then $X \to A$ is redundant).

---

## 3. Normal Forms (1NF, 2NF, 3NF, BCNF)

### Foundation: 1NF & 2NF
- **First Normal Form (1NF)**: Every attribute holds only **atomic (indivisible)** values—no multi-valued attributes or nested tables.
- **Second Normal Form (2NF)**: Relation is in 1NF and has **no partial dependency** (no non-prime attribute is functionally dependent on a *proper subset* of any candidate key).

### Third Normal Form (3NF)
A relation $R$ is in **3NF** if for every non-trivial FD $X \to A$ that holds on $R$, **at least one** of the following is true:
1. $X$ is a **Super Key** of $R$, **OR**
2. $A$ is a **Prime Attribute** (part of some candidate key).

*Intuition*: 3NF eliminates **transitive dependencies** of non-prime attributes on candidate keys ($K \to B \to C$ where $B, C$ are non-prime).

### Boyce-Codd Normal Form (BCNF)
A relation $R$ is in **BCNF** (stricter than 3NF) if for every non-trivial FD $X \to A$ that holds on $R$:
1. $X$ is a **Super Key** of $R$.

> **RTU Exam Tip:** Every relation in **BCNF is automatically in 3NF**, but a relation in **3NF is not necessarily in BCNF** (specifically when a prime attribute depends on a non-super-key).

| Feature | 3NF | BCNF |
| :--- | :--- | :--- |
| **Condition for $X \to A$** | $X$ is super key **OR** $A$ is prime | $X$ **must** be a super key |
| **Redundancy** | Minimal redundancy may still exist | Zero FD-based redundancy |
| **Lossless Decomposition** | Always achievable | Always achievable |
| **Dependency Preservation** | **Always achievable** | **Not always achievable** |

---

## 4. Properties of Decomposition

When decomposing relation $R$ into $R_1, R_2, \dots, R_k$, two properties must be checked:

### 1. Lossless-Join (Non-Additive Join) Decomposition
Joining the decomposed tables back together must produce the **exact original relation** with no spurious (extra) tuples:
$$R_1 \bowtie R_2 = R$$
**Binary Test**: Decomposition of $R$ into $(R_1, R_2)$ is lossless if and only if:
$$(R_1 \cap R_2) \to R_1 \quad \text{OR} \quad (R_1 \cap R_2) \to R_2$$
*(i.e., the common attributes must form a super key of at least one of $R_1$ or $R_2$.)*

### 2. Dependency-Preserving Decomposition
Every FD in $F$ should be enforceable within at least one single decomposed relation $R_i$ (or implied by $(F_1 \cup F_2 \cup \dots \cup F_k)^+ = F^+$) without needing expensive cross-table joins.

---

## 5. Normalization: Decomposition into BCNF

### BCNF Decomposition Algorithm
Given relation $R$ and FD set $F$:
1. Check if $R$ is in BCNF. If yes, stop.
2. Find a non-trivial FD $X \to Y$ in $F^+$ that violates BCNF ($X$ is **not** a super key of $R$).
3. Decompose $R$ into two relations:
   - $R_1 = X \cup Y$ (or $X^+$)
   - $R_2 = R - (Y - X)$
4. Recursively apply steps 1–3 to $R_1$ and $R_2$ until all relations are in BCNF.

### Worked Example (BCNF)
Let $R(A, B, C)$ with FDs $F = \{AB \to C,\; C \to B\}$.
- **Candidate Keys**: $(AB)^+ = ABC$ and $(AC)^+ = ABC$. So Candidate Keys = $\{AB, AC\}$.
- **Check BCNF**:
  - $AB \to C$: $AB$ is a super key (OK).
  - $C \to B$: $C$ is **not** a super key! (**Violates BCNF**, though $R$ *is* in 3NF because $B$ is prime).
- **Decompose using $C \to B$**:
  - $R_1(C, B)$ with FD $C \to B$ ($C$ is key $\rightarrow$ BCNF).
  - $R_2(A, C)$ (no non-trivial FDs $\rightarrow$ BCNF).
- **Check Properties**:
  - *Lossless?* $R_1 \cap R_2 = C$, and $C \to CB$ ($R_1$), so **Yes, lossless**.
  - *Dependency Preserving?* $AB \to C$ spans both $R_1$ and $R_2$ and is lost, so **Not dependency preserving**.

---

## 6. Normalization: Decomposition into 3NF

Unlike BCNF, **3NF Synthesis** guarantees **both** Lossless-Join and Dependency-Preserving decomposition.

### 3NF Synthesis Algorithm
Given relation $R$ and FD set $F$:
1. Compute the **Canonical Cover ($F_c$)** of $F$.
2. For each FD $X \to A$ in $F_c$ (or grouped by common LHS $X \to A_1 A_2 \dots A_m$), create a relation schema $R_i = X \cup \{A_1, \dots, A_m\}$.
3. **Lossless-Join Check**: If none of the created schemas $R_i$ contains a **candidate key** of $R$, add one more relation $R_{\text{key}}$ containing any candidate key of $R$.
4. **Cleanup**: Remove any relation $R_i$ that is a subset of another relation $R_j$.

### Worked Example (3NF)
Let $R(A, B, C, D)$ with $F = \{A \to B,\; B \to C,\; A \to D\}$.
1. **Canonical Cover**: $F_c = \{A \to B,\; B \to C,\; A \to D\}$ (already minimal).
2. **Candidate Key**: $A^+ = ABCD \implies$ Candidate Key = $A$.
3. **Create Relations from $F_c$**:
   - Group $A \to B, A \to D \implies R_1(A, B, D)$
   - $B \to C \implies R_2(B, C)$
4. **Key Check**: $R_1(A, B, D)$ already contains candidate key $A$, so no extra relation is needed.
5. **Final 3NF Decomposition**: $R_1(A, B, D)$ and $R_2(B, C)$ — **lossless**, **dependency preserving**, and in **3NF** (and here also BCNF).

---

## 7. RTU Exam Important Questions (Unit 3)

1. What are **Insertion, Update, and Deletion Anomalies**? Explain how normalization resolves them.
2. State and prove **Armstrong's Axioms** (including derived rules: Union, Decomposition, Pseudo-transitivity).
3. Explain the algorithm to find **Attribute Closure ($X^+$)** and **Canonical Cover ($F_c$)** with a numerical example.
4. Define **1NF, 2NF, 3NF, and BCNF**. Differentiate between **3NF and BCNF** with an example of a relation in 3NF but not in BCNF.
5. What are **Lossless-Join** and **Dependency-Preserving** decompositions? State the mathematical test for lossless join.
6. Given a relation $R$ and FD set $F$, decompose $R$ into **BCNF** and **3NF**, and verify whether the decomposition is lossless and dependency preserving.
