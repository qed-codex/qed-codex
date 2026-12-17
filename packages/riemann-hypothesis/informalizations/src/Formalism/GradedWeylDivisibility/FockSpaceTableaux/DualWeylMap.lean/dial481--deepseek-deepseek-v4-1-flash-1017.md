---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylMap.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is that the dual Weyl property is stable under arbitrary change of coefficients between commutative rings. More precisely, let \(R\) and \(S\) be commutative rings, let \(\varphi:R\to S\) be a ring homomorphism, let \(r,n\) be natural numbers, and let \(\nu=(\nu_1,\ldots,\nu_n)\in\mathbb N^n\). Write \(R[x_{ab}:1\le a\le r,\ 1\le b\le n]\) for the polynomial ring in \(rn\) variables, and let \(\varphi_*\) be the coefficientwise map induced by \(\varphi\), fixing every variable. The dual Weyl module over \(R\) determined by \(r,n,\nu\) consists of polynomials that are weighted homogeneous of column weight \(\nu\) (every monomial with nonzero coefficient has total degree \(\nu_b\) in column \(b\) for each \(b\)) and satisfy the formal column-addition equations \(\operatorname{colAddGen}_{l,j}(f)=\operatorname{rename}(f)\) for all \(l<j\), where \(\operatorname{colAddGen}_{l,j}\) sends \(x_{a,j}\mapsto x_{a,j}+u x_{a,l}\) (with an adjoined indeterminate \(u\)) and leaves other variables unchanged, while \(\operatorname{rename}\) is the inclusion into the polynomial ring with \(u\) adjoined. The theorem states that every polynomial over \(R\) belonging to the dual Weyl module determined by \(r,n,\nu\) is sent by \(\varphi_*\) into the corresponding dual Weyl module over \(S\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylModuleMap -->
**Theorem 1 (Base change preserves dual Weyl membership).** Let \(R\) and \(S\) be commutative rings, let \(\varphi:R\to S\) be a ring homomorphism, let \(r,n\) be natural numbers, let \(\nu=(\nu_1,\ldots,\nu_n)\in\mathbb N^n\), and let \(f\in R[x_{ab}:1\le a\le r,\ 1\le b\le n]\). If \(f\) belongs to the dual Weyl subset over \(R\) determined by \(r,n,\nu\), then \(\varphi_*(f)\) belongs to the dual Weyl subset over \(S\) determined by \(r,n,\nu\).

*Proof.* By the membership characterization of the dual Weyl module, \(f\) belongs to the dual Weyl module over \(R\) if and only if \(f\) is weighted homogeneous of column weight \(\nu\) and satisfies \(\operatorname{colAddGen}_{l,j}(f)=\operatorname{rename}(f)\) for all \(l<j\). Weighted homogeneity passes from \(f\) to \(\varphi_*(f)\) because \(\varphi_*\) acts coefficientwise and sends \(0\) to \(0\).

For the column-addition equations, fix column indices \(l<j\). The coefficientwise map \(\varphi_*\) commutes with \(\operatorname{colAddGen}_{l,j}\) and with \(\operatorname{rename}\). Hence
\[
\operatorname{colAddGen}_{l,j}(\varphi_*(f))
= \varphi_*(\operatorname{colAddGen}_{l,j}(f))
= \varphi_*(\operatorname{rename}(f))
= \operatorname{rename}(\varphi_*(f)).
\]
Thus \(\varphi_*(f)\) satisfies all required column-addition equations over \(S\).

Therefore \(\varphi_*(f)\) satisfies both defining conditions and lies in the dual Weyl module over \(S\). The commutative-ring structures allow the polynomial rings and the coefficient-change homomorphism to be formed, and the ring-homomorphism property of \(\varphi\) ensures compatibility with the polynomial operations. ∎
