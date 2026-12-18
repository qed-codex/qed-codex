---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/MuMaxLeMin.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a conditional upper bound for the maximal slope of a lattice. The central idea is to apply a short-vector estimate to an arbitrary nonzero sublattice, combine that estimate with the assumed lower bound on all nonzero vectors of the ambient lattice, and then compare the ranks of the sublattice and the ambient lattice. The module proves the implication; the two global estimates used as hypotheses are not proved here.

Throughout, let $E$ be a finite-dimensional real inner product space. A lattice in $E$ is a $\mathbb{Z}$-submodule $L\subseteq E$ whose subspace topology is discrete. For a nonzero lattice $L$, let $\operatorname{rk}(L)$ be its rank as a free abelian group, equivalently the dimension of its real span. Let $\operatorname{covol}(L)$ be the covolume of $L$: the volume of a fundamental parallelepiped determined by a $\mathbb{Z}$-basis of $L$ inside its real span, with the induced Euclidean volume. For the zero lattice we take covolume $1$. For a nonzero lattice $N$, define its slope by
\[
\operatorname{slope}(N)
=
-\frac{\log \operatorname{covol}(N)}{\operatorname{rk}(N)},
\]
where $\log$ is the natural logarithm. For a nonzero lattice $L$, define
\[
\mu_{\max}(L)
=
\sup\{\operatorname{slope}(N): N\subseteq L,\ N\ne \{0\}\}.
\]
Thus $\mu_{\max}(L)$ is the supremum of the slopes of all nonzero sublattices of $L$.

The two global assumptions are the following.

(C) Covolume positivity: every discrete $\mathbb{Z}$-submodule of every finite-dimensional real inner product space has positive covolume.

(S) Short-vector estimate: for every nonzero discrete $\mathbb{Z}$-submodule $L$ of every finite-dimensional real inner product space, there exists a nonzero $v\in L$ such that
\[
\lVert v\rVert
\le
\sqrt{\operatorname{rk}(L)}\,
\operatorname{covol}(L)^{1/\operatorname{rk}(L)}.
\]

The conclusion is the following statement.

(M) For every finite-dimensional real inner product space $E$, every discrete $\mathbb{Z}$-submodule $L\subseteq E$ with $L\ne \{0\}$, and every real $r>0$ such that $\lVert x\rVert\ge r$ for every nonzero $x\in L$, one has
\[
\mu_{\max}(L)
\le
-\log r+\frac12\log \operatorname{rk}(L).
\]

<!-- lean: Formalism.F.muMaxLeMin_of -->
**Theorem 1 (Upper bound for the maximal slope).** Assume (C) and (S). Then (M) holds: for every finite-dimensional real inner product space $E$, every nonzero discrete $\mathbb{Z}$-submodule $L\subseteq E$, and every real $r>0$ satisfying $\lVert x\rVert\ge r$ for all nonzero $x\in L$, we have
\[
\mu_{\max}(L)
\le
-\log r+\frac12\log \operatorname{rk}(L).
\]

**Proof.** Fix $E$, $L$, and $r$ as in (M). Put
\[
B=-\log r+\frac12\log \operatorname{rk}(L).
\]
The set of slopes of nonzero sublattices of $L$ is nonempty because $L$ itself is a nonzero sublattice of $L$. It suffices to prove that every such slope is at most $B$, since $\mu_{\max}(L)$ is the supremum of those slopes.

Let $N\subseteq L$ be a nonzero sublattice. Because $L$ is discrete, the subspace $N$ is discrete. Because $N\ne \{0\}$, its real span is nonzero, so $k_N=\operatorname{rk}(N)$ is positive. Since $N\subseteq L$, the real span of $N$ is contained in the real span of $L$, hence $k_N\le k_L=\operatorname{rk}(L)$. By (C) applied to the discrete lattice $N$, the covolume $c_N=\operatorname{covol}(N)$ is positive.

By (S) applied to $N$, there is a nonzero vector $v\in N$ with
\[
\lVert v\rVert
\le
\sqrt{k_N}\,c_N^{1/k_N}.
\]
Since $v\in N\subseteq L$ and $v\ne 0$, the lower-bound hypothesis for $L$ gives $r\le \lVert v\rVert$. Therefore
\[
r\le \sqrt{k_N}\,c_N^{1/k_N}.
\]
All quantities here are positive: $r>0$ by hypothesis, and the right-hand side is positive because $k_N>0$ and $c_N>0$. Taking natural logarithms and using the identities for the logarithm of a product, of a square root, and of a positive real power gives
\[
\log r
\le
\frac12\log k_N+\frac{\log c_N}{k_N}.
\]
By the definition of slope,
\[
\operatorname{slope}(N)=-\frac{\log c_N}{k_N},
\]
so the preceding inequality is equivalent to
\[
\operatorname{slope}(N)
\le
-\log r+\frac12\log k_N.
\]
Since $k_N>0$ and $k_N\le k_L$, the logarithm is increasing on positive reals, so $\log k_N\le \log k_L$. Hence
\[
\operatorname{slope}(N)
\le
-\log r+\frac12\log k_L
=
B.
\]
Thus every element of the defining set for $\mu_{\max}(L)$ is at most $B$. Since that set is nonempty, its supremum satisfies
\[
\mu_{\max}(L)\le B
=
-\log r+\frac12\log \operatorname{rk}(L).
\]
This is exactly (M).
