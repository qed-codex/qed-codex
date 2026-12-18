---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockQBilin.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the rational first-argument linearity of the Fock pairing on multivariate polynomials. For an index set \(\sigma\), let \(R_\sigma\) denote the polynomial ring over \(\mathbb{Q}\) in variables indexed by \(\sigma\), and let \(F_\sigma:R_\sigma\times R_\sigma\to\mathbb{Q}\) be the rational Fock pairing defined by
\[
F_\sigma(p,q)=\sum_{m\in\operatorname{supp}(p)} p_m\,q_m\prod_{k\in\operatorname{supp}(m)} m(k)!,
\]
where \(p_m\) and \(q_m\) are the coefficients of the monomial \(x^m\). The theorem states that for every \(\sigma\), every \(p,p',q\in R_\sigma\), and every \(c\in\mathbb{Q}\), the Fock pairing \(F_\sigma\) satisfies
\[
F_\sigma(p+p',q)=F_\sigma(p,q)+F_\sigma(p',q),
\qquad
F_\sigma(c p,q)=c\,F_\sigma(p,q).
\]
Thus \(F_\sigma\) is additive and homogeneous in its first argument over rational scalars.

<!-- lean: Formalism.GradedWeylDivisibility.fischerInnerRatBilinear -->
**Theorem 1 (Rational first-argument linearity of the Fock pairing).** Let \(\sigma\) be an index set, let \(p,p',q\in R_\sigma\), and let \(c\in\mathbb{Q}\). Then
\[
F_\sigma(p+p',q)=F_\sigma(p,q)+F_\sigma(p',q),
\qquad
F_\sigma(c p,q)=c\,F_\sigma(p,q).
\]

*Proof.* Fix arbitrary \(\sigma\), \(p,p',q\), and \(c\). The first identity is the established left-additivity identity for the Fock pairing, applied to \(p\), \(p'\), and \(q\). The second identity is the established left-homogeneity identity for the same pairing, applied to the rational scalar \(c\) and the polynomials \(p\) and \(q\). Since \(\sigma\), \(p\), \(p'\), \(q\), and \(c\) were arbitrary, both required identities hold in all cases, which is exactly the stated first-argument linearity property. ∎
