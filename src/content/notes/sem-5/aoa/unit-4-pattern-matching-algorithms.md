---
title: "Unit 4: Pattern Matching Algorithms"
subject: "AOA"
semester: 5
year: 3
unitNumber: 4
description: "Complete RTU B.Tech (5IT4-05) Analysis of Algorithms Unit 4 notes: Naive String Matching, Rabin-Karp Rolling Hash Algorithm (with Spurious Hits), Knuth-Morris-Pratt (KMP) Matcher & Prefix Function (LPS), and Boyer-Moore Algorithm (Bad-Character & Good-Suffix Heuristics)."
topics:
  - "Naive String Matching Algorithm"
  - "Rabin-Karp Algorithm & Rolling Hash"
  - "Knuth-Morris-Pratt (KMP) Matcher & LPS Table"
  - "Boyer-Moore Algorithm"
status: "published"
updatedAt: "2026-12-24"
---

## 1. String Matching Problem & Naïve Algorithm

Given a **text** $T[1 \dots n]$ of length $n$ and a **pattern** $P[1 \dots m]$ of length $m$ ($m \le n$) over an alphabet $\Sigma$ ($|\Sigma| = d$), find all **valid shifts** $s$ ($0 \le s \le n - m$) such that:
$$T[s + 1 \dots s + m] = P[1 \dots m]$$

### Naïve String Matching Algorithm
Checks every possible shift $s = 0, 1, \dots, n - m$ by comparing $P[1 \dots m]$ with $T[s + 1 \dots s + m]$ left-to-right:
```text
for s = 0 to n - m:
    if P[1..m] == T[s+1 .. s+m]:
        print "Pattern occurs at shift", s
```
- **Preprocessing**: None ($O(1)$).
- **Time Complexity**: **Best Case** $O(n)$ (first char mismatches every time); **Worst Case** **$O((n - m + 1)m) = O(nm)$** (e.g., $T = \text{AAAA...A}$, $P = \text{AAAB}$).
- **Space Complexity**: $O(1)$.

---

## 2. Rabin–Karp Algorithm

Uses **hashing** to compare the pattern hash $p$ with the current $m$-character text window hash $t_s$ in $O(1)$ time, verifying character-by-character only when hashes match.

### Rolling Hash (Horner's Rule)
Treat characters as digits in base $d = |\Sigma|$ modulo a large prime $q$:
- Initial hashes ($O(m)$):
  $$p = \left(\sum_{i=1}^{m} P[i]\,d^{m-i}\right) \bmod q, \qquad t_0 = \left(\sum_{i=1}^{m} T[i]\,d^{m-i}\right) \bmod q$$
- **Rolling Hash Update** from shift $s$ to $s + 1$ in **$O(1)$**:
  $$t_{s+1} = \Big(d\big(t_s - T[s + 1]\,h\big) + T[s + m + 1]\Big) \bmod q, \qquad h = d^{m-1} \bmod q$$
- **Spurious Hit**: When $t_s \equiv p \pmod q$ but $T[s+1 \dots s+m] \ne P[1 \dots m]$. Choosing a larger prime $q$ minimizes spurious hits.

### Complexity & Worked Example
- **Preprocessing**: $\Theta(m)$ | **Average/Best**: **$O(n + m)$** | **Worst**: **$O(nm)$** (if every shift causes a spurious hit).
- **Example**: $T = \text{`31415926535`}$, $P = \text{`26`}$, $d = 10$, $q = 11$:
  - $p = 26 \bmod 11 = \mathbf{4}$.
  - Rolling window hashes mod $11$: `31` $\to 9$, `14` $\to 3$, `41` $\to 8$, `15` $\to 4$ (**spurious hit!** `15 != 26`), `59` $\to 4$ (**spurious hit!**), `92` $\to 4$ (**spurious hit!**), **`26`** $\to \mathbf{4}$ (**valid match at shift $s = 6$!**).

---

## 3. Knuth–Morris–Pratt (KMP) Matcher

The KMP algorithm achieves guaranteed **$\Theta(n + m)$** worst-case time by **never backtracking** in the text $T$. On a mismatch, it uses a precomputed **Prefix Function ($\pi$ / LPS array)** to shift $P$ by the maximum safe amount.

### Prefix Function ($\pi[1 \dots m]$ / LPS Array)
$\pi[q]$ is the length of the **longest proper prefix** of $P[1 \dots q]$ that is also a **suffix** of $P[1 \dots q]$:
$$\pi[q] = \max\{k : k < q \text{ and } P[1 \dots k] \text{ is a suffix of } P[1 \dots q]\}$$

**Example LPS Table** for $P = \text{`ABABCABAB`}$ ($m = 9$):

| Index $q$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$P[q]$** | `A` | `B` | `A` | `B` | `C` | `A` | `B` | `A` | `B` |
| **$\pi[q]$** | `0` | `0` | `1` | `2` | `0` | `1` | `2` | `3` | `4` |

### Matching & Complexity
- When comparing $T[i]$ with $P[q + 1]$: if mismatch and $q > 0$, set $q \leftarrow \pi[q]$ without decrementing $i$. If $q == m$, report match at shift $i - m$, then set $q \leftarrow \pi[q]$.
- **Preprocessing**: **$\Theta(m)$** | **Matching**: **$\Theta(n)$** | **Total**: **$\Theta(n + m)$** | **Space**: $\Theta(m)$.

---

## 4. Boyer–Moore Algorithm

Often the **fastest in practice** for natural-language/large-alphabet searches because it compares characters **right-to-left** ($j = m$ down to $1$) and skips multiple characters on mismatch using two heuristics:

1. **Bad-Character Heuristic**:
   If $T[s + j] = c$ mismatches $P[j]$:
   - If $c$ appears in $P$ at last occurrence index $k < j$, shift $P$ right by $j - k$ to align $P[k]$ with $T[s + j]$.
   - If $c$ does not appear in $P$ (or only at $k > j$), shift $P$ completely past $T[s + j]$ (by $j$ positions, or $1$ if $k > j$).
2. **Good-Suffix Heuristic**:
   If a suffix $t$ of $P$ matched before the mismatch, shift $P$ right to align another occurrence of $t$ in $P$ (preceded by a different character), or the longest prefix of $P$ matching a suffix of $t$.

At each mismatch, Boyer–Moore shifts by **$\max(\text{Bad-Char Shift},\; \text{Good-Suffix Shift})$**.
- **Best Case (Sublinear)**: **$O(n / m)$** (when mismatched characters do not appear in $P$).
- **Worst Case**: $O(nm)$ (reducible to $O(n + m)$ with the Galil rule).

---

## 5. Comparison of Pattern Matching Algorithms

| Algorithm | Preprocessing | Best / Average Time | Worst-Case Time | Space |
| :--- | :---: | :---: | :---: | :---: |
| **Naïve** | $0$ | $O(n)$ | $O(nm)$ | $O(1)$ |
| **Rabin–Karp** | $\Theta(m)$ | $O(n + m)$ | $O(nm)$ | $O(1)$ |
| **KMP Matcher** | $\Theta(m)$ | $\Theta(n + m)$ | **$\Theta(n + m)$** | $\Theta(m)$ |
| **Boyer–Moore** | $O(m + |\Sigma|)$ | **$O(n / m)$** (sublinear) | $O(nm)$ | $O(m + |\Sigma|)$ |
