---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/SaturationProperties.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This exposition presents three results about discrete ℤ-submodules of a finite-dimensional real inner product space. The central idea is that such a discrete submodule is a full-rank lattice inside its real span: its ℤ-rank equals the real dimension of that span. Saturation inside a lattice preserves the real span and therefore the rank, and covolume comparison for same-rank sublattices reduces to the determinant of an integer change-of-basis matrix, whose square is at least one.

Throughout, let $E$ be a finite-dimensional real inner product space with its norm topology. A ℤ-submodule of $E$ is an additive subgroup closed under integer multiplication. It is called discrete when the induced subspace topology on its underlying set is discrete. For a ℤ-submodule $N$, its rank is $\operatorname{rk}(N)=\operatorname{finrank}_{\mathbb Z}(N)$ (which for a finitely generated free ℤ-module, such as any discrete ℤ-submodule of $E$, equals the cardinality of any ℤ-basis). For a subset $X\subseteq E$, write $\operatorname{span}_{\mathbb R}(X)$ for its real linear span. For ℤ-submodules $L,N\subseteq E$, define the saturation of $N$ in $L$ by
$$
\operatorname{sat}_L(N)=L\cap \operatorname{span}_{\mathbb R}(N).
$$
A ℤ-submodule $M\subseteq L$ is saturated in $L$ if every $x\in L$ that lies in $\operatorname{span}_{\mathbb R}(M)$ already belongs to $M$. For a discrete ℤ-submodule $M$ with ℤ-basis $m_1,\dots,m_r$, its covolume is
$$
\operatorname{covol}(M)=\sqrt{\det\bigl(\langle m_i,m_j\rangle\bigr)_{1\le i,j\le r}},
$$
where $\langle\cdot,\cdot\rangle$ is the inner product on $E$; this is independent of the choice of ℤ-basis, and for $r=0$ the empty determinant is $1$ by convention.

<!-- lean: Formalism.F.rank_eq_finrank_span -->
**Theorem 1 (Rank equals dimension of real span).** Let $E$ be a finite-dimensional real inner product space and let $N\subseteq E$ be a discrete ℤ-submodule. Then
$$
\operatorname{rk}(N)=\dim_{\mathbb R}\operatorname{span}_{\mathbb R}(N).
$$

*Proof.* Set $V=\operatorname{span}_{\mathbb R}(N)$ and let $\widetilde N=\{x\in V:x\in N\}$. Then $\widetilde N$ is a ℤ-submodule of $V$, and the map $\widetilde N\to N$ sending a vector to itself in $E$ is a ℤ-linear isomorphism. Hence $\operatorname{rk}(\widetilde N)=\operatorname{rk}(N)$. Since $N$ is discrete and the map $\widetilde N\to N$ is a continuous bijection onto a discrete space, the subspace topology on $\widetilde N$ is discrete. Also $\widetilde N$ spans $V$ over $\mathbb R$ by the definition of $V$. Thus $\widetilde N$ is a discrete full-rank ℤ-submodule of the finite-dimensional real vector space $V$. By the standard lattice-rank theorem, a discrete ℤ-submodule of a finite-dimensional real vector space which spans that space over $\mathbb R$ has ℤ-rank equal to the real dimension. Therefore $\operatorname{rk}(\widetilde N)=\dim_{\mathbb R}(V)$, and so $\operatorname{rk}(N)=\dim_{\mathbb R}\operatorname{span}_{\mathbb R}(N)$. ∎

<!-- lean: Formalism.F.saturation_properties -->
**Theorem 2 (Saturation properties).** Let $E$ be a finite-dimensional real inner product space, let $L,N\subseteq E$ be ℤ-submodules with $L$ discrete and $N\subseteq L$, and set $S=\operatorname{sat}_L(N)=L\cap\operatorname{span}_{\mathbb R}(N)$. Then $S$ is saturated in $L$, $N\subseteq S$, and $\operatorname{rk}(S)=\operatorname{rk}(N)$.

*Proof.* By definition $S\subseteq L$. If $x\in N$, then $x\in L$ because $N\subseteq L$, and $x\in\operatorname{span}_{\mathbb R}(N)$ because $N$ is contained in its real span; hence $x\in S$. Thus $N\subseteq S$.

To see that $S$ is saturated in $L$, suppose $x\in L$ and $x\in\operatorname{span}_{\mathbb R}(S)$. Since $S\subseteq\operatorname{span}_{\mathbb R}(N)$, we have $\operatorname{span}_{\mathbb R}(S)\subseteq\operatorname{span}_{\mathbb R}(N)$. Conversely $N\subseteq S$, so $\operatorname{span}_{\mathbb R}(N)\subseteq\operatorname{span}_{\mathbb R}(S)$. Therefore
$$
\operatorname{span}_{\mathbb R}(S)=\operatorname{span}_{\mathbb R}(N).
$$
Hence $x\in\operatorname{span}_{\mathbb R}(N)$, and together with $x\in L$ this gives $x\in L\cap\operatorname{span}_{\mathbb R}(N)=S$. Thus $S$ is saturated in $L$.

For the rank equality, note that $S\subseteq L$ and $N\subseteq L$, so the discreteness of $L$ implies that both $S$ and $N$ are discrete in their subspace topologies. Theorem 1, applied to the finite-dimensional real inner product space $E$ and to each of $S$ and $N$, gives
$$
\operatorname{rk}(S)=\dim_{\mathbb R}\operatorname{span}_{\mathbb R}(S)
\quad\text{and}\quad
\operatorname{rk}(N)=\dim_{\mathbb R}\operatorname{span}_{\mathbb R}(N).
$$
Since the two real spans are equal, $\operatorname{rk}(S)=\operatorname{rk}(N)$. ∎

<!-- lean: Formalism.F.covol_anti_same_rank -->
**Theorem 3 (Covolume anti-monotonicity at equal rank).** Let $E$ be a finite-dimensional real inner product space, and let $N,N'\subseteq E$ be ℤ-submodules. Assume that $N'$ is discrete, that $N\subseteq N'$, and that $\operatorname{rk}(N)=\operatorname{rk}(N')$. Then
$$
\operatorname{covol}(N')\le \operatorname{covol}(N).
$$

*Proof.* Since $N\subseteq N'$ and $N'$ is discrete, the subspace topology on $N$ is also discrete. Let $r=\operatorname{rk}(N)=\operatorname{rk}(N')$. Choose a ℤ-basis $e_1,\dots,e_r$ of $N'$ and a ℤ-basis $f_1,\dots,f_r$ of $N$. By Theorem 1, for each of these discrete lattices the number of basis vectors equals the real dimension of its real span. Since the basis vectors span that real span over $\mathbb R$, they are ℝ-linearly independent. Consequently the Gram matrices
$$
G_{N'}=(\langle e_i,e_j\rangle)_{1\le i,j\le r},
\qquad
G_N=(\langle f_i,f_j\rangle)_{1\le i,j\le r}
$$
are positive definite, so their determinants are positive (with determinant $1$ in the empty case $r=0$).

Because $f_j\in N\subseteq N'$ and $e_1,\dots,e_r$ form a ℤ-basis of $N'$, there are unique integers $a_{ij}$ such that
$$
f_j=\sum_{i=1}^r a_{ij}e_i
\qquad (1\le j\le r).
$$
Let $A=(a_{ij})$ be the corresponding integer matrix. Then
$$
G_N=A^{\mathsf T}G_{N'}A,
$$
and taking determinants gives
$$
\det(G_N)=(\det A)^2\det(G_{N'}).
$$
Since both determinants on the left and on the right are positive, $\det A\ne 0$. As $A$ has integer entries, $\det A$ is a nonzero integer, so $(\det A)^2\ge 1$. Therefore
$$
\operatorname{covol}(N)
=\sqrt{\det(G_N)}
=|\det A|\,\sqrt{\det(G_{N'})}
\ge \sqrt{\det(G_{N'})}
=\operatorname{covol}(N').
$$
Thus $\operatorname{covol}(N')\le \operatorname{covol}(N)$. ∎
