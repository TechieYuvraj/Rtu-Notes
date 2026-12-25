---
title: "Unit 3: Introduction to Statistical Learning Theory"
subject: "ML"
semester: 6
year: 3
unitNumber: 3
description: "Complete RTU B.Tech (6IT4-02) Machine Learning Unit 3 notes: Statistical Learning Theory (ERM, SRM, VC dimension, Bias-Variance tradeoff), Feature Extraction (PCA & SVD), Feature Selection (ranking, subset, filter, wrapper, embedded), and Model Evaluation & Selection (Cross-validation, Confusion Matrix, ROC-AUC, AIC/BIC)."
topics:
  - "Statistical Learning Theory (ERM, SRM, VC Dimension & Bias-Variance)"
  - "Feature Extraction: Principal Component Analysis (PCA)"
  - "Singular Value Decomposition (SVD)"
  - "Feature Selection: Ranking, Subset, Filter, Wrapper & Embedded"
  - "Evaluating ML Algorithms (Classification & Regression Metrics)"
  - "Model Selection & Cross-Validation"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 3: Introduction to Statistical Learning Theory

> **RTU Syllabus (`6IT4-02: Machine Learning` — SN 4, 08 Hours):**  
> *Introduction to Statistical Learning Theory, Feature extraction – Principal component analysis, Singular value decomposition. Feature selection – feature ranking and subset selection, filter, wrapper and embedded methods, Evaluating Machine Learning algorithms and Model Selection.*

---

## 1. Statistical Learning Theory (SLT)

**Statistical Learning Theory** (Vapnik & Chervonenkis) provides the mathematical foundation for why learning from finite training data generalizes to unseen test data.

### 1.1 ERM vs. SRM
- **Empirical Risk Minimization (ERM):** Chooses hypothesis $h \in \mathcal{H}$ that minimizes **training error** $R_{\text{emp}}(h) = \frac{1}{m}\sum_{i=1}^m L(h(\mathbf{x}_i), y_i)$. Minimizing training error alone can cause **overfitting**.
- **Structural Risk Minimization (SRM):** Minimizes training error **plus a capacity/complexity penalty** (basis of **SVM** and Regularization):
  $$R_{\text{true}}(h) \le R_{\text{emp}}(h) + \text{Complexity Penalty}(h_{\text{VC}}, m)$$

### 1.2 VC Dimension & PAC Learning
- **Shattering:** A hypothesis class $\mathcal{H}$ **shatters** a set of $N$ points if it can realize **all $2^N$ possible binary labelings** of those points.
- **VC (Vapnik–Chervonenkis) Dimension:** The size $d_{\text{VC}}$ of the **largest set of points** that $\mathcal{H}$ can shatter.
  - *Example:* A linear hyperplane in $\mathbb{R}^d$ has **$d_{\text{VC}} = d + 1$** (e.g., a 2D line can shatter $3$ non-collinear points, but not $4$).
- **PAC (Probably Approximately Correct) Learning:** A concept is PAC-learnable if, with high probability ($1 - \delta$), a learner outputs a hypothesis with low generalization error ($\le \epsilon$) using polynomial samples in $(1/\epsilon, 1/\delta, d_{\text{VC}})$.

### 1.3 Bias–Variance Trade-Off
Expected squared prediction error decomposes into three terms:
$$\mathbb{E}\left[(y - \hat{f}(\mathbf{x}))^2\right] = \text{Bias}[\hat{f}(\mathbf{x})]^2 + \text{Var}[\hat{f}(\mathbf{x})] + \sigma^2$$
- **High Bias (Underfitting):** Model is too simple (misses true pattern).
- **High Variance (Overfitting):** Model is too complex (fits training noise; fails on test data).
- **$\sigma^2$:** Irreducible noise in the data.

---

## 2. Feature Extraction: PCA & SVD

**Feature Extraction** transforms high-dimensional original features into a **new, smaller set of derived features** (reducing the Curse of Dimensionality).

### 2.1 Principal Component Analysis (PCA)
**PCA** is an unsupervised linear orthogonal transformation that projects $d$-dimensional data onto $k < d$ orthogonal axes (**Principal Components**) that **capture maximum variance** (equivalently minimizing reconstruction MSE).

#### Step-by-Step PCA Algorithm
1. **Standardize / Mean-Center Data:** Subtract mean $\bar{\mathbf{x}}$ from each feature so $\tilde{X}$ has zero mean.
2. **Compute Covariance Matrix ($\Sigma \in \mathbb{R}^{d \times d}$):**
   $$\Sigma = \frac{1}{m} \tilde{X}^T \tilde{X}$$
3. **Eigen-Decomposition:** Solve $\Sigma \mathbf{v}_i = \lambda_i \mathbf{v}_i$ for eigenvalues $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_d$ and orthonormal eigenvectors $\mathbf{v}_1, \dots, \mathbf{v}_d$.
4. **Select Top-$k$ Components:** Form projection matrix $W_k = [\mathbf{v}_1, \dots, \mathbf{v}_k]$ using **Explained Variance Ratio**:
   $$\frac{\sum_{i=1}^{k} \lambda_i}{\sum_{i=1}^{d} \lambda_i} \ge 0.95 \text{ (e.g., 95\% variance retained)}$$
5. **Project Data:** $Z = \tilde{X} W_k \in \mathbb{R}^{m \times k}$.

### 2.2 Singular Value Decomposition (SVD)
Any real matrix $A \in \mathbb{R}^{m \times n}$ (even non-square) can be factored as:

$$A = U \Sigma V^T$$

where:
- $U \in \mathbb{R}^{m \times m}$: Orthogonal matrix of **left singular vectors** (eigenvectors of $AA^T$).
- $\Sigma \in \mathbb{R}^{m \times n}$: Diagonal matrix of non-negative **singular values** $\sigma_1 \ge \sigma_2 \ge \dots \ge 0$.
- $V^T \in \mathbb{R}^{n \times n}$: Orthogonal matrix of **right singular vectors** (eigenvectors of $A^T A$).

- **Connection to PCA:** For mean-centered data $\tilde{X} = U \Sigma V^T$, the columns of **$V$** are *identical* to the principal component eigenvectors of $\tilde{X}^T \tilde{X}$, and $\lambda_i = \sigma_i^2 / m$—so **SVD computes PCA numerically without explicitly forming $\tilde{X}^T\tilde{X}$**!
- **Truncated SVD:** Keeps only the top $k$ singular values ($A_k = U_k \Sigma_k V_k^T$) for compression, denoising, and Latent Semantic Analysis (LSA).

---

## 3. Feature Selection

Unlike feature extraction, **Feature Selection** selects a **subset of the original features** without transforming them (preserving interpretability).

### 3.1 Feature Ranking vs. Subset Selection
- **Feature Ranking:** Scores each feature *individually* (e.g., Mutual Information, Chi-Square, ANOVA $F$-test) and picks top-$k$; fast, but ignores feature redundancies.
- **Subset Selection:** Evaluates *combinations* of features (Best Subset, **Forward Stepwise Selection**, **Backward Elimination**).

### 3.2 Filter, Wrapper & Embedded Methods

| Method | How It Works | Examples | Pros & Cons |
| :--- | :--- | :--- | :--- |
| **Filter** | Ranks features using statistical scores **independent** of any ML model | Pearson Correlation, Chi-Square ($\chi^2$), Mutual Information, Variance Threshold | **Fastest**, model-agnostic; ignores feature interactions |
| **Wrapper** | Trains and evaluates an actual ML model on candidate subsets | **RFE** (Recursive Feature Elimination), Forward/Backward Selection | **Highest accuracy**; very slow, high overfitting risk |
| **Embedded** | Performs feature selection **during model training** | **Lasso ($L_1$)**, Decision Tree / Random Forest **Feature Importance** | Good accuracy–speed balance; model-specific |

---

## 4. Evaluating Machine Learning Algorithms & Model Selection

### 4.1 Cross-Validation
- **Train / Validation / Test Split:** Train fits parameters; Validation tunes hyperparameters; Test evaluates final unseen performance.
- **$k$-Fold Cross-Validation:** Splits data into $k$ equal folds (typically $k = 5$ or $10$); trains on $k-1$ folds and validates on the remaining fold, averaging scores across all $k$ runs (**Stratified $k$-Fold** preserves class proportions).
- **LOOCV (Leave-One-Out CV):** $k = m$ (low bias, high compute cost).

### 4.2 Evaluation Metrics

#### Classification (from Confusion Matrix: `TP, TN, FP, FN`)
- **Accuracy:** $\frac{TP + TN}{TP + TN + FP + FN}$ *(misleading on imbalanced datasets!)*
- **Precision:** $\frac{TP}{TP + FP}$ (minimizes False Positives — e.g., spam filter)
- **Recall (Sensitivity):** $\frac{TP}{TP + FN}$ (minimizes False Negatives — e.g., cancer screening)
- **$F_1$-Score:** Harmonic mean of Precision and Recall:
  $$F_1 = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}$$
- **ROC Curve & AUC:** Plots **True Positive Rate (Recall)** vs. **False Positive Rate ($FP/(FP+TN)$)** across all thresholds; **$\text{AUC} \in [0.5, 1.0]$** measures overall ranking quality.

#### Regression
- **MAE:** $\frac{1}{m}\sum |y_i - \hat{y}_i|$ | **MSE / RMSE:** $\sqrt{\frac{1}{m}\sum (y_i - \hat{y}_i)^2}$
- **$R^2$ (Coefficient of Determination):** $1 - \frac{\sum (y_i - \hat{y}_i)^2}{\sum (y_i - \bar{y})^2}$ (proportion of variance explained).

### 4.3 Model Selection
- **Hyperparameter Tuning:** **Grid Search** (exhaustive) vs. **Random Search** (samples combinations, faster in high dimensions).
- **Information Criteria:** **AIC** ($2k - 2\ln\hat{L}$) and **BIC** ($k\ln m - 2\ln\hat{L}$) balance goodness-of-fit against model complexity $k$.

---

## 5. Important RTU Exam Questions (Unit 3)

1. **Explain ERM vs. SRM, VC Dimension, and the Bias–Variance Trade-Off.**
2. **Derive and explain the steps of Principal Component Analysis (PCA). How is SVD related to PCA?**
3. **Compare Filter, Wrapper, and Embedded feature selection methods with examples.**
4. **Define Precision, Recall, $F_1$-Score, ROC-AUC, and $R^2$. Why is Accuracy insufficient for imbalanced datasets?**
5. **Explain $k$-Fold Cross-Validation and Model Selection using AIC/BIC and hyperparameter search.**
