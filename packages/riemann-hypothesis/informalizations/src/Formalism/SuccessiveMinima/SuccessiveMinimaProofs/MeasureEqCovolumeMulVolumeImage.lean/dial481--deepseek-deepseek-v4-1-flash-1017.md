---
module: "src/Formalism/SuccessiveMinima/SuccessiveMinimaProofs/MeasureEqCovolumeMulVolumeImage.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes two results. The first is a change-of-variables formula for additive Haar measure on a finite-dimensional real normed vector space equipped with a full discrete \(\mathbb Z\)-lattice: the measure of a set equals the lattice covolume times the Lebesgue volume of its coordinates in the real basis induced by a \(\mathbb Z\)-basis of the lattice. The second is a conditional derivation of the upper bound in Minkowski’s second theorem, assuming three formal conditions: a Minkowski core volume inequality, the existence of successive-minima vectors with an extremal span property, and the existence of an adapted lattice basis.

Throughout, \(\operatorname{vol}_J\) denotes product Lebesgue measure on \(J\to\mathbb R\) for a finite index set \(J\), normalized so that the unit cube has volume \(1\). For an additive Haar measure \(\mu\) (taking values in \([0,\infty]\)), \(\mu_{\mathbb R}(S)\in[0,\infty)\) denotes the real-valued measure of \(S\), equal to \(\mu(S)\) when \(\mu(S)<\infty\) and \(0\) if \(\mu(S)=\infty\). A full \(\mathbb Z\)-lattice in a finite-dimensional real normed space \(E\) means a discrete \(\mathbb Z\)-submodule \(L\subseteq E\) whose \(\mathbb R\)-span is all of \(E\). For such a lattice \(L\) and additive Haar measure \(\mu\), \(\operatorname{covol}(L,\mu)\) denotes the covolume of \(L\) relative to \(\mu\), equivalently the \(\mu\)-measure of a fundamental domain for \(L\).

<!-- lean: Formalism.FN.measure_eq_covolume_mul_volume_image -->
**Theorem 1 (Haar measure as covolume times coordinate volume).** Let \(V\) be a finite-dimensional real normed vector space equipped with its Borel \(\sigma\)-algebra. Let \(\mu\) be an additive Haar measure on \(V\). Let \(M\subset V\) be a discrete full \(\mathbb Z\)-lattice in \(V\) (a discrete \(\mathbb Z\)-submodule with \(\operatorname{span}_{\mathbb R}(M)=V\)). Let \(\iota\) be a finite index set, and let \(b\) be a \(\mathbb Z\)-basis of \(M\) indexed by \(\iota\). Let \(B\) be the real basis of \(V\) induced by \(b\), and let \(\Phi:V\to(\iota\to\mathbb R)\) be the coordinate map of \(B\). Then for every subset \(S\subset V\),
\[
\mu(S)=\operatorname{covol}(M,\mu)\,
\operatorname{vol}_\iota(\Phi(S)),
\]
where the nonnegative real number \(\operatorname{covol}(M,\mu)\) is viewed in \([0,\infty]\).

**Proof.** The coordinate map \(\Phi\) is a linear homeomorphism. Hence the pushforward \(\Phi_*\mu\) is an additive Haar measure on \(\mathbb R^\iota\). By uniqueness of additive Haar measure on \(\mathbb R^\iota\), there is a scalar \(c\) such that \(\Phi_*\mu=c\,\operatorname{vol}_\iota\). Equivalently, for every \(T\subset V\),
\[
\mu(T)=c\,\operatorname{vol}_\iota(\Phi(T)).
\]
To determine \(c\), take a fundamental domain \(\mathcal F\) for \(M\) adapted to \(B\). Its image \(\Phi(\mathcal F)\) is the half-open unit cube in \(\mathbb R^\iota\), which has volume \(1\). Therefore
\[
c=c\,\operatorname{vol}_\iota(\Phi(\mathcal F))=\mu(\mathcal F).
\]
Since \(\mathcal F\) is a fundamental domain for \(M\), its \(\mu\)-measure is the covolume \(\operatorname{covol}(M,\mu)\). Thus \(c=\operatorname{covol}(M,\mu)\), and the displayed formula follows for arbitrary \(S\). The finite-dimensionality and Borel structure make \(\Phi\) a measurable linear homeomorphism; the additive Haar hypothesis provides the pushforward and uniqueness of Haar measure; the full-lattice condition and the \(\mathbb Z\)-basis identify the scalar with the covolume.

For the second theorem, we use the following notions. For a finite-dimensional real normed space \(E\), a discrete full \(\mathbb Z\)-lattice \(L\subset E\), a set \(K\subset E\), and \(i\in\mathbb N\), the \(i\)-th successive minimum is
\[
\operatorname{succMin}(L,K,i)
=
\inf\{t\ge 0:\dim_{\mathbb R}\operatorname{span}_{\mathbb R}(L\cap tK)\ge i\},
\]
where \(tK=\{t x:x\in K\}\).

The Minkowski core condition \(\mathrm{MinkCore}\) is the following assertion. For every \(m\in\mathbb N\), every bounded open convex symmetric set \(D\subset\mathbb R^m\), and every positive nondecreasing sequence \(\alpha_0,\dots,\alpha_{m-1}\), suppose that for every \(j\) and every \(x,y\in\alpha_jD\), if \(x_i-y_i\in\mathbb Z\) for all \(i\), then \(x_i=y_i\) for all \(i\ge j\). Then
\[
\operatorname{vol}_m(D)_{\mathbb R}\prod_{i=0}^{m-1}\alpha_i\le 1.
\]

The successive-minima existence condition \(\mathrm{SuccMinFacts}\) asserts: for every finite-dimensional real normed space \(E\), every discrete full \(\mathbb Z\)-lattice \(L\subset E\), and every compact convex symmetric \(K\subset E\) with \(0\in\operatorname{int}K\), there exist \(v_0,\dots,v_{n-1}\in L\), where \(n=\dim_{\mathbb R}E\), such that the \(v_i\) are real linearly independent, \(v_i\in\lambda_iK\) with \(\lambda_i=\operatorname{succMin}(L,K,i+1)\), all \(\lambda_i>0\), the sequence \(\lambda_i\) is nondecreasing, and for every \(i\) and every \(u\in L\cap\lambda_i\operatorname{int}K\), one has
\[
u\in\operatorname{span}_{\mathbb R}(v_0,\dots,v_{i-1}),
\]
with the empty span understood as \(\{0\}\).

The adapted-basis condition \(\mathrm{AdaptedBasis}\) asserts: for every \(E,L\) as above and every real linearly independent sequence \(v_0,\dots,v_{n-1}\in L\), there exists a \(\mathbb Z\)-basis \(g_0,\dots,g_{n-1}\) of \(L\) such that for every \(j\),
\[
\operatorname{span}_{\mathbb R}(g_0,\dots,g_j)
=
\operatorname{span}_{\mathbb R}(v_0,\dots,v_j),
\]
where the \(g_i\) are regarded as elements of \(E\).

The Minkowski second upper-bound condition \(\mathrm{MinkowskiIIUpper}\) asserts: for every \(E\), every additive Haar measure \(\nu\), every discrete full lattice \(L\subset E\), and every compact convex symmetric \(K\subset E\) with \(0\in\operatorname{int}K\), with \(n=\dim_{\mathbb R}E\) and \(\lambda_i=\operatorname{succMin}(L,K,i+1)\),
\[
\nu_{\mathbb R}(K)\prod_{i=0}^{n-1}\lambda_i
\le
2^n\operatorname{covol}(L,\nu).
\]

<!-- lean: Formalism.FN.minkowskiIIUpper_of -->
**Theorem 2 (Conditional upper bound of Minkowski’s second theorem).** If \(\mathrm{MinkCore}\), \(\mathrm{SuccMinFacts}\), and \(\mathrm{AdaptedBasis}\) all hold, then \(\mathrm{MinkowskiIIUpper}\) holds.

**Proof.** Assume the three conditions. Fix \(E,\nu,L,K\) as in \(\mathrm{MinkowskiIIUpper}\), put \(n=\dim_{\mathbb R}E\), and set \(\lambda_i=\operatorname{succMin}(L,K,i+1)\). By \(\mathrm{SuccMinFacts}\), choose real linearly independent vectors \(v_0,\dots,v_{n-1}\in L\) with \(v_i\in\lambda_iK\), positive nondecreasing \(\lambda_i\), and the extremal span property. By \(\mathrm{AdaptedBasis}\), choose a \(\mathbb Z\)-basis \(g_0,\dots,g_{n-1}\) of \(L\) whose flag spans agree with those of the \(v_i\). Let \(A\) be the induced real basis of \(E\), so \(A_i=g_i\) as elements of \(E\), and let \(\Psi:E\to(\{0,\dots,n-1\}\to\mathbb R)\) be the coordinate map of \(A\). Define
\[
C=\Psi\!\left(\tfrac12\operatorname{int}K\right)\subset\mathbb R^n.
\]

We verify that \(C\) and the sequence \(\lambda_i\) satisfy \(\mathrm{MinkCore}\). The set \(C\) is open because \(\operatorname{int}K\) is open, scaling by \(1/2\) is a homeomorphism, and \(\Psi\) is a linear homeomorphism. It is convex because \(\operatorname{int}K\) is convex (here \(0\in\operatorname{int}K\) ensures nonempty interior), scaling preserves convexity, and linear images preserve convexity. It is symmetric: negation is a homeomorphism sending \(K\) to \(K\), hence sending \(\operatorname{int}K\) to itself, and then linearity of \(\Psi\) gives symmetry of \(C\). It is bounded: \(K\) is compact hence bounded, \(\operatorname{int}K\subset K\), scaling preserves boundedness, and continuous linear images of bounded sets are bounded.

Now let \(j\in\{0,\dots,n-1\}\) and let \(r,s\in\lambda_jC\) satisfy \(r_i-s_i\in\mathbb Z\) for all \(i\). Write \(r=\lambda_j\Psi(\frac12 a)\) and \(s=\lambda_j\Psi(\frac12 a')\) with \(a,a'\in\operatorname{int}K\), and set
\[
u=\lambda_j\left(\tfrac12a-\tfrac12a'\right).
\]
Then \(\Psi(u)=r-s\), so the coordinates of \(\Psi(u)\) are integers. Since \(g_i\) is a \(\mathbb Z\)-basis of \(L\) and \(A_i=g_i\), the identity \(u=\sum_i \Psi(u)_iA_i\) expresses \(u\) as an integral combination of the \(g_i\), hence \(u\in L\). Also \(\frac12a-\frac12a'\in\operatorname{int}K\): indeed \(a'\in\operatorname{int}K\) implies \(-a'\in\operatorname{int}K\) by symmetry, and convexity gives \(\frac12a+\frac12(-a')\in\operatorname{int}K\). Thus \(u\in L\cap\lambda_j\operatorname{int}K\). The extremal property from \(\mathrm{SuccMinFacts}\) gives
\[
u\in\operatorname{span}_{\mathbb R}(v_0,\dots,v_{j-1}).
\]
For each \(k<j\), the adapted-basis property gives \(v_k\in\operatorname{span}_{\mathbb R}(A_0,\dots,A_k)\subseteq\operatorname{span}_{\mathbb R}(A_0,\dots,A_{j-1})\). Hence
\[
\operatorname{span}_{\mathbb R}(v_0,\dots,v_{j-1})
\subseteq
\operatorname{span}_{\mathbb R}(A_0,\dots,A_{j-1}).
\]
Therefore the \(\Psi\)-coordinates of \(u\) vanish in positions \(i\ge j\). Since \(\Psi(u)=r-s\), we get \(r_i=s_i\) for all \(i\ge j\). Thus \(\mathrm{MinkCore}\) applies to \(C\) and the sequence \(\lambda_i\), giving
\[
\operatorname{vol}_n(C)_{\mathbb R}\prod_{i=0}^{n-1}\lambda_i\le 1. \tag{1}
\]

Apply Theorem 1 to \(\nu\), the lattice \(L\), the basis \(g\), and the set \(\frac12\operatorname{int}K\). Since \(A\) is the induced real basis, this gives, in extended nonnegative reals,
\[
\nu\!\left(\tfrac12\operatorname{int}K\right)
=
\operatorname{covol}(L,\nu)\,\operatorname{vol}_n(C).
\]
Taking real measures and using the scaling rule for additive Haar measure,
\[
\nu_{\mathbb R}\!\left(\tfrac12\operatorname{int}K\right)
=
\left(\tfrac12\right)^n\nu_{\mathbb R}(\operatorname{int}K),
\]
we obtain
\[
\nu_{\mathbb R}(\operatorname{int}K)
=
2^n\operatorname{covol}(L,\nu)\operatorname{vol}_n(C)_{\mathbb R}. \tag{2}
\]
Because \(K\) is compact and convex, its frontier has \(\nu\)-measure zero; compactness also makes \(\nu(K)\) finite. Hence \(\nu_{\mathbb R}(K)=\nu_{\mathbb R}(\operatorname{int}K)\). Multiplying (2) by the nonnegative product \(\prod_i\lambda_i\) and using (1), and using that the covolume is nonnegative, yields
\[
\nu_{\mathbb R}(K)\prod_{i=0}^{n-1}\lambda_i
=
2^n\operatorname{covol}(L,\nu)
\left(\operatorname{vol}_n(C)_{\mathbb R}\prod_{i=0}^{n-1}\lambda_i\right)
\le
2^n\operatorname{covol}(L,\nu).
\]
This is exactly \(\mathrm{MinkowskiIIUpper}\).
