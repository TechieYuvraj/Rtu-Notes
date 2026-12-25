---
title: "Unit 2: Cloud Computing Architecture"
subject: "CC"
semester: 6
year: 3
unitNumber: 2
description: "Complete RTU B.Tech (6IT5-12) Cloud Computing Unit 2 notes: NIST Cloud Reference Model, Deployment & Service Models (IaaS, PaaS, SaaS), Data Center Design & Interconnection Networks (Fat-Tree), Compute/Storage Clouds, MapReduce, Hadoop, Pig/Hive, and Google App Engine."
topics:
  - "NIST Cloud Reference Model & Layers"
  - "Cloud Deployment & Service Models (IaaS, PaaS, SaaS)"
  - "Data Center Design, Interconnection Networks & Compute/Storage Clouds"
  - "Cloud Programming: MapReduce, Hadoop & High-Level Languages"
  - "Programming with Google App Engine (GAE)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 2: Cloud Computing Architecture & Cloud Programming

> **RTU Syllabus (`6IT5-12: Cloud Computing` - SN 3, 05 Hours):**  
> *Cloud Computing Architecture: Cloud Reference Model, Layer and Types of Clouds, Services models, Data centre Design and interconnection Network, Architectural design of Compute and Storage Clouds. Cloud Programming and Software: Fractures of cloud programming, Parallel and distributed programming paradigms - Map Reduce, Hadoop, High level Language for Cloud. Programming of Google Appengine.*

---

## 1. Cloud Reference Model & Layers

### 1.1 NIST Cloud Computing Reference Architecture
NIST defines **five major actors** in the cloud ecosystem:
1. **Cloud Consumer:** Organization or person using cloud services (pays per usage).
2. **Cloud Provider:** Organization making services available (handles Service Orchestration, Service Management, Security, and Privacy).
3. **Cloud Auditor:** Independent party conducting security, privacy, and performance audits.
4. **Cloud Broker:** Intermediary managing service use, performance, and delivery via *Service Intermediation*, *Aggregation*, or *Arbitrage*.
5. **Cloud Carrier:** Connectivity/transport provider (ISPs, telecoms) linking consumers to providers.

### 1.2 Layered Architecture of Cloud Computing
1. **Hardware / Physical Layer:** Physical servers, switches, routers, storage arrays, power & cooling.
2. **Infrastructure / Virtualization Layer:** Creates pools of compute/storage using hypervisors (KVM, Xen, VMware) and SDN.
3. **Platform Layer:** Operating systems, application frameworks, databases, and middleware.
4. **Application Layer:** End-user software delivered over the Web.

---

## 2. Types of Clouds & Service Models

### 2.1 Deployment Models (Types of Clouds)
| Type | Ownership & Access | Key Advantage | Ideal Use Case |
| :--- | :--- | :--- | :--- |
| **Public Cloud** | Owned by 3rd-party provider (AWS, Azure, GCP); shared multi-tenant | Low cost, massive elasticity | Startups, web apps, burst workloads |
| **Private Cloud** | Dedicated to a single organization (on-prem or hosted) | Maximum control, security, compliance | Banking, defense, healthcare |
| **Hybrid Cloud** | Combines Public + Private with orchestration | Flexibility: sensitive data private, peak load public | Regulated enterprises ("cloud bursting") |
| **Community Cloud** | Shared by organizations with common mission/compliance | Shared cost with tailored governance | Universities, government agencies |

### 2.2 Service Models (SPI Model: IaaS, PaaS, SaaS)

| Layer Managed | On-Premises | IaaS (e.g., AWS EC2) | PaaS (e.g., Google App Engine) | SaaS (e.g., Gmail, Salesforce) |
| :--- | :---: | :---: | :---: | :---: |
| **Applications & Data** | Consumer | Consumer | Consumer | **Provider** |
| **Runtime & Middleware** | Consumer | Consumer | **Provider** | **Provider** |
| **OS & Virtualization** | Consumer | **Provider** (Virt.) / Consumer (OS) | **Provider** | **Provider** |
| **Servers, Storage, Network** | Consumer | **Provider** | **Provider** | **Provider** |

---

## 3. Data Center Design, Interconnection Networks & Compute/Storage Clouds

### 3.1 Data Center Design
Modern cloud data centers house tens of thousands of commodity servers designed for **high availability, energy efficiency, and modularity**:
- **Tier Classification (Uptime Institute):** Tier I (99.671% uptime) up to **Tier IV** (99.995% uptime, fully fault-tolerant 2N+1 redundancy).
- **Power Usage Effectiveness (PUE):**
  $$\text{PUE} = \frac{\text{Total Facility Power}}{\text{IT Equipment Power}}$$
  Ideal $\text{PUE} \to 1.0$; modern hyperscale data centers achieve $1.1$–$1.2$ using hot/cold aisle containment and liquid/free-air cooling.

### 3.2 Data Center Interconnection Networks
- **Traditional 3-Tier Tree (Core–Aggregation–Access/ToR):** Suffers from **oversubscription** and single-point bottlenecks at the Core switches.
- **Fat-Tree (Clos) Topology:** Uses uniform commodity switches arranged in pods to provide **non-blocking, full bisection bandwidth** and multiple redundant paths between any two servers.
- **Server-Centric Topologies (BCube, DCell):** Servers themselves participate in packet forwarding alongside mini-switches, offering high fault tolerance for modular/containerized data centers.

### 3.3 Architectural Design of Compute & Storage Clouds
- **Compute Cloud Architecture:** Combines a **Virtual Infrastructure Manager (VIM)** (e.g., OpenStack Nova), Hypervisors on host nodes, a **Scheduler** (places VMs based on CPU/RAM/affinity), **Load Balancers**, and an **Auto-Scaler**.
- **Storage Cloud Architecture:** Distributes data chunks across commodity disks with **replication** (typically 3x across racks) or **erasure coding** for durability. Includes **Block Storage** (EBS), **File Storage** (EFS), and **Object Storage** (Amazon S3 — RESTful `PUT`/`GET`, flat namespace, 11 nines durability).

---

## 4. Cloud Programming: MapReduce, Hadoop & High-Level Languages

### 4.1 Features of Cloud Programming
1. **Data Locality:** Move computation to the node storing the data rather than moving massive data over the network.
2. **Fault Tolerance by Design:** Commodity hardware fails frequently; frameworks automatically re-execute failed tasks.
3. **Horizontal Scalability & Statelessness:** Workloads split into independent parallel tasks across thousands of nodes.

### 4.2 MapReduce & Apache Hadoop
**MapReduce** (Google, 2004) processes massive datasets in parallel across clusters using two user-defined functions:
1. **Map Phase:** `map(k1, v1) -> list(k2, v2)` — processes input splits independently and emits intermediate key-value pairs.
2. **Shuffle & Sort:** Framework groups all intermediate values by key `k2` and sends them to reducers.
3. **Reduce Phase:** `reduce(k2, list(v2)) -> list(v3)` — aggregates values for each key and writes final output.

**Apache Hadoop** is the open-source implementation comprising:
- **HDFS (Hadoop Distributed File System):** Master **NameNode** (stores metadata/namespace) + Worker **DataNodes** (store 128 MB data blocks with 3x replication).
- **YARN (Yet Another Resource Negotiator):** **ResourceManager** + **NodeManagers** for cluster scheduling.
- **MapReduce Engine:** Executes parallel Map/Reduce jobs over HDFS blocks.

### 4.3 High-Level Languages for the Cloud
Writing raw Java MapReduce is verbose, so higher-level abstractions are used:
- **Apache Pig (Pig Latin):** Procedural **dataflow scripting language** (`LOAD`, `FILTER`, `GROUP`, `FOREACH`) compiled into MapReduce/Tez jobs — ideal for ETL pipelines.
- **Apache Hive (HiveQL):** **SQL-like declarative query language** over HDFS data, translating SQL queries into MapReduce/Spark jobs — ideal for data warehousing.
- **Apache Spark:** In-memory distributed processing engine using **RDDs (Resilient Distributed Datasets)** and DataFrames, achieving 10x–100x speedups over disk-based MapReduce for iterative ML and streaming.

---

## 5. Programming with Google App Engine (GAE)

**Google App Engine (GAE)** is a fully managed **PaaS** platform for building and hosting scalable web applications and mobile backends without managing servers.

### 5.1 GAE Architecture & Environments
- **Standard Environment:** Runs inside lightweight, language-specific **sandboxes** (Python, Java, Go, Node.js, PHP); scales from zero to thousands of instances in seconds.
- **Flexible Environment:** Runs custom **Docker containers** on Compute Engine VMs for arbitrary runtimes/native libraries.
- **Configuration (`app.yaml`):** Declaratively specifies runtime, URL routing handlers, environment variables, and scaling rules (`automatic_scaling`, `basic_scaling`, `manual_scaling`).

### 5.2 Core GAE Services
- **Cloud Datastore / Firestore:** Scalable NoSQL document database.
- **Cloud SQL:** Managed MySQL/PostgreSQL.
- **Memcache:** In-memory key-value cache for low-latency reads.
- **Task Queues & Cloud Tasks / Cron:** Asynchronous background job execution and scheduled tasks.
- **Cloud Storage:** Storing and serving large binary files (images, videos).

---

## 6. RTU Exam Practice Questions

1. **Long Answer:** Explain the **NIST Cloud Computing Reference Architecture** with its five actors and layered architecture.
2. **Medium Answer:** Compare **Public, Private, Hybrid, and Community** clouds, and contrast **IaaS, PaaS, and SaaS** using the shared responsibility model.
3. **Long Answer:** Discuss **Data Center Design** (Tiers, PUE) and **Interconnection Networks** (3-Tier Tree vs. **Fat-Tree / Clos**, BCube, DCell).
4. **Long Answer:** Explain the **MapReduce** programming model and **Hadoop (HDFS + YARN)** architecture. How do **Pig** and **Hive** simplify cloud programming?
5. **Medium Answer:** Explain **Google App Engine (GAE)** architecture, Standard vs. Flexible environments, `app.yaml`, and its core services.
