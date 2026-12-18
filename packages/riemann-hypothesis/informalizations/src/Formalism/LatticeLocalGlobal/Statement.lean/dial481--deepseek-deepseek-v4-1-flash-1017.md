---
module: "src/Formalism/LatticeLocalGlobal/Statement.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is a statement-only formalization: it defines a collection of propositions, together with two concrete definitions, and contains no proofs. The propositions concern uniqueness of a rational form determined by a separating family of linear functionals; comparison of local rational structures; integrality criteria expressed through local valuations and through local pairings; a local-global theorem for lattices; valuation properties of products involving roots of unity, Gauss sums, and local units; change-of-basis and inverse formulas for Gram matrices; and an abstract principal-datum identity. The two concrete definitions are the localization of a submodule at a height-one prime and the Gram matrix of a sesquilinear form. Each numbered proposition below is a definition of a proposition; it records a formal assertion and is not asserted or proved in this module.

<!-- lean: Formalism.LatticeLocalGlobalTheory.UniqueForm -->
**Proposition 1 (Unique form).** The proposition `UniqueForm` asserts the following. Let \(k\) be a field, let \(K\) be a field extension of \(k\), and let \(E\) be a finite-dimensional \(K\)-vector space which is also a \(k\)-vector space compatibly with the scalar tower \(k\subset K\). Let \(I\) be an index set and let \(\varphi_i:E\to K\), for \(i\in I\), be a family of \(K\)-linear functionals. Assume that the family separates points: if \(v\in E\) and \(\varphi_i(v)=0\) for every \(i\in I\), then \(v=0\). Let \(W\subseteq E\) be a \(k\)-linear subspace such that
\[
\dim_k W=\dim_K E,
\]
and such that \(\varphi_i(w)\) lies in the image of \(k\) in \(K\) for every \(w\in W\) and every \(i\in I\). Then \(W\) is exactly the set of all \(v\in E\) for which every \(\varphi_i(v)\) lies in the image of \(k\) in \(K\).

<!-- lean: Formalism.LatticeLocalGlobalTheory.UniqueFormTwo -->
**Proposition 2 (Uniqueness of two forms).** The proposition `UniqueFormTwo` asserts the following. Let \(k\) be a field, let \(K\) be a field extension of \(k\), and let \(E\) be a finite-dimensional \(K\)-vector space which is also a \(k\)-vector space compatibly with the scalar tower \(k\subset K\). Let \(I\) be an index set and let \(\varphi_i:E\to K\), for \(i\in I\), be \(K\)-linear functionals separating points. Let \(W_1,W_2\subseteq E\) be \(k\)-linear subspaces such that
\[
\dim_k W_1=\dim_K E,\qquad
\dim_k W_2=\dim_K E,
\]
and such that \(\varphi_i(w)\) lies in the image of \(k\) in \(K\) for every \(w\in W_1\) and every \(i\in I\), and likewise for every \(w\in W_2\) and every \(i\in I\). Then \(W_1=W_2\).

<!-- lean: Formalism.LatticeLocalGlobalTheory.OneRationalStructure -->
**Proposition 3 (One rational structure).** The proposition `OneRationalStructure` asserts the following. Let \(k\) be a field, let \(K\) be a field extension of \(k\), and let \(E\) be a finite-dimensional \(K\)-vector space which is also a \(k\)-vector space compatibly with the scalar tower \(k\subset K\). Let \(I\) and \(T\) be index sets. For each \(\mu\in T\), let \(Z_\mu\) be a \(K\)-vector space which is also a \(k\)-vector space compatibly with the scalar tower. Let \(\varphi_i:E\to K\), for \(i\in I\), be \(K\)-linear functionals separating points. For each \(\mu\in T\), let
\[
\Phi_\mu:Z_\mu\to E
\]
be a bijective \(K\)-linear map, let \(F_\mu\subseteq Z_\mu\) be a \(k\)-linear subspace with
\[
\dim_k F_\mu=\dim_K Z_\mu,
\]
let \(c_\mu\in k^\times\), and let \(v_{\mu,i}:Z_\mu\to K\), for \(i\in I\), be functions. Assume that for every \(\mu\in T\), every \(F\in F_\mu\), and every \(i\in I\), the value \(v_{\mu,i}(F)\) lies in the image of \(k\) in \(K\), and that
\[
\varphi_i\bigl(\Phi_\mu(F)\bigr)
=
c_\mu^{-1}v_{\mu,i}(F)
\]
in \(K\), where \(c_\mu\) is viewed in \(K\) through the embedding \(k\hookrightarrow K\). Then for all \(\mu,\nu\in T\),
\[
\Phi_\mu(F_\mu)=\Phi_\nu(F_\nu)
\]
as \(k\)-subspaces of \(E\).

<!-- lean: Formalism.LatticeLocalGlobalTheory.IntegralOfLocalUnits -->
**Proposition 4 (Integrality from local units).** The proposition `IntegralOfLocalUnits` asserts the following. Let \(R\) be a Dedekind domain with fraction field \(L\). Let \(\mathfrak p\) range over height-one primes of \(R\), and let \(\nu_{\mathfrak p}\) be the multiplicative \(\mathfrak p\)-adic valuation on \(L\) (taking values in \(\mathbb Z_{\mathrm{m}0}=\operatorname{WithZero}(\operatorname{Multiplicative}\mathbb Z)\), with \(\nu_{\mathfrak p}(0)=0\) and \(\nu_{\mathfrak p}(x)=\exp(-\operatorname{ord}_{\mathfrak p}(x))\) for \(x\neq 0\), so \(\nu_{\mathfrak p}(x)\le 1\) iff \(x\) is \(\mathfrak p\)-integral and \(\nu_{\mathfrak p}(x)=1\) iff \(\operatorname{ord}_{\mathfrak p}(x)=0\)). Let \(x\in L\), and for each \(\mathfrak p\) let \(\zeta(\mathfrak p),y(\mathfrak p)\in L\). Assume that
\[
\nu_{\mathfrak p}\bigl(\zeta(\mathfrak p)\bigr)=1,
\qquad
\nu_{\mathfrak p}\bigl(y(\mathfrak p)\bigr)\le 1,
\qquad
\zeta(\mathfrak p)x=y(\mathfrak p)
\]
for every height-one prime \(\mathfrak p\). Then \(x\) lies in the image of \(R\) in \(L\).

<!-- lean: Formalism.LatticeLocalGlobalTheory.OneMapIntegral -->
**Proposition 5 (Integrality of a local pairing).** The proposition `OneMapIntegral` asserts the following. Let \(R\) be a Dedekind domain with fraction field \(L\). Let \(V\) and \(E\) be \(L\)-vector spaces which are also \(R\)-modules compatibly with the scalar tower \(R\subset L\). Let \(N\subseteq V\) and \(M\subseteq E\) be \(R\)-submodules. Let
\[
B:V\times E\to L
\]
be \(L\)-bilinear. For each height-one prime \(\mathfrak p\) of \(R\), let \(\zeta(\mathfrak p)\in L\) and let
\[
P(\mathfrak p):V\times E\to L
\]
be a function. Assume that
\[
\nu_{\mathfrak p}\bigl(\zeta(\mathfrak p)\bigr)=1,
\]
that
\[
\nu_{\mathfrak p}\bigl(P(\mathfrak p,\varphi,F)\bigr)\le 1
\]
for all \(\mathfrak p\), all \(\varphi\in N\), and all \(F\in M\), and that
\[
\zeta(\mathfrak p)B(\varphi,F)=P(\mathfrak p,\varphi,F)
\]
for all \(\mathfrak p\), all \(\varphi\in V\), and all \(F\in E\). Then there exists an \(R\)-linear map
\[
\beta:N\to \operatorname{Hom}_R(M,R)
\]
such that, for every \(\varphi\in N\) and \(F\in M\), the image of \(\beta(\varphi)(F)\) in \(L\) equals \(B(\varphi,F)\).

<!-- lean: Formalism.LatticeLocalGlobalTheory.locAt -->
**Definition 6 (Localization of a submodule at a height-one prime).** The definition `locAt` is the following. Let \(R\) be a Dedekind domain, let \(E\) be an \(R\)-module, let \(\mathfrak p\) be a height-one prime of \(R\), and let \(M\subseteq E\) be an \(R\)-submodule. The localization of \(M\) at \(\mathfrak p\) is the subset
\[
\operatorname{loc}_{\mathfrak p}(M)
=
\{x\in E:\exists s\in R\setminus\mathfrak p,\ s x\in M\}.
\]
Here \(s x\) denotes the \(R\)-module action.

<!-- lean: Formalism.LatticeLocalGlobalTheory.LatticeLocalGlobal -->
**Proposition 7 (Local-global lattice statement).** The proposition `LatticeLocalGlobal` asserts the following. Let \(R\) be a Dedekind domain with fraction field \(L\). Let \(E\) be an \(L\)-vector space which is also an \(R\)-module compatibly with the scalar tower \(R\subset L\). Let \(\Lambda_0\subseteq E\) be an \(R\)-submodule. For each height-one prime \(\mathfrak p\) of \(R\), let \(\Lambda(\mathfrak p)\subseteq E\) be an \(R\)-submodule. Let \(S\) be a finite set of height-one primes. Assume that:

1. \(\Lambda_0\) is finitely generated as an \(R\)-module;
2. the \(L\)-linear span of \(\Lambda_0\) is all of \(E\);
3. for every \(\mathfrak p\), every \(s\in R\setminus\mathfrak p\), and every \(x\in E\), if \(s x\in \Lambda(\mathfrak p)\), then \(x\in \Lambda(\mathfrak p)\);
4. for every \(\mathfrak p\notin S\),
\[
\Lambda(\mathfrak p)=\operatorname{loc}_{\mathfrak p}(\Lambda_0);
\]
5. for every \(\mathfrak p\in S\), there exists \(a(\mathfrak p)\in R\setminus\{0\}\) such that
\[
x\in \operatorname{loc}_{\mathfrak p}(\Lambda_0)
\Longrightarrow
a(\mathfrak p)x\in \Lambda(\mathfrak p),
\]
and
\[
x\in \Lambda(\mathfrak p)
\Longrightarrow
a(\mathfrak p)x\in \operatorname{loc}_{\mathfrak p}(\Lambda_0).
\]

Let
\[
\Lambda_{\mathrm{gl}}=\bigcap_{\mathfrak p}\Lambda(\mathfrak p)
\]
be the intersection over all height-one primes \(\mathfrak p\). Then \(\Lambda_{\mathrm{gl}}\) is finitely generated as an \(R\)-module, its \(L\)-linear span is all of \(E\), and for every height-one prime \(\mathfrak p\),
\[
\operatorname{loc}_{\mathfrak p}(\Lambda_{\mathrm{gl}})
=
\Lambda(\mathfrak p)
\]
as subsets of \(E\).

<!-- lean: Formalism.LatticeLocalGlobalTheory.GaussSumUnit -->
**Proposition 8 (Gauss sums are local units).** The proposition `GaussSumUnit` asserts that for every Dedekind domain \(R\) with fraction field \(L\), every finite field \(\mathbb F\), every multiplicative character \(\chi:\mathbb F\to L\) with \(\chi\neq 1\), every primitive additive character \(\eta:\mathbb F\to L\) (meaning \(\eta\) is nontrivial, i.e., for every \(a\in\mathbb F\setminus\{0\}\) there is \(b\in\mathbb F\) with \(\eta(ab)\neq 1\)), and every height-one prime \(\mathfrak p\) of \(R\) (with multiplicative valuation \(\nu_{\mathfrak p}\) as in Proposition 4) such that the cardinality \(|\mathbb F|\), viewed as an element of \(R\), is not in \(\mathfrak p\), one has
\[
\nu_{\mathfrak p}\bigl(\operatorname{Gauss}(\chi,\eta)\bigr)=1,
\]
where
\[
\operatorname{Gauss}(\chi,\eta)
=
\sum_{a\in \mathbb F}\chi(a)\eta(a),
\]
with the standard convention \(\chi(0)=0\).

<!-- lean: Formalism.LatticeLocalGlobalTheory.UnitProduct -->
**Proposition 9 (Valuation of a product of local units).** The proposition `UnitProduct` asserts the following. Let \(R\) be a Dedekind domain with fraction field \(L\), and let \(\mathfrak p\) be a height-one prime of \(R\). Let \(Z_{\mathrm{roots}}\), \(Z_{\mathrm{gs}}\), and \(Z_{\mathrm{others}}\) be finite lists of elements of \(L\), and let \(Q\) be a finite list of pairs \((r,e)\in R\times\mathbb Z\). Assume that:

1. every \(z\in Z_{\mathrm{roots}}\) is a root of unity;
2. every \(g\in Z_{\mathrm{gs}}\) is a Gauss sum \(\operatorname{Gauss}(\chi,\eta)=\sum_{a\in\mathbb F}\chi(a)\eta(a)\) (as in Proposition 8) for a finite field \(\mathbb F\), a nontrivial multiplicative character \(\chi\) of \(\mathbb F\), and a primitive additive character \(\eta\) of \(\mathbb F\), with \(|\mathbb F|\notin\mathfrak p\);
3. for every \((r,e)\in Q\), one has \(r\notin\mathfrak p\);
4. for every \(c\in Z_{\mathrm{others}}\), one has \(\nu_{\mathfrak p}(c)=1\).

Then
\[
\nu_{\mathfrak p}\!\left(
\prod_{z\in Z_{\mathrm{roots}}} z
\cdot
\prod_{g\in Z_{\mathrm{gs}}} g
\cdot
\prod_{(r,e)\in Q} \tilde r^{\,e}
\cdot
\prod_{c\in Z_{\mathrm{others}}} c
\right)
=
1,
\]
where \(\tilde r\) denotes the image of \(r\) in \(L\) and integer powers are interpreted using inverses for negative exponents. The product is taken in the displayed order: roots, then Gauss sums, then the elements \(\tilde r^e\), then the remaining local units.

<!-- lean: Formalism.LatticeLocalGlobalTheory.gram -->
**Definition 10 (Gram matrix of a sesquilinear form).** The definition `gram` is the following. Let \(K\) be a commutative ring equipped with an involution \(*\), and let \(M\) be a \(K\)-module. Let
\[
B:M\times M\to K
\]
be sesquilinear, conjugate-linear in the first variable and linear in the second. For an index set \(N\) and a family \(v:N\to M\), the Gram matrix \(\operatorname{Gram}(B;v)\) is the \(N\times N\) matrix with entries
\[
\bigl(\operatorname{Gram}(B;v)\bigr)_{ij}
=
B\bigl(v(i),v(j)\bigr).
\]

<!-- lean: Formalism.LatticeLocalGlobalTheory.GramChange -->
**Proposition 11 (Change of basis for Gram matrices).** The proposition `GramChange` asserts the following. Let \(K\) be a commutative ring equipped with an involution \(*\), let \(M\) be a \(K\)-module, and let
\[
B:M\times M\to K
\]
be sesquilinear, conjugate-linear in the first variable and linear in the second. Let \(N\) be a finite index set, let \(v:N\to M\), and let \(A\) be an \(N\times N\) matrix over \(K\). Define
\[
v'(j)=\sum_{i\in N} A_{ij}\,v(i).
\]
Then
\[
\operatorname{Gram}(B;v')
=
A^{\dagger}\operatorname{Gram}(B;v)A,
\]
where \(A^{\dagger}\) is the conjugate transpose, and
\[
\det \operatorname{Gram}(B;v')
=
\overline{\det A}\;\det A\;\det \operatorname{Gram}(B;v).
\]

<!-- lean: Formalism.LatticeLocalGlobalTheory.DualGram -->
**Proposition 12 (Dual basis and inverse Gram matrix).** The proposition `DualGram` asserts the following. Let \(K\) be a field equipped with an involution \(*\), let \(M\) be a \(K\)-vector space, and let
\[
B:M\times M\to K
\]
be sesquilinear, conjugate-linear in the first variable and linear in the second, and Hermitian in the sense that
\[
\overline{B(x,y)}=B(y,x)
\]
for all \(x,y\in M\). Let \(N\) be a finite index set, let \(v:N\to M\) be a basis of \(M\), and let \(w:N\to M\) be a family satisfying
\[
B\bigl(w(i),v(j)\bigr)=\delta_{ij}
\]
for all \(i,j\in N\), where \(\delta_{ij}=1\) if \(i=j\) and \(0\) otherwise. Then
\[
\operatorname{Gram}(B;w)
=
\bigl(\operatorname{Gram}(B;v)\bigr)^{-1},
\]
and
\[
\det \operatorname{Gram}(B;w)\,
\det \operatorname{Gram}(B;v)
=
1.
\]

<!-- lean: Formalism.LatticeLocalGlobalTheory.PrincipalDatumIdentity -->
**Proposition 13 (Principal datum identity).** The proposition `PrincipalDatumIdentity` asserts the following. Let \(\Gamma\) be a commutative group written multiplicatively, and let \(J\) be a finite index set. Let \(u_j,\tilde u_j,\ell_j\in\Gamma\) for \(j\in J\), and let \(e_j\in\mathbb Z\). Let
\[
c,\ c',\ N,\ s,\ D,\ A,\ A',\ E,\ \xi\in\Gamma.
\]
Assume that
\[
\ell_j=u_j\tilde u_j
\]
for every \(j\in J\), that
\[
D=\prod_{j\in J}\ell_j^{\,e_j},
\qquad
A=\prod_{j\in J}u_j^{\,-e_j},
\qquad
A'=\prod_{j\in J}\tilde u_j^{\,-e_j},
\]
and that
\[
c c'=N,
\qquad
E=D s,
\qquad
\xi=N^{-1}s^{-1}.
\]
Then
\[
\xi\,(c A)\,(c' A')\,E=1.
\]
