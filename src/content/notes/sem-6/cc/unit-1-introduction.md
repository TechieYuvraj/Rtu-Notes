---
title: "Unit 1: Introduction"
subject: "CC"
semester: 6
year: 3
unitNumber: 1
description: "Complete RTU B.Tech (6IT5-12) Cloud Computing Unit 1 notes: Nutshell, Characteristics & Components, Historical Development & Enabling Technologies, Migration Challenges & Approaches, Ethical Issues, Business Economics (CapEx vs OpEx), Networking Support, and Ubiquitous Cloud & IoT."
topics:
  - "Nutshell, Characteristics & Components of Cloud Computing"
  - "Historical Development, Enabling Technologies & Vision"
  - "Cloud Migration: Challenges, Risks & Approaches (6R)"
  - "Ethical Issues & Cloud Business Economics (CapEx vs. OpEx)"
  - "Networking Support, Future Trends & Ubiquitous Cloud / IoT"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 1: Introduction to Cloud Computing

> **RTU Syllabus (`6IT5-12: Cloud Computing` - SN 2, 03 Hours):**  
> *Introduction: Objective, scope and outcome of the course. Introduction Cloud Computing: Nutshell of cloud computing, Enabling Technology, Historical development, Vision, feature Characteristics and components of Cloud Computing. Challenges, Risks and Approaches of Migration into Cloud. Ethical Issue in Cloud Computing, Evaluating the Cloud's Business Impact and economics, Future of the cloud. Networking Support for Cloud Computing. Ubiquitous Cloud and the Internet of Things.*

---

## 1. Nutshell, Characteristics & Components

### 1.1 What is Cloud Computing?
According to **NIST**, *Cloud Computing* is a model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources (e.g., networks, servers, storage, applications, and services) that can be rapidly provisioned and released with minimal management effort or service provider interaction.

### 1.2 Five Essential Characteristics (NIST)
1. **On-Demand Self-Service:** Users provision compute/storage automatically via a web portal or API without human intervention.
2. **Broad Network Access:** Services are accessible over the Internet from heterogeneous devices (laptops, phones, IoT).
3. **Resource Pooling (Multi-Tenancy):** Provider's physical resources are pooled and dynamically assigned/reassigned to multiple consumers using virtualization.
4. **Rapid Elasticity:** Capabilities scale outward (scale-out) and inward (scale-in) rapidly and automatically to match demand.
5. **Measured Service:** Resource usage (CPU hours, GB stored, bandwidth) is metered, monitored, and billed on a **pay-as-you-go** basis.

### 1.3 Core Components of Cloud Computing
- **Client Infrastructure:** Browsers, thin clients, and mobile apps accessing the cloud.
- **Application & Service Layers:** Software/Platform/Infrastructure services exposed via APIs.
- **Runtime Cloud:** Execution environment (e.g., containers, JVMs, serverless runtimes).
- **Storage & Infrastructure:** Distributed object/block storage, virtualized servers, and networking.
- **Management & Security:** Provisioning, billing, monitoring, IAM, and encryption.

---

## 2. Historical Development, Enabling Technologies & Vision

### 2.1 Historical Evolution
1. **1950s–1960s (Mainframe & Time-Sharing):** Multiple dumb terminals shared a central mainframe CPU.
2. **1990s (Cluster & Grid Computing):** Clusters (homogeneous tightly coupled machines) and Grids (heterogeneous geographically distributed resources for scientific workloads).
3. **Late 1990s–2000s (Utility Computing & Virtualization):** Packaging compute like electricity; VMware x86 virtualization; Salesforce (SaaS, 1999) and **Amazon AWS** (EC2/S3, 2006).
4. **2010s–Present (Cloud-Native & Serverless):** Containers (Docker/Kubernetes), Microservices, Serverless (FaaS), Multi-cloud, and Edge/AI Clouds.

| Feature | Cluster Computing | Grid Computing | Cloud Computing |
| :--- | :--- | :--- | :--- |
| **Nodes** | Homogeneous, single location | Heterogeneous, distributed | Heterogeneous data centers |
| **Coupling** | Tightly coupled | Loosely coupled | Loosely coupled via Web/APIs |
| **Primary Goal** | High Performance Computing (HPC) | Collaborative resource sharing | On-demand utility services |
| **Virtualization** | Optional | Minimal | **Core foundation** |

### 2.2 Enabling Technologies
- **Virtualization & Containers:** Abstract physical hardware into isolated VMs/containers.
- **Service-Oriented Architecture (SOA) & Web Services:** REST/JSON, SOAP, gRPC for modular service composition.
- **High-Speed Broadband & Fiber Networking:** Low-latency access to remote data centers.
- **Multi-Core Processors & Commodity Hardware:** Massive horizontal scaling at low unit cost.
- **Autonomic & Utility Computing:** Self-managing, self-healing, metered infrastructure.

### 2.3 Vision of Cloud Computing
To deliver computing as the **5th Utility** (after water, electricity, gas, and telephony) — reliable, ubiquitous, and metered on demand so organizations focus on innovation rather than hardware maintenance.

---

## 3. Cloud Migration: Challenges, Risks & Approaches

### 3.1 Challenges & Risks of Migration
1. **Vendor Lock-In:** Proprietary APIs/data formats make switching providers costly.
2. **Security, Privacy & Compliance:** Shared multi-tenant infrastructure, data residency laws (e.g., GDPR).
3. **Legacy Application Incompatibility:** Monolithic apps may require refactoring for distributed/stateless execution.
4. **Downtime & Data Transfer Bottlenecks:** Moving terabytes/petabytes without disrupting live users.
5. **Unpredictable Costs:** Unmonitored auto-scaling or egress bandwidth fees can spike bills.

### 3.2 Migration Approaches (The 6R Strategy)
1. **Rehost (Lift and Shift):** Move applications as-is onto cloud VMs (fastest, minimal code changes).
2. **Replatform (Lift, Tinker, and Shift):** Minimal cloud optimizations (e.g., moving to a managed database like RDS).
3. **Refactor / Re-architect:** Redesign using cloud-native microservices, containers, or serverless.
4. **Repurchase (Drop and Shop):** Replace legacy software with a commercial SaaS product.
5. **Retire:** Decommission obsolete applications no longer needed.
6. **Retain (Revisit):** Keep sensitive or tightly coupled workloads on-premises.

---

## 4. Ethical Issues & Business Economics

### 4.1 Ethical Issues in Cloud Computing
- **Data Ownership & Control:** Who owns user data and derived metadata hosted on third-party servers?
- **Privacy & Government Surveillance:** Cross-border data storage raises legal/jurisdictional conflicts.
- **Algorithmic Bias & Transparency:** Cloud AI services may perpetuate biases in opaque training datasets.
- **Accountability:** Determining liability when a cloud outage or breach occurs (Shared Responsibility).
- **Environmental Impact:** Massive data center electricity and water consumption vs. green/renewable initiatives.

### 4.2 Business Impact & Economics (CapEx vs. OpEx)
| Dimension | On-Premises (CapEx) | Cloud Computing (OpEx) |
| :--- | :--- | :--- |
| **Upfront Cost** | High (buying servers, cooling, real estate) | **Near Zero** (pay monthly/hourly for usage) |
| **Scaling** | Slow (weeks to procure hardware) | Instantaneous (elasticity) |
| **Resource Utilization** | Often over-provisioned for peak load (idle capacity) | Matches actual demand |
| **TCO & ROI** | Higher maintenance, power, and IT staffing costs | Lower Total Cost of Ownership (TCO), faster ROI & time-to-market |

---

## 5. Future, Networking Support & Ubiquitous Cloud / IoT

### 5.1 Networking Support for Cloud Computing
- **Software-Defined Networking (SDN):** Separates control plane from data plane for programmable virtual networks.
- **Network Functions Virtualization (NFV):** Replaces dedicated hardware firewalls/load balancers with virtual appliances.
- **Virtual Private Cloud (VPC) & CDNs:** Isolated tenant networks and globally distributed edge caches for low latency.

### 5.2 Ubiquitous Cloud & Internet of Things (IoT)
Billions of **IoT devices** (sensors, wearables, smart grids, autonomous vehicles) generate massive continuous data streams that exceed local device storage and compute.
- **Cloud-IoT Integration:** Cloud provides elastic storage, big-data analytics, and ML inference for IoT fleets.
- **Edge & Fog Computing:** Because sending all raw IoT data to distant cloud data centers causes high latency and bandwidth congestion, **Fog/Edge nodes** process time-critical data near the network edge while forwarding aggregated insights to the **Ubiquitous Cloud**.

### 5.3 Future of Cloud Computing
- **Serverless (FaaS) & Event-Driven Computing**, **Multi-Cloud & Hybrid Cloud**, **AI/ML-as-a-Service**, **Quantum Cloud**, and **Carbon-Aware Green Clouds**.

---

## 6. RTU Exam Practice Questions

1. **Short Answer:** Define Cloud Computing (NIST) and explain its **five essential characteristics**.
2. **Medium Answer:** Trace the **historical evolution** of Cloud Computing from Mainframes, Clusters, and Grids to modern Cloud, and list key **enabling technologies**.
3. **Long Answer:** Discuss the **challenges and risks** of migrating to the cloud and explain the **6R migration strategies**.
4. **Medium Answer:** Evaluate the **business economics** of Cloud Computing (**CapEx vs. OpEx**, TCO, ROI) and discuss **ethical issues** in the cloud.
5. **Short Answer:** Explain **Networking Support (SDN, NFV)** for Cloud Computing and the role of **Edge/Fog Computing** in **Ubiquitous Cloud & IoT**.
