---
title: "Unit 3: Searching & Sorting Techniques"
subject: "DSA"
semester: 3
year: 2
unitNumber: 3
description: "Complete RTU 3rd Sem (3CS4-05) DSA Unit 3 notes: Sequential & Binary Search, Sorting Concepts (Stability, In-Place, Adaptive), Bubble, Insertion, Selection, Quick, Merge, Heap, Counting, and Radix Sort with complexities and algorithms."
topics:
  - "Sequential & Binary Search"
  - "Sorting Concepts & Complexity Table"
  - "Bubble, Insertion & Selection Sort"
  - "Quick, Merge & Heap Sort"
  - "Counting & Radix Sort"
status: "published"
updatedAt: "2026-12-23"
---

## 1. Searching Techniques

| Feature | Sequential (Linear) Search | Binary Search |
| :--- | :--- | :--- |
| **Prerequisite** | None (works on unsorted data) | Array must be **sorted** |
| **Data Structure** | Arrays & Linked Lists | Arrays (needs $O(1)$ random access) |
| **Best / Avg / Worst Time** | $O(1)$ / $O(n)$ / $O(n)$ | $O(1)$ / $O(\log n)$ / $O(\log n)$ |
| **Space Complexity** | $O(1)$ | $O(1)$ iterative, $O(\log n)$ recursive |

### Binary Search Algorithm
```c
int binarySearch(int arr[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == key) return mid;
        else if (arr[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}
```

---

## 2. Sorting: Basic Concepts & Complexity Summary

- **Stable Sort**: Preserves the relative order of equal keys (e.g., Merge, Insertion, Bubble, Counting, Radix).
- **In-Place Sort**: Uses $O(1)$ (or $O(\log n)$ stack) extra memory.
- **Adaptive Sort**: Runs faster on partially/nearly sorted inputs (e.g., Insertion Sort, optimized Bubble Sort).
- **Internal vs. External Sorting**: Data fits in RAM vs. resides on disk (External Merge Sort).

### Master Complexity Comparison

| Algorithm | Best | Average | Worst | Extra Space | Stable? | In-Place? |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Bubble Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes | Yes |
| **Insertion Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | Yes | Yes |
| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | No | Yes |
| **Quick Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | $O(\log n)$ | No | Yes |
| **Merge Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ | Yes | No |
| **Heap Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(1)$ | No | Yes |
| **Counting Sort** | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | $O(n + k)$ | Yes | No |
| **Radix Sort** | $O(d(n+b))$ | $O(d(n+b))$ | $O(d(n+b))$ | $O(n + b)$ | Yes | No |

---

## 3. Elementary Sorting Algorithms ($O(n^2)$)

### 1. Bubble Sort
Repeatedly compares adjacent elements and swaps them if out of order; after pass $i$, the $i$-th largest element settles at the end. An early-exit `swapped` flag achieves **$O(n)$ best case** on sorted input.

### 2. Insertion Sort
Builds the sorted prefix one element at a time by shifting larger elements right and inserting `key = arr[i]` into its proper position. Best choice for **small** or **nearly sorted** arrays.

### 3. Selection Sort
In pass $i$, finds the minimum element in `arr[i..n-1]` and swaps it with `arr[i]`. Performs the **minimum number of swaps** ($n - 1$), making it useful when writes are expensive, though always $O(n^2)$ comparisons.

---

## 4. Divide-and-Conquer & Heap Sorts ($O(n \log n)$)

### 4. Quick Sort
1. **Partition**: Pick a `pivot` (e.g., last/median element), place smaller elements left and larger elements right, returning pivot's final index `p`.
2. **Recurse**: Sort `arr[low..p-1]` and `arr[p+1..high]`.
- *Average*: $T(n) = 2T(n/2) + O(n) \implies O(n \log n)$.
- *Worst Case*: $O(n^2)$ when pivot is always smallest/largest (mitigated via **Randomized Quick Sort** or median-of-three).

### 5. Merge Sort
1. **Divide**: Split array at `mid = (low + high) / 2`.
2. **Conquer**: Recursively sort left and right halves.
3. **Combine**: Merge two sorted subarrays in $O(n)$ time.
- Guarantees **$O(n \log n)$** in all cases and is **stable**; preferred for **Linked Lists** and **External Sorting**.

### 6. Heap Sort
Uses a **Max-Heap** (array-based complete binary tree where `arr[i] >= arr[2i+1], arr[2i+2]`):
1. **Build Max-Heap** from bottom up in **$O(n)$** time.
2. Repeatedly swap root (`arr[0]`, maximum) with the last element, reduce heap size by $1$, and call `heapify(0)` in $O(\log n)$ time.
- Total time: **$O(n \log n)$** worst-case with **$O(1)$** extra space.

---

## 5. Non-Comparison Linear-Time Sorts

*(Comparison-based sorts have a lower bound of $\Omega(n \log n)$. Counting and Radix sort beat this by not comparing keys.)*

### 7. Counting Sort
Sorts integers in a known small range $[0, k]$:
1. Count frequency of each value in `count[0..k]`.
2. Compute **prefix sums** in `count[]` to determine final positions.
3. Traverse input **right-to-left** and place elements into `output[]` (preserving **stability**).
- Time & Space: **$O(n + k)$**.

### 8. Radix Sort
Sorts $d$-digit numbers in base $b$ digit-by-digit from **Least Significant Digit (LSD)** to **Most Significant Digit (MSD)**, using a **stable** sort (Counting Sort) at each digit pass.
- Time: **$O(d(n + b))$**; linear when $d$ and $b$ are constants.

---

## Important RTU Exam Questions

1. Write and trace **Binary Search** and compare it with **Sequential Search**.
2. Explain **Quick Sort** with partition algorithm and derive its **average and worst-case** time complexity.
3. Trace **Merge Sort** and **Heap Sort** on an example array (e.g., `{38, 27, 43, 3, 9, 82, 10}`) and compare their space/stability trade-offs.
4. Explain **Insertion Sort** and **Selection Sort**; why is Insertion Sort adaptive?
5. Explain **Counting Sort** and **Radix Sort** with a dry run on 3-digit numbers.
