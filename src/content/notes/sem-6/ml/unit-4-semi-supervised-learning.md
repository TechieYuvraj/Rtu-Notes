---
title: "Unit 4: Semi supervised learning"
subject: "ML"
semester: 6
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (6IT4-02) Machine Learning Unit 4 notes: Semi-Supervised Learning (Self-Training, Co-Training, Graph-Based), Reinforcement Learning, Markov Decision Process (MDP), Bellman Equations, Monte Carlo Policy Evaluation, Policy Iteration, Value Iteration, Q-Learning, SARSA, and Model-Based RL."
topics:
  - "Semi-Supervised Learning (Assumptions & Techniques)"
  - "Reinforcement Learning & Markov Decision Process (MDP)"
  - "Bellman Expectation & Optimality Equations"
  - "Policy Evaluation using Monte Carlo"
  - "Policy Iteration & Value Iteration"
  - "Q-Learning & SARSA (TD Control)"
  - "Model-Based Reinforcement Learning (Dyna-Q)"
status: "published"
updatedAt: "2026-12-26"
---

# Unit 4: Semi-Supervised Learning & Reinforcement Learning

> **RTU Syllabus (`6IT4-02: Machine Learning` - SN 5, 08 Hours):**  
> *Semi supervised learning, Reinforcement learning: Markov decision process (MDP), Bellman equations, policy evaluation using Monte Carlo, Policy iteration and Value iteration, Q-Learning, State-Action-Reward-State-Action (SARSA), Model-based Reinforcement Learning.*

---

## 1. Semi-Supervised Learning (SSL)

### 1.1 Introduction & Motivation
In real-world applications (medical imaging, speech recognition, web page classification), **unlabeled data is abundant and cheap**, whereas **labeled data is scarce and expensive** because annotation requires domain experts.

**Semi-Supervised Learning (SSL)** sits between supervised and unsupervised learning. Given:
- A small labeled dataset: $D_L = \{(x_i, y_i)\}_{i=1}^{l}$
- A large unlabeled dataset: $D_U = \{x_j\}_{j=l+1}^{l+u}$, where $u \gg l$

SSL leverages the structure of $D_U$ alongside $D_L$ to learn a better predictor than supervised learning on $D_L$ alone.

| Paradigm | Training Data | Goal |
| :--- | :--- | :--- |
| **Supervised Learning** | Labeled only ($D_L$) | Learn mapping $X \to Y$ |
| **Unsupervised Learning** | Unlabeled only ($D_U$) | Discover structure/clusters in $X$ |
| **Semi-Supervised Learning** | Small $D_L$ + Large $D_U$ | Improve $X \to Y$ using geometry of $D_U$ |

### 1.2 Core Assumptions of Semi-Supervised Learning
For $D_U$ to help predict $Y$, the input distribution $P(X)$ must carry information about $P(Y \mid X)$:
1. **Smoothness Assumption:** If two points $x_1, x_2$ in a high-density region are close, their labels $y_1, y_2$ should be similar.
2. **Cluster Assumption:** Data points in the same cluster likely belong to the same class; equivalently, decision boundaries should pass through **low-density regions** (Low-Density Separation).
3. **Manifold Assumption:** High-dimensional data lies roughly on a lower-dimensional manifold; points close along the manifold share similar labels.

### 1.3 Major Semi-Supervised Learning Techniques

#### A. Self-Training (Pseudo-Labeling)
1. Train a base classifier $f$ on the labeled set $D_L$.
2. Predict labels $\hat{y}$ and confidence scores for all samples in $D_U$.
3. Select unlabeled samples whose confidence exceeds a threshold $\tau$ and add $(x, \hat{y})$ to $D_L$ as **pseudo-labels**.
4. Retrain $f$ on the expanded $D_L$ and repeat until convergence or $D_U$ is exhausted.
- **Limitation:** Early misclassifications get reinforced (**confirmation bias**).

#### B. Co-Training
Applicable when features naturally split into two **conditionally independent views** $X = (X^{(1)}, X^{(2)})$ (e.g., web page text and incoming anchor text), each sufficient for classification:
1. Train classifier $f_1$ on view $X^{(1)}$ and $f_2$ on view $X^{(2)}$ using $D_L$.
2. Each classifier labels the most confident samples from $D_U$ and adds them to the other classifier's training set.
3. Repeat iteratively.

#### C. Generative Models (EM with Mixture Models)
Assume data comes from a mixture model (e.g., Gaussian Mixture Model) where each component corresponds to a class:
- Use $D_L$ to initialize parameters $\theta = \{\pi_c, \mu_c, \Sigma_c\}$.
- Run **Expectation-Maximization (EM)**:
  - **E-step:** Compute soft class posteriors $P(y \mid x_j; \theta)$ for unlabeled points $x_j \in D_U$.
  - **M-step:** Update $\theta$ using both true labels in $D_L$ and soft labels in $D_U$.

#### D. Graph-Based Methods (Label Propagation)
Construct a weighted graph $G = (V, E)$ where vertices are $D_L \cup D_U$ and edge weight $w_{ij} = \exp\left(-\frac{\|x_i - x_j\|^2}{2\sigma^2}\right)$ reflects similarity. Labels propagate from labeled nodes to nearby unlabeled nodes by minimizing graph smoothness loss while clamping known labels on $D_L$.

#### E. Semi-Supervised SVM (S3VM / Transductive SVM)
Extends standard SVM by finding a maximum-margin hyperplane that separates $D_L$ while passing through low-density regions of $D_U$ (avoiding unlabeled points inside the margin).

---

## 2. Introduction to Reinforcement Learning (RL)

**Reinforcement Learning** is a learning paradigm where an **agent** learns to make sequential decisions by interacting with an **environment** to maximize cumulative reward.

### 2.1 Key Components
- **Agent:** The learner / decision maker.
- **Environment:** Everything external to the agent that responds to its actions.
- **State ($S_t$):** Representation of the environment at time step $t$.
- **Action ($A_t$):** Choice made by the agent at time $t$ from action space $\mathcal{A}$.
- **Reward ($R_{t+1}$):** Scalar feedback signal received after taking action $A_t$ in state $S_t$.
- **Policy ($\pi$):** Agent's behavior function mapping states to actions:
  - Deterministic: $a = \pi(s)$
  - Stochastic: $\pi(a \mid s) = P(A_t = a \mid S_t = s)$
- **Return ($G_t$):** Total discounted future reward from time step $t$:
  $$G_t = R_{t+1} + \gamma R_{t+2} + \gamma^2 R_{t+3} + \dots = \sum_{k=0}^{\infty} \gamma^k R_{t+k+1}$$
  where $\gamma \in [0, 1)$ is the **discount factor** ($\gamma = 0$ is myopic/immediate reward; $\gamma \to 1$ is far-sighted).

### 2.2 Exploration vs. Exploitation
- **Exploitation:** Choosing the action currently believed to yield the highest reward.
- **Exploration:** Trying untried or suboptimal actions to discover potentially higher rewards.
- **$\varepsilon$-greedy policy:** With probability $1 - \varepsilon$, take the greedy action $\arg\max_a Q(s, a)$; with probability $\varepsilon$, pick a random action uniformly.

---

## 3. Markov Decision Process (MDP)

### 3.1 The Markov Property
A state $S_t$ is **Markov** if the future is independent of the past given the present:
$$P(S_{t+1} = s', R_{t+1} = r \mid S_t, A_t, S_{t-1}, A_{t-1}, \dots) = P(S_{t+1} = s', R_{t+1} = r \mid S_t, A_t)$$

### 3.2 Formal Definition of MDP
An **MDP** is defined by the 5-tuple $(\mathcal{S}, \mathcal{A}, P, R, \gamma)$:
1. $\mathcal{S}$: Finite set of states.
2. $\mathcal{A}$: Finite set of actions.
3. $P$: State transition probability function:
   $$P(s' \mid s, a) = P(S_{t+1} = s' \mid S_t = s, A_t = a)$$
4. $R$: Expected reward function:
   $$R(s, a) = \mathbb{E}[R_{t+1} \mid S_t = s, A_t = a]$$
5. $\gamma \in [0, 1)$: Discount factor.

### 3.3 Value Functions
- **State-Value Function $V^\pi(s)$:** Expected return starting from state $s$ and following policy $\pi$:
  $$V^\pi(s) = \mathbb{E}_\pi [G_t \mid S_t = s]$$
- **Action-Value Function $Q^\pi(s, a)$:** Expected return starting from state $s$, taking action $a$, and thereafter following policy $\pi$:
  $$Q^\pi(s, a) = \mathbb{E}_\pi [G_t \mid S_t = s, A_t = a]$$

---

## 4. Bellman Equations

Bellman equations express a value function recursively by decomposing the return into **immediate reward** plus **discounted value of the successor state**:
$$G_t = R_{t+1} + \gamma G_{t+1}$$

### 4.1 Bellman Expectation Equations (for a given policy $\pi$)
- **For $V^\pi(s)$:**
  $$V^\pi(s) = \sum_{a \in \mathcal{A}} \pi(a \mid s) \sum_{s' \in \mathcal{S}, r} P(s', r \mid s, a) \big[ r + \gamma V^\pi(s') \big]$$
- **For $Q^\pi(s, a)$:**
  $$Q^\pi(s, a) = \sum_{s' \in \mathcal{S}, r} P(s', r \mid s, a) \left[ r + \gamma \sum_{a' \in \mathcal{A}} \pi(a' \mid s') Q^\pi(s', a') \right]$$

### 4.2 Bellman Optimality Equations (for the optimal policy $\pi^*$)
Let $V^*(s) = \max_\pi V^\pi(s)$ and $Q^*(s, a) = \max_\pi Q^\pi(s, a)$.
- **For $V^*(s)$:**
  $$V^*(s) = \max_{a \in \mathcal{A}} \sum_{s' \in \mathcal{S}, r} P(s', r \mid s, a) \big[ r + \gamma V^*(s') \big]$$
- **For $Q^*(s, a)$:**
  $$Q^*(s, a) = \sum_{s' \in \mathcal{S}, r} P(s', r \mid s, a) \big[ r + \gamma \max_{a' \in \mathcal{A}} Q^*(s', a') \big]$$
- **Optimal Policy:**
  $$\pi^*(s) = \arg\max_{a \in \mathcal{A}} Q^*(s, a)$$

---

## 5. Policy Evaluation Using Monte Carlo (MC)

When transition probabilities $P(s', r \mid s, a)$ are **unknown** (model-free), Dynamic Programming cannot be used directly. **Monte Carlo methods** learn value functions directly from **complete episodes** of experience by averaging observed sample returns.

### 5.1 First-Visit vs. Every-Visit MC Policy Evaluation
Given a policy $\pi$ and episodes $S_0, A_0, R_1, S_1, \dots, S_T$:
- **First-Visit MC:** For each episode, estimate $V^\pi(s)$ as the average of returns $G_t$ following only the **first occurrence** of state $s$ in that episode.
- **Every-Visit MC:** Average returns $G_t$ following **every occurrence** of state $s$ in each episode.

### 5.2 Incremental Monte Carlo Update
Instead of storing all returns, update $V(s)$ incrementally after each episode:
$$V(S_t) \leftarrow V(S_t) + \alpha \big[ G_t - V(S_t) \big]$$
where $\alpha = \frac{1}{N(S_t)}$ (for exact sample mean) or a constant step-size $\alpha \in (0, 1]$ (for non-stationary problems).

- **Advantages:** Model-free (no need for $P$ or $R$); unbiased estimate of $V^\pi(s)$ since $G_t$ is an actual observed return.
- **Limitations:** Works only for **episodic tasks** (must wait until episode terminates); can have **high variance**.

---

## 6. Dynamic Programming: Policy Iteration & Value Iteration

When the MDP model $(P, R)$ is **completely known**, we can compute $V^*$ and $\pi^*$ using Dynamic Programming (DP).

### 6.1 Policy Iteration
Policy Iteration alternates between two steps starting from an arbitrary policy $\pi_0$:
1. **Policy Evaluation:** Given current policy $\pi_k$, iteratively apply the Bellman expectation backup until $V^{\pi_k}$ converges:
   $$V_{i+1}(s) = \sum_{a} \pi_k(a \mid s) \sum_{s', r} P(s', r \mid s, a) \big[ r + \gamma V_i(s') \big]$$
2. **Policy Improvement:** Extract a greedy policy $\pi_{k+1}$ with respect to $V^{\pi_k}$:
   $$\pi_{k+1}(s) = \arg\max_{a \in \mathcal{A}} \sum_{s', r} P(s', r \mid s, a) \big[ r + \gamma V^{\pi_k}(s') \big]$$
Stop when $\pi_{k+1} = \pi_k$ (policy stabilizes at $\pi^*$).

### 6.2 Value Iteration
Value Iteration combines evaluation and improvement into a single update using the **Bellman Optimality Equation**, avoiding full policy evaluation at every step:
$$V_{k+1}(s) = \max_{a \in \mathcal{A}} \sum_{s', r} P(s', r \mid s, a) \big[ r + \gamma V_k(s') \big]$$
Repeat until $\max_s |V_{k+1}(s) - V_k(s)| < \theta$ (small threshold), then extract $\pi^*(s)$ greedily.

### 6.3 Worked Mini-Example (Value Iteration Step)
Suppose state $s_0$ has two deterministic actions with $\gamma = 0.9$:
- Action $a_1$: transitions to $s_1$ with reward $r = 2$, where $V_0(s_1) = 10$.
- Action $a_2$: transitions to $s_2$ with reward $r = 5$, where $V_0(s_2) = 4$.

$$Q(s_0, a_1) = 2 + 0.9 \times 10 = 11.0, \quad Q(s_0, a_2) = 5 + 0.9 \times 4 = 8.6$$
$$V_1(s_0) = \max(11.0, 8.6) = 11.0, \quad \pi_1(s_0) = a_1$$

### 6.4 Policy Iteration vs. Value Iteration

| Feature | Policy Iteration | Value Iteration |
| :--- | :--- | :--- |
| **Core Equation** | Bellman Expectation + Greedy Improvement | Bellman Optimality directly |
| **Inner Loop** | Full policy evaluation per outer step | Single sweep per iteration |
| **Cost per Iteration** | Higher (evaluates policy to convergence) | Lower (one max backup per state) |
| **Iterations to Converge** | Fewer outer iterations | More iterations |
| **Convergence Target** | Exact $\pi^*$ in finite steps | $V_k \to V^*$ asymptotically |

---

## 7. Temporal Difference (TD) Control: SARSA & Q-Learning

**Temporal Difference (TD)** learning combines Monte Carlo (learning from raw experience without a model) and Dynamic Programming (bootstrapping from current value estimates without waiting for the episode to end).

### 7.1 SARSA (On-Policy TD Control)
**SARSA** stands for the quintuple $(S_t, A_t, R_{t+1}, S_{t+1}, A_{t+1})$. It updates $Q(S_t, A_t)$ using the **actual next action $A_{t+1}$** selected by the current policy (e.g., $\varepsilon$-greedy):
$$Q(S_t, A_t) \leftarrow Q(S_t, A_t) + \alpha \Big[ R_{t+1} + \gamma Q(S_{t+1}, A_{t+1}) - Q(S_t, A_t) \Big]$$
Here, $\delta_t = R_{t+1} + \gamma Q(S_{t+1}, A_{t+1}) - Q(S_t, A_t)$ is the **TD error**.

**Algorithm:**
1. Initialize $Q(s, a)$ arbitrarily; $Q(\text{terminal}, \cdot) = 0$.
2. For each episode: initialize $S$, choose $A$ using $\varepsilon$-greedy from $Q$.
3. Repeat until $S$ is terminal:
   - Take action $A$, observe $R, S'$.
   - Choose $A'$ from $S'$ using $\varepsilon$-greedy from $Q$.
   - Update $Q(S, A) \leftarrow Q(S, A) + \alpha [R + \gamma Q(S', A') - Q(S, A)]$.
   - Set $S \leftarrow S'$, $A \leftarrow A'$.

### 7.2 Q-Learning (Off-Policy TD Control)
**Q-Learning** (Watkins, 1989) directly approximates $Q^*$ **independent of the exploratory policy** being followed, by using the maximum Q-value over all actions in the next state:
$$Q(S_t, A_t) \leftarrow Q(S_t, A_t) + \alpha \Big[ R_{t+1} + \gamma \max_{a'} Q(S_{t+1}, a') - Q(S_t, A_t) \Big]$$

**Algorithm:**
1. Initialize $Q(s, a)$ arbitrarily; $Q(\text{terminal}, \cdot) = 0$.
2. For each episode: initialize $S$.
3. Repeat until $S$ is terminal:
   - Choose $A$ from $S$ using $\varepsilon$-greedy from $Q$ (behavior policy).
   - Take action $A$, observe $R, S'$.
   - Update $Q(S, A) \leftarrow Q(S, A) + \alpha [R + \gamma \max_{a'} Q(S', a') - Q(S, A)]$.
   - Set $S \leftarrow S'$.

### 7.3 Q-Learning vs. SARSA

| Feature | SARSA | Q-Learning |
| :--- | :--- | :--- |
| **Learning Type** | **On-Policy** | **Off-Policy** |
| **Target Update** | Uses actual next action $Q(S_{t+1}, A_{t+1})$ | Uses greedy max $\max_{a'} Q(S_{t+1}, a')$ |
| **Behavior vs. Target Policy** | Same ($\varepsilon$-greedy) | Behavior is $\varepsilon$-greedy; target is greedy |
| **Cliff-Walking Behavior** | Learns **safer** path (accounts for $\varepsilon$ exploration risk) | Learns **optimal/riskier** path along the cliff edge |
| **Convergence** | Converges to $Q^\pi$ (or $Q^*$ if $\varepsilon \to 0$ GLIE) | Converges directly to $Q^*$ |

---

## 8. Model-Based Reinforcement Learning

### 8.1 Model-Free vs. Model-Based RL
- **Model-Free RL** (Monte Carlo, SARSA, Q-Learning): Learns value functions or policies directly from real environment interactions without estimating $P$ or $R$.
- **Model-Based RL**: Learns an internal **environment model** $(\hat{P}(s' \mid s, a), \hat{R}(s, a))$ from observed transitions and uses **planning** (simulating trajectories or applying DP updates on the model) to improve the policy/value function.

```
                  ┌──────────────────────┐
                  │   Environment Model  │
                  │  P(s'|s,a), R(s,a)   │
                  └──────┬────────┬──────┘
        Model Learning   │        │  Planning (Simulated Experience)
                         ▲        ▼
Real Experience ──►  Agent (Value / Policy)  ──► Actions
```

### 8.2 Dyna-Q Architecture
**Dyna-Q** integrates direct model-free RL, model learning, and planning in a single loop:
1. Observe state $S$, take $\varepsilon$-greedy action $A$, observe $R, S'$.
2. **Direct RL:** Update $Q(S, A)$ via Q-learning from real experience $(S, A, R, S')$.
3. **Model Learning:** Store/update $\text{Model}(S, A) \leftarrow (R, S')$.
4. **Planning ($n$ steps):** Repeat $n$ times:
   - Sample a previously visited state $S_{\text{sim}}$ and action $A_{\text{sim}}$ at random.
   - Query $(R_{\text{sim}}, S'_{\text{sim}}) \leftarrow \text{Model}(S_{\text{sim}}, A_{\text{sim}})$.
   - Update $Q(S_{\text{sim}}, A_{\text{sim}})$ using Q-learning on the simulated transition.

### 8.3 Advantages & Limitations of Model-Based RL
- **Advantages:** Much higher **sample efficiency** (fewer real-world interactions needed); supports lookahead planning (e.g., Monte Carlo Tree Search).
- **Limitations:** Higher **computational cost** per step; **model bias** (errors in the learned model compound during planning and can lead to suboptimal policies).

---

## 9. RTU Exam Practice Questions

1. **Short Answer:** Define Semi-Supervised Learning and explain its three core assumptions (smoothness, cluster, manifold).
2. **Short Answer:** Differentiate between Self-Training and Co-Training with one limitation of each.
3. **Medium Answer:** Define a Markov Decision Process (MDP). Write the Bellman Expectation and Bellman Optimality equations for $V(s)$ and $Q(s, a)$.
4. **Medium Answer:** Explain First-Visit and Every-Visit Monte Carlo policy evaluation. How does MC differ from TD learning?
5. **Long Answer:** Compare Policy Iteration and Value Iteration with their update equations and a worked example.
6. **Long Answer:** Write the algorithms and update equations for **Q-Learning** and **SARSA**. Differentiate between on-policy and off-policy learning using the cliff-walking example.
7. **Medium Answer:** What is Model-Based Reinforcement Learning? Explain the Dyna-Q architecture with a neat diagram.
