---
title: "Unit 3: Technical Writing, Grammar & Editing"
subject: "TC"
semester: 4
year: 2
unitNumber: 3
description: "Complete RTU 4th Sem (4CS1-02) Technical Communication Unit 3 notes: Technical Writing Process, Forms of Discourse, Drafting & Revising, Grammar & Common Errors, Advanced Grammar, Editing Strategies, Official Notes, Letters, Emails, Resume, Job Application, and Minutes of Meetings."
topics:
  - "Technical Writing Process"
  - "Forms of Discourse"
  - "Grammar & Common Errors"
  - "Editing Strategies"
  - "Letters, Emails & Memos"
  - "Resume & Minutes of Meetings"
status: "published"
updatedAt: "2026-12-23"
---

## 1. The Technical Writing Process

Technical writing is a systematic, iterative workflow divided into five stages:

1. **Planning (Pre-Writing)**: Define the **purpose**, **target audience** (technical level, role), **scope**, and **document format**.
2. **Information Gathering**: Collect primary data (experiments, interviews) and secondary data (datasheets, standards, papers).
3. **Drafting**: Write the first complete version quickly, focusing on logical structure and completeness rather than sentence-level perfection.
4. **Revising & Editing**: Reorganize sections for flow, verify technical accuracy, tighten wordy sentences, and enforce consistent style.
5. **Proofreading & Publishing**: Perform a final pass for grammar, spelling, punctuation, units, and visual formatting before release.

---

## 2. Forms of Technical Discourse

**Discourse** refers to the mode of writing used to achieve a specific communicative goal:

| Form of Discourse | Purpose | Engineering Example |
| :--- | :--- | :--- |
| **Exposition** | Explains, defines, classifies, or compares ideas objectively | API documentation, technical definitions, comparison tables |
| **Description** | Details physical appearance (*Mechanism Description*) or sequence of operations (*Process Description*) | Hardware architecture overview, boot sequence |
| **Narration** | Presents events in chronological order | Incident / post-mortem report, project progress log |
| **Argumentation / Persuasion** | Convinces the reader using evidence, logic, and cost–benefit analysis | Project proposals, feasibility recommendations |

---

## 3. Writing, Drafting, and Revising

- **Drafting**: Start with a clear **outline** (`Introduction → Body → Conclusion`), use topic sentences at the start of every paragraph, and link ideas with **cohesive transitions** (*however, therefore, consequently, in contrast*).
- **Revising** happens *before* line-by-line editing:
  - *Macro-revision*: Does the document answer all reader questions? Are sections in logical order?
  - *Micro-revision*: Are paragraphs unified (one main idea each)? Are claims backed by numbers and examples?

---

## 4. Basics of Grammar & Common Errors

### Core Grammar Rules for Engineers
1. **Subject–Verb Agreement**: Singular subjects take singular verbs; collective or compound subjects follow strict agreement (*"The list of parameters **is** updated"*, not *"are"*).
2. **Tense Consistency**:
   - Use **Simple Present** for general facts, system behavior, and definitions (*"A compiler translates source code..."*).
   - Use **Simple Past** for completed experiments and past incidents (*"We tested 500 concurrent users..."*).
3. **Articles (`a`, `an`, `the`)**: Use `a`/`an` by *sound* (*"an SQL query"* / *"a URL"*), and `the` for specific, previously identified nouns.
4. **Pronoun–Antecedent Clarity**: Never start a sentence with an ambiguous *"This"* or *"It"*—specify the noun (*"This latency spike..."*).

### Common Errors in Writing and Speaking
| Incorrect Usage | Correct Usage | Reason |
| :--- | :--- | :--- |
| *"We will **discuss about** the DBMS."* | *"We will **discuss** the DBMS."* | `Discuss` is transitive (no `about`) |
| *"Please **return back** the hardware."* | *"Please **return** the hardware."* | `Back` is redundant with `return` |
| *"The update didn't **effect** performance."* | *"The update didn't **affect** performance."* | `Affect` = verb; `Effect` = noun |
| *"Each of the servers **have** 16 GB RAM."* | *"Each of the servers **has** 16 GB RAM."* | `Each` is singular |
| *"Walking into the lab, the server crashed."* | *"When I walked into the lab, the server crashed."* | Fixes **dangling modifier** |

---

## 5. Study of Advanced Grammar

1. **Active vs. Passive Voice**:
   - *Active*: `"The router drops malformed packets."` (Clear, direct, preferred in modern technical writing.)
   - *Passive*: `"Malformed packets are dropped by the router."` (Use when the actor is unknown or when emphasizing the receiver/process.)
2. **Parallelism**: Items in a series or list must share the same grammatical form:
   - *Wrong*: *"The script validates input, **parsing** JSON, and **to log** errors."*
   - *Right*: *"The script **validates** input, **parses** JSON, and **logs** errors."*
3. **Conditionals**: Zero/First conditionals for system rules (*"If the timeout exceeds 5s, the client retries."*).
4. **Coordination vs. Subordination**: Use coordination (`and`, `but`) for equal ideas, and subordination (`because`, `although`, `while`) to show cause, contrast, or priority.

---

## 6. Editing Strategies for Technical Style

Editing transforms a rough draft into crisp, professional communication:

1. **Eliminate Wordiness & Nominalizations**: Replace heavy noun phrases with strong verbs:
   - *"Make an evaluation of"* $\rightarrow$ *"Evaluate"*
   - *"In order to"* $\rightarrow$ *"To"*
   - *"Due to the fact that"* $\rightarrow$ *"Because"*
2. **Replace Vague Words with Metrics**: Change *"very fast"* or *"a lot of memory"* to *"15 ms response time"* or *"4 GB RAM"*.
3. **Check Sentence Length**: Break 40-word sentences into two crisp sentences (aim for 15–22 words on average).
4. **Three Levels of Editing**:
   - *Substantive Editing*: Structure, completeness, and technical logic.
   - *Copyediting*: Grammar, style, voice, and terminology consistency.
   - *Proofreading*: Typos, punctuation, numbering, and layout.

---

## 7. Workplace & Official Documents

### 1. Official Notes (Memos / Office Memoranda)
Used for **internal** communication within an organization (announcements, policy updates, reminders).
- **Header Fields**: `TO`, `FROM`, `DATE`, `SUBJECT`, followed by a concise body and action items.

### 2. Official / Business Letters
Used for **external** formal communication. **Full-Block Format** (all elements left-aligned) is the modern standard:
1. Sender's Address & Date
2. Inside Address (Recipient's Name, Designation, Organization)
3. Subject Line (brief, bold)
4. Salutation (*"Dear Dr. Mehta,"* or *"Dear Hiring Manager,"*)
5. Body (Opening purpose $\rightarrow$ Details $\rightarrow$ Action/Closing)
6. Complimentary Close (*"Sincerely,"*) & Signature Block

### 3. Professional E-mails
- **Subject Line**: Specific and actionable (e.g., `[4CS4-05] Request for Lab Reschedule – Batch A2`).
- **Body**: Keep under 150 words; use bullet points for multiple items; state the required action and deadline clearly.
- **Etiquette**: Use `CC` for people who need to stay informed, `BCC` for privacy in mass emails, and avoid `Reply All` unless everyone needs the response.

### 4. Resume and Job Application (Cover Letter)
- **Resume**: A 1–2 page summary of qualifications tailored to the job description:
  - *Header* (Name, Phone, Email, GitHub/LinkedIn)
  - *Career Objective / Summary* (2 lines)
  - *Education* (Degree, Institution, CGPA, Year)
  - *Technical Skills* (Languages, Frameworks, Tools)
  - *Projects & Internships* (Use **Action Verb + Task + Measurable Impact**, e.g., *"Built a REST API in Node.js reducing query latency by 35%."*)
  - *Achievements & Certifications*
- **Job Application (Cover Letter)**: Accompanies the resume; explains *why* you are applying, highlights 2–3 relevant projects/skills matching the role, and requests an interview.

### 5. Minutes of Meetings (MoM)
An official written record of discussions, decisions, and assigned tasks during a meeting:
1. **Meeting Title, Date, Time, and Venue/Link**
2. **Attendees** (Present & Apologies/Absent)
3. **Agenda Items & Key Discussions**
4. **Decisions Taken**
5. **Action Items Table**: Task | Owner | Deadline
6. **Next Meeting Date & Sign-off**

---

## 8. RTU Exam Important Questions (Unit 3)

1. Explain the five stages of the **Technical Writing Process**.
2. Discuss the four **Forms of Technical Discourse** with suitable engineering examples.
3. Identify common **grammatical errors** in technical writing and speaking (Subject–Verb agreement, dangling modifiers, redundancy) with examples.
4. Explain **Editing Strategies** to improve clarity, conciseness, and technical style.
5. Draft a formal **Business Letter** (Full-Block format) and a **Professional E-mail** for a workplace scenario.
6. Design a **Resume** and **Job Application (Cover Letter)** for a B.Tech CSE fresh graduate applying for a Software Engineer role.
7. What are **Minutes of Meetings (MoM)**? Write a sample MoM for a college technical fest or project review meeting.
