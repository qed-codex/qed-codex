---
module: "src/Formalism/LatticeSlopes/ExistsSaturatedSlopeEqMuMax.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module collects the basic covolume, degree, slope, saturation, quotient, and short-vector facts for integer lattices in finite-dimensional real inner product spaces. The central objects are the covolume of a discrete integer lattice, the normalized slope obtained from degree divided by rank, and the maximal slope $\mu_{\max}$. The main conclusions are that covolume is a Gram determinant, is positive on discrete lattices, has the expected normalizations, agrees with the usual full-lattice covolume, satisfies a Gram determinant comparison principle, yields boundedness of slopes, is anti-monotone under same-rank inclusion, has additive degree for saturated quotients, and satisfies Minkowski-type short-vector and maximal-slope bounds. Orthogonal direct sums are also treated. All statements are assembled from earlier established results.

Throughout, $E$ and $F$ denote real inner product spaces with their norm. In all results except the Gram determinant comparison, $E$ is finite-dimensional. An integer lattice in $E$ is a $\mathbb Z$-submodule $L\subseteq E$. It is discrete when its subspace topology is discrete. For a discrete lattice $L$, choose a $\mathbb Z$-basis $g_1,\dots,g_m$ of $L$; its covolume is
\[
\operatorname{covol}(L)=\sqrt{\det\bigl(\langle g_i,g_j\rangle\bigr)_{i,j=1}^{m}}.
\]
If $L$ is not discrete, its covolume is set to $0$. The rank $\operatorname{rk}(L)$ is the $\mathbb Z$-module rank, equivalently the dimension of the real span of $L$ when $L$ is discrete. All logarithms are natural. The degree is
\[
\operatorname{deg}(L)=-\log \operatorname{covol}(L).
\]
For a nonzero discrete lattice $M$, its slope is
\[
\operatorname{slope}(M)=\frac{\operatorname{deg}(M)}{\operatorname{rk}(M)}
=-\frac{\log \operatorname{covol}(M)}{\operatorname{rk}(M)}.
\]
For a discrete lattice $L$, $\operatorname{slopes}(L)$ is the set of slopes of all nonzero integer sublattices $M\subseteq L$, and
\[
\mu_{\max}(L)=\sup \operatorname{slopes}(L).
\]
A submodule $N\subseteq L$ is saturated in $L$ if every $x\in L$ lying in the real span of $N$ already belongs to $N$. The saturation of $N$ in $L$ is $\operatorname{sat}(L,N)=L\cap \operatorname{span}_{\mathbb R}(N)$. For $N\subseteq L$, the quotient lattice $\operatorname{q}(L,N)$ is the image of $L$ under orthogonal projection onto the orthogonal complement of the real span of $N$; it is an integer lattice in $E$. A full lattice is a discrete integer lattice whose real span is $E$; its usual covolume is the Euclidean volume of a fundamental domain. For vectors $a_i$ in an inner product space, their Gram matrix is $(\langle a_i,a_j\rangle)$.

<!-- lean: Formalism.F.covolEqGram -->
**Theorem 1 (Covolume via a Gram determinant).** Let $E$ be a finite-dimensional real inner product space, let $L\subseteq E$ be a discrete integer lattice, let $\iota$ be a finite index set, and let $(g_i)_{i\in\iota}$ be a $\mathbb Z$-basis of $L$. Then
\[
\operatorname{covol}(L)
=
\sqrt{\det\bigl(\langle g_i,g_j\rangle\bigr)_{i,j\in\iota}}.
\]
The proof is the Gram determinant computation. Discreteness gives a finite free $\mathbb Z$-basis, and changing basis by a unimodular integer matrix multiplies the Gram matrix by that matrix on both sides, leaving its determinant unchanged.

<!-- lean: Formalism.F.covolPos -->
**Theorem 2 (Positivity of covolume).** Let $E$ be a finite-dimensional real inner product space and let $L\subseteq E$ be a discrete integer lattice. Then $\operatorname{covol}(L)>0$.

Indeed, by Theorem 1 the covolume is the square root of the determinant of the Gram matrix of a $\mathbb Z$-basis of $L$. Since $L$ is discrete, its $\mathbb Z$-basis is real-linearly independent, so this Gram matrix is positive definite and has positive determinant. Discreteness ensures this independence and the Gram determinant formula.

<!-- lean: Formalism.F.covol_pos -->
**Corollary 3 (Pointwise positivity).** Let $E$ be a finite-dimensional real inner product space and let $L\subseteq E$ be an integer lattice whose subspace topology is discrete. Then $\operatorname{covol}(L)>0$. This is the pointwise form of Theorem 2.

<!-- lean: Formalism.F.covolBasic -->
**Theorem 4 (Basic normalizations).** Let $E$ be a finite-dimensional real inner product space. The zero lattice has covolume $1$. Moreover, for every nonzero vector $y\in E$, the rank-one lattice $\mathbb Z y$ has covolume $\lVert y\rVert$.

The zero lattice has empty Gram matrix and determinant $1$. For $y\neq 0$, the lattice $\mathbb Z y$ has basis $y$, whose Gram matrix is the $1\times 1$ matrix with entry $\langle y,y\rangle=\lVert y\rVert^2$, so its covolume is $\lVert y\rVert$.

<!-- lean: Formalism.F.covolEqCovolume -->
**Theorem 5 (Agreement with full-lattice covolume).** Let $E$ be a finite-dimensional real inner product space equipped with its Borel structure, and let $L\subseteq E$ be a full discrete integer lattice. Then the Gram determinant covolume $\operatorname{covol}(L)$ equals the usual Euclidean covolume of $L$, the volume of a fundamental domain for $L$ in $E$.

The proof compares the Gram determinant of a $\mathbb Z$-basis with the Euclidean volume of the corresponding fundamental parallelepiped. The full-lattice hypothesis ensures that the real span is all of $E$, and the Borel structure is used to identify the two covolume notions.

<!-- lean: Formalism.F.gramDetLe -->
**Theorem 6 (Gram determinant comparison).** Let $E$ and $F$ be real inner product spaces, not necessarily finite-dimensional, let $\iota$ be a finite index set, let $a_i\in E$ and $b_i\in F$ for $i\in\iota$, and let $C\in\mathbb R$. Suppose that for every family of real coefficients $(c_i)_{i\in\iota}$,
\[
\left\lVert \sum_{i\in\iota} c_i b_i \right\rVert
\le
C\left\lVert \sum_{i\in\iota} c_i a_i \right\rVert .
\]
Then
\[
\det\bigl(\langle b_i,b_j\rangle\bigr)_{i,j\in\iota}
\le
C^{2\lvert\iota\rvert}
\det\bigl(\langle a_i,a_j\rangle\bigr)_{i,j\in\iota}.
\]
If the family $(a_i)_{i\in\iota}$ is linearly dependent, choose a nonzero tuple $(c_i)_{i\in\iota}$ with $\sum_i c_i a_i=0$; the hypothesis implies $\lVert\sum_i c_i b_i\rVert\le 0$, so $(b_i)$ is also linearly dependent. Then $\det(\langle b_i,b_j\rangle)=0$, and the inequality holds because $C^{2\lvert\iota\rvert}=(C^2)^{\lvert\iota\rvert}\ge 0$ and the Gram matrix $(\langle a_i,a_j\rangle)$ is positive semidefinite. Otherwise $(a_i)$ is linearly independent. If $\iota=\varnothing$, both sides equal $1$. If $\iota\neq\varnothing$, evaluating the hypothesis on a single nonzero coefficient shows $C\ge 0$, and the linear map $T:\operatorname{span}_{\mathbb R}\{a_i\}\to F$ sending $a_i\mapsto b_i$ is well-defined with operator norm at most $C$. Thus $T$ scales $\lvert\iota\rvert$-dimensional volume by at most $C^{\lvert\iota\rvert}$; since Gram determinants are squared $\lvert\iota\rvert$-dimensional volumes, $\det(\langle b_i,b_j\rangle)\le C^{2\lvert\iota\rvert}\det(\langle a_i,a_j\rangle)$.

<!-- lean: Formalism.F.slopesBdd -->
**Theorem 7 (Boundedness of slopes).** Let $E$ be a finite-dimensional real inner product space and let $L\subseteq E$ be a discrete integer lattice. Then the set $\operatorname{slopes}(L)$ is bounded above.

This is the earlier boundedness result obtained from the Gram determinant comparison. Discreteness gives a finite free $\mathbb Z$-basis and positive covolume, and the comparison principle prevents the normalized degrees of its nonzero sublattices from becoming arbitrarily large.

<!-- lean: Formalism.F.slopeLeMuMax -->
**Theorem 8 (A slope is at most the maximal slope).** Let $E$ be a finite-dimensional real inner product space, let $L\subseteq E$ be a discrete integer lattice, and let $N\subseteq L$ be a nonzero integer sublattice. Then
\[
\operatorname{slope}(N)\le \mu_{\max}(L).
\]
Since $\operatorname{slopes}(L)$ consists of the slopes of all nonzero sublattices of $L$, the slope of $N$ belongs to this set. By Theorem 7 the set is bounded above, so its supremum is an upper bound and hence is at least $\operatorname{slope}(N)$.

<!-- lean: Formalism.F.muMaxMono -->
**Theorem 9 (Monotonicity of maximal slope).** Let $E$ be a finite-dimensional real inner product space, let $L\subseteq E$ be a discrete integer lattice, and let $N\subseteq L$ be a nonzero integer sublattice. Then
\[
\mu_{\max}(N)\le \mu_{\max}(L).
\]
Every nonzero sublattice of $N$ is also a nonzero sublattice of $L$, so $\operatorname{slopes}(N)\subseteq \operatorname{slopes}(L)$. Since $N$ is a submodule of the discrete lattice $L$, it is discrete as well, and both sets are bounded above by Theorem 7. Hence the supremum over the smaller set is at most the supremum over the larger set.

<!-- lean: Formalism.F.degQuot -->
**Theorem 10 (Degree and rank of a saturated quotient).** Let $E$ be a finite-dimensional real inner product space, let $L\subseteq E$ be a discrete integer lattice, and let $N\subseteq L$ be saturated in $L$. Then the quotient lattice $\operatorname{q}(L,N)$ is discrete, and
\[
\operatorname{rk}(L)=\operatorname{rk}(N)+\operatorname{rk}(\operatorname{q}(L,N)),
\qquad
\operatorname{deg}(L)=\operatorname{deg}(N)+\operatorname{deg}(\operatorname{q}(L,N)).
\]
Saturation gives $N=L\cap \operatorname{span}_{\mathbb R}(N)$, so orthogonal projection $\pi$ onto the orthogonal complement of $\operatorname{span}_{\mathbb R}(N)$ has kernel $N$ on $L$. Thus $\operatorname{q}(L,N)\cong L/N$ is a finitely generated torsion-free $\mathbb Z$-module, hence free of finite rank. Choose a $\mathbb Z$-basis $n_1,\dots,n_k$ of $N$ and a $\mathbb Z$-basis $\bar z_1,\dots,\bar z_\ell$ of $\operatorname{q}(L,N)$, and lift each $\bar z_i$ to $z_i\in L$. Then $n_1,\dots,n_k,z_1,\dots,z_\ell$ is a $\mathbb Z$-basis of $L$, so ranks add: $\operatorname{rk}(L)=\operatorname{rk}(N)+\operatorname{rk}(\operatorname{q}(L,N))$. Write $p_i=\pi(z_i)=\bar z_i$ and $v_i=z_i-p_i\in \operatorname{span}_{\mathbb R}(N)$. Since $L$ is discrete, $n_1,\dots,n_k,z_1,\dots,z_\ell$ is $\mathbb R$-linearly independent, which implies that $p_1,\dots,p_\ell$ is $\mathbb R$-linearly independent (if $\sum a_i p_i=0$ with $a_i\in\mathbb R$, then $\sum a_i z_i\in\operatorname{span}_{\mathbb R}(N)=\operatorname{span}_{\mathbb R}\{n_j\}$, forcing all $a_i=0$); hence $\operatorname{q}(L,N)$ is discrete. Let $A=(\langle n_i,n_j\rangle)$ and let $U$ be the coordinate matrix of the $v_i$ in the basis $n_i$. The Gram matrix of the chosen basis of $L$ is
\[
G=\begin{pmatrix}A & A U\\ U^T A & U^T A U + S\end{pmatrix},
\]
where $S=(\langle p_i,p_j\rangle)$ is the Gram matrix of the quotient basis. When $N=0$ the determinant identity is immediate; otherwise $A$ is positive definite, and the Schur complement formula gives
\[
\det G=\det A\cdot \det S.
\]
Taking square roots and using positivity of the covolumes of $L$, $N$, and $\operatorname{q}(L,N)$ yields
\[
\operatorname{covol}(L)=\operatorname{covol}(N)\operatorname{covol}(\operatorname{q}(L,N)).
\]
Hence
\[
\operatorname{deg}(L)=\operatorname{deg}(N)+\operatorname{deg}(\operatorname{q}(L,N)).
\]

<!-- lean: Formalism.F.covolAntiSameRank -->
**Theorem 11 (Covolume decreases under same-rank inclusion).** Let $E$ be a finite-dimensional real inner product space and let $N\subseteq N'\subseteq E$ be integer lattices with $N'$ discrete. If $\operatorname{rk}(N)=\operatorname{rk}(N')$, then
\[
\operatorname{covol}(N')\le \operatorname{covol}(N).
\]
Because $N$ and $N'$ have the same rank and $N\subseteq N'$, the index of $N$ in $N'$ is a positive integer. Discreteness of $N'$ makes the covolumes positive, and
\[
\operatorname{covol}(N)=[N':N]\operatorname{covol}(N').
\]
Since $[N':N]\ge 1$, the larger lattice has the smaller covolume.

<!-- lean: Formalism.F.saturProps -->
**Theorem 12 (Saturation properties).** Let $E$ be a finite-dimensional real inner product space, let $L\subseteq E$ be a discrete integer lattice, and let $N\subseteq L$ be an integer sublattice. Then $\operatorname{sat}(L,N)$ is saturated in $L$, contains $N$, and has the same rank as $N$:
\[
N\subseteq \operatorname{sat}(L,N),
\qquad
\operatorname{rk}(\operatorname{sat}(L,N))=\operatorname{rk}(N).
\]
By definition $\operatorname{sat}(L,N)=L\cap \operatorname{span}_{\mathbb R}(N)$. It contains $N$ because $N\subseteq L$ and $N\subseteq \operatorname{span}_{\mathbb R}(N)$. If $x\in L$ lies in the real span of $\operatorname{sat}(L,N)$, then it lies in the real span of $N$, so it belongs to $\operatorname{sat}(L,N)$. Finally, $N$ and its saturation have the same real span, and discreteness of $L$ ensures that both have rank equal to the dimension of that span.

<!-- lean: Formalism.F.shortVector -->
**Theorem 13 (Minkowski short-vector bound).** Let $E$ be a finite-dimensional real inner product space and let $L\subseteq E$ be a nonzero discrete integer lattice. Then there exists a nonzero vector $x\in L$ such that
\[
\lVert x\rVert
\le
\sqrt{\operatorname{rk}(L)}\,
\operatorname{covol}(L)^{1/\operatorname{rk}(L)}.
\]
This is Minkowski's first theorem applied in the real span of $L$. The hypotheses $L\neq 0$ and discreteness give positive finite rank and positive covolume, and Theorem 5 identifies the Gram determinant covolume with the usual full-lattice covolume used in the convex body argument.

<!-- lean: Formalism.F.finiteSaturated -->
**Theorem 14 (Finiteness of saturated submodules of bounded covolume).** Let $E$ be a finite-dimensional real inner product space and let $L\subseteq E$ be a discrete integer lattice. For every real bound $X$, the set of integer sublattices $N$ that are saturated in $L$ and satisfy $\operatorname{covol}(N)\le X$ is finite.

This is the earlier finiteness result derived from the short-vector bound. Discreteness of $L$ and Theorem 13 restrict the possible short vectors and hence the possible saturated sublattices with covolume bounded above by $X$.

<!-- lean: Formalism.F.muMaxLeMin -->
**Theorem 15 (Minkowski bound for the maximal slope).** Let $E$ be a finite-dimensional real inner product space, let $L\subseteq E$ be a nonzero discrete integer lattice, and let $r>0$. Suppose every nonzero $x\in L$ satisfies $\lVert x\rVert\ge r$. Then
\[
\mu_{\max}(L)\le -\log r+\frac{1}{2}\log \operatorname{rk}(L).
\]
For any nonzero sublattice $M\subseteq L$, every nonzero vector of $M$ also has norm at least $r$. Applying Theorem 13 to $M$ gives
\[
r\le \sqrt{\operatorname{rk}(M)}\,\operatorname{covol}(M)^{1/\operatorname{rk}(M)}.
\]
Taking logarithms and using $\operatorname{rk}(M)\le \operatorname{rk}(L)$ yields
\[
\operatorname{slope}(M)
\le
-\log r+\frac{1}{2}\log \operatorname{rk}(L).
\]
Thus every element of $\operatorname{slopes}(L)$ is bounded by the right-hand side, and so is its supremum.

<!-- lean: Formalism.F.orthSum -->
**Theorem 16 (Orthogonal sums).** Let $E$ be a finite-dimensional real inner product space and let $L_1,L_2\subseteq E$ be discrete integer lattices that are orthogonal to each other: $\langle x,y\rangle=0$ for all $x\in L_1$ and $y\in L_2$. Then $L_1+L_2$ is a discrete integer lattice,
\[
\operatorname{deg}(L_1+L_2)=\operatorname{deg}(L_1)+\operatorname{deg}(L_2),
\]
and if both $L_1$ and $L_2$ are nonzero, then
\[
\mu_{\max}(L_1+L_2)=\max\bigl(\mu_{\max}(L_1),\mu_{\max}(L_2)\bigr).
\]
Orthogonality makes the sum direct. Choosing bases of $L_1$ and $L_2$ gives a block diagonal Gram matrix for their union, so covolumes multiply and degrees add; discreteness of the sum follows from discreteness of the two orthogonal summands. Every nonzero sublattice of $L_1$ or of $L_2$ is a nonzero sublattice of the sum, so $\mu_{\max}(L_1+L_2)$ is at least both $\mu_{\max}(L_1)$ and $\mu_{\max}(L_2)$. Conversely, for any nonzero sublattice $N\subseteq L_1+L_2$, set $K=N\cap L_1$. Orthogonality implies that $K$ is saturated in $N$, so by Theorem 10 the quotient $Q=\operatorname{q}(N,K)$ is discrete with $\operatorname{rk}(N)=\operatorname{rk}(K)+\operatorname{rk}(Q)$ and $\operatorname{deg}(N)=\operatorname{deg}(K)+\operatorname{deg}(Q)$. We have $\operatorname{deg}(K)\le \operatorname{rk}(K)\mu_{\max}(L_1)$, while orthogonal projection onto $\operatorname{span}_{\mathbb R}(L_2)$ induces an injective norm-nonincreasing $\mathbb Z$-linear map $Q\to L_2$, yielding $\operatorname{deg}(Q)\le \operatorname{rk}(Q)\mu_{\max}(L_2)$. Adding the two bounds and dividing by $\operatorname{rk}(N)$ gives $\operatorname{slope}(N)\le \max\bigl(\mu_{\max}(L_1),\mu_{\max}(L_2)\bigr)$.

<!-- lean: Formalism.F.muMax_mono -->
**Corollary 17 (Pointwise monotonicity).** Let $E$ be a finite-dimensional real inner product space, let $L\subseteq E$ be a discrete integer lattice, and let $N\subseteq L$ be a nonzero integer sublattice. Then
\[
\mu_{\max}(N)\le \mu_{\max}(L).
\]
This is the pointwise form of Theorem 9.

<!-- lean: Formalism.F.deg_eq_deg_add_deg_quot -->
**Corollary 18 (Pointwise degree additivity).** Let $E$ be a finite-dimensional real inner product space, let $L\subseteq E$ be a discrete integer lattice, and let $N\subseteq L$ be saturated in $L$. Then
\[
\operatorname{deg}(L)
=
\operatorname{deg}(N)+\operatorname{deg}(\operatorname{q}(L,N)).
\]
This is the degree identity from Theorem 10.
