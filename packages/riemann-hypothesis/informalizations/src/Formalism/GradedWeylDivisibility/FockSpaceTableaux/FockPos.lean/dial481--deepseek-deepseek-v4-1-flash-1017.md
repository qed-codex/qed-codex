---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/FockPos.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is Fock positivity for complex multivariate polynomials: for every set of variables \(\sigma\) and every nonzero polynomial \(f\) in those variables with complex coefficients, the Fischer self-pairing \(B(f,f)\) has positive real part and zero imaginary part. The central idea is that in the monomial basis the Fischer form is diagonal with positive factorial weights, so its self-pairing is a weighted sum of squared coefficient norms.

For a set of variables \(\sigma\) and complex multivariate polynomials \(f,g\in\mathbb{C}[x_i : i\in\sigma]\), write \(f_\alpha\) and \(g_\alpha\) for the coefficients of the monomial \(x^\alpha=\prod_i x_i^{\alpha_i}\) (for finitely supported \(\alpha:\sigma\to\mathbb{N}\)), and set \(\alpha!=\prod_{i\in\operatorname{supp}(\alpha)}\alpha_i!\). The Fischer (Fock) pairing is defined by
\[
B(f,g)=\sum_{\alpha\in\operatorname{supp}(f)} f_\alpha\,\overline{g_\alpha}\,\alpha!.
\]

<!-- lean: Formalism.GradedWeylDivisibility.fischerInnerPos -->
**Theorem (Fischer inner-product positivity).** Let \(\sigma\) be a set of variables. For every nonzero complex multivariate polynomial \(f\) on \(\sigma\), the Fischer self-pairing \(B(f,f)\) has positive real part and zero imaginary part.

*Proof.* The self-pairing identity for the Fischer form gives
\[
B(f,f)=\sum_{\alpha\in\operatorname{supp}(f)} \alpha!\,|c_\alpha|^2,
\]
where \(c_\alpha\) is the coefficient of the monomial \(x^\alpha\) in \(f\) and \(\alpha!=\prod_i(\alpha_i)!\). For each monomial \(\alpha\) in the support, the coefficient \(c_\alpha\) is nonzero, so \(|c_\alpha|^2>0\). The factorial weight \(\alpha!\) is a positive natural number. Hence every summand is positive. Since \(f\neq 0\), its support is nonempty; otherwise all coefficients would vanish and \(f\) would be the zero polynomial. The sum of positive terms over a nonempty finite set is positive, so \(B(f,f)>0\). The displayed identity also shows that \(B(f,f)\) is real, so its imaginary part is zero. \(\square\)
