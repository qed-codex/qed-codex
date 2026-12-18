---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LDrowLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies the action of a matrix on a multivariate polynomial ring whose variables are indexed by pairs consisting of a row index and a column index. The central idea is that a diagonal matrix acts by independently scaling each row of variables, so the action preserves each monomial’s exponent vector and multiplies its coefficient by a product of powers determined by the row sums of that exponent vector. The main results are the diagonal-action formula, the action on monomials, the resulting coefficient formula, the identification of row degrees with a natural weight, and the fact that the identity matrix acts as the identity algebra endomorphism.

Let \(R\) be a commutative ring, and let \(k,n\) be natural numbers. Consider the polynomial ring \(R[X]\) in variables \(X_{i,s}\), where \(i\in\{1,\dots,k\}\) and \(s\in\{1,\dots,n\}\). For a \(k\times k\) matrix \(G=(g_{i,j})\) over \(R\), define the row action \(\Phi_G\) to be the \(R\)-algebra endomorphism of \(R[X]\) determined on generators by
\[
\Phi_G(X_{i,s})=\sum_{j=1}^{k} g_{i,j}X_{j,s}.
\]
For a finitely supported exponent vector \(u=(u_{i,s})\), define the row degree of row \(i\) by
\[
d_i(u)=\sum_{s=1}^{n} u_{i,s}.
\]
Also let \(\eta_i\in\mathbb N^k\) be the standard row vector with \((\eta_i)_j=1\) when \(j=i\) and \(0\) otherwise, and define the row-weight map by \(\omega(i,s)=\eta_i\).

<!-- lean: Formalism.GradedWeylDivisibility.ldrow_rowAct_diag_eq -->
**Lemma 1 (Diagonal row action).** Let \(t=(t_1,\dots,t_k)\in R^k\), and let \(D_t\) be the diagonal matrix with diagonal entries \(t_i\). Then \(\Phi_{D_t}\) is the \(R\)-algebra endomorphism sending each generator \(X_{i,s}\) to \(t_iX_{i,s}\).

*Proof.* For the diagonal matrix \(D_t\), the \((i,j)\)-entry is \(t_i\) when \(j=i\) and \(0\) otherwise. Hence the defining formula for the row action gives
\[
\Phi_{D_t}(X_{i,s})=\sum_{j=1}^{k}(D_t)_{i,j}X_{j,s}=t_iX_{i,s}.
\]
Because \(R\) is commutative, the row action is an \(R\)-algebra endomorphism, and an \(R\)-algebra endomorphism of a polynomial ring is determined by its values on the generators. Therefore the two maps agree on all of \(R[X]\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldrow_prod_rowDeg -->
**Lemma 2 (Product grouped by rows).** For every \(t=(t_1,\dots,t_k)\in R^k\) and every exponent vector \(u\),
\[
\prod_{i,s} t_i^{\,u_{i,s}}=\prod_{i=1}^{k} t_i^{\,d_i(u)}.
\]

*Proof.* Regroup the finite product over all pairs \((i,s)\) according to the first index:
\[
\prod_{i,s} t_i^{\,u_{i,s}}
=\prod_{i=1}^{k}\prod_{s=1}^{n} t_i^{\,u_{i,s}}.
\]
For each fixed \(i\), the repeated exponent law in the commutative ring \(R\) gives
\[
\prod_{s=1}^{n} t_i^{\,u_{i,s}}
=t_i^{\,\sum_{s=1}^{n}u_{i,s}}
=t_i^{\,d_i(u)}.
\]
Commutativity of \(R\) is used precisely to rearrange and combine the scalar factors. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldrow_aeval_monomial -->
**Lemma 3 (Action on monomials).** Let \(c\in R\) and let \(u\) be an exponent vector. Under the diagonal row action,
\[
\Phi_{D_t}\!\left(cX^u\right)
=c\left(\prod_{i=1}^{k}t_i^{\,d_i(u)}\right)X^u.
\]

*Proof.* By Lemma 1, the diagonal action sends \(X_{i,s}\) to \(t_iX_{i,s}\). Since it is an \(R\)-algebra homomorphism, it sends the scalar \(c\) to \(c\) and therefore
\[
\Phi_{D_t}(cX^u)
=c\prod_{i,s}(t_iX_{i,s})^{u_{i,s}}
=c\left(\prod_{i,s}t_i^{\,u_{i,s}}\right)X^u.
\]
By Lemma 2, the scalar product equals \(\prod_{i=1}^{k}t_i^{\,d_i(u)}\). Thus the exponent vector \(u\) is unchanged and the coefficient is multiplied by that product. Commutativity of \(R\) allows the scalar factors to be collected in front of the monomial. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldrow_coeff_rowAct_diag -->
**Lemma 4 (Coefficient formula for diagonal action).** For every polynomial \(f\in R[X]\), every exponent vector \(m\), and every \(t=(t_1,\dots,t_k)\in R^k\),
\[
[X^m]\Phi_{D_t}(f)
=\bigl([X^m]f\bigr)\prod_{i=1}^{k}t_i^{\,d_i(m)}.
\]

*Proof.* Write \(f\) as a finite sum of monomials. By Lemma 3, the diagonal action sends a monomial \(cX^u\) to a scalar multiple of \(X^u\), so it never changes the exponent vector. Hence a monomial with exponent \(u\) contributes to the coefficient of \(X^m\) only when \(u=m\), and in that case its contribution is \(c\prod_{i=1}^{k}t_i^{\,d_i(m)}\). Summing these contributions over the monomial expansion of \(f\) gives the stated formula. The sum is finite, and \(R\)-linearity is available because \(R\) is commutative. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldrow_weight_rowW -->
**Lemma 5 (Row degree as a weight).** For every exponent vector \(m\) and every row index \(a\),
\[
\sum_{i,s} m_{i,s}\,(\omega(i,s))_a=d_a(m).
\]

*Proof.* By definition \(\omega(i,s)=\eta_i\), and the \(a\)-th coordinate of \(\eta_i\) is \(1\) when \(i=a\) and \(0\) otherwise. Thus in the sum over all pairs \((i,s)\), only the terms with \(i=a\) survive. The remaining sum is
\[
\sum_{s=1}^{n} m_{a,s}=d_a(m).
\]
No ring structure is used here; this is a purely combinatorial identity of finite sums. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.ldrow_rowAct_one -->
**Lemma 6 (Identity matrix).** Let \(I_k\) be the \(k\times k\) identity matrix. Then the row action \(\Phi_{I_k}\) is the identity \(R\)-algebra endomorphism of \(R[X]\).

*Proof.* On a generator \(X_{i,s}\), the defining formula gives
\[
\Phi_{I_k}(X_{i,s})
=\sum_{j=1}^{k}\delta_{i,j}X_{j,s}
=X_{i,s},
\]
where \(\delta_{i,j}\) is \(1\) when \(i=j\) and \(0\) otherwise. Since an \(R\)-algebra endomorphism of a polynomial ring is determined by its values on generators, \(\Phi_{I_k}\) is the identity on all of \(R[X]\). Commutativity of \(R\) is used to regard both maps as \(R\)-algebra endomorphisms. \(\square\)
