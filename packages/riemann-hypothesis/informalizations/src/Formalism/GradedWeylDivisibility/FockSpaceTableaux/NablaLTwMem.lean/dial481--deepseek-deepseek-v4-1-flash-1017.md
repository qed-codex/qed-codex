---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/NablaLTwMem.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes a twisted membership criterion for a submodule of a multivariable polynomial ring. The central idea is that membership in an image of a preimage under the row action of a matrix can be converted into a single equation after applying that row action and multiplying by an integral power of the determinant. The unit-determinant hypothesis is exactly what permits cancellation of the positive and negative determinant powers.

Let \(R\) be a commutative ring and let \(K\) be a field equipped with an \(R\)-algebra structure. Fix \(m\in\mathbb{N}\), an integer vector \(\lambda\) indexed by \(0,\ldots,m\), and a square matrix \(g\) of size \(m+1\) with entries in \(K\). Write \(a=\lambda_m\) for the last entry of \(\lambda\), and write \(c=\det g\). The theorem assumes that \(c\) is a unit of \(K\), hence in particular \(c\neq 0\).

Define the column-weight vector \(\mu:\{0,\dots,m\}\to\mathbb{N}\) by the natural-number truncation
\[
\mu_t=\max(\lambda_t-a,0)\qquad (0\le t\le m).
\]
Adjoining one extra variable \(z\) to \(R[x_{i,j}\mid 0\le i,j\le m]\), let \(\iota:R[x_{i,j}]\to R[x_{i,j},z]\) be the inclusion fixing each \(x_{i,j}\), and for \(0\le l,j\le m\) let \(C_{l,j}:R[x_{i,j}]\to R[x_{i,j},z]\) be the \(R\)-algebra homomorphism sending \(x_{i,j}\mapsto x_{i,j}+z\,x_{i,l}\) and \(x_{i,t}\mapsto x_{i,t}\) for \(t\ne j\). Let \(\mathcal{D}_{R,\mu}\) be the dual Weyl \(R\)-submodule of \(R[x_{i,j}\mid 0\le i,j\le m]\), consisting of all polynomials \(f\) that are weighted homogeneous of column degree \(\mu\) (every monomial \(\prod_{i,j} x_{i,j}^{d(i,j)}\) in the support of \(f\) satisfies \(\sum_{i=0}^{m} d(i,t)=\mu_t\) for all \(0\le t\le m\)) and satisfy \(C_{l,j}(f)=\iota(f)\) for all \(0\le l<j\le m\). Let \(\mathcal{T}\) be the image of \(\mathcal{D}_{R,\mu}\) in \(K[x_{i,j}\mid 0\le i,j\le m]\) under the coefficient-extension map induced by the algebra structure \(R\to K\). Thus \(\mathcal{T}\) is an \(R\)-submodule of the polynomial ring \(K[x_{i,j}\mid 0\le i,j\le m]\).

Write \(\rho_g\) for the \(K\)-algebra endomorphism (in particular, \(K\)-linear map) given by the row action of \(g\) on \(K[x_{i,j}\mid 0\le i,j\le m]\), sending \(x_{i,j}\mapsto \sum_{b=0}^{m} g_{i,b}\,x_{b,j}\). Define the \(R\)-submodule
\[
\mathcal{N}_{g,\lambda}
=
\bigl\{\, c^{-a}H : H\in \rho_g^{-1}(\mathcal{T}) \,\bigr\}.
\]
Equivalently, \(\mathcal{N}_{g,\lambda}\) is the image under scalar multiplication by \(c^{-a}\) of the preimage under \(\rho_g\) of \(\mathcal{T}\).

<!-- lean: Formalism.GradedWeylDivisibility.nabla_twist_mem -->
**Theorem 1 (Twisted membership criterion).** For every polynomial \(F\) in the \(K\)-polynomial ring in the variables indexed by \(\{0,\ldots,m\}\times\{0,\ldots,m\}\), one has
\[
F\in \mathcal{N}_{g,\lambda}
\quad\Longleftrightarrow\quad
c^{a}\,\rho_g(F)\in \mathcal{T}.
\]

**Proof.** Suppose first that \(F\in\mathcal{N}_{g,\lambda}\). By definition of \(\mathcal{N}_{g,\lambda}\), there is a polynomial \(H\) such that \(H\in \rho_g^{-1}(\mathcal{T})\) and \(F=c^{-a}H\). The membership \(H\in \rho_g^{-1}(\mathcal{T})\) means \(\rho_g(H)\in\mathcal{T}\). Since \(\rho_g\) is \(K\)-linear, \(\rho_g(F)=c^{-a}\rho_g(H)\). Because \(c\) is a unit, hence nonzero, \(c^{a}c^{-a}=1\). Therefore
\[
c^{a}\rho_g(F)=c^{a}c^{-a}\rho_g(H)=\rho_g(H)\in\mathcal{T}.
\]
This proves the forward implication.

Conversely, assume \(c^{a}\rho_g(F)\in\mathcal{T}\). Set \(H=c^{a}F\). Again using the \(K\)-linearity of \(\rho_g\), we get
\[
\rho_g(H)=\rho_g(c^{a}F)=c^{a}\rho_g(F)\in\mathcal{T},
\]
so \(H\in\rho_g^{-1}(\mathcal{T})\). Since \(c\) is a unit, \(c^{-a}c^{a}=1\), and hence
\[
c^{-a}H=c^{-a}c^{a}F=F.
\]
Thus \(F\in\mathcal{N}_{g,\lambda}\). This proves the reverse implication and completes the proof.
