---
module: "src/Formalism/GelfandTransference/EnergyIdentity.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module defines several combinatorial and lattice-theoretic objects and records a collection of formal propositions without proving them, centered on two themes. The first is the combinatorial geometry of subspaces of finite vector spaces: the Gaussian binomial formula for the number of \(u\)-dimensional subspaces of an \(N\)-dimensional space over a finite field, a coarse bound for that number, a \(q\)-binomial alternating identity, and a Möbius identity for the subspace lattice. The second is a lattice transference inequality: after introducing a discrete energy functional, its identity and positivity, a chain-exponent inequality, successive minima of integer submodules, and the integral dual, the module states a bound comparing successive minima of an integer lattice and its integral dual.

<!-- lean: Formalism.HadamardInequality.grass -->
**Definition (Grassmannian).** Let \(F\) be a field and \(V\) an \(F\)-vector space. For \(u\in\mathbb N\), let \(\mathrm{Gr}_u(V)\) be the collection of \(F\)-linear subspaces \(U\le V\) with \(\operatorname{finrank}_F(U)=u\), where the finite rank \(\operatorname{finrank}_F(U)\) equals \(\dim_F U\) when \(U\) is finite-dimensional and \(0\) when \(U\) is infinite-dimensional (so for finite-dimensional \(V\), or whenever \(u>0\), \(\mathrm{Gr}_u(V)\) consists precisely of the \(u\)-dimensional \(F\)-linear subspaces of \(V\), whereas for infinite-dimensional \(V\) and \(u=0\) it also includes all infinite-dimensional subspaces).

<!-- lean: Formalism.HadamardInequality.GrassFormula -->
**Definition (Gaussian binomial formula for subspace counts).** This proposition asserts that for every finite field \(F\), every finite-dimensional \(F\)-vector space \(V\) with \(N=\dim_F V\), and every \(u\le N\),
\[
\#\mathrm{Gr}_u(V)\prod_{i=0}^{u-1}\bigl(|F|^u-|F|^i\bigr)
=
\prod_{i=0}^{u-1}\bigl(|F|^N-|F|^i\bigr).
\]
Empty products are interpreted in the usual way.

<!-- lean: Formalism.HadamardInequality.GrassBound -->
**Definition (Grassmann count bound).** This proposition asserts that under the same hypotheses as the preceding formula,
\[
\#\mathrm{Gr}_u(V)\le 4\,|F|^{u(N-u)},
\]
where the cardinality on the left is regarded as a real number.

<!-- lean: Formalism.HadamardInequality.energy -->
**Definition (Discrete energy).** For \(r\ge0\) and a sequence \(a=(a_0,\dots,a_{r-1})\) of natural numbers, define
\[
\mathcal E(a)=\sum_{j=0}^{r-1}a_j^2-\sum_{j=1}^{r-1}a_{j-1}a_j\in\mathbb Z.
\]
The sums are empty when \(r=0\) or \(r=1\).

<!-- lean: Formalism.HadamardInequality.EnergyIdentity -->
**Definition (Energy identity).** This proposition asserts that for every \(s\ge0\) and every sequence \(b=(b_0,\dots,b_s)\) of natural numbers,
\[
2\mathcal E(b)=b_0^2+\sum_{j=1}^{s}(b_j-b_{j-1})^2+b_s^2.
\]
Here \(\mathcal E(b)\) is the energy of the sequence of length \(s+1\).

<!-- lean: Formalism.HadamardInequality.EnergyPos -->
**Definition (Positivity of energy).** This proposition asserts that for every \(r\ge0\) and every sequence \(a=(a_0,\dots,a_{r-1})\) of natural numbers that is not identically zero,
\[
1\le \mathcal E(a).
\]

<!-- lean: Formalism.HadamardInequality.ChainExponent -->
**Definition (Chain exponent inequality).** This proposition asserts that for every \(r\ge0\), every sequence \(a=(a_0,\dots,a_{r-1})\) of natural numbers that is not identically zero, and all real numbers \(\gamma_0,\dots,\gamma_{r-1}\) and \(\lambda\) with \(\lambda\le\gamma_j\) for every \(j\),
\[
1+\lambda\sum_{j=0}^{r-1}a_j
\le
\sum_{j=0}^{r-1}\gamma_j a_j+\mathcal E(a),
\]
where the right-hand side is interpreted in \(\mathbb R\).

<!-- lean: Formalism.HadamardInequality.qbinom -->
**Definition (Gaussian binomial coefficients).** For \(t\in\mathbb N\), define natural numbers \(G_t(n,k)\) recursively by
\[
G_t(n,0)=1,\qquad G_t(0,k+1)=0,
\]
and
\[
G_t(n+1,k+1)=G_t(n,k)+t^{k+1}G_t(n,k+1).
\]

<!-- lean: Formalism.HadamardInequality.QBinomialIdentity -->
**Definition (\(q\)-binomial alternating identity).** This proposition asserts that for all \(t,k\in\mathbb N\),
\[
\sum_{h=0}^{k}(-1)^h t^{\binom{h}{2}}G_t(k,h)
=
\begin{cases}
1,&k=0,\\
0,&k>0.
\end{cases}
\]
Here \(\binom{h}{2}\) is the ordinary binomial coefficient.

<!-- lean: Formalism.HadamardInequality.SubspaceCount -->
**Definition (Subspace count by Gaussian binomials).** This proposition asserts that for every finite field \(F\), every finite-dimensional \(F\)-vector space \(V\) with \(N=\dim_F V\), and every \(d\in\mathbb N\),
\[
\#\mathrm{Gr}_d(V)=G_{|F|}(N,d).
\]

<!-- lean: Formalism.HadamardInequality.MoebiusSub -->
**Definition (Möbius identity for the subspace lattice).** This proposition asserts that for every finite field \(F\), every finite-dimensional \(F\)-vector space \(V\) with \(N=\dim_F V\), and every subspace \(X\le V\),
\[
\sum_{\substack{U\le V\\ X\le U}}
(-1)^{N-\dim_F U}|F|^{\binom{N-\dim_F U}{2}}
=
\begin{cases}
1,&X=V,\\
0,&X\ne V,
\end{cases}
\]
where the sum is finite.

<!-- lean: Formalism.HadamardInequality.succMin -->
**Definition (Successive minima).** Let \(H\) be a real inner product space and let \(\Lambda\subseteq H\) be a \(\mathbb Z\)-submodule. For \(i\in\mathbb N\), define
\[
\mu_i(\Lambda)
=
\inf\Bigl\{
\rho\ge0:\ \exists v_1,\dots,v_i\in\Lambda
\text{ real-linearly independent with }
\lVert v_j\rVert\le \rho \text{ for all }j
\Bigr\},
\]
with the convention that the infimum of the empty set is \(0\).

<!-- lean: Formalism.HadamardInequality.zdual -->
**Definition (Integral dual).** With \(H\) and \(\Lambda\) as above, define the integral dual
\[
\Lambda^\#
=
\bigl\{
y\in H:\ \langle x,y\rangle\in\mathbb Z
\text{ for every }x\in\Lambda
\bigr\}.
\]
It is a \(\mathbb Z\)-submodule of \(H\).

<!-- lean: Formalism.HadamardInequality.Transference -->
**Definition (Transference inequality).** This proposition asserts that for every finite-dimensional real inner product space \(H\) of dimension \(D\), every \(\mathbb Z\)-submodule \(\Lambda\subseteq H\) that is discrete in its subspace topology and whose real span is all of \(H\), and every integer \(\ell\) with \(1\le\ell\le D\),
\[
\mu_\ell(\Lambda^\#)\,\mu_{D+1-\ell}(\Lambda)\le D^2.
\]
