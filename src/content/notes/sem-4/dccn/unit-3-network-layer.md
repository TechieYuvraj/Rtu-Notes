---
title: "Unit 3: Network Layer"
subject: "DCCN"
semester: 4
year: 2
unitNumber: 3
description: "Complete RTU 4th Sem (4CS4-07) DCCN Unit 3 notes: Network Layer Design Issues, IPv4 & IPv6, Address Mapping (ARP & RARP), Routing Algorithms (Unicast, Multicast, Broadcast), Congestion Control, Quality of Service (QoS), and Internetworking."
topics:
  - "Network Layer Design Issues"
  - "IPv4, Subnetting & IPv6"
  - "Address Mapping (ARP & RARP)"
  - "Unicast, Multicast & Broadcast Routing"
  - "Congestion Control & QoS"
  - "Internetworking & Fragmentation"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Network Layer Design Issues

The **Network Layer** is responsible for **host-to-host** (source-to-destination) delivery of packets across multiple interconnected networks.

### Key Design Issues
1. **Store-and-Forward Packet Switching**: A router receives a complete packet, verifies it, and forwards it on the next outgoing link based on its routing table.
2. **Services Provided to Transport Layer**:
   - **Connectionless Service (Datagram Network)**: Each packet carries the full destination IP address and is routed independently; packets may arrive out of order (e.g., **IP**).
   - **Connection-Oriented Service (Virtual-Circuit Network)**: A fixed path (VC) is established before data transfer, and packets carry a short VC identifier (e.g., **MPLS / ATM**).

| Feature | Datagram (Connectionless) | Virtual Circuit (Connection-Oriented) |
| :--- | :--- | :--- |
| **Connection Setup** | Not required | Required before data transfer |
| **Addressing** | Full source & destination address in every packet | Short VC label per packet |
| **Packet Ordering** | May arrive out of order | Always arrives in order |
| **Router Failure Impact** | Packets easily reroute around failed router | All VCs through failed router break |

---

## 2. IPv4 and IPv6

### IPv4 (Internet Protocol Version 4)
- **32-bit address** written in dotted-decimal notation (e.g., `192.168.1.1`), supporting $\sim 4.3 \times 10^9$ addresses.
- **Classful Addressing**:
  - **Class A** (`0...`, `/8`): `1.0.0.0 – 126.255.255.255` (Large networks)
  - **Class B** (`10...`, `/16`): `128.0.0.0 – 191.255.255.255` (Medium networks)
  - **Class C** (`110...`, `/24`): `192.0.0.0 – 223.255.255.255` (Small LANs)
  - **Class D** (`1110...`): Multicast; **Class E** (`1111...`): Experimental.
- **Subnetting & CIDR**: **Classless Inter-Domain Routing (CIDR)** uses variable-length subnet masks (`a.b.c.d/n`) to eliminate address wastage.
- **Key IPv4 Header Fields (20–60 bytes)**: Version, IHL, Total Length, Identification/Flags/Fragment Offset, **TTL (Time to Live)**, Protocol, Header Checksum, Source & Destination IP.

### IPv6 (Internet Protocol Version 6)
- **128-bit address** written in 8 groups of 4 hex digits (e.g., `2001:0db8:85a3::8a2e:0370:7334`), solving IPv4 address exhaustion.
- **Fixed 40-byte header**: Removes header checksum and router-level fragmentation for faster forwarding.

| Feature | IPv4 | IPv6 |
| :--- | :--- | :--- |
| **Address Size** | 32-bit (Dotted Decimal) | 128-bit (Hexadecimal) |
| **Header Length** | Variable (20–60 bytes) | Fixed (40 bytes) |
| **Fragmentation** | At sender and intermediate routers | **Sender only** (Path MTU Discovery) |
| **Security (IPsec)** | Optional | Built-in support |
| **Broadcast** | Supported | Replaced by **Multicast / Anycast** |

---

## 3. Address Mapping: ARP & RARP

*(Note: Listed as `ARQ, RARQ` in some printed syllabus copies, referring to **ARP** and **RARP**.)*

1. **ARP (Address Resolution Protocol)**:
   - Maps a known **32-bit IP address** to its unknown **48-bit MAC (physical) address** on the same LAN.
   - **Working**: Host broadcasts an **ARP Request** (*"Who has IP X?"*); the matching host replies with a unicast **ARP Reply** containing its MAC address, which is cached in the **ARP Table**.
2. **RARP (Reverse ARP)**:
   - Maps a known **MAC address** to an **IP address** (used by diskless workstations at boot). Replaced in modern networks by **BOOTP** and **DHCP**.

---

## 4. Routing Algorithms (Unicast, Multicast & Broadcast)

- **Optimality Principle**: If router $J$ lies on the optimal path from $I$ to $K$, then the optimal path from $J$ to $K$ also follows the same route (forming a **Sink Tree**).

### 1. Unicast Routing Protocols
- **Distance Vector Routing (Bellman–Ford / RIP)**:
  - Each router maintains a table of shortest distances to every destination and periodically shares it with **immediate neighbors** only.
  - *Drawback*: Slow convergence and **Count-to-Infinity** problem (mitigated via Split Horizon & Poison Reverse).
- **Link-State Routing (Dijkstra's Algorithm / OSPF)**:
  - Every router discovers its neighbors, floods **Link-State Packets (LSPs)** to **all** routers, builds a complete network topology graph, and runs **Dijkstra's Shortest Path** locally. Fast convergence, no count-to-infinity.
- **Path Vector / Inter-Domain Routing (BGP)**: Routes between Autonomous Systems (AS) based on policies.

### 2. Broadcast Routing
Sends a packet to **all** hosts in the network:
- **Flooding**: Every router forwards incoming packets on all other links (uses hop-count/sequence numbers to stop loops).
- **Reverse Path Forwarding (RPF)**: Router forwards a broadcast packet **only if** it arrived on the interface used to reach the *source* (prevents duplicates without needing a global tree).
- **Spanning Tree**: Uses a loop-free spanning tree covering all nodes.

### 3. Multicast Routing
Sends packets to a **specific group** of hosts (Class D IP) using **IGMP** for group membership and **pruned spanning trees** (e.g., **DVMRP**, **MOSPF**, **PIM**) so branches with no group members receive no traffic.

---

## 5. Congestion Control & Quality of Service (QoS)

### Congestion Control
**Congestion** occurs when too many packets enter the subnet, causing router queues to overflow and throughput to collapse.
- **Open-Loop (Prevention)**: Good traffic shaping, admission control, and retransmission policies.
- **Closed-Loop (Feedback)**:
  - *Choke Packets*: Congested router sends an explicit warning packet back to the source to slow down.
  - *Random Early Detection (RED)*: Drops packets probabilistically *before* queues fill completely.
  - *Load Shedding*: Drops lower-priority packets when overloaded.

### Quality of Service (QoS)
QoS is defined by four parameters: **Reliability**, **Delay**, **Jitter** (delay variation), and **Bandwidth**.
- **Traffic Shaping**:
  - **Leaky Bucket**: Smooths bursty traffic into a **constant output rate** (drops overflow).
  - **Token Bucket**: Allows **controlled bursts** up to bucket capacity when tokens accumulate.
- **QoS Architectures**: **IntServ** (per-flow resource reservation via **RSVP**) vs. **DiffServ** (scalable class-based priority via DSCP bits).

---

## 6. Internetworking

**Internetworking** connects heterogeneous networks (e.g., Ethernet, Wi-Fi, WAN links) using **Routers** and **Gateways**.
- **Fragmentation**: When a packet exceeds a link's **MTU (Maximum Transmission Unit)**, the router splits it into smaller fragments using `Identification`, `MF` (More Fragments), and `Fragment Offset` fields; reassembly happens at the **final destination**.
- **Tunneling**: Connects two similar networks across an incompatible intermediate network by encapsulating the original packet inside the intermediate network's packet (e.g., IPv6-in-IPv4).

---

## 7. RTU Exam Important Questions (Unit 3)

1. Compare **Datagram** and **Virtual-Circuit** networks.
2. Explain **IPv4 Classful Addressing, CIDR**, and compare **IPv4 vs. IPv6**.
3. Explain **ARP** and **RARP** with packet flow.
4. Compare **Distance Vector (Bellman–Ford)** and **Link-State (Dijkstra / OSPF)** routing. Explain the **Count-to-Infinity** problem.
5. Explain **Reverse Path Forwarding (RPF)** for Broadcast and **Multicast Routing**.
6. Explain **Congestion Control** and **Traffic Shaping** (**Leaky Bucket vs. Token Bucket**).
