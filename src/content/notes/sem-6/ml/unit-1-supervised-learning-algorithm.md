---
title: "Unit 1: Supervised learning algorithm"
subject: "ML"
semester: 6
year: 3
unitNumber: 1
description: "Complete RTU B.Tech (6IT4-02) Machine Learning Unit 1 notes: Types of learning & applications, Linear Regression, Logistic Regression, Naive Bayes classifier, Decision Trees (ID3/CART), k-Nearest Neighbors (k-NN), Support Vector Machine (SVM), and Random Forest."
topics:
  - "Introduction, Types of Learning & Applications"
  - "Linear Regression & Regularization"
  - "Logistic Regression"
  - "Naive Bayes Classifier"
  - "Decision Tree (Entropy, Information Gain & Gini)"
  - "k-Nearest Neighbors (k-NN)"
  - "Support Vector Machine (SVM) & Kernel Trick"
  - "Random Forest Algorithm"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 1: Supervised learning algorithm

> **RTU Syllabus (`6IT4-02: Machine Learning` — SN 1 & 2, 10 Hours):**  
> *Introduction: Objective, scope and outcome of the course. Supervised learning algorithm: Introduction, types of learning, application, Supervised learning: Linear Regression Model, Naive Bayes classifier, Decision Tree, K nearest neighbor, Logistic Regression, Support Vector Machine, Random forest algorithm.*

---

## 1. Introduction, Types of Learning & Applications

**Machine Learning (ML)** enables computers to learn patterns from data and improve performance ($P$) on a task ($T$) with experience ($E$) without being explicitly programmed (Tom Mitchell).

### 1.1 Types of Machine Learning
1. **Supervised Learning:** Learns a mapping $f: X \to Y$ from **labeled** training pairs $\{(\mathbf{x}_i, y_i)\}$.
   - *Regression:* Continuous target $y \in \mathbb{R}$ (house price prediction, temperature forecasting).
   - *Classification:* Discrete class label $y \in \{C_1, \dots, C_k\}$ (spam detection, medical diagnosis).
2. **Unsupervised Learning:** Discovers hidden structure in **unlabeled** data $\{x_i\}$ (k-means clustering, PCA, association rules).
3. **Semi-Supervised Learning:** Combines a small labeled dataset with a large unlabeled dataset.
4. **Reinforcement Learning (RL):** An agent learns an optimal policy by interacting with an environment and receiving scalar **rewards/penalties** (robotics, game playing, autonomous driving).

---

## 2. Linear Regression Model

Predicts a continuous output $y$ as a linear combination of input features $\mathbf{x} = [1, x_1, \dots, x_d]^T$:

$$\hat{y} = h_\theta(\mathbf{x}) = \theta_0 + \theta_1 x_1 + \dots + \theta_d x_d = \boldsymbol{\theta}^T \mathbf{x}$$

### 2.1 Cost Function & Optimization
Minimizes the **Mean Squared Error (MSE)** over $m$ training samples:

$$J(\boldsymbol{\theta}) = \frac{1}{2m} \sum_{i=1}^{m} \left( h_\theta(\mathbf{x}^{(i)}) - y^{(i)} \right)^2$$

1. **Gradient Descent (Iterative):**
   $$\theta_j := \theta_j - \alpha \frac{\partial J(\boldsymbol{\theta})}{\partial \theta_j} = \theta_j - \frac{\alpha}{m} \sum_{i=1}^{m} \left( h_\theta(\mathbf{x}^{(i)}) - y^{(i)} \right) x_j^{(i)}$$
2. **Normal Equation (Closed-Form):** $\boldsymbol{\theta} = (X^T X)^{-1} X^T \mathbf{y}$ ($O(d^3)$; best when $d$ is small).

### 2.2 Regularization (Preventing Overfitting)
- **Ridge Regression ($L_2$):** Adds $\lambda \sum \theta_j^2$ to $J(\theta)$ (shrinks weights smoothly).
- **Lasso Regression ($L_1$):** Adds $\lambda \sum |\theta_j|$ to $J(\theta)$ (produces sparse weights, performing feature selection).

---

## 3. Logistic Regression

Despite its name, **Logistic Regression** is a **binary classification** algorithm that outputs the probability $P(y = 1 \mid \mathbf{x}) \in (0, 1)$ by passing a linear score $z = \boldsymbol{\theta}^T \mathbf{x}$ through the **Sigmoid (Logistic) function**:

$$\hat{p} = \sigma(z) = \frac{1}{1 + e^{-z}}$$

- **Decision Rule:** Predict $\hat{y} = 1$ if $\hat{p} \ge 0.5$ (i.e., $\boldsymbol{\theta}^T \mathbf{x} \ge 0$), else $\hat{y} = 0$.
- **Loss Function (Binary Cross-Entropy / Log-Loss):**
  $$J(\boldsymbol{\theta}) = -\frac{1}{m} \sum_{i=1}^{m} \left[ y^{(i)} \log(\hat{p}^{(i)}) + (1 - y^{(i)}) \log(1 - \hat{p}^{(i)}) \right]$$
  *(Convex loss function, ensuring Gradient Descent finds the global minimum.)*

---

## 4. Naïve Bayes Classifier

A probabilistic classifier based on **Bayes' Theorem** with the **"naïve" assumption** that all features $x_1, \dots, x_n$ are **conditionally independent** given the class label $C_k$:

$$P(C_k \mid x_1, \dots, x_n) \propto P(C_k) \prod_{i=1}^{n} P(x_i \mid C_k)$$

Predicted class: $\hat{y} = \arg\max_{C_k} P(C_k) \prod_{i=1}^{n} P(x_i \mid C_k)$.

- **Laplace (Add-1) Smoothing:** Prevents zero probability when a feature value never appears with class $C_k$ in training data:
  $$P(x_i \mid C_k) = \frac{\text{count}(x_i, C_k) + 1}{\text{count}(C_k) + |V|}$$
- **Variants:** **Gaussian NB** (continuous features), **Multinomial NB** (text/word counts), **Bernoulli NB** (binary features).

---

## 5. Decision Tree

A tree-structured classifier where **internal nodes** test features, **branches** represent outcomes, and **leaf nodes** hold class labels (or values).

### Splitting Criteria
1. **Entropy ($H$)** (measures impurity/disorder in set $S$ with $c$ classes):
   $$H(S) = -\sum_{i=1}^{c} p_i \log_2 p_i$$
   *($H = 0$ if pure; $H = 1$ for 50–50 binary split.)*
2. **Information Gain ($IG$)** *(used in **ID3**)*: Reduction in entropy after splitting $S$ on attribute $A$:
   $$IG(S, A) = H(S) - \sum_{v \in \text{Values}(A)} \frac{|S_v|}{|S|} H(S_v)$$
3. **Gain Ratio** *(used in **C4.5**)*: Normalizes $IG$ by SplitInfo to avoid bias toward attributes with many distinct values.
4. **Gini Impurity** *(used in **CART**)*:
   $$\text{Gini}(S) = 1 - \sum_{i=1}^{c} p_i^2$$
- **Pruning:** Pre-pruning (`max_depth`, `min_samples_split`) or Post-pruning (cost-complexity pruning) prevents overfitting.

---

## 6. $k$-Nearest Neighbors ($k$-NN)

A **non-parametric, instance-based (lazy) learner**: it stores the training set and classifies a new query point $\mathbf{x}_q$ by finding the **$k$ closest training points** and taking a **majority vote** (or average for regression).

- **Distance Metrics:**
  - Euclidean ($p=2$): $\sqrt{\sum (x_i - y_i)^2}$
  - Manhattan ($p=1$): $\sum |x_i - y_i|$
- **Effect of $k$:**
  - *Small $k$ (e.g., $k=1$):* Complex boundary, sensitive to noise (**overfitting / high variance**).
  - *Large $k$:* Smooth boundary, may ignore local structure (**underfitting / high bias**). Use odd $k$ for binary classification to avoid ties.
- **Requirement:** Always **scale/normalize features** (Min-Max or Z-score) so large-scale features do not dominate distances.

---

## 7. Support Vector Machine (SVM)

**SVM** finds the optimal separating hyperplane $\mathbf{w}^T \mathbf{x} + b = 0$ that **maximizes the geometric margin** between two classes.

- **Support Vectors:** The training points closest to the hyperplane (the only points that determine $\mathbf{w}$ and $b$).
- **Margin Width:** $\frac{2}{\|\mathbf{w}\|}$. Maximizing margin $\iff$ minimizing $\frac{1}{2}\|\mathbf{w}\|^2$ subject to $y_i(\mathbf{w}^T\mathbf{x}_i + b) \ge 1$.
- **Soft-Margin SVM:** Introduces slack variables $\xi_i \ge 0$ and regularization parameter $C$ for overlapping/noisy data:
  $$\min_{\mathbf{w}, b, \xi} \frac{1}{2}\|\mathbf{w}\|^2 + C \sum_{i=1}^{m} \xi_i$$
- **Kernel Trick:** Maps non-linearly separable data into a higher-dimensional space implicitly via kernel $K(\mathbf{x}_i, \mathbf{x}_j) = \phi(\mathbf{x}_i)^T \phi(\mathbf{x}_j)$:
  - *Polynomial:* $(\gamma \mathbf{x}_i^T \mathbf{x}_j + r)^d$
  - *RBF (Gaussian):* $\exp\left(-\gamma \|\mathbf{x}_i - \mathbf{x}_j\|^2\right)$

---

## 8. Random Forest Algorithm

**Random Forest** is an **ensemble** of $B$ Decision Trees trained using **Bagging (Bootstrap Aggregating)** + **Feature Randomness**:

1. Draw $B$ **bootstrap samples** (random sampling with replacement) from the training set.
2. Grow an unpruned Decision Tree on each sample, but at every split, consider only a **random subset of $m \approx \sqrt{d}$ features** (decorrelates the trees!).
3. **Prediction:** Majority vote (classification) or average (regression) across all $B$ trees.

- **Out-of-Bag (OOB) Error:** The $\sim 36.8\%$ of samples left out of each bootstrap act as a built-in validation set!
- **Advantage:** Dramatically reduces the **variance (overfitting)** of individual Decision Trees while maintaining high accuracy.

---

## 9. Summary Comparison & Exam Questions

| Algorithm | Task | Parametric? | Sensitive to Scaling? | Key Strength |
| :--- | :--- | :---: | :---: | :--- |
| **Linear Regression** | Regression | Yes | Yes (GD) | Fast, interpretable baseline |
| **Logistic Regression** | Classification | Yes | Yes | Calibrated probabilities |
| **Naïve Bayes** | Classification | Yes | No | Fast on high-dim text/NLP |
| **Decision Tree** | Both | No | **No** | Human-readable rules |
| **$k$-NN** | Both | No | **Yes** | Zero training time |
| **SVM** | Both | Yes | **Yes** | Strong in high dimensions + kernels |
| **Random Forest** | Both | No | **No** | Robust, low variance, high accuracy |

### Important RTU Exam Questions (Unit 1)
1. **Compare Supervised, Unsupervised, and Reinforcement Learning with real-world applications.**
2. **Derive the Normal Equation and Gradient Descent update rule for Linear Regression.**
3. **Explain the Naïve Bayes classifier with Bayes' Theorem and Laplace smoothing.**
4. **Explain ID3 Decision Tree construction using Entropy and Information Gain.**
5. **Explain Support Vector Machines (SVM), margin maximization, soft margin, and the Kernel Trick.**
6. **Explain the Random Forest algorithm and how Bagging + feature subsampling prevent overfitting.**
