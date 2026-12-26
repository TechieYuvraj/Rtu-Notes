---
title: "Solved PYQs"
subject: "ML"
semester: 6
year: 3
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Machine Learning (RTU Semester 6 — 6AID4-02 / 6CAI4-02, Code 6E7102) for April/May 2026, May 2025, and 2024."
topics:
  - "Supervised Learning (Linear Regression, Naive Bayes, Decision Trees, KNN, SVM, Random Forest)"
  - "Unsupervised Learning (K-Means, Hierarchical Clustering, GMM) & Association Rules (Apriori, FP-Growth)"
  - "Feature Selection, PCA, SVD & Model Evaluation (Cross-Validation, Confusion Matrix)"
  - "Neural Networks (Perceptron, MLP, Backpropagation) & Deep Learning"
  - "Reinforcement Learning (MDP, MRP, Bellman Equation, Monte Carlo, Policy/Value Iteration, Q-Learning, SARSA)"
  - "Recommender Systems (Content-Based, Collaborative Filtering, Hybrid ANN)"
status: "published"
updatedAt: "2026-12-26"
---

This page contains complete, exam-ready solutions to **RTU B.Tech. Semester 6 Machine Learning** (`6AID4-02` / `6CAI4-02`, Paper Code `6E7102`) Previous Year Question Papers, arranged in **descending order of examination date**.

---

## Paper 1: B.Tech. VI-Sem. (Main/Back) Examination, April/May 2026 (`6E7102`)

- **Course / Subject:** `6AID4-02` Machine Learning (`CS, IT, AID, CAI, CDS, CCS, CIT, CSD, CSR`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 Explain the role of labeled data in supervised learning.
**Answer:**  
In supervised learning, **labeled data** provides input–output pairs $(x_i, y_i)$ that act as ground-truth supervision, enabling the model to learn a mapping $f(x) \to y$ by minimizing prediction error against known targets.

---

#### Q.2 How does K-Means assign a data point to a cluster?
**Answer:**  
K-Means computes the **Euclidean distance** between a data point $x_i$ and each of the $K$ cluster centroids $\mu_j$, and assigns $x_i$ to the cluster with the **nearest centroid** ($\arg\min_j \|x_i - \mu_j\|^2$).

---

#### Q.3 Give one application of Apriori algorithm.
**Answer:**  
**Market Basket Analysis** in retail/e-commerce—discovering frequent itemsets and association rules (e.g., $\{\text{Bread, Butter}\} \Rightarrow \{\text{Milk}\}$) for product placement and cross-selling.

---

#### Q.4 Compare wrapper and embedded methods.
**Answer:**
- **Wrapper Methods:** Evaluate feature subsets by repeatedly training/testing an external ML model (e.g., RFE, Forward Selection); high accuracy, computationally expensive.
- **Embedded Methods:** Perform feature selection *inside* model training itself (e.g., Lasso $L_1$, Decision Tree splits); faster and less prone to overfitting.

---

#### Q.5 Mention one application of Singular Value Decomposition (SVD).
**Answer:**  
**Recommender Systems (Collaborative Filtering)**—decomposing sparse user–item rating matrices into low-rank latent factors to predict missing user ratings (also used in dimensionality reduction and image compression).

---

#### Q.6 Why is margin maximization important in Support Vector Machine (SVM)?
**Answer:**  
Maximizing the **margin** (distance between the separating hyperplane and nearest support vectors) reduces generalization error and overfitting, making the classifier more robust to unseen test noise.

---

#### Q.7 Give an example of MDP in real life.
**Answer:**  
**Autonomous Robot / Self-Driving Car Navigation:** States = road positions/obstacles, Actions = steer/accelerate/brake, Transitions = movement probabilities, Rewards = $+10$ for reaching destination, $-100$ for collision.

---

#### Q.8 Why is Q-Learning considered model-free?
**Answer:**  
**Q-Learning** learns optimal action-values $Q(s, a)$ directly from sampled environment experience $(s, a, r, s')$ without needing or estimating transition probabilities $P(s' \mid s, a)$ or the reward model $R(s, a)$.

---

#### Q.9 Explain the activation function in perceptron.
**Answer:**  
An **activation function** (e.g., Step, Sigmoid, ReLU) takes the weighted sum $z = \sum w_i x_i + b$ and maps it to an output signal, introducing **non-linearity** and deciding whether the neuron fires.

---

#### Q.10 What is a neural network?
**Answer:**  
An **Artificial Neural Network (ANN)** is a computational model inspired by biological brains, consisting of interconnected layers of artificial neurons (input, hidden, output) with learnable weights that approximate complex non-linear functions.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Illustrate how Random Forest can be used for classification with a suitable example.
**Answer:**  
**Random Forest** is an ensemble **bagging** algorithm that builds many decorrelated Decision Trees on bootstrap samples of the dataset, considering only a random subset of features at each split, and predicts via **majority voting**.

*Example (Loan Approval):* Given applicant features (`Income, Credit Score, Age, Loan Amount`), Random Forest trains 100 trees on different random subsets of rows and features. For a new applicant, if 78 trees vote `Approve` and 22 vote `Reject`, the final prediction is **`Approve`**, drastically reducing variance compared to a single Decision Tree.

---

#### Q.2 Compare FP-Growth with Apriori in terms of efficiency and memory usage.
**Answer:**

| Feature | Apriori Algorithm | FP-Growth Algorithm |
| :--- | :--- | :--- |
| **Candidate Generation** | Generates huge candidate sets ($C_k$) at every level | **No candidate generation** |
| **Database Scans** | Scans the full database **$k+1$ times** | Scans the database only **2 times** |
| **Time Efficiency** | Slow on large/dense datasets due to candidate explosion | **Much faster** (orders of magnitude) |
| **Memory Usage** | High memory for storing large candidate itemsets | Compact **FP-Tree** compresses shared prefixes (though very large trees can exceed RAM) |

---

#### Q.3 Apply cross-validation techniques for selecting the best model.
**Answer:**  
**Cross-Validation (CV)** evaluates how well candidate models generalize to unseen data to select the best model/hyperparameters without leaking the test set:
1. **$k$-Fold CV:** Split training data into $k$ equal folds (e.g., $k=5$ or $10$). Train on $k-1$ folds and validate on the remaining fold, repeating $k$ times. Average the $k$ validation scores.
2. **Stratified $k$-Fold CV:** Preserves class proportions in each fold for imbalanced classification.
3. **Selection:** Compare mean CV accuracy/RMSE across candidate models (e.g., SVM vs. Random Forest vs. KNN) and choose the model with the highest mean CV score and lowest variance, then evaluate once on the held-out test set.

---

#### Q.4 Analyze the advantages and challenges of model-based Reinforcement Learning.
**Answer:**
- **Advantages:**
  1. **High Sample Efficiency:** Learns a transition/reward model $P(s'|s,a), R(s,a)$ and plans inside it (Dyna-Q, MCTS), requiring far fewer real-world interactions.
  2. **Safer Exploration:** Simulates risky actions internally before executing in physical environments.
- **Challenges:**
  1. **Model Bias / Compounding Errors:** Small inaccuracies in the learned transition model compound over long planning horizons, leading to suboptimal policies.
  2. **High Computational Cost:** Planning/rollouts at every step are slower at inference time than model-free lookup.

---

#### Q.5 Describe the backpropagation algorithm used in training neural networks.
**Answer:**  
**Backpropagation** trains Multi-Layer Perceptrons (MLPs) by computing gradients of the loss function $L$ with respect to every weight using the **chain rule**:
1. **Forward Pass:** Feed input $x$ through hidden layers ($a^{(l)} = \sigma(W^{(l)} a^{(l-1)} + b^{(l)})$) to compute output $\hat{y}$ and loss $L(y, \hat{y})$.
2. **Output Error:** Compute output gradient $\delta^{(L)} = \frac{\partial L}{\partial z^{(L)}}$.
3. **Backward Pass:** Propagate errors backward layer-by-layer:
   $$\delta^{(l)} = \big((W^{(l+1)})^T \delta^{(l+1)}\big) \odot \sigma'(z^{(l)})$$
4. **Weight Update (Gradient Descent):**
   $$W^{(l)} \leftarrow W^{(l)} - \eta\, \delta^{(l)} (a^{(l-1)})^T$$

---

#### Q.6 Explain the concept of Gaussian Mixture Models and probability distributions.
**Answer:**  
A **Gaussian Mixture Model (GMM)** is a probabilistic **soft-clustering** model that assumes data points are generated from a mixture of $K$ multivariate Gaussian distributions:
$$p(x) = \sum_{k=1}^K \pi_k \, \mathcal{N}(x \mid \mu_k, \Sigma_k)$$
where $\pi_k$ is the mixing weight ($\sum \pi_k = 1$), $\mu_k$ is the mean, and $\Sigma_k$ is the covariance matrix. Parameters are learned via the **Expectation–Maximization (EM)** algorithm, assigning each point a *probability* of belonging to each cluster (handling elliptical clusters better than K-Means).

---

#### Q.7 Explain the Bellman equation in the context of reinforcement learning.
**Answer:**  
The **Bellman Optimality Equation** expresses a recursive relationship between the value of a state $s$ and the values of its possible successor states $s'$:
$$V^*(s) = \max_a \left[ R(s, a) + \gamma \sum_{s'} P(s' \mid s, a) V^*(s') \right]$$
- $R(s, a)$: Immediate reward for taking action $a$ in state $s$.
- $\gamma \in [0, 1)$: Discount factor weighting future rewards.
- $P(s' \mid s, a)$: Transition probability to next state $s'$.  
It decomposes long-term optimal planning into immediate reward plus discounted future value, forming the foundation of Value Iteration and Q-Learning.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Explain the working principles of Naïve Bayes, Decision Tree, and K-Nearest Neighbour (KNN) algorithms with suitable diagrams.
**Answer:**
1. **Naïve Bayes:**  
   Applies **Bayes' Theorem** with the "naïve" assumption that features $x_1, \dots, x_n$ are conditionally independent given class $C_k$:
   $$P(C_k \mid x_1, \dots, x_n) \propto P(C_k) \prod_{i=1}^n P(x_i \mid C_k)$$
   Predicts the class with maximum posterior probability. Very fast, great for text/spam classification.

2. **Decision Tree (ID3 / CART):**  
   Builds a flowchart-like tree by recursively splitting data on the attribute with the highest **Information Gain** (or lowest **Gini Impurity**). Internal nodes test features, branches represent outcomes, and leaves hold class labels.

3. **K-Nearest Neighbour (KNN):**  
   A **lazy, non-parametric** learner. To classify a query $x_q$, it computes distances (Euclidean/Manhattan) to all training points, selects the $K$ closest neighbors, and assigns the **majority class**.

```text
  Decision Tree:       [Outlook?]          KNN:    o  o
                       /   |    \                   o [x_q] *   (K=3: 2 '*', 1 'o' -> '*')
                   Sunny Overcast Rain                 *   *
```

---

#### Q.2 Analyze differences in cluster formation, scalability, and interpretability (K-Means vs. Hierarchical vs. GMM).
**Answer:**

| Criterion | K-Means | Hierarchical Clustering | Gaussian Mixture Models (GMM) |
| :--- | :--- | :--- | :--- |
| **Cluster Formation** | Hard partitioning into $K$ spherical clusters around centroids | Builds nested tree (**dendrogram**) via bottom-up merging or top-down splitting | Soft probabilistic assignment using $K$ elliptical Gaussians (EM) |
| **Scalability** | **High** — $O(n \cdot K \cdot t)$ linear in $n$ | **Low** — $O(n^2 \log n)$ / $O(n^3)$, poor for huge $n$ | **Moderate** — $O(n \cdot K \cdot d^2 \cdot t)$ |
| **Interpretability** | High (clear centroids, requires specifying $K$) | **Very High** (dendrogram visualizes multi-scale hierarchy, no preset $K$) | Moderate (gives soft probabilities and covariance shapes) |

---

#### Q.3 Explain the concept of Singular Value Decomposition and its matrix factorization process: $A = U \Sigma V^T$.
**Answer:**  
**Singular Value Decomposition (SVD)** factorizes *any* real $m \times n$ matrix $A$ into three matrices:
$$A_{m \times n} = U_{m \times m} \, \Sigma_{m \times n} \, V^T_{n \times n}$$
1. **$U$ (Left Singular Vectors):** $m \times m$ orthogonal matrix ($U^T U = I$) whose columns are eigenvectors of $A A^T$.
2. **$\Sigma$ (Singular Values):** $m \times n$ diagonal matrix containing non-negative real singular values $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0$ ($\sigma_i = \sqrt{\lambda_i}$).
3. **$V^T$ (Right Singular Vectors):** $n \times n$ orthogonal matrix ($V^T V = I$) whose rows are eigenvectors of $A^T A$.

**Truncated SVD (Low-Rank Approximation):** Keeping only the top $k \ll r$ singular values ($A_k = U_k \Sigma_k V_k^T$) captures maximum variance while reducing noise and dimensionality.

---

#### Q.4 Compare convergence speed and computational complexity of policy iteration vs value iteration.
**Answer:**

| Feature | Policy Iteration | Value Iteration |
| :--- | :--- | :--- |
| **Steps per Iteration** | Two steps: (1) Exact **Policy Evaluation** (solving linear system $O(|S|^3)$) + (2) **Policy Improvement** ($O(|S|^2|A|)$) | Single step: Bellman optimality update ($O(|S|^2|A|)$) |
| **Iterations to Converge** | **Fewer iterations** (converges in finite, often very few steps) | **More iterations** (asymptotic convergence to $V^*$) |
| **Cost per Iteration** | **Higher** (due to policy evaluation) | **Lower** per sweep |
| **Best When** | State space $|S|$ is small-to-moderate | State space $|S|$ is large |

---

#### Q.5 Design an intelligent recommendation system combining content-based filtering with ANN.
**Answer:**  
A **Hybrid Content-Based + ANN Recommender** overcomes cold-start and linear-matching limits:
1. **Feature Extraction (Content Pipeline):** Extract item metadata (genres, TF-IDF/BERT text embeddings, tags) into item feature vectors $\mathbf{x}_i$, and user demographics/history into user profile vectors $\mathbf{u}_j$.
2. **Two-Tower / MLP Neural Architecture:**
   - Concatenate or feed $\mathbf{u}_j$ and $\mathbf{x}_i$ into a **Multi-Layer Perceptron (ANN)** with ReLU hidden layers and a Sigmoid/Linear output layer predicting rating $\hat{r}_{ji}$ or click probability.
3. **Training & Inference:** Train with MSE/Binary Cross-Entropy using Backpropagation + Adam. At inference time, score candidate items for user $j$ and return Top-$N$ recommendations, updating user embeddings continuously from new clicks/ratings.

---

## Paper 2: B.Tech. VI-Sem. (Main/Back) Exam., May 2025 (`6E7102`)

- **Course / Subject:** `6AID4-02` Machine Learning (`CS, IT, AID, CAI, CDS, CCS, CIT, CSD`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What is the significance of standard deviation in Machine Learning?
**Answer:**  
**Standard deviation** measures data spread around the mean; it is crucial for **feature scaling (standardization: $z = (x-\mu)/\sigma$)**, outlier detection, and assessing model variance across CV folds.

#### Q.2 Differentiate between overfitting and underfitting.
**Answer:**
- **Overfitting:** Model memorizes training noise (high variance); very low training error, high test error.
- **Underfitting:** Model is too simple to capture patterns (high bias); high training and test errors.

#### Q.3 What is Confusion matrix?
**Answer:**  
A $C \times C$ table summarizing classification predictions against actual labels (`TP, FP, TN, FN`), used to compute Accuracy, Precision, Recall, and F1-Score.

#### Q.4 What are the applications of Support Vector Machine (SVM)?
**Answer:**  
Text/spam categorization, face/image recognition, bioinformatics (gene classification), and handwriting recognition.

#### Q.5 What is the working principle of Naive Bayes Classifier?
**Answer:**  
Uses **Bayes' Theorem** assuming conditional independence among features given the class label to pick the class with highest posterior probability.

#### Q.6 What are the advantages and disadvantages of hierarchical clustering?
**Answer:**  
*Advantage:* No need to pre-specify $K$ and produces an interpretable dendrogram. *Disadvantage:* High time/space complexity $O(n^2)$–$O(n^3)$ and sensitive to noise/outliers.

#### Q.7 What is a dendrogram in hierarchical clustering?
**Answer:**  
A tree-like diagram recording the sequence of cluster merges or splits, where branch height represents the distance/dissimilarity between merged clusters.

#### Q.8 Calculate the variance and standard deviation of the data: `4, 2, 5, 8, 6`.
**Answer:**  
Mean $\bar{x} = \frac{4+2+5+8+6}{5} = \frac{25}{5} = 5$.  
Squared deviations: $(4-5)^2 + (2-5)^2 + (5-5)^2 + (8-5)^2 + (6-5)^2 = 1 + 9 + 0 + 9 + 1 = 20$.
- **Population Variance ($\sigma^2$):** $\frac{20}{5} = \mathbf{4}$, **SD ($\sigma$):** $\sqrt{4} = \mathbf{2.0}$.
- *(Sample Variance $s^2 = \frac{20}{4} = 5$, Sample SD $s = \sqrt{5} \approx 2.24$.)*

#### Q.9 What does Mean Squared Error (MSE) tell you?
**Answer:**  
**MSE** ($\frac{1}{n}\sum (y_i - \hat{y}_i)^2$) measures the average squared difference between predicted and actual values in regression, heavily penalizing large errors.

#### Q.10 Explain the straight line equation $y = mx + c$ with respect to Machine learning.
**Answer:**  
In **Simple Linear Regression**, $y = mx + c$ models the predicted target $\hat{y}$ from input feature $x$, where **$m$ (weight $w$)** is the slope/feature coefficient and **$c$ (bias $b$)** is the y-intercept learned by minimizing MSE.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 Explain the concept of deep learning in detail.
**Answer:**  
**Deep Learning** is a subfield of Machine Learning using **Deep Neural Networks** with multiple stacked hidden layers to automatically learn hierarchical feature representations directly from raw data (images, text, audio)—eliminating manual feature engineering. Key architectures include **CNNs** (spatial/vision), **RNNs/Transformers** (sequences/NLP), and **Autoencoders/GANs** (generative).

#### Q.2 What do you mean by reinforcement learning? Also explain model-based reinforcement learning.
**Answer:**  
**Reinforcement Learning (RL)** trains an **agent** to maximize cumulative discounted reward by interacting with an **environment** via trial-and-error actions.  
In **Model-Based RL**, the agent learns (or is given) an internal model of environment dynamics $P(s'|s,a)$ and rewards $R(s,a)$, allowing it to simulate future trajectories and plan optimal actions (e.g., AlphaZero / Dyna-Q) with high sample efficiency.

#### Q.3 Explain Markov Decision Process (MDP) also explain policy iteration and value iteration.
**Answer:**  
An **MDP** is a 5-tuple $(S, A, P, R, \gamma)$ modeling sequential decision-making under the **Markov Property** ($P(s_{t+1}|s_t, a_t)$ depends only on the current state/action).
- **Policy Iteration:** Alternates between evaluating $V^\pi$ for a fixed policy $\pi$ and greedily improving $\pi'(s) = \arg\max_a [R + \gamma \sum P V^\pi]$ until $\pi$ stops changing.
- **Value Iteration:** Directly applies Bellman optimality updates $V_{k+1}(s) = \max_a [R + \gamma \sum P V_k(s')]$ iteratively until $V$ converges, then extracts $\pi^*$.

#### Q.4 Explain the concept of feature selection used in Machine Learning.
**Answer:**  
**Feature selection** chooses the most informative subset of original features without transforming them, reducing dimensionality, training time, and overfitting. Categories: **Filter methods** (chi-square, correlation, mutual info), **Wrapper methods** (RFE, forward/backward selection), and **Embedded methods** (Lasso $L_1$, tree importance).

#### Q.5 How the decision tree algorithm works? Role of entropy and information gain.
**Answer:**  
A Decision Tree recursively splits data on the feature yielding the purest child nodes:
- **Entropy ($H(S)$):** Measures impurity/disorder: $H(S) = -\sum p_i \log_2 p_i$ ($0$ = pure, $1$ = 50/50 split).
- **Information Gain ($IG(S, A)$):** Reduction in entropy after splitting on attribute $A$:
  $$IG(S, A) = H(S) - \sum_{v \in \text{Values}(A)} \frac{|S_v|}{|S|} H(S_v)$$
The attribute with the **highest Information Gain** is selected at each node.

#### Q.6 Explain the working principle of Probabilistic clustering in Machine Learning with example.
**Answer:**  
**Probabilistic clustering** (e.g., **GMM**) models each cluster as a probability distribution and computes the **posterior probability** $P(C_k \mid x_i)$ that point $x_i$ belongs to cluster $k$ (soft assignment), iteratively updating distribution parameters via **EM (E-step & M-step)**—e.g., clustering customer spending profiles where a customer can be 70% "Budget" and 30% "Premium".

#### Q.7 What is the use of PCA in Machine Learning? Give the steps of PCA algorithm.
**Answer:**  
**PCA (Principal Component Analysis)** reduces high-dimensional correlated features into fewer uncorrelated **Principal Components** capturing maximum variance, speeding up training and enabling 2D/3D visualization.
**Steps:**
1. Standardize data ($X_{\text{std}}$) to zero mean.
2. Compute Covariance Matrix $\Sigma = \frac{1}{n-1} X_{\text{std}}^T X_{\text{std}}$.
3. Compute Eigenvalues and Eigenvectors of $\Sigma$.
4. Sort eigenvectors in descending order of eigenvalues and pick top $k$ eigenvectors ($W_{d \times k}$).
5. Project data: $Z = X_{\text{std}} W$.

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 Write short notes on: (a) Perceptrons, (b) Multilayer Network, (c) Back Propagation, (d) Artificial Neural Network.
**Answer:**
- **(a) Perceptron:** Single-layer binary linear classifier computing $y = f(\mathbf{w}^T \mathbf{x} + b)$ with step activation; can solve linearly separable problems (AND/OR) but not XOR.
- **(b) Multilayer Network (MLP):** Stacks one or more hidden layers with non-linear activations between input and output layers, enabling non-linear decision boundaries (solves XOR).
- **(c) Backpropagation:** Gradient-descent training algorithm using the chain rule to propagate output loss backward and update weights across all layers.
- **(d) Artificial Neural Network (ANN):** Brain-inspired network of weighted artificial neurons capable of universal function approximation across vision, NLP, and tabular tasks.

#### Q.2 What is the role of SARSA in machine learning? Differentiate between SARSA and Q-learning.
**Answer:**  
**SARSA (State–Action–Reward–State–Action)** is an **on-policy** Temporal-Difference RL algorithm that updates $Q(s, a)$ using the actual next action $a'$ chosen by the current policy:
$$Q(s,a) \leftarrow Q(s,a) + \alpha \big[r + \gamma Q(s', a') - Q(s,a)\big]$$

| Feature | SARSA | Q-Learning |
| :--- | :--- | :--- |
| **Policy Type** | **On-policy** (learns value of policy being followed) | **Off-policy** (learns optimal greedy policy directly) |
| **Update Target** | $r + \gamma Q(s', a')$ using actual $a'$ | $r + \gamma \max_{a'} Q(s', a')$ |
| **Exploration Risk** | Takes safer paths near cliffs during $\epsilon$-greedy exploration | Learns optimal risky path regardless of exploration |

#### Q.3 Explain Principal Component Analysis (PCA) in machine learning? How to evaluate machine learning algorithm?
*(See Part B Q.7 for PCA.)*  
**Evaluating ML Algorithms:**
- **Classification:** Confusion Matrix, Accuracy, Precision, Recall, F1-Score, ROC-AUC.
- **Regression:** MAE, MSE, RMSE, $R^2$ Score.
- **Validation Strategy:** Train/Validation/Test split and $k$-Fold Cross-Validation to detect overfitting/underfitting.

#### Q.4 Linear Regression Numerical (Five Weeks Sales Data)
**Given:** $(1, 1.2), (2, 1.8), (3, 2.6), (4, 3.2), (5, 3.8)$. Predict 7th and 12th week sales.

**Solution:**
- $n = 5$, $\bar{x} = \frac{15}{5} = 3$, $\bar{y} = \frac{1.2+1.8+2.6+3.2+3.8}{5} = \frac{12.6}{5} = 2.52$.
- $\sum (x_i - \bar{x})^2 = (-2)^2 + (-1)^2 + 0 + 1^2 + 2^2 = 10$.
- $\sum (x_i - \bar{x})(y_i - \bar{y}) = (-2)(-1.32) + (-1)(-0.72) + 0 + (1)(0.68) + (2)(1.28) = 2.64 + 0.72 + 0.68 + 2.56 = 6.60$.
- **Slope ($m$):** $m = \frac{6.60}{10} = \mathbf{0.66}$.
- **Intercept ($c$):** $c = \bar{y} - m\bar{x} = 2.52 - 0.66(3) = 2.52 - 1.98 = \mathbf{0.54}$.
- **Regression Line:** $\hat{y} = 0.66x + 0.54$.
- **Predictions:**
  - **7th Week ($x = 7$):** $\hat{y} = 0.66(7) + 0.54 = 4.62 + 0.54 = \mathbf{5.16\text{ thousand}}$
  - **12th Week ($x = 12$):** $\hat{y} = 0.66(12) + 0.54 = 7.92 + 0.54 = \mathbf{8.46\text{ thousand}}$

#### Q.5 KNN Classifier Numerical ($k = 3$, Test: $\text{BMI} = 43.6, \text{Age} = 40$)
**Solution (Euclidean Distance $d = \sqrt{(\text{BMI} - 43.6)^2 + (\text{Age} - 40)^2}$):**

| # | BMI | Age | Sugar | Distance $d$ |
| :-: | :-: | :-: | :-: | :---: |
| 1 | 33.6 | 50 | 1 | $\sqrt{(-10)^2 + 10^2} = \mathbf{14.14}$ *(Top 2)* |
| 2 | 26.6 | 30 | 0 | $\sqrt{(-17)^2 + (-10)^2} = 19.72$ |
| 3 | 23.4 | 40 | 0 | $20.20$ |
| 4 | 43.1 | 67 | 0 | $27.00$ |
| 5 | 35.3 | 23 | 1 | $18.92$ |
| 6 | 35.9 | 67 | 1 | $28.08$ |
| 7 | 36.7 | 45 | 1 | $\sqrt{(-6.9)^2 + 5^2} = \mathbf{8.52}$ *(Top 1)* |
| 8 | 25.7 | 46 | 0 | $\sqrt{(-17.9)^2 + 6^2} = \mathbf{18.88}$ *(Top 3)* |
| 9 | 23.3 | 29 | 0 | $23.09$ |
| 10 | 31 | 56 | 1 | $20.37$ |

- **3 Nearest Neighbors:** `(36.7, 45) -> 1`, `(33.6, 50) -> 1`, `(25.7, 46) -> 0`.
- **Majority Vote:** 2 votes for **`1` (Sugar)** vs. 1 vote for `0` $\implies$ **Prediction: Patient has Sugar (`1`)**.

---

## Paper 3: B.Tech. VI-Sem. (Main/Back) Exam. 2024 (`6E7102`)

- **Course / Subject:** `6CAI4-02` Machine Learning (`CS, IT, AID, CAI`)
- **Time:** 3 Hours | **Maximum Marks:** 70

---

### Part A — Short Answer Questions (`10 × 2 = 20 Marks`)

#### Q.1 What do you mean by Maximum Marginal Hyperplane (MMH in SVM)?
**Answer:**  
The **MMH** is the optimal separating hyperplane in SVM that maximizes the perpendicular distance (margin) to the closest training points (**support vectors**) of each class.

#### Q.2 Differentiate between 2-layer neural network and 3-layer neural network.
**Answer:**  
A **2-layer network** (Input + Output) can learn only linear boundaries; a **3-layer network** (Input + 1 Hidden + Output) with non-linear activation can approximate arbitrary non-linear functions.

#### Q.3 Give advantages of content based filtering.
**Answer:**  
No cold-start problem for new items, user independence (doesn't need other users' ratings), and high transparency/explainability.

#### Q.4 Differentiate between feature extraction and selection.
**Answer:**  
**Feature selection** picks a subset of original features unchanged; **Feature extraction** (e.g., PCA) transforms original features into new lower-dimensional combinations.

#### Q.5 What do you understand by false negative in confusion matrix?
**Answer:**  
A **False Negative (FN)** occurs when the actual class is Positive (e.g., patient has disease), but the model incorrectly predicts Negative.

#### Q.6 Define attribute selection measure in classification.
**Answer:**  
A heuristic (such as **Information Gain, Gain Ratio, or Gini Index**) used in Decision Trees to choose the best splitting attribute at each node.

#### Q.7 Write any four requirement of Clustering Algorithm.
**Answer:**  
Scalability, ability to handle different attribute types, discovery of arbitrary-shaped clusters, and robustness to noise/outliers.

#### Q.8 How you compute support for a transactional database? Give example.
**Answer:**  
$\text{Support}(X) = \frac{\text{Transactions containing } X}{\text{Total Transactions } N}$. *Example:* If `Bread` appears in 3 out of 5 transactions, $\text{Support} = 3/5 = 60\%$.

#### Q.9 What is Markov Property? Express it mathematically.
**Answer:**  
The future state depends only on the present state, not on past history:
$$P(S_{t+1} = s' \mid S_t = s_t, S_{t-1}, \dots, S_0) = P(S_{t+1} = s' \mid S_t = s_t)$$

#### Q.10 Give your intuition about: (a) Markov Reward Process (MRP), (b) Bellman Equation.
**Answer:**
- **(a) MRP:** A Markov Chain augmented with a reward function $R$ and discount factor $\gamma$ (no actions yet).
- **(b) Bellman Equation:** Decomposes a state's value into immediate reward plus discounted expected value of successor states.

---

### Part B — Analytical / Problem Solving Questions (`5 × 4 = 20 Marks`)

#### Q.1 List the important steps of policy evaluation using Monte Carlo.
**Answer:**  
1. Generate complete episodes following policy $\pi$: $S_0, A_0, R_1, \dots, S_T$.
2. For each episode, compute the discounted return $G_t = \sum_{k=0}^{T-t-1} \gamma^k R_{t+k+1}$ for each visited state $S_t$.
3. Record $G_t$ for first-visit (or every-visit) occurrences of $S_t$ and update $V(S_t)$ as the empirical average of returns.

#### Q.2 Differentiate: (a) Value iteration vs Policy iteration, (b) On-policy vs Off-policy.
**Answer:**
- **(a)** *(See Paper 1 Part C Q.4 above.)*
- **(b) On-policy (e.g., SARSA):** Evaluates and improves the same policy being executed. **Off-policy (e.g., Q-Learning):** Learns an optimal target policy $\pi^*$ while following a separate exploratory behavior policy $\mu$.

#### Q.3 What do you mean by optimal policy in an MDP environment? How we find an optimal policy? Give example.
**Answer:**  
An **optimal policy $\pi^*$** achieves the highest expected cumulative return $V^{\pi^*}(s) \ge V^\pi(s)$ for every state $s$. Found via **Policy Iteration**, **Value Iteration**, or **Q-Learning** (e.g., shortest safe path in a GridWorld).

#### Q.4 How distance be computed for attributes that are not numeric, but are categorical in KNN? Give example.
**Answer:**  
Use **Hamming Distance** (or Simple Matching): distance is `0` if categories match and `1` if they differ (or **One-Hot Encoding** followed by Euclidean/Cosine distance). *Example:* `Color = Red, Size = M` vs. `Color = Red, Size = L` $\implies d = 0 + 1 = 1$.

#### Q.5 How to define inter-cluster similarity in Hierarchical clustering? Give example of each approach.
**Answer:**
1. **Single Linkage (Min):** Minimum distance between any two points across clusters (prone to chaining).
2. **Complete Linkage (Max):** Maximum distance between any two points across clusters (compact clusters).
3. **Average Linkage:** Mean pairwise distance across all pairs in the two clusters.
4. **Centroid / Ward's Method:** Distance between cluster centroids / minimum variance increase.

#### Q.6 What are advantages of 'Naive' Bayesian classifier? Briefly outline major steps.
**Answer:**  
*Advantages:* Fast training/prediction, handles high-dimensional text well, requires little training data. *Steps:* Compute prior $P(C_k)$ $\to$ compute likelihoods $P(x_i \mid C_k)$ (with Laplace smoothing) $\to$ multiply and pick $\arg\max_k P(C_k) \prod P(x_i \mid C_k)$.

#### Q.7 What is the use of PCA in Machine Learning? Give the steps of PCA algorithm.
*(See Paper 2, Part B, Q.7 above.)*

---

### Part C — Descriptive / Analytical / Problem Solving Questions (`3 × 10 = 30 Marks`)

#### Q.1 K-Means Clustering Numerical ($K = 3$, 8 Points)
**Given:** $A_1(2,10), A_2(2,5), A_3(8,4), B_1(5,8), B_2(7,5), B_3(6,4), C_1(1,2), C_2(4,9)$. Initial centroids: $A_1(2,10), B_1(5,8), C_1(1,2)$.

**Solution (Euclidean Distance):**
- **Iteration 1:** Assign to nearest of $(2,10), (5,8), (1,2)$:
  - Cluster 1: $\{A_1\}$ $\to$ New centroid: **$(2.0, 10.0)$**
  - Cluster 2: $\{A_3, B_1, B_2, B_3, C_2\}$ $\to$ New centroid: **$(6.0, 6.0)$**
  - Cluster 3: $\{A_2, C_1\}$ $\to$ New centroid: **$(1.5, 3.5)$**
- **Iteration 2:** Reassign to $(2,10), (6,6), (1.5,3.5)$:
  - Cluster 1: $\{A_1, C_2\}$ $\to$ New centroid: **$(3.0, 9.5)$**
  - Cluster 2: $\{A_3, B_1, B_2, B_3\}$ $\to$ New centroid: **$(6.5, 5.25)$**
  - Cluster 3: $\{A_2, C_1\}$ $\to$ New centroid: **$(1.5, 3.5)$**
- **Iteration 3:** Reassign to $(3.0, 9.5), (6.5, 5.25), (1.5, 3.5)$:
  - Cluster 1: $\{A_1, B_1, C_2\}$ $\to$ New centroid: **$(3.67, 9.0)$**
  - Cluster 2: $\{A_3, B_2, B_3\}$ $\to$ New centroid: **$(7.0, 4.33)$**
  - Cluster 3: $\{A_2, C_1\}$ $\to$ New centroid: **$(1.5, 3.5)$**
- **Iteration 4:** Assignments do not change $\implies$ **Converged!**

#### Q.2 What is multilayer neural network? Explain Back propagation Learning Algorithm.
*(See Paper 1 Part B Q.5 and Paper 2 Part C Q.1 above.)*

#### Q.3 Explain with example: (a) Decision-Tree Algorithm, (b) Linear Regression.
*(See Paper 2 Part B Q.5 and Part C Q.4 above.)*

#### Q.4 Write short notes on: (a) Collaborative filtering, (b) Evaluating ML algorithms and model selection.
**Answer:**
- **(a) Collaborative Filtering:** Recommends items based on user–item interaction history (e.g., "users who liked X also liked Y") using **User-Based**, **Item-Based**, or **Matrix Factorization (SVD)** without needing item metadata.
- **(b) Evaluation & Model Selection:** Uses holdout/cross-validation with task-appropriate metrics (F1/ROC-AUC for classification; RMSE/$R^2$ for regression) to balance bias–variance trade-off.

#### Q.5 FP-Growth Algorithm Numerical (`min-sup = 60% = 3`, `min-conf = 80%`)
**Transactions:** $T_1:\{M,O,N,K,E,Y\}$, $T_2:\{D,O,N,K,E,Y\}$, $T_3:\{M,A,K,E\}$, $T_4:\{M,U,C,K,Y\}$, $T_5:\{C,O,O,K,I,E\}$.

1. **Frequent 1-Itemsets ($\text{support} \ge 3$):**  
   `K:5, E:4, M:3, O:3, Y:3` (sorted descending; `C,N,A,D,I,U` pruned).
2. **Ordered Frequent Items per Transaction:**
   - $T_1$: `{K, E, M, O, Y}`
   - $T_2$: `{K, E, O, Y}`
   - $T_3$: `{K, E, M}`
   - $T_4$: `{K, M, Y}`
   - $T_5$: `{K, E, O}`
3. **(a) FP-Tree:** Root `null` $\to$ `K:5` $\to$ branches:
   - `E:4` $\to$ `M:2` (`O:1 -> Y:1`), `O:2` (`Y:1`)
   - `M:1` $\to$ `Y:1`
4. **(b) Conditional Pattern Bases (bottom-up from `Y, O, M, E`):**
   - `Y`: `{K,E,M,O}:1`, `{K,E,O}:1`, `{K,M}:1`
   - `O`: `{K,E,M}:1`, `{K,E}:2`
   - `M`: `{K,E}:2`, `{K}:1`
   - `E`: `{K}:4`
5. **(c) Conditional FP-Trees & Frequent Patterns ($\ge 3$):**
   - From `Y`: `<K:3>` $\implies$ `{K, Y}: 3`
   - From `O`: `<K:3, E:3>` $\implies$ `{K, O}: 3`, `{E, O}: 3`, `{K, E, O}: 3`
   - From `M`: `<K:3>` $\implies$ `{K, M}: 3`
   - From `E`: `<K:4>` $\implies$ `{K, E}: 4`
   - **Strong Rules ($\text{conf} \ge 80\%$):** `E -> K` ($4/4=100\%$), `M -> K` ($3/3=100\%$), `Y -> K` ($3/3=100\%$), `O -> K, E` ($3/3=100\%$).
