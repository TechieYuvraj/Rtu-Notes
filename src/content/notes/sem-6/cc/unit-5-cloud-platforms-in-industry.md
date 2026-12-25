---
title: "Unit 5: Cloud Platforms in Industry"
subject: "CC"
semester: 6
year: 3
unitNumber: 5
description: "Complete RTU B.Tech (6IT5-12) Cloud Computing Unit 5 notes: Amazon Web Services (AWS), Google App Engine (GAE), Microsoft Azure Design, Aneka Cloud Application Platform & Hybrid Cloud Integration, and Cloud Applications (Protein Structure Prediction, Data Analysis, Satellite Image Processing, CRM)."
topics:
  - "Amazon Web Services (AWS): EC2, S3, EBS, RDS & Lambda"
  - "Google App Engine (GAE) & Microsoft Azure Design"
  - "Aneka Cloud Platform & Private/Public Cloud Integration"
  - "Cloud Applications (Protein Folding, Data Analysis, Satellite Imaging, CRM)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 5: Cloud Platforms in Industry & Cloud Applications

> **RTU Syllabus (`6IT5-12: Cloud Computing` - SN 6, 05 Hours):**  
> *Cloud Platforms in Industry: Amazon web services, Google AppEngine, Microsoft Azure Design, Aneka: Cloud Application Platform - Integration of Private and Public Clouds. Cloud applications: Protein structure prediction, Data Analysis, Satellite Image Processing, CRM.*

---

## 1. Amazon Web Services (AWS)

Launched in 2006, **AWS** is the largest global cloud provider, organized into **Regions** (geographic areas) and **Availability Zones (AZs)** (isolated data centers within a Region).

### Core AWS Services
- **Compute:**
  - **Amazon EC2 (Elastic Compute Cloud):** Resizable virtual servers (IaaS) launched from **AMIs (Amazon Machine Images)**, paired with **Auto Scaling** and **Elastic Load Balancing (ELB)**.
  - **AWS Lambda:** Serverless Function-as-a-Service (FaaS) running event-driven code without managing servers.
- **Storage:**
  - **Amazon S3 (Simple Storage Service):** Object storage organized into **buckets** (`99.999999999%` / 11 nines durability).
  - **Amazon EBS (Elastic Block Store):** Persistent block-level volumes attached to EC2 instances.
  - **S3 Glacier:** Low-cost long-term archival storage.
- **Database, Networking & Security:**
  - **RDS** (managed SQL) and **DynamoDB** (managed NoSQL key-value/document DB).
  - **VPC** (isolated virtual network), **Route 53** (DNS), **CloudFront** (CDN), and **IAM** (access control).

---

## 2. Google App Engine (GAE) & Microsoft Azure Design

### 2.1 Google App Engine (GAE)
**GAE** is Google's **PaaS** platform for building and hosting scalable web applications and APIs:
- **Sandboxed Standard Environment** (fast scale-to-zero) and container-based **Flexible Environment**.
- Managed services: **Cloud Datastore / Firestore**, **Cloud SQL**, **Memcache**, **Task Queues**, and **Cloud Storage**, configured declaratively via `app.yaml`.

### 2.2 Microsoft Azure Design
**Microsoft Azure** is a comprehensive IaaS/PaaS/SaaS platform built around the **Azure Fabric Controller** (a distributed OS-like kernel managing physical servers, health monitoring, VM placement, and automated recovery):
- **Compute:** Azure Virtual Machines (IaaS), **Azure App Service** (PaaS), **Azure Functions** (Serverless), **AKS** (Kubernetes).
- **Storage:** **Azure Blob Storage** (objects), **Table Storage** (NoSQL), **Queue Storage** (messaging), and **Azure Files** (SMB shares).
- **Databases & Identity:** **Azure SQL Database**, **Cosmos DB** (globally distributed multi-model NoSQL), **Azure VNet**, and **Microsoft Entra ID (Azure AD)**.

### 2.3 Comparison: AWS vs. Google App Engine vs. Microsoft Azure

| Feature | AWS (EC2/S3/EB) | Google App Engine | Microsoft Azure |
| :--- | :--- | :--- | :--- |
| **Primary Focus** | IaaS + broad PaaS/SaaS | PaaS (Web Apps & APIs) | Hybrid IaaS + Enterprise PaaS |
| **Core Compute** | EC2 VMs, Lambda, ECS/EKS | App Engine Instances | Azure VMs, App Service, Functions |
| **Object Storage** | Amazon S3 | Google Cloud Storage | Azure Blob Storage |
| **NoSQL Database** | DynamoDB | Cloud Datastore / Firestore | Azure Cosmos DB / Table |
| **Orchestrator** | Nitro / CloudFormation | Borg / App Engine Runtime | **Azure Fabric Controller** |

---

## 3. Aneka: Cloud Application Platform & Hybrid Integration

Developed by **Manjrasoft** (led by Rajkumar Buyya), **Aneka** is a **.NET-based PaaS software platform** for developing, deploying, and managing distributed and parallel applications across **private, public, and hybrid clouds**.

### 3.1 Aneka Architecture
Aneka nodes run an **Aneka Container** (managed by a Master–Worker model) layered into three service tiers:
1. **Fabric Services (Infrastructure Layer):** Hardware profiling, CPU/RAM monitoring, and **Dynamic Resource Provisioning** (integrating local desktops, clusters, and public clouds).
2. **Foundation Services (Middleware Layer):** Persistence/Storage, Accounting & Billing, Membership, and Reporting.
3. **Application Services (Execution Layer):** Job Scheduling, Execution, and Monitoring across programming models.

### 3.2 Aneka Programming Models
1. **Thread Programming Model:** Distributed multi-threading (`AnekaThread`) — extends local threading to execute threads across remote cloud nodes.
2. **Task Programming Model:** Bag-of-Tasks execution (`AnekaTask`) for independent parallel jobs (e.g., parameter sweeps, Monte Carlo simulations).
3. **MapReduce Programming Model:** Data-intensive `Map` and `Reduce` jobs over distributed datasets.

### 3.3 Integration of Private and Public Clouds (Hybrid Cloud Bursting)
Aneka enables seamless **Hybrid Cloud** execution:
- Normally, applications run on the organization's **private cluster / enterprise desktops** (zero external cost).
- When workload spikes exceed local capacity or SLA deadlines are threatened, Aneka's **Dynamic Resource Provisioning** automatically leases public cloud VMs (e.g., **Amazon EC2**), joins them as Aneka worker containers, executes overflow tasks, and **terminates** the public VMs once demand subsides.

---

## 4. Cloud Applications (Industry Case Studies)

### 4.1 Protein Structure Prediction (Bioinformatics)
Predicting the 3D folded structure of a protein from its 1D amino acid sequence requires evaluating millions of molecular conformations (astronomical search space):
- **Why Cloud:** Elastic HPC clusters (GPUs/CPUs) can be provisioned on demand (e.g., AWS Batch, Aneka Task Model, AlphaFold on cloud) without buying a permanent supercomputer.

### 4.2 Data Analysis (Big Data & Business Intelligence)
Enterprises analyze petabytes of clickstreams, IoT telemetry, and financial transactions:
- **Why Cloud:** Decouples massive object storage (S3, GCS, Azure Blob) from elastic distributed analytics engines (Hadoop, Apache Spark, Google BigQuery, AWS EMR), charging only per query or compute-hour.

### 4.3 Satellite Image Processing (Geospatial & Remote Sensing)
Earth-observation satellites (Landsat, Sentinel) generate terabytes of multi-spectral imagery daily for agriculture, disaster response, and urban planning:
- **Why Cloud:** Public cloud datasets host raw imagery directly next to scalable GPU/parallel workers for orthorectification, tiling, NDVI calculation, and ML-based change detection.

### 4.4 CRM (Customer Relationship Management)
Cloud-based **CRM** (e.g., **Salesforce.com**, Microsoft Dynamics 365) is the flagship **SaaS** application managing sales pipelines, customer support, and marketing analytics:
- **Why Cloud:** Multi-tenant architecture serves thousands of companies from a single codebase with automatic upgrades, mobile access, and pay-per-seat subscription pricing.

---

## 5. RTU Exam Practice Questions

1. **Long Answer:** Explain **Amazon Web Services (AWS)** architecture and its core services (EC2, S3, EBS, RDS, DynamoDB, Lambda, VPC).
2. **Medium Answer:** Describe **Microsoft Azure Design**, highlighting the **Azure Fabric Controller**, Compute, Storage, and Database services.
3. **Long Answer:** Explain the **Aneka Cloud Application Platform** architecture, its three programming models (Thread, Task, MapReduce), and how it integrates **Private and Public Clouds**.
4. **Long Answer:** Discuss four real-world **Cloud Applications**: **(a)** Protein Structure Prediction, **(b)** Data Analysis, **(c)** Satellite Image Processing, and **(d)** CRM.
