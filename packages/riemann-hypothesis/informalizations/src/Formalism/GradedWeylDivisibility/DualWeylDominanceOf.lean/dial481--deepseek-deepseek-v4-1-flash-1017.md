---
module: "src/Formalism/GradedWeylDivisibility/DualWeylDominanceOf.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

We work in polynomial rings \(R[x_{a,j}]\) with row indices \(a\in\{0,\ldots,r-1\}\) and column indices \(j\in\{0,\ldots,n-1\}\). The row weighting sends \(x_{a,j}\) to the basis vector \(e_a\in\mathbb{N}^r\), and the column weighting sends \(x_{a,j}\) to \(e_j\in\mathbb{N}^n\); for a monomial \(x^m\), its row-degree vector is \(\operatorname{rowdeg}(m)_a = \sum_{j=0}^{n-1} m(a,j)\). A polynomial is weighted homogeneous of a given weight when every monomial in its support has that total weight, and its weighted homogeneous component of weight \(\rho\) is the sum of its terms whose monomials have weight \(\rho\).

For \(l,j\in\{0,\ldots,n-1\}\) and \(c\in R\), let \(C_{l,j,c}:R[x_{a,k}]\to R[x_{a,k}]\) be the \(R\)-algebra endomorphism sending \(x_{a,j}\mapsto x_{a,j}+c\,x_{a,l}\) and fixing \(x_{a,k}\) for \(k\ne j\), and let \(\widetilde{C}_{l,j}:R[x_{a,k}]\to R[t,x_{a,k}]\) be the generic \(R\)-algebra homomorphism sending \(x_{a,j}\mapsto x_{a,j}+t\,x_{a,l}\) and fixing \(x_{a,k}\) for \(k\ne j\). For a column weight \(\nu:\{0,\ldots,n-1\}\to\mathbb{N}\), the dual Weyl submodule \(W_\nu\subseteq R[x_{a,j}]\) is the \(R\)-submodule of polynomials \(p\) that are column-weighted homogeneous of weight \(\nu\) and satisfy \(\widetilde{C}_{l,j}(p)=p\) in \(R[t,x_{a,k}]\) for all \(l<j\). For an \(r\times r\) matrix \(G\) over \(R\), the row action \(G\cdot p\) is the image of \(p\) under the \(R\)-algebra endomorphism sending \(x_{a,j}\mapsto\sum_{b=0}^{r-1} G_{a,b}\,x_{b,j}\). For rows \(a,b\in\{0,\ldots,r-1\}\) and \(h\in\mathbb{N}\), the row divided-power operator \(D_{a,b,h}\) sends \(p\) to the coefficient of \(T^h\) in \(\rho_{a,b}(p)\in (R[x_{c,j}])[T]\), where \(\rho_{a,b}\) is the \(R\)-algebra homomorphism sending \(x_{b,j}\mapsto x_{b,j}+T\,x_{a,j}\) and fixing \(x_{c,j}\) for \(c\ne b\).

When \(n\le r\), the highest-weight vector is the product of powers of leading principal minors
\[
v_\nu = \prod_{s=0}^{n-1}\bigl(\det(x_{p,q})_{0\le p,q\le s}\bigr)^{\nu_s \dot{-} \nu_{s+1}},
\]
with \(\nu_n=0\) and truncated subtraction \(u\dot{-}v=\max(u-v,0)\); the Weyl module \(V_\nu\subseteq R[x_{a,j}]\) is the \(R\)-submodule spanned by all polynomials obtained from \(v_\nu\) by applying finite sequences of row divided-power operators \(D_{a,b,h}\); and \(\widetilde{\nu}\in\mathbb{N}^r\) is the row weight defined by \(\widetilde{\nu}_a=\nu_a\) for \(a<n\) and \(\widetilde{\nu}_a=0\) for \(a\ge n\).

For a shape \(s:\{0,\ldots,K-1\}\to\mathbb{N}\) with \(s_i\le n\) for all \(i\), its column-degree vector \(\operatorname{sh}(s):\{0,\ldots,n-1\}\to\mathbb{N}\) is defined by \(\operatorname{sh}(s)_j=\#\{i\in\{0,\ldots,K-1\}: j<s_i\}\). Given row selections \(I_i:\{0,\ldots,s_i-1\}\to\{0,\ldots,r-1\}\), the bideterminant is the product of initial minors
\[
B(s,I) = \prod_{i=0}^{K-1}\det\bigl(x_{I_i(p),\,q}\bigr)_{0\le p,q<s_i}.
\]
For natural vectors of equal total, write \(\alpha\preceq\beta\) when every initial partial sum of \(\alpha\) is at most the corresponding initial partial sum of \(\beta\). For complex polynomials \(p,q\) in variables indexed by any set \(\sigma\), the Fock (Fischer) Hermitian inner product is \(\langle p,q\rangle_F = \sum_{m\in\operatorname{supp}(p)} p_m \overline{q_m} \prod_{v\in\operatorname{supp}(m)} m(v)!\), and when \(\sigma\) is finite and \(U\) is a complex matrix indexed by \(\sigma\), the substitution operator \(\operatorname{Sub}_U\) is the \(\mathbb{C}\)-algebra endomorphism sending \(x_i\mapsto\sum_{j\in\sigma} U_{i,j} x_j\).

The central results collected here are the membership, stability, saturation, pointwise description, base-change, and non-dominance properties of dual Weyl modules, the bideterminant dominance theorem, and the Fock-space diagonal bound obtained from the dominance power product inequality.

<!-- lean: Formalism.GradedWeylDivisibility.bidetMem -->
**Theorem 1 (Bideterminant membership).** Let \(R\) be a commutative ring, let \(r,n,K\) be natural numbers, let \(s:\{0,\ldots,K-1\}\to\mathbb{N}\) satisfy \(s_i\le n\) for all \(i\), and let \(I_i:\{0,\ldots,s_i-1\}\to\{0,\ldots,r-1\}\). Then the bideterminant \(B(s,I)\) lies in \(W_{\operatorname{sh}(s)}\).

<!-- lean: Formalism.GradedWeylDivisibility.hwMem -->
**Theorem 2 (Highest-weight membership).** Let \(R\) be a commutative ring, let \(n\le r\), and let \(\nu:\{0,\ldots,n-1\}\to\mathbb{N}\) be nonincreasing. Then \(v_\nu\in W_\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.hwNe -->
**Theorem 3 (Nonvanishing).** Let \(R\) be a nontrivial commutative ring, let \(n\le r\), and let \(\nu\) be any weight. Then \(v_\nu\ne0\).

<!-- lean: Formalism.GradedWeylDivisibility.hwRowWeight -->
**Theorem 4 (Row homogeneity of the highest-weight vector).** Let \(R\) be a commutative ring, let \(n\le r\), and let \(\nu\) be nonincreasing. Then \(v_\nu\) is row-weighted homogeneous of weight \(\widetilde{\nu}\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylSat -->
**Theorem 5 (Saturation).** Let \(R\) be a domain, let \(\nu\) be a weight, let \(d\in R\setminus\{0\}\), and let \(p\) be a polynomial. If \(d p\in W_\nu\), then \(p\in W_\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylPoint -->
**Theorem 6 (Pointwise description).** Let \(R\) be an infinite domain, let \(\nu\) be a weight, and let \(p\) be a polynomial. Then \(p\in W_\nu\) if and only if \(p\) is column-weighted homogeneous of weight \(\nu\) and \(C_{l,j,c}p=p\) for every \(l<j\) and every \(c\in R\), where \(C_{l,j,c}\) is the elementary column-addition operator.

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylRowStable -->
**Theorem 7 (Stability under row action).** Let \(R\) be a commutative ring, let \(\nu\) be a weight, let \(G\) be an \(r\times r\) matrix over \(R\), and let \(p\in W_\nu\). Then \(G\cdot p\in W_\nu\), where \(G\cdot p\) denotes the row action of \(G\).

<!-- lean: Formalism.GradedWeylDivisibility.rowDivStable -->
**Theorem 8 (Stability under row divided powers).** Let \(R\) be a commutative ring, let \(\nu\) be a weight, let \(a,b\) be rows, let \(h\ge0\), and let \(p\in W_\nu\). Then \(D_{a,b,h}p\in W_\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylRowGraded -->
**Theorem 9 (Stability under row grading).** Let \(R\) be a commutative ring, let \(\nu\) be a column weight, let \(\rho\) be a row weight, and let \(p\in W_\nu\). Then the row-weighted homogeneous component of \(p\) of weight \(\rho\) lies in \(W_\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylMap -->
**Theorem 10 (Base change).** Let \(\varphi:R\to S\) be a homomorphism of commutative rings. If \(p\in W_\nu\) over \(R\), then its scalar extension \(\varphi_*(p)\) lies in \(W_\nu\) over \(S\), with the same \(r,n,\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylIntRat -->
**Theorem 11 (Integral-rational comparison).** For any \(r,n,\nu\) and any integer polynomial \(p\), one has \(p\in W_\nu(\mathbb{Z})\) if and only if its scalar extension to \(\mathbb{Q}\) lies in \(W_\nu(\mathbb{Q})\).

<!-- lean: Formalism.GradedWeylDivisibility.weylLeDual -->
**Theorem 12 (Weyl inside dual Weyl).** Let \(R\) be a commutative ring, let \(n\le r\), and let \(\nu\) be nonincreasing. Then \(V_\nu\subseteq W_\nu\).

Indeed, \(v_\nu\in W_\nu\) by Theorem 2, using the nonincreasing hypothesis and \(n\le r\). Theorem 8 says that \(W_\nu\) is stable under every row divided-power operator \(D_{a,b,h}\). Hence every iterate of such operators applied to \(v_\nu\) remains in \(W_\nu\). Since \(V_\nu\) is the span of these iterates and \(W_\nu\) is a submodule, \(V_\nu\subseteq W_\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylNonDom -->
**Theorem 13 (Non-dominant weights give zero).** Let \(R\) be a domain of characteristic zero. If a weight \(\nu\) has indices \(l<j\) with \(\nu_l<\nu_j\), then \(W_\nu=0\).

<!-- lean: Formalism.GradedWeylDivisibility.bidetDominance -->
**Theorem 14 (Bideterminant dominance).** Let \(R\) be a commutative ring, and let \(B(s,I)\) be as in Theorem 1. For every monomial \(x^m\) in the support of \(B(s,I)\), one has \(\operatorname{rowdeg}(m)\preceq\operatorname{sh}(s)\), that is, for every \(k\),
\[
\sum_{a<k}\operatorname{rowdeg}(m)_a \le \sum_{j<k}\operatorname{sh}(s)_j,
\]
and moreover
\[
\sum_a \operatorname{rowdeg}(m)_a=\sum_j \operatorname{sh}(s)_j.
\]

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylMul -->
**Theorem 15 (Multiplication).** Let \(R\) be a commutative ring and let \(\nu,\mu\) be column weights. If \(p\in W_\nu\) and \(q\in W_\mu\), then \(p q\in W_{\nu+\mu}\). Also \(1\in W_0\).

<!-- lean: Formalism.GradedWeylDivisibility.hwRaise -->
**Theorem 16 (Raising operators annihilate the highest-weight vector).** Let \(R\) be a commutative ring, let \(n\le r\), let \(\nu\) be a weight, and let \(a<b\) be rows. For every \(h\ge1\), \(D_{a,b,h}v_\nu=0\).

<!-- lean: Formalism.GradedWeylDivisibility.weylRowDivStable -->
**Theorem 17 (Stability of the Weyl module).** Let \(R\) be a commutative ring, let \(n\le r\), let \(\nu\) be a weight, let \(a,b\) be rows, and let \(h\ge0\). If \(p\in V_\nu\), then \(D_{a,b,h}p\in V_\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.rowNuSum -->
**Theorem 18 (Partial sums of the row weight).** Let \(n\le r\) and let \(\nu:\{0,\ldots,n-1\}\to\mathbb{N}\). For every \(k\),
\[
\sum_{a<k}\widetilde{\nu}_a = \sum_{j<k}\nu_j.
\]

<!-- lean: Formalism.GradedWeylDivisibility.fockHerm -->
**Theorem 19 (Hermitian symmetry).** For complex polynomials \(p,q\) in any number of variables,
\[
\langle q,p\rangle_F = \overline{\langle p,q\rangle_F}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.fockPos -->
**Theorem 20 (Positive definiteness).** If \(p\ne0\), then
\[
0<\operatorname{Re}\langle p,p\rangle_F
\quad\text{and}\quad
\operatorname{Im}\langle p,p\rangle_F=0.
\]

<!-- lean: Formalism.GradedWeylDivisibility.fockWeightOrth -->
**Theorem 21 (Orthogonality of distinct weights).** Let \(M\) be an additive commutative monoid, let \(w\) be a weight function on variables with values in \(M\), and let \(\xi\ne\eta\) be two weights in \(M\). If \(p\) is weighted homogeneous of weight \(\xi\) and \(q\) is weighted homogeneous of weight \(\eta\), then \(\langle p,q\rangle_F=0\).

<!-- lean: Formalism.GradedWeylDivisibility.fockSubAdj -->
**Theorem 22 (Adjointness of substitution).** Let \(\sigma\) be a finite index set and let \(U\) be a complex matrix indexed by \(\sigma\). For all complex polynomials \(p,q\) in variables indexed by \(\sigma\),
\[
\langle \operatorname{Sub}_U p, q\rangle_F
=
\langle p, \operatorname{Sub}_{U^\dagger} q\rangle_F,
\]
where \(U^\dagger\) is the conjugate transpose and \(\operatorname{Sub}_U\) is the substitution operator sending \(x_i\mapsto\sum_{j\in\sigma}U_{i,j}x_j\).

<!-- lean: Formalism.GradedWeylDivisibility.fockRowAdj -->
**Theorem 23 (Adjointness of row action).** Let \(G\) be a complex \(r\times r\) matrix. For all complex polynomials \(p,q\) in the variables \(x_{a,j}\),
\[
\langle G\cdot p, q\rangle_F
=
\langle p, G^\dagger\cdot q\rangle_F.
\]

<!-- lean: Formalism.GradedWeylDivisibility.domPow -->
**Theorem 24 (Dominance power product).** Let \(t_0,\ldots,t_{r-1}\) be nonnegative real numbers with \(t_0\ge t_1\ge\cdots\ge t_{r-1}\). Let \(\alpha,\beta:\{0,\ldots,r-1\}\to\mathbb{N}\). If
\[
\sum_{a<k}\alpha_a\le\sum_{a<k}\beta_a
\]
for every \(k\), and if \(\sum_a\alpha_a=\sum_a\beta_a\), then
\[
\prod_a t_a^{\alpha_a}\le\prod_a t_a^{\beta_a}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.fockDiagBound -->
**Theorem 25 (Diagonal Fock bound).** Let \(t_0,\ldots,t_{r-1}\) be nonnegative nonincreasing real numbers, let \(\beta:\{0,\ldots,r-1\}\to\mathbb{N}\), and let \(T_t\) be the diagonal matrix with entries \(t_a\), viewed as complex numbers. Let \(p\) be a complex polynomial in the variables \(x_{a,j}\). Assume that every monomial \(x^m\) in the support of \(p\) satisfies \(\operatorname{rowdeg}(m)\preceq\beta\), that is,
\[
\sum_{a<k}\operatorname{rowdeg}(m)_a\le\sum_{a<k}\beta_a
\]
for every \(k\), and also
\[
\sum_a\operatorname{rowdeg}(m)_a=\sum_a\beta_a.
\]
Then
\[
\operatorname{Re}\langle T_t\cdot p, T_t\cdot p\rangle_F
\le
\left(\prod_a t_a^{2\beta_a}\right)\operatorname{Re}\langle p,p\rangle_F.
\]

The proof applies Theorem 24 to the row-degree vector of each monomial in the support of \(p\) and sums the resulting estimates. The nonnegative and nonincreasing hypotheses on \(t\) are those required by Theorem 24.
