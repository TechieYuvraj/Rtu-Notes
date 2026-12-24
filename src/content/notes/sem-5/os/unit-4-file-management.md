---
title: "Unit 4: File Management"
subject: "OS"
semester: 5
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (5IT4-03) Operating System Unit 4 notes: File Concept, Attributes, Types & Structures, Directory Structures (Single, Two-Level, Tree, Acyclic & General Graph), File Allocation & Case Studies (FAT, UNIX inode), Access Methods & Access Matrix (ACL & Capabilities), File Security, and User Authentication."
topics:
  - "File Concept, Operations, Types & Structures"
  - "Directory Structures & Case Studies (FAT, UNIX inode)"
  - "File Access Methods & Access Matrix"
  - "File Security & User Authentication"
status: "published"
updatedAt: "2026-12-24"
---

## 1. File Concept, Types & Structures

A **file** is a named, logical collection of related information recorded on secondary storage (non-volatile). The OS abstracts physical disk sectors into a uniform logical storage unit.

### File Attributes & Operations
- **Attributes**: Name, Identifier (unique inode/number), Type, Location (pointer to disk blocks), Size, Protection (permissions), and Timestamps / Owner ID.
- **Basic Operations**: `create`, `open` (caches metadata in an **Open-File Table**), `read`, `write`, `reposition` (`lseek`), `delete`, and `truncate`.

### File Types & Internal Structures
- **Common Types**: Text (`.txt`), Source code (`.c`, `.py`), Object (`.o`), Executable (`.exe`, ELF), Archive (`.zip`, `.tar`), Multimedia (`.png`, `.mp4`). Identified via file extensions or **magic numbers** in headers.
- **Internal File Structures**:
  1. **Unstructured Byte Stream**: OS sees a sequence of bytes (e.g., UNIX, Windows); applications interpret structure.
  2. **Fixed-Length Records**: File is an array of equal-sized records (easy random access).
  3. **Variable-Length / Tree-Structured Records**: Records vary in size and are indexed by a key field (used in databases/mainframes).

---

## 2. Directory Structures & Case Studies

A **directory** acts as a symbol table translating human-readable file names into their file-system entries (inodes/cluster numbers).

| Directory Structure | Key Feature | Pros & Cons |
| :--- | :--- | :--- |
| **Single-Level** | All files in one root directory | Simple; **naming collisions**, no grouping |
| **Two-Level** | Master File Directory (MFD) $\to$ User File Directory (UFD) | Isolates users; still no subdirectories |
| **Tree-Structured** | Arbitrary hierarchy of subdirectories; **Absolute** vs **Relative** paths | Clean organization; no file sharing |
| **Acyclic-Graph** | Allows shared files/dirs via **Hard Links** (reference count) & **Symbolic Links** | Enables sharing; must handle **dangling pointers** |
| **General Graph** | Permits cycles | Flexible; requires **garbage collection** to reclaim space |

### File Allocation & Case Studies
1. **Contiguous Allocation**: Files occupy consecutive blocks (fast sequential & direct access, suffers from external fragmentation).
2. **Linked Allocation & MS-DOS FAT Case Study**: Each block points to the next; **FAT (File Allocation Table)** stores all block links in a dedicated table at the start of the partition, enabling fast random access in RAM without reading data blocks.
3. **Indexed Allocation & UNIX `inode` Case Study**: Each file has an **index node (`inode`)** storing metadata + block pointers:
   - **$12$ Direct Pointers** (fast access for small files)
   - **Single, Double, and Triple Indirect Pointers** (scales to multi-GB/TB files without wasting space for small files).

---

## 3. Access Methods & Access Matrices

### File Access Methods
1. **Sequential Access**: Read/written in order from start to end (`read_next()`, `write_next()`, `rewind()`). Most common (compilers, editors).
2. **Direct (Random / Relative) Access**: File viewed as numbered blocks; any block $n$ can be read/written directly (`read(n)`, `write(n)`) in $O(1)$ time (databases).
3. **Indexed Sequential Access (ISAM)**: Maintains an **index** of key $\to$ block pointers; binary-search the index, then access the target block directly.

### Protection: The Access Matrix
Protection is modeled as an **Access Matrix** where **rows = protection domains** (users/processes) and **columns = objects** (files, printers, memory segments). Entry $A[i, j]$ lists allowed rights (`R`, `W`, `X`, `Own`, plus copy flag `*`).

- **Implementation Approaches**:
  1. **Access Control List (ACL)** *(Column-wise)*: Each object stores a list of `(Domain, Rights)` pairs. Easy to revoke per file; used in **UNIX** (`rwxr-xr-x` for Owner, Group, Others via `chmod`) and Windows NTFS.
  2. **Capability List** *(Row-wise)*: Each domain/process holds a list of unforgeable `(Object, Rights)` tokens (**capabilities**). Fast checking without per-file lookup, harder to revoke globally.
  3. **Lock-Key Mechanism**: Hybrid — each object has bit patterns (*locks*), and each domain has matching *keys*.

---

## 4. File Security & User Authentication

**Protection** guards against internal accidental/intentional misuse by authorized users, whereas **Security** defends the system against external attacks (confidentiality, integrity, availability).

### File Security Mechanisms
- **Encryption**: Encrypting file contents at rest (AES) or in transit (TLS/RSA) so stolen disks remain unreadable.
- **Cryptographic Hashing & Integrity**: SHA-256 checksums / digital signatures detect unauthorized tampering.
- **Backup & Principle of Least Privilege**: Regular off-site backups and granting each user/process only the minimum permissions needed.

### User Authentication
Verifies user identity before granting access, based on three factors:
1. **Something You Know**: Passwords, PINs, security questions. OSes store **salted cryptographic hashes** (e.g., `bcrypt`, `Argon2` in `/etc/shadow`) rather than plaintext to defeat rainbow-table attacks.
2. **Something You Have**: Smart cards, hardware security keys (FIDO2), OTP tokens.
3. **Something You Are**: Biometrics (fingerprint, iris scan, facial recognition).

Combining two or more independent factors yields **Multi-Factor Authentication (MFA)**, dramatically reducing unauthorized access risk.
