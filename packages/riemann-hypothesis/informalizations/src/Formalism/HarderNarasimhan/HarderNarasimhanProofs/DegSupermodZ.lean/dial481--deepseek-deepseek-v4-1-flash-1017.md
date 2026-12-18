---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/DegSupermodZ.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes rank supermodularity and degree supermodularity for discrete integer lattices in a finite-dimensional real inner product space. The main result is the proposition that for any discrete lattice \(L\) and sublattices \(A,B\subseteq L\), the ranks satisfy
\[
\operatorname{rk}(A+B)+\operatorname{rk}(A\cap B)=\operatorname{rk}(A)+\operatorname{rk}(B),
\]
and the degrees satisfy
\[
\deg(A)+\deg(B)\le \deg(A+B)+\deg(A\cap B).
\]
The central idea is to reduce the degree inequality to a covolume estimate. Saturation and relative-index formulas compare covolumes of the lattices, while a norm-nonincreasing orthogonal projection gives a contraction between the relevant quotient lattices.

We use the following notation throughout. \(E\) is a finite-dimensional real inner product space, with inner product \(\langle\cdot,\cdot\rangle\) and norm \(\lVert\cdot\rVert\). A \(\mathbb Z\)-submodule of \(E\) is an additive subgroup closed under integer scaling; we call it a lattice when it is discrete in the subspace topology. For a lattice \(N\), \(\operatorname{rk}(N)\) denotes its \(\mathbb Z\)-module finrank, and \(\operatorname{covol}(N)\) denotes the square root of the determinant of the Gram matrix of a \(\mathbb Z\)-basis of \(N\); for non-discrete \(N\), the covolume is set equal to \(0\). For discrete \(N\), \(\operatorname{covol}(N)>0\). The degree is
\[
\deg(N)=-\log \operatorname{covol}(N).
\]
For lattices \(M,N\), we write \([M:N]\) for the relative index of \(N\) in \(M\), i.e. the cardinality of \(M/(M\cap N)\); when \(N\subseteq M\), this is the usual index of \(N\) in \(M\). For a real subspace \(V\subseteq E\), \(P_V\) denotes orthogonal projection onto \(V\), and \(V^\perp\) denotes its orthogonal complement. For a lattice \(N\), we abbreviate
\[
P_{N^\perp}=P_{(\operatorname{span}_{\mathbb R}N)^\perp}.
\]
A sublattice \(N\subseteq M\) is saturated in \(M\) if \(N=M\cap \operatorname{span}_{\mathbb R}(N)\). If \(M\) is a lattice and \(N\subseteq M\) is saturated, \(M/N\) denotes the quotient lattice represented as the image of \(M\) under orthogonal projection onto \((\operatorname{span}_{\mathbb R}N)^\perp\). We write \(A+B\) for the \(\mathbb Z\)-submodule sum, which is the supremum of \(A\) and \(B\).

<!-- lean: Formalism.RankSupermodularCovolume.cast_rank_eq_moduleRank -->
**Lemma 1 (Rank as a cardinal).** Let \(M\) be a discrete \(\mathbb Z\)-submodule of \(E\). Then the natural number \(\operatorname{rk}(M)\), regarded as a cardinal, is the \(\mathbb Z\)-module rank of \(M\):
\[
((\operatorname{rk}(M):\mathbb N):\mathrm{Card})=\operatorname{rank}_{\mathbb Z}(M).
\]
Indeed, \(\operatorname{rk}(M)\) is by definition the \(\mathbb Z\)-finrank of \(M\), and the finrank cast to a cardinal is the module rank.

<!-- lean: Formalism.RankSupermodularCovolume.rk_sup_add_rk_inf -->
**Theorem 2 (Rank supermodularity).** Let \(L\) be a discrete \(\mathbb Z\)-submodule of \(E\), and let \(A,B\subseteq L\) be \(\mathbb Z\)-submodules. Then
\[
\operatorname{rk}(A+B)+\operatorname{rk}(A\cap B)
=
\operatorname{rk}(A)+\operatorname{rk}(B).
\]
Since \(L\) is discrete, the submodules \(A\), \(B\), \(A+B\), and \(A\cap B\) are all discrete, hence have finite \(\mathbb Z\)-rank. The general rank identity for submodules over \(\mathbb Z\) gives the equality after passing to cardinal ranks; Lemma 1 identifies these cardinal ranks with the corresponding natural numbers.

<!-- lean: Formalism.RankSupermodularCovolume.mem_span_inf_of_mem_span -->
**Lemma 3 (Intersection of real spans).** Let \(L\) be a discrete \(\mathbb Z\)-submodule of \(E\), let \(A,B\subseteq L\) be \(\mathbb Z\)-submodules, and let \(b\in E\). If \(b\in B\) and \(b\in \operatorname{span}_{\mathbb R}(A)\), then
\[
b\in \operatorname{span}_{\mathbb R}(A\cap B).
\]
Set \(R=L\cap \operatorname{span}_{\mathbb R}(A)\). Since \(b\in B\subseteq L\) and \(b\in \operatorname{span}_{\mathbb R}(A)\), we have \(b\in R\). Let \(K\) be the subgroup of \(R\) consisting of elements that lie in \(A\). Because \(A\) is discrete, its \(\mathbb Z\)-rank equals the real dimension of \(\operatorname{span}_{\mathbb R}(A)\). Also \(R\) is discrete and \(\operatorname{span}_{\mathbb R}(R)=\operatorname{span}_{\mathbb R}(A)\), so \(K\) and \(R\) have the same rank. Therefore \(R/K\) is finite, say of cardinality \(m>0\). In the quotient \(R/K\), the class of \(b\) is killed by \(m\), so \(mb\in K\subseteq A\). Also \(b\in B\), so \(mb\in B\). Thus \(mb\in A\cap B\), and since \(m\neq 0\), \(b=(1/m)(mb)\) lies in the real span of \(A\cap B\).

<!-- lean: Formalism.RankSupermodularCovolume.covol_eq_relIndex_mul_covol -->
**Lemma 4 (Relative index formula for covolumes).** Let \(N\subseteq N'\) be \(\mathbb Z\)-submodules of \(E\), with \(N'\) discrete, and suppose \(\operatorname{rk}(N)=\operatorname{rk}(N')\). Then
\[
\operatorname{covol}(N)=[N':N]\,\operatorname{covol}(N').
\]
Choose a \(\mathbb Z\)-basis \((v_i)\) of \(N'\) and a \(\mathbb Z\)-basis \((w_j)\) of \(N\). Since the ranks are equal, these bases have the same finite cardinality. Write \(w_j=\sum_i d_{ij}v_i\) with \(d_{ij}\in\mathbb Z\), and let \(D=(d_{ij})\). The relative index \([N':N]\) equals \(|\det D|\). The Gram matrix of the \(w_j\) is \(D^{\mathsf T} G D\), where \(G\) is the Gram matrix of the \(v_i\). Taking determinants gives
\[
\det G_w=(\det D)^2\det G_v,
\]
and taking positive square roots yields the claimed formula.

<!-- lean: Formalism.RankSupermodularCovolume.orthogonal_starProjection_comp_of_le -->
**Lemma 5 (Nested orthogonal projections).** Let \(U\subseteq W\) be real subspaces of \(E\). For every \(x\in E\),
\[
P_{W^\perp}\bigl(P_{U^\perp}(x)\bigr)=P_{W^\perp}(x).
\]
Write \(x=P_U(x)+P_{U^\perp}(x)\). Since \(U\subseteq W\), the vector \(P_U(x)\) lies in \(W\), so \(P_{W^\perp}(P_U(x))=0\). Therefore
\[
P_{W^\perp}(x)
=
P_{W^\perp}(P_U(x))+P_{W^\perp}(P_{U^\perp}(x))
=
P_{W^\perp}(P_{U^\perp}(x)).
\]
Thus applying \(P_{W^\perp}\) after \(P_{U^\perp}\) gives \(P_{W^\perp}\).

<!-- lean: Formalism.RankSupermodularCovolume.mem_of_orthogonal_starProjection_eq_zero -->
**Lemma 6 (Kernel of orthogonal projection).** Let \(W\subseteq E\) be a real subspace. If \(P_{W^\perp}(x)=0\), then \(x\in W\). Indeed, the orthogonal decomposition \(x=P_W(x)+P_{W^\perp}(x)\) gives \(x=P_W(x)\in W\).

<!-- lean: Formalism.RankSupermodularCovolume.covol_le_of_contraction -->
**Lemma 7 (Contraction decreases covolume).** Let \(Q_1,Q_2\) be discrete \(\mathbb Z\)-submodules of \(E\). Let \(\varphi:Q_1\to Q_2\) be a \(\mathbb Z\)-linear isomorphism, and let \(f:E\to E\) be a real-linear contraction, meaning \(\lVert f(v)\rVert\le \lVert v\rVert\) for all \(v\in E\). Suppose that for every \(x\in Q_1\),
\[
\varphi(x)=f(x)
\]
as vectors in \(E\). Then
\[
\operatorname{covol}(Q_2)\le \operatorname{covol}(Q_1).
\]
Choose a \(\mathbb Z\)-basis \(v_1,\dots,v_r\) of \(Q_1\). Its image \(w_i=\varphi(v_i)\) is a \(\mathbb Z\)-basis of \(Q_2\). For any real coefficients \(c_i\),
\[
\sum_i c_i w_i = f\left(\sum_i c_i v_i\right),
\]
so the contraction property gives
\[
\left\lVert \sum_i c_i w_i\right\rVert
\le
\left\lVert \sum_i c_i v_i\right\rVert.
\]
The Gram determinant comparison for finite families in a real inner product space then gives
\[
\det\bigl(\langle w_i,w_j\rangle\bigr)
\le
\det\bigl(\langle v_i,v_j\rangle\bigr).
\]
Taking positive square roots yields \(\operatorname{covol}(Q_2)\le \operatorname{covol}(Q_1)\).

<!-- lean: Formalism.HN.degree_supermodular_integral -->
**Theorem 8 (Degree supermodularity).** Let \(E\) be a finite-dimensional real inner product space. Let \(L\subseteq E\) be a discrete \(\mathbb Z\)-submodule, and let \(A,B\subseteq L\) be \(\mathbb Z\)-submodules. Then
\[
\operatorname{rk}(A+B)+\operatorname{rk}(A\cap B)
=
\operatorname{rk}(A)+\operatorname{rk}(B),
\]
and
\[
\deg(A)+\deg(B)
\le
\deg(A+B)+\deg(A\cap B).
\]
This proves the proposition \(\mathrm{DegSupermodZ}\).

The rank equality is Theorem 2. For the degree inequality, put \(C=A\cap B\). Define the saturations
\[
S=(A+B)\cap \operatorname{span}_{\mathbb R}(A),
\qquad
T=B\cap \operatorname{span}_{\mathbb R}(C).
\]
Then \(A\subseteq S\subseteq A+B\) and \(C\subseteq T\subseteq B\). Since \(S\) is discrete and \(\operatorname{span}_{\mathbb R}(S)=\operatorname{span}_{\mathbb R}(A)\), we have \(\operatorname{rk}(S)=\operatorname{rk}(A)\). Similarly, \(T\) is discrete and \(\operatorname{span}_{\mathbb R}(T)=\operatorname{span}_{\mathbb R}(C)\), so \(\operatorname{rk}(T)=\operatorname{rk}(C)\). Lemma 4 therefore gives
\[
\operatorname{covol}(A)=[S:A]\operatorname{covol}(S),
\qquad
\operatorname{covol}(C)=[T:C]\operatorname{covol}(T).
\]
Moreover \(T\subseteq S\): if \(x\in T\), then \(x\in B\subseteq A+B\) and \(x\in \operatorname{span}_{\mathbb R}(C)\subseteq \operatorname{span}_{\mathbb R}(A)\), so \(x\in S\). Also \(T\cap A=C\): indeed \(C\subseteq T\), and if \(x\in T\cap A\), then
\[
x\in B\cap\operatorname{span}_{\mathbb R}(C)\cap A
=(A\cap B)\cap\operatorname{span}_{\mathbb R}(C)
=C,
\]
since \(C\subseteq\operatorname{span}_{\mathbb R}(C)\). The inclusion \(T\subseteq S\) induces an injection \(T/C\to S/A\), so
\[
[T:C]\le [S:A].
\]
Since all relevant covolumes are positive, multiplying the relative-index formulas by the positive quantity \(\operatorname{covol}(S)\operatorname{covol}(T)\) yields
\[
\operatorname{covol}(S)\operatorname{covol}(C)
=
[T:C]\operatorname{covol}(S)\operatorname{covol}(T)
\le
[S:A]\operatorname{covol}(S)\operatorname{covol}(T)
=
\operatorname{covol}(A)\operatorname{covol}(T).
\]
Taking logarithms gives
\[
\log\operatorname{covol}(S)+\log\operatorname{covol}(C)
\le
\log\operatorname{covol}(A)+\log\operatorname{covol}(T).
\]
Because \(\deg=-\log\operatorname{covol}\), this is equivalent to
\[
\deg(A)+\deg(T)\le \deg(S)+\deg(C). \tag{1}
\]

Next consider the quotient lattices
\[
Q_S=(A+B)/S,\qquad Q_T=B/T.
\]
The degree decomposes along these saturated sublattices:
\[
\deg(A+B)=\deg(S)+\deg(Q_S),
\qquad
\deg(B)=\deg(T)+\deg(Q_T). \tag{2}
\]
Define a map \(g:Q_T\to Q_S\) by \(g(x)=P_{S^\perp}(x)\), where \(P_{S^\perp}\) denotes projection onto \((\operatorname{span}_{\mathbb R}S)^\perp\). To see that it is well-defined, write \(x=P_{T^\perp}(b)\) with \(b\in B\). Lemma 5, applied to \(\operatorname{span}_{\mathbb R}(T)\subseteq\operatorname{span}_{\mathbb R}(S)\), gives
\[
P_{S^\perp}(x)=P_{S^\perp}(P_{T^\perp}(b))=P_{S^\perp}(b).
\]
Since \(b\in B\subseteq A+B\), this vector lies in \(Q_S\). Thus \(g\) is a \(\mathbb Z\)-linear map.

It is surjective: an element of \(Q_S\) has the form \(P_{S^\perp}(a+b)\) with \(a\in A\), \(b\in B\). Since \(a\in A\subseteq S\subseteq\operatorname{span}_{\mathbb R}(S)\), we have \(P_{S^\perp}(a)=0\), so
\[
P_{S^\perp}(a+b)=P_{S^\perp}(b)=P_{S^\perp}(P_{T^\perp}(b))=g(P_{T^\perp}(b)),
\]
where the second equality uses Lemma 5 for \(\operatorname{span}_{\mathbb R}(T)\subseteq\operatorname{span}_{\mathbb R}(S)\).

It is injective: let \(x=P_{T^\perp}(b)\in Q_T\) with \(b\in B\), and suppose \(g(x)=0\). Then \(P_{S^\perp}(P_{T^\perp}(b))=0\). By Lemma 5 this equals \(P_{S^\perp}(b)\), so \(P_{S^\perp}(b)=0\). Lemma 6 applied to the real subspace \(\operatorname{span}_{\mathbb R}(S)\) gives \(b\in\operatorname{span}_{\mathbb R}(S)\). Since \(S\subseteq\operatorname{span}_{\mathbb R}(A)\), we have \(b\in\operatorname{span}_{\mathbb R}(A)\). Also \(b\in B\subseteq A+B\), so \(b\in(A+B)\cap\operatorname{span}_{\mathbb R}(A)=S\). With \(b\in B\) and \(b\in\operatorname{span}_{\mathbb R}(A)\), Lemma 3 gives \(b\in\operatorname{span}_{\mathbb R}(C)\). Hence \(b\in B\cap\operatorname{span}_{\mathbb R}(C)=T\), so \(P_{T^\perp}(b)=0\), and therefore \(x=0\). Thus \(g\) is a \(\mathbb Z\)-linear isomorphism.

Both \(Q_S\) and \(Q_T\) are discrete quotient lattices. The map \(g\) is induced by the orthogonal projection \(P_{S^\perp}\), which is norm non-increasing. Applying Lemma 7 with \(Q_1=Q_T\), \(Q_2=Q_S\), \(\varphi=g\), and \(f=P_{S^\perp}\) gives
\[
\operatorname{covol}(Q_S)\le \operatorname{covol}(Q_T).
\]
Taking logarithms and using \(\deg=-\log\operatorname{covol}\), we obtain
\[
\deg(Q_T)\le \deg(Q_S). \tag{3}
\]
Combining (1), (2), and (3),
\[
\deg(A)+\deg(B)
=
\deg(A)+\deg(T)+\deg(Q_T)
\le
\deg(S)+\deg(C)+\deg(Q_S)
=
\deg(A+B)+\deg(A\cap B).
\]
This proves the degree inequality and completes the theorem.
