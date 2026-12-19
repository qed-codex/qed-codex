---
module: "src/Formalism/RealPlaceAnalysis/SmoothOnG.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces a real-smooth differential calculus on the generalized unitary group associated with a diagonal sign matrix. The central construction is the decomposition of an arbitrary complex matrix into two generalized skew-Hermitian parts, together with a directional derivative taken along right multiplication by the exponential of a matrix direction. The module then records, as named propositions rather than proved theorems, the expected structural properties of these derivatives: membership of the decomposed parts in the generalized Lie algebra, an extension formula, smoothness, linearity, bracket compatibility, matrix-unit commutation relations, and left invariance. No theorem in this file is proved; the file defines the objects and states the corresponding propositions.

Throughout, \(M_n(\mathbb C)\) denotes the algebra of \(n\times n\) complex matrices, and \(A^*\) denotes the conjugate transpose of \(A\). Fix a sign vector \(\varepsilon:\{1,\dots,n\}\to\{\text{true},\text{false}\}\). Let \(J_\varepsilon\in M_n(\mathbb C)\) be the diagonal matrix whose \(a\)-th diagonal entry is \(+1\) when \(\varepsilon(a)=\text{true}\) and \(-1\) otherwise. Define the generalized Lie algebra
\[
\mathfrak g_\varepsilon=\{A\in M_n(\mathbb C): A^*J_\varepsilon+J_\varepsilon A=0\}
\]
and the generalized unitary group
\[
G_\varepsilon=\{u\in M_n(\mathbb C): u^*J_\varepsilon u=J_\varepsilon\}.
\]
All derivatives below are taken with respect to the real vector-space structure on \(M_n(\mathbb C)\).

<!-- lean: Formalism.REAL.cpart1 -->
**Definition 1 (First complex part).** For \(Z\in M_n(\mathbb C)\), define
\[
c_1^\varepsilon(Z)=\frac12\left(Z-J_\varepsilon Z^*J_\varepsilon\right).
\]

<!-- lean: Formalism.REAL.cpart2 -->
**Definition 2 (Second complex part).** For \(Z\in M_n(\mathbb C)\), define
\[
c_2^\varepsilon(Z)=\frac{1}{2\mathrm{i}}\left(Z+J_\varepsilon Z^*J_\varepsilon\right).
\]

<!-- lean: Formalism.REAL.SmoothOnG -->
**Definition 3 (Smoothness on the generalized unitary group).** A complex-valued function \(\varphi\) on \(M_n(\mathbb C)\) is smooth on \(G_\varepsilon\) if for every \(u_0\in G_\varepsilon\) there exist an open set \(U\subseteq M_n(\mathbb C)\) and a complex-valued function \(F\) on \(U\) such that \(u_0\in U\), \(F\) is real \(C^\infty\) on \(U\), and \(\varphi(h)=F(h)\) for every \(h\in U\cap G_\varepsilon\).

<!-- lean: Formalism.REAL.Rd -->
**Definition 4 (Directional derivative along a one-parameter subgroup).** For \(A\in M_n(\mathbb C)\), a complex-valued function \(\varphi\) on \(M_n(\mathbb C)\), and \(u\in M_n(\mathbb C)\), define
\[
\operatorname{Rd}_A\varphi(u)
=
\left.\frac{d}{dt}\right|_{t=0}
\varphi\!\left(u\,\exp(tA)\right),
\]
where \(t\in\mathbb R\) is regarded as a complex scalar and \(\exp\) is the matrix exponential.

<!-- lean: Formalism.REAL.Ec -->
**Definition 5 (Complexified derivative).** For \(W\in M_n(\mathbb C)\), a complex-valued function \(\varphi\) on \(M_n(\mathbb C)\), and \(u\in M_n(\mathbb C)\), define
\[
\operatorname{Ec}_\varepsilon(W,\varphi)(u)
=
\operatorname{Rd}_{c_1^\varepsilon(W)}\varphi(u)
+
\mathrm{i}\,\operatorname{Rd}_{c_2^\varepsilon(W)}\varphi(u).
\]

<!-- lean: Formalism.REAL.Eab -->
**Definition 6 (Matrix-unit derivative).** For indices \(a,b\), let \(E_{ab}\in M_n(\mathbb C)\) be the matrix unit with entry \(1\) in row \(a\) and column \(b\) and all other entries \(0\). Define
\[
\mathcal E_{ab}\varphi(u)=\operatorname{Ec}_\varepsilon(E_{ab},\varphi)(u).
\]

The remaining declarations are propositions stated by the module.

<!-- lean: Formalism.REAL.CpartMem -->
**Proposition 7 (Membership and decomposition properties of the complex parts).** For every \(n\), every sign vector \(\varepsilon\), and every \(Z\in M_n(\mathbb C)\),
\[
c_1^\varepsilon(Z)\in\mathfrak g_\varepsilon,\qquad
c_2^\varepsilon(Z)\in\mathfrak g_\varepsilon,\qquad
Z=c_1^\varepsilon(Z)+\mathrm{i}\,c_2^\varepsilon(Z),
\]
and if \(Z\in\mathfrak g_\varepsilon\), then
\[
c_1^\varepsilon(Z)=Z,\qquad c_2^\varepsilon(Z)=0.
\]

<!-- lean: Formalism.REAL.RdExt -->
**Proposition 8 (Extension formula for directional derivatives).** Let \(U\subseteq M_n(\mathbb C)\) be open, let \(u\in U\cap G_\varepsilon\), let \(\varphi\) and \(F\) be complex-valued functions on \(M_n(\mathbb C)\) and \(U\), respectively, and let \(A\in\mathfrak g_\varepsilon\). Assume that \(F\) is real \(C^\infty\) on \(U\) and that \(\varphi(h)=F(h)\) for every \(h\in U\cap G_\varepsilon\). Then
\[
\operatorname{Rd}_A\varphi(u)
=
D_{\mathbb R}F(u)(uA),
\]
where \(D_{\mathbb R}F(u)\) is the real Fréchet derivative of \(F\) at \(u\).

<!-- lean: Formalism.REAL.RdSmooth -->
**Proposition 9 (Smoothness of directional derivatives).** If a complex-valued function \(\varphi\) on \(M_n(\mathbb C)\) is smooth on \(G_\varepsilon\) and \(C\in\mathfrak g_\varepsilon\), then the function
\[
u\longmapsto \operatorname{Rd}_C\varphi(u)
\]
is smooth on \(G_\varepsilon\).

<!-- lean: Formalism.REAL.RdLin -->
**Proposition 10 (Linearity of the directional derivative).** Let \(\varphi\) and \(\psi\) be complex-valued functions on \(M_n(\mathbb C)\) that are smooth on \(G_\varepsilon\). Let \(D,E\in\mathfrak g_\varepsilon\), let \(u\in G_\varepsilon\), let \(r\in\mathbb R\), and let \(c\in\mathbb C\). Then
\[
\operatorname{Rd}_{D+E}\varphi(u)
=
\operatorname{Rd}_D\varphi(u)+\operatorname{Rd}_E\varphi(u),
\]
\[
\operatorname{Rd}_{rD}\varphi(u)
=
r\,\operatorname{Rd}_D\varphi(u),
\]
and
\[
\operatorname{Rd}_D(\varphi+c\psi)(u)
=
\operatorname{Rd}_D\varphi(u)+c\,\operatorname{Rd}_D\psi(u).
\]

<!-- lean: Formalism.REAL.RdBracket -->
**Proposition 11 (Bracket rule for directional derivatives).** Let \(\varphi\) be a complex-valued function on \(M_n(\mathbb C)\) that is smooth on \(G_\varepsilon\). Let \(P,Q\in\mathfrak g_\varepsilon\) and \(u\in G_\varepsilon\). Then
\[
\operatorname{Rd}_P(\operatorname{Rd}_Q\varphi)(u)
-
\operatorname{Rd}_Q(\operatorname{Rd}_P\varphi)(u)
=
\operatorname{Rd}_{PQ-QP}\varphi(u),
\]
where \(PQ-QP\) is the matrix commutator.

<!-- lean: Formalism.REAL.EabGl -->
**Proposition 12 (Commutation relations for matrix-unit derivatives).** Let \(\varphi\) be a complex-valued function on \(M_n(\mathbb C)\) that is smooth on \(G_\varepsilon\), let \(u\in G_\varepsilon\), and let \(a,b,c,d\) be indices. Then
\[
\mathcal E_{ab}(\mathcal E_{cd}\varphi)(u)
-
\mathcal E_{cd}(\mathcal E_{ab}\varphi)(u)
=
\mathbf 1_{b=c}\,\mathcal E_{ad}\varphi(u)
-
\mathbf 1_{d=a}\,\mathcal E_{cb}\varphi(u),
\]
where \(\mathbf 1_{b=c}\) is \(1\) when \(b=c\) and \(0\) otherwise, and similarly for \(\mathbf 1_{d=a}\).

<!-- lean: Formalism.REAL.RdLeft -->
**Proposition 13 (Left invariance of the directional derivative).** For every complex-valued function \(\varphi\) on \(M_n(\mathbb C)\), every \(M\in M_n(\mathbb C)\), and every \(h,u\in M_n(\mathbb C)\),
\[
\operatorname{Rd}_M\bigl(x\mapsto \varphi(hx)\bigr)(u)
=
\operatorname{Rd}_M\varphi(hu).
\]
