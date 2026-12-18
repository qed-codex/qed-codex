---
module: "src/Formalism/SatakeDualWeyl/StatementW.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module introduces the row action of \(\mathrm{GL}_r(R)\) on a polynomial ring with \(r\) rows and \(n\) columns, together with the one-column projection and the dual Weyl and Weyl submodules. Its main statements are the proposition that the row action is multiplicative with identity, the stability of the dual Weyl and Weyl submodules under this action (globally and over local rings), the equivariance of the one-column projection, the identifications of the one-column dual Weyl and Weyl submodules with homogeneous and multinomial-monomial submodules, and injectivity of the one-column projection. The module only records these as proposition-valued definitions; it does not prove them.

For \(r,n\in\mathbb N\), write
\[
R[x_{i,j}]=R[x_{i,j}: i\in\mathrm{Fin}(r),\ j\in\mathrm{Fin}(n)]
\]
for the polynomial ring in the displayed variables. For an \(r\times r\) matrix \(M\) over \(R\), let \(\sigma_M\) be the \(R\)-algebra endomorphism determined by
\[
\sigma_M(x_{i,j})=\sum_{b\in\mathrm{Fin}(r)} M_{i,b}\,x_{b,j}.
\]

<!-- lean: Formalism.UG.dwAct -->
**Definition (row action by an invertible matrix).** Let \(R\) be a commutative ring, let \(r,n\in\mathbb N\), and let \(g\in\mathrm{GL}_r(R)\). Define
\[
\rho_g=\sigma_{g^{-1}},
\]
so that \(\rho_g\) is the \(R\)-algebra endomorphism of \(R[x_{i,j}]\) with
\[
\rho_g(x_{i,j})=\sum_{b\in\mathrm{Fin}(r)} (g^{-1})_{i,b}\,x_{b,j}.
\]

<!-- lean: Formalism.UG.oneCol -->
**Definition (one-column projection).** Let \(R\) be a commutative ring and \(r\in\mathbb N\). Let
\[
\varepsilon_r:R[x_{i,j}: i\in\mathrm{Fin}(r),\ j\in\mathrm{Fin}(1)]\longrightarrow R[y_i: i\in\mathrm{Fin}(r)]
\]
be the \(R\)-algebra homomorphism determined by \(\varepsilon_r(x_{i,0})=y_i\). Equivalently, \(\varepsilon_r\) is induced by the projection \((i,0)\mapsto i\) on the variable set.

<!-- lean: Formalism.UG.DwActMul -->
**Proposition (multiplicativity and identity of the row action).** For every commutative ring \(R\), every \(r,n\in\mathbb N\), and every \(g,h\in\mathrm{GL}_r(R)\), the proposition asserts that
\[
\rho_{gh}=\rho_g\circ\rho_h
\]
where the right-hand side applies \(\rho_h\) first and then \(\rho_g\), and that \(\rho_1=\mathrm{id}\).

For the next proposition, let \(\nu:\mathrm{Fin}(n)\to\mathbb N\). Let \(P_\nu\) be the \(R\)-submodule of \(R[x_{i,j}]\) consisting of weighted-homogeneous polynomials whose monomials \(x^\alpha=\prod_{i,j}x_{i,j}^{\alpha_{i,j}}\) satisfy
\[
\sum_{i\in\mathrm{Fin}(r)}\alpha_{i,j}=\nu_j
\]
for every column \(j\in\mathrm{Fin}(n)\). For each ordered pair of columns \(l,j\in\mathrm{Fin}(n)\) with \(l<j\), introduce a new variable \(t\) and let
\[
\kappa_{l,j}:R[x_{i,j}]\longrightarrow R[x_{i,j},t]
\]
be the \(R\)-algebra homomorphism that fixes all variables except those in column \(j\), where it sends \(x_{i,j}\mapsto x_{i,j}+t x_{i,l}\) for every row \(i\). Let \(\iota:R[x_{i,j}]\to R[x_{i,j},t]\) be the inclusion. Define
\[
D_{r,n}(\nu)=P_\nu\cap\bigcap_{\substack{l,j\in\mathrm{Fin}(n)\\ l<j}}\ker(\kappa_{l,j}-\iota).
\]

<!-- lean: Formalism.UG.DwStable -->
**Proposition (stability of the dual Weyl submodule).** For every commutative ring \(R\), every \(r,n\in\mathbb N\), every \(\nu:\mathrm{Fin}(n)\to\mathbb N\), every \(g\in\mathrm{GL}_r(R)\), and every \(f\in D_{r,n}(\nu)\), the proposition asserts that
\[
\rho_g(f)\in D_{r,n}(\nu).
\]

For the next proposition, let \(n\le r\). For \(s=1,\dots,n\), let
\[
\Delta_s=\det(x_{i,j})_{0\le i,j<s}
\]
be the \(s\times s\) minor using the first \(s\) rows and first \(s\) columns. For \(\nu=(\nu_1,\dots,\nu_n)\in\mathbb N^n\), put \(\nu_{n+1}=0\) and define
\[
p_\nu=\prod_{s=1}^{n}\Delta_s^{\nu_s-\nu_{s+1}},
\]
where the exponent is the truncated natural-number difference. For row indices \(a,b\in\mathrm{Fin}(r)\), an exponent \(q\in\mathbb N\), and a polynomial \(f\in R[x_{i,j}]\), let \(T_{a,b,q}(f)\) be the coefficient of \(u^q\) in the polynomial obtained from \(f\) by the substitution
\[
x_{b,j}\longmapsto x_{b,j}+u x_{a,j}\qquad\text{for every column }j,
\]
fixing all other variables. Thus \(T_{a,b,q}\) is an \(R\)-linear row-division operator. Define \(W_{r,n}(\nu)\) to be the \(R\)-linear span of all polynomials obtained from \(p_\nu\) by finite compositions, in any order, of these operators \(T_{a,b,q}\).

<!-- lean: Formalism.UG.WeylGLStable -->
**Proposition (stability of the Weyl submodule).** For every commutative ring \(R\), every \(r,n\in\mathbb N\) with \(n\le r\), every \(\nu:\mathrm{Fin}(n)\to\mathbb N\), every \(g\in\mathrm{GL}_r(R)\), and every \(f\in W_{r,n}(\nu)\), the proposition asserts that
\[
\rho_g(f)\in W_{r,n}(\nu).
\]

<!-- lean: Formalism.UG.WeylGLStableLocal -->
**Proposition (local stability of the Weyl submodule).** For every local commutative ring \(R\), every \(r,n\in\mathbb N\) with \(n\le r\), every \(\nu:\mathrm{Fin}(n)\to\mathbb N\), every \(g\in\mathrm{GL}_r(R)\), and every \(f\in W_{r,n}(\nu)\), the proposition asserts that
\[
\rho_g(f)\in W_{r,n}(\nu).
\]

For the next proposition, for \(g\in\mathrm{GL}_r(R)\), let
\[
\pi_g:R[y_i: i\in\mathrm{Fin}(r)]\longrightarrow R[y_i: i\in\mathrm{Fin}(r)]
\]
be the \(R\)-algebra endomorphism determined by
\[
\pi_g(y_i)=\sum_{j\in\mathrm{Fin}(r)}(g^{-1})_{i,j}\,y_j.
\]

<!-- lean: Formalism.UG.OneColAct -->
**Proposition (equivariance of the one-column projection).** For every commutative ring \(R\), every \(r\in\mathbb N\), every \(g\in\mathrm{GL}_r(R)\), and every \(f\in R[x_{i,j}: i\in\mathrm{Fin}(r),\ j\in\mathrm{Fin}(1)]\), the proposition asserts that
\[
\varepsilon_r(\rho_g(f))=\pi_g(\varepsilon_r(f)).
\]

For the next proposition, let \(\mathcal H_k\) denote the \(R\)-submodule of \(R[y_i: i\in\mathrm{Fin}(r)]\) consisting of homogeneous polynomials of total degree \(k\).

<!-- lean: Formalism.UG.DualWeylOne -->
**Proposition (one-column dual Weyl identification).** For every commutative ring \(R\) and every \(r,k\in\mathbb N\), the proposition asserts that the image of \(D_{r,1}(k)\) under the linear map underlying \(\varepsilon_r\) is \(\mathcal H_k\). Here \(D_{r,1}(k)\) means \(D_{r,n}(\nu)\) with \(n=1\) and with \(\nu\) the constant weight \(k\) on the unique element of \(\mathrm{Fin}(1)\).

For the next proposition, let \(S_k\) be the \(R\)-submodule of \(R[y_i: i\in\mathrm{Fin}(r)]\) spanned by all \(\operatorname{mult}(\alpha)y^\alpha\), where \(\alpha\in\mathbb N^r\), \(|\alpha|=\sum_i\alpha_i=k\), \(y^\alpha=\prod_i y_i^{\alpha_i}\), and \(\operatorname{mult}(\alpha)\) is the multinomial coefficient of \(\alpha\).

<!-- lean: Formalism.UG.WeylOne -->
**Proposition (one-column Weyl identification).** For every commutative ring \(R\), every \(r,k\in\mathbb N\) with \(1\le r\), the proposition asserts that the image of \(W_{r,1}(k)\) under the linear map underlying \(\varepsilon_r\) is \(S_k\). Here \(W_{r,1}(k)\) means \(W_{r,n}(\nu)\) with \(n=1\), with \(1\le r\), and with \(\nu\) the constant weight \(k\) on the unique element of \(\mathrm{Fin}(1)\).

<!-- lean: Formalism.UG.OneColInj -->
**Proposition (injectivity of the one-column projection).** For every commutative ring \(R\) and every \(r\in\mathbb N\), the proposition asserts that
\[
\varepsilon_r:R[x_{i,j}: i\in\mathrm{Fin}(r),\ j\in\mathrm{Fin}(1)]\longrightarrow R[y_i: i\in\mathrm{Fin}(r)]
\]
is injective.
