---
title: "Unit 4: Securing the Cloud"
subject: "CC"
semester: 6
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (6IT5-12) Cloud Computing Unit 4 notes: Cloud Information Security Fundamentals, Security Services & Architecture, Design Principles, Legal Issues, Data Security, Business Continuity & Disaster Recovery, Threat Identification, Risk Mitigation, SLAs, and Trust Management."
topics:
  - "Cloud Security Fundamentals, Services & Design Principles"
  - "Cloud Security Challenges, Policy & Security Architecture"
  - "Legal Issues & Data Security in the Cloud"
  - "Business Continuity, Disaster Recovery & Risk Mitigation"
  - "Cloud Threats, SLAs & Trust Management"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 4: Securing the Cloud

> **RTU Syllabus (`6IT5-12: Cloud Computing` - SN 5, 07 Hours):**  
> *Securing the Cloud: Cloud Information security fundamentals, Cloud security services, Design principles, Policy Implementation, Cloud Computing Security Challenges, Cloud Computing Security Architecture. Legal issues in cloud Computing. Data Security in Cloud: Business Continuity and Disaster Recovery, Risk Mitigation, Understanding and Identification of Threats in Cloud, SLA-Service Level Agreements, Trust Management.*

---

## 1. Cloud Information Security Fundamentals & Services

### 1.1 Cloud Security Fundamentals & Shared Responsibility Model
Cloud security builds upon the **CIA Triad** (Confidentiality, Integrity, Availability) plus **Authentication, Authorization, Auditing, and Non-Repudiation**, governed by the **Shared Responsibility Model**:
- **Cloud Provider ("Security OF the Cloud"):** Physical data centers, host hardware, hypervisor, and physical networking.
- **Cloud Consumer ("Security IN the Cloud"):** Guest OS patching (IaaS), application code, IAM policies, firewall rules, and customer data encryption.

### 1.2 Cloud Security Services
1. **Identity & Access Management (IAM):** Least privilege, Role-Based Access Control (RBAC), Multi-Factor Authentication (MFA), Single Sign-On (SSO / SAML / OAuth 2.0 / OIDC).
2. **Encryption & Key Management (KMS):** Protecting data at rest (AES-256), in transit (TLS 1.3), and in use (Confidential Computing).
3. **Network & Perimeter Security:** Virtual Private Clouds (VPCs), Security Groups, NACLs, Web Application Firewalls (WAF), and DDoS protection.
4. **Logging, Monitoring & SIEM:** Continuous audit trails (e.g., CloudTrail), intrusion detection, and automated compliance alerts.

### 1.3 Security Design Principles & Policy Implementation
- **Least Privilege & Separation of Duties:** Grant minimum permissions required; split critical actions.
- **Defense in Depth:** Layered security controls across network, host, application, and data.
- **Zero Trust Architecture:** Never trust, always verify every request regardless of network location.
- **Policy Implementation:** Enforced via automated Policy-as-Code, IAM JSON policies, Service Control Policies (SCPs), and Data Loss Prevention (DLP) rules.

---

## 2. Security Challenges, Architecture & Legal Issues

### 2.1 Cloud Computing Security Challenges
1. **Multi-Tenancy & Side-Channel Risks:** Shared physical hardware between untrusted tenants (VM escape, cache timing attacks).
2. **Loss of Governance & Visibility:** Consumer relies on provider logs and physical controls.
3. **Insecure APIs & Interfaces:** Misconfigured storage buckets, exposed management endpoints.
4. **Data Remanence & Deletion:** Ensuring deleted data is cryptographically wiped across replicated/backed-up disks.

### 2.2 Cloud Computing Security Architecture
A layered architecture integrating:
- **Access & Identity Layer:** Federated IdP, MFA, IAM policies.
- **Network Layer:** VPC isolation, TLS termination, WAF, IDS/IPS.
- **Compute & Virtualization Layer:** Hardened VM images, hypervisor isolation, container scanning.
- **Data & Governance Layer:** KMS/HSM key management, SIEM, compliance auditing.

### 2.3 Legal Issues in Cloud Computing
- **Data Sovereignty & Jurisdiction:** Data stored in foreign data centers becomes subject to local laws (e.g., GDPR in EU, DPDP Act in India, US CLOUD Act).
- **Compliance & Auditing:** Meeting PCI-DSS, HIPAA, ISO 27001/27017 standards across shared infrastructure.
- **E-Discovery & Subpoenas:** Legal seizure of shared multi-tenant storage must not expose innocent co-tenants' data.
- **Liability & Breach Notification:** Contractual obligations for timely incident reporting.

---

## 3. Data Security, Business Continuity & Disaster Recovery

### 3.1 Data Security in the Cloud
Data must be protected across all stages of the **Cloud Data Lifecycle** (*Create $\to$ Store $\to$ Use $\to$ Share $\to$ Archive $\to$ Destroy*):
- **Data at Rest:** Server-side or client-side encryption (BYOK — Bring Your Own Key).
- **Data in Transit:** TLS/HTTPS and IPsec VPNs.
- **Data Sanitization:** **Cryptographic Erasure** (destroying the encryption key renders residual disk blocks unreadable).

### 3.2 Business Continuity (BC) and Disaster Recovery (DR)
- **Business Continuity Planning (BCP):** Ensuring critical business functions continue operating during and after a disruption.
- **Disaster Recovery (DR) Metrics:**
  - **RPO (Recovery Point Objective):** Maximum acceptable **data loss** measured in time (e.g., 15 minutes).
  - **RTO (Recovery Time Objective):** Maximum acceptable **downtime** to restore service (e.g., 1 hour).
- **Cloud DR Strategies (Ordered by Cost vs. Speed):**
  1. **Backup & Restore** (lowest cost, highest RTO/RPO)
  2. **Pilot Light** (core DB replicated, compute spun up on disaster)
  3. **Warm Standby** (scaled-down live copy always running)
  4. **Multi-Site Active-Active** (near-zero RTO/RPO, highest cost)

---

## 4. Threats, Risk Mitigation, SLAs & Trust Management

### 4.1 Understanding and Identification of Threats in Cloud
Based on the **CSA (Cloud Security Alliance)** Top Threats:
1. **Data Breaches & Misconfigurations:** Publicly exposed S3 buckets or unencrypted databases.
2. **Account Hijacking & Credential Theft:** Phishing, leaked API keys.
3. **Insecure APIs:** Weak authentication or injection flaws in REST APIs.
4. **Denial of Service (DoS / DDoS) & Economic Denial of Sustainability (EDoS):** Exhausting bandwidth or triggering runaway auto-scaling bills.
5. **Malicious Insiders:** Rogue provider or tenant administrators.
6. **VM Escape & Hypervisor Vulnerabilities:** Breaking out of guest VM to host/neighbor VMs.

### 4.2 Risk Mitigation
Follows a continuous **Risk Management Lifecycle**: *Identify Assets & Threats $\to$ Assess Likelihood & Impact $\to$ Mitigate/Transfer/Accept Risk $\to$ Monitor*. Controls include MFA, encryption, automated backups, penetration testing, and cyber insurance.

### 4.3 Service Level Agreements (SLAs)
A **Cloud SLA** is a formal legal contract between Cloud Provider and Consumer defining guaranteed Quality of Service (QoS):
- **Key Metrics:** Availability/Uptime (e.g., 99.9% or 99.99%), Response Time / Latency, Throughput, Support Response Time, and Data Durability.
- **Components:** Service definitions, performance metrics, monitoring/measurement method, **penalties/service credits** for breaches, and exclusions (scheduled maintenance, force majeure).

### 4.4 Trust Management in Cloud Computing
Because consumers hand over data to remote providers, **Trust Management** establishes measurable confidence:
- **SLA-Based & Policy-Based Trust:** Contractual guarantees and third-party certifications (SOC 2, ISO 27001).
- **Reputation-Based Trust:** Aggregated feedback and historical uptime/incident scores.
- **Cryptographic & Hardware Trust:** Trusted Platform Modules (**TPM**), Remote Attestation, and Confidential Computing (hardware-encrypted enclaves like Intel SGX / AMD SEV).

---

## 5. RTU Exam Practice Questions

1. **Medium Answer:** Explain the **Shared Responsibility Model** in Cloud Computing across IaaS, PaaS, and SaaS, and list four Cloud Security Design Principles.
2. **Long Answer:** Discuss **Cloud Computing Security Challenges**, **Legal Issues** (jurisdiction, GDPR, e-discovery), and **Data Security** across the cloud data lifecycle.
3. **Long Answer:** Explain **Business Continuity and Disaster Recovery (BCDR)** in the cloud. Define **RPO** and **RTO**, and compare Backup & Restore, Pilot Light, Warm Standby, and Multi-Site Active-Active strategies.
4. **Medium Answer:** Identify major **Cloud Security Threats** (CSA) and explain **Risk Mitigation** strategies.
5. **Short Answer:** What is a **Cloud SLA**? Explain **Trust Management** mechanisms in cloud environments.
