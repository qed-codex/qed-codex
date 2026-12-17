---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockQPos.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that the rational Fischer form on multivariate polynomials over the rationals is symmetric and strictly positive on the diagonal of every nonzero polynomial. The central idea is that these are exactly the two previously established properties of the form, packaged together for an arbitrary set of indeterminates.

<!-- lean: Formalism.GradedWeylDivisibility.fischerInnerRatPos -->
**Theorem 1.** Let \(\sigma\) be any set of indeterminates, finite or infinite, and let \(B_\sigma:\mathbb{Q}[\sigma]\times\mathbb{Q}[\sigma]\to\mathbb{Q}\) be the rational Fischer (Fock) form on the polynomial ring \(\mathbb{Q}[\sigma]\), defined by
\[
B_\sigma(f,g)=\sum_{m\in\operatorname{supp}(f)} f_m\,g_m\prod_{k\in\operatorname{supp}(m)} m(k)!,
\]
where \(f_m\) and \(g_m\) are the coefficients of the monomial \(x^m\). For all \(f,g\in\mathbb{Q}[\sigma]\),
\[
B_\sigma(f,g)=B_\sigma(g,f).
\]
Moreover, if \(f\in\mathbb{Q}[\sigma]\) is nonzero, then
\[
B_\sigma(f,f)>0.
\]

**Proof.** Symmetry is the already established symmetry of the Fischer form, and strict positivity for nonzero \(f\) is the already established diagonal-positivity property. Combining these two facts for arbitrary \(\sigma\), \(f\), and \(g\) gives the stated result.
