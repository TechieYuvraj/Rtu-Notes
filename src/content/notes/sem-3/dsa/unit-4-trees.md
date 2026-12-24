---
title: "Unit 4: Trees"
subject: "DSA"
semester: 3
year: 2
unitNumber: 4
description: "Complete RTU 3rd Sem (3CS4-05) DSA Unit 4 notes: Tree Terminology & Properties, Binary Trees (Array & Linked Representation), Operations & Recursive Traversals (Inorder, Preorder, Postorder), Binary Search Tree (BST), AVL Tree Rotations, B-Tree, B+ Tree, and Threaded Binary Tree."
topics:
  - "Tree Properties & Binary Trees"
  - "Array & Linked Representation"
  - "Binary Tree Traversals"
  - "Binary Search Tree (BST)"
  - "AVL, B-Tree, B+ Tree & Threaded Tree"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Trees: Definition & Properties

A **Tree** is a non-linear, hierarchical data structure consisting of nodes connected by directed/undirected edges without cycles.

- **Key Terminology**: Root (topmost node), Parent, Child, Siblings, Leaf/External node (degree $0$), Internal node, Depth (edges from root), Height (longest path to a leaf).
- **Fundamental Properties**:
  1. A tree with $N$ nodes has exactly **$N - 1$ edges**.
  2. There is a **unique path** between any two nodes.

### Binary Tree & Special Types
A **Binary Tree** is a tree in which each node has **at most $2$ children** (`left` and `right`).
- Max nodes at level $i$ (root at level $0$): **$2^i$**.
- Max nodes in a binary tree of height $h$: **$2^{h+1} - 1$**.
- If $n_0 =$ leaf nodes and $n_2 =$ nodes with $2$ children, then **$n_0 = n_2 + 1$**.

| Type | Definition |
| :--- | :--- |
| **Strict / Full Binary Tree** | Every node has either **$0$ or $2$** children |
| **Complete Binary Tree** | All levels completely filled except possibly the last, which is filled **left-to-right** |
| **Perfect Binary Tree** | All internal nodes have $2$ children and all leaves are at the same level |
| **Skewed (Degenerate) Tree** | Every node has only $1$ child (behaves like a linked list, height $= N - 1$) |

---

## 2. Representation of Binary Trees

### A. Array (Sequential) Representation
Best suited for **Complete Binary Trees** (like Heaps). For $0$-based indexing at node $i$:
- **Left Child**: `2*i + 1`
- **Right Child**: `2*i + 2`
- **Parent**: `(i - 1) / 2`
*(Drawback: wastes large amounts of memory for sparse or skewed trees.)*

### B. Linked List Representation
Each node dynamically allocates space for data and two child pointers:
```c
struct Node {
    int data;
    struct Node *left, *right;
};
```

---

## 3. Operations & Recursive Binary Tree Traversals

Common operations include **Insertion** (at first available level-order slot), **Deletion** (replace target with deepest rightmost node and delete deepest), **Search**, and **Height/Count**.

### Recursive Traversals ($O(n)$ Time, $O(h)$ Stack Space)
1. **Inorder (`Left -> Root -> Right`)**: Gives **sorted order** in a BST.
2. **Preorder (`Root -> Left -> Right`)**: Used to clone/serialize a tree or generate prefix expressions.
3. **Postorder (`Left -> Right -> Root`)**: Used to delete/free a tree or evaluate postfix expressions.

```c
void inorder(struct Node* root) {
    if (!root) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}
```
*(A unique binary tree can be reconstructed from **Inorder + Preorder** or **Inorder + Postorder**.)*

---

## 4. Binary Search Tree (BST)

A **BST** is a binary tree satisfying the **ordering property** at every node:
- All keys in `root->left` are **$< \text{root->data}$**.
- All keys in `root->right` are **$> \text{root->data}$**.

### BST Operations ($O(h)$ Time: $O(\log n)$ Balanced, $O(n)$ Skewed)
- **Search / Insert**: Compare key with current node and move left or right until found or `NULL` is reached.
- **Delete (3 Cases)**:
  1. **Leaf node**: Simply remove it.
  2. **One child**: Replace node with its single child.
  3. **Two children**: Replace node's key with its **Inorder Successor** (minimum in right subtree) or **Inorder Predecessor** (maximum in left subtree), then delete that successor/predecessor.

---

## 5. AVL Tree (Self-Balancing BST)

An **AVL Tree** maintains height balance so search, insert, and delete stay **$O(\log n)$** in the worst case.
- **Balance Factor ($BF$)**: $BF(\text{node}) = \text{Height}(\text{Left}) - \text{Height}(\text{Right}) \in \{-1, 0, +1\}$.

### AVL Rotations (When $|BF| > 1$)

| Imbalance Case | Insertion Location | Rotation Required |
| :--- | :--- | :--- |
| **LL (Left-Left)** | Left subtree of Left child | **Single Right Rotation** |
| **RR (Right-Right)** | Right subtree of Right child | **Single Left Rotation** |
| **LR (Left-Right)** | Right subtree of Left child | **Left Rotation on child, then Right Rotation on node** |
| **RL (Right-Left)** | Left subtree of Right child | **Right Rotation on child, then Left Rotation on node** |

---

## 6. B-Tree, B+ Tree & Threaded Binary Tree

### B-Tree vs. B+ Tree (Multi-way Disk-Friendly Balanced Trees)

| Feature | B-Tree (Order $m$) | B+ Tree (Order $m$) |
| :--- | :--- | :--- |
| **Record/Data Pointers** | Stored in **both internal and leaf** nodes | Stored **only in leaf nodes** |
| **Internal Nodes** | Hold keys + child pointers + data pointers | Hold **routing keys + child pointers only** (higher fan-out) |
| **Leaf Linkage** | Leaves are not linked | Leaves are **linked in a sequential list** |
| **Range Queries** | Slower (requires tree traversal) | **Very fast** (scan linked leaves) |
| **Usage** | File systems | **DBMS Indexes** (MySQL InnoDB, PostgreSQL) |

### Threaded Binary Tree
In a standard linked binary tree with $n$ nodes, out of $2n$ pointers, **$n + 1$ pointers are `NULL`** (wasted).
- A **Threaded Binary Tree** replaces `NULL` pointers with **threads** pointing to the node's **inorder predecessor** (left thread) and/or **inorder successor** (right thread), using boolean flags `lthread`, `rthread`.
- **Advantage**: Enables **fast, non-recursive inorder traversal in $O(1)$ auxiliary space** (no stack needed).

---

## Important RTU Exam Questions

1. Define a **Binary Tree** and prove that $n_0 = n_2 + 1$. Compare array and linked representations.
2. Write recursive algorithms for **Inorder, Preorder, and Postorder** traversals. Construct a binary tree from given Inorder and Preorder traversals.
3. Explain **BST insertion and deletion** (all 3 cases) with examples.
4. Define **AVL Tree** and **Balance Factor**. Insert a sequence of keys (e.g., `10, 20, 30, 40, 50, 25`) showing all **LL, RR, LR, RL rotations**.
5. Differentiate between **B-Tree and B+ Tree**. Explain insertion in a B-Tree of order 3 or 4.
6. What is a **Threaded Binary Tree**? Explain one-way and two-way threaded binary trees and their advantages.
