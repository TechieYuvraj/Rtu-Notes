---
title: "Unit 5: UNIX, Linux, Real-Time & Mobile Operating Systems"
subject: "OS"
semester: 5
year: 3
unitNumber: 5
description: "Complete RTU B.Tech (5IT4-03) Operating System Unit 5 notes: Case Studies of UNIX and Linux Operating Systems, Real-Time Operating Systems (Hard vs Soft RTOS, RMS & EDF), and Case Studies of Mobile OS (Android & iOS Architectures)."
topics:
  - "UNIX Operating System Case Study"
  - "Linux Operating System Case Study"
  - "Real-Time Operating Systems (RTOS)"
  - "Mobile Operating Systems: Android & iOS"
status: "published"
updatedAt: "2026-12-24"
---

## 1. UNIX Operating System (Case Study)

Developed at Bell Labs (1969) by **Ken Thompson** and **Dennis Ritchie** (rewritten in C in 1973), UNIX introduced portability, multitasking, and the philosophy *"Everything is a file"*.

### Layered Architecture
```text
+-------------------------------------------------------+
|          User Programs & Utilities (ls, grep, cc)     |
+-------------------------------------------------------+
|               Shell (sh, csh, ksh, bash)              |
+-------------------------------------------------------+
|   UNIX Kernel (Process, Memory, File System, I/O)     |  <-- System Calls
+-------------------------------------------------------+
|                  Computer Hardware                    |
+-------------------------------------------------------+
```

### Core Subsystems
1. **Process Management**:
   - Processes are created via **`fork()`** (duplicates parent process using Copy-on-Write) and **`exec()`** (replaces process image with a new program); parent waits via **`wait()`**.
   - **PID 0** (`swapper`/`sched`) and **PID 1** (`init`) are system ancestors.
   - Asynchronous notifications via **Signals** (`SIGINT`, `SIGKILL`) and inter-process data streams via **Pipes** (`|`).
2. **UNIX File System (UFS)**:
   - Single inverted tree rooted at **`/`**.
   - Disk partition layout: **Boot Block** $\to$ **Superblock** (filesystem metadata, free blocks/inodes) $\to$ **Inode List** (permissions, owner, size, direct & indirect block pointers) $\to$ **Data Blocks**.
   - Devices are exposed as special files under `/dev` (character & block device files).

---

## 2. Linux Operating System (Case Study)

Created by **Linus Torvalds (1991)** and paired with GNU tools under the **GPL open-source license**, Linux is a POSIX-compliant, UNIX-like OS powering servers, cloud infrastructure, supercomputers, and Android devices.

### Architecture & Key Features
- **Monolithic Modular Kernel**: Runs in a single kernel address space for speed, but supports **Loadable Kernel Modules (LKMs)** (`insmod`, `modprobe`) to load/unload device drivers and filesystems dynamically at runtime.
- **Unified Process & Thread Model (`task_struct`)**: Linux treats both processes and kernel threads as tasks created via **`clone()`** with configurable sharing flags (`CLONE_VM`, `CLONE_FILES`).
- **Scheduling — Completely Fair Scheduler (CFS)**: Uses a **Red-Black Tree** ordered by **virtual runtime (`vruntime`)** so every runnable task gets a fair share of CPU time ($O(\log N)$ selection).
- **Virtual File System (VFS)**: A kernel abstraction layer providing a uniform `open/read/write` interface across diverse filesystems (`ext4`, `XFS`, `Btrfs`, `FAT32`, `NFS`), plus virtual pseudo-filesystems (`/proc` for process info, `/sys` for hardware/kernel objects).

| Feature | Traditional UNIX | Modern Linux |
| :--- | :--- | :--- |
| **Licensing** | Proprietary (AT&T / BSD derivatives) | Open Source (GNU GPL) |
| **Kernel Model** | Monolithic | Monolithic with dynamic **LKMs** |
| **Scheduler** | Multilevel Feedback Queue | **CFS** + Real-Time (`SCHED_FIFO`, `SCHED_RR`) |
| **File Systems** | UFS, JFS, ZFS | `ext4`, XFS, Btrfs via **VFS** |

---

## 3. Real-Time Operating Systems (RTOS / Time OS)

A **Real-Time Operating System (RTOS)** is designed for time-critical applications where correctness depends not only on logical results, but also on **meeting strict timing deadlines**.

### Hard vs. Soft RTOS
- **Hard RTOS**: Missing a single deadline causes **catastrophic system failure** (e.g., car airbag controller, pacemaker, flight control, nuclear reactor). Examples: **VxWorks, QNX, FreeRTOS, RTLinux**.
- **Soft RTOS**: Occasional missed deadlines degrade Quality of Service (QoS) without total failure (e.g., live video/audio streaming, gaming).

### Key Characteristics & Scheduling
- **Determinism**: Bounded, predictable **interrupt latency** and **context-switch (dispatch) latency**.
- **Priority-Based Preemptive Scheduling**:
  1. **Rate Monotonic Scheduling (RMS)**: Static-priority algorithm assigning higher priority to tasks with **shorter periods** (optimal among fixed-priority policies).
  2. **Earliest Deadline First (EDF)**: Dynamic-priority algorithm assigning highest priority to the task with the **nearest absolute deadline** (achieves up to $100\%$ CPU utilization).
- **Priority Inversion**: A high-priority task waits for a lock held by a low-priority task while a medium-priority task preempts the low-priority one. Solved using **Priority Inheritance Protocol** (temporarily elevates the low-priority holder to the waiting high priority).

---

## 4. Mobile Operating Systems (Case Studies: Android & iOS)

Mobile OSes are tailored for battery-powered handhelds with touchscreens, wireless radios, sensors (GPS, accelerometer), and strict security sandboxing.

### Case Study A: Android (Google / Open Handset Alliance)
1. **Linux Kernel**: Handles hardware drivers (display, camera, Wi-Fi), **Binder IPC**, and aggressive power management (wakelocks, Doze mode).
2. **Hardware Abstraction Layer (HAL)**: Standard C/C++ interfaces separating Android framework from vendor hardware drivers.
3. **Android Runtime (ART) & Native Libraries**: Executes app bytecode (`.dex`) using **Ahead-of-Time (AOT)** and **JIT** compilation, alongside C/C++ libraries (SQLite, OpenGL ES/Vulkan, WebKit).
4. **Application Framework**: Provides Activity Manager, Window Manager, Content Providers, and Notification Manager.
5. **Security**: Each app runs in its own sandbox with a **unique Linux UID** and **SELinux** mandatory access control.

### Case Study B: iOS (Apple)
1. **Core OS (XNU Hybrid Kernel)**: Built on Darwin — combines the **Mach microkernel** (IPC, threads, virtual memory) with a **BSD layer** (POSIX, networking, security), plus hardware-enforced **Secure Enclave** encryption.
2. **Core Services**: SQLite, Core Location, iCloud, Grand Central Dispatch (GCD).
3. **Media Layer**: Metal (graphics), Core Audio, Core Animation.
4. **Cocoa Touch**: High-level UI and app lifecycle layer (**UIKit**, **SwiftUI**).

| Feature | Android | iOS |
| :--- | :--- | :--- |
| **Kernel** | Modified **Linux Kernel** | **XNU Hybrid Kernel** (Mach + BSD) |
| **Primary Languages** | Kotlin, Java (+ C/C++ NDK) | Swift, Objective-C |
| **Runtime** | **ART** (AOT + JIT) | Native compiled ARM64 binaries |
| **Ecosystem** | Open source (AOSP), multi-vendor | Proprietary, tightly integrated Apple hardware |
