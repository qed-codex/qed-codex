---
module: "src/Formalism/GradedWeylDivisibility/StatementE.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The central idea is a Fock-pairing duality between the Weyl and dual Weyl polynomial subspaces, mediated by word actions, highest-weight vectors, and triangular coefficients. The module records the conditional implications that this duality holds under coefficient-word, highest-weight, adjunction, and lower-triangular integrality hypotheses, and that it yields a row-action description of a nabla space. This is a statement module: the propositions below are defined as named assertions, not proved here.

**Preliminaries and imported notation.** Let \(R\) be a commutative ring and \(r,n\in\mathbb N\). Put \([r]=\{0,\dots,r-1\}\), \([n]=\{0,\dots,n-1\}\), and let \(\mathcal P_R=R[X_{a,s}:a\in[r],s\in[n]]\) be the polynomial ring in variables indexed by pairs. For a finitely supported exponent vector \(e:[r]\times[n]\to\mathbb N\), write \(X^e=\prod_{a,s}X_{a,s}^{e(a,s)}\), and let \(\operatorname{coeff}_e(F)\) be the coefficient of \(X^e\) in \(F\).

The column weight of the variable \(X_{a,s}\) is the standard basis vector \(\epsilon_s\in\mathbb N^n\). Thus \(F\) is weighted homogeneous of column weight \(\nu:[n]\to\mathbb N\) if every monomial \(X^e\) occurring in \(F\) satisfies \(\sum_{a\in[r]}e(a,s)=\nu_s\) for all \(s\). A weight \(\nu\) is nonincreasing when \(s\le t\) implies \(\nu_s\ge\nu_t\).

For \(l<j\) in \([n]\), let \(C_{l,j}:\mathcal P_R\to R[T,X_{a,s}]\) be the \(R\)-algebra homomorphism into the polynomial ring with one extra indeterminate \(T\) sending \(X_{a,j}\mapsto X_{a,j}+T X_{a,l}\) and \(X_{a,s}\mapsto X_{a,s}\) for \(s\ne j\), and let \(\rho:\mathcal P_R\to R[T,X_{a,s}]\) be the natural inclusion \(X_{a,s}\mapsto X_{a,s}\). The dual Weyl submodule \(D_{\nu,R}\subseteq\mathcal P_R\) is the intersection of the weighted-homogeneous component of column weight \(\nu\) with \(\bigcap_{l<j}\ker(C_{l,j}-\rho)\). For \(s\le\min(r,n)\), let \(\Delta_s=\det(X_{p,q})_{0\le p,q<s}\in\mathcal P_R\) be the leading principal \(s\times s\) minor. For \(n\le r\), put \(\nu_{\mathrm{next}}(s)=\nu_{s+1}\) when \(s+1<n\) and \(0\) when \(s=n-1\), and define the highest-weight polynomial \(H_{\nu,R}=\prod_{s\in[n]}\Delta_{s+1}^{\max(0,\,\nu_s-\nu_{\mathrm{next}}(s))}\in\mathcal P_R\) (using truncated natural-number subtraction, which agrees with ordinary subtraction whenever \(\nu\) is nonincreasing).

A word is a finite list \(w=((i_1,j_1,m_1),\ldots,(i_k,j_k,m_k))\) with \(i_\ell,j_\ell\in[r]\) and \(m_\ell\in\mathbb N\). For \(i,j\in[r]\), let \(G_{i,j}:\mathcal P_R\to\mathcal P_R[t]\) be the \(R\)-algebra homomorphism sending \(X_{a,s}\mapsto X_{a,s}+t X_{i,s}\) if \(a=j\) and \(X_{a,s}\mapsto X_{a,s}\) if \(a\ne j\); for each \(m\in\mathbb N\), the row-division operator \(T_{i,j,m}:\mathcal P_R\to\mathcal P_R\) sends \(F\) to the coefficient of \(t^m\) in \(G_{i,j}(F)\). The word action is the right fold
\[
\operatorname{applyWord}_R(w,F)
=
T_{i_1,j_1,m_1}\bigl(T_{i_2,j_2,m_2}(\cdots T_{i_k,j_k,m_k}(F)\cdots)\bigr),
\]
so the last triple in the list is applied first. The Weyl submodule is
\[
W_{\nu,R}
=
\operatorname{span}_R\{\operatorname{applyWord}_R(w,H_{\nu,R}): w\text{ a word}\}.
\]

The Fock pairing on \(\mathbb Q[X_{a,s}]\) is
\[
\langle P,Q\rangle
=
\sum_{e}\operatorname{coeff}_e(P)\operatorname{coeff}_e(Q)\prod_{a,s}e(a,s)!,
\]
a finite sum and a \(\mathbb Q\)-bilinear form. For a matrix \(g=(g_{a,b})\in M_r(\mathbb Q)\), the row action \(\operatorname{rowAct}_{\mathbb Q}(g)\) is the \(\mathbb Q\)-algebra endomorphism sending \(X_{a,s}\) to \(\sum_{b\in[r]}g_{a,b}X_{b,s}\). For an \(R\)-algebra \(K\), let \(\operatorname{ext}_{R,K}\) denote coefficient extension from \(\mathcal P_R\) to \(\mathcal P_K\). For a field \(K\) with \(R\)-algebra structure, the nabla space is
\[
\operatorname{Nabla}_{R,K,r,n}(\nu,g)
=
\{Q\in K[X_{a,s}]: \operatorname{rowAct}_K(g)(Q)\in \operatorname{ext}_{R,K}(D_{\nu,R})\}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.idFrame -->
**Definition 1 (Identity frame).** For \(R,r,n\), the identity frame is the function \(\delta_{r,n,R}:[r]\times[n]\to R\) given by
\[
\delta_{r,n,R}(a,s)=
\begin{cases}
1,& a=s,\\
0,& a\ne s.
\end{cases}
\]
Here \(a=s\) means equality of the corresponding natural numbers. Evaluation at this frame is denoted \(\operatorname{eval}_{\delta_{r,n,R}}\).

<!-- lean: Formalism.GradedWeylDivisibility.wordOf -->
**Definition 2 (Word of an exponent vector).** Let \(e\) be a finitely supported exponent vector. The word \(\operatorname{wordOf}(e)\) is obtained by taking \(s=n-1,n-2,\ldots,0\), then taking \(a=0,1,\ldots,r-1\), and appending the triple \((s,a,e(a,s))\) exactly when \(s<a\) as natural numbers; the first \(s\) is viewed as an element of \([r]\), which is possible because \(s<a<r\). Thus only strict lower-triangular positions are recorded, and the list is ordered by descending \(s\), then increasing \(a\).

<!-- lean: Formalism.GradedWeylDivisibility.LowerTri -->
**Definition 3 (Lower-triangular exponent vector).** A finitely supported exponent vector \(e\) is lower triangular if \(e(a,s)=0\) whenever \(a<s\). Equivalently, nonzero exponents can occur only on or below the diagonal.

<!-- lean: Formalism.GradedWeylDivisibility.transposeWord -->
**Definition 4 (Transpose of a word).** For a word
\[
w=((i_1,j_1,m_1),\ldots,(i_k,j_k,m_k)),
\]
define
\[
\operatorname{transposeWord}(w)
=
((j_k,i_k,m_k),\ldots,(j_1,i_1,m_1)).
\]
Thus each triple has its two row indices interchanged and the order of the list is reversed.

<!-- lean: Formalism.GradedWeylDivisibility.bDual -->
**Definition 5 (Fock dual of a submodule).** Let \(n\le r\), let \(\nu:[n]\to\mathbb N\), and let \(M\le_{\mathbb Z}\mathbb Q[X_{a,s}]\) be a \(\mathbb Z\)-submodule. Define
\[
B_\nu(M)
=
\{P\in D_{\nu,\mathbb Q}:
\forall Q\in M,\ \exists z\in\mathbb Z,\ 
\langle P,Q\rangle
=
z\langle H_{\nu,\mathbb Q},H_{\nu,\mathbb Q}\rangle\}.
\]
This is a \(\mathbb Z\)-submodule of \(\mathbb Q[X_{a,s}]\): the dual Weyl space \(D_{\nu,\mathbb Q}\) is a \(\mathbb Q\)-submodule, and the Fock pairing is additive in each variable.

<!-- lean: Formalism.GradedWeylDivisibility.intQ -->
**Definition 6 (Integral-to-rational coefficient extension).** The map \(\iota_{r,n}:\mathbb Z[X_{a,s}]\to\mathbb Q[X_{a,s}]\) sends \(\sum_e c_e X^e\) to \(\sum_e \tilde c_e X^e\), where \(\tilde c_e\) is the integer \(c_e\) regarded as a rational number.

<!-- lean: Formalism.GradedWeylDivisibility.CoeffWord -->
**Proposition 7 (Coefficient-word assertion; stated, not proved).** For every commutative ring \(R\), every \(r,n\), every weight \(\nu:[n]\to\mathbb N\), every \(F\in R[X_{a,s}]\), and every finitely supported exponent vector \(e\), if \(F\) is weighted homogeneous of column weight \(\nu\), if \(e\) is lower triangular, and if \(\sum_{a\in[r]}e(a,s)=\nu_s\) for every \(s\), then
\[
\operatorname{coeff}_e(F)
=
\operatorname{eval}_{\delta_{r,n,R}}
\bigl(\operatorname{applyWord}_R(\operatorname{wordOf}(e),F)\bigr).
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockQHW -->
**Proposition 8 (Fock highest-weight assertion; stated, not proved).** For all \(r,n\) with \(n\le r\), all nonincreasing weights \(\nu:[n]\to\mathbb N\), and all \(F\in D_{\nu,\mathbb Q}\),
\[
\langle H_{\nu,\mathbb Q},F\rangle
=
\operatorname{eval}_{\delta_{r,n,\mathbb Q}}(F)
\langle H_{\nu,\mathbb Q},H_{\nu,\mathbb Q}\rangle.
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockQWordAdj -->
**Proposition 9 (Word adjunction; stated, not proved).** For all \(r,n\), all words \(w\), and all \(F,G\in\mathbb Q[X_{a,s}]\),
\[
\langle \operatorname{applyWord}_{\mathbb Q}(w,F),G\rangle
=
\langle F,\operatorname{applyWord}_{\mathbb Q}(\operatorname{transposeWord}(w),G)\rangle.
\]

<!-- lean: Formalism.GradedWeylDivisibility.LowerTriIntegral -->
**Proposition 10 (Lower-triangular integrality; stated, not proved).** For all \(r,n,\nu\) and \(Q\in D_{\nu,\mathbb Q}\), suppose that every lower-triangular coefficient of \(Q\) is an integer: for every finitely supported exponent vector \(e\) with \(e(a,s)=0\) whenever \(a<s\), there exists \(z_e\in\mathbb Z\) with \(\operatorname{coeff}_e(Q)=z_e\). Then there exists \(Q'\in\mathbb Z[X_{a,s}]\) such that
\[
Q=\iota_{r,n}(Q').
\]

<!-- lean: Formalism.GradedWeylDivisibility.NablaEqDualWeyl -->
**Proposition 11 (Dual Weyl equals Fock dual of Weyl; stated, not proved).** For all \(r,n\) with \(n\le r\) and all nonincreasing \(\nu:[n]\to\mathbb N\),
\[
\iota_{r,n}(D_{\nu,\mathbb Z})
=
B_\nu\bigl(\iota_{r,n}(W_{\nu,\mathbb Z})\bigr).
\]

<!-- lean: Formalism.GradedWeylDivisibility.WeylEqDualNabla -->
**Proposition 12 (Weyl equals Fock dual of dual Weyl; stated, not proved).** For all \(r,n\) with \(n\le r\) and all nonincreasing \(\nu:[n]\to\mathbb N\),
\[
\iota_{r,n}(W_{\nu,\mathbb Z})
=
B_\nu\bigl(\iota_{r,n}(D_{\nu,\mathbb Z})\bigr).
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockQRowAct -->
**Proposition 13 (Row-action adjunction; stated, not proved).** For all \(r,n\), all \(g\in M_r(\mathbb Q)\), and all \(P,Q\in\mathbb Q[X_{a,s}]\),
\[
\langle \operatorname{rowAct}_{\mathbb Q}(g)(P),Q\rangle
=
\langle P,\operatorname{rowAct}_{\mathbb Q}(g^T)(Q)\rangle.
\]

<!-- lean: Formalism.GradedWeylDivisibility.NablaLDualWeylL -->
**Proposition 14 (Row-action characterization of nabla; stated, not proved).** For all \(r,n\) with \(n\le r\), all nonincreasing \(\nu:[n]\to\mathbb N\), all \(g\in M_r(\mathbb Q)\) with nonzero determinant, and all \(Q\in\mathbb Q[X_{a,s}]\),
\[
Q\in \operatorname{Nabla}_{\mathbb Z,\mathbb Q,r,n}\bigl(\nu,(g^{-1})^T\bigr)
\]
if and only if
\[
Q\in D_{\nu,\mathbb Q}
\quad\text{and}\quad
\forall P\in W_{\nu,\mathbb Z},\ \exists z\in\mathbb Z,\ 
\langle \operatorname{rowAct}_{\mathbb Q}(g^{-1})(\iota_{r,n}(P)),Q\rangle
=
z\langle H_{\nu,\mathbb Q},H_{\nu,\mathbb Q}\rangle.
\]

<!-- lean: Formalism.GradedWeylDivisibility.NablaEqDualWeylOf -->
**Proposition 15 (First implication; stated, not proved).** If the coefficient-word assertion, the Fock highest-weight assertion, the word adjunction, and lower-triangular integrality all hold, then the equality of the extended dual Weyl space with the Fock dual of the extended Weyl space holds.

<!-- lean: Formalism.GradedWeylDivisibility.WeylEqDualNablaOf -->
**Proposition 16 (Second implication; stated, not proved).** If the equality of the extended dual Weyl space with the Fock dual of the extended Weyl space holds, then the equality of the extended Weyl space with the Fock dual of the extended dual Weyl space holds.

<!-- lean: Formalism.GradedWeylDivisibility.NablaLDualWeylLOf -->
**Proposition 17 (Third implication; stated, not proved).** If the equality of the extended dual Weyl space with the Fock dual of the extended Weyl space holds and the row-action adjunction holds, then the row-action characterization of the nabla space holds.
