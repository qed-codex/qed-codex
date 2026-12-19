---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/NablaLDiag.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result establishes the diagonal weighted form of a basis property for a family of polynomials after row action by an invertible matrix. The central idea is to absorb the diagonal matrix into the given matrix, apply the non-diagonal basis property to the product, and use the two structural facts about row action—multiplicativity and diagonal scaling—to rewrite the resulting family as the desired scalar multiple. No external source is named in the module.

Let \(S\) be a commutative ring, let \(k,n\) be natural numbers, and consider the polynomial ring in variables \(x_{r,c}\) with \(1\le r\le k\) and \(1\le c\le n\). For a matrix \(M=(m_{rs})\in M_k(S)\), let \(\rho_M\) be the \(S\)-algebra endomorphism determined by
\[
\rho_M(x_{r,c})=\sum_{s=1}^k m_{rs}x_{s,c}.
\]
Thus \(\rho_M\) is the row action by \(M\). For a vector \(\lambda=(\lambda_1,\dots,\lambda_k)\in\mathbb N^k\), a polynomial is row-weighted homogeneous of weight \(\lambda\) if each monomial has total degree \(\lambda_r\) in the variables \(x_{r,1},\dots,x_{r,n}\) for every \(r\). For \(u=(u_1,\dots,u_k)\in S^k\), write \(\Delta_u=\operatorname{diag}(u_1,\dots,u_k)\) for the corresponding diagonal matrix.

The theorem uses three hypotheses. First, row action is contravariantly multiplicative: for every commutative ring \(S\), all \(k,n\), and all \(M,N\in M_k(S)\),
\[
\rho_M\circ \rho_N=\rho_{N M}.
\]
Second, diagonal row action scales row-weighted homogeneous polynomials: for every commutative ring \(S\), every \(u\in S^k\), every \(\lambda\in\mathbb N^k\), and every row-weighted homogeneous \(f\) of weight \(\lambda\),
\[
\rho_{\Delta_u}(f)=\left(\prod_{r=1}^k u_r^{\lambda_r}\right)f.
\]
Third, for a commutative domain \(R\), field \(K\), injective algebra homomorphism \(\alpha:R\to K\), natural numbers \(k,n\), and vector \(\nu\in\mathbb N^n\), a polynomial in \(R[x_{r,c}]\) is weighted homogeneous of column degree \(\nu\) if each monomial occurring with nonzero coefficient has total degree \(\nu_c\) in the variables \(x_{1,c},\dots,x_{k,c}\) for every \(c\in\{1,\dots,n\}\). Adjoining one extra variable \(z\), let \(\iota:R[x_{r,c}]\to R[x_{r,c},z]\) be the inclusion fixing each \(x_{r,c}\), and for \(1\le l,j\le n\) let \(C_{l,j}:R[x_{r,c}]\to R[x_{r,c},z]\) be the \(R\)-algebra homomorphism sending \(x_{r,j}\mapsto x_{r,j}+z\,x_{r,l}\) and \(x_{r,c}\mapsto x_{r,c}\) for \(c\ne j\). Define the dual Weyl submodule \(D_R(\nu)\subseteq R[x_{r,c}]\) to be the \(R\)-submodule of all polynomials that are weighted homogeneous of column degree \(\nu\) and satisfy \(C_{l,j}(f)=\iota(f)\) for all \(1\le l<j\le n\). A weight basis \(b=(b_i)_{i\in I}\) in \(R[x_{r,c}]\) with row weights \(\mu_i\in\mathbb N^k\) is an \(R\)-linearly independent family spanning \(D_R(\nu)\) such that each \(b_i\) is row-weighted homogeneous of weight \(\mu_i\). Let \(\alpha_*:R[x_{r,c}]\to K[x_{r,c}]\) be the ring homomorphism applying \(\alpha\) to each coefficient. For \(C\in M_k(K)\), let \(\mathcal N_C=\{F\in K[x_{r,c}] : \rho_C(F)\in\alpha_*(D_R(\nu))\}\), where \(\alpha_*(D_R(\nu))\) denotes the image of \(D_R(\nu)\) under \(\alpha_*\) (an \(R\)-submodule of \(K[x_{r,c}]\), not its \(K\)-span). The third hypothesis states that whenever \(C\in M_k(K)\) has nonzero determinant, the family
\[
\left(\rho_{C^{-1}}(\alpha_*(b_i))\right)_{i\in I}
\]
is \(R\)-linearly independent and spans \(\mathcal N_C\) as an \(R\)-submodule of \(K[x_{r,c}]\).

<!-- lean: Formalism.GradedWeylDivisibility.nablaLDiag_of -->
**Theorem 1 (Diagonal rescaling of the transformed weight basis).** Assume the three hypotheses above. Let \(R\) be a commutative domain, \(K\) a field, and \(\alpha:R\to K\) an injective algebra homomorphism. Let \(k,n\) be natural numbers, let \(\nu\in\mathbb N^n\), let \(I\) be an index set, let \(b=(b_i)_{i\in I}\) be a weight basis in \(R[x_{r,c}]\) with row weights \(\mu_i\in\mathbb N^k\), let \(G\in M_k(K)\) have nonzero determinant, and let \(t=(t_1,\dots,t_k)\in K^k\) satisfy \(t_r\ne0\) for every \(r\). Put
\[
\Delta_t=\operatorname{diag}(t_1,\dots,t_k),\qquad
\pi_i=\prod_{r=1}^k t_r^{\mu_i(r)}.
\]
Then the family
\[
\left(\pi_i^{-1}\,\rho_{G^{-1}}(\alpha_*(b_i))\right)_{i\in I}
\]
is \(R\)-linearly independent in \(K[x_{r,c}]\), and its \(R\)-span is the \(R\)-submodule \(\mathcal N_{G\Delta_t}\).

**Proof.** Since \(K\) is a field and each \(t_r\ne0\), the diagonal matrix \(\Delta_t\) is invertible, with inverse \(\Delta_t^{-1}=\Delta_{t^{-1}}\), where \(t^{-1}_r=t_r^{-1}\). Its determinant is \(\prod_r t_r\), which is nonzero, hence a unit in \(K\). Therefore
\[
\det(G\Delta_t)=\det(G)\det(\Delta_t)
\]
is nonzero, because \(\det(G)\) is nonzero by hypothesis and \(K\) is a field. Thus the third hypothesis applies to the matrix \(G\Delta_t\).

By contravariant multiplicativity of row action, applied to \(G^{-1}\) and \(\Delta_t^{-1}\), we have
\[
\rho_{(G\Delta_t)^{-1}}
=\rho_{\Delta_t^{-1}G^{-1}}
=\rho_{G^{-1}}\circ \rho_{\Delta_t^{-1}}.
\]
Now each \(b_i\) is row-weighted homogeneous of weight \(\mu_i\), and applying \(\alpha_*\) preserves row weights. Hence the diagonal scaling hypothesis, applied with \(u=t^{-1}\) and \(\lambda=\mu_i\), gives
\[
\rho_{\Delta_t^{-1}}(\alpha_*(b_i))
=\left(\prod_{r=1}^k (t_r^{-1})^{\mu_i(r)}\right)\alpha_*(b_i)
=\pi_i^{-1}\alpha_*(b_i).
\]
Applying the \(K\)-linear map \(\rho_{G^{-1}}\) yields
\[
\rho_{(G\Delta_t)^{-1}}(\alpha_*(b_i))
=\pi_i^{-1}\rho_{G^{-1}}(\alpha_*(b_i)).
\]
Finally, the third hypothesis applied to the matrix \(G\Delta_t\), whose determinant is nonzero, shows that the family
\[
\left(\rho_{(G\Delta_t)^{-1}}(\alpha_*(b_i))\right)_{i\in I}
\]
is \(R\)-linearly independent and spans \(\mathcal N_{G\Delta_t}\). Replacing each vector by the equal scalar multiple displayed above preserves both linear independence and the \(R\)-span. Therefore
\[
\left(\pi_i^{-1}\rho_{G^{-1}}(\alpha_*(b_i))\right)_{i\in I}
\]
is \(R\)-linearly independent and spans \(\mathcal N_{G\Delta_t}\), as required.
