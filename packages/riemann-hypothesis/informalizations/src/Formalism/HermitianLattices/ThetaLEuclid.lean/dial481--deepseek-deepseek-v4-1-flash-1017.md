---
module: "src/Formalism/HermitianLattices/ThetaLEuclid.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module records two proposition-valued statements about theta series of Hermitian lattices over number fields. The first is a Euclidean comparison principle: under a positive-definite trace condition and an additive isometric embedding into a real Euclidean space, the algebraic theta series equals the Euclidean theta series of the image lattice. The second is the Poisson-summation transformation law for the theta series under the modular inversion \(\tau\mapsto -\tau^{-1}\), involving the trace-dual lattice and the covolume of the image lattice. The module states these two propositions; it does not prove either of them.

Throughout, let \(K\) be a number field with an involution, and let \(\mathcal O_K\) be its ring of integers. Let \(V\) be a \(K\)-vector space equipped with a compatible \(\mathcal O_K\)-module structure. Let
\[
h:V\times V\to K
\]
be additive in each variable, conjugate-linear in the first variable with respect to the involution of \(K\), and \(K\)-linear in the second variable. Write \(\operatorname{Tr}_{K/\mathbb Q}\) for the field trace from \(K\) to \(\mathbb Q\), embedded into \(\mathbb R\) or \(\mathbb C\) when needed. For an \(\mathcal O_K\)-submodule \(L\subseteq V\), a point \(\gamma\in V\), and \(\tau\in\mathbb C\), define the algebraic theta series
\[
\theta_L(\gamma,\tau;h,L)
=
\sum_{x\in L}
\exp\!\left(\pi i\tau\,
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(\gamma+x,\gamma+x)\bigr)\right).
\]
For a real inner product space \(W\), a \(\mathbb Z\)-submodule \(\Lambda\subseteq W\), a point \(\eta\in W\), and \(\tau\in\mathbb C\), define the Euclidean theta series
\[
\theta_E(\eta,\tau;\Lambda)
=
\sum_{\lambda\in\Lambda}
\exp\!\left(\pi i\tau\,\lVert \eta+\lambda\rVert^2\right).
\]
If \(\iota:V\to W\) is an additive map, then \(\iota(L)_{\mathbb Z}\) denotes the image of the additive subgroup \(L\) under \(\iota\), regarded as a \(\mathbb Z\)-submodule of \(W\).

<!-- lean: Formalism.HermitianLatticesTheory.ThetaLEuclid -->
**Proposition 1 (Euclidean comparison for theta series).** Let \(K\), \(V\), \(\mathcal O_K\), and \(h\) be as above. Assume that
\[
0<\operatorname{Tr}_{K/\mathbb Q}\bigl(h(x,x)\bigr)
\]
for every nonzero \(x\in V\). Let \(N\ge 0\), let \(W=\mathbb R^N\) with its standard inner product, and let \(\iota:V\to W\) be an additive map such that
\[
\langle \iota(x),\iota(y)\rangle
=
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(x,y)\bigr)
\]
for all \(x,y\in V\), where the trace on the right is regarded as a real number. Then for every \(\mathcal O_K\)-submodule \(L\subseteq V\), every \(\gamma\in V\), and every \(\tau\in\mathbb C\),
\[
\theta_L(\gamma,\tau;h,L)
=
\theta_E\bigl(\iota(\gamma),\tau;\iota(L)_{\mathbb Z}\bigr).
\]
Thus the algebraic theta series of \(L\) is identified with the Euclidean theta series of the image lattice under an additive isometry for the trace form.

<!-- lean: Formalism.HermitianLatticesTheory.ThetaLSLaw -->
**Proposition 2 (Theta transformation law).** Let \(K\), \(V\), \(\mathcal O_K\), and \(h\) be as above, and assume in addition that \(V\) is finite-dimensional over \(K\). Assume that \(h\) is Hermitian symmetric with respect to the involution \(a\mapsto a^*\) of \(K\), meaning \(h(x,y)=h(y,x)^*\) for all \(x,y\in V\), and that
\[
0<\operatorname{Tr}_{K/\mathbb Q}\bigl(h(x,x)\bigr)
\]
for every nonzero \(x\in V\). Let \(N\ge 0\), let \(W=\mathbb R^N\), and let \(\iota:V\to W\) be an additive map satisfying
\[
\langle \iota(x),\iota(y)\rangle
=
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(x,y)\bigr)
\]
for all \(x,y\in V\). Let \(L\subseteq V\) be an \(\mathcal O_K\)-submodule, and put \(\Lambda=\iota(L)_{\mathbb Z}\). Assume that \(\Lambda\) is discrete in \(W\) and is a full \(\mathbb Z\)-lattice in \(W\) (meaning its \(\mathbb R\)-linear span is all of \(W\)), and let \(\operatorname{covol}(\Lambda)\) denote its Euclidean covolume, the volume of a fundamental domain for \(\Lambda\) in \(W\). Define the trace-dual lattice
\[
L^\vee_h
=
\operatorname{span}_{\mathcal O_K}
\left\{
y\in V:
\forall x\in L,\ 
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(x,y)\bigr)\in\mathbb Z
\right\}.
\]
Then for every \(\gamma\in V\) and every \(\tau\in\mathbb C\) with positive imaginary part,
\[
\theta_L(\gamma,-\tau^{-1};h,L)
=
\frac{(-i\tau)^{N/2}}{\operatorname{covol}(\Lambda)}
\sum_{\mu\in L^\vee_h}
\exp\!\left(
2\pi i\,
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(\gamma,\mu)\bigr)
\right)
\exp\!\left(
\pi i\tau\,
\operatorname{Tr}_{K/\mathbb Q}\bigl(h(\mu,\mu)\bigr)
\right),
\]
where the covolume is regarded as a complex number and the power \((-i\tau)^{N/2}\) is the complex power of \((-i\tau)\) with exponent \(N/2\). This is the theta transformation law under \(\tau\mapsto -\tau^{-1}\), expressed in terms of the trace-dual lattice and the covolume of the Euclidean image lattice.
