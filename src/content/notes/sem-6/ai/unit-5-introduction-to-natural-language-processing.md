---
title: "Unit 5: Introduction to Natural Language Processing"
subject: "AI"
semester: 6
year: 3
unitNumber: 5
description: "Complete RTU B.Tech (6IT4-05) Artificial Intelligence Unit 5 notes: Natural Language Processing (Phases, Ambiguity & Issues), Expert Systems (Architecture, Inference Engine, MYCIN), and Robotics (Sensors, Actuators, Kinematics, SLAM, Path Planning, Control Architectures)."
topics:
  - "Introduction to NLP (NLU, NLG & 5 Phases)"
  - "Issues & Challenges in NLP (Ambiguity, Context & Coreference)"
  - "Expert Systems (Architecture, Inference & Applications)"
  - "Robotics (Components, Kinematics, SLAM & Path Planning)"
  - "Robot Control Architectures (Deliberative, Reactive, Hybrid)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 5: Natural Language Processing, Expert Systems & Robotics

> **RTU Syllabus (`6IT4-05: Artificial Intelligence` - SN 6, 05 Hours):**  
> *Introduction to Natural Language Processing: Different issue involved in NLP, Expert System, Robotics.*

---

## 1. Introduction to Natural Language Processing (NLP)

**Natural Language Processing (NLP)** is the branch of AI concerned with enabling computers to understand, interpret, and generate human languages (text and speech).

- **Natural Language Understanding (NLU):** Mapping natural language input into structured, machine-understandable meaning (handling ambiguity and context).
- **Natural Language Generation (NLG):** Producing coherent, grammatically correct human language from structured data or internal representations.

### 1.1 Five Phases of NLP
1. **Lexical & Morphological Analysis:** Breaks text into tokens (words/sentences) and analyzes word structure (root words, prefixes, suffixes via **stemming** and **lemmatization**).
2. **Syntactic Analysis (Parsing):** Checks grammatical structure using Context-Free Grammars (CFGs) and Part-of-Speech (POS) tagging, building a **parse tree**.
3. **Semantic Analysis:** Extracts literal meaning of words and sentences (checking semantic validity, e.g., *"Colorless green ideas sleep furiously"* is syntactically valid but semantically nonsensical).
4. **Discourse Integration:** Resolves meaning across multiple sentences (e.g., **anaphora/coreference resolution**: *"Ravi bought a car. **He** drives **it** daily."*).
5. **Pragmatic Analysis:** Interprets intended meaning based on real-world context, speaker intent, tone, and idioms (e.g., *"Can you pass the salt?"* is a request, not a yes/no question about physical ability).

### 1.2 Different Issues Involved in NLP
1. **Ambiguity (The Central Challenge):**
   - **Lexical Ambiguity:** One word has multiple meanings (e.g., *"bank"* = river bank vs. financial bank; solved by **Word Sense Disambiguation**).
   - **Syntactic (Structural) Ambiguity:** One sentence has multiple valid parse trees (e.g., *"I saw the man with the telescope"* — who has the telescope?).
   - **Semantic Ambiguity:** Multiple interpretations of a phrase (e.g., *"Visiting relatives can be boring"*).
   - **Pragmatic Ambiguity:** Context-dependent intent (sarcasm, irony, indirect speech acts).
2. **Coreference & Anaphora Resolution:** Linking pronouns (`he`, `they`, `it`) to the correct entities.
3. **Idioms, Slang & Figurative Language:** Non-literal expressions (*"kick the bucket"*, *"break a leg"*).
4. **Contextual & World Knowledge:** Understanding implicit facts not stated in the text.
5. **Informal Text & Noise:** Spelling errors, abbreviations, code-mixing (e.g., Hinglish), emojis.
6. **Low-Resource Languages:** Lack of large annotated corpora for regional/less-digitized languages.

### 1.3 Key Representations & Applications
- **Representations:** Bag-of-Words (BoW), TF-IDF, Dense Word Embeddings (**Word2Vec**, **GloVe**), Contextual Transformers (**BERT**, **GPT**).
- **Applications:** Machine Translation, Sentiment Analysis, Chatbots/Virtual Assistants, Question Answering, Text Summarization, Speech Recognition.

---

## 2. Expert Systems

An **Expert System (ES)** is an AI program that emulates the decision-making ability of a human domain expert using a structured **Knowledge Base** and an **Inference Engine**.

**Classic Examples:**
- **MYCIN** (medical diagnosis of blood infections and antibiotic recommendation)
- **DENDRAL** (identifying chemical molecular structures from mass spectrometry)
- **PROSPECTOR** (mineral exploration)
- **XCON / R1** (configuring VAX computer systems)

### 2.1 Architecture of an Expert System
```
  [Domain Expert] ──► [Knowledge Acquisition] ──► [Knowledge Base (Facts + Rules)]
                                                            │
                                                            ▼
  [User] ◄──► [User Interface] ◄──► [Inference Engine] ◄──► [Working Memory]
                     ▲                      │
                     └── [Explanation Facility]
```

**Core Components:**
1. **Knowledge Base (KB):** Stores domain-specific knowledge as **facts** and **production rules** (`IF <condition> THEN <action/conclusion>`).
2. **Inference Engine:** Applies logical rules to the KB and **Working Memory** (current case facts) to deduce conclusions:
   - **Forward Chaining (Data-Driven):** Starts from known symptoms/facts and fires rules to reach a diagnosis.
   - **Backward Chaining (Goal-Driven):** Starts from a hypothesis/goal and works backward to verify required evidence (used in MYCIN).
3. **Working Memory:** Temporary storage holding facts/observations about the current problem.
4. **Explanation Facility:** Answers user questions like **`WHY`** (why is the system asking for this input?) and **`HOW`** (how did it reach this conclusion?).
5. **Knowledge Acquisition Module:** Helps a **Knowledge Engineer** extract, encode, and update rules from human experts.
6. **User Interface:** Natural or menu-driven interface for non-expert users.

*(Uncertain knowledge in rule-based ES is often handled using **Certainty Factors (CF)** in $[-1, +1]$ or fuzzy logic.)*

### 2.2 Advantages & Limitations of Expert Systems
- **Advantages:** 24/7 availability, consistent & reproducible decisions, preserves scarce human expertise, explains reasoning.
- **Limitations:** **Knowledge acquisition bottleneck** (hard to extract tacit knowledge from experts), **brittleness** (fails outside narrow domain), lacks common sense and autonomous learning.

---

## 3. Robotics

**Robotics** integrates AI perception, planning, and control with physical hardware to build **intelligent physical agents (robots)** that interact with the real world.

### 3.1 Core Components of a Robot
1. **Sensors (Perception):**
   - *Exteroceptive (external world):* Cameras (vision), LiDAR, Radar, Ultrasonic/Sonar, Infrared, Tactile/Force sensors.
   - *Proprioceptive (internal state):* Wheel encoders, Inertial Measurement Units (IMU — gyroscope/accelerometer), joint angle sensors.
2. **Actuators & Effectors (Action):**
   - *Actuators:* Electric motors (DC, servo, stepper), hydraulic cylinders, pneumatic actuators.
   - *Effectors:* Wheels, legs, robotic arms/manipulators, grippers (end-effectors).
3. **Controller / Compute:** Embedded processors/GPUs running perception, planning, and control loops.
4. **Power Supply:** Batteries, tethered AC/DC, solar.

### 3.2 Kinematics & Degrees of Freedom (DOF)
- **Degrees of Freedom (DOF):** Number of independent joints/axes of motion a robot possesses (e.g., 6 DOF is needed to place an end-effector at any 3D position and orientation).
- **Forward Kinematics:** Given joint angles $(\theta_1, \dots, \theta_n)$, compute the end-effector's 3D pose $(x, y, z, \text{orientation})$.
- **Inverse Kinematics (IK):** Given a desired target pose $(x, y, z)$, compute the required joint angles $(\theta_1, \dots, \theta_n)$ (harder, may have multiple or no solutions).

### 3.3 Localization, Mapping & Path Planning
- **SLAM (Simultaneous Localization and Mapping):** Enabling a mobile robot in an unknown environment to build a map while simultaneously tracking its own position on that map using noisy sensor data.
- **Path / Motion Planning:** Finding a collision-free trajectory from start to goal in **Configuration Space (C-Space)**:
  - Graph-based: **A\***, **Dijkstra** on grid/visibility graphs.
  - Sampling-based: **RRT (Rapidly-exploring Random Trees)**, **PRM (Probabilistic Roadmap)** for high-DOF arms.
  - Reactive: **Artificial Potential Fields** (attractive goal, repulsive obstacles).

### 3.4 Robot Control Architectures
| Architecture | Paradigm | Strengths | Weaknesses |
| :--- | :--- | :--- | :--- |
| **Deliberative (Sense-Plan-Act)** | Builds world model, plans optimal path, then acts | Optimal, handles complex goals | Slow in dynamic environments |
| **Reactive (Behavior-Based / Subsumption)** | Direct sensor-to-action rules (Brooks) | Very fast real-time obstacle avoidance | No long-term planning / memory |
| **Hybrid (Three-Layer)** | Reactive layer (fast reflexes) + Executive + Deliberative planner | Best of both worlds (used in autonomous cars) | Higher integration complexity |

### 3.5 Applications of Robotics
- **Industrial:** Welding, painting, assembly, warehouse logistics (AGVs).
- **Healthcare:** Surgical robots (da Vinci), rehabilitation exoskeletons.
- **Autonomous Vehicles & Drones:** Self-driving cars, agricultural & rescue drones.
- **Space & Defense:** Planetary rovers (e.g., Mars Perseverance), bomb disposal.

---

## 4. RTU Exam Practice Questions

1. **Long Answer:** Define **Natural Language Processing (NLP)** and explain its **five phases** (Lexical, Syntactic, Semantic, Discourse, Pragmatic) with examples.
2. **Medium Answer:** Discuss the **different issues and challenges involved in NLP**, focusing on Lexical, Syntactic, Semantic, and Pragmatic ambiguity.
3. **Long Answer:** Draw and explain the **architecture of an Expert System**. Differentiate between Forward Chaining and Backward Chaining, and explain the role of the Explanation Facility.
4. **Short Answer:** What are the advantages and limitations of Expert Systems? Name two classic Expert Systems.
5. **Long Answer:** Explain **Robotics** in AI: core components (sensors & actuators), Forward vs. Inverse Kinematics, **SLAM**, and Deliberative vs. Reactive vs. Hybrid control architectures.
