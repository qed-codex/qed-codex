---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LFockbLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a self-pairing identity for the Fock pairing on complex multivariate polynomials. For a polynomial \(f\) in variables indexed by an arbitrary type \(\sigma\), the pairing of \(f\) with itself is the complex number obtained by summing, over the finitely many monomials occurring in \(f\), the squared modulus of the corresponding coefficient multiplied by the factorial weight of the exponent vector. In particular, the self-pairing is the image under the inclusion \(\mathbb R \hookrightarrow \mathbb C\) of a real sum.

Let \(f\) be a complex multivariate polynomial, and for a monomial exponent vector \(m\) write \(f_m\) for the coefficient of \(m\) in \(f\). The support of \(m\) is the finite set of variables in which the exponent is nonzero, and the associated monomial weight is

\[
m!=\prod_{k\in \operatorname{supp}(m)} m_k! .
\]

The Fock pairing of two complex multivariate polynomials \(f\) and \(g\) is

\[
\mathcal F(f,g)
=
\sum_{m\in \operatorname{supp}(f)}
f_m\,\overline{g_m}\,m! ,
\]

where the sum is finite because a multivariate polynomial has finite support. The theorem concerns the diagonal case \(g=f\).

**Theorem.** For every complex multivariate polynomial \(f\) in variables indexed by \(\sigma\),

\[
\mathcal F(f,f)
=
\iota\!\left(
\sum_{m\in \operatorname{supp}(f)}
|f_m|^2\,m!
\right),
\]

where \(\iota:\mathbb R\to\mathbb C\) is the usual inclusion and \(m!\) is regarded as a real number inside the sum.

The proof is termwise. Since the support of \(f\) is finite, the defining sum for \(\mathcal F(f,f)\) is finite, and the real-to-complex inclusion distributes over that finite sum. For each monomial \(m\) in the support, the coefficient contribution is

\[
f_m\,\overline{f_m}=|f_m|^2,
\]

the squared modulus of \(f_m\). The factorial product \(m!\) is a natural number, hence is naturally regarded as a real number and then as a complex number. Multiplying these factors and summing over the finite support of \(f\) gives the stated real sum, viewed in \(\mathbb C\).
