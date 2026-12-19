---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LDbasisLemmas.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The results establish a row-grading on polynomials in variables indexed by row-column pairs, prove that initial minors and their products (bideterminants) are weighted homogeneous for this grading, and compute the row weight of the bideterminant exponent vector. They also prove a general leading-term criterion for linear independence of polynomials. The central idea is that a variable \(x_{a,b}\) carries only the row label \(a\), so determinant expansion by permutations preserves the total row weight, while taking products adds row weights.


**Leading-term criterion for linear independence.** Let \(A\) be a commutative ring, let \(\Sigma\) be a set of variables, and let \((f_i)_{i\in\Lambda}\) be a family in the multivariable polynomial ring \(A[x_\Sigma]\). Fix a monomial order on exponent vectors. Write \(\lambda_i\) for the leading exponent of \(f_i\) and \(c_i\) for its leading coefficient. If the map \(i\mapsto \lambda_i\) is injective and \(c_i=1\) for every \(i\), then the family \((f_i)\) is linearly independent over \(A\).

Indeed, suppose a finite linear relation \(\sum_{i\in S} a_i f_i=0\) has some nonzero coefficient. Choose \(j\in S\) with \(a_j\neq 0\) such that \(\lambda_j\) is maximal, under the monomial order, among the leading exponents of those \(f_i\) whose coefficients \(a_i\) are nonzero. Since the leading exponents are distinct, for every other \(i\in S\) with \(a_i\neq 0\) we have \(\lambda_i<\lambda_j\). Hence for every \(i\in S\) with \(i\neq j\), the coefficient of the monomial \(X^{\lambda_j}\) in \(a_i f_i\) is zero (trivially if \(a_i=0\), and because the coefficient of \(X^{\lambda_j}\) in \(f_i\) vanishes when \(a_i\neq 0\)), while the coefficient of \(X^{\lambda_j}\) in \(f_j\) is its leading coefficient, namely \(1\). Taking the coefficient of \(X^{\lambda_j}\) in the linear relation gives \(a_j=0\), a contradiction. Thus every coefficient in the relation is zero. The commutative-ring structure supplies the scalar multiplication, injectivity gives the strict inequality of leading exponents, and monicity gives the coefficient \(1\).

Now let \(A\) be a commutative ring and fix natural numbers \(r,n\). Consider variables \(x_{a,b}\) indexed by \(a\in[r]\) and \(b\in[n]\), where \([m]\) denotes an \(m\)-element index set. Let \(\mathbf e_a\) be the standard basis vector in \(\mathbb N^r\). Define the row weight of a variable by
\[
\operatorname{wt}(x_{a,b})=\mathbf e_a.
\]
For an exponent vector \(m=(m_{a,b})\), set
\[
\operatorname{wt}(m)=\sum_{a,b} m_{a,b}\mathbf e_a.
\]
A polynomial is weighted homogeneous of row degree \(\delta\in\mathbb N^r\) if every monomial with nonzero coefficient has row weight \(\delta\).

**Lemma (permutation reindexing).** Let \(s\) be a natural number, let \(\psi:[s]\to[r]\) be any map, and let \(\pi\) be a permutation of \([s]\). Then
\[
\sum_{q\in[s]}\mathbf e_{\psi(\pi(q))}
=
\sum_{p\in[s]}\mathbf e_{\psi(p)}.
\]
This is just reindexing the finite sum by the permutation \(\pi\).

**Theorem (initial minors).** Let \(s\le n\), and let \(\phi:[s]\to[r]\). Let \(M_\phi\) be the determinant of the \(s\times s\) matrix whose \((p,q)\)-entry is \(x_{\phi(p),q}\), where \(q\in[s]\) is regarded as a column of the full \(n\)-column index set using \(s\le n\). Then \(M_\phi\) is weighted homogeneous of row degree
\[
\delta_\phi=\sum_{p\in[s]}\mathbf e_{\phi(p)}.
\]
In the determinant expansion,
\[
M_\phi
=
\sum_{\pi\in S_s}
\operatorname{sgn}(\pi)
\prod_{p\in[s]} x_{\phi(\pi(p)),p}.
\]
The monomial in the summand indexed by \(\pi\) has row weight
\[
\sum_{p\in[s]}\mathbf e_{\phi(\pi(p))},
\]
which equals \(\delta_\phi\) by the permutation-reindexing lemma. Multiplication by the sign \(\pm1\) does not change weighted homogeneity, and a finite sum of polynomials homogeneous of the same degree \(\delta_\phi\) is again homogeneous of degree \(\delta_\phi\). The hypothesis \(s\le n\) is used only to identify the first \(s\) columns with columns of the full index set.

**Theorem (bideterminants).** Let \(K\) be a natural number. For each \(k\in[K]\), let \(s_k\le n\) and let \(\phi_k:[s_k]\to[r]\). Let \(M_{\phi_k}^{(s_k)}\) be the initial minor of size \(s_k\) determined by \(\phi_k\). Define the bideterminant
\[
B=\prod_{k\in[K]} M_{\phi_k}^{(s_k)},
\]
with the empty product interpreted as \(1\). Then \(B\) is weighted homogeneous of row degree
\[
\Delta
=
\sum_{k\in[K]}\sum_{p\in[s_k]} \mathbf e_{\phi_k(p)}.
\]
By the initial-minor theorem, the factor \(M_{\phi_k}^{(s_k)}\) is homogeneous of row degree \(\sum_{p\in[s_k]}\mathbf e_{\phi_k(p)}\). The product of weighted homogeneous polynomials is weighted homogeneous, with degrees adding: the weight of a product of monomials is the sum of their weights. Summing these factor degrees over \(k\in[K]\) gives \(\Delta\). The bounds \(s_k\le n\) ensure that each initial minor is defined; repeated row labels contribute with multiplicity.

**Theorem (row weight of the bideterminant exponent vector).** With the same data, define the exponent vector
\[
E=\sum_{k\in[K]}\sum_{p\in[s_k]} \varepsilon_{\phi_k(p),p},
\]
where \(\varepsilon_{a,b}\) denotes the exponent vector having coefficient \(1\) at \((a,b)\) and \(0\) elsewhere, and where the second coordinate \(p\) is identified with a column of \([n]\) using \(s_k\le n\). Repeated pairs accumulate coefficients. Then
\[
\operatorname{wt}(E)
=
\sum_{k\in[K]}\sum_{p\in[s_k]} \mathbf e_{\phi_k(p)}
=
\Delta.
\]
Indeed, row weight is additive over sums of exponent vectors, and a single exponent vector \(\varepsilon_{a,b}\) has row weight \(\mathbf e_a\). Summing over all \(k\) and \(p\) therefore gives exactly the displayed sum. The inequalities \(s_k\le n\) are used to place each \(p\) into the full column set. Thus the exponent vector \(E\) of the bideterminant \(B\) has row weight equal to the weighted degree \(\Delta\) of \(B\).
