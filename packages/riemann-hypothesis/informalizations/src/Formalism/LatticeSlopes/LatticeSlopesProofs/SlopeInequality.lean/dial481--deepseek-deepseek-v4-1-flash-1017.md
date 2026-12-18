---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/SlopeInequality.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the lattice-theoretic and analytic ingredients for a slope inequality. The main result is conditional: assuming that every nonzero integral sublattice of a discrete lattice has slope at most the lattice’s maximum-slope invariant, the module proves the slope inequality for any injective bounded integral linear map between discrete lattices. The supporting results are positivity of Gram determinants for integral bases, positivity of covolumes of discrete lattices, real linear independence of integral bases, and an extension lemma passing norm inequalities from integer coefficients to arbitrary real coefficients. The central idea is to replace the map by its image lattice, compare covolumes using the operator bound and Gram determinants, and then take logarithms to convert the covolume comparison into a slope inequality.

Throughout, a discrete integral lattice in a real inner-product space is a \(\mathbb Z\)-submodule whose subspace topology is discrete. For a finite family \(v_1,\dots,v_n\) in a real inner-product space, its Gram matrix is \(G(v)_{ij}=\langle v_i,v_j\rangle\). For a discrete lattice \(L\), its covolume is
\[
\operatorname{covol}(L)=\sqrt{\det G(b)},
\]
where \(b_1,\dots,b_n\) is any \(\mathbb Z\)-basis of \(L\); the value is independent of the chosen basis. For a non-discrete lattice the covolume is defined to be \(0\). The rank \(\operatorname{rk}(L)\) is the \(\mathbb Z\)-module rank of \(L\). For a nonzero discrete lattice, the slope is
\[
\operatorname{slope}(L)=-\frac{\log \operatorname{covol}(L)}{\operatorname{rk}(L)},
\]
where \(\log\) denotes the natural logarithm. For a discrete lattice \(L\), its maximum-slope invariant is defined by
\[
\operatorname{muMax}(L)=\sup\{\operatorname{slope}(N):N\le L,\ N\ne 0\}.
\]

Before the first theorem, we record the following rank comparison, used in its proof. If \(L\) is a discrete integral lattice in a finite-dimensional real vector space \(E\), then
\[
\operatorname{rk}_{\mathbb Z}(L)=\dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L).
\]
Indeed, let \(U=\operatorname{span}_{\mathbb R}(L)\) and let \(L_0\) be the preimage of \(L\) under the inclusion \(U\hookrightarrow E\). The map \(L_0\to L\) is an isomorphism of \(\mathbb Z\)-modules. The discreteness of \(L\) makes \(L_0\) a discrete \(\mathbb Z\)-lattice spanning \(U\), so the standard rank theorem for a \(\mathbb Z\)-lattice in a real vector space gives \(\operatorname{rk}_{\mathbb Z}(L_0)=\dim_{\mathbb R}U\). Hence the displayed rank equality holds.

<!-- lean: Formalism.F.linearIndependent_coe_basis'' -->
**Theorem 1 (Real linear independence of an integral basis).** Let \(E\) be a finite-dimensional real inner-product space, let \(L\subset E\) be a discrete integral lattice, and let \(b_1,\dots,b_n\) be a \(\mathbb Z\)-basis of \(L\). Then \(b_1,\dots,b_n\) are \(\mathbb R\)-linearly independent in \(E\).

*Proof.* The \(\mathbb Z\)-span of the \(b_i\) is \(L\), so their real span is \(\operatorname{span}_{\mathbb R}(L)\). By the rank comparison above, \(\operatorname{rk}_{\mathbb Z}(L)=\dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L)\). Since the number of basis vectors equals \(\operatorname{rk}_{\mathbb Z}(L)\), the number of vectors equals the dimension of their real span. A finite family of vectors is real-linearly independent exactly when its cardinality equals the dimension of its real span. Thus the \(b_i\) are \(\mathbb R\)-linearly independent. The discreteness of \(L\) and finite-dimensionality of \(E\) are used in the rank comparison. \(\square\)

<!-- lean: Formalism.F.det_gram_basis_pos -->
**Theorem 2 (Positive Gram determinant).** Let \(E\) be a finite-dimensional real inner-product space, let \(L\subset E\) be a discrete integral lattice, and let \(b_1,\dots,b_n\) be a \(\mathbb Z\)-basis of \(L\). Then
\[
\det G(b)>0.
\]

*Proof.* By Theorem 1, the vectors \(b_i\) are \(\mathbb R\)-linearly independent. For any nonzero real coefficient vector \(c=(c_i)\), independence gives \(\sum_i c_i b_i\neq 0\), hence
\[
c^{T}G(b)c=\left\lVert \sum_i c_i b_i\right\rVert^2>0.
\]
Thus \(G(b)\) is positive definite. A positive definite real symmetric matrix has positive determinant, so \(\det G(b)>0\). The real inner product is used to identify \(c^{T}G(b)c\) with the squared norm. \(\square\)

<!-- lean: Formalism.F.covol_pos_of_discrete -->
**Theorem 3 (Positive covolume).** Let \(E\) be a finite-dimensional real inner-product space and let \(L\subset E\) be a discrete integral lattice. Then
\[
\operatorname{covol}(L)>0.
\]

*Proof.* Since \(L\) is discrete, its covolume is computed from a \(\mathbb Z\)-basis \(b_1,\dots,b_n\) as \(\sqrt{\det G(b)}\). By Theorem 2, \(\det G(b)>0\). The square root of a positive real number is positive, so \(\operatorname{covol}(L)>0\). The discreteness of \(L\) is used to select the integral basis and apply Theorem 2. \(\square\)

<!-- lean: Formalism.F.norm_sum_smul_le_of_int -->
**Theorem 4 (From integer to real coefficients).** Let \(I\) be a finite index set, let \(V\) and \(W\) be real normed spaces, let \(v_i\in V\), \(w_i\in W\), and let \(C\in\mathbb R\). Suppose that for every choice of integers \(n_i\),
\[
\left\lVert \sum_{i\in I} n_i w_i\right\rVert_W
\le C\left\lVert \sum_{i\in I} n_i v_i\right\rVert_V.
\]
Then for every choice of real numbers \(c_i\),
\[
\left\lVert \sum_{i\in I} c_i w_i\right\rVert_W
\le C\left\lVert \sum_{i\in I} c_i v_i\right\rVert_V.
\]

*Proof.* First consider rational coefficients \(q_i\). Choose a positive integer \(m\) such that each \(m q_i\) is an integer \(n_i\). Multiplying both sums by \(m\) scales both norms by \(m\). Applying the assumed integer inequality to the \(n_i\) and dividing by \(m>0\) gives
\[
\left\lVert \sum_i q_i w_i\right\rVert_W
\le C\left\lVert \sum_i q_i v_i\right\rVert_V.
\]
Thus the inequality holds for all rational coefficient tuples. The set of real coefficient tuples satisfying the inequality is closed, because the map
\[
(c_i)\mapsto \left\lVert \sum_i c_i w_i\right\rVert_W
-C\left\lVert \sum_i c_i v_i\right\rVert_V
\]
is continuous; this uses only finite sums and the continuity of the norm. The rational tuples are dense in \(\mathbb R^I\) because \(\mathbb Q\) is dense in \(\mathbb R\) and \(I\) is finite. A closed set containing a dense subset is all of \(\mathbb R^I\). Therefore the inequality holds for every real coefficient tuple. \(\square\)

The maximum-slope hypothesis is the assertion that for every finite-dimensional real inner-product space \(X\), every discrete integral lattice \(L\subset X\), and every nonzero integral sublattice \(N\subseteq L\), one has
\[
\operatorname{slope}(N)\le \operatorname{muMax}(L).
\]
The slope inequality is the assertion that for every pair of finite-dimensional real inner-product spaces \(X,Y\), every discrete integral lattices \(L\subset X\) and \(M\subset Y\) with \(L\neq 0\), every injective \(\mathbb Z\)-linear map \(\varphi:L\to M\), and every \(C\in\mathbb R\) satisfying
\[
\lVert \varphi(x)\rVert_Y\le C\lVert x\rVert_X
\qquad\text{for all }x\in L,
\]
one has
\[
\operatorname{slope}(L)\le \operatorname{muMax}(M)+\log C.
\]

<!-- lean: Formalism.F.slopeInequality_of -->
**Theorem 5 (Slope inequality from the maximum-slope hypothesis).** The maximum-slope hypothesis implies the slope inequality.

*Proof.* Assume the maximum-slope hypothesis. Let \(X,Y\), \(L,M\), \(\varphi:L\to M\), and \(C\) be as in the slope inequality. Let \(N=\varphi(L)\subseteq M\). Since \(\varphi\) is injective and \(L\neq 0\), the image \(N\) is nonzero. Since \(M\) is discrete, its subspace \(N\) is discrete. The maximum-slope hypothesis applied to the pair \(M,N\) gives
\[
\operatorname{slope}(N)\le \operatorname{muMax}(M).
\]

Choose a nonzero \(x\in L\). Injectivity gives \(\varphi(x)\neq 0\). The bound at \(x\) is
\[
\lVert \varphi(x)\rVert_Y\le C\lVert x\rVert_X.
\]
Both norms are positive, so \(C>0\). Let \(r=\operatorname{rk}(L)\). Since \(L\neq 0\), \(r>0\). Because \(\varphi\) maps \(L\) isomorphically onto \(N\), also \(\operatorname{rk}(N)=r\).

Choose a \(\mathbb Z\)-basis \(b_1,\dots,b_r\) of \(L\). Its images \(\varphi(b_1),\dots,\varphi(b_r)\) form a \(\mathbb Z\)-basis of \(N\). For any integers \(n_i\), the vector \(x=\sum_i n_i b_i\) lies in \(L\), so the assumed bound gives
\[
\left\lVert \sum_i n_i \varphi(b_i)\right\rVert_Y
\le C\left\lVert \sum_i n_i b_i\right\rVert_X.
\]
Theorem 4, applied to \(v_i=b_i\) and \(w_i=\varphi(b_i)\), extends this inequality to all real coefficients \(c_i\):
\[
\left\lVert \sum_i c_i \varphi(b_i)\right\rVert_Y
\le C\left\lVert \sum_i c_i b_i\right\rVert_X.
\]
The Gram determinant comparison for this real coefficient inequality gives
\[
\det G(\varphi(b))\le C^{2r}\det G(b).
\]
Taking square roots and using \(C>0\) yields
\[
\operatorname{covol}(N)\le C^r\operatorname{covol}(L).
\]
Both covolumes are positive by Theorem 3, so taking logarithms gives
\[
\log \operatorname{covol}(N)
\le r\log C+\log \operatorname{covol}(L).
\]
Since \(\operatorname{rk}(L)=\operatorname{rk}(N)=r>0\) and
\[
\operatorname{slope}(L)=-\frac{\log \operatorname{covol}(L)}{r},
\qquad
\operatorname{slope}(N)=-\frac{\log \operatorname{covol}(N)}{r},
\]
rearranging the logarithmic inequality yields
\[
\operatorname{slope}(L)\le \operatorname{slope}(N)+\log C.
\]
Combining this with \(\operatorname{slope}(N)\le \operatorname{muMax}(M)\) gives
\[
\operatorname{slope}(L)\le \operatorname{muMax}(M)+\log C.
\]
This is exactly the slope inequality. The proof used \(L\neq0\) and injectivity to ensure \(N\neq0\) and \(C>0\), discreteness of \(M\) to make \(N\) discrete, and positivity of covolumes to take logarithms. \(\square\)
