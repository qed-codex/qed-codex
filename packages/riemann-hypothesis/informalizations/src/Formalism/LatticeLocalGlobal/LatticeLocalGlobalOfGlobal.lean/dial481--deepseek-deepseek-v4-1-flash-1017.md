---
module: "src/Formalism/LatticeLocalGlobal/LatticeLocalGlobalOfGlobal.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is statement-only. Apart from the Gram-matrix construction `gramσ`, its declarations are named propositions, and no proofs are supplied. The module records a local-to-global statement for lattices, statements about integrality and descent for semilinear forms and their Gram matrices, statements about determinants under local valuation bounds, and a norm estimate from a bounded-below surjection. The central local-global statement says that local lattices which agree outside a finite set of height-one primes glue to a global finitely generated lattice with the prescribed localizations. The other declarations isolate algebraic and analytic statements that belong to this circle of ideas.

<!-- lean: Formalism.LatticeLocalGlobalTheory.OneMapIntegralBig -->
**Definition 1 (`OneMapIntegralBig`).** The proposition `OneMapIntegralBig` asserts the following. Let \(R\) be a Dedekind domain with fraction field \(L\), let \(K\) be a field extension of \(L\) compatible with the \(R\)-algebra structure, and let \(V\) and \(E\) be \(K\)-vector spaces which are also \(R\)-modules compatibly with the action of \(R\) through \(K\). Let \(N\subseteq V\) and \(M\subseteq E\) be \(R\)-submodules, and let \(B:V\times E\to K\) be \(K\)-bilinear. Let \(\zeta\) assign to every height-one prime \(w\) of \(R\) an element \(\zeta(w)\in L\). Assume that the height-one spectrum of \(R\) is nonempty, that \(\nu_w(\zeta(w))=1\) for every \(w\), and that for every \(w\), every \(\phi\in N\), and every \(F\in M\), there exists \(p\in L\) such that \(\nu_w(p)\le 1\) and
\[
\operatorname{algebraMap}_L^K(\zeta(w)) \cdot B(\phi,F) = \operatorname{algebraMap}_L^K(p).
\]
Here \(\nu_w\) denotes the multiplicative \(w\)-adic valuation on \(L\) (taking values in \(\mathbb Z_{\mathrm{m}0}=\operatorname{WithZero}(\operatorname{Multiplicative}\mathbb Z)\), with \(\nu_w(0)=0\) and \(\nu_w(x)=\exp(-\operatorname{ord}_w(x))\) for \(x\neq 0\), so \(\nu_w(x)\le 1\) iff \(x\) is \(w\)-integral and \(\nu_w(x)=1\) iff \(\operatorname{ord}_w(x)=0\)). Then there exists an \(R\)-linear map
\[
\beta:N\longrightarrow \operatorname{Hom}_R(M,R)
\]
such that for every \(\phi\in N\) and \(F\in M\),
\[
\operatorname{algebraMap}_R^K(\beta(\phi)(F)) = B(\phi,F).
\]

<!-- lean: Formalism.LatticeLocalGlobalTheory.SUnitIsUnit -->
**Definition 2 (`SUnitIsUnit`).** The proposition `SUnitIsUnit` asserts the following. Let \(R\) be a Dedekind domain with fraction field \(L\). Let \(s\in R\) and let \(z\in L\) be nonzero. Suppose there exist natural numbers \(m,n\) such that \(s^m z\) and \(s^n z^{-1}\) are integral over \(R\), where \(s\) is viewed in \(L\). Then for every height-one prime \(w\) of \(R\) with \(s\notin w\),
\[
\nu_w(z)=1.
\]
Here \(\nu_w\) denotes the multiplicative \(w\)-adic valuation on \(L\) (with \(\nu_w(0)=0\) and \(\nu_w(x)=\exp(-\operatorname{ord}_w(x))\) for \(x\neq 0\)).

<!-- lean: Formalism.LatticeLocalGlobalTheory.LatticeLocalGlobalOfGlobal -->
**Definition 3 (`LatticeLocalGlobalOfGlobal`).** The proposition `LatticeLocalGlobalOfGlobal` asserts the following. Let \(R\) be a Dedekind domain with fraction field \(L\), and let \(E\) be an \(L\)-vector space which is also an \(R\)-module compatibly with the action of \(R\) through \(L\). For a height-one prime \(w\) of \(R\) and an \(R\)-submodule \(M\subseteq E\), the imported definition `locAt` is
\[
\operatorname{locAt}_w(M)=\{x\in E:\ \exists a\in R\setminus w,\ a x\in M\},
\]
where \(w\) is identified with its underlying nonzero prime ideal of \(R\). Let \(\Lambda_0\subseteq E\) be a finitely generated \(R\)-submodule whose \(L\)-span is all of \(E\). For every height-one prime \(w\), let \(\Lambda'_w\subseteq E\) be a finitely generated \(R\)-submodule whose \(L\)-span is all of \(E\). Let \(S\) be a finite set of height-one primes such that \(\Lambda'_w=\Lambda_0\) for every \(w\notin S\). Then there exists an \(R\)-submodule \(\Lambda\subseteq E\) such that
\[
\Lambda=\{x\in E:\ \forall w,\ x\in \operatorname{locAt}_w(\Lambda'_w)\},
\]
the submodule \(\Lambda\) is finitely generated, its \(L\)-span is all of \(E\), and for every height-one prime \(w\),
\[
\operatorname{locAt}_w(\Lambda)=\operatorname{locAt}_w(\Lambda'_w).
\]

<!-- lean: Formalism.LatticeLocalGlobalTheory.gramσ -->
**Definition 4 (`gramσ`).** Let \(K\) be a commutative ring, let \(M\) be a \(K\)-module, and let \(\sigma:K\to K\) be a ring endomorphism. Let \(B:M\times M\to K\) be additive in each variable, \(\sigma\)-semilinear in the first variable, and \(K\)-linear in the second variable, so that
\[
B(a x,y)=\sigma(a)B(x,y),\qquad B(x,b y)=bB(x,y)
\]
for \(a,b\in K\) and \(x,y\in M\). For any indexed family \(v:n\to M\), the definition `gramσ` gives the \(n\times n\) matrix \(\operatorname{gram}_\sigma(B,v)\) over \(K\) whose \((i,j)\)-entry is
\[
B(v(i),v(j)).
\]

<!-- lean: Formalism.LatticeLocalGlobalTheory.GramChangeσ -->
**Definition 5 (`GramChangeσ`).** The proposition `GramChangeσ` asserts the following. Let \(K\) be a commutative ring, let \(M\) be a \(K\)-module, let \(\sigma:K\to K\) be a ring endomorphism, and let \(B:M\times M\to K\) be \(\sigma\)-semilinear in the first variable and \(K\)-linear in the second. Let \(n\) be a finite index set, let \(v:n\to M\) be a family, and let \(g=(g_{ij})\) be an \(n\times n\) matrix over \(K\). Define
\[
v'_j=\sum_i g_{ij}\,v(i).
\]
Then
\[
\operatorname{gram}_\sigma(B,v')
=
\bigl(\sigma(g)\bigr)^{\mathsf T}\,
\operatorname{gram}_\sigma(B,v)\,
g,
\]
where \(\sigma(g)\) denotes entrywise application of \(\sigma\) to \(g\), and
\[
\det \operatorname{gram}_\sigma(B,v')
=
\sigma(\det g)\,
\det g\,
\det \operatorname{gram}_\sigma(B,v).
\]

<!-- lean: Formalism.LatticeLocalGlobalTheory.DualGramσ -->
**Definition 6 (`DualGramσ`).** The proposition `DualGramσ` asserts the following. Let \(K\) be a field, let \(M\) be a \(K\)-vector space, let \(n\) be a finite index set, let \(\sigma:K\to K\) be a ring endomorphism, and let \(B:M\times M\to K\) be \(\sigma\)-semilinear in the first variable and \(K\)-linear in the second. Assume the symmetry condition
\[
\sigma(B(x,y))=B(y,x)
\]
for all \(x,y\in M\). Let \(v=(v_i)\) be a \(K\)-basis of \(M\), and let \(w=(w_i)\) be a family in \(M\) such that
\[
B(w_i,v_j)=\delta_{ij}
\]
for all \(i,j\), where \(\delta_{ij}\) is \(1\) when \(i=j\) and \(0\) otherwise. Then
\[
\operatorname{gram}_\sigma(B,w)
=
\bigl(\operatorname{gram}_\sigma(B,v)\bigr)^{-1},
\]
and
\[
\det \operatorname{gram}_\sigma(B,w)\,
\det \operatorname{gram}_\sigma(B,v)
=
1.
\]

<!-- lean: Formalism.LatticeLocalGlobalTheory.FormIsForm -->
**Definition 7 (`FormIsForm`).** The proposition `FormIsForm` asserts the following. Let \(k\subseteq K\) be an extension of fields, and let \(E\) be a finite-dimensional \(K\)-vector space which is also a \(k\)-module compatibly with the action of \(k\) through \(K\). Let \((\psi_i)_{i\in \iota}\) be a family of \(K\)-linear functionals on \(E\) that separates points: if \(\psi_i(v)=0\) for all \(i\), then \(v=0\). Let \(W\subseteq E\) be a \(k\)-subspace with
\[
\dim_k W=\dim_K E.
\]
Assume that for every \(v\in W\) and every \(i\in \iota\), the value \(\psi_i(v)\) lies in the image of \(k\) in \(K\). Let \(b=(b_j)_{j\in m}\) be a \(k\)-basis of \(W\). Then the images of the \(b_j\) in \(E\) are \(K\)-linearly independent and \(K\)-span \(E\); equivalently, they form a \(K\)-basis of \(E\).

<!-- lean: Formalism.LatticeLocalGlobalTheory.IndexWellDefined -->
**Definition 8 (`IndexWellDefined`).** The proposition `IndexWellDefined` asserts the following. Let \(R\) be a commutative ring, let \(A\) be an \(R\)-module, and let \(n\) be a finite index set. For any two \(R\)-bases \(b\) and \(b'\) of \(A\) indexed by \(n\), the determinant of the change-of-basis matrix relating \(b\) and \(b'\) is a unit of \(R\).

<!-- lean: Formalism.LatticeLocalGlobalTheory.DescendIntegral -->
**Definition 9 (`DescendIntegral`).** The proposition `DescendIntegral` asserts the following. Let \(R\) be a commutative ring, let \(L\) be a field and an \(R\)-algebra, and let \(X\) be an \(L\)-vector space which is also an \(R\)-module compatibly with the action of \(R\) through \(L\). Let \(M\subseteq X\) be an \(R\)-submodule, let \(U\subseteq X\) be an \(L\)-subspace, and let \(f:X\to L\) be \(L\)-linear. Assume that \(f\) vanishes on \(U\), and that \(f(m)\) lies in the image of \(R\) in \(L\) for every \(m\in M\). Then there exists an \(L\)-linear map
\[
g:X/U\longrightarrow L
\]
such that \(g(x+U)=f(x)\) for every \(x\in X\), and such that for every \(y\) in the image of \(M\) under the quotient map \(X\to X/U\), the value \(g(y)\) lies in the image of \(R\) in \(L\).

<!-- lean: Formalism.LatticeLocalGlobalTheory.DetIntegral -->
**Definition 10 (`DetIntegral`).** The proposition `DetIntegral` asserts the following. Let \(R\) be a Dedekind domain with fraction field \(L\), let \(I\) be a finite index set, let \(w\) be a height-one prime of \(R\), let \(H\) be an \(I\times I\) matrix over \(L\), and let \(c\in L\). If
\[
\nu_w(c H_{ij})\le 1
\]
for all \(i,j\), then
\[
\nu_w\bigl(c^{\operatorname{card}(I)}\det H\bigr)\le 1.
\]
Here \(\nu_w\) denotes the multiplicative \(w\)-adic valuation on \(L\) (with \(\nu_w(0)=0\) and \(\nu_w(x)=\exp(-\operatorname{ord}_w(x))\) for \(x\neq 0\)).

<!-- lean: Formalism.LatticeLocalGlobalTheory.HeightFromPeriod -->
**Definition 11 (`HeightFromPeriod`).** The proposition `HeightFromPeriod` asserts the following. Let \(V,E,Q\) be complex normed vector spaces. Let \(B:V\times E\to \mathbb C\) be complex-bilinear, let \(P:V\times Q\to\mathbb C\), and let \(\iota:Q\to E\) be complex-linear. Let \(c,p\in\mathbb R\). Assume that \(\iota\) is surjective, that \(c>0\), that
\[
c\lVert F\rVert^2\le \lVert \iota(F)\rVert^2
\]
for every \(F\in Q\), that
\[
\lVert B(\phi,\iota(F))\rVert
=
\lVert P(\phi,F)\rVert
\]
for every \(\phi\in V\) and \(F\in Q\), and that
\[
\lVert P(\phi,F)\rVert
\le
p\lVert\phi\rVert\,\lVert F\rVert
\]
for every \(\phi\in V\) and \(F\in Q\). Then for every \(\phi\in V\) and \(x\in E\),
\[
\lVert B(\phi,x)\rVert^2
\le
\frac{p^2}{c}
\lVert\phi\rVert^2
\lVert x\rVert^2.
\]
