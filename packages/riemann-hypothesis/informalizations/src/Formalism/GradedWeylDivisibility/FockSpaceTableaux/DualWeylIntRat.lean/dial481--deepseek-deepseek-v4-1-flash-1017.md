---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylIntRat.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves the integral–rational comparison theorem for dual Weyl modules: for every rank \(r\), every number \(n\) of columns, every weight function \(\nu\) on the \(n\) columns with values in \(\mathbb N\), and every polynomial \(f\) in the \(r n\) variables \(x_{i,j}\) with integer coefficients, membership of \(f\) in the integral dual Weyl module is equivalent to membership of its coefficientwise scalar extension in the rational dual Weyl module. The central idea is that the coefficient extension \(\mathbb Z \to \mathbb Q\) is injective, so the defining weighted-homogeneity condition and the column-addition relations descend from \(\mathbb Q\) back to \(\mathbb Z\); the forward implication is functoriality of the dual Weyl construction under coefficient extension.

For a commutative ring \(R\), write \(D_R(r,n,\nu)\) for the dual Weyl module attached to the data \((r,n,\nu)\), namely the \(R\)-submodule of \(R[x_{i,j}]\) consisting of polynomials that are weighted homogeneous of column weight \(\nu\) (every monomial with nonzero coefficient has total degree \(\nu_j\) in column \(j\) for each \(j\)) and satisfy the formal column-addition relations \(\operatorname{colAddGen}_{l,j}(f)=\operatorname{rename}(f)\) for all \(l<j\), where \(\operatorname{colAddGen}_{l,j}\) sends \(x_{i,j}\mapsto x_{i,j}+u x_{i,l}\) (with an adjoined indeterminate \(u\)) and fixes all other variables, while \(\operatorname{rename}\) is the natural inclusion into the polynomial ring with \(u\) adjoined. Let \(\iota\) denote coefficientwise extension of scalars from \(\mathbb Z\) to \(\mathbb Q\).

We first record an elementary descent fact. Let \(\phi:R\to S\) be an injective homomorphism of commutative rings, let \(w\) be a weight function on the variables, and let \(m\) be a weight. If the scalar extension \(\phi(f)\) of a polynomial \(f\) is weighted homogeneous of weight \(m\), meaning every monomial with nonzero coefficient has weight \(m\), then \(f\) itself is weighted homogeneous of weight \(m\). Indeed, if a monomial has nonzero coefficient in \(f\), then its image under the injective coefficient map \(\phi\) is nonzero in \(\phi(f)\); hence that monomial must have weight \(m\) by the homogeneity of \(\phi(f)\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylModuleIntRat -->
**Theorem 1 (Integral–rational comparison for dual Weyl modules).** For every \(r,n\in\mathbb N\), every \(\nu:\{0,\dots,n-1\}\to\mathbb N\), and every integer polynomial \(f\) in the variables \(x_{i,j}\) with \(0\le i<r\) and \(0\le j<n\), one has
\[
f\in D_{\mathbb Z}(r,n,\nu)
\quad\Longleftrightarrow\quad
\iota(f)\in D_{\mathbb Q}(r,n,\nu).
\]

*Proof.* For the forward implication, coefficient extension along the ring homomorphism \(\mathbb Z\to\mathbb Q\) is functorial for dual Weyl modules: scalar extension sends the integral dual Weyl module into the rational one. Thus \(f\in D_{\mathbb Z}(r,n,\nu)\) implies \(\iota(f)\in D_{\mathbb Q}(r,n,\nu)\).

For the reverse implication, assume \(\iota(f)\in D_{\mathbb Q}(r,n,\nu)\). By the membership characterization of dual Weyl modules, a polynomial belongs to \(D_R(r,n,\nu)\) exactly when it is weighted homogeneous of column weight \(\nu\) and satisfies \(\operatorname{colAddGen}_{\ell,j}(f)=\operatorname{rename}(f)\) for all column indices \(\ell<j\).

First, since \(\iota(f)\) is weighted homogeneous of column weight \(\nu\) over \(\mathbb Q\), the descent fact above applied to the injective map \(\iota:\mathbb Z\to\mathbb Q\) shows that \(f\) is weighted homogeneous of column weight \(\nu\) over \(\mathbb Z\). Here injectivity of \(\iota\) is used to ensure that a nonzero integer coefficient remains nonzero after extension to \(\mathbb Q\).

Next, fix column indices \(\ell<j\). The rational polynomial \(\iota(f)\) satisfies \(\operatorname{colAddGen}_{\ell,j}(\iota(f))=\operatorname{rename}(\iota(f))\). Scalar extension commutes with the column-addition generator \(\operatorname{colAddGen}_{\ell,j}\) and with the variable renaming \(\operatorname{rename}\), so applying \(\iota\) to \(\operatorname{colAddGen}_{\ell,j}(f)\) and \(\operatorname{rename}(f)\) yields the two sides of this rational equality. Since \(\iota\) is injective on polynomials, it follows that \(\operatorname{colAddGen}_{\ell,j}(f)=\operatorname{rename}(f)\) over \(\mathbb Z\). Thus \(f\) satisfies every required column-addition relation over \(\mathbb Z\).

By the membership criterion again, \(f\in D_{\mathbb Z}(r,n,\nu)\). This proves the reverse implication and hence the equivalence.
