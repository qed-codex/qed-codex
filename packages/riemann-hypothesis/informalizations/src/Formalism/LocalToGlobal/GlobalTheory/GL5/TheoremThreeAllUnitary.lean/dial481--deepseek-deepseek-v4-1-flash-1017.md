---
module: "src/Formalism/LocalToGlobal/GlobalTheory/GL5/TheoremThreeAllUnitary.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves an all-unitary formal-degree bound. The main result says that if an arithmetic datum satisfies the CD-scale tie, the HC formal-degree identity, and the last-line family mass identity (all defined below), then the formal degree of every discrete-series unitary representation in the family is bounded above by an explicit expression involving the low K-type dimension, the oscillation of the HC parameter, the numbers of positive and negative signs in the labelling, and a constant \(C_3\). The central idea is to compare the HC formal degree with the tau-dimension \(d_\tau\), count opposite-sign ordered pairs combinatorially, and then use the last-line identity to replace \(d_\tau\) by the dimension of the low K-type submodule.

Let \(N\in\mathbb N\), let \(\varepsilon:\operatorname{Fin}N\to\{\mathrm{true},\mathrm{false}\}\), and put
\[
N_+(\varepsilon)=\#\{a\in\operatorname{Fin}N:\varepsilon_a=\mathrm{true}\},\qquad
N_-(\varepsilon)=\#\{a\in\operatorname{Fin}N:\varepsilon_a=\mathrm{false}\}.
\]
For a real parameter \(\lambda:\operatorname{Fin}N\to\mathbb R\), define
\[
\operatorname{osc}(\lambda)=\sup_{a,b\in\operatorname{Fin}N}|\lambda_a-\lambda_b|.
\]
Also set
\[
F(N)=\prod_{i=0}^{N-1} i!.
\]
The HC formal degree is
\[
\operatorname{fdegHC}(\lambda)
=
\frac{\prod_{a<b}|\lambda_a-\lambda_b|}{\prod_{a<b}(b-a)},
\]
where \(a,b\in\operatorname{Fin}N\) and \(b-a\) denotes the real difference of their natural-number representatives. The parameter \(\lambda\) is an HC parameter if it is strictly decreasing and for every \(a\in\operatorname{Fin}N\) there is an integer \(m_a\) such that
\[
\lambda_a-\frac{N-1}{2}=m_a.
\]
Define
\[
\rho_N(\varepsilon,a)
=
\frac{
\#\{b\in\operatorname{Fin}N:a<b,\ \varepsilon_b\ne\varepsilon_a\}
-
\#\{b\in\operatorname{Fin}N:b<a,\ \varepsilon_b\ne\varepsilon_a\}
}{2},
\]
and
\[
\rho_C(\varepsilon,a)
=
\frac{
\#\{b\in\operatorname{Fin}N:a<b,\ \varepsilon_b=\varepsilon_a\}
-
\#\{b\in\operatorname{Fin}N:b<a,\ \varepsilon_b=\varepsilon_a\}
}{2}.
\]
The tau-dimension is
\[
d_\tau(\varepsilon,\lambda)
=
\frac{
\prod_{a\in\operatorname{Fin}N}\prod_{\substack{b\in\operatorname{Fin}N\\a<b,\ \varepsilon_a=\varepsilon_b}}
\bigl((\lambda_a+\rho_N(\varepsilon,a))-(\lambda_b+\rho_N(\varepsilon,b))\bigr)
}{
F(N_+(\varepsilon))F(N_-(\varepsilon))
}.
\]
Define
\[
\operatorname{lowK}(\varepsilon,\lambda)_a
=
\lambda_a+\rho_N(\varepsilon,a)-\rho_C(\varepsilon,a),
\]
and for \(\omega:\operatorname{Fin}N\to\mathbb R\),
\[
V(\varepsilon,\omega)=\sum_{a\in\operatorname{Fin}N}(\omega_a+2\rho_C(\varepsilon,a))^2.
\]
For \(h_0\in\mathbb R\), the condition \(\operatorname{GapAtLeast}(\varepsilon,\lambda,h_0)\) means that for all \(a,b\in\operatorname{Fin}N\), if \(\varepsilon_a\ne\varepsilon_b\), then
\[
h_0\le|\lambda_a-\lambda_b|.
\]

For the representation-theoretic side, let \(J(\varepsilon)\) be the diagonal matrix with entries \(1\) where \(\varepsilon\) is true and \(-1\) where it is false, and let
\[
UJ(\varepsilon)=\{g\in \mathrm{GL}_N(\mathbb C):g^*J(\varepsilon)g=J(\varepsilon)\}.
\]
Let \(\mu_G(\varepsilon)\) be Haar measure on \(UJ(\varepsilon)\). For natural numbers \(P,Q\), let
\[
J_{P,Q}=\operatorname{diag}(1_P,-1_Q)
\]
and
\[
Upq(P,Q)=\{g\in \mathrm{GL}_{P+Q}(\mathbb C):g^*J_{P,Q}g=J_{P,Q}\}.
\]
For \(g\in UJ(\varepsilon)\), let \(\operatorname{umat}(g)\) be its underlying matrix; for \(h\in Upq(P,Q)\), let \(\operatorname{mat}(h)\) be its underlying matrix. For a measure \(\mu\) on \(UJ(\varepsilon)\), a representation \(\sigma\), and a vector \(w\), define
\[
\operatorname{fdegOf}(\mu,\sigma,w)
=
\frac{\lVert w\rVert^4}
{\displaystyle\int_{UJ(\varepsilon)}|\langle w,\sigma(\operatorname{umat}(g))w\rangle|^2\,d\mu(g)}.
\]
Let $K(\varepsilon)=\{g\in U(N):gJ(\varepsilon)=J(\varepsilon)g\}$ be the maximal compact subgroup of $UJ(\varepsilon)$ consisting of unitary matrices commuting with $J(\varepsilon)$. A vector $v\in H$ has $K(\varepsilon)$-weight $\omega:\operatorname{Fin}N\to\mathbb R$ under $\sigma$ if for every $\theta:\operatorname{Fin}N\to\mathbb R$ such that $\operatorname{diag}(e^{i\theta_a})\in K(\varepsilon)$, one has
\[
\sigma\bigl(\operatorname{diag}(e^{i\theta_a})\bigr)v
=
\exp\!\left(i\sum_{a\in\operatorname{Fin}N}\omega_a\theta_a\right)v.
\]
A weight $\mu:\operatorname{Fin}N\to\mathbb R$ is compactly dominated by $\omega$ if there exist nonnegative integers $c_{a,b}$ supported on pairs $a<b$ with $\varepsilon_a=\varepsilon_b$ such that $\omega-\mu=\sum_{a,b}c_{a,b}(e_a-e_b)$, where $e_a\in\mathbb R^N$ is the $a$-th standard basis vector. A complex submodule $S\subseteq H$ is a $K$-type of weight $\omega$ for $(\varepsilon,\sigma)$, written $\operatorname{IsKTypeOf}(\varepsilon,\sigma,\omega,S)$, if $S$ is finite-dimensional, $K(\varepsilon)$-invariant ($\sigma(g)v\in S$ for all $g\in K(\varepsilon)$ and $v\in S$), $K(\varepsilon)$-irreducible (its only $K(\varepsilon)$-invariant submodules are $\{0\}$ and $S$), contains a nonzero vector of $K(\varepsilon)$-weight $\omega$, and every weight $\mu$ of a nonzero vector in $S$ is compactly dominated by $\omega$.

A discrete-series datum for $(\varepsilon,\lambda,\sigma)$ means that $H$ is a complete nontrivial complex Hilbert space, $\sigma$ is a continuous unitary irreducible representation of $UJ(\varepsilon)$ on $H$, all matrix coefficients are square-integrable with respect to $\mu_G(\varepsilon)$, there is a $K$-type submodule of weight $\operatorname{lowK}(\varepsilon,\lambda)$, and among all $K$-type submodules the quantity $V(\varepsilon,\omega)$ is minimized at $\omega=\operatorname{lowK}(\varepsilon,\lambda)$.

An arithmetic datum $D$ supplies a nonnegative scale $c_D(n,\varepsilon)$ and Haar measures $\nu_{P,Q}$ on $Upq(P,Q)$. The CD-scale tie for $D$ says that for every $n,\varepsilon,P,Q$ and every bijection $\iota:\operatorname{Fin}P\sqcup\operatorname{Fin}Q\to\operatorname{Fin}n$ such that
\[
\varepsilon(\iota(\mathrm{inl}\,i))=\mathrm{true}
\quad\text{for all }i\in\operatorname{Fin}P,
\qquad
\varepsilon(\iota(\mathrm{inr}\,j))=\mathrm{false}
\quad\text{for all }j\in\operatorname{Fin}Q,
\]
and every measurable \(A\subseteq UJ(\varepsilon)\), one has
\[
(c_D(n,\varepsilon)\mu_G(\varepsilon))(A)
=
\nu_{P,Q}\left(\left\{g\in Upq(P,Q): \exists u\in A,\ \operatorname{umat}(u)=\operatorname{reindex}_{\iota,\iota}(\operatorname{mat}(g))\right\}\right),
\]
where \(\operatorname{reindex}_{\iota,\iota}\) reindexes rows and columns along \(\iota\).

The HC formal-degree identity for \(D\) says that, assuming the CD-scale tie for \(D\), for every \(N\), every \(\varepsilon:\operatorname{Fin}N\to\{\mathrm{true},\mathrm{false}\}\), every HC parameter \(\lambda:\operatorname{Fin}N\to\mathbb R\), every complex Hilbert space \(H\), every continuous linear-map-valued \(\sigma\), and every nonzero vector \(w\in H\) such that \((\varepsilon,\lambda,\sigma)\) is a discrete-series datum, one has
\[
\operatorname{fdegOf}\bigl(c_D(N,\varepsilon)\mu_G(\varepsilon),\sigma,w\bigr)
=
\operatorname{fdegHC}(\lambda).
\]
The last-line family mass identity for \(D\) says that for every \(N\), every \(\varepsilon:\operatorname{Fin}N\to\{\mathrm{true},\mathrm{false}\}\), every HC parameter \(\lambda:\operatorname{Fin}N\to\mathbb R\), every complex Hilbert space \(H\), and every \(\sigma\) such that \((\varepsilon,\lambda,\sigma)\) is a discrete-series datum, the submodule
\[
\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)
=
\sup\{S\subseteq H:\operatorname{IsKTypeOf}(\varepsilon,\sigma,\operatorname{lowK}(\varepsilon,\lambda),S)\}
\]
satisfies
\[
\operatorname{IsKTypeOf}\bigl(\varepsilon,\sigma,\operatorname{lowK}(\varepsilon,\lambda),\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)\bigr)
\]
and the real cast of its complex dimension equals \(d_\tau(\varepsilon,\lambda)\):
\[
\dim_{\mathbb C}\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)=d_\tau(\varepsilon,\lambda).
\]
Finally, the general representation-dimension bound for \(D\) with constant \(C_3\) says that for every \(N,\varepsilon,\lambda,e_0,h_0,H,\sigma,w\), if \(\lambda\) is an HC parameter, \(\operatorname{GapAtLeast}(\varepsilon,\lambda,h_0)\) holds, \(\exp(-N)\le e_0<1/2\), the lower bound
\[
\frac{C_3\min(N_+(\varepsilon),N_-(\varepsilon))(N_+(\varepsilon)N_-(\varepsilon))^3N\log N}{e_0^2}\le h_0
\]
holds, \((\varepsilon,\lambda,\sigma)\) is a discrete-series datum, and \(w\ne0\), then
\[
(1-e_0)\operatorname{fdegHC}(\lambda)
\le
\operatorname{fdegOf}\bigl(c_D(N,\varepsilon)\mu_G(\varepsilon),\sigma,w\bigr)
\]
and
\[
\operatorname{fdegOf}\bigl(c_D(N,\varepsilon)\mu_G(\varepsilon),\sigma,w\bigr)
\le
4\dim_{\mathbb C}\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)
\bigl(C_3N_+(\varepsilon)N_-(\varepsilon)N\operatorname{osc}(\lambda)\bigr)^{N_+(\varepsilon)N_-(\varepsilon)},
\]
where \(N_+(\varepsilon)\) and \(N_-(\varepsilon)\) are regarded as real numbers in the products and in the lower bound, and the exponent is the natural-number product \(N_+(\varepsilon)N_-(\varepsilon)\) (equivalently, the real power with exponent the cast of that product).

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.ncPairs_card_le -->
**Lemma 1 (Opposite-label ordered pairs).** Let \(N\ge0\) and let \(\varepsilon:\operatorname{Fin}N\to\{\mathrm{true},\mathrm{false}\}\). Then
\[
\sum_{a\in\operatorname{Fin}N}\#\{b\in\operatorname{Fin}N:a<b,\ \varepsilon_a\ne\varepsilon_b\}
\le
N_+(\varepsilon)N_-(\varepsilon).
\]
Equivalently, the number of ordered pairs \((a,b)\) with \(a<b\) and opposite labels is at most the product of the numbers of positively and negatively labelled indices.

*Proof.* The left-hand side is the cardinality of the set
\[
\mathcal{P}=\{(a,b):a<b,\ \varepsilon_a\ne\varepsilon_b\}.
\]
Let \(T_+=\{a\in\operatorname{Fin}N:\varepsilon_a=\mathrm{true}\}\) and \(T_-=\{b\in\operatorname{Fin}N:\varepsilon_b=\mathrm{false}\}\). Define a map \(\mathcal{P}\to T_+\times T_-\) by sending \((a,b)\) to \((a,b)\) if \(\varepsilon_a=\mathrm{true}\) and \(\varepsilon_b=\mathrm{false}\), and to \((b,a)\) otherwise. This map is injective: from its value one recovers the true-labelled index and the false-labelled index, and the order \(a<b\) determines the original pair. Hence \(|\mathcal{P}|\le |T_+||T_-|=N_+(\varepsilon)N_-(\varepsilon)\). ∎

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.sub_le_lamAbs -->
**Lemma 2 (A difference is bounded by the oscillation).** For every real parameter \(\lambda:\operatorname{Fin}N\to\mathbb R\) and all indices \(a,b\in\operatorname{Fin}N\),
\[
\lambda_a-\lambda_b\le \operatorname{osc}(\lambda).
\]

*Proof.* One has
\[
\lambda_a-\lambda_b\le |\lambda_a-\lambda_b|
\le \sup_{x,y\in\operatorname{Fin}N}|\lambda_x-\lambda_y|
= \operatorname{osc}(\lambda).
\]
The supremum is finite because \(\operatorname{Fin}N\) is finite. ∎

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.lamAbs_ge_one -->
**Lemma 3 (HC parameters have oscillation at least one).** Let \(\lambda:\operatorname{Fin}N\to\mathbb R\) be an HC parameter. If \(N\ge 2\), then
\[
1\le \operatorname{osc}(\lambda).
\]

*Proof.* Since \(N\ge 2\), the indices \(i_0=\langle0,\dots\rangle\) and \(i_1=\langle1,\dots\rangle\) exist. The HC condition gives integers \(m_0,m_1\) such that
\[
\lambda_{i_0}-\frac{N-1}{2}=m_0,
\qquad
\lambda_{i_1}-\frac{N-1}{2}=m_1.
\]
Thus
\[
\lambda_{i_0}-\lambda_{i_1}=m_0-m_1.
\]
Strict decrease gives \(\lambda_{i_0}>\lambda_{i_1}\), so \(m_0-m_1\) is a positive integer, hence at least \(1\). Therefore
\[
1\le \lambda_{i_0}-\lambda_{i_1}
\le \operatorname{osc}(\lambda)
\]
by Lemma 2. ∎

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.facProd_mul_le -->
**Lemma 4 (Supermultiplicativity of the factorial product).** For all natural numbers \(r,s\),
\[
F(r)F(s)\le F(r+s).
\]

*Proof.* By definition,
\[
F(r)F(s)
=
\left(\prod_{i=0}^{r-1}i!\right)
\left(\prod_{j=0}^{s-1}j!\right)
\le
\left(\prod_{i=0}^{r-1}i!\right)
\left(\prod_{j=0}^{s-1}(r+j)!\right)
=
\prod_{k=0}^{r+s-1}k!
=
F(r+s),
\]
because \(j!\le (r+j)!\) for every \(j\). ∎

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.fdegHC_le_dTau -->
**Lemma 5 (HC formal degree versus the tau dimension).** Let \(\varepsilon:\operatorname{Fin}N\to\{\mathrm{true},\mathrm{false}\}\) and let \(\lambda:\operatorname{Fin}N\to\mathbb R\) be an HC parameter. Then
\[
\operatorname{fdegHC}(\lambda)
\le
d_\tau(\varepsilon,\lambda)\,
\operatorname{osc}(\lambda)^{N_+(\varepsilon)N_-(\varepsilon)}.
\]

*Proof.* Since \(\lambda\) is strictly decreasing, for every \(a<b\) one has \(\lambda_a-\lambda_b>0\), so \(|\lambda_a-\lambda_b|=\lambda_a-\lambda_b\). For \(a<b\) with \(\varepsilon_a=\varepsilon_b\), a direct count from the definition of \(\rho_N\) gives
\[
\rho_N(\varepsilon,a)-\rho_N(\varepsilon,b)
=
\#\{x:a<x<b,\ \varepsilon_x\ne\varepsilon_a\}.
\]
Hence
\[
(\lambda_a+\rho_N(\varepsilon,a))-(\lambda_b+\rho_N(\varepsilon,b))
=
(\lambda_a-\lambda_b)
+
\#\{x:a<x<b,\ \varepsilon_x\ne\varepsilon_a\}
\ge
\lambda_a-\lambda_b>0.
\]
Splitting the numerator product into same-sign and opposite-sign pairs gives
\[
\prod_{a<b}|\lambda_a-\lambda_b|
\le
A\,
\operatorname{osc}(\lambda)^{E},
\]
where
\[
A=
\prod_{\substack{a<b\\ \varepsilon_a=\varepsilon_b}}
\bigl((\lambda_a+\rho_N(\varepsilon,a))-(\lambda_b+\rho_N(\varepsilon,b))\bigr)
\]
and
\[
E=\sum_{a\in\operatorname{Fin}N}\#\{b\in\operatorname{Fin}N:a<b,\ \varepsilon_a\ne\varepsilon_b\}.
\]
By Lemma 1, \(E\le N_+(\varepsilon)N_-(\varepsilon)\). If \(N\ge2\), Lemma 3 gives \(\operatorname{osc}(\lambda)\ge1\), so replacing the exponent \(E\) by the larger \(N_+(\varepsilon)N_-(\varepsilon)\) only increases the right-hand side. If \(N<2\), then \(N_+(\varepsilon)N_-(\varepsilon)=0\) and there are no opposite-sign pairs, so \(E=0\), and the same conclusion holds. Therefore
\[
\prod_{a<b}|\lambda_a-\lambda_b|
\le
A\,
\operatorname{osc}(\lambda)^{N_+(\varepsilon)N_-(\varepsilon)}.
\]
A direct calculation gives
\[
\prod_{a<b}(b-a)=F(N).
\]
Also \(N_+(\varepsilon)+N_-(\varepsilon)=N\), so Lemma 4 yields
\[
F(N_+(\varepsilon))F(N_-(\varepsilon))\le F(N).
\]
The product \(A\) is nonnegative because each same-sign factor is positive, and \(\operatorname{osc}(\lambda)\ge0\). Hence
\[
\operatorname{fdegHC}(\lambda)
=
\frac{\prod_{a<b}|\lambda_a-\lambda_b|}{F(N)}
\le
\frac{A\operatorname{osc}(\lambda)^{N_+(\varepsilon)N_-(\varepsilon)}}{F(N)}
\le
\frac{A\operatorname{osc}(\lambda)^{N_+(\varepsilon)N_-(\varepsilon)}}{F(N_+(\varepsilon))F(N_-(\varepsilon))}
=
d_\tau(\varepsilon,\lambda)\operatorname{osc}(\lambda)^{N_+(\varepsilon)N_-(\varepsilon)}.
\]
∎

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.fdegHC_nonneg -->
**Lemma 6 (Nonnegativity of the HC formal degree).** If \(\lambda:\operatorname{Fin}N\to\mathbb R\) is an HC parameter, then
\[
0\le \operatorname{fdegHC}(\lambda).
\]

*Proof.* The numerator is a product of absolute values and is therefore nonnegative. The denominator is a product of the positive integers \(b-a\) over pairs \(a<b\), hence is positive. Therefore the quotient is nonnegative. ∎

<!-- lean: Formalism.L2.GlobalTheoryTheory.GenusMassVolumes.theorem_three_all_unitary -->
**Theorem 7 (All-unitary representation dimension bound).** Let \(D\) be an arithmetic datum and let \(C_3\) be a real number with \(1\le C_3\). If \(D\) satisfies the CD-scale tie, the HC formal-degree identity, and the last-line family mass identity, then \(D\) satisfies the general representation-dimension bound with constant \(C_3\).

*Proof.* Fix \(N,\varepsilon,\lambda,e_0,h_0,H,\sigma,w\) satisfying the hypotheses of the general representation-dimension bound. The HC formal-degree identity, together with the CD-scale tie and the hypothesis \(w\ne0\), gives
\[
\operatorname{fdegOf}\bigl(c_D(N,\varepsilon)\mu_G(\varepsilon),\sigma,w\bigr)
=
\operatorname{fdegHC}(\lambda).
\]
By Lemma 6, \(\operatorname{fdegHC}(\lambda)\ge0\). Since \(\exp(-N)>0\) and \(\exp(-N)\le e_0\), we have \(0\le e_0\); since \(e_0<1/2\), we have \(1-e_0\le1\) and \(1-e_0\ge0\). Therefore
\[
(1-e_0)\operatorname{fdegHC}(\lambda)
\le
\operatorname{fdegHC}(\lambda)
=
\operatorname{fdegOf}\bigl(c_D(N,\varepsilon)\mu_G(\varepsilon),\sigma,w\bigr).
\]
This is the required lower bound.

For the upper bound, Lemma 5 gives
\[
\operatorname{fdegHC}(\lambda)
\le
d_\tau(\varepsilon,\lambda)
\operatorname{osc}(\lambda)^{N_+(\varepsilon)N_-(\varepsilon)}.
\]
The last-line family mass identity gives
\[
d_\tau(\varepsilon,\lambda)
=
\dim_{\mathbb C}\operatorname{lowKSub}(\varepsilon,\lambda,\sigma).
\]
Hence
\[
\operatorname{fdegHC}(\lambda)
\le
\dim_{\mathbb C}\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)
\operatorname{osc}(\lambda)^{N_+(\varepsilon)N_-(\varepsilon)}.
\]
If \(N_+(\varepsilon)N_-(\varepsilon)=0\), then the exponent is \(0\), so both powers in the desired estimate are \(1\), and the inequality reduces to
\[
\dim_{\mathbb C}\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)
\le
4\dim_{\mathbb C}\operatorname{lowKSub}(\varepsilon,\lambda,\sigma),
\]
which holds because the dimension is nonnegative. If \(N_+(\varepsilon)N_-(\varepsilon)>0\), then \(N_+(\varepsilon)\ge1\) and \(N_-(\varepsilon)\ge1\), so there is at least one true label and at least one false label; in particular \(N\ge2\). By Lemma 3,
\[
1\le \operatorname{osc}(\lambda).
\]
Since \(C_3\ge1\), \(N_+(\varepsilon)\ge1\), \(N_-(\varepsilon)\ge1\), and \(N\ge1\), we have
\[
1\le C_3N_+(\varepsilon)N_-(\varepsilon)N.
\]
Thus
\[
\operatorname{osc}(\lambda)
\le
C_3N_+(\varepsilon)N_-(\varepsilon)N\operatorname{osc}(\lambda).
\]
Raising this inequality to the power \(N_+(\varepsilon)N_-(\varepsilon)\) and multiplying by the nonnegative dimension gives
\[
\dim_{\mathbb C}\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)
\operatorname{osc}(\lambda)^{N_+(\varepsilon)N_-(\varepsilon)}
\le
\dim_{\mathbb C}\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)
\bigl(C_3N_+(\varepsilon)N_-(\varepsilon)N\operatorname{osc}(\lambda)\bigr)^{N_+(\varepsilon)N_-(\varepsilon)}.
\]
Since \(\dim_{\mathbb C}\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)\ge0\), the right-hand side is at most
\[
4\dim_{\mathbb C}\operatorname{lowKSub}(\varepsilon,\lambda,\sigma)
\bigl(C_3N_+(\varepsilon)N_-(\varepsilon)N\operatorname{osc}(\lambda)\bigr)^{N_+(\varepsilon)N_-(\varepsilon)}.
\]
Combining this with the previous display yields the required upper bound. Therefore both inequalities of the general representation-dimension bound hold. ∎
