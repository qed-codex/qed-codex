---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/HWRowWeight.lean"
declarations: ["Formalism.GradedWeylDivisibility.hwrowExtNu", "Formalism.GradedWeylDivisibility.extNu_anti", "Formalism.GradedWeylDivisibility.highestWeightVectorRowWeight"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6189f34e53c0573e3a357acf75debbd0fb3919fc730f6730c632478aa7ca77a9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 4, "undecided": 0, "verified": 3, "wrong": 1}
---

# Setting

All declarations live in the namespace `Formalism.GradedWeylDivisibility`. The file opens `MvPolynomial`. There are no module-level ambient variables or assumptions: each declaration introduces its own parameters. Natural-number subtraction is truncated subtraction. The listed declarations are not marked noncomputable. The proposition used in D4, `HWRowWeight`, quantifies over a commutative ring whose underlying type lies in `Type` (universe 0), not in an arbitrary universe.

# D1. `Formalism.GradedWeylDivisibility.hwrowExtNu`

This is a definition. For a natural number $n$, a function $\nu:\operatorname{Fin} n\to\mathbb N$, and a natural number $i$, it defines a natural number

$$
\operatorname{hwrowExtNu}(\nu,i)=
\begin{cases}
\nu(\langle i,h\rangle), & \text{if }h:i<n,\\
0, & \text{if }i\ge n.
\end{cases}
$$

Thus it is the extension of $\nu$ to all natural indices by setting values at indices outside $\{0,\dots,n-1\}$ equal to $0$.

Parameters: $n$ is implicit; $\nu$ and $i$ are explicit.

# D2. `Formalism.GradedWeylDivisibility.extNu_anti`

Statement: Let $n\in\mathbb N$, let $\nu:\operatorname{Fin} n\to\mathbb N$, assume $\nu$ is antitone, let $i,j\in\mathbb N$, and assume $i\le j$. Then

$$
\operatorname{hwrowExtNu}(\nu,j)\le \operatorname{hwrowExtNu}(\nu,i).
$$

In other words, the zero-extension by zero of an antitone function remains nonincreasing on all natural numbers.

Proof: Unfold the definition of `hwrowExtNu`. If $j<n$, then $i<n$, so both indices are in the domain of $\nu$; rewriting the two defining conditionals reduces the goal to the antitone inequality for the corresponding elements of $\operatorname{Fin} n$, using $i\le j$. If $j\ge n$, then the left side is $0$, and the goal follows from $0\le \operatorname{hwrowExtNu}(\nu,i)$. The proof uses the standard facts that $i<j$ and $j<n$ imply $i<n$, the comparison of `Fin` elements induced by natural-number comparison, and the trivial lower bound $0\le m$ for natural numbers.

# D3. `Formalism.GradedWeylDivisibility.sum_range_tsub_from`

Statement: Let $g:\mathbb N\to\mathbb N$ be a function satisfying

$$
i\le j \implies g(j)\le g(i)
$$

for all $i,j\in\mathbb N$, so $g$ is nonincreasing. Let $a\in\mathbb N$. Then for every $m\in\mathbb N$,

$$
\sum_{i=0}^{m-1}
\begin{cases}
g(i)-g(i+1), & \text{if }a\le i,\\
0, & \text{if }a>i,
\end{cases}
=
\begin{cases}
g(a)-g(m), & \text{if }a<m,\\
0, & \text{if }a\ge m.
\end{cases}
$$

Here subtraction is natural-number truncated subtraction.

Proof: Induct on $m$. For $m=0$, the sum over the empty range is $0$, and the right-hand side is also $0$ because $a<0$ is false. For the successor step, rewrite the sum over the range $m+1$ as the sum over the range $m$ plus the term at $i=m$, then apply the induction hypothesis. Let $h_1$ be the inequality $g(m+1)\le g(m)$, obtained from monotonicity. Split into the three cases $a<m$, $a=m$, and $a>m$. In the first case use monotonicity on $a\le m$ to combine the truncated subtractions; in the second case the extra term is $g(m)-g(m+1)$ and the condition simplifies directly; in the third case all relevant conditionals are false. The final arithmetic in each case is by natural-number inequalities and truncated subtraction.

# D4. `Formalism.GradedWeylDivisibility.highestWeightVectorRowWeight`

Statement: This theorem proves the proposition `HWRowWeight`. Expanded, it says: for every commutative ring $R$ whose underlying type is in `Type` (universe 0), for every $r,n\in\mathbb N$, every hypothesis $h_n:n\le r$, every function $\nu:\operatorname{Fin} n\to\mathbb N$, if $\nu$ is antitone, then the polynomial `hw R h_n ν` is weighted homogeneous with respect to the row-weight function `rowW r n` and the weight vector `rowNu (r:=r) ν`. Equivalently,

$$
\operatorname{IsWeightedHomogeneous}
\bigl(\operatorname{rowW} r n\bigr)
\bigl(\operatorname{hw} R h_n \nu\bigr)
\bigl(\operatorname{rowNu}_{r}(\nu)\bigr).
$$

There are no additional hypotheses beyond those in `HWRowWeight`.

Proof outline: The proof introduces $R$, $r$, $n$, $h_n$, $\nu$, and the antitonicity hypothesis. It first records, using D2, that the zero-extension `hwrowExtNu ν` is nonincreasing: for $i\le j$,

$$
\operatorname{hwrowExtNu}(\nu,j)\le \operatorname{hwrowExtNu}(\nu,i).
$$

It then establishes the key equality of weight vectors

$$
\operatorname{rowNu}_{r}(\nu)
=
\sum_{s:\operatorname{Fin} n}
\bigl(\nu(s)-\operatorname{nuNext}\nu(s)\bigr)
\cdot
\mathbf 1_{\{\,b:\operatorname{Fin} r\mid b<s+1\,\}},
$$

as functions $\operatorname{Fin} r\to\mathbb N$. This is checked pointwise. For a fixed $a:\operatorname{Fin} r$, the summand at $s$ rewrites as

$$
\begin{cases}
\operatorname{hwrowExtNu}(\nu,s)-\operatorname{hwrowExtNu}(\nu,s+1),
& \text{if }a\le s,\\
0, & \text{if }a>s.
\end{cases}
$$

Changing the sum over $s:\operatorname{Fin} n$ to a sum over $i=0,\dots,n-1$ and applying D3 to $g=\operatorname{hwrowExtNu}(\nu)$ and $a=a$ gives

$$
\begin{cases}
\operatorname{hwrowExtNu}(\nu,a)-\operatorname{hwrowExtNu}(\nu,n),
& \text{if }a<n,\\
0, & \text{if }a\ge n.
\end{cases}
$$

Since $\operatorname{hwrowExtNu}(\nu,n)=0$, this is exactly $\operatorname{rowNu}_{r}(\nu)(a)$.

Finally, the definition of `hw` writes it as a product over $s:\operatorname{Fin} n$ of powers

$$
\operatorname{lpMinor}(s+1)^{\nu(s)-\operatorname{nuNext}\nu(s)}.
$$

The reference theorem `lpMinor_rowHom` says each factor $\operatorname{lpMinor}(s+1)$ is weighted homogeneous with weight the indicator function $b\mapsto 1$ for $b<s+1$ and $0$ otherwise. An auxiliary lemma proved in the module shows that if a polynomial is weighted homogeneous of weight $m$, then its $k$-th power is weighted homogeneous of weight $k\cdot m$; this is proved by induction on $k$, with the base case using the constant polynomial $1$ of weight $0$ and the successor case using closure under multiplication. Therefore each power has weight

$$
\bigl(\nu(s)-\operatorname{nuNext}\nu(s)\bigr)
\cdot
\mathbf 1_{\{\,b:\operatorname{Fin} r\mid b<s+1\,\}}.
$$

Weighted homogeneity is closed under finite products, so the product `hw` has weight equal to the sum of these weights. The previously established key equality identifies that sum with `rowNu (r:=r) ν`. Hence `hw R h_n ν` is weighted homogeneous with the required row weight.
