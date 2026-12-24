---
title: "Unit 2: Queues & Linked Lists"
subject: "DSA"
semester: 3
year: 2
unitNumber: 2
description: "Complete RTU 3rd Sem (3CS4-05) DSA Unit 2 notes: Queue Operations & Array Representation, Queue using Stacks, Round Robin Scheduling, Circular Queue, DeQueue, Priority Queue, Singly Linked List Operations & Reversal, Circular, Doubly & Header Linked Lists."
topics:
  - "Queue Operations & Array Representation"
  - "Queue Using Stacks & Round Robin"
  - "Circular Queue, DeQueue & Priority Queue"
  - "Singly Linked List & Reversal"
  - "Circular, Doubly & Header Linked Lists"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Queues: Basic Operations & Array Representation

A **Queue** is a linear data structure following the **FIFO (First-In, First-Out)** principle: insertions occur at **`rear`** (`enqueue`) and deletions occur at **`front`** (`dequeue`).

### Linear Array Representation
Initialize `front = -1, rear = -1` in `queue[MAX]`:
- **`enqueue(x)`**: If `rear == MAX - 1` $\to$ Overflow; else if `front == -1`, set `front = 0`, then `queue[++rear] = x` ($O(1)$).
- **`dequeue()`**: If `front == -1 || front > rear` $\to$ Underflow; else return `queue[front++]` (reset `front = rear = -1` when `front > rear`) ($O(1)$).
- **Limitation**: Suffers from **false overflow** when `rear == MAX - 1` even if earlier slots (`0..front-1`) were freed by dequeues.

---

## 2. Queue Using Stacks & Round Robin Application

### Implementing a Queue Using Two Stacks (`S1`, `S2`)
- **Method 1 (Costly Enqueue)**: To `enqueue(x)`, move all elements from `S1` to `S2`, push `x` to `S1`, move all back to `S1` ($O(n)$ enqueue, $O(1)$ dequeue).
- **Method 2 (Costly Dequeue — $O(1)$ Amortized)**:
  - `enqueue(x)`: Simply `S1.push(x)` ($O(1)$).
  - `dequeue()`: If `S2` is empty, pop all elements from `S1` and push into `S2` (reversing order); then `S2.pop()`.

### Application: Round Robin CPU Scheduling
In operating systems, a **Circular Ready Queue** holds processes waiting for the CPU:
1. Each process gets a fixed **time quantum ($q$)** in FIFO order.
2. If it finishes within $q$, it exits; otherwise, it is **preempted** and re-enqueued at the `rear` of the ready queue.
3. Guarantees starvation-free, fair CPU sharing.

---

## 3. Circular Queues, DeQueue & Priority Queues

### Circular Queue
Overcomes false overflow by wrapping `front` and `rear` around using modulo arithmetic:
- **Empty**: `front == -1`
- **Full**: `(rear + 1) % MAX == front`
- **Enqueue**: `rear = (rear + 1) % MAX; q[rear] = x;` (set `front = 0` if first element)
- **Dequeue**: `val = q[front];` if `front == rear`, set `front = rear = -1`; else `front = (front + 1) % MAX`.

### DeQueue (Double-Ended Queue)
Allows insertion and deletion at **both `front` and `rear`**:
- **Input-Restricted DeQueue**: Insertion at only one end (`rear`), deletion at both ends.
- **Output-Restricted DeQueue**: Deletion at only one end (`front`), insertion at both ends.

### Priority Queue
Each element has an associated **priority**; the highest-priority element is dequeued first (FIFO breaks ties).
- **Implementations**: Unsorted/sorted array ($O(n)$ dequeue or enqueue), Linked List, or **Binary Heap** (**$O(\log n)$** insert and extract-max/min, **$O(1)$** peek).

---

## 4. Linked Lists: Introduction & Singly Linked List (SLL)

A **Linked List** is a dynamic linear data structure of **nodes** stored at non-contiguous memory locations. Each node in a **Singly Linked List** contains `data` and a `next` pointer to the next node (`NULL` at the last node).

### Operations on a Singly Linked List

| Operation | Procedure Summary | Time Complexity |
| :--- | :--- | :---: |
| **Traversal / Search** | Start at `head`, follow `temp = temp->next` until `NULL` or key found | $O(n)$ |
| **Insert at Beginning** | `newNode->next = head; head = newNode;` | $O(1)$ |
| **Insert at End** | Traverse to last node (`temp->next == NULL`), set `temp->next = newNode` | $O(n)$ |
| **Insert at Position $k$** | Traverse to $(k-1)$-th node, `newNode->next = temp->next; temp->next = newNode;` | $O(n)$ |
| **Delete at Beginning** | `temp = head; head = head->next; free(temp);` | $O(1)$ |
| **Delete at End / Key** | Track `prev` and `curr`, bypass `prev->next = curr->next; free(curr);` | $O(n)$ |

### Reversing a Singly Linked List (Iterative 3-Pointer Method)
```c
struct Node* reverseList(struct Node* head) {
    struct Node *prev = NULL, *curr = head, *next = NULL;
    while (curr != NULL) {
        next = curr->next;   // Save next node
        curr->next = prev;   // Reverse link
        prev = curr;         // Advance prev
        curr = next;         // Advance curr
    }
    return prev;             // New head (O(n) time, O(1) space)
}
```

### Advantages & Disadvantages of Singly Linked List
- **Advantages**: Dynamic size (no pre-allocation/overflow), $O(1)$ insertion/deletion at head or given predecessor, no shifting of elements.
- **Disadvantages**: No random access ($O(n)$ lookup), extra memory per node for `next` pointer, poor cache locality, cannot traverse backward.

---

## 5. Circular, Doubly & Header Linked Lists

| Variant | Structure & Key Feature | Best Use Case |
| :--- | :--- | :--- |
| **Circular Linked List (CLL)** | Last node's `next` points back to `head` (no `NULL`) | Round Robin scheduling, circular buffers |
| **Doubly Linked List (DLL)** | Each node has `prev`, `data`, `next` pointers | Bidirectional traversal, $O(1)$ delete given node, LRU cache |
| **Header Linked List** | Starts with a special dummy **`header` node** (stores metadata/count) | Eliminates `head == NULL` edge cases; **Grounded** (ends with `NULL`) or **Circular** (ends at `header`) |

---

## Important RTU Exam Questions

1. What is a **Circular Queue**? Write algorithms for `enqueue` and `dequeue` in a circular queue using an array.
2. Explain how to implement a **Queue using two Stacks**.
3. Define **DeQueue** and **Priority Queue**. Explain the **Round Robin** scheduling application of queues.
4. Write C functions to **insert, delete, and reverse** a **Singly Linked List**.
5. Compare **Array vs. Singly Linked List** and **Singly vs. Doubly vs. Circular Linked Lists**.
6. What is a **Header Linked List**? Differentiate between Grounded and Circular Header Linked Lists.
