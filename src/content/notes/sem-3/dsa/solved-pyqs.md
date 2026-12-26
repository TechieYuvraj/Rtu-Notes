---
title: "Solved PYQs"
subject: "DSA"
semester: 3
year: 2
unitNumber: 99
description: "Solved Previous Year Question Papers (PYQs) for Data Structures and Algorithms (3CS4-05 / 3AID4-05) — 2025-26, Jan 2025, and Jan/Feb 2024."
topics: ["Solved PYQs", "RTU Exam Papers", "Stacks & Queues", "Linked Lists", "Trees & AVL", "Graphs & MST", "Sorting & Hashing"]
status: "published"
updatedAt: "2026-12-26"
---

## Overview

Complete, exam-ready solutions to **RTU B.Tech III Semester** Previous Year Question Papers for **Data Structures and Algorithms (3CS4-05 / 3AID4-05)**, arranged in **descending order of exam date**:

1. **2025–26** (`3E1202` — III Sem Main & Back)
2. **January 2025** (`3E1202` — III Sem Main/Back)
3. **January/February 2024** (`3E1202` — III Sem Main & Back)

---

## 2025–26 — III Sem (Main & Back) (`3E1202`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Define stack and mention two applications?**
- A **stack** is a linear data structure following **LIFO (Last-In, First-Out)** order, where insertions (`push`) and deletions (`pop`) occur at one end (`top`).
- **Applications:** Function call stack (recursion), infix-to-postfix conversion / expression evaluation, undo/redo in editors.

**Q.2 What is the difference between static and dynamic arrays?**
- **Static array:** Fixed size allocated at compile time on the stack/data segment; cannot grow or shrink at runtime.
- **Dynamic array:** Size allocated at runtime on the heap (`malloc`/`realloc` or `new`); can resize dynamically.

**Q.3 Write postfix expression for `(A+B) * (C-D)`**
$$\mathbf{AB+CD-*}$$

**Q.4 Differentiate between circular queue and priority queue.**
- **Circular queue:** FIFO structure where the last position wraps around to the first (`(rear + 1) % size`) to reuse freed slots.
- **Priority queue:** Elements are dequeued based on **priority** rather than strict arrival order.

**Q.5 List advantages of linked list over arrays.**
1. Dynamic size (grows/shrinks at runtime without reallocation).
2. $O(1)$ insertion and deletion at known positions (no element shifting).
3. Efficient memory utilization without contiguous block requirement.

**Q.6 Write the time complexity of quick sort in best and worst case.**
- **Best Case:** $O(n \log n)$ (balanced partitions).
- **Worst Case:** $O(n^2)$ (already sorted/reverse-sorted array with poor pivot choice).

**Q.7 What is difference between AVL Tree and B-Tree.**
- **AVL Tree:** Self-balancing **binary** search tree (max 2 children, balance factor $\in \{-1, 0, 1\}$), ideal for in-memory search.
- **B-Tree:** Self-balancing **multi-way** search tree (each node holds many keys/children), optimized for disk/database indexing.

**Q.8 Define BFS and DFS in graph traversal.**
- **BFS (Breadth-First Search):** Level-by-level traversal starting from a source vertex using a **Queue**.
- **DFS (Depth-First Search):** Explores as deep as possible along each branch before backtracking using a **Stack / Recursion**.

**Q.9 Write the function of hash function in hashing.**
- A **hash function** $h(k)$ maps a large/arbitrary search key $k$ into a fixed-range array index $[0, m-1]$ for $O(1)$ average-time lookup in a hash table.

**Q.10 State Dijkstra's Algorithm in one line.**
- A greedy algorithm that finds the **shortest paths from a single source vertex to all other vertices** in a weighted graph with **non-negative** edge weights.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Convert `(5 + 2) * (8 - 3)` into postfix and evaluate:**
- **Postfix:** `5 2 + 8 3 - *`
- **Evaluation using Stack:**
  - Push `5`, `2` $\to$ `+` pops `2, 5` $\to$ pushes `7`.
  - Push `8`, `3` $\to$ `-` pops `3, 8` $\to$ pushes `5`.
  - `*` pops `5, 7` $\to$ pushes `7 * 5 = 35`.
- **Result:** **`35`**.

**Q.2 Explain Round Robin scheduling using queue with an example.**
- **Round Robin (RR)** assigns each ready process a fixed **time quantum ($q$)** in a **FIFO circular queue**:
  - Process at `front` runs for up to $q$ units.
  - If it finishes, it exits; if remaining burst $> 0$, it is preempted and re-enqueued at `rear`.
- *Example ($q = 4\text{ ms}$):* Processes $P_1(6), P_2(3), P_3(5)$ in queue $[P_1, P_2, P_3]$ $\to$ $P_1$ runs $0\text{--}4$ (rem 2, re-queued) $\to$ $P_2$ runs $4\text{--}7$ (done) $\to$ $P_3$ runs $7\text{--}11$ (rem 1, re-queued) $\to$ $P_1$ runs $11\text{--}13$ (done) $\to$ $P_3$ runs $13\text{--}14$ (done).

**Q.3 (a) Short notes on singly and doubly linked list:**
- **Singly Linked List (SLL):** Each node has `[data | next]`; traverses forward only; less memory overhead.
- **Doubly Linked List (DLL):** Each node has `[prev | data | next]`; supports bidirectional traversal and $O(1)$ deletion given a node pointer.
**(b) Compare linked list with arrays:** Arrays offer $O(1)$ random access and better cache locality with fixed size, whereas linked lists offer $O(1)$ insertions/deletions and dynamic size at the cost of extra pointer memory and $O(n)$ sequential access.

**Q.4 Sort `15, 8, 3, 20, 10` using Heap Sort with explanation.**
1. **Build Max-Heap:** `[20, 15, 3, 8, 10]` (since $20$ swaps with $8$ then $15$).
2. **Extract-Max & Heapify:**
   - Swap `20` & `10` $\to$ heapify `[10, 15, 3, 8]` $\to$ `[15, 10, 3, 8 | 20]`
   - Swap `15` & `8` $\to$ heapify `[8, 10, 3]` $\to$ `[10, 8, 3 | 15, 20]`
   - Swap `10` & `3` $\to$ heapify `[3, 8]` $\to$ `[8, 3 | 10, 15, 20]`
   - Swap `8` & `3` $\to$ `[3 | 8, 10, 15, 20]`
- **Sorted Output:** **`[3, 8, 10, 15, 20]`**.

**Q.5 Find Minimum Spanning Tree of the given graph using Prim's algorithm.**
- Starting at vertex `A`:
  1. Min edge from `{A}`: **`A–C` (2)** $\to$ Visited `{A, C}`
  2. Min edge from `{A, C}`: **`C–B` (1)** $\to$ Visited `{A, C, B}`
  3. Min edge from `{A, C, B}`: **`B–D` (5)** $\to$ Visited `{A, C, B, D}`
  4. Min edge from `{A, C, B, D}`: **`D–E` (2)** $\to$ Visited `{A, C, B, D, E}`
  5. Min edge from `{A, C, B, D, E}`: **`E–F` (3)** $\to$ Visited `{A, C, B, D, E, F}`
- **Total MST Weight** $= 2 + 1 + 5 + 2 + 3 = \mathbf{13}$.

**Q.6 What is hashing? Explain Collision resolution techniques.**
- **Hashing** maps keys to table indices via $h(k)$. A **collision** occurs when $h(k_1) = h(k_2)$ for $k_1 \ne k_2$.
- **Techniques:**
  1. **Separate Chaining:** Each slot holds a linked list of colliding keys.
  2. **Open Addressing:** Probes for the next empty slot: *Linear Probing* ($h + i$), *Quadratic Probing* ($h + i^2$), and *Double Hashing* ($h_1 + i \cdot h_2$).

**Q.7 Explain bubble sort and quick sort algorithm with complexity.**
- **Bubble Sort:** Repeatedly compares adjacent pairs and swaps if out of order, bubbling the largest element to the end each pass. *Complexity:* Best $O(n)$ (with early-exit flag), Avg/Worst $O(n^2)$, Space $O(1)$.
- **Quick Sort:** Divide-and-conquer: picks a pivot, partitions array into elements $\le$ pivot and $>$ pivot, and recursively sorts both halves. *Complexity:* Best/Avg $O(n \log n)$, Worst $O(n^2)$, Space $O(\log n)$ stack.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Explain Heap Sort? Build max heap for `[9, 4, 7, 1, 5, 3]` and show array after first two extract-max operations.**
- **Heap Sort:** Builds a max-heap in $O(n)$ bottom-up, then repeatedly swaps root (max) with the last element and restores the heap property via `heapify` in $O(\log n)$. Total time: $O(n \log n)$, Space: $O(1)$.
- **Build Max-Heap on `[9, 4, 7, 1, 5, 3]`:**
  - `i = 2` (`7`): children `3` $\le 7$ (OK).
  - `i = 1` (`4`): max child `5` $> 4 \implies$ swap $\to$ `[9, 5, 7, 1, 4, 3]`.
  - `i = 0` (`9`): children `5, 7` $\le 9$ (OK).
  - **Max-Heap:** **`[9, 5, 7, 1, 4, 3]`**.
- **1st Extract-Max (`9`):** Swap `9` and `3` $\to$ `[3, 5, 7, 1, 4 | 9]`, heapify index `0` (swap `3` with `7`) $\to$ **`[7, 5, 3, 1, 4 | 9]`**.
- **2nd Extract-Max (`7`):** Swap `7` and `4` $\to$ `[4, 5, 3, 1 | 7, 9]`, heapify index `0` (swap `4` with `5`) $\to$ **`[5, 4, 3, 1 | 7, 9]`**.

**Q.2 Describe Binary Search on a sorted array. Provide Iterative algorithm and complexities.**
```text
BinarySearch(A, n, key):
  low = 0, high = n - 1
  while low <= high:
    mid = low + (high - low) / 2
    if A[mid] == key: return mid
    else if A[mid] < key: low = mid + 1
    else: high = mid - 1
  return -1
```
- **Complexities:** Best Case $O(1)$ (middle element matches), Average & Worst Case $O(\log n)$.

**Q.3 Explain difference between B-tree and B+ tree. Mention one scenario where B+ tree is preferred.**
- **B-Tree:** Keys and data pointers are stored in **both internal and leaf nodes**; sequential scan requires tree traversal.
- **B+ Tree:** Internal nodes store **only routing keys**; **all data pointers reside in leaf nodes**, which are **linked together in a doubly/singly linked list**.
- **Preferred Scenario:** **Database indexing (MySQL/PostgreSQL B+ Tree indexes)** and file systems, where **range queries** (`WHERE id BETWEEN 100 AND 500`) benefit from fast sequential leaf-node traversal and higher branching factor.

**Q.4 Infix-to-postfix conversion using stack for `(A+B)*(C-D)/E`:**

| Token | Action | Stack | Postfix Output |
| :--- | :--- | :--- | :--- |
| `(` | Push | `(` | `` |
| `A` | Output | `(` | `A` |
| `+` | Push | `(+` | `A` |
| `B` | Output | `(+` | `AB` |
| `)` | Pop till `(` | `` | `AB+` |
| `*` | Push | `*` | `AB+` |
| `(` | Push | `*(` | `AB+` |
| `C` | Output | `*(` | `AB+C` |
| `-` | Push | `*(-` | `AB+C` |
| `D` | Output | `*(-` | `AB+CD` |
| `)` | Pop till `(` | `*` | `AB+CD-` |
| `/` | Pop `*` (equal prec), Push `/` | `/` | `AB+CD-*` |
| `E` | Output | `/` | `AB+CD-*E` |
| End | Pop remaining | `` | **`AB+CD-*E/`** |

**Q.5 Algorithm for circular queue using array (size `MAX`), with full and empty detection:**
```text
Init: front = -1, rear = -1
isEmpty(): return (front == -1)
isFull():  return ((rear + 1) % MAX == front)

enqueue(x):
  if isFull(): print "Overflow"; return
  if isEmpty(): front = rear = 0
  else: rear = (rear + 1) % MAX
  Q[rear] = x

dequeue():
  if isEmpty(): print "Underflow"; return
  val = Q[front]
  if front == rear: front = rear = -1
  else: front = (front + 1) % MAX
  return val
```

---

## January 2025 — III Sem (Main / Back) (`3E1202`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Define Stack:** Linear LIFO data structure with `push` and `pop` at `top`.
**Q.2 Operations on stacks:** `push()`, `pop()`, `peek()/top()`, `isEmpty()`, `isFull()`.
**Q.3 Queue:** Linear **FIFO (First-In, First-Out)** data structure; insertions at `rear`, deletions at `front`.
**Q.4 Priority queue:** Abstract data type where each element has a priority and the highest/lowest priority element is served first.
**Q.5 Hash table:** Array-backed data structure using a hash function to map keys to bucket indices for $O(1)$ average lookup.
**Q.6 Sorting:** Arranging records in ascending or descending order of a key field.
**Q.7 Header node:** A special dummy node at the beginning of a linked list storing metadata (like node count or min/max) and simplifying edge cases.
**Q.8 Thread (Threaded Binary Tree):** Replacing `NULL` child pointers in a binary tree with pointers (**threads**) to the in-order predecessor/successor for stackless traversal.
**Q.9 Graph traversal:** Systematically visiting every reachable vertex of a graph (BFS and DFS).
**Q.10 Adjacency matrix:** An $n \times n$ matrix $A$ where $A[i][j] = 1$ (or weight $w$) if an edge exists from vertex $i$ to $j$, else $0$.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Write a program to generate Fibonacci numbers.**
```c
#include <stdio.h>
int main() {
    int n, a = 0, b = 1, c;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        printf("%d ", a);
        c = a + b; a = b; b = c;
    }
    return 0;
}
```

**Q.2 Implement a deque with the help of an array:** Maintain circular `front` and `rear` indices supporting `insertFront` (`front = (front - 1 + MAX) % MAX`), `insertRear`, `deleteFront`, and `deleteRear`.

**Q.3 Algorithm for sequential (linear) search:** Iterate $i = 0 \dots n-1$; if `A[i] == key` return `i`; else return `-1`. Time: Best $O(1)$, Worst/Avg $O(n)$.

**Q.4 Doubly linked list:** *(See 2025–26 Part B Q.3(a).)*

**Q.5 Construct binary expression tree for `(2x + 5) * (3x - y + 8)`:**
- Root is `*`; Left subtree: `+` with children `* (2, x)` and `5`; Right subtree: `+` with left `- (* (3, x), y)` and right `8`.

**Q.6 Graph `A, B, C, D, E` with edges `e1(A-B), e2(B-C), e3(C-D), e4(A-D), e5(C-E), e6(D-E), e7(E-E)`:**
- **(a) Adjacency Matrix** (rows/cols `A,B,C,D,E`):
  `A:[0,1,0,1,0]`, `B:[1,0,1,0,0]`, `C:[0,1,0,1,1]`, `D:[1,0,1,0,1]`, `E:[0,0,1,1,1]`.
  **Path Matrix:** All $1$s ($5\times 5$) since every vertex reaches every other vertex.
- **(b) Starting from `A`:**
  - **DFS:** `A -> B -> C -> D -> E`
  - **BFS:** `A -> B -> D -> C -> E`

**Q.7 Directed vs Undirected Graph:** Directed graphs (digraphs) have ordered edges $(u, v)$ with in-degree/out-degree and asymmetric adjacency matrix; undirected graphs have unordered edges $\{u, v\}$ with symmetric adjacency matrix.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Postfix-to-Infix algorithm & convert `100, 8, 3, *, 50, 2, -, +, -`:**
- **Algorithm:** Scan left-to-right; push operands onto stack; on operator `op`, pop `op2` then `op1` and push `"(" + op1 + op + op2 + ")"`.
- **Conversion:**
  - `8, 3, *` $\to$ `(8 * 3)`
  - `50, 2, -` $\to$ `(50 - 2)`
  - `+` $\to$ `((8 * 3) + (50 - 2))`
  - `-` $\to$ **`100 - ((8 * 3) + (50 - 2))`** *(evaluates to $28$)*.

**Q.2 (a) Queue using Array:** `front = 0, rear = -1`; `enqueue` increments `rear`; `dequeue` increments `front`.
**(b) Header linked list:** Grounded header (last node points to `NULL`) or Circular header (last node points back to header), storing list length in header.

**Q.3 Performance analysis of sorting techniques:**

| Algorithm | Best | Average | Worst | Space | Stable? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Bubble Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes |
| **Insertion Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes |
| **Radix Sort** | $O(d(n+k))$ | $O(d(n+k))$ | $O(d(n+k))$ | $O(n+k)$ | Yes |
| **Heap Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(1)$ | No |

**Q.4 Tree traversal:** Visiting every node once: **Preorder** (`Root, Left, Right`), **Inorder** (`Left, Root, Right` — yields sorted order in BST), **Postorder** (`Left, Right, Root` — used for deletion/postfix).

**Q.5 (a) Graph operations:** Insert/delete vertex, insert/delete edge, BFS/DFS, shortest path, MST.
**(b) Warshall's Modified Algorithm (Floyd–Warshall / Transitive Closure):** Computes all-pairs reachability (or shortest paths) in $O(V^3)$ time:
$P^{(k)}[i][j] = P^{(k-1)}[i][j] \lor (P^{(k-1)}[i][k] \land P^{(k-1)}[k][j])$.

---

## January/February 2024 — III Sem (Main & Back) (`3E1202`)

### Part A — Short Answer Questions ($10 \times 2 = 20$ Marks)

**Q.1 Data structure:** Systematic way of organizing, storing, and accessing data efficiently in memory.
**Q.2 Asymptotic Notations:** Big-$O$ (upper bound), Omega $\Omega$ (lower bound), Theta $\Theta$ (tight bound).
**Q.3 Linear vs Non-linear:** Linear structures arrange elements sequentially (Array, Stack, Queue, Linked List); Non-linear arrange elements hierarchically or in networks (Tree, Graph).
**Q.4 Linked list & types:** Dynamic node collection linked via pointers; types: Singly, Doubly, Circular, and Circular Doubly linked lists.
**Q.5 Applications of stacks:** Recursion, expression evaluation, backtracking, syntax parsing.
**Q.6 Complete Binary Tree:** Every level except possibly the last is completely filled, and all nodes in the last level are as far left as possible.
**Q.7 Static vs Dynamic memory allocation:** Static allocates fixed size at compile time (stack/global); Dynamic allocates variable size at runtime on heap (`malloc`/`calloc`/`free`).
**Q.8 Minimum Spanning Tree (MST):** A spanning tree of a connected, undirected weighted graph whose sum of edge weights is minimum.
**Q.9 Abstract Data Type (ADT):** A logical model defining data and supported operations independent of implementation (e.g., Stack ADT).
**Q.10 Tree vs Graph:** Tree is a connected acyclic graph with $V - 1$ edges and a single root; Graph can have cycles, disconnected components, and arbitrary edges.

---

### Part B — Analytical / Problem Solving ($5 \times 4 = 20$ Marks)

**Q.1 Tower of Hanoi:** Move $n$ disks from `src` to `dest` using `aux` in $2^n - 1$ moves:
`TOH(n, src, aux, dest)`: move `n-1` (`src -> aux`), move disk `n` (`src -> dest`), move `n-1` (`aux -> dest`).

**Q.2 Address of `A[15, 25]` in `A[-15..10, 15..40]`, Base $B = 100$, $w = 4\text{ bytes}$:**
- Number of rows $m = 10 - (-15) + 1 = 26$; Number of cols $n = 40 - 15 + 1 = 26$. *(Note: row index `15` exceeds upper bound `10` as printed; using the formula directly:)*
  - **Row-Major:** $100 + 4[(15 - (-15))\cdot 26 + (25 - 15)] = 100 + 4[780 + 10] = \mathbf{3260}$.
  - **Column-Major:** $100 + 4[(25 - 15)\cdot 26 + (15 - (-15))] = 100 + 4[260 + 30] = \mathbf{1260}$.

**Q.3 Insert node at specific location in circular linked list:** Traverse to node `pos - 1` (`temp`), set `newNode->next = temp->next`, `temp->next = newNode`.

**Q.4 Binary tree from In-order `Q, B, K, C, F, A, G, P, E, D, H, R` and Pre-order `G, B, Q, A, C, K, F, P, D, E, R, H`:**
- Root = **`G`**
  - Left of `G`: **`B`** (`left: Q`, `right: A` $\to$ `left of A: C` (`left: K`, `right: F`))
  - Right of `G`: **`P`** (`right: D` $\to$ `left: E`, `right: R` (`left: H`))

**Q.5 Priority Queue:** Implemented via unsorted/sorted arrays, linked lists, or **Binary Heap** ($O(\log n)$ insert/extract). *Applications:* CPU scheduling, Dijkstra's algorithm, Huffman coding.

**Q.6 Convert `A+(B*C-(D/E^F)*G)*H` to postfix:**
$$\mathbf{ABC*DEF\textasciicircum/G*-H*+}$$

**Q.7 Singly vs Circular Linked List:** In SLL, last node's `next` is `NULL`; in CLL, last node points back to `head`. *Advantages:* Round-robin traversal from any node; *Disadvantage:* Risk of infinite loop if termination condition (`ptr != head`) is mishandled.

---

### Part C — Descriptive / Analytical ($3 \times 10 = 30$ Marks)

**Q.1 Spanning tree & Kruskal's algorithm for given graph ($V_1\dots V_6$):**
- Sort edges: `(V1,V4)=1, (V1,V2)=2, (V2,V4)=3, (V1,V5)=4, (V4,V3)=5, (V2,V3)=6, (V2,V6)=7, (V3,V6)=8, (V4,V5)=9`.
- Select non-cycle edges greedily: `(V1,V4)=1`, `(V1,V2)=2`, `(V1,V5)=4`, `(V4,V3)=5`, `(V2,V6)=7`.
- **MST Weight** $= 1 + 2 + 4 + 5 + 7 = \mathbf{19}$.

**Q.2 AVL Tree & Balance Factor (`BF = height(Left) - height(Right) in {-1, 0, 1}`):**
- Inserting `21, 26, 30, 9, 4, 14, 28, 18, 15, 10, 2, 3, 7` triggers:
  - `30`: RR rotation at `21` $\to$ `26(21, 30)`.
  - `4`: LL rotation at `21` $\to$ `9(4, 21)`.
  - `14`: LR rotation at `26` $\to$ `21` becomes root (`9(4,14)`, `26(-,30)`).
  - `28`: RL rotation at `26` $\to$ `28(26, 30)`.
  - `15`: RL rotation at `14` $\to$ `15(14, 18)`.
  - `3`: LR rotation at `4` $\to$ `3(2, 4)`.
- Final balanced root: **`21`** with height $4$.

**Q.3 Hashing & collision, advantages/disadvantages:** *(See 2025–26 Part B Q.6; Advantage: $O(1)$ average lookup; Disadvantage: $O(n)$ worst-case on collisions, no ordered range queries.)*

**Q.4 Insertion sort on `68, 17, 26, 54, 77, 93, 31, 44, 55, 20`:**
- Pass-by-pass insertion produces **`[17, 20, 26, 31, 44, 54, 55, 68, 77, 93]`**.

**Q.5 Doubly linked list algorithms:**
- **(a) Insert at middle (`pos`):** Advance `temp` to `pos - 1`; `new->next = temp->next; new->prev = temp; if(temp->next) temp->next->prev = new; temp->next = new;`
- **(b) Delete last node:** Traverse to `last` where `last->next == NULL`; `last->prev->next = NULL; free(last);` (if single node, `head = NULL`).
