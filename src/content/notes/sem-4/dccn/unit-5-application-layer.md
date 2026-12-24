---
title: "Unit 5: Application Layer"
subject: "DCCN"
semester: 4
year: 2
unitNumber: 5
description: "Complete RTU 4th Sem (4CS4-07) DCCN Unit 5 notes: WWW, HTTP, DNS, Electronic Mail (SMTP, MIME, POP3, IMAP), FTP, Multimedia (RTP/RTCP/RTSP), and Introduction to Network Security (CIA Triad, Symmetric/Asymmetric Cryptography, Digital Signatures, SSL/TLS, Firewalls)."
topics:
  - "WWW & HTTP"
  - "DNS (Domain Name System)"
  - "Electronic Mail & SMTP"
  - "FTP (Control & Data Connections)"
  - "Multimedia Networking"
  - "Network Security Basics"
status: "published"
updatedAt: "2026-12-23"
---

## 1. World Wide Web (WWW) & HTTP

### WWW Architecture
The **World Wide Web (WWW)** is a distributed client–server system of hypertext documents accessed over the Internet:
- **Client (Web Browser)** requests resources identified by a **URL** (`scheme://host:port/path`).
- **Web Server** responds with HTML, CSS, JS, images, or API data.

### HTTP (Hypertext Transfer Protocol)
**HTTP** is a **stateless**, application-layer request–response protocol running over **TCP** (Port **`80`** for HTTP, **`443`** for HTTPS).
- **Non-Persistent HTTP (HTTP/1.0)**: Opens a new TCP connection for every object (2 RTTs per object).
- **Persistent HTTP (HTTP/1.1+)**: Reuses a single TCP connection for multiple objects (`keep-alive`), cutting latency.
- **Common HTTP Methods**: `GET` (retrieve), `POST` (submit/create), `PUT` (replace), `DELETE` (remove), `HEAD` (headers only).
- **Common Status Codes**: `200 OK`, `301 Moved Permanently`, `400 Bad Request`, `404 Not Found`, `500 Internal Server Error`.
- **Cookies**: Small key–value state stored on the browser so servers can track sessions despite HTTP being stateless.

---

## 2. DNS (Domain Name System)

**DNS** translates human-readable hostnames (e.g., `rtunotes.in`) into machine-routable **IP addresses** (Port **`53`**, uses UDP for standard queries and TCP for zone transfers).

### DNS Hierarchy & Resolution
1. **Root DNS Servers** (`.`) $\to$ **Top-Level Domain (TLD) Servers** (`.com`, `.in`, `.org`) $\to$ **Authoritative DNS Servers** (hold actual domain records).
2. **Recursive Query**: The local DNS resolver does all the work on behalf of the client and returns the final IP.
3. **Iterative Query**: Each DNS server returns the *referral* (address of the next DNS server to ask) until the authoritative server is reached.

### Common DNS Resource Records
- **`A` / `AAAA`**: Maps hostname to IPv4 / IPv6 address.
- **`CNAME`**: Alias (canonical name) mapping one domain to another.
- **`MX`**: Mail Exchange server for the domain.
- **`NS`**: Authoritative Name Server for the zone.

---

## 3. Electronic Mail & SMTP

Email uses three components: **User Agent (UA)** (Outlook/Gmail), **Mail Transfer Agent (MTA)**, and **Mail Access Agent (MAA)**.

### SMTP (Simple Mail Transfer Protocol)
- **Push Protocol** running over **TCP Port `25`** (or `587` with TLS) used to send mail from client $\to$ sender MTA $\to$ recipient MTA.
- Uses ASCII commands: `HELO`, `MAIL FROM`, `RCPT TO`, `DATA`, `QUIT`.
- **MIME (Multipurpose Internet Mail Extensions)**: Extends 7-bit ASCII email to support binary attachments (PDFs, images, audio/video) and non-English text.

### Mail Access Protocols (Pull Protocols)
- **POP3 (Port `110`)**: Downloads emails to the local device and typically deletes them from the server (simple, single-device).
- **IMAP (Port `143`)**: Keeps emails and folders synchronized on the server so multiple devices see the same mailbox state.

---

## 4. FTP (File Transfer Protocol)

**FTP** transfers files reliably between a client and server using **two separate TCP connections** (*out-of-band* control):

1. **Control Connection (Port `21`)**: Remains open for the entire session; carries ASCII login and file commands (`USER`, `PASS`, `LIST`, `RETR`, `STOR`).
2. **Data Connection (Port `20`)**: Opened freshly for each file transfer or directory listing, then closed when complete.
- **Active Mode**: Server initiates the data connection back to the client.
- **Passive Mode (`PASV`)**: Client initiates both control and data connections (firewall-friendly).

---

## 5. Multimedia Networking

Multimedia traffic (audio/video) is **delay- and jitter-sensitive** rather than loss-intolerant:
- **Streaming Stored Media**: Uses client playout buffers and adaptive bitrate (**DASH / HLS** over HTTP) to absorb jitter.
- **Real-Time Interactive (VoIP, Video Calls)**:
  - **RTP (Real-time Transport Protocol)** over **UDP**: Adds sequence numbers and timestamps so receivers can reorder packets and synchronize audio/video.
  - **RTCP (RTP Control Protocol)**: Periodically exchanges QoS feedback (packet loss, jitter).
  - **RTSP (Real-Time Streaming Protocol)**: Remote-control protocol (`PLAY`, `PAUSE`, `TEARDOWN`) for media servers.

---

## 6. Introduction to Network Security

### Security Goals (CIA Triad)
1. **Confidentiality**: Only authorized parties can read the data (achieved via **Encryption**).
2. **Integrity**: Data is not altered in transit (achieved via **Cryptographic Hashes / MACs**).
3. **Availability**: Network services remain accessible to legitimate users (defending against **DoS/DDoS**).
*(Also: **Authentication** and **Non-Repudiation**.)*

### Cryptography Basics
- **Symmetric-Key Cryptography**: Same secret key $K$ is used for encryption and decryption (e.g., **AES**, DES). Very fast, but requires secure key distribution.
- **Asymmetric (Public-Key) Cryptography**: Uses a mathematically linked key pair—**Public Key** (shared openly) and **Private Key** (kept secret), e.g., **RSA**:
  - *Confidentiality*: Encrypt with receiver's **Public Key**; only receiver can decrypt with their **Private Key**.
  - *Digital Signature (Authentication + Non-Repudiation)*: Sign hash of message with sender's **Private Key**; anyone can verify with sender's **Public Key**.

### Security Protocols & Defenses
- **SSL/TLS (HTTPS)**: Secures web traffic using asymmetric handshake to exchange a fast symmetric session key, verified by **Digital Certificates (X.509)** from a Certificate Authority (CA).
- **IPsec**: Secures IP packets at the Network Layer (used in VPNs).
- **Firewalls**: Inspect and filter incoming/outgoing traffic based on IP, port, and connection state (*Packet-Filtering* vs. *Stateful* firewalls).

---

## 7. RTU Exam Important Questions (Unit 5)

1. Explain **HTTP** (Persistent vs. Non-Persistent, methods, status codes) and **WWW** architecture.
2. Explain **DNS** hierarchy, **Iterative vs. Recursive** resolution, and DNS record types.
3. Explain **Electronic Mail** architecture, **SMTP**, **MIME**, and compare **POP3 vs. IMAP**.
4. Explain **FTP** with its **Control (Port 21)** and **Data (Port 20)** connections.
5. Discuss **Multimedia Networking** protocols (**RTP, RTCP, RTSP**).
6. Explain the **CIA Triad**, **Symmetric vs. Asymmetric Cryptography**, **Digital Signatures**, and **Firewalls / SSL-TLS**.
