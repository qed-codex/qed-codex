---
module: "src/Formalism/PeriodIntegrals/UnitaryGroupMassFormula/CharacterIdempotents/CoeffMulCharIdem.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(G\) be a finite group, let \(N=|G|\), and let \(\mathbb C[G]\) be the complex group algebra with basis elements \(\delta_g\) for \(g\in G\), so that \(\delta_g\delta_h=\delta_{gh}\). A representation of \(G\) below is always a finite-dimensional complex linear representation. For such a representation \(U\), write \(\rho_U(g)\) for the action of \(g\), \(d_U=\dim_{\mathbb C}U\), and \(\chi_U(g)=\operatorname{tr}(\rho_U(g))\) for its character. Let
\[
e_U=\frac{d_U}{N}\sum_{g\in G}\chi_U(g^{-1})\,\delta_g
\]
be the character idempotent attached to \(U\). Let \(\alpha_U:\mathbb C[G]\to \operatorname{End}_{\mathbb C}(U)\) be the algebra homomorphism extending the representation, characterized by \(\alpha_U(\delta_g)=\rho_U(g)\). For an element \(y\in\mathbb C[G]\), let \(\operatorname{coeff}_h(y)\) denote the coefficient of \(\delta_h\) in \(y\).

The central idea of the module is that the coefficients of products with a character idempotent are given by a trace formula. This formula converts a scalar action property of character idempotents into multiplication identities between them.

<!-- lean: PI.CharIdemW.act_single -->
**Lemma 1 (Action on basis elements).** For every representation \(U\) of \(G\), every \(g\in G\), and every \(r\in\mathbb C\),
\[
\alpha_U(r\delta_g)=r\rho_U(g).
\]

*Proof.* This is immediate from the defining extension of \(\rho_U\) to an algebra homomorphism \(\mathbb C[G]\to\operatorname{End}_{\mathbb C}(U)\). \(\square\)

<!-- lean: PI.CharIdemW.coeff_mul_charIdem -->
**Theorem 2 (Coefficient formula for multiplication by a character idempotent).** For every representation \(U\) of \(G\), every \(x\in\mathbb C[G]\), and every \(h\in G\),
\[
\operatorname{coeff}_h(x e_U)
=
\frac{d_U}{N}\operatorname{tr}\!\left(\rho_U(h^{-1})\circ \alpha_U(x)\right),
\]
where the composite first applies \(\alpha_U(x)\) and then \(\rho_U(h^{-1})\).

*Proof.* Both sides are linear in \(x\), so it suffices to check \(x=r\delta_g\). By Lemma 1, \(\alpha_U(r\delta_g)=r\rho_U(g)\). On the one hand,
\[
r\delta_g e_U
=
r\frac{d_U}{N}\sum_{k\in G}\chi_U(k^{-1})\,\delta_{gk}.
\]
The coefficient of \(\delta_h\) is therefore obtained from \(k=g^{-1}h\), hence
\[
\operatorname{coeff}_h(r\delta_g e_U)
=
r\frac{d_U}{N}\chi_U((g^{-1}h)^{-1})
=
r\frac{d_U}{N}\chi_U(h^{-1}g).
\]
On the other hand,
\[
\frac{d_U}{N}\operatorname{tr}\!\left(\rho_U(h^{-1})\circ \alpha_U(r\delta_g)\right)
=
r\frac{d_U}{N}\operatorname{tr}\!\left(\rho_U(h^{-1})\circ \rho_U(g)\right)
=
r\frac{d_U}{N}\chi_U(h^{-1}g),
\]
because \(\rho_U\) is a representation, so \(\rho_U(h^{-1})\circ \rho_U(g)=\rho_U(h^{-1}g)\). This proves the formula for \(x=r\delta_g\), and linearity gives it for all \(x\). \(\square\)

Two global properties will be used. The scalar action property asserts that for every finite group \(G\) and every pair of simple finite-dimensional complex representations \(V,W\) of \(G\), one has
\[
\alpha_W(e_V)=1_W \quad\text{if } V\cong W,
\]
and
\[
\alpha_W(e_V)=0_W \quad\text{if there is no isomorphism } V\to W.
\]
The multiplication property asserts the analogous pattern for products of character idempotents:
\[
e_Ve_W=e_W \quad\text{if } V\cong W,
\]
and
\[
e_Ve_W=0 \quad\text{if there is no isomorphism } V\to W.
\]

<!-- lean: PI.CharIdemW.mulEq_of -->
**Theorem 3 (Scalar action implies multiplication relations).** If the scalar action property holds, then the multiplication property holds.

*Proof.* Let \(G\) be a finite group and let \(V,W\) be simple finite-dimensional complex representations of \(G\). We check the two cases.

If \(V\cong W\), the scalar action property gives \(\alpha_W(e_V)=1_W\). Applying Theorem 2 with \(U=W\) and \(x=e_V\), for every \(h\in G\),
\[
\operatorname{coeff}_h(e_Ve_W)
=
\frac{d_W}{N}\operatorname{tr}\!\left(\rho_W(h^{-1})\circ 1_W\right)
=
\frac{d_W}{N}\operatorname{tr}\!\left(\rho_W(h^{-1})\right).
\]
But
\[
\operatorname{coeff}_h(e_W)
=
\frac{d_W}{N}\chi_W(h^{-1})
=
\frac{d_W}{N}\operatorname{tr}\!\left(\rho_W(h^{-1})\right).
\]
Thus \(e_Ve_W\) and \(e_W\) have the same coefficient at every \(h\in G\), so \(e_Ve_W=e_W\).

If there is no isomorphism \(V\to W\), the scalar action property gives \(\alpha_W(e_V)=0_W\). Again applying Theorem 2 with \(U=W\) and \(x=e_V\), for every \(h\in G\),
\[
\operatorname{coeff}_h(e_Ve_W)
=
\frac{d_W}{N}\operatorname{tr}\!\left(\rho_W(h^{-1})\circ 0_W\right)
=
0.
\]
Hence all coefficients of \(e_Ve_W\) vanish, so \(e_Ve_W=0\). This proves the multiplication property. \(\square\)
