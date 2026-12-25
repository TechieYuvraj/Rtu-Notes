---
title: "Unit 4: Learning"
subject: "AI"
semester: 6
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (6IT4-05) Artificial Intelligence Unit 4 notes: Forms of Learning (Supervised, Unsupervised, Reinforcement), Decision Trees (ID3, Entropy, Information Gain), Support Vector Machines (SVM), Unsupervised Learning, Market Basket Analysis (Apriori), and Neural Networks."
topics:
  - "Forms of Learning & Learning Agents"
  - "Decision Trees (ID3, Entropy, Information Gain & Pruning)"
  - "Support Vector Machine (SVM & Kernel Trick)"
  - "Unsupervised Learning (Clustering)"
  - "Market Basket Analysis (Support, Confidence, Lift & Apriori)"
  - "Artificial Neural Networks (Perceptron, MLP & Backpropagation)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 4: Machine Learning in AI

> **RTU Syllabus (`6IT4-05: Artificial Intelligence` - SN 5, 07 Hours):**  
> *Learning: Overview of different forms of learning, Supervised base learning: Learning Decision Trees, SVM, Unsupervised based learning, Market Basket Analysis, Neural Networks.*

---

## 1. Overview of Different Forms of Learning

An agent is **learning** if it improves its performance on future tasks after making observations about the world.

### 1.1 Forms of Learning
| Paradigm | Feedback / Data | Goal | Typical Algorithms |
| :--- | :--- | :--- | :--- |
| **Supervised Learning** | Labeled pairs $(x_i, y_i)$ | Learn mapping $f: X \to Y$ (Classification / Regression) | Decision Trees, SVM, Naive Bayes, KNN |
| **Unsupervised Learning** | Unlabeled inputs $\{x_i\}$ | Discover hidden patterns, clusters, or associations | $k$-Means, Hierarchical Clustering, Apriori, PCA |
| **Semi-Supervised Learning** | Small labeled + large unlabeled set | Leverage unlabeled structure to improve prediction | Self-Training, Co-Training, Label Propagation |
| **Reinforcement Learning** | Scalar rewards / penalties | Learn optimal policy $\pi(s)$ maximizing cumulative reward | Q-Learning, SARSA, Policy Gradient |

---

## 2. Supervised Learning: Decision Trees

A **Decision Tree** is a flowchart-like tree structure used for classification and regression:
- **Internal Node:** Tests an attribute (e.g., `Outlook?`).
- **Branch:** Represents an outcome of the test (e.g., `Sunny`, `Rain`).
- **Leaf Node:** Assigns a class label (e.g., `Play = Yes` or `No`).

### 2.1 Splitting Criteria (ID3 Algorithm)
**ID3 (Iterative Dichotomiser 3)** greedily selects the attribute that maximizes **Information Gain** at each node:
1. **Entropy** of dataset $S$ with $c$ classes (measures impurity/disorder):
   $$H(S) = -\sum_{i=1}^{c} p_i \log_2 p_i$$
   *(If all samples belong to one class, $H(S) = 0$; for a 50-50 binary split, $H(S) = 1$.)*
2. **Information Gain** of attribute $A$:
   $$IG(S, A) = H(S) - \sum_{v \in \text{Values}(A)} \frac{|S_v|}{|S|} H(S_v)$$
*(Variants: **C4.5** uses **Gain Ratio** to avoid bias toward many-valued attributes; **CART** uses **Gini Impurity** $1 - \sum p_i^2$.)*

### 2.2 Worked Entropy & Information Gain Example
Suppose dataset $S$ has $14$ samples: $9$ `Yes` and $5$ `No`:
$$H(S) = -\frac{9}{14}\log_2\frac{9}{14} - \frac{5}{14}\log_2\frac{5}{14} \approx 0.940$$
Suppose splitting on `Humidity` produces:
- `High` (7 samples: 3 Yes, 4 No): $H(S_{\text{High}}) = -\frac{3}{7}\log_2\frac{3}{7} - \frac{4}{7}\log_2\frac{4}{7} \approx 0.985$
- `Normal` (7 samples: 6 Yes, 1 No): $H(S_{\text{Normal}}) = -\frac{6}{7}\log_2\frac{6}{7} - \frac{1}{7}\log_2\frac{1}{7} \approx 0.592$
$$IG(S, \text{Humidity}) = 0.940 - \left(\frac{7}{14}(0.985) + \frac{7}{14}(0.592)\right) = 0.151$$
The attribute with the highest $IG$ becomes the root/split node.

### 2.3 Overfitting & Pruning
Deep trees can memorize noise (**overfitting**). Mitigated by:
- **Pre-pruning:** Stop splitting early (max depth, min samples per leaf, min gain threshold).
- **Post-pruning:** Grow full tree, then replace subtrees with leaves if validation error improves.

---

## 3. Supervised Learning: Support Vector Machine (SVM)

An **SVM** is a discriminative classifier that finds the **optimal separating hyperplane** $w^T x + b = 0$ maximizing the **margin** (distance to the nearest training points of any class).

### 3.1 Margin & Support Vectors
- **Support Vectors:** Training points closest to the hyperplane (lying on $w^T x + b = \pm 1$). Removing non-support vectors does not change the boundary.
- **Hard-Margin SVM** (for linearly separable data):
  $$\min_{w, b} \frac{1}{2} \|w\|^2 \quad \text{subject to } y_i (w^T x_i + b) \ge 1, \; \forall i$$
  *(Maximizes margin $\frac{2}{\|w\|}$.)*
- **Soft-Margin SVM** (allows misclassifications via slack variables $\xi_i \ge 0$):
  $$\min_{w, b, \xi} \frac{1}{2} \|w\|^2 + C \sum_{i=1}^{n} \xi_i \quad \text{s.t. } y_i (w^T x_i + b) \ge 1 - \xi_i$$
  where $C$ controls the trade-off between margin width and training error.

### 3.2 The Kernel Trick (Non-Linear SVM)
When data is not linearly separable in input space, SVM maps inputs to a higher-dimensional feature space $\phi(x)$ using a **Kernel Function** $K(x_i, x_j) = \phi(x_i)^T \phi(x_j)$ without explicitly computing $\phi(x)$:
- **Linear:** $K(x_i, x_j) = x_i^T x_j$
- **Polynomial:** $K(x_i, x_j) = (\gamma x_i^T x_j + r)^d$
- **RBF / Gaussian:** $K(x_i, x_j) = \exp(-\gamma \|x_i - x_j\|^2)$

---

## 4. Unsupervised Learning

In **Unsupervised Learning**, no target labels $y$ are provided; the algorithm discovers inherent structure in $X$.

### 4.1 Clustering Algorithms
1. **$k$-Means Clustering:** Partitions $n$ points into $k$ clusters by minimizing within-cluster sum of squares:
   $$J = \sum_{j=1}^{k} \sum_{x_i \in C_j} \|x_i - \mu_j\|^2$$
   Iteratively assigns each point to the nearest centroid $\mu_j$ and recomputes $\mu_j$ until convergence.
2. **Hierarchical Clustering (Agglomerative):** Starts with each point as its own cluster and merges the closest pair (single, complete, or average linkage) until a **dendrogram** is formed.
3. **DBSCAN:** Density-based clustering that discovers arbitrary-shaped clusters and marks sparse points as outliers.

---

## 5. Market Basket Analysis (Association Rule Mining)

**Market Basket Analysis** discovers co-occurrence relationships among items in large transactional datasets (e.g., supermarket receipts), expressed as **Association Rules** $X \implies Y$ ($X \cap Y = \emptyset$).

### 5.1 Key Metrics
Let $N$ be the total number of transactions:
1. **Support:** Fraction of transactions containing both $X$ and $Y$:
   $$\text{Support}(X \implies Y) = \frac{\text{count}(X \cup Y)}{N}$$
2. **Confidence:** Conditional probability that a transaction containing $X$ also contains $Y$:
   $$\text{Confidence}(X \implies Y) = \frac{\text{Support}(X \cup Y)}{\text{Support}(X)}$$
3. **Lift:** Measures how much more often $X$ and $Y$ occur together than expected if independent:
   $$\text{Lift}(X \implies Y) = \frac{\text{Confidence}(X \implies Y)}{\text{Support}(Y)}$$
   - $\text{Lift} > 1$: Positive association (buying $X$ increases likelihood of $Y$).
   - $\text{Lift} = 1$: Independent.
   - $\text{Lift} < 1$: Negative association.

### 5.2 Apriori Algorithm
Uses the **Apriori Property (Downward Closure):** *Every non-empty subset of a frequent itemset must also be frequent* (equivalently, if an itemset is infrequent, all its supersets are infrequent and can be pruned).
1. Scan database to find frequent 1-itemsets $L_1$ ($\text{Support} \ge \text{min\_sup}$).
2. Generate candidate $(k)$-itemsets $C_k$ from $L_{k-1}$ and prune candidates with infrequent $(k-1)$-subsets.
3. Count support of $C_k$ to obtain $L_k$; repeat until $L_k = \emptyset$.
4. Generate strong rules from frequent itemsets meeting $\text{Confidence} \ge \text{min\_conf}$.

**Example:** In 100 transactions, `{Bread, Milk}` appears 30 times, `{Bread}` appears 50 times, and `{Milk}` appears 40 times:
- $\text{Support}(\text{Bread} \implies \text{Milk}) = 30/100 = 0.30$
- $\text{Confidence}(\text{Bread} \implies \text{Milk}) = 0.30 / 0.50 = 0.60$ ($60\%$)
- $\text{Lift}(\text{Bread} \implies \text{Milk}) = 0.60 / 0.40 = 1.5 > 1$ (strong positive association).

---

## 6. Neural Networks

An **Artificial Neural Network (ANN)** is a network of interconnected processing units (neurons) modeled loosely on the human brain.

### 6.1 Single Neuron & Activation Functions
A neuron computes a weighted sum of inputs plus a bias and passes it through a non-linear **activation function $\phi$**:
$$z = \sum_{i=1}^{n} w_i x_i + b, \qquad a = \phi(z)$$
Common activations:
- **Step:** $1$ if $z \ge 0$ else $0$ (Perceptron)
- **Sigmoid:** $\sigma(z) = \frac{1}{1 + e^{-z}} \in (0, 1)$
- **Tanh:** $\tanh(z) \in (-1, 1)$
- **ReLU:** $\max(0, z)$ (most common in deep networks)

### 6.2 Perceptron & Multilayer Perceptron (MLP)
- **Perceptron:** Single-layer linear binary classifier updated via $w_i \leftarrow w_i + \eta(y - \hat{y})x_i$. Can solve `AND`/`OR`, but **cannot solve `XOR`** (non-linearly separable).
- **Multilayer Perceptron (MLP):** Adds one or more **hidden layers** with non-linear activations between input and output layers, enabling arbitrary non-linear decision boundaries (including `XOR`).

### 6.3 Backpropagation Training
1. **Forward Pass:** Compute activations layer-by-layer from input $x$ to output $\hat{y}$ and evaluate loss $L(y, \hat{y})$.
2. **Backward Pass:** Compute gradients $\frac{\partial L}{\partial W}$ and $\frac{\partial L}{\partial b}$ from output back to input using the **chain rule**.
3. **Update Weights:** $W \leftarrow W - \eta \frac{\partial L}{\partial W}$ (Gradient Descent).

---

## 7. RTU Exam Practice Questions

1. **Short Answer:** Compare Supervised, Unsupervised, Semi-Supervised, and Reinforcement Learning with one example each.
2. **Long Answer:** Explain the **ID3 Decision Tree** algorithm using Entropy and Information Gain. Compute Information Gain for a sample split.
3. **Long Answer:** Explain **Support Vector Machines (SVM)**, margin maximization, support vectors, soft-margin slack variables, and the **Kernel Trick**.
4. **Long Answer:** What is **Market Basket Analysis**? Define Support, Confidence, and Lift, and explain the **Apriori Algorithm** with an example.
5. **Medium Answer:** Explain **Perceptron**, **Multilayer Perceptron (MLP)**, and the **Backpropagation** algorithm. Why can a single-layer perceptron not solve XOR?
