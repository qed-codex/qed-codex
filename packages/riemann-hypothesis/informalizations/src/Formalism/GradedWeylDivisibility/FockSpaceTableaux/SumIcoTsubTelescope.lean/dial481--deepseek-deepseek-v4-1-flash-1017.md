---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/SumIcoTsubTelescope.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module establishes a telescoping identity for nonincreasing sequences of natural numbers, uses it to prove a decomposition identity for a nonincreasing weight vector, verifies that leading principal minors lie in the dual Weyl submodule with the corresponding initial weight, and concludes that the highest-weight polynomial lies in the dual Weyl submodule with the prescribed weight. The central idea is that the step functions giving the initial weights telescope along columns, so the product of powers of the leading minors has exactly the desired column weight.

<!-- lean: Formalism.GradedWeylDivisibility.sum_Ico_tsub_telescope -->
**Lemma 1 (Telescoping identity).** Let \(a:\mathbb N\to\mathbb N\) be a nonincreasing sequence, meaning \(a_{i+1}\le a_i\) for every \(i\). Let \(M\in\mathbb N\), and suppose \(a_i=0\) whenever \(i\ge M\). Then for all natural numbers \(d\) and \(k\) with \(M-k=d\), where the subtraction is truncated,
\[
\sum_{i=k}^{M-1} (a_i-a_{i+1})=a_k.
\]
Here the sum is over all integers \(i\) with \(k\le i<M\); if \(k\ge M\), it is empty.

*Proof.* Induct on \(d=M-k\). If \(d=0\), then \(M\le k\), so the interval of summation is empty. The vanishing hypothesis gives \(a_k=0\). For the inductive step, write \(M-k=d+1\), so \(k<M\). Splitting off the first term gives
\[
\sum_{i=k}^{M-1}(a_i-a_{i+1})
=(a_k-a_{k+1})+\sum_{i=k+1}^{M-1}(a_i-a_{i+1}).
\]
Since \(M-(k+1)=d\), the induction hypothesis applies to the second sum and gives \(a_{k+1}\). Because \(a_{k+1}\le a_k\), the total is \(a_k\). \(\square\)

<!-- lean: Formalism.GradedWeylDivisibility.extNu -->
**Definition 2 (Zero extension of a weight).** For \(m\in\mathbb N\) and a function \(\nu:\{0,\ldots,m-1\}\to\mathbb N\), define its zero extension \(\widetilde\nu:\mathbb N\to\mathbb N\) by
\[
\widetilde\nu(k)=
\begin{cases}
\nu(k), & k<m,\\
0, & k\ge m.
\end{cases}
\]

Before the next theorem, recall two auxiliary weight constructions. For \(c\in\mathbb N\), let \(W_c:\{0,\ldots,m-1\}\to\mathbb N\) be the step function
\[
W_c(t)=
\begin{cases}
1, & t<c,\\
0, & t\ge c.
\end{cases}
\]
Thus \(W_c\) is the initial weight vector with ones in the first \(c\) columns and zeros afterward. Also, for a weight vector \(\nu\) on \(\{0,\ldots,m-1\}\), let \(\nu^+\) be the shifted weight
\[
\nu^+_s=
\begin{cases}
\nu_{s+1}, & s+1<m,\\
0, & s=m-1.
\end{cases}
\]

<!-- lean: Formalism.GradedWeylDivisibility.hw_weight_eq -->
**Theorem 3 (Weight decomposition identity).** Let \(\nu:\{0,\ldots,m-1\}\to\mathbb N\) be nonincreasing, meaning \(\nu_j\le \nu_i\) whenever \(i\le j\). Then, as functions on \(\{0,\ldots,m-1\}\),
\[
\sum_{s=0}^{m-1} (\nu_s-\nu^+_s)\,W_{s+1}=\nu.
\]
The scalar multiplication is pointwise.

*Proof.* Let \(t\in\{0,\ldots,m-1\}\). Evaluating the left-hand side at \(t\), the \(s\)-th summand vanishes unless \(W_{s+1}(t)=1\), which happens exactly when \(t<s+1\), i.e. \(t\le s\). Hence
\[
\left(\sum_{s=0}^{m-1} (\nu_s-\nu^+_s)W_{s+1}\right)(t)
=
\sum_{s=t}^{m-1} (\widetilde\nu(s)-\widetilde\nu(s+1)).
\]
The sequence \(\widetilde\nu\) is nonincreasing because \(\nu\) is nonincreasing and because it is zero from index \(m\) onward. Applying Lemma 1 with \(a=\widetilde\nu\), endpoint \(M=m\), and \(k=t\), the last sum equals \(\widetilde\nu(t)=\nu_t\). Thus the two functions agree at every \(t\). \(\square\)

Now let \(R\) be a commutative ring. For natural numbers \(r\) and \(m\), consider the polynomial ring \(R[X_{p,q}]\) in variables \(X_{p,q}\) indexed by \(0\le p<r\) and \(0\le q<m\). A monomial has column degree \(\nu_q\) in column \(q\) if the sum of its exponents on variables in that column is \(\nu_q\). A polynomial is column-weighted homogeneous of weight \(\nu\) if every monomial has these column degrees. For \(0\le l<j<m\), let \(\Phi_{l,j}:R[X_{p,q}]\to R[X_{p,q},t]\) be the \(R\)-algebra homomorphism sending \(X_{p,j}\mapsto X_{p,j}+t X_{p,l}\) and \(X_{p,q}\mapsto X_{p,q}\) for \(q\ne j\), and let \(\rho:R[X_{p,q}]\to R[X_{p,q},t]\) be the canonical inclusion. Let \(D_{r,m}(\nu)\) be the dual Weyl submodule with column weight \(\nu\): it is the \(R\)-submodule of \(R[X_{p,q}]\) consisting of polynomials of column weight \(\nu\) that satisfy the column-addition invariance condition \(\Phi_{l,j}(f)=\rho(f)\) for all \(0\le l<j<m\). It is closed under finite products, with weights adding, and under powers, with weights multiplied by the exponent.

For \(c\le r\) and \(c\le m\), let \(L_c\) be the determinant of the \(c\times c\) submatrix formed by the first \(c\) rows and first \(c\) columns of the matrix \((X_{p,q})\). Thus \(L_c\) is the leading principal minor of size \(c\). Its column weight is \(W_c\), since each of the first \(c\) columns occurs once and all later columns do not occur.

<!-- lean: Formalism.GradedWeylDivisibility.lpMinor_mem -->
**Theorem 4 (Leading minors lie in dual Weyl modules).** Let \(R\) be a commutative ring, let \(r,m\in\mathbb N\), and let \(c\in\mathbb N\) with \(c\le r\) and \(c\le m\). Then
\[
L_c\in D_{r,m}(W_c).
\]
*Proof.* The determinant \(L_c\) is exactly the initial \(c\times c\) minor of the \(r\times m\) matrix of variables. The imported initial-minor membership theorem states that every such initial minor lies in the dual Weyl submodule with weight given by the first \(c\) columns, namely \(W_c\). The hypotheses \(c\le r\) and \(c\le m\) ensure that the required rows and columns exist. \(\square\)

For a nonincreasing weight \(\nu:\{0,\ldots,m-1\}\to\mathbb N\), set
\[
e_s=\nu_s-\nu^+_s.
\]
The distinguished highest-weight polynomial is
\[
H=\prod_{s=0}^{m-1} L_{s+1}^{e_s}.
\]
The highest-weight membership proposition asserts that, for every commutative ring \(R\), every \(r,m\in\mathbb N\) with \(m\le r\), and every nonincreasing weight \(\nu:\{0,\ldots,m-1\}\to\mathbb N\), this polynomial \(H\) lies in \(D_{r,m}(\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.highestWeightVectorMem -->
**Theorem 5 (Highest-weight vector membership).** The highest-weight membership proposition holds. That is, for every commutative ring \(R\), all \(r,m\in\mathbb N\) with \(m\le r\), and every nonincreasing \(\nu:\{0,\ldots,m-1\}\to\mathbb N\),
\[
H=\prod_{s=0}^{m-1} L_{s+1}^{e_s}\in D_{r,m}(\nu).
\]

*Proof.* For each \(s\in\{0,\ldots,m-1\}\), the size \(s+1\) satisfies \(s+1\le m\le r\). By Theorem 4,
\[
L_{s+1}\in D_{r,m}(W_{s+1}).
\]
Closure under powers gives
\[
L_{s+1}^{e_s}\in D_{r,m}(e_s W_{s+1}).
\]
Closure under finite products, with weights adding, then gives
\[
H\in D_{r,m}\left(\sum_{s=0}^{m-1} e_s W_{s+1}\right).
\]
By Theorem 3, the weight vector \(\sum_{s=0}^{m-1} e_s W_{s+1}\) is exactly \(\nu\). Hence \(H\in D_{r,m}(\nu)\), as required. The hypothesis \(m\le r\) was used to ensure that every minor \(L_{s+1}\) is defined, and the nonincreasing hypothesis on \(\nu\) was used in Theorem 3. \(\square\)
