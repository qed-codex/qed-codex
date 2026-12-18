---
module: "src/Formalism/GradedWeylDivisibility/StatementB.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module is a statement file: it defines a collection of mathematical propositions and supplies no proofs. Its central idea is to isolate row-division closure as a bridge between dual Weyl modules, highest-weight vectors, Weyl modules, and spans of bideterminants. The main statements concern the highest-weight line in a dual Weyl module, vanishing in the “tall” case, positivity and adjunction for a Fock pairing, equality of Weyl and dual Weyl modules over \(\mathbb Q\), equality of dual Weyl modules with bideterminant spans, and a rationality consequence over \(\mathbb Z\).

**Preliminaries and notation.** Fix natural numbers \(r,n\). Let \(R\) be a commutative ring, and write \(R[x_{i,j}]\) for the polynomial ring in variables indexed by pairs \((i,j)\in\{0,\ldots,r-1\}\times\{0,\ldots,n-1\}\). For row indices \(a,b\in\{0,\ldots,r-1\}\), let \(\Psi_{a,b}:R[x_{i,j}]\to R[x_{i,j}][T]\) be the \(R\)-algebra homomorphism into the polynomial ring in an auxiliary indeterminate \(T\) defined on variables by \(\Psi_{a,b}(x_{b,j})=x_{b,j}+T x_{a,j}\) for all \(j\) and \(\Psi_{a,b}(x_{i,j})=x_{i,j}\) for \(i\ne b\). For an integer \(q\ge 0\), the row-division operation \(D_{a,b,q}:R[x_{i,j}]\to R[x_{i,j}]\) sends \(f\) to the coefficient of \(T^q\) in \(\Psi_{a,b}(f)\).

The row weight of a variable \(x_{i,j}\) is the standard basis vector \(e_i^{(r)}\in\mathbb N^r\). For \(\mu\in\mathbb N^r\), the row-weighted homogeneous component \(\operatorname{rcomp}_\mu(f)\) is the sum of all terms of \(f\) whose total row weight is \(\mu\). The column weight of \(x_{i,j}\) is the standard basis vector \(e_j^{(n)}\in\mathbb N^n\); the column-weighted homogeneous part of weight \(\nu\) consists of polynomials all of whose monomials have total column weight \(\nu\). For column indices \(l,j\in\{0,\ldots,n-1\}\), let \(\Phi_{l,j}:R[x_{i,c}]\to R[x_{i,c},Y]\) be the \(R\)-algebra homomorphism into the polynomial ring with one extra indeterminate \(Y\) sending \(x_{i,j}\mapsto x_{i,j}+Y x_{i,l}\) for all \(i\) and \(x_{i,c}\mapsto x_{i,c}\) for \(c\ne j\), and let \(\iota:R[x_{i,c}]\to R[x_{i,c},Y]\) be the canonical inclusion sending \(x_{i,c}\mapsto x_{i,c}\). The dual Weyl module \(\mathcal D_R(r,n,\nu)\) is the intersection of the column-weighted homogeneous submodule of weight \(\nu\) with \(\bigcap_{l<j}\ker(\Phi_{l,j}-\iota)\), i.e. the submodule of column-weighted homogeneous polynomials \(f\) of weight \(\nu\) satisfying \(\Phi_{l,j}(f)=\iota(f)\) for all \(0\le l<j<n\).

For a size vector \(\mathbf d=(d_1,\ldots,d_p)\) with \(0\le d_k\le n\), define \(\operatorname{shape}(\mathbf d):\{0,\ldots,n-1\}\to\mathbb N\) by
\[
\operatorname{shape}(\mathbf d)(t)=\#\{k: t<d_k\}.
\]
For each block \(k\), choose a row selection \(I_k:\{0,\ldots,d_k-1\}\to\{0,\ldots,r-1\}\). Let \(\operatorname{InitMinor}(I_k,d_k)=\det(x_{I_k(a),b})_{0\le a,b<d_k}\) be the determinant of the submatrix using the selected rows and the first \(d_k\) columns. The bideterminant is
\[
B_{\mathbf d,I}=\prod_{k=1}^p \operatorname{InitMinor}(I_k,d_k),
\]
with the empty product interpreted as \(1\).

For a nonincreasing \(\nu\) and \(n\le r\), let \(\Delta_m=\det(x_{a,b})_{0\le a,b<m}\) be the leading principal \(m\times m\) minor of the generic \(r\times n\) matrix, for \(1\le m\le n\). Let \(\nu_{\mathrm{next}}(s)=\nu(s+1)\) for \(s+1<n\), and \(\nu_{\mathrm{next}}(n-1)=0\). The highest-weight polynomial is
\[
h_{R,\nu}=\prod_{s=0}^{n-1}\Delta_{s+1}^{\,\nu(s)-\nu_{\mathrm{next}}(s)}.
\]
For a finite list (word) \(w\) of triples \((a,b,q)\in\{0,\ldots,r-1\}^2\times\mathbb N\), define \(A_{[]}(f)=f\) and \(A_{(a,b,q)::w}(f)=D_{a,b,q}(A_w(f))\). The Weyl module \(\mathcal W_R(r,n,\nu)\), for \(n\le r\), is the \(R\)-span of all polynomials \(A_w(h_{R,\nu})\) as \(w\) ranges over all such finite words.

Finally, the imported rationality statement \(\mathrm{WR}\) says that for every \(r,n\) with \(n\le r\), every nonincreasing \(\nu\), and every \(f\in\mathcal D_{\mathbb Z}(r,n,\nu)\), there exists a nonzero integer \(\gamma\) such that \(\gamma f\in\mathcal W_{\mathbb Z}(r,n,\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.RowDivClosed -->
**Definition 1 (Row-division closure).** Let \(R\) be a commutative ring, let \(r,n\) be natural numbers, and let \(M\) be an \(R\)-submodule of \(R[x_{i,j}]\). We say that \(M\) is row-division closed if for every choice of row indices \(a,b\), every integer \(q\ge 0\), and every \(f\in M\), the polynomial \(D_{a,b,q}(f)\) again belongs to \(M\).

<!-- lean: Formalism.GradedWeylDivisibility.fockQ -->
**Definition 2 (Fock pairing).** Let \(T\) be any set, and let \(f,g\in\mathbb Q[x_t:t\in T]\). The Fock pairing is
\[
\langle f,g\rangle_{\mathrm F}
=
\sum_{m\in\operatorname{supp}(f)}
f_m\,g_m\prod_{t\in\operatorname{supp}(m)}(m_t)!,
\]
where \(f_m\) is the coefficient of the monomial \(m\), \(m_t\) is the exponent of \(x_t\) in \(m\), and \(\operatorname{supp}(m)=\{t:m_t>0\}\). The sum is finite because \(f\) has finite support.

<!-- lean: Formalism.GradedWeylDivisibility.bidetSpan -->
**Definition 3 (Bideterminant span).** Let \(R\) be a commutative ring, let \(r,n\) be natural numbers, and let \(\nu:\{0,\ldots,n-1\}\to\mathbb N\). The bideterminant span \(\mathcal B_R(r,n,\nu)\) is the \(R\)-submodule of \(R[x_{i,j}]\) spanned by all bideterminants \(B_{\mathbf d,I}\) whose size vector \(\mathbf d=(d_1,\ldots,d_p)\) satisfies \(0\le d_k\le n\) and \(\operatorname{shape}(\mathbf d)=\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.HWLine -->
**Definition 4 (Highest-weight line statement).** The highest-weight line statement is the following proposition. Let \(F\) be an infinite field, let \(r,n\) be natural numbers with \(n\le r\), and let \(\nu\) be nonincreasing. For every \(f\in\mathcal D_F(r,n,\nu)\), if
\[
D_{a,b,q}(f)=0
\]
for all row indices \(a<b\) and all integers \(q\ge 1\), then there exists \(\alpha\in F\) such that \(f=\alpha h_{F,\nu}\).

<!-- lean: Formalism.GradedWeylDivisibility.HWLineTall -->
**Definition 5 (Tall highest-weight vanishing statement).** The tall highest-weight vanishing statement is the following proposition. Let \(F\) be an infinite field, let \(r,n\) be natural numbers, and let \(\nu\) be any function on \(\{0,\ldots,n-1\}\). Suppose there is a column index \(s\) with \(r\le s\) and \(0<\nu(s)\). Then every \(f\in\mathcal D_F(r,n,\nu)\) satisfying \(D_{a,b,q}(f)=0\) for all \(a<b\) and all \(q\ge 1\) is zero.

<!-- lean: Formalism.GradedWeylDivisibility.FockQPos -->
**Definition 6 (Fock positivity statement).** The Fock positivity statement is the following proposition. For every set \(T\) and all \(f,g\in\mathbb Q[x_t:t\in T]\),
\[
\langle f,g\rangle_{\mathrm F}=\langle g,f\rangle_{\mathrm F},
\]
and if \(f\ne 0\), then \(0<\langle f,f\rangle_{\mathrm F}\).

<!-- lean: Formalism.GradedWeylDivisibility.FockQBilin -->
**Definition 7 (Fock bilinearity statement).** The Fock bilinearity statement is the following proposition. For every set \(T\), all \(f,f',g\in\mathbb Q[x_t:t\in T]\), and every rational scalar \(\rho\),
\[
\langle f+f',g\rangle_{\mathrm F}
=
\langle f,g\rangle_{\mathrm F}+\langle f',g\rangle_{\mathrm F},
\]
and
\[
\langle \rho f,g\rangle_{\mathrm F}
=
\rho\,\langle f,g\rangle_{\mathrm F}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockQRowDivAdj -->
**Definition 8 (Fock adjunction for row division).** The Fock adjunction statement is the following proposition. For all \(r,n\), all row indices \(a,b\), all integers \(q\ge 0\), and all \(f,g\in\mathbb Q[x_{i,j}]\),
\[
\langle D_{a,b,q}(f),g\rangle_{\mathrm F}
=
\langle f,D_{b,a,q}(g)\rangle_{\mathrm F}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.RowDivClosedGraded -->
**Definition 9 (Graded row-division closure statement).** The graded row-division closure statement is the following proposition. Let \(r,n\) be natural numbers, and let \(M\) be a \(\mathbb Q\)-submodule of \(\mathbb Q[x_{i,j}]\). If \(M\) is row-division closed, then for every \(f\in M\) and every row weight \(\mu\in\mathbb N^r\), the row-weighted homogeneous component \(\operatorname{rcomp}_\mu(f)\) belongs to \(M\).

<!-- lean: Formalism.GradedWeylDivisibility.HWInClosed -->
**Definition 10 (Highest-weight vector in closed submodules).** The highest-weight vector statement for closed submodules is the following proposition. Let \(r,n\) be natural numbers with \(n\le r\), and let \(\nu\) be nonincreasing. Let \(M\) be a \(\mathbb Q\)-submodule of \(\mathcal D_{\mathbb Q}(r,n,\nu)\). If \(M\) is row-division closed and \(M\ne 0\), then \(h_{\mathbb Q,\nu}\in M\).

<!-- lean: Formalism.GradedWeylDivisibility.NablaTallZero -->
**Definition 11 (Tall dual Weyl vanishing).** The tall dual Weyl vanishing statement is the following proposition. Let \(r,n\) be natural numbers and let \(\nu\) be any function on \(\{0,\ldots,n-1\}\). If there is a column index \(s\) with \(r\le s\) and \(0<\nu(s)\), then
\[
\mathcal D_{\mathbb Q}(r,n,\nu)=0.
\]

<!-- lean: Formalism.GradedWeylDivisibility.ClosedEqNabla -->
**Definition 12 (Closed submodules equal dual Weyl).** The closed-submodule equality statement is the following proposition. Let \(r,n\) be natural numbers with \(n\le r\), and let \(\nu\) be nonincreasing. Let \(M\) be a \(\mathbb Q\)-submodule of \(\mathcal D_{\mathbb Q}(r,n,\nu)\). If \(M\) is row-division closed and \(h_{\mathbb Q,\nu}\in M\), then
\[
M=\mathcal D_{\mathbb Q}(r,n,\nu).
\]

<!-- lean: Formalism.GradedWeylDivisibility.WeylEqNablaQ -->
**Definition 13 (Weyl equals dual Weyl over \(\mathbb Q\)).** The rational Weyl–dual-Weyl equality statement is the following proposition. Let \(r,n\) be natural numbers with \(n\le r\), and let \(\nu\) be nonincreasing. Then
\[
\mathcal W_{\mathbb Q}(r,n,\nu)=\mathcal D_{\mathbb Q}(r,n,\nu).
\]

<!-- lean: Formalism.GradedWeylDivisibility.BideterminantSpanClosed -->
**Definition 14 (Bideterminant spans are row-division closed).** The bideterminant-span closure statement is the following proposition. For every commutative ring \(R\), every \(r,n\), and every \(\nu:\{0,\ldots,n-1\}\to\mathbb N\), the bideterminant span \(\mathcal B_R(r,n,\nu)\) is row-division closed.

<!-- lean: Formalism.GradedWeylDivisibility.HighestWeightVectorMemBideterminantSpan -->
**Definition 15 (Highest-weight vector lies in the bideterminant span).** The highest-weight membership statement is the following proposition. For every commutative ring \(R\), every \(r,n\) with \(n\le r\), and every nonincreasing \(\nu\),
\[
h_{R,\nu}\in\mathcal B_R(r,n,\nu).
\]

<!-- lean: Formalism.GradedWeylDivisibility.DualWeylModuleEqBideterminantSpanRat -->
**Definition 16 (Dual Weyl equals bideterminant span over \(\mathbb Q\)).** The rational dual-Weyl–bideterminant equality statement is the following proposition. For every \(r,n\) and every nonincreasing \(\nu\),
\[
\mathcal D_{\mathbb Q}(r,n,\nu)=\mathcal B_{\mathbb Q}(r,n,\nu).
\]

<!-- lean: Formalism.GradedWeylDivisibility.WeylRationalOf -->
**Definition 17 (Rationality consequence).** The rationality consequence is the following proposition: if the rational Weyl–dual-Weyl equality of Definition 13 holds, then the imported rationality statement \(\mathrm{WR}\) holds. Equivalently, equality of the rational Weyl and dual Weyl modules implies that every polynomial in the integer dual Weyl module has a nonzero integer multiple lying in the integer Weyl module.
