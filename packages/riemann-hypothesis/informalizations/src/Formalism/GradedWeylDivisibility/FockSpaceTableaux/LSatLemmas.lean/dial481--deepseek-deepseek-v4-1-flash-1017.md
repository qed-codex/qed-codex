---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LSatLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes three foundational facts for a graded Weyl-type space over a commutative ring. The main result is a membership criterion: the dual Weyl space consists exactly of those polynomials that are weighted homogeneous of a prescribed column degree and, in addition, are unchanged by every column-addition substitution. The other two results show that these constructions behave naturally under change of coefficient ring: column-addition substitutions commute with coefficient extension, and weighted homogeneity is preserved by coefficient extension.

## Notation and constructions

Let \(A\) be a commutative ring. For integers \(r,n\ge 0\), let \(I_r=\{1,\dots,r\}\) and let \(J_n=\{1,\dots,n\}\) carry its natural order. Write \(A[X]\) for the polynomial ring in the variables \(X_{i,j}\) with \(i\in I_r\) and \(j\in J_n\).

For \(j\in J_n\), let \(\varepsilon_j\in\mathbb N^{J_n}\) be the standard basis vector at \(j\). The column weight of the variable \(X_{i,j}\) is \(\varepsilon_j\). Thus, for a degree vector \(\nu:J_n\to\mathbb N\), a polynomial
\[
f=\sum_{\alpha} c_\alpha X^\alpha\in A[X]
\]
is weighted homogeneous of column degree \(\nu\) precisely when every finitely supported exponent vector \(\alpha:I_r\times J_n\to\mathbb N\) with \(c_\alpha\ne0\) satisfies
\[
\sum_{i\in I_r}\alpha_{i,j}=\nu_j
\]
for every \(j\in J_n\). Equivalently, the weighted degree of \(\alpha\) with respect to the column weights is \(\nu\). Denote the \(A\)-submodule of such polynomials by \(\mathcal H_{A,r,n}(\nu)\).

For \(l,j\in J_n\), introduce an auxiliary variable \(T\) and renamed variables \(Y_{i,k}\) with \(i\in I_r\) and \(k\in J_n\). Define the \(A\)-algebra homomorphism
\[
C^A_{l,j}:A[X]\longrightarrow A[T,Y]
\]
by
\[
C^A_{l,j}(X_{i,k})=
\begin{cases}
Y_{i,j}+T\,Y_{i,l}, & k=j,\\
Y_{i,k}, & k\ne j.
\end{cases}
\]
Let \(\rho:A[X]\to A[T,Y]\) be the \(A\)-algebra homomorphism sending each \(X_{i,k}\) to \(Y_{i,k}\). The dual Weyl space is
\[
\mathcal W_{A,r,n}(\nu)
=
\mathcal H_{A,r,n}(\nu)
\cap
\bigcap_{\substack{l,j\in J_n\\ l<j}}
\ker\bigl(C^A_{l,j}-\rho\bigr).
\]

For a ring homomorphism \(\varphi:A\to B\), write \(\varphi_*\) for the induced map on polynomial rings: it fixes every variable and applies \(\varphi\) to coefficients. More generally, for a set \(\sigma\), an additive commutative monoid \(M\), a weight function \(w:\sigma\to M\), and \(m\in M\), a polynomial \(f=\sum_d c_d X^d\in A[X_\sigma]\) is weighted homogeneous of weight \(m\) if every finitely supported exponent vector \(d:\sigma\to\mathbb N\) with \(c_d\ne0\) has weighted degree
\[
\sum_{s\in\sigma} d_s w(s)=m.
\]

<!-- lean: Formalism.GradedWeylDivisibility.lsat_mem_dualWeyl -->
**Theorem 1 (Membership criterion for the dual Weyl space).** Let \(A\) be a commutative ring, let \(r,n\ge0\), let \(\nu:J_n\to\mathbb N\), and let \(f\in A[X]\). Then \(f\in\mathcal W_{A,r,n}(\nu)\) if and only if \(f\) is weighted homogeneous of column degree \(\nu\) and, for every pair \(l<j\) in \(J_n\),
\[
C^A_{l,j}(f)=\rho(f).
\]

**Proof.** By definition, \(\mathcal W_{A,r,n}(\nu)\) is the intersection of the weighted-homogeneous submodule \(\mathcal H_{A,r,n}(\nu)\) with the common kernel of the linear maps \(C^A_{l,j}-\rho\). Membership in this intersection is equivalent to membership in each factor. Membership in \(\mathcal H_{A,r,n}(\nu)\) is exactly weighted homogeneity of column degree \(\nu\). Membership in \(\ker(C^A_{l,j}-\rho)\) is exactly the equality \(C^A_{l,j}(f)=\rho(f)\). The commutative-ring hypothesis is used to form the polynomial rings \(A[X]\) and \(A[T,Y]\) and the displayed algebra homomorphisms. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lsat_map_colAddGen -->
**Lemma 2 (Compatibility of column addition with coefficient change).** Let \(A\) and \(B\) be commutative rings, let \(\varphi:A\to B\) be a ring homomorphism, let \(r,n\ge0\), let \(l,j\in J_n\), and let \(f\in A[X]\). Then
\[
\varphi_*\bigl(C^A_{l,j}(f)\bigr)
=
C^B_{l,j}\bigl(\varphi_*(f)\bigr),
\]
where on the left \(\varphi_*\) is taken on the polynomial ring \(A[T,Y]\).

**Proof.** Both sides are ring homomorphisms in \(f\), so it suffices to check constants and variables. For a constant \(a\in A\), both sides are the constant \(\varphi(a)\); this uses that \(\varphi\) preserves \(1\) and that the substitutions fix constants. For a variable \(X_{i,k}\), if \(k=j\), then both sides equal \(Y_{i,j}+T\,Y_{i,l}\), using \(\varphi(1)=1\); if \(k\ne j\), then both sides equal \(Y_{i,k}\). Additivity and multiplicativity follow from the induction hypothesis and from the fact that coefficient extension and substitution are ring homomorphisms. The commutative-ring hypotheses on \(A\) and \(B\) are used to form the polynomial rings and their algebra structures. \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.lsat_isWH_map -->
**Lemma 3 (Coefficient change preserves weighted homogeneity).** Let \(A\) and \(B\) be commutative rings, let \(\varphi:A\to B\) be a ring homomorphism, let \(\sigma\) be a set, let \(M\) be an additive commutative monoid, let \(w:\sigma\to M\), let \(m\in M\), and let \(f\in A[X_\sigma]\). If \(f\) is weighted homogeneous of weight \(m\) with respect to \(w\), then \(\varphi_*(f)\in B[X_\sigma]\) is also weighted homogeneous of weight \(m\) with respect to \(w\).

**Proof.** Write \(f=\sum_d c_d X^d\), so that
\[
\varphi_*(f)=\sum_d \varphi(c_d)X^d.
\]
Suppose \(d\) is an exponent vector with \(\varphi(c_d)\ne0\). Since \(\varphi(0)=0\), this implies \(c_d\ne0\). By the weighted-homogeneity hypothesis for \(f\), the weighted degree \(\sum_{s\in\sigma}d_s w(s)\) equals \(m\). Therefore every nonzero coefficient of \(\varphi_*(f)\) occurs at an exponent vector of weighted degree \(m\), which is exactly weighted homogeneity of \(\varphi_*(f)\) of weight \(m\). The additive commutative monoid structure on \(M\) is used to define weighted degree, and the commutative-ring hypotheses on \(A\) and \(B\) are used to form the polynomial rings and the coefficient extension. \(\square\)
