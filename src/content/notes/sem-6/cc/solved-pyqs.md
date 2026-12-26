---
title: "Solved PYQs"
subject: "CC"
semester: 6
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Cloud Computing (RTU Semester 6 — 6AID4-06 / 6CA14-06, Code 6E7106) for April/May 2026, 2024, and July 2023."
topics:
  - "Cloud Fundamentals, Service Models (IaaS, PaaS, SaaS) & Deployment Models"
  - "Cloud Reference Model, Data Centers & Compute/Storage Clouds"
  - "Virtualization (CPU, Memory, I/O, Implementation Levels, VMware, KVM, Xen)"
  - "Cloud Security, SLA, Trust Management, Business Continuity & Disaster Recovery"
  - "Cloud Platforms (AWS, Google App Engine, Microsoft Azure, Aneka)"
  - "Data-Intensive Computing, Hadoop, MapReduce & Cloud Migration"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 6 Cloud Computing** (`6AID4-06` / `6CA14-06`, Paper Code `6E7106`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. VI-Sem. (Main/Back) Examination, April/May 2026 (`6E7106`)

- **Course / Subject:** `6AID4-06` Cloud Computing (`CS, IT, AID, CAI, CCS, CIT, CSD, CSR`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 List any two enabling technologies of cloud computing.
**Answer:**  
1. **Virtualization** (hardware abstraction enabling multi-tenancy and resource pooling).
2. **High-speed Broadband & Web Services (SOA/REST)** for ubiquitous on-demand network access.

---

#### Q.2 What are the key characteristics of cloud computing?
**Answer:**  
On-demand self-service, broad network access, resource pooling, rapid elasticity, and measured (pay-as-you-go) service.

---

#### Q.3 Name the different service models in cloud computing.
**Answer:**  
1. **IaaS** (Infrastructure as a Service)
2. **PaaS** (Platform as a Service)
3. **SaaS** (Software as a Service)

---

#### Q.4 What is MapReduce, and how is it used in cloud computing?
**Answer:**  
**MapReduce** is a distributed programming model that processes massive datasets in parallel across cloud clusters by splitting tasks into **Map** (key-value extraction/filtering) and **Reduce** (aggregation) phases.

---

#### Q.5 What is CPU virtualization?
**Answer:**  
**CPU virtualization** abstracts physical processor cores into multiple virtual CPUs (vCPUs), allowing multiple isolated guest OSes to share the same physical CPU via hypervisor scheduling and trap-and-emulate or hardware-assisted extensions (Intel VT-x / AMD-V).

---

#### Q.6 Name any two hypervisors used in virtualization.
**Answer:**  
1. **VMware ESXi** (Type-1 bare-metal hypervisor)
2. **KVM (Kernel-based Virtual Machine)** or **Xen** / **VirtualBox**

---

#### Q.7 List any two security challenges in cloud computing.
**Answer:**  
1. **Data breaches and loss of data control** in multi-tenant shared environments.
2. **Insecure APIs, account hijacking, and insider threats**.

---

#### Q.8 What is a Service Level Agreement (SLA) in cloud computing?
**Answer:**  
An **SLA** is a formal contract between a cloud provider and consumer defining guaranteed Quality of Service (QoS) metrics—such as uptime (`99.9%`), latency, support response time—and penalties for violations.

---

#### Q.9 What is Microsoft Azure, and what is its role in cloud services?
**Answer:**  
**Microsoft Azure** is a public cloud platform providing IaaS, PaaS, and SaaS services—including virtual machines, Azure App Service, Azure SQL/Blob Storage, and AI/DevOps tools—to build, deploy, and scale enterprise applications globally.

---

#### Q.10 Name any two major cloud platforms used in industry.
**Answer:**  
1. **Amazon Web Services (AWS)**
2. **Microsoft Azure** (and **Google Cloud Platform / App Engine**)

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain the key characteristics and components of cloud computing. Discuss the enabling technologies that support cloud computing.
**Answer:**  
**Key Characteristics (NIST):**
1. **On-Demand Self-Service:** Provision compute/storage automatically without human intervention.
2. **Broad Network Access:** Accessible via standard devices (laptops, mobiles) over the internet.
3. **Resource Pooling:** Multi-tenant pooling dynamically assigns physical/virtual resources.
4. **Rapid Elasticity:** Resources scale up or down seamlessly with workload demand.
5. **Measured Service:** Pay-per-use metering of CPU, storage, and bandwidth.

**Components:** Cloud Clients (thin/thick/mobile), Data Center Infrastructure (servers, storage, switches), Distributed Storage & Virtualization Layer, and Cloud Management/Orchestration Software.

**Enabling Technologies:** Virtualization (hypervisors, containers), Service-Oriented Architecture (SOA/REST APIs), High-speed Networking, Grid/Utility Computing, and Automated Orchestration.

---

#### Q.2 Discuss the challenges and risks involved in migrating to cloud computing. What approaches can be adopted to ensure a smooth migration?
**Answer:**  
**Challenges & Risks:**
1. **Data Security & Compliance:** Risks during data transfer and regulatory constraints (GDPR, HIPAA).
2. **Downtime & Legacy Incompatibility:** Monolithic legacy apps may not run cleanly in cloud environments.
3. **Vendor Lock-In:** Proprietary APIs/storage formats make switching providers costly.
4. **Unpredictable Costs & Skill Gaps:** Misconfigured auto-scaling or lack of cloud-native expertise.

**Smooth Migration Approaches (The "6 Rs" / Phased Strategy):**
- **Assessment & Planning:** Audit dependencies, TCO, and security requirements.
- **Choose Strategy:** *Rehost* (lift-and-shift), *Replatform* (minor cloud optimizations), or *Refactor* (cloud-native microservices).
- **Pilot Testing & Phased Cutover:** Migrate non-critical workloads first, validate performance/security, then cut over production with rollback plans.

---

#### Q.3 Explain the service models in cloud computing. Explain the architectural design of compute and storage clouds.
**Answer:**  
**Service Models:**
1. **IaaS:** Provides raw virtualized compute, storage, and networking (e.g., AWS EC2, Azure VMs); user manages OS, middleware, and apps.
2. **PaaS:** Provides managed runtime, OS, and deployment tools (e.g., Google App Engine, Heroku); user manages only application code and data.
3. **SaaS:** Delivers ready-to-use applications over the browser (e.g., Gmail, Salesforce); provider manages everything.

**Compute & Storage Cloud Architecture:**
- **Compute Cloud:** Uses clusters of commodity servers virtualized by hypervisors, managed by a **Cloud Controller / Scheduler** that allocates VMs/containers, balances loads, and enforces elasticity.
- **Storage Cloud:** Uses distributed file systems/object stores (e.g., HDFS, Amazon S3) that split data into blocks/objects, replicate them across racks/zones for durability, and expose REST/block APIs.

---

#### Q.4 Describe different types of virtualization including CPU, memory, and I/O virtualization. Also explain virtual cluster and resource management in data centers.
**Answer:**
1. **CPU Virtualization:** Time-shares physical CPU cores among guest vCPUs via binary translation or hardware support (VT-x/AMD-V).
2. **Memory Virtualization:** Adds a shadow page table / Nested Page Table (EPT) layer mapping Guest Virtual $\to$ Guest Physical $\to$ Host Physical memory, enabling memory overcommitment and ballooning.
3. **I/O Virtualization:** Virtualizes NICs and disks via hypervisor emulation, paravirtualized drivers (`virtio`), or hardware passthrough (**SR-IOV**) for near-native throughput.

**Virtual Cluster & Resource Management:**  
A **virtual cluster** groups VMs across physical hosts connected via virtual networks (VLANs/overlays). Data-center resource managers perform **live migration** (moving running VMs without downtime), dynamic load balancing, and power-aware consolidation.

---

#### Q.5 Discuss data security in cloud computing. Explain the roles of business continuity, disaster recovery, risk mitigation, SLA, and trust management.
**Answer:**
- **Data Security:** Protects data *at rest* (AES-256 encryption), *in transit* (TLS), and *in use* (access control/IAM).
- **Business Continuity (BC) & Disaster Recovery (DR):** BC ensures critical operations continue during disruptions; DR restores IT systems/data via multi-region replication, automated backups, and defined RTO/RPO targets.
- **Risk Mitigation:** Identifies cloud threats (misconfigurations, outages, breaches) and applies controls (MFA, least privilege, audits).
- **SLA:** Legally binds provider uptime, performance, and compensation credits.
- **Trust Management:** Evaluates provider credibility via third-party certifications (ISO 27001, SOC 2), transparency logs, and reputation systems.

---

#### Q.6 Define virtualization and explain its key benefits. Discuss different implementation levels of virtualization.
**Answer:**  
**Virtualization** creates a software-based abstraction of physical computing resources (servers, storage, networks), enabling multiple isolated environments to run on a single physical machine.

**Key Benefits:** Server consolidation, higher hardware utilization, cost/power savings, isolation & security, rapid provisioning, and easy backup/live migration.

**Five Implementation Levels:**
1. **Instruction Set Architecture (ISA) Level:** Emulates one CPU ISA on another (e.g., QEMU, Bochs).
2. **Hardware Abstraction Layer (HAL) Level:** Hypervisor directly virtualizes x86 hardware (e.g., VMware ESXi, Xen, KVM).
3. **Operating System Level:** Shares one host OS kernel across isolated containers (e.g., Docker, LXC).
4. **Library (User-Level API) Level:** Intercepts library/API calls (e.g., WINE).
5. **Application Level:** Runs apps inside an isolated virtual runtime (e.g., JVM, .NET CLR).

---

#### Q.7 Discuss Aneka as a cloud application platform. How does it support the integration of private and public clouds?
**Answer:**  
**Aneka** (developed by Manjrasoft) is a `.NET`-based PaaS cloud application platform providing a **Service-Oriented Runtime**, SDKs, and multiple programming models (**Thread, Task, and MapReduce**) for building elastic distributed applications.

**Integration of Private & Public Clouds (Hybrid Cloud Support):**
- Aneka's **Resource Provisioning Service** abstracts heterogeneous compute nodes—local desktop grids, private VMware/Xen clusters, and public clouds (Amazon EC2, Azure, GoGrid)—behind a unified Aneka Container.
- When local private resources saturate or approach SLA deadlines, Aneka dynamically **bursts** tasks onto public cloud VMs and releases them once demand drops.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Discuss challenges, risks, and approaches for migration to cloud computing. Also explain ethical issues, business impact, and future trends including ubiquitous cloud and IoT.
**Answer:**
1. **Migration Challenges, Risks & Approaches:** *(See Part B Q.2: security/compliance, legacy refactoring, vendor lock-in; mitigated via 6-R assessment, phased pilot migration, and multi-cloud/container portability.)*
2. **Ethical Issues:** Data privacy and surveillance, algorithmic bias in cloud AI services, lack of data-location transparency, and digital divide.
3. **Business Impact:** Shifts **CapEx to OpEx**, accelerates time-to-market, enables global scalability, and frees IT teams from hardware maintenance to focus on core innovation.
4. **Future Trends — Ubiquitous Cloud & IoT:**  
   - **Ubiquitous Cloud:** Seamless, always-available cloud computing embedded into everyday environments.
   - **Cloud–IoT Integration (CloudIoT):** Billions of constrained IoT sensors generate massive telemetry streams; the cloud provides scalable ingestion, big-data analytics, and AI decision-making, complemented by **Edge/Fog Computing** for ultra-low-latency local processing.

---

#### Q.2 Explain the Cloud Reference Model in detail. Discuss layers, types of clouds, service models, data centers, and compute/storage cloud design.
**Answer:**  
The **Cloud Computing Reference Model** (NIST / Buyya) structures cloud ecosystems into layered roles and responsibilities:

```text
+---------------------------------------------------------------+
|  SaaS (CRM, Email, ERP)               |  Cloud Consumers      |
+---------------------------------------+                       |
|  PaaS (GAE, Azure App Service, Aneka) |  Cloud Brokers /      |
+---------------------------------------+  Auditors / Carriers  |
|  IaaS (EC2, Compute Engine, S3)       |                       |
+---------------------------------------+-----------------------+
|  Virtualization & Resource Management (Hypervisors, SDN)      |
+---------------------------------------------------------------+
|  Physical Data Center (Servers, Storage Arrays, Spine-Leaf)   |
+---------------------------------------------------------------+
```
- **Cloud Types (Deployment Models):** Public, Private, Community, and Hybrid clouds.
- **Service Models:** IaaS, PaaS, and SaaS.
- **Data Centers & Interconnection Networks:** Organized into **Pods/Racks** using **Fat-Tree or Spine-Leaf** Clos topologies for high bisection bandwidth, redundant cooling/UPS power, and Software-Defined Networking (SDN).
- **Compute & Storage Design:** Compute clouds schedule VMs/containers across clustered hosts; storage clouds use distributed chunking, replication (3×), and erasure coding for high availability.

---

#### Q.3 Explain virtualization and its importance. Discuss implementation levels, structures, tools, and hypervisors (VMware, KVM, Xen).
**Answer:**  
**Virtualization & Importance:** Abstracts physical hardware into isolated virtual machines, driving modern cloud elasticity, server consolidation, fault isolation, and energy efficiency.  
**Implementation Levels:** ISA, Hardware/HAL, OS-level (Containers), Library-level, and Application-level (JVM).  
**Hypervisor Structures:**
- **Type-1 (Bare-Metal):** Runs directly on physical hardware (e.g., **VMware ESXi**, **Xen**).
- **Type-2 (Hosted):** Runs on top of a host OS (e.g., VirtualBox, VMware Workstation).

**Key Hypervisors Compared:**
1. **VMware ESXi:** Proprietary Type-1 enterprise hypervisor with VMkernel, vMotion live migration, and vCenter management.
2. **KVM (Kernel-based Virtual Machine):** Turns the Linux kernel itself into a Type-1 hypervisor using Intel VT-x / AMD-V and QEMU for device emulation.
3. **Xen:** Open-source Type-1 hypervisor using a privileged **`Dom0`** management domain and unprivileged **`DomU`** guest domains (supports both paravirtualization and HVM).

---

#### Q.4 Evaluate cloud information security fundamentals, security services, design principles, policy implementation, and security architecture.
**Answer:**
1. **Information Security Fundamentals (CIA Triad):** **Confidentiality** (encryption/IAM), **Integrity** (hashing/signatures), and **Availability** (redundancy/DDoS protection).
2. **Cloud Security Services:** Identity & Access Management (IAM, SSO, MFA), Key Management (KMS/HSM), Network Firewalls/WAF, Intrusion Detection (IDS/IPS), and Continuous Auditing/SIEM.
3. **Design Principles:** Least Privilege, Defense-in-Depth (layered controls), Fail-Safe Defaults, Zero-Trust Architecture ("never trust, always verify"), and Separation of Duties.
4. **Policy & Architecture:** Enforce Role-Based/Attribute-Based Access Control (RBAC/ABAC), isolate tenants via VPCs and micro-segmentation, encrypt data end-to-end, and automate compliance checks.

---

#### Q.5 Explain the architecture, design, and key features of AWS, Google App Engine, and Microsoft Azure. Compare their roles in providing scalable cloud solutions.
**Answer:**

| Platform | Primary Focus | Core Compute / Storage | Scaling & Architecture Highlights |
| :--- | :--- | :--- | :--- |
| **Amazon Web Services (AWS)** | Full-spectrum **IaaS/PaaS** | EC2, Lambda, S3, EBS, RDS, DynamoDB | Global Regions & Availability Zones; Auto Scaling Groups + ELB; highly modular microservices |
| **Google App Engine (GAE)** | Managed **PaaS** | Standard/Flexible Sandboxes, Cloud Datastore, Cloud Storage | Automatic zero-to-$N$ scaling; abstracts all servers/OS patching; ideal for web/API backends |
| **Microsoft Azure** | Enterprise **IaaS/PaaS/Hybrid** | Azure VMs, App Service, Azure Functions, Blob/SQL | Fabric Controller manages VMs/services; deep Active Directory & on-prem hybrid integration |

---

## Paper 2: B.Tech. VI-Sem. (Main/Back) Exam. 2024 (`6E7106`)

- **Course / Subject:** `6CA14-06` Cloud Computing (`CS, IT, AID, CAI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is Cloud Computing? Mention the objectives as well.
**Answer:**  
**Cloud computing** is the on-demand delivery of IT resources (compute, storage, apps) over the internet with pay-as-you-go pricing.  
**Objectives:** Cost reduction, elastic scalability, high availability, global accessibility, and simplified IT management.

---

#### Q.2 Explain the different components of Cloud Computing.
**Answer:**  
1. **Front-End (Clients & Interfaces):** Browsers, thin clients, and APIs.
2. **Back-End (Cloud Infrastructure):** Servers, distributed storage, virtualization layer, management/orchestration software, and security controls.

---

#### Q.3 Explain the Parallel and Distributed Cloud Paradigm.
**Answer:**  
- **Parallel Computing:** Splits a single large problem into sub-tasks executed simultaneously across tightly coupled processors/cores.
- **Distributed Computing:** Executes tasks across multiple independent, networked computers (cloud nodes) communicating via messages to appear as one coherent system.

---

#### Q.4 Explain the Fractures of Cloud Computing.
**Answer:**  
**Fractures (or key limitations/gaps)** in cloud computing refer to challenges such as **vendor lock-in**, lack of cross-cloud interoperability standards, data-privacy/jurisdictional barriers, and unpredictable multi-tenant performance.

---

#### Q.5 Explain CRM in Cloud.
**Answer:**  
**Cloud CRM** (e.g., Salesforce, Zoho CRM) is a SaaS-based Customer Relationship Management system hosted on the cloud, allowing sales and support teams to access customer data, leads, and analytics anytime from any browser without on-premise servers.

---

#### Q.6 Explain the Hypervisor VMware.
**Answer:**  
**VMware ESXi** is an enterprise Type-1 bare-metal hypervisor powered by the **VMkernel**, enabling multiple isolated VMs to share physical host resources with features like **vMotion** (live migration) and **HA** (High Availability).

---

#### Q.7 What are the fundamental principles of cloud security design?
**Answer:**  
Least privilege, defense-in-depth, zero-trust verification, fail-safe defaults, end-to-end encryption, and tenant isolation.

---

#### Q.8 Describe the working of Hadoop.
**Answer:**  
**Apache Hadoop** stores massive datasets across commodity servers using **HDFS** (splitting files into replicated blocks via NameNode & DataNodes) and processes them in parallel using **MapReduce** managed by **YARN**.

---

#### Q.9 What is AWS? What types of services does it provide?
**Answer:**  
**Amazon Web Services (AWS)** is Amazon's global cloud platform providing over 200 services across **Compute** (EC2, Lambda), **Storage** (S3, EBS), **Databases** (RDS, DynamoDB), **Networking** (VPC), and **AI/ML** (SageMaker).

---

#### Q.10 Discuss the cloud federation stack.
**Answer:**  
A **Cloud Federation Stack** interconnects multiple independent cloud providers so they can share and trade surplus capacity seamlessly, comprising **Conceptual/SLA Layer**, **Logical/Broker Layer** (discovery, scheduling), and **Operational/Infrastructure Layer** (inter-cloud VM migration & networking).

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain in depth about Ubiquitous Cloud and the Internet of Things.
**Answer:**  
- **Ubiquitous Cloud:** Envisions computing and data services available seamlessly everywhere, anytime, across any device without users noticing underlying infrastructure.
- **IoT & Cloud Synergy:** IoT devices (smart homes, wearables, industrial sensors) have limited battery, CPU, and storage. Connecting IoT to the cloud (**CloudIoT**) provides infinite storage for sensor streams, elastic compute for real-time analytics/ML, and remote device orchestration/OTA updates, while Edge/Fog nodes handle latency-critical local actions.

---

#### Q.2 Explain the Storage Services of Cloud Platform.
**Answer:**  
Cloud platforms offer three primary storage abstractions:
1. **Object Storage (e.g., AWS S3, Azure Blob):** Stores unstructured data as objects with metadata and unique URLs over HTTP/REST; ideal for backups, media, and data lakes.
2. **Block Storage (e.g., AWS EBS, Azure Managed Disks):** Attaches raw virtualized disk volumes to VMs for low-latency OS boot volumes and relational databases.
3. **File Storage (e.g., AWS EFS, Azure Files):** Shared POSIX/NFS/SMB network file systems accessible concurrently by multiple VMs.

---

#### Q.3 What is Business Continuity and Disaster Recovery in Cloud Computing?
**Answer:**  
- **Business Continuity (BC):** Proactive organizational planning to keep essential business operations running without interruption during crises (cyberattacks, power outages, natural disasters).
- **Disaster Recovery (DR):** The technical process of restoring IT infrastructure, applications, and data after a failure. Cloud DR uses **multi-region snapshots, automated failover, and Pilot Light / Warm Standby** architectures to achieve low **RTO** (Recovery Time Objective) and **RPO** (Recovery Point Objective) at a fraction of traditional secondary data-center costs.

---

#### Q.4 Explain the different layers and types of Clouds and Service Models.
**Answer:**
- **Cloud Types (Deployment):**
  - *Public Cloud:* Shared multi-tenant infrastructure owned by a third-party provider (AWS, Azure).
  - *Private Cloud:* Dedicated to a single organization (on-premise or hosted) for strict control/security.
  - *Community Cloud:* Shared by organizations with common compliance/mission needs (e.g., healthcare/government).
  - *Hybrid Cloud:* Combines private and public clouds orchestrated together (e.g., cloud bursting).
- **Service Models & Layers:** Client Layer $\to$ **SaaS** (Application) $\to$ **PaaS** (Platform/Runtime) $\to$ **IaaS** (Virtual Infrastructure) $\to$ Physical Data Center Layer.

---

#### Q.5 Describe the core components of Google App Engine.
**Answer:**  
**Google App Engine (GAE)** is a fully managed PaaS for web apps built from these core components:
1. **Runtime Environment:** Sandboxed execution environments for Python, Java, Go, Node.js, PHP, and Ruby.
2. **Cloud Datastore / Firestore:** Scalable, schema-less NoSQL database for application state.
3. **Memcache & Cloud Storage:** High-speed in-memory caching and blob/static-file storage.
4. **Task Queues & Cron Jobs:** Asynchronous background processing and scheduled tasks.
5. **Load Balancer & Auto-Scaler:** Automatically routes HTTP traffic and scales instances based on load.

---

#### Q.6 Explain the (SLA) with a neat diagram and also state its advantages and disadvantages.
**Answer:**  
A **Service Level Agreement (SLA)** is a formal contract defining measurable QoS guarantees (availability, latency, support) between Cloud Provider and Consumer.

```text
  [ Cloud Consumer ] <---(Negotiates & Monitors QoS)---> [ SLA Manager / Monitor ]
                                                                   |
  [ Cloud Provider ] <---(Provisions & Enforces Terms)-------------+
```
- **Advantages:** Sets clear performance expectations, builds customer trust, provides financial remedies (service credits) on downtime, and aids compliance audits.
- **Disadvantages:** Often favors providers with narrow exclusions (scheduled maintenance, force majeure), credits rarely cover real business losses, and monitoring SLA compliance independently can be complex.

---

#### Q.7 What is Data Intensive Computing? List eight open challenges of Data Intensive Computing.
**Answer:**  
**Data-Intensive Computing** focuses on parallel architectures and frameworks (like Hadoop, Spark) designed to store, move, and analyze petabyte/exabyte-scale datasets where I/O and data movement dominate computation.

**Eight Open Challenges:**
1. High cost of moving massive datasets across networks (**data locality**).
2. Heterogeneous data formats (structured, semi-structured, unstructured).
3. Real-time stream processing latency vs. batch throughput.
4. Fault tolerance at massive cluster scale.
5. Energy efficiency and data-center power consumption.
6. Data privacy, provenance, and multi-tenant security.
7. Storage scalability and metadata bottlenecks.
8. Lack of unified programming models and debugging tools.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 With a neat diagram, explain the Cloud Computing Reference Model.
*(See Paper 1, Part C, Q.2 above for the complete layered Cloud Reference Model diagram and explanation of IaaS, PaaS, SaaS, Virtualization, and Physical layers plus NIST actors.)*

---

#### Q.2 Explain the Deployment Mode Platform for Aneka Cloud: (a) Private Cloud, (b) Public Cloud, (c) Hybrid Cloud.
**Answer:**  
Aneka supports flexible deployment across all three cloud models using its **Aneka Container** and **Resource Provisioning Service**:
- **(a) Private Cloud:** Aneka containers are installed on an organization's internal LAN/desktops or private VMware/Xen servers. Provides maximum data security and zero external usage fees, ideal for sensitive enterprise/university workloads.
- **(b) Public Cloud:** Aneka dynamically provisions virtual instances from public IaaS providers (AWS EC2, Microsoft Azure) using provider credentials and installs Aneka worker containers on demand.
- **(c) Hybrid Cloud:** Combines local private Aneka nodes with public cloud resources. Normal workloads run on-premise; when queue wait times or deadlines exceed thresholds (**cloud bursting**), Aneka transparently allocates public VMs and releases them after completion.

---

#### Q.3 What is Virtualization? Explain the implementation level along with the benefits.
*(See Paper 1, Part B, Q.6 above for definition, key benefits, and all 5 implementation levels: ISA, HAL, OS, Library, and Application levels.)*

---

#### Q.4 Design and implement an Application for Log Parsing, Mapper and Reducer with Aneka MapReduce.
**Answer:**  
To parse web-server logs (e.g., counting HTTP requests per IP address or status code) using **Aneka MapReduce**:

1. **Design Architecture:**
   - **Input:** Large log file split into chunks (`<byte_offset, log_line>`).
   - **Mapper:** Parses each log line, extracts the key (e.g., IP address or HTTP status `200`/`404`), and emits `(key, 1)`.
   - **Shuffle & Sort:** Aneka runtime groups all values by key.
   - **Reducer:** Sums all `1`s for each key and writes `(key, total_count)` to output.

2. **Aneka MapReduce Implementation (C#):**
```csharp
public class LogMapper : Mapper<string, string>
{
    public override void Map(IMapInput<string> input, IMapOutput<string> output)
    {
        string line = input.Value;
        // Example log format: "192.168.1.10 - GET /index.html 200"
        string[] parts = line.Split(' ');
        if (parts.Length > 0)
        {
            string ipAddress = parts[0];
            output.Emit(ipAddress, "1");
        }
    }
}

public class LogReducer : Reducer<string, string>
{
    public override void Reduce(IReducerInput<string, string> input, IReducerOutput<string> output)
    {
        int count = 0;
        foreach (string val in input.Values)
            count += int.Parse(val);

        output.Emit(input.Key, count.ToString());
    }
}
```

---

#### Q.5 Explain the Windows Azure platform architecture.
**Answer:**  
**Windows Azure** (Microsoft Azure) is built on a modular, multi-layered architecture:

```text
+---------------------------------------------------------------+
|  Applications & Developer Tools (Visual Studio, SDKs, Portal) |
+---------------------------------------------------------------+
|  Azure Services: Compute (VMs, Web/Worker Roles, Functions)   |
|                  Storage (Blobs, Tables, Queues, SQL Azure)   |
|                  Networking & Identity (VNet, Azure AD)       |
+---------------------------------------------------------------+
|  Windows Azure Fabric Controller (Provisioning, Health, Scale)|
+---------------------------------------------------------------+
|  Hypervisor (Azure Hyper-V) & Physical Data Center Hardware   |
+---------------------------------------------------------------+
```
1. **Azure Fabric Controller:** The "brain" of Azure that manages hardware, monitors server health, provisions VMs/containers, and handles automatic failover and OS patching.
2. **Compute Services:** Web Roles (front-end IIS), Worker Roles (background processing), VMs, and serverless Functions.
3. **Storage Services:** Blobs (unstructured files), Tables (NoSQL key-attribute), Queues (async messaging), and Azure SQL Database.
4. **AppFabric / Identity:** Service Bus, Caching, and Azure Active Directory (Entra ID) for authentication.

---

## Paper 3: B.Tech. VI-Sem. (Main) Examination, July 2023 (`6E7106`)

- **Course / Subject:** `6CAI4-06` Cloud Computing (`CS, IT, AID, CAI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is Cloud Computing? Write the objectives of cloud computing.
**Answer:**  
**Cloud computing** delivers on-demand IT resources over the internet on a pay-per-use basis.  
**Objectives:** Cost efficiency, elastic scalability, high availability, ubiquitous access, and zero hardware maintenance.

---

#### Q.2 What is Hypervisor in cloud computing? Write its types with definition.
**Answer:**  
A **Hypervisor (VMM)** is software/firmware that creates and runs Virtual Machines by virtualizing physical hardware.
- **Type-1 (Bare-Metal):** Runs directly on physical hardware (e.g., VMware ESXi, Xen).
- **Type-2 (Hosted):** Runs on top of a host operating system (e.g., VirtualBox).

---

#### Q.3 What do you mean by Ubiquitous cloud?
**Answer:**  
**Ubiquitous cloud** refers to seamless, always-available cloud access from any device (laptop, phone, IoT sensor) anywhere, making computing feel as invisible and pervasive as electricity.

---

#### Q.4 What is IoT? Name different fields in which IoT is used.
**Answer:**  
The **Internet of Things (IoT)** is a network of physical objects embedded with sensors and connectivity to exchange data.  
**Fields:** Smart Healthcare, Smart Agriculture, Smart Cities/Homes, and Industrial Automation (IIoT).

---

#### Q.5 List High Level Languages used for cloud computing.
**Answer:**  
**Python**, **Java**, **C# (.NET)**, **Go (Golang)**, and **JavaScript / Node.js**.

---

#### Q.6 Explain CRM in cloud.
**Answer:**  
**Cloud CRM** delivers Customer Relationship Management software as a SaaS service (e.g., Salesforce) over the internet, centralizing sales, marketing, and customer support data.

---

#### Q.7 Explain Trust Management and its need in cloud computing.
**Answer:**  
**Trust management** evaluates the reliability, security, and compliance of cloud providers (via SLAs, audits, and reputation). It is needed because consumers surrender physical control of sensitive data to third-party multi-tenant providers.

---

#### Q.8 Describe all the threats in cloud computing and why risk mitigation is used?
**Answer:**  
**Threats:** Data breaches, account hijacking, insecure APIs, insider threats, DoS attacks, and shared-technology vulnerabilities. **Risk mitigation** applies preventive controls (encryption, MFA, backups) to reduce breach probability and business impact.

---

#### Q.9 What is Amazon SQS? How buffer is used in Amazon web services?
**Answer:**  
**Amazon SQS (Simple Queue Service)** is a fully managed distributed message-queuing service. It acts as a **buffer** between decoupled microservices—holding incoming requests during traffic spikes so backend workers can process them safely at their own pace without dropping data.

---

#### Q.10 Explain characteristics of cloud computing.
**Answer:**  
On-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Write short note on: a) Server Virtualization, b) Virtualization of data-center.
**Answer:**
- **a) Server Virtualization:** Partitions a single physical server into multiple isolated Virtual Machines (each running its own OS and apps) via a hypervisor, boosting CPU utilization from ~15% to 70–80%.
- **b) Data-Center Virtualization:** Abstracts an entire data center's compute, storage (SAN/SDS), and networking (SDN) into a unified software-defined pool (**SDDC**), enabling automated provisioning, live VM migration, and disaster recovery across racks.

---

#### Q.2 Explain all the service models and types of clouds.
*(See Paper 1 Part B Q.3 for IaaS/PaaS/SaaS and Paper 2 Part B Q.4 for Public, Private, Community, and Hybrid clouds.)*

---

#### Q.3 Describe Service Level Agreement (SLA) with proper diagram. Write its advantages and disadvantages.
*(See Paper 2 Part B Q.6 above.)*

---

#### Q.4 What is Aneka? Describe main Characteristics of Aneka.
**Answer:**  
**Aneka** is a `.NET`-based PaaS framework for developing and deploying distributed cloud applications across private, public, and hybrid clouds.  
**Main Characteristics:**
1. **Multi-Programming Models:** Supports Task, Thread, and MapReduce models.
2. **Configurable Container:** Service-oriented architecture where scheduling, storage, and billing services are pluggable.
3. **Hybrid Cloud Bursting:** Integrates desktop grids, private clusters, and public clouds (EC2/Azure).
4. **SLA/QoS-Driven Scheduling:** Dynamically provisions resources to meet user deadlines and budgets.

---

#### Q.5 Describe cloud deployment model with proper diagram.
**Answer:**
```text
+------------------+  +------------------+  +------------------+
|  PUBLIC CLOUD    |  |  PRIVATE CLOUD   |  | COMMUNITY CLOUD  |
| (Shared, Open to |  | (Single Org,     |  | (Shared by Orgs  |
|  General Public) |  |  High Control)   |  |  with Common Goal|
+--------+---------+  +--------+---------+  +------------------+
         |                     |
         +----------+----------+
                    v
         +---------------------+
         |    HYBRID CLOUD     |
         | (Private + Public   |
         |  via Cloud Bursting)|
         +---------------------+
```

---

#### Q.6 Explain Business Continuity and disaster recovery in cloud computing.
*(See Paper 2 Part B Q.3 above.)*

---

#### Q.7 Explain Security Challenges and security architecture (with proper diagram) in cloud computing.
**Answer:**  
**Security Challenges:** Multi-tenant isolation risks, data-in-transit/at-rest exposure, insecure APIs, shadow IT, and compliance/jurisdiction issues.

```text
  [ Cloud User ] --(MFA / SSO / TLS)--> [ IAM & API Gateway ]
                                                  |
                                                  v
                                        [ WAF / Virtual Firewall ]
                                                  |
                                                  v
                                        [ Isolated VPC / VMs ]
                                                  |
                                                  v
                                        [ Encrypted Storage (KMS) ]
```

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 What is Virtualization? Explain implementation level of Virtualization along with the benefits of Virtualization.
*(See Paper 1 Part B Q.6 above.)*

---

#### Q.2 Describe and differentiate among Amazon Web Services, Google App Engine, and Microsoft Azure Design.
*(See Paper 1 Part C Q.5 above.)*

---

#### Q.3 Illustrate the use of Hadoop in cloud computing and what is MapReduce framework.
**Answer:**  
**Hadoop in Cloud Computing:**  
Cloud providers offer managed Hadoop clusters (e.g., AWS EMR, Azure HDInsight) to process terabytes/petabytes of unstructured data reliably using commodity VMs.
1. **HDFS (Hadoop Distributed File System):** Breaks large files into 128 MB blocks and replicates them (default 3×) across DataNodes coordinated by a NameNode.
2. **MapReduce Framework:** Processes HDFS blocks in parallel where the data resides (**data locality**):
   - **Map Phase:** Reads input splits as `(k1, v1)` pairs and emits intermediate `(k2, v2)` pairs.
   - **Shuffle & Sort Phase:** Groups all values for the same intermediate key `k2` and transfers them to Reducers.
   - **Reduce Phase:** Aggregates `(k2, list(v2))` into final output `(k3, v3)` stored back in HDFS.

---

#### Q.4 Explain cloud security service along with design principles and security challenges in detail.
*(See Paper 1 Part C Q.4 above.)*

---

#### Q.5 Explain the Migration process in cloud computing. Explain all the steps for migration with proper diagram.
**Answer:**  
**Cloud Migration** is the systematic process of moving an organization's applications, databases, and IT workloads from on-premise infrastructure to the cloud.

```text
  [1. Assessment & Discovery] ---> [2. Strategy & Architecture (6 Rs)]
                                                   |
                                                   v
  [4. Validation & Optimization] <--- [3. Pilot & Data/App Migration]
```
**Steps for Migration:**
1. **Assessment & Discovery:** Inventory apps, dependencies, TCO, security/compliance needs, and select target cloud model.
2. **Planning & Strategy (6 Rs):** Choose *Rehost, Replatform, Refactor, Repurchase, Retire,* or *Retain* per workload; design target VPC/IAM.
3. **Pilot Migration:** Migrate a low-risk non-production workload to validate tooling, latency, and security controls.
4. **Data & Application Migration:** Sync databases (offline or live CDC replication) and deploy application tiers via CI/CD.
5. **Cutover, Testing & Optimization:** Switch DNS/traffic to cloud, run load/security tests, and tune auto-scaling and FinOps cost controls.
