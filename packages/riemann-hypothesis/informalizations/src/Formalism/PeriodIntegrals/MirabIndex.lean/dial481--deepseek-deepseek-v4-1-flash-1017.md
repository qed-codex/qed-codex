---
module: "src/Formalism/PeriodIntegrals/MirabIndex.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module isolates two concrete matrix conditions over a field and states a finite-field counting identity relating them. The central idea is to compare invertible matrices with a prescribed last row against unit upper triangular invertible matrices, with a product factor $\prod_{i=1}^{n}(|k|^i-1)$. The module contains only definitions and a stated proposition; it does not prove the counting identity.

<!-- lean: PI.MirabIndex.IsMirab -->
**Definition 1 (Last-row-standard matrices).** Let $k$ be a field and let $n$ be a nonnegative integer. Write matrices as $H=(H_{ij})$ with row and column indices $i,j\in\{0,1,\dots,n\}$. The matrix $H$ is last-row-standard if its last row is the standard row vector with a $1$ in the last column and $0$ elsewhere:
\[
H_{n,j}=
\begin{cases}
1, & j=n,\\
0, & j\neq n.
\end{cases}
\]
Equivalently, the last row is $(0,\dots,0,1)$.

<!-- lean: PI.MirabIndex.IsUniU -->
**Definition 2 (Unit upper triangular matrices).** Let $k$ be a field and let $n$ be a nonnegative integer. A matrix $U=(U_{ij})$ indexed by $\{0,1,\dots,n\}$ is unit upper triangular if all diagonal entries are $1$ and every entry strictly below the main diagonal vanishes:
\[
U_{ii}=1 \quad\text{for all } i,
\qquad
U_{ij}=0 \quad\text{whenever } j<i.
\]

<!-- lean: PI.MirabIndex.MirabIndex -->
**Proposition 3 (Counting identity for last-row-standard matrices).** Let $k$ be a finite field, let $q=|k|$, and let $n$ be a nonnegative integer. Let $A_n(k)$ be the set of matrices in $\mathrm{GL}_{n+1}(k)$ whose underlying matrix is last-row-standard, and let $B_n(k)$ be the set of matrices in $\mathrm{GL}_{n+1}(k)$ whose underlying matrix is unit upper triangular. The proposition asserts that for every finite field $k$ and every $n$,
\[
|A_n(k)|=|B_n(k)|\prod_{i=1}^{n}\bigl(q^i-1\bigr).
\]
The product is empty, and hence equal to $1$, when $n=0$. This counting identity is stated as a proposition, not proved in the module.
