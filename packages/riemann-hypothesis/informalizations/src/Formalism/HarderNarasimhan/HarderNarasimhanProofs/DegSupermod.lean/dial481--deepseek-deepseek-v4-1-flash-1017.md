---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/DegSupermod.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the degree supermodularity assertion for additive images of submodules over an arbitrary ring. The central idea is to pass from an \(R\)-submodule \(N\le V\) to its image under an additive homomorphism \(\rho:V\to E\), viewed as a \(\mathbb Z\)-submodule of \(E\). Images commute with joins, and under injectivity on a containing submodule they also commute with meets. This reduces the general statement to the integral case for discrete \(\mathbb Z\)-submodules of finite-dimensional real inner product spaces. The integral case is taken from an imported result.

Throughout, let \(R\) be a ring, let \(V\) be an \(R\)-module, let \(E\) be a real inner product space, and let \(\rho:V\to E\) be an additive homomorphism. For an \(R\)-submodule \(N\le V\), define
\[
\operatorname{im}_{\rho}(N)=\{\rho(x):x\in N\}\subseteq E,
\]
viewed as a \(\mathbb Z\)-submodule of \(E\). For such \(N\), set
\[
\operatorname{rk}_{\rho}(N)=\operatorname{rk}(\operatorname{im}_{\rho}(N)),
\qquad
\deg_{\rho}(N)=\deg(\operatorname{im}_{\rho}(N)),
\]
where for a \(\mathbb Z\)-submodule \(M\le E\), \(\operatorname{rk}(M)=\operatorname{finrank}_{\mathbb Z}(M)\) is its \(\mathbb Z\)-module finrank, \(\operatorname{covol}(M)\) is the square root of the Gram determinant \(\sqrt{\det(\langle v_i,v_j\rangle)}\) of a \(\mathbb Z\)-basis \((v_i)\) of \(M\) when \(M\) is discrete (and \(0\) otherwise), and \(\deg(M)=-\log\operatorname{covol}(M)\).

The integral assertion is: for every finite-dimensional real inner product space \(E\), every discrete \(\mathbb Z\)-submodule \(H\le E\), and all \(\mathbb Z\)-submodules \(P,Q\le H\),
\[
\operatorname{rk}(P+Q)+\operatorname{rk}(P\cap Q)
=
\operatorname{rk}(P)+\operatorname{rk}(Q),
\]
and
\[
\deg(P)+\deg(Q)
\le
\deg(P+Q)+\deg(P\cap Q).
\]
The general assertion is: for every \(R\)-module \(V\), every finite-dimensional real inner product space \(E\), every additive homomorphism \(\rho:V\to E\), and all submodules \(L,A,B\le V\) with \(A,B\le L\), if \(\rho\) is injective on \(L\) and \(\operatorname{im}_{\rho}(L)\) is discrete, then
\[
\operatorname{rk}_{\rho}(A+B)+\operatorname{rk}_{\rho}(A\cap B)
=
\operatorname{rk}_{\rho}(A)+\operatorname{rk}_{\rho}(B),
\]
and
\[
\deg_{\rho}(A)+\deg_{\rho}(B)
\le
\deg_{\rho}(A+B)+\deg_{\rho}(A\cap B).
\]

<!-- lean: Formalism.HN.degSupermod_mem_zl -->
**Lemma 1 (Membership in an image submodule).** Let \(R\) be a ring, \(V\) an \(R\)-module, \(E\) a real inner product space, and \(\rho:V\to E\) an additive homomorphism. For every \(R\)-submodule \(N\le V\) and every \(y\in E\),
\[
y\in \operatorname{im}_{\rho}(N)
\iff
\exists x\in N,\ \rho(x)=y.
\]
This is immediate from the definition of \(\operatorname{im}_{\rho}(N)\).

<!-- lean: Formalism.HN.degSupermod_zl_mono -->
**Lemma 2 (Monotonicity of image submodules).** With the same ambient data, if \(A\le B\) are \(R\)-submodules of \(V\), then
\[
\operatorname{im}_{\rho}(A)\le \operatorname{im}_{\rho}(B).
\]
Indeed, if \(y=\rho(x)\) for some \(x\in A\), then \(x\in B\), so \(y\in \operatorname{im}_{\rho}(B)\).

<!-- lean: Formalism.HN.degSupermod_zl_sup -->
**Lemma 3 (Images preserve joins).** With the same ambient data, for all \(R\)-submodules \(A,B\le V\),
\[
\operatorname{im}_{\rho}(A+B)
=
\operatorname{im}_{\rho}(A)+\operatorname{im}_{\rho}(B)
\]
as \(\mathbb Z\)-submodules of \(E\). Since \(\rho\) is additive, it sends finite sums to finite sums; this gives both inclusions. Here the join in the lattice of \(\mathbb Z\)-submodules is the sum.

<!-- lean: Formalism.HN.degSupermod_zl_inf -->
**Lemma 4 (Images preserve meets under injectivity).** With the same ambient data, let \(L,A,B\le V\) be \(R\)-submodules such that \(A\le L\), \(B\le L\), and \(\rho\) is injective on \(L\). Then
\[
\operatorname{im}_{\rho}(A\cap B)
=
\operatorname{im}_{\rho}(A)\cap \operatorname{im}_{\rho}(B)
\]
as \(\mathbb Z\)-submodules of \(E\). The inclusion from left to right is immediate. Conversely, if \(y\in \operatorname{im}_{\rho}(A)\cap \operatorname{im}_{\rho}(B)\), then \(y=\rho(a)=\rho(b)\) with \(a\in A\) and \(b\in B\). Since \(A,B\le L\), both \(a,b\) lie in \(L\), and injectivity of \(\rho\) on \(L\) gives \(a=b\). Hence \(a\in A\cap B\), so \(y\in \operatorname{im}_{\rho}(A\cap B)\).

<!-- lean: Formalism.HN.degSupermod_of -->
**Theorem 5 (Reduction from the integral case).** If the integral assertion holds, then the general assertion holds.

Proof. Let \(R,V,E,\rho,L,A,B\) be as in the general assertion, with \(A,B\le L\), \(\rho\) injective on \(L\), and \(\operatorname{im}_{\rho}(L)\) discrete. Put
\[
M=\operatorname{im}_{\rho}(L),\qquad
P=\operatorname{im}_{\rho}(A),\qquad
Q=\operatorname{im}_{\rho}(B).
\]
By Lemma 2, \(P\le M\) and \(Q\le M\). The discreteness of \(M\) is exactly the discreteness hypothesis required by the integral assertion. Applying the integral assertion to the discrete \(\mathbb Z\)-submodule \(M\) and its \(\mathbb Z\)-submodules \(P,Q\) gives
\[
\operatorname{rk}(P+Q)+\operatorname{rk}(P\cap Q)
=
\operatorname{rk}(P)+\operatorname{rk}(Q),
\]
and
\[
\deg(P)+\deg(Q)
\le
\deg(P+Q)+\deg(P\cap Q).
\]
By Lemma 3, \(P+Q=\operatorname{im}_{\rho}(A+B)\). By Lemma 4, using the injectivity of \(\rho\) on \(L\) and the inclusions \(A,B\le L\), we have \(P\cap Q=\operatorname{im}_{\rho}(A\cap B)\). Since \(\operatorname{rk}_{\rho}\) and \(\deg_{\rho}\) are defined as the rank and degree of the corresponding image submodule, the displayed inequalities become precisely the two conclusions of the general assertion for \(A\) and \(B\).

<!-- lean: Formalism.HN.degree_supermodular -->
**Theorem 6 (Degree supermodularity).** The general assertion holds.

Proof. This is Theorem 5 applied to the imported integral assertion, which supplies the hypothesis of the reduction.
