---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/FiniteSaturated.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result of this module is that the short-vector property implies the finite-saturation property: for every discrete lattice \(L\) in a finite-dimensional real inner product space and every real bound \(X\), there are only finitely many saturated sublattices \(N\le L\) with \(\operatorname{covol}(N)\le X\). The central idea is an induction on a rank bound: a nonzero saturated sublattice contains a short vector, which determines a rank-one saturated sublattice; projecting to its orthogonal complement reduces the rank by one and divides the covolume by a positive factor, allowing the induction hypothesis to take over. The finiteness of short vectors in a bounded part of a discrete lattice is used to keep the induction under control.

Throughout, \(E\) is a finite-dimensional real inner product space with norm \(\lVert\cdot\rVert\). A \(\mathbb Z\)-submodule \(L\subseteq E\) is called discrete when its subspace topology is discrete. For a \(\mathbb Z\)-submodule \(L\), \(\operatorname{rk}(L)\) denotes its rank as a \(\mathbb Z\)-module. If \(L\) is discrete, its covolume is
\[
\operatorname{covol}(L)=\sqrt{\det\bigl(\langle b_i,b_j\rangle\bigr)},
\]
where \((b_i)\) is a \(\mathbb Z\)-basis of \(L\) and the Gram matrix is formed from the inner product in \(E\); if \(L\) is not discrete, we set \(\operatorname{covol}(L)=0\).

A sublattice \(N\le L\) is saturated in \(L\) when
\[
N\le L
\quad\text{and}\quad
\forall x\in L,\; x\in \operatorname{span}_{\mathbb R}(N)\implies x\in N.
\]
Equivalently, \(N=L\cap \operatorname{span}_{\mathbb R}(N)\). For a real subspace \(U\le E\), let \(\pi_U\) denote orthogonal projection onto \(U^\perp\). Given \(\mathbb Z\)-submodules \(L,N\subseteq E\), the quotient lattice is
\[
\operatorname{quot}(L,N)=\pi_{\operatorname{span}_{\mathbb R}N}(L),
\]
the image of \(L\) under projection to the orthogonal complement of the real span of \(N\).

The short-vector property says: for every finite-dimensional real inner product space, every nonzero discrete lattice \(L\), there is a nonzero \(v\in L\) with
\[
\lVert v\rVert
\le \sqrt{\operatorname{rk}(L)}\,\operatorname{covol}(L)^{1/\operatorname{rk}(L)}.
\]
The finite-saturation property says: for every finite-dimensional real inner product space, every discrete lattice \(L\), and every real \(X\), the set
\[
\{\,N\subseteq E:\ N \text{ is a } \mathbb Z\text{-submodule},\ N \text{ is saturated in } L,\ \operatorname{covol}(N)\le X\,\}
\]
is finite.

<!-- lean: Formalism.F.finite_mem_norm_le -->
**Theorem 1 (Finiteness in a bounded part of a discrete lattice).** Let \(L\subseteq E\) be a discrete \(\mathbb Z\)-submodule and let \(C\in\mathbb R\). Then the set
\[
\{\,v\in L:\lVert v\rVert\le C\,\}
\]
is finite.

**Proof.** Since \(L\) is discrete, it is closed in \(E\). Since \(E\) is finite-dimensional over \(\mathbb R\), closed balls are compact. Thus \(L\cap\{v:\lVert v\rVert\le C\}\) is a closed subset of a compact set and is discrete; a compact discrete space is finite. \(\square\)

<!-- lean: Formalism.F.sub_mem_of_starProjection_eq -->
**Theorem 2 (Equal orthogonal projections differ by an element of the subspace).** Let \(W\le E\) be a real subspace and let \(x,z\in E\). If \(\pi_W(x)=\pi_W(z)\), then \(x-z\in W\).

**Proof.** By linearity of \(\pi_W\),
\[
\pi_W(x-z)=\pi_W(x)-\pi_W(z)=0.
\]
The kernel of the orthogonal projection \(\pi_W\) is \((W^\perp)^\perp\), which equals \(W\) because \(E\) is finite-dimensional. Hence \(x-z\in W\). \(\square\)

<!-- lean: Formalism.F.mem_of_starProjection_mem_span_orthQuotient -->
**Theorem 3 (Membership recovered from a projection into a quotient lattice).** Let \(L,M,N_1\subseteq E\) be \(\mathbb Z\)-submodules with \(M\) saturated in \(L\) and \(N_1\le M\). Let \(x\in L\). If
\[
\pi_{\operatorname{span}_{\mathbb R}N_1}(x)
\in \operatorname{span}_{\mathbb R}\bigl(\operatorname{quot}(M,N_1)\bigr),
\]
then \(x\in M\).

**Proof.** Write \(\pi=\pi_{\operatorname{span}_{\mathbb R}N_1}\). Since \(\operatorname{quot}(M,N_1)=\pi(M)\), the hypothesis says that \(\pi(x)\) lies in the real span of \(\pi(M)\), which equals \(\pi(\operatorname{span}_{\mathbb R}M)\). Hence there is \(y\in \operatorname{span}_{\mathbb R}M\) with \(\pi(x)=\pi(y)\). By Theorem 2 applied to the real subspace \(\operatorname{span}_{\mathbb R}N_1\), we get \(x-y\in \operatorname{span}_{\mathbb R}N_1\). Because \(N_1\le M\), this gives \(x-y\in \operatorname{span}_{\mathbb R}M\), and since \(y\in \operatorname{span}_{\mathbb R}M\), also \(x\in \operatorname{span}_{\mathbb R}M\). Finally, \(x\in L\) and \(M\) is saturated in \(L\), so \(x\in M\). \(\square\)

<!-- lean: Formalism.F.finite_saturated_rank_le_covol_le -->
**Theorem 4 (Finiteness with bounded rank and covolume).** Assume the short-vector property. Let \(k\in\mathbb N\), let \(L\subseteq E\) be a discrete \(\mathbb Z\)-submodule, and let \(X\in\mathbb R\). Then the set
\[
\bigl\{\,N\subseteq E:\ N \text{ is a } \mathbb Z\text{-submodule},\
N \text{ is saturated in } L,\
\operatorname{rk}(N)\le k,\
\operatorname{covol}(N)\le X\,\bigr\}
\]
is finite.

**Proof.** We induct on \(k\).

For \(k=0\), suppose \(N\) is saturated in \(L\) and \(\operatorname{rk}(N)\le 0\). Then \(\operatorname{rk}(N)=0\). If \(N\neq\bot\), choose a nonzero \(v\in N\). A nonzero vector forces positive \(\mathbb Z\)-rank, contradiction. Hence \(N=\bot\). Thus the set is contained in the singleton \(\{\bot\}\), so it is finite.

Now assume the result for \(k\) and prove it for \(k+1\). Fix a discrete \(L\) and \(X\in\mathbb R\). Set
\[
C=\sqrt{k+1}\max(1,X).
\]
By Theorem 1, the set
\[
B=\{\,v\in L:\ v\neq 0,\ \lVert v\rVert\le C\,\}
\]
is finite. For each \(v\in B\), let \(U_v=\mathbb R v\) and let
\[
S_v=L\cap U_v,
\]
the saturation of \(\mathbb Z v\) in \(L\). Then \(S_v\) is a saturated sublattice of \(L\), it contains \(v\), and it is discrete. Since \(S_v\) is a discrete subgroup of the real line \(U_v\) and contains the nonzero vector \(v\), its rank is \(1\). Its covolume is positive.

We use the standard quotient facts for a discrete lattice \(N\) and a saturated sublattice \(S\le N\): the quotient lattice \(\operatorname{quot}(N,S)\) is discrete,
\[
\operatorname{rk}(N)=\operatorname{rk}(S)+\operatorname{rk}\bigl(\operatorname{quot}(N,S)\bigr),
\]
and
\[
\operatorname{covol}(N)
=
\operatorname{covol}(S)\cdot
\operatorname{covol}\bigl(\operatorname{quot}(N,S)\bigr).
\]

Let \(N\) be in the target set for \(k+1\). If \(N=\bot\), it is handled by the singleton. Suppose \(N\neq\bot\). Since \(N\) is saturated in \(L\), we have \(N\le L\), so \(N\) is discrete. The short-vector property applied to \(N\) gives a nonzero \(v\in N\) with
\[
\lVert v\rVert
\le
\sqrt{\operatorname{rk}(N)}\,
\operatorname{covol}(N)^{1/\operatorname{rk}(N)}.
\]
Now \(\operatorname{rk}(N)\le k+1\) and \(N\neq\bot\), so \(\operatorname{rk}(N)\ge 1\). Also \(\operatorname{covol}(N)\le X\). If \(\operatorname{covol}(N)\le 1\), then
\[
\operatorname{covol}(N)^{1/\operatorname{rk}(N)}\le 1\le \max(1,X);
\]
if \(\operatorname{covol}(N)>1\), then \(1/\operatorname{rk}(N)\le 1\) and \(\operatorname{covol}(N)\le X\), so
\[
\operatorname{covol}(N)^{1/\operatorname{rk}(N)}
\le \operatorname{covol}(N)
\le \max(1,X).
\]
Therefore \(\lVert v\rVert\le C\), so \(v\in B\).

Because \(v\in N\) and \(N\) is saturated in \(L\), we have \(S_v\le N\): any element of \(S_v\) lies in \(L\cap \mathbb R v\subseteq L\cap \operatorname{span}_{\mathbb R}N\), hence belongs to \(N\). Also \(S_v\) is saturated in \(N\). Let
\[
Q_v=\operatorname{quot}(L,S_v).
\]
The quotient facts give that \(Q_v\) is discrete,
\[
\operatorname{rk}\bigl(\operatorname{quot}(N,S_v)\bigr)
=
\operatorname{rk}(N)-1
\le k,
\]
and
\[
\operatorname{covol}\bigl(\operatorname{quot}(N,S_v)\bigr)
=
\frac{\operatorname{covol}(N)}{\operatorname{covol}(S_v)}
\le
\frac{X}{\operatorname{covol}(S_v)}.
\]
Moreover \(\operatorname{quot}(N,S_v)\) is saturated in \(Q_v\). Indeed, suppose \(y\in Q_v\) lies in the real span of \(\operatorname{quot}(N,S_v)\). Since \(y\in \operatorname{quot}(L,S_v)\), write \(y=\pi_{\operatorname{span}_{\mathbb R}S_v}(x)\) with \(x\in L\). Theorem 3, applied with \(M=N\) and \(N_1=S_v\), gives \(x\in N\), hence \(y\in \operatorname{quot}(N,S_v)\). Thus \(\operatorname{quot}(N,S_v)\) satisfies the induction hypothesis for the discrete lattice \(Q_v\) with bound \(X/\operatorname{covol}(S_v)\). Consequently, as \(v\) ranges over the finite set \(B\), the possible quotients \(\operatorname{quot}(N,S_v)\) form a finite set.

Finally, for fixed \(v\in B\), the map \(N\mapsto \operatorname{quot}(N,S_v)\) is injective on saturated sublattices of \(L\) containing \(S_v\). If two such sublattices \(M_1,M_2\) have equal quotients, then for \(x\in M_1\) we have \(x\in L\) and
\[
\pi_{\operatorname{span}_{\mathbb R}S_v}(x)
\in \operatorname{quot}(M_1,S_v)
=
\operatorname{quot}(M_2,S_v)
\subseteq
\operatorname{span}_{\mathbb R}\bigl(\operatorname{quot}(M_2,S_v)\bigr).
\]
Theorem 3 with \(M=M_2\) and \(N_1=S_v\) gives \(x\in M_2\). Hence \(M_1\le M_2\), and by symmetry \(M_2\le M_1\), so \(M_1=M_2\). Therefore, for each \(v\in B\), only finitely many target \(N\) contain \(v\). Taking the union over the finite set \(B\) and adding the zero sublattice proves the induction step. \(\square\)

<!-- lean: Formalism.F.finiteSaturated_of -->
**Theorem 5 (Short-vector property implies finite saturation).** If the short-vector property holds, then the finite-saturation property holds.

**Proof.** Let \(L\subseteq E\) be discrete and let \(X\in\mathbb R\). For any \(N\) saturated in \(L\), the quotient rank formula gives
\[
\operatorname{rk}(L)=\operatorname{rk}(N)+\operatorname{rk}\bigl(\operatorname{quot}(L,N)\bigr),
\]
so \(\operatorname{rk}(N)\le \operatorname{rk}(L)\). Hence the set of saturated \(N\le L\) with \(\operatorname{covol}(N)\le X\) is contained in the set from Theorem 4 with \(k=\operatorname{rk}(L)\). By Theorem 4, that set is finite, so its subset is finite as well. Thus the finite-saturation property holds. \(\square\)
