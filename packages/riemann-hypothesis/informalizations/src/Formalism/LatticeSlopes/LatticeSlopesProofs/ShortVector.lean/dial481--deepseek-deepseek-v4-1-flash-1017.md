---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/ShortVector.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves three results about covolumes and short vectors in integer lattices inside finite-dimensional real inner product spaces. The central idea is that an inner-product-preserving integer-linear isomorphism preserves the project covolume; then, assuming project covolume agrees with Euclidean covolume for full-rank lattices, Minkowski’s convex-body theorem produces a nonzero lattice vector satisfying the usual short-vector bound. Finally, an arbitrary nonzero discrete lattice is replaced by its real span, where it becomes full-rank, reducing the general short-vector statement to the full-rank case.

We use the following terminology. A **discrete integer lattice** in a finite-dimensional real inner product space \(E\) is a \(\mathbb Z\)-submodule \(A\le E\) that is discrete in the subspace topology. For such an \(A\), choose a \(\mathbb Z\)-basis \(a_1,\dots,a_r\). The **project covolume** is
\[
\operatorname{cov}(A)
=
\left(\det\bigl(\langle a_i,a_j\rangle\bigr)_{1\le i,j\le r}\right)^{1/2},
\]
independent of the chosen basis. The **rank** \(r(A)\) is the number \(r\) of elements in a \(\mathbb Z\)-basis; equivalently, it is the dimension of the real span of \(A\). A lattice \(R\le Y\) is **full-rank** if its real span is all of \(Y\). For a full-rank lattice, the **Euclidean covolume** \(\operatorname{cov}_{\mathrm{Euc}}(R)\) is the volume of a fundamental domain for its translation action on \(Y\).

The covolume comparison hypothesis is the assertion:

> **(C)** For every finite-dimensional real inner product space \(Y\) with its Borel structure, and every discrete full-rank integer lattice \(R\le Y\), one has \(\operatorname{cov}(R)=\operatorname{cov}_{\mathrm{Euc}}(R)\).

The short-vector property is the assertion:

> **(S)** For every finite-dimensional real inner product space \(X\) and every discrete integer lattice \(K\le X\) with \(K\ne\{0\}\), there exists \(v\in K\setminus\{0\}\) such that
> \[
> \lVert v\rVert
> \le
> \sqrt{r(K)}\,\operatorname{cov}(K)^{1/r(K)}.
> \]

<!-- lean: Formalism.F.covol_eq_of_linearEquiv_inner -->
**Theorem 1 (Inner-product-preserving lattice isomorphisms preserve covolume).**  
Let \(E\) and \(F\) be finite-dimensional real inner product spaces. Let \(P\le E\) and \(Q\le F\) be discrete integer lattices, and let \(\phi:P\to Q\) be a \(\mathbb Z\)-linear isomorphism satisfying
\[
\langle \phi(u),\phi(v)\rangle_F=\langle u,v\rangle_E
\qquad\text{for all }u,v\in P.
\]
Then
\[
\operatorname{cov}(Q)=\operatorname{cov}(P).
\]

**Proof.** Since \(P\) is discrete in the finite-dimensional real vector space \(E\), it has a finite \(\mathbb Z\)-basis \(p_1,\dots,p_r\). Because \(\phi\) is a \(\mathbb Z\)-linear isomorphism, the vectors \(\phi(p_1),\dots,\phi(p_r)\) form a \(\mathbb Z\)-basis of \(Q\). The Gram matrix of the basis of \(Q\) has entries
\[
\langle \phi(p_i),\phi(p_j)\rangle_F
=
\langle p_i,p_j\rangle_E,
\]
so it equals the Gram matrix of the basis \(p_1,\dots,p_r\) of \(P\). Both covolumes are computed from these Gram matrices, hence they are equal. The finite-dimensionality of \(E\) and \(F\) ensures finite rank, while discreteness supplies the finite bases; the inner-product hypothesis is used exactly to make the two Gram matrices equal. \(\square\)

<!-- lean: Formalism.F.exists_short_vector_of_isZLattice -->
**Theorem 2 (Short vectors in full-rank lattices under covolume comparison).**  
Assume the covolume comparison hypothesis **(C)**. Let \(W\) be a finite-dimensional real inner product space with its Borel structure, and let \(N\le W\) be a discrete full-rank integer lattice. Let \(d=\dim_{\mathbb R}W\), and assume \(d>0\). Then there exists \(x\in N\setminus\{0\}\) such that
\[
\lVert x\rVert
\le
\sqrt d\,\operatorname{cov}(N)^{1/d}.
\]

**Proof.** Choose a \(\mathbb Z\)-basis \(b_1,\dots,b_d\) of \(N\). Since \(N\) is full-rank, this is also a real basis of \(W\). Let \(F_N\) be the corresponding fundamental domain for the translation action of \(N\). It is bounded, so its volume is finite. By definition of the Euclidean covolume, \(\operatorname{cov}_{\mathrm{Euc}}(N)=\operatorname{vol}(F_N)\). Applying **(C)** to the full-rank lattice \(N\le W\) gives
\[
c:=\operatorname{cov}(N)=\operatorname{cov}_{\mathrm{Euc}}(N)=\operatorname{vol}(F_N).
\]
Because \(N\) is full-rank and \(d>0\), its Euclidean covolume is positive, so \(c>0\).

Set \(s=c^{1/d}\). Since \(d>0\), we have \(s\ge0\) and \(s^d=c\). Choose an orthonormal basis \(o_1,\dots,o_d\) of \(W\), and define
\[
S=\left\{x\in W:\ |\langle x,o_i\rangle|\le s\text{ for every }i\right\}.
\]
This is a coordinate cube. It is centrally symmetric and convex, and it is compact because it is closed and bounded; boundedness follows from the norm estimate
\[
\lVert x\rVert\le \sqrt d\,s
\qquad\text{for }x\in S,
\]
which is Parseval together with the coordinate bounds. Its volume is
\[
\operatorname{vol}(S)=(2s)^d=2^d s^d=2^d c=2^d\operatorname{vol}(F_N).
\]

We now invoke Minkowski’s convex-body theorem in the following form: for a countable additive subgroup \(N\) of a nontrivial finite-dimensional real inner product space (of dimension \(d>0\)) with a fundamental domain \(F_N\), if a centrally symmetric convex compact set \(S\) satisfies
\[
2^d\operatorname{vol}(F_N)\le \operatorname{vol}(S),
\]
then \(S\) contains a nonzero element of \(N\). Since \(d>0\), the space \(W\) is nontrivial, and the lattice \(N\) is countable because it has a finite \(\mathbb Z\)-basis. The set \(S\) satisfies all the required geometric hypotheses, and the displayed volume inequality holds with equality. Hence there exists \(x\in N\cap S\) with \(x\ne0\). For this \(x\), the norm estimate for \(S\) gives
\[
\lVert x\rVert\le \sqrt d\,s=\sqrt d\,c^{1/d}
=\sqrt d\,\operatorname{cov}(N)^{1/d}.
\]
This completes the proof. \(\square\)

<!-- lean: Formalism.F.shortVector_of -->
**Theorem 3 (Covolume comparison implies the short-vector property).**  
Assume the covolume comparison hypothesis **(C)**. Then the short-vector property **(S)** holds.

**Proof.** Let \(X\) be a finite-dimensional real inner product space, and let \(K\le X\) be a discrete integer lattice with \(K\ne\{0\}\). Let
\[
V=\operatorname{span}_{\mathbb R}K
\]
be the real span of \(K\), equipped with the inner product inherited from \(X\). Then \(V\) is finite-dimensional. Regard \(K\) as a lattice \(K_0\) inside \(V\) via the inclusion \(K\hookrightarrow V\). The identity inclusion gives a \(\mathbb Z\)-linear isomorphism
\[
\iota:K\to K_0.
\]
It preserves inner products because both inner products are the restriction of the inner product on \(X\).

The lattice \(K_0\) is discrete. Indeed, the inverse map \(K_0\to K\) is the continuous inclusion, and a continuous injection into the discrete space \(K\) makes \(K_0\) discrete. Also \(K_0\) is full-rank in \(V\): its real span inside \(V\) maps under the inclusion \(V\hookrightarrow X\) to \(\operatorname{span}_{\mathbb R}K=V\), and injectivity of the inclusion gives \(\operatorname{span}_{\mathbb R}K_0=V\).

Apply Theorem 1 to the inner-product-preserving isomorphism \(\iota:K\to K_0\). It yields
\[
\operatorname{cov}(K_0)=\operatorname{cov}(K).
\]
The rank equality is
\[
\dim_{\mathbb R}V=r(K).
\]
Indeed, \(\iota\) is a \(\mathbb Z\)-module isomorphism, so \(K\) and \(K_0\) have the same rank, and since \(K_0\) is full-rank in \(V\), its \(\mathbb Z\)-rank equals \(\dim_{\mathbb R}V\). Because \(K\ne\{0\}\), its rank is positive, hence \(\dim_{\mathbb R}V>0\).

Now apply Theorem 2 to the full-rank lattice \(K_0\le V\). This is legitimate: \(V\) is a finite-dimensional real inner product space with its Borel structure, \(K_0\) is discrete and full-rank, and \(\dim_{\mathbb R}V>0\). We obtain \(x\in K_0\setminus\{0\}\) such that
\[
\lVert x\rVert_V
\le
\sqrt{\dim_{\mathbb R}V}\,
\operatorname{cov}(K_0)^{1/\dim_{\mathbb R}V}.
\]
View \(x\) as an element \(v\) of \(X\) through the inclusion \(V\hookrightarrow X\). Then \(v\in K\), \(v\ne0\), and the norm is unchanged because \(V\) carries the restricted norm. Substituting \(\dim_{\mathbb R}V=r(K)\) and \(\operatorname{cov}(K_0)=\operatorname{cov}(K)\) gives
\[
\lVert v\rVert_X
\le
\sqrt{r(K)}\,\operatorname{cov}(K)^{1/r(K)}.
\]
Thus the short-vector property **(S)** holds. \(\square\)
