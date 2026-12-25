---
title: "Unit 5: Recommended system"
subject: "ML"
semester: 6
year: 3
unitNumber: 5
description: "Complete RTU B.Tech (6IT4-02) Machine Learning Unit 5 notes: Recommender Systems (Content-Based & Collaborative Filtering, Matrix Factorization), Artificial Neural Networks, Perceptron, Multilayer Networks (MLP), Backpropagation Algorithm, and Introduction to Deep Learning."
topics:
  - "Recommender Systems (Utility Matrix & Evaluation)"
  - "Content-Based Filtering"
  - "Collaborative Filtering (User-Based, Item-Based & Matrix Factorization)"
  - "Artificial Neural Networks & Activation Functions"
  - "Perceptron & Linear Separability (XOR Problem)"
  - "Multilayer Perceptron (MLP) & Backpropagation"
  - "Introduction to Deep Learning (CNN, RNN, ML vs DL)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 5: Recommender Systems, Neural Networks & Deep Learning

> **RTU Syllabus (`6IT4-02: Machine Learning` - SN 6, 08 Hours):**  
> *Recommended system, Collaborative filtering, Content-based filtering, Artificial neural network, Perceptron, Multilayer network, Backpropagation, Introduction to Deep learning.*

---

## 1. Recommender Systems

A **Recommender System** predicts a user's preference or rating for items (movies, products, songs, articles) and suggests the most relevant items.

### 1.1 Utility Matrix & Feedback Types
- **Utility Matrix ($R$):** An $m \times n$ matrix of $m$ users and $n$ items, where entry $r_{u,i}$ is user $u$'s rating for item $i$. Most entries are missing (**sparse matrix**).
- **Explicit Feedback:** Direct ratings, likes/dislikes, reviews (e.g., 1 to 5 stars).
- **Implicit Feedback:** Inferred from behavior such as clicks, watch time, purchase history, or search queries.

### 1.2 Key Challenges
- **Cold-Start Problem:** Difficulty recommending to a **new user** (no history) or recommending a **new item** (no ratings yet).
- **Data Sparsity:** Users rate only a tiny fraction of all available items.
- **Scalability:** Millions of users and items require fast similarity/factorization computations.

---

## 2. Content-Based Filtering

**Content-Based Filtering** recommends items similar to those a user has liked in the past, based on **item attributes/features** (e.g., genre, actors, keywords, TF-IDF vectors).

### 2.1 Working Steps
1. **Item Profile ($x_i$):** Represent each item as a feature vector (e.g., binary genre tags or TF-IDF weights of text descriptions).
2. **User Profile ($u$):** Aggregate feature vectors of items the user rated positively (e.g., weighted average by rating).
3. **Similarity & Recommendation:** Rank unseen items by **Cosine Similarity** between user profile $u$ and item profile $x_i$:
   $$\text{sim}(u, x_i) = \frac{u \cdot x_i}{\|u\| \, \|x_i\|} = \frac{\sum_{k=1}^{d} u_k x_{i,k}}{\sqrt{\sum_{k=1}^{d} u_k^2}\sqrt{\sum_{k=1}^{d} x_{i,k}^2}}$$

### 2.2 Pros & Cons
- **Pros:** User-independent (no need for other users' data); **no item cold-start** (new items with metadata can be recommended immediately); transparent explanations.
- **Cons:** **Overspecialization (Filter Bubble)** — only recommends items similar to past history; requires rich domain feature engineering.

---

## 3. Collaborative Filtering (CF)

**Collaborative Filtering** recommends items based on the **collective preferences of many users** ("users who agreed in the past will agree in the future"), without needing item content metadata.

### 3.1 Memory-Based Collaborative Filtering

#### A. User-Based CF
Find users $v$ similar to target user $u$ (neighbors $N(u)$) and predict user $u$'s rating for item $i$:
$$\hat{r}_{u, i} = \bar{r}_u + \frac{\sum_{v \in N(u)} \text{sim}(u, v)\,(r_{v, i} - \bar{r}_v)}{\sum_{v \in N(u)} |\text{sim}(u, v)|}$$
where $\bar{r}_u$ is user $u$'s mean rating (accounting for harsh vs. generous raters).

#### B. Item-Based CF
Find items $j$ similar to target item $i$ based on co-rating patterns across users:
$$\hat{r}_{u, i} = \frac{\sum_{j \in N(i)} \text{sim}(i, j)\, r_{u, j}}{\sum_{j \in N(i)} |\text{sim}(i, j)|}$$
Common similarity metrics: **Cosine Similarity** and **Pearson Correlation Coefficient**. Item-based CF is often more stable than user-based CF when items change less frequently than user tastes.

### 3.2 Model-Based CF: Matrix Factorization
Factorizes the sparse $m \times n$ rating matrix $R$ into two low-rank latent factor matrices $P \in \mathbb{R}^{m \times k}$ (user factors) and $Q \in \mathbb{R}^{n \times k}$ (item factors) such that $R \approx P Q^T$ ($\hat{r}_{u,i} = p_u^T q_i$).

Objective (minimized via SGD or Alternating Least Squares):
$$\min_{P, Q} \sum_{(u, i) \in \mathcal{K}} (r_{u, i} - p_u^T q_i)^2 + \lambda \left(\|p_u\|_2^2 + \|q_i\|_2^2\right)$$
where $\mathcal{K}$ is the set of observed ratings and $\lambda$ is the regularization parameter.

### 3.3 Content-Based vs. Collaborative Filtering

| Feature | Content-Based Filtering | Collaborative Filtering |
| :--- | :--- | :--- |
| **Input Required** | Item features + target user's history | User-item interaction/rating matrix |
| **New Item Cold-Start** | Handled easily (uses item metadata) | Suffers until item gets ratings |
| **New User Cold-Start** | Suffers until user rates items | Suffers until user rates items |
| **Serendipity / Novelty** | Low (tends to overspecialize) | High (discovers cross-genre interests) |
| **Hybrid Systems** | Combines both (e.g., weighted, switching, or feature-augmented) to mitigate cold-start and sparsity | |

### 3.4 Recommender Evaluation Metrics
- **Rating Prediction:** $\text{RMSE} = \sqrt{\frac{1}{|\mathcal{T}|}\sum_{(u,i)\in\mathcal{T}}(r_{u,i} - \hat{r}_{u,i})^2}$, $\text{MAE} = \frac{1}{|\mathcal{T}|}\sum_{(u,i)\in\mathcal{T}}|r_{u,i} - \hat{r}_{u,i}|$.
- **Top-$K$ Ranking:** Precision@$K$, Recall@$K$, NDCG@$K$.

---

## 4. Artificial Neural Networks (ANN)

An **Artificial Neural Network** is a computational model inspired by biological neurons in the human brain.

### 4.1 Biological vs. Artificial Neuron
| Biological Neuron | Artificial Neuron |
| :--- | :--- |
| Dendrites (receive signals) | Inputs $x_1, x_2, \dots, x_n$ |
| Synapses (connection strength) | Weights $w_1, w_2, \dots, w_n$ |
| Soma / Cell body (summation & firing) | Weighted sum $z = \sum_{i=1}^n w_i x_i + b$ + Activation $\phi(z)$ |
| Axon (output signal) | Output $a = \phi(z)$ |

### 4.2 Common Activation Functions
Activation functions introduce **non-linearity**, enabling neural networks to learn complex patterns (without non-linearity, stacked linear layers collapse into a single linear transformation):

| Activation | Formula $\phi(z)$ | Range | Key Property |
| :--- | :--- | :--- | :--- |
| **Step** | $1$ if $z \ge 0$ else $0$ | $\{0, 1\}$ | Non-differentiable at $0$ (used in Perceptron) |
| **Sigmoid** | $\sigma(z) = \frac{1}{1 + e^{-z}}$ | $(0, 1)$ | Probability output; suffers from vanishing gradient |
| **Tanh** | $\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}}$ | $(-1, 1)$ | Zero-centered; still saturates for large $|z|$ |
| **ReLU** | $\max(0, z)$ | $[0, \infty)$ | Fast, mitigates vanishing gradient; "dying ReLU" for $z < 0$ |
| **Leaky ReLU** | $\max(\alpha z, z)$ ($\alpha \approx 0.01$) | $(-\infty, \infty)$ | Fixes dying ReLU |
| **Softmax** | $\frac{e^{z_j}}{\sum_k e^{z_k}}$ | $(0, 1)$, $\sum = 1$ | Multi-class output probabilities |

---

## 5. Perceptron

Proposed by **Frank Rosenblatt (1958)**, the **Perceptron** is the simplest single-layer neural network for **binary linear classification**.

### 5.1 Architecture & Decision Rule
Given input $x \in \mathbb{R}^n$, weights $w \in \mathbb{R}^n$, and bias $b$:
$$z = w^T x + b = \sum_{i=1}^n w_i x_i + b, \qquad \hat{y} = \begin{cases} 1 & \text{if } z \ge 0 \\ 0 & \text{if } z < 0 \end{cases}$$
Geometrically, $w^T x + b = 0$ defines a **linear hyperplane** separating the two classes.

### 5.2 Perceptron Learning Rule
For each training sample $(x, y)$ where $y \in \{0, 1\}$:
1. Compute prediction $\hat{y}$.
2. Update weights and bias using learning rate $\eta > 0$:
   $$w_i \leftarrow w_i + \eta (y - \hat{y}) x_i, \qquad b \leftarrow b + \eta (y - \hat{y})$$
- If $\hat{y} = y$, no update occurs.
- **Perceptron Convergence Theorem:** If the training data is **linearly separable**, the perceptron learning rule is guaranteed to converge in a finite number of steps.

### 5.3 Linear Separability & the XOR Problem
- A single-layer perceptron can represent **AND**, **OR**, and **NOT** gates (all linearly separable).
- It **cannot** represent the **XOR** gate ($0 \oplus 0 = 0, 0 \oplus 1 = 1, 1 \oplus 0 = 1, 1 \oplus 1 = 0$) because no single straight line can separate $(0,1),(1,0)$ from $(0,0),(1,1)$. Solving XOR requires a **Multilayer Perceptron (MLP)** with at least one hidden layer.

---

## 6. Multilayer Network (MLP) & Backpropagation

### 6.1 Multilayer Perceptron (MLP)
An **MLP** is a feedforward neural network consisting of:
- **Input Layer:** Passes raw features $a^{[0]} = x$.
- **One or more Hidden Layers:** Apply affine transformations followed by non-linear activations.
- **Output Layer:** Produces final predictions (e.g., Sigmoid for binary, Softmax for multi-class, Linear for regression).

**Forward Propagation** for layer $l = 1, \dots, L$:
$$z^{[l]} = W^{[l]} a^{[l-1]} + b^{[l]}, \qquad a^{[l]} = \phi^{[l]}(z^{[l]})$$

*(By the **Universal Approximation Theorem**, a feedforward network with a single sufficiently wide hidden layer and non-linear activation can approximate any continuous function on a compact domain.)*

### 6.2 Backpropagation Algorithm
**Backpropagation** (Rumelhart, Hinton, & Williams, 1986) efficiently computes the gradient of the loss function $L(y, \hat{y})$ with respect to all weights and biases using the **chain rule** of calculus, propagating error signals backward from output to input.

#### Step-by-Step Algorithm
1. **Initialize** weights $W^{[l]}$ randomly (small values) and biases $b^{[l]} = 0$.
2. **Forward Pass:** Compute and cache $z^{[l]}$ and $a^{[l]}$ for $l = 1, \dots, L$, then compute loss $L(y, a^{[L]})$.
   - Example MSE loss: $L = \frac{1}{2} \|y - a^{[L]}\|_2^2$.
3. **Backward Pass:**
   - **Output layer error $\delta^{[L]}$:**
     $$\delta^{[L]} = \frac{\partial L}{\partial z^{[L]}} = \frac{\partial L}{\partial a^{[L]}} \odot \phi'^{[L]}(z^{[L]})$$
     *(For MSE with sigmoid, $\delta^{[L]} = (a^{[L]} - y) \odot a^{[L]}(1 - a^{[L]})$; for Cross-Entropy with sigmoid/softmax, $\delta^{[L]} = a^{[L]} - y$.)*
   - **Hidden layer error $\delta^{[l]}$** (for $l = L-1, \dots, 1$):
     $$\delta^{[l]} = \Big( (W^{[l+1]})^T \delta^{[l+1]} \Big) \odot \phi'^{[l]}(z^{[l]})$$
   - **Gradients:**
     $$\frac{\partial L}{\partial W^{[l]}} = \delta^{[l]} (a^{[l-1]})^T, \qquad \frac{\partial L}{\partial b^{[l]}} = \delta^{[l]}$$
4. **Parameter Update (Gradient Descent):**
   $$W^{[l]} \leftarrow W^{[l]} - \eta \frac{\partial L}{\partial W^{[l]}}, \qquad b^{[l]} \leftarrow b^{[l]} - \eta \frac{\partial L}{\partial b^{[l]}}$$
5. Repeat over epochs until convergence.

### 6.3 Worked Mini-Example (Single Neuron Update)
Suppose $x = 2$, $w = 0.5$, $b = 0$, target $y = 1$, linear activation $\phi(z) = z$, MSE loss $L = \frac{1}{2}(\hat{y} - y)^2$, and learning rate $\eta = 0.1$:
- **Forward:** $\hat{y} = z = 0.5(2) + 0 = 1.0$? Let $y = 2$ so error is non-zero: $L = \frac{1}{2}(1.0 - 2)^2 = 0.5$.
- **Backward:** $\delta = \frac{\partial L}{\partial z} = (\hat{y} - y)\cdot 1 = 1.0 - 2 = -1.0$.
- **Gradients:** $\frac{\partial L}{\partial w} = \delta \cdot x = -1.0 \times 2 = -2.0$, $\frac{\partial L}{\partial b} = -1.0$.
- **Update:** $w_{\text{new}} = 0.5 - 0.1(-2.0) = 0.7$, $b_{\text{new}} = 0 - 0.1(-1.0) = 0.1$.

### 6.4 Common Training Challenges
- **Vanishing / Exploding Gradients:** Gradients shrink exponentially (sigmoid/tanh in deep nets) or grow uncontrollably. Mitigated by **ReLU**, **Batch Normalization**, **Residual (Skip) Connections**, and **Gradient Clipping**.
- **Overfitting:** Mitigated by **Dropout**, **$L_2$ weight decay**, **Data Augmentation**, and **Early Stopping**.

---

## 7. Introduction to Deep Learning

**Deep Learning** is a subfield of Machine Learning based on **deep neural networks** (networks with many hidden layers) that automatically learn **hierarchical feature representations** directly from raw data (pixels, audio waveforms, text tokens), eliminating manual feature engineering.

### 7.1 Major Deep Learning Architectures
1. **Convolutional Neural Networks (CNNs):**
   - Designed for grid/spatial data (images, video).
   - Uses **Convolutional layers** (learnable local filters/kernels for edges, textures, objects), **Pooling layers** (spatial downsampling like MaxPool), and **Fully Connected layers** for classification.
2. **Recurrent Neural Networks (RNNs), LSTMs & GRUs:**
   - Designed for sequential/time-series data (text, speech, stock prices).
   - Maintains a hidden state $h_t = \phi(W_{hh} h_{t-1} + W_{xh} x_t + b)$ across time steps. **LSTM** and **GRU** use gating mechanisms to capture long-term dependencies and prevent vanishing gradients.
3. **Autoencoders & Transformers:**
   - **Autoencoders:** Encoder-decoder networks for unsupervised dimensionality reduction and anomaly detection.
   - **Transformers:** Self-attention architecture powering modern Large Language Models (LLMs) and vision models.

### 7.2 Traditional Machine Learning vs. Deep Learning

| Aspect | Traditional ML | Deep Learning |
| :--- | :--- | :--- |
| **Feature Engineering** | Manual (domain expertise required) | Automatic (end-to-end hierarchical learning) |
| **Data Requirement** | Works well on small/medium tabular data | Requires large datasets to shine |
| **Hardware** | Runs efficiently on CPUs | Typically requires GPUs/TPUs |
| **Training Time** | Fast (seconds to minutes) | Longer (hours to days) |
| **Interpretability** | High (e.g., Decision Trees, Linear models) | Low ("black box", requires XAI tools) |

---

## 8. RTU Exam Practice Questions

1. **Short Answer:** What is the cold-start problem in Recommender Systems? How does Content-Based Filtering handle new items compared to Collaborative Filtering?
2. **Medium Answer:** Differentiate between User-Based and Item-Based Collaborative Filtering. Write the rating prediction formula for User-Based CF.
3. **Medium Answer:** Explain Matrix Factorization for Model-Based Collaborative Filtering with its regularized objective function.
4. **Short Answer:** Why cannot a single-layer Perceptron solve the XOR problem? State the Perceptron Learning Rule.
5. **Long Answer:** Explain the **Backpropagation algorithm** in detail for a Multilayer Perceptron (MLP), deriving the weight update equations for output and hidden layers.
6. **Short Answer:** Compare any four activation functions (Sigmoid, Tanh, ReLU, Softmax) with their formulas and ranges.
7. **Medium Answer:** What is Deep Learning? Compare Traditional Machine Learning with Deep Learning and briefly describe CNNs and RNNs.
