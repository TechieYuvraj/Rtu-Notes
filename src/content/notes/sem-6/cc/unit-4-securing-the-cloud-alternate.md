---
title: "Unit 4: Securing the Cloud (alternate)"
subject: "CC"
semester: 6
year: 3
unitNumber: 4
description: "Quick Revision & Exam-Focused Summary for RTU B.Tech (6IT5-12) Cloud Computing Unit 4: Securing the Cloud, BCDR, Threats, SLAs, and Trust Management."
topics:
  - "Quick Revision: Cloud Security Architecture & Shared Responsibility"
  - "Quick Revision: BCDR (RPO/RTO) & Risk Mitigation"
  - "Quick Revision: Cloud Threats, SLAs & Trust Management"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 4: Securing the Cloud — Quick Revision & Exam Guide

> **Note:** This is the companion quick-revision guide for **Unit 4: Securing the Cloud** (`6IT5-12: Cloud Computing`, SN 5). For the full detailed notes, see [Unit 4: Securing the Cloud](/notes/sem-6/cc/unit-4-securing-the-cloud).

---

## 1. Core Security Concepts at a Glance

### Shared Responsibility Summary
- **IaaS:** Provider secures hardware & hypervisor; Consumer secures OS, patches, firewall, app, and data.
- **PaaS:** Provider secures hardware, hypervisor, OS, and runtime; Consumer secures app code and data.
- **SaaS:** Provider secures everything up to the application; Consumer manages user access and data classification.

### Security Design Checklist
- **Least Privilege** & **Separation of Duties**
- **Defense in Depth** (network + host + app + data layers)
- **Zero Trust** (verify explicitly on every request)
- **Cryptographic Erasure** (destroy KMS keys to sanitize cloud storage)

---

## 2. Business Continuity & Disaster Recovery (RPO vs. RTO)

| Strategy | RPO (Data Loss) | RTO (Downtime) | Cost |
| :--- | :--- | :--- | :--- |
| **Backup & Restore** | Hours | Hours to Days | Lowest |
| **Pilot Light** | Minutes | Tens of Minutes | Low |
| **Warm Standby** | Seconds to Minutes | Minutes | Medium |
| **Multi-Site Active-Active** | Near Zero | Near Zero | Highest |

---

## 3. Threats, SLAs & Trust Management Summary

- **Top Cloud Threats:** Data breaches, misconfigured storage/APIs, account hijacking, DoS/EDoS, malicious insiders, VM escape.
- **Legal Issues:** Data sovereignty/jurisdiction (GDPR, DPDP), compliance audits (ISO 27001, SOC 2), multi-tenant e-discovery.
- **SLA Essentials:** Uptime percentage (99.9% = ~8.76 hrs downtime/yr; 99.99% = ~52.6 mins/yr), latency, durability, and service-credit penalties.
- **Trust Management:** Certifications/audits, reputation systems, and hardware attestation (TPM / Confidential Computing).
