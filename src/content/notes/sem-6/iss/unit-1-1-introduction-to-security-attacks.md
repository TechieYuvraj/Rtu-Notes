---
title: "Unit 1.1: Introduction to security attacks"
subject: "ISS"
semester: 6
year: 3
unitNumber: 1.1
description: "Complete RTU B.Tech (6IT4-03) Information Security System Unit 1.1 notes: CIA Triad, Security Attacks (Passive & Active), Security Services (X.800), Security Mechanisms, and Model for Network Security."
topics:
  - "Information Security & CIA Triad"
  - "Security Attacks (Passive vs. Active)"
  - "Security Services (X.800)"
  - "Security Mechanisms"
  - "Model for Network Security"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 1.1: Introduction to Security Attacks, Services & Mechanisms

> **RTU Syllabus (`6IT4-03: Information Security System` - SN 2, Part 1):**  
> *Introduction to security attacks: services and mechanism.*

---

## 1. Information Security & The CIA Triad

**Information Security** protects information and information systems from unauthorized access, use, disclosure, disruption, modification, or destruction. The **OSI Security Architecture (ITU-T X.800)** defines a systematic framework using three core concepts:
1. **Security Attack:** Any action that compromises the security of information owned by an organization.
2. **Security Mechanism:** A process (or device incorporating such a process) designed to detect, prevent, or recover from a security attack.
3. **Security Service:** A processing or communication service that enhances the security of data processing systems and information transfers, countering security attacks using one or more security mechanisms.

### The CIA Triad (Core Security Goals)
| Goal | Definition | Example Violation |
| :--- | :--- | :--- |
| **Confidentiality** | Ensuring information is accessible only to authorized parties (secrecy/privacy). | Eavesdropping on a network packet or leaking a database. |
| **Integrity** | Ensuring data is accurate, complete, and has not been altered in an unauthorized manner. | Modifying a bank transfer amount in transit. |
| **Availability** | Ensuring systems and data are accessible to authorized users when needed. | Distributed Denial of Service (DDoS) taking down a server. |

*(Additional modern goals: **Authenticity** — verifying genuine identity/origin; **Accountability / Non-repudiation** — tracing actions uniquely to an entity.)*

---

## 2. Security Attacks (Passive vs. Active)

Security attacks are broadly classified into **Passive Attacks** and **Active Attacks**.

### 2.1 Passive Attacks
Passive attacks involve **eavesdropping on or monitoring** transmissions without modifying the data or affecting system resources. They are **hard to detect** (no data alteration), so the focus is on **prevention** (e.g., encryption).

1. **Release of Message Contents:** An attacker reads the contents of an email, file transfer, or telephone conversation containing sensitive data.
2. **Traffic Analysis:** Even if messages are encrypted, the attacker observes patterns — frequency, length, and communicating identities/locations — to infer the nature of communication.

### 2.2 Active Attacks
Active attacks involve **modification of the data stream** or **creation of a false stream**. They are **hard to prevent** completely, so the focus is on **detection and recovery**.

1. **Masquerade (Spoofing):** One entity pretends to be a different entity (e.g., capturing authentication credentials and replaying them to gain unauthorized privileges).
2. **Replay:** Passive capture of a data unit and its subsequent retransmission to produce an unauthorized effect (e.g., replaying a valid payment request).
3. **Modification of Messages:** Some portion of a legitimate message is altered, delayed, or reordered to produce an unauthorized effect (e.g., changing `"Allow John"` to `"Allow Eve"`).
4. **Denial of Service (DoS):** Prevents or inhibits the normal use or management of communications facilities (e.g., flooding a server with SYN packets or disrupting a network route).

### 2.3 Passive vs. Active Attacks Comparison

| Feature | Passive Attack | Active Attack |
| :--- | :--- | :--- |
| **Nature** | Monitoring / eavesdropping | Altering data or disrupting system |
| **Impact on Data** | Data remains unchanged | Data is modified, fabricated, or blocked |
| **Target CIA Goal** | Confidentiality | Integrity, Availability, Authentication |
| **Detection** | Very difficult | Relatively easy to detect |
| **Primary Defense** | **Prevention** (Encryption) | **Detection & Recovery** (MAC, Signatures, IDS) |

---

## 3. Security Services (ITU-T X.800)

X.800 divides security services into **five categories** (14 specific services):

1. **Authentication:** Assures that the communicating entity is the one it claims to be.
   - *Peer Entity Authentication:* Verifies identity during a connection (prevents masquerade).
   - *Data Origin Authentication:* Verifies the source of a received data unit (connectionless).
2. **Access Control:** Prevents unauthorized use of a resource (who can access what, and under what conditions).
3. **Data Confidentiality:** Protects data from unauthorized disclosure.
   - *Connection / Connectionless Confidentiality*, *Selective-Field Confidentiality*, *Traffic Flow Confidentiality*.
4. **Data Integrity:** Assures that data received are exactly as sent by an authorized entity (no modification, insertion, deletion, or replay).
   - *Connection Integrity (with/without recovery)*, *Selective-Field Integrity*, *Connectionless Integrity*.
5. **Non-Repudiation:** Prevents either sender or receiver from denying a transmitted message.
   - *Non-repudiation, Origin:* Proof that the message was sent by the claimed party.
   - *Non-repudiation, Destination:* Proof that the message was received by the claimed party.

*(Availability is also treated as a security service protecting against DoS.)*

---

## 4. Security Mechanisms (ITU-T X.800)

### 4.1 Specific Security Mechanisms
Implemented in a specific protocol layer (e.g., TCP, IP, Application):
- **Encipherment (Encryption):** Using mathematical algorithms to transform data into an unintelligible form.
- **Digital Signature:** Data appended to (or cryptographic transformation of) a data unit proving source and integrity, protecting against forgery.
- **Access Control:** Mechanisms enforcing access rights (passwords, ACLs, RBAC).
- **Data Integrity:** Mechanisms such as checksums, cryptographic hash functions, and Message Authentication Codes (MACs).
- **Authentication Exchange:** Exchanging information (e.g., challenge-response, tokens, biometrics) to ensure identity.
- **Traffic Padding:** Inserting dummy bits into gaps in a data stream to frustrate traffic analysis.
- **Routing Control:** Selecting physically secure routes for sensitive data and changing routes upon suspected compromise.
- **Notarization:** Using a trusted third party to assure properties of a data exchange (time, origin, destination).

### 4.2 Pervasive Security Mechanisms
Not specific to any OSI protocol layer:
- **Trusted Functionality:** Components/processes perceived to be correct with respect to security policy.
- **Security Label:** Marking bound to a resource indicating sensitivity (e.g., Top Secret, Confidential).
- **Event Detection:** Detecting security-relevant events (IDS/IPS alerts).
- **Security Audit Trail:** Data collected for independent review and examination of system records.
- **Security Recovery:** Handling requests from recovery mechanisms (disabling compromised accounts, restoring backups).

---

## 5. Model for Network Security

A message is to be transferred from a **Sender** to a **Recipient** across an **Information Channel** (e.g., the Internet) in the presence of an **Opponent** (attacker).

```
  [Sender] ──► [Security Transform] ──► (Information Channel) ──► [Inverse Transform] ──► [Recipient]
                     ▲                          ▲                          ▲
                     │                          │                          │
               Secret Info                 [Opponent]                 Secret Info
                     ▲                                                     ▲
                     └─────────── [Trusted Third Party] ───────────────────┘
```

**Four Basic Tasks in Designing a Security Service:**
1. Design an algorithm for performing the security-related transformation (e.g., encryption, MAC).
2. Generate the secret information (keys) used with the algorithm.
3. Develop methods for the distribution and sharing of the secret information.
4. Specify a protocol to be used by the two principals that uses the security algorithm and secret information to achieve a particular security service.

---

## 6. RTU Exam Practice Questions

1. **Short Answer:** Define Threat, Vulnerability, Attack, and the CIA Triad with suitable examples.
2. **Medium Answer:** Differentiate between **Passive Attacks** and **Active Attacks**. Explain Release of Message Contents, Traffic Analysis, Masquerade, Replay, Modification, and DoS.
3. **Long Answer:** Explain the **OSI Security Architecture (X.800)**. Discuss all five categories of Security Services and list Specific vs. Pervasive Security Mechanisms.
4. **Short Answer:** Draw and explain the **Model for Network Security** and state the four basic tasks in designing a security service.
