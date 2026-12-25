---
title: "Unit 3.2: Virtualization Technology"
subject: "CC"
semester: 6
year: 3
unitNumber: 3.2
description: "Complete RTU B.Tech (6IT5-12) Cloud Computing Unit 3.2 notes: CPU, Memory & I/O Virtualization, Virtual Clusters & Live Migration, and Server, Desktop (VDI), Network (SDN/NFV) & Data-Center Virtualization."
topics:
  - "CPU, Memory & I/O Device Virtualization"
  - "Virtual Clusters, Live Migration & Resource Management"
  - "Server, Desktop (VDI), Network & Data-Center Virtualization"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 3.2: CPU, Memory, I/O, Cluster & Data-Center Virtualization

> **RTU Syllabus (`6IT5-12: Cloud Computing` - SN 4, Part 2):**  
> *Virtualization: of CPU, Memory, I/O Devices, Virtual Cluster and Resources Management, Virtualization of Server, Desktop, Network, and Virtualization of data-centre.*

---

## 1. Virtualization of CPU, Memory, and I/O Devices

### 1.1 CPU Virtualization
- On traditional x86 systems, the OS expects to run in **Ring 0** (highest privilege) and user apps in **Ring 3**.
- **Popek & Goldberg Requirements:** A CPU architecture is efficiently virtualizable if all **sensitive instructions** (those accessing hardware state) are a subset of **privileged instructions** (those that trap when executed in user mode).
- **Mechanisms:**
  - *Trap-and-Emulate / Binary Translation:* Guest OS runs in Ring 1 or Ring 3 (**Ring Deprivation**); privileged operations trap to the hypervisor.
  - *Hardware-Assisted (VT-x / AMD-V):* Guest OS runs in VMX Non-Root Ring 0; sensitive instructions trigger a fast hardware **VM Exit** to the hypervisor.
- **vCPU Scheduling:** Hypervisor time-slices physical CPU cores (pCPUs) across virtual CPUs (vCPUs) of multiple VMs.

### 1.2 Memory Virtualization
In a virtualized system, there are **three levels of memory addresses**:
1. **Guest Virtual Address (GVA):** Seen by guest applications.
2. **Guest Physical Address (GPA):** Believed by the guest OS to be real RAM.
3. **Host Physical Address (HPA):** Actual physical RAM on the host machine.

**Two Translation Mechanisms:**
- **Shadow Page Tables (Software):** Hypervisor maintains shadow page tables mapping `GVA -> HPA` directly by intercepting guest page-table updates (high TLB-miss/page-fault overhead).
- **Hardware Nested Paging (Intel EPT / AMD NPT):** CPU MMU walks both guest page table (`GVA -> GPA`) and hypervisor Extended Page Table (`GPA -> HPA`) in hardware — dramatically faster.

**Memory Optimization Techniques:**
- **Memory Ballooning:** A balloon driver inside the guest allocates unused RAM and returns it to the hypervisor for other VMs.
- **Transparent Page Sharing (TPS):** Deduplicates identical memory pages across VMs (e.g., shared OS kernel pages).

### 1.3 I/O Device Virtualization
1. **Full Device Emulation (Software):** Hypervisor/QEMU emulates standard hardware (e.g., Intel e1000 NIC) by intercepting every I/O port/MMIO access (slow, high CPU overhead).
2. **Paravirtualized I/O (`virtio` / Split-Driver):** Guest uses a lightweight **front-end driver** communicating over shared memory ring buffers with a **back-end driver** in the hypervisor/Dom0 (much higher throughput).
3. **Direct Device Assignment / SR-IOV:** Uses **IOMMU (Intel VT-d / AMD-Vi)** so a VM accesses physical PCIe hardware directly via DMA. **SR-IOV** splits one physical NIC into multiple **Virtual Functions (VFs)** assigned directly to VMs for near-native latency.

---

## 2. Virtual Clusters & Resource Management

A **Virtual Cluster** consists of VMs deployed across multiple physical servers connected by virtual networks, enabling elastic HPC and cloud workloads.

### 2.1 Live VM Migration
Moves a running VM from Host A to Host B with **near-zero downtime** (milliseconds) while preserving network connections and memory state:
1. **Pre-Copy Phase (Iterative):** While the VM continues running on Host A, memory pages are copied to Host B over the network; pages modified (**dirtied**) during transfer are re-copied in subsequent rounds.
2. **Stop-and-Copy Phase:** When the dirty page rate is small enough, pause the VM briefly, transfer remaining dirty pages + CPU registers, and resume on Host B (sending a gratuitous ARP to update network switches).

### 2.2 Dynamic Resource Management
- Monitors CPU, RAM, and network utilization across hosts.
- Performs **consolidation** (packing VMs onto fewer hosts during low load to save power) and **load balancing** (migrating VMs off overloaded hosts).

---

## 3. Server, Desktop, Network & Data-Center Virtualization

### 3.1 Server Virtualization
Partitioning one physical server into multiple isolated virtual servers (VMs), each running its own OS and applications. Eliminates server sprawl and enables snapshotting, cloning, and high-availability failover.

### 3.2 Desktop Virtualization (VDI — Virtual Desktop Infrastructure)
- Desktop OS environments run as VMs inside a central data center; users connect remotely via thin clients/laptops using display protocols (RDP, PCoIP, Citrix HDX).
- **Benefits:** Centralized patching, strong data security (no data stored on endpoint), and Bring-Your-Own-Device (BYOD) support.

### 3.3 Network Virtualization
Decouples virtual network topologies from physical switches/routers:
- **VLANs & Overlay Networks (VXLAN / GRE):** Encapsulate Layer-2 frames inside Layer-3 UDP packets to create isolated multi-tenant virtual networks across shared physical fabric.
- **SDN (Software-Defined Networking) & NFV:** Programmable control plane + virtual firewalls, routers, and load balancers.

### 3.4 Data-Center Virtualization (SDDC — Software-Defined Data Center)
Extends virtualization to **all** data-center pillars — **Compute + Storage (SDS) + Networking (SDN)** — managed through a unified policy-driven software orchestration plane (e.g., VMware Cloud Foundation, OpenStack), enabling automated provisioning, multi-tenancy, and disaster recovery across sites.

---

## 4. RTU Exam Practice Questions

1. **Medium Answer:** Explain **CPU Virtualization** and state the **Popek & Goldberg** virtualization requirements.
2. **Long Answer:** Explain **Memory Virtualization** (GVA, GPA, HPA). Compare **Shadow Page Tables** with **Hardware Nested Paging (EPT/NPT)**, and explain **Memory Ballooning**.
3. **Long Answer:** Compare the three approaches to **I/O Virtualization**: Full Emulation, Paravirtual I/O (`virtio`), and **SR-IOV / Direct Assignment**.
4. **Medium Answer:** Explain **Live VM Migration** (Pre-Copy vs. Stop-and-Copy phases) in Virtual Clusters.
5. **Short Answer:** Write short notes on **(a) VDI (Desktop Virtualization)**, **(b) Network Virtualization (VXLAN/SDN)**, and **(c) Software-Defined Data Center (SDDC)**.
