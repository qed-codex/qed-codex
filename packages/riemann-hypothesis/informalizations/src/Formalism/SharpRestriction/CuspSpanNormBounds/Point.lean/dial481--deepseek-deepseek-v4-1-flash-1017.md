---
module: "src/Formalism/SharpRestriction/CuspSpanNormBounds/Point.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module contains no theorems. It introduces three definitions: a recursive entry function for a finite ordered list of scalar–size pairs, a type of such lists whose sizes sum to a prescribed integer, and the square matrix realized from such a list. The central idea is that an ordered list of nonzero scalars with positive block sizes summing to $i$ produces an $i\times i$ matrix that is block diagonal in consecutive blocks; each block has its scalar on the anti-diagonal and zeros elsewhere. The coefficient type is assumed only to have a distinguished zero element, and no addition or multiplication of coefficients is used.

<!-- lean: Formalism.MainNotions.S.ptEntry -->
**Definition 1 (Recursive entry function).** Let $K$ be a type with a distinguished zero element $0$. For a finite ordered list $L$ of pairs $(x,d)\in K\times\mathbb N$ and natural numbers $u,v$, define $E(L,u,v)\in K$ recursively as follows. For the empty list,
$$
E([],u,v)=0.
$$
For a nonempty list $L$ with first pair $(x,d)$ and tail $L'$,
$$
E(L,u,v)=
\begin{cases}
x, & u<d,\ v<d,\ u+v+1=d,\\
0, & u<d,\ v<d,\ u+v+1\ne d,\\
E(L',u-d,v-d), & d\le u,\ d\le v,\\
0, & \text{otherwise}.
\end{cases}
$$
Thus the first pair describes the current block: if both indices lie inside that block, the entry is $x$ exactly on the anti-diagonal and zero elsewhere; if both indices lie beyond it, the recursion removes that block and subtracts its size from both indices; if the indices lie on opposite sides of the block boundary, the entry is zero.

<!-- lean: Formalism.MainNotions.S.Point -->
**Definition 2 (Points as ordered block decompositions).** Let $K$ be a type with a distinguished zero element $0$, and let $i$ be a natural number. A point of size $i$ over $K$ is a finite ordered list
$$
D=((y_1,e_1),\dots,(y_m,e_m))
$$
of pairs in $K\times\mathbb N$ such that $y_k\ne0$ and $1\le e_k$ for every $k$, and
$$
\sum_{k=1}^{m} e_k=i.
$$
The empty list is allowed, and its sum is $0$. The order of the list is part of the data, and repetitions are allowed. We write $\mathcal P_K(i)$ for the type of such points.

<!-- lean: Formalism.MainNotions.S.ptMat -->
**Definition 3 (Matrix realization of a point).** Let $K$ be a type with a distinguished zero element $0$, let $i$ be a natural number, and let $P\in\mathcal P_K(i)$ have underlying list $D_P$. Define $M_P$ to be the $i\times i$ matrix over $K$, with rows and columns indexed by $0,\dots,i-1$, whose entry in row $u$ and column $v$ is
$$
(M_P)_{u,v}=E(D_P,u,v).
$$
If $i=0$, this is the empty matrix.

Equivalently, if $D_P=((y_1,e_1),\dots,(y_m,e_m))$, then $M_P$ is block diagonal with consecutive blocks of sizes $e_1,\dots,e_m$. The $k$-th block occupies the consecutive rows and columns corresponding to its position in the list, has the value $y_k$ in the anti-diagonal positions of that block, and has zero in all other positions; entries in different blocks are zero. This description follows by induction on the list, since the recursive definition either stays inside the first block, passes completely beyond it, or separates the two indices into different blocks.
