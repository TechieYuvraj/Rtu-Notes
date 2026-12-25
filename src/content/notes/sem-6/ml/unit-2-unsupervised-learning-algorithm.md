---
title: "Unit 2: Unsupervised learning algorithm"
subject: "ML"
semester: 6
year: 3
unitNumber: 2
description: "Complete RTU B.Tech (6IT4-02) Machine Learning Unit 2 notes: k-Means clustering, Hierarchical clustering (agglomerative, divisive, linkage, dendrogram), Probabilistic clustering & Gaussian Mixture Models (GMM with EM), Association Rule Mining, Apriori algorithm, and FP-Growth algorithm."
topics:
  - "k-Means Clustering & Elbow/Silhouette Methods"
  - "Hierarchical Clustering (Agglomerative, Divisive & Linkage)"
  - "Probabilistic Clustering & Gaussian Mixture Model (GMM / EM)"
  - "Association Rule Mining (Support, Confidence & Lift)"
  - "Apriori Algorithm (with Worked Example)"
  - "FP-Growth Algorithm (FP-Tree)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 2: Unsupervised learning algorithm

> **RTU Syllabus (`6IT4-02: Machine Learning` — SN 3, 08 Hours):**  
> *Unsupervised learning algorithm: Grouping unlabelled items using k-means clustering, Hierarchical Clustering, Probabilistic clustering, Association rule mining, Apriori Algorithm, f-p growth algorithm, Gaussian mixture model.*

---

## 1. $k$-Means Clustering

**Clustering** partitions unlabeled data into groups (**clusters**) such that points in the same cluster are highly similar and points in different clusters are dissimilar.

**$k$-Means** is a **centroid-based partitional clustering** algorithm that minimizes the **Within-Cluster Sum of Squares (WCSS / Inertia)**:

$$J = \sum_{j=1}^{k} \sum_{\mathbf{x}_i \in C_j} \|\mathbf{x}_i - \boldsymbol{\mu}_j\|^2$$

### Algorithm (Lloyd's)
1. Choose $k$ and initialize $k$ centroids $\boldsymbol{\mu}_1, \dots, \boldsymbol{\mu}_k$ (randomly or via **$k$-Means++**).
2. **Assignment Step:** Assign each point $\mathbf{x}_i$ to the nearest centroid:
   $$C_j = \left\{ \mathbf{x}_i : \|\mathbf{x}_i - \boldsymbol{\mu}_j\|^2 \le \|\mathbf{x}_i - \boldsymbol{\mu}_l\|^2 \;\forall l \right\}$$
3. **Update Step:** Recompute each centroid as the mean of points in its cluster:
   $$\boldsymbol{\mu}_j = \frac{1}{|C_j|} \sum_{\mathbf{x}_i \in C_j} \mathbf{x}_i$$
4. Repeat Steps 2–3 until centroids stop changing (or max iterations reached).

### Choosing $k$ & Limitations
- **Elbow Method:** Plot WCSS vs. $k$ and pick the "elbow" point where marginal gain drops sharply.
- **Silhouette Score:** $s(i) = \frac{b(i) - a(i)}{\max(a(i), b(i))} \in [-1, 1]$ (higher is better).
- **Limitations:** Must specify $k$ upfront; assumes spherical, equal-sized clusters; sensitive to outliers and initial centroids.

---

## 2. Hierarchical Clustering

Builds a tree-like hierarchy of clusters visualized as a **Dendrogram** (does *not* require specifying $k$ in advance):

1. **Agglomerative (Bottom-Up — AGNES):** Starts with each point as its own singleton cluster ($N$ clusters) and iteratively merges the two **closest clusters** until 1 cluster remains.
2. **Divisive (Top-Down — DIANA):** Starts with all points in 1 cluster and recursively splits into smaller clusters.

### Linkage Criteria (Distance Between Clusters $A$ and $B$)
- **Single Linkage (Minimum):** $d(A, B) = \min_{a\in A, b\in B} d(a, b)$ — can handle non-elliptical shapes, but suffers from **chaining effect** (noisy bridge merges two clusters).
- **Complete Linkage (Maximum):** $d(A, B) = \max_{a\in A, b\in B} d(a, b)$ — produces compact, spherical clusters; sensitive to outliers.
- **Average Linkage (UPGMA):** $d(A, B) = \frac{1}{|A||B|}\sum_{a\in A}\sum_{b\in B} d(a, b)$ — balanced compromise.
- **Ward's Method:** Merges the pair minimizing the increase in total **WCSS variance**.

---

## 3. Probabilistic Clustering & Gaussian Mixture Model (GMM)

Unlike $k$-Means (**hard clustering**: each point belongs to *exactly one* cluster), **Probabilistic Clustering** performs **soft clustering**, assigning each point $\mathbf{x}_n$ a **probability (responsibility)** of belonging to each cluster $k$.

### 3.1 Gaussian Mixture Model (GMM)
Models data as a weighted sum of $K$ multivariate Gaussian distributions:

$$p(\mathbf{x}) = \sum_{k=1}^{K} \pi_k \, \mathcal{N}(\mathbf{x} \mid \boldsymbol{\mu}_k, \boldsymbol{\Sigma}_k), \qquad \sum_{k=1}^{K} \pi_k = 1$$

where $\pi_k$ is the **mixing coefficient** (prior), $\boldsymbol{\mu}_k$ is the mean vector, and $\boldsymbol{\Sigma}_k$ is the covariance matrix (allowing **elliptical** clusters of arbitrary orientation/size!).

### 3.2 Expectation–Maximization (EM) Algorithm for GMM
Parameters $\{\pi_k, \boldsymbol{\mu}_k, \boldsymbol{\Sigma}_k\}$ are learned iteratively by maximizing log-likelihood:
1. **E-Step (Expectation):** Compute posterior **responsibility** $\gamma(z_{nk})$ of component $k$ for point $\mathbf{x}_n$:
   $$\gamma(z_{nk}) = \frac{\pi_k \, \mathcal{N}(\mathbf{x}_n \mid \boldsymbol{\mu}_k, \boldsymbol{\Sigma}_k)}{\sum_{j=1}^{K} \pi_j \, \mathcal{N}(\mathbf{x}_n \mid \boldsymbol{\mu}_j, \boldsymbol{\Sigma}_j)}$$
2. **M-Step (Maximization):** Update parameters using responsibilities ($N_k = \sum_{n=1}^{N} \gamma(z_{nk})$):
   $$\boldsymbol{\mu}_k^{\text{new}} = \frac{1}{N_k}\sum_{n=1}^{N} \gamma(z_{nk})\mathbf{x}_n, \qquad \boldsymbol{\Sigma}_k^{\text{new}} = \frac{1}{N_k}\sum_{n=1}^{N} \gamma(z_{nk})(\mathbf{x}_n - \boldsymbol{\mu}_k^{\text{new}})(\mathbf{x}_n - \boldsymbol{\mu}_k^{\text{new}})^T, \qquad \pi_k^{\text{new}} = \frac{N_k}{N}$$

---

## 4. Association Rule Mining

Discovers interesting co-occurrence relationships $X \implies Y$ ($X \cap Y = \emptyset$) in large transactional databases (e.g., Market Basket Analysis: $\{\text{Bread, Butter}\} \implies \{\text{Milk}\}$).

### Core Interestingness Metrics
1. **Support:** Fraction of transactions containing both $X$ and $Y$:
   $$\text{Support}(X \implies Y) = P(X \cup Y) = \frac{\text{count}(X \cup Y)}{|D|}$$
2. **Confidence:** Conditional probability that a transaction containing $X$ also contains $Y$:
   $$\text{Confidence}(X \implies Y) = P(Y \mid X) = \frac{\text{Support}(X \cup Y)}{\text{Support}(X)}$$
3. **Lift:** Measures how much more often $X$ and $Y$ occur together than expected if independent:
   $$\text{Lift}(X \implies Y) = \frac{\text{Confidence}(X \implies Y)}{\text{Support}(Y)} = \frac{P(X \cup Y)}{P(X)\,P(Y)}$$
   - $\text{Lift} > 1$: positive correlation | $\text{Lift} = 1$: independent | $\text{Lift} < 1$: negative correlation.

---

## 5. Apriori Algorithm

Finding all rules with $\text{Support} \ge \text{min\_sup}$ and $\text{Confidence} \ge \text{min\_conf}$ starts by finding all **Frequent Itemsets**.

### Apriori Property (Downward Closure)
> **Every non-empty subset of a frequent itemset must also be frequent.**  
> *(Equivalently, if an itemset is infrequent, all of its supersets are guaranteed to be infrequent and can be **pruned** immediately.)*

### Algorithm Steps
1. Scan database to find frequent $1$-itemsets $L_1$ ($\text{sup} \ge \text{min\_sup}$).
2. **Join Step:** Generate candidate $k$-itemsets $C_k$ by joining $L_{k-1} \bowtie L_{k-1}$.
3. **Prune Step:** Remove any candidate in $C_k$ that has an infrequent $(k-1)$-subset.
4. Scan database to count supports of $C_k$ and keep those $\ge \text{min\_sup}$ as $L_k$. Repeat until $L_k = \emptyset$.

### Worked Example
Transactions ($|D| = 4$, `min_sup = 2` [50%]): `T1:{A,B,C}`, `T2:{A,C}`, `T3:{A,D}`, `T4:{B,E,F}`.
- **$L_1$:** `{A}:3, {B}:2, {C}:2` (`D, E, F` have count 1 $\to$ pruned).
- **$C_2$:** `{A,B}, {A,C}, {B,C}`. Counts: `{A,B}:1, {A,C}:2, {B,C}:1` $\implies$ **$L_2 = \{\{A,C\}\}$**.
- **Rule from `{A, C}`:** `A -> C` has $\text{Conf} = 2/3 = 66.7\%$; `C -> A` has $\text{Conf} = 2/2 = 100\%$.

---

## 6. FP-Growth (Frequent Pattern Growth) Algorithm

Apriori's bottleneck is **multiple database scans** and generating **huge candidate sets $C_k$**. **FP-Growth** mines frequent itemsets **without candidate generation** using only **2 database scans**:

1. **Scan 1:** Find frequent $1$-items and sort them in **descending order of support** ($F$-list).
2. **Scan 2 (Build FP-Tree):** Filter and sort each transaction according to $F$-list, and insert into a prefix tree (**FP-Tree**) sharing common prefixes, with a **Header Table** linking identical items.
3. **Mining (Bottom-Up):** For each item in the Header Table (starting from lowest support), extract its **Conditional Pattern Base** (prefix paths), construct its **Conditional FP-Tree**, and recursively mine frequent patterns.

| Feature | Apriori | FP-Growth |
| :--- | :--- | :--- |
| **Candidate Generation** | Yes ($C_k$) — huge memory/CPU | **No** (pattern growth) |
| **Database Scans** | $k + 1$ scans | **Only 2 scans** |
| **Data Structure** | Flat hash/list of candidates | Compressed **FP-Tree** |
| **Speed** | Slower on dense/long patterns | **Much faster** |

---

## 7. Important RTU Exam Questions (Unit 2)

1. **Explain the $k$-Means clustering algorithm with its objective function, Elbow method, and limitations.**
2. **Compare Agglomerative and Divisive hierarchical clustering, and explain Single, Complete, and Average linkage.**
3. **What is a Gaussian Mixture Model (GMM)? Explain how the EM algorithm trains a GMM.**
4. **Define Support, Confidence, and Lift in Association Rule Mining. State the Apriori Property.**
5. **Trace the Apriori algorithm on a sample transactional dataset and compare it with FP-Growth.**
