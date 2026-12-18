---
module: "src/Formalism/GradedWeylDivisibility/StatementA.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up a graded Weyl calculus for polynomials on \(r\times n\) matrices. The central objects are the dual Weyl module \(\mathrm{DW}_R(r,n;\nu)\), consisting of column-weighted homogeneous polynomials invariant under column additions, and the Weyl module \(\mathrm{Weyl}_R(r,n;\nu)\), generated from a highest-weight product of leading principal minors by row-division operators. The module also defines bideterminants, a dominance statement for their monomials, and a Fock inner product together with its positivity, orthogonality, adjunction, and diagonal-bound properties. The file contains definitions and named proposition statements only; it does not contain proofs of those propositions.

Throughout, natural-number subtraction is truncated at zero. Let \(r,n\) be natural numbers and identify row indices with \(\{0,\ldots,r-1\}\) and column indices with \(\{0,\ldots,n-1\}\). For a commutative ring \(R\), write \(R[x_{a,j}]\) for the polynomial ring in variables \(x_{a,j}\). For an exponent vector \(m=(m_{a,j})\), write \(x^m=\prod x_{a,j}^{m_{a,j}}\); the support of a polynomial is the set of exponent vectors whose coefficient is nonzero. A monomial is \(x^m\) multiplied by a coefficient. If \(w\) is a weight function from variables to an additive monoid, a polynomial is weighted homogeneous of weight \(\mu\) if every monomial in its support has total weight \(\mu\); the weighted homogeneous submodule of weight \(\mu\) is the submodule of such polynomials. The weighted homogeneous component of weight \(\mu\) of a polynomial is the sum of its monomials of weight \(\mu\). A sequence \(\nu=(\nu_0,\ldots,\nu_{n-1})\) is nonincreasing if \(\nu_0\ge\cdots\ge\nu_{n-1}\). Sums such as \(\sum_{a=0}^{k-1}\) range over existing indices whose numerical value is less than \(k\).

<!-- lean: Formalism.GradedWeylDivisibility.colW -->
**Definition 1 (Column weight).** The column weight of a variable \(x_{a,j}\) is the standard basis vector \(\varepsilon_j\in\mathbb{N}^n\), with \(1\) in column \(j\) and \(0\) elsewhere. It extends additively to monomials.

<!-- lean: Formalism.GradedWeylDivisibility.rowW -->
**Definition 2 (Row weight).** The row weight of a variable \(x_{a,j}\) is the standard basis vector \(\epsilon_a\in\mathbb{N}^r\), with \(1\) in row \(a\) and \(0\) elsewhere. It extends additively to monomials.

<!-- lean: Formalism.GradedWeylDivisibility.rowDeg -->
**Definition 3 (Row degree).** For an exponent vector \(m\), the row degree in row \(a\) is
\[
d_a(m)=\sum_j m_{a,j}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.colAddGen -->
**Definition 4 (Generic column addition).** For columns \(l,j\), let \(Y\) be a new indeterminate. The generic column addition is the algebra homomorphism sending
\[
x_{a,j}\mapsto x_{a,j}+Yx_{a,l}
\]
for every row \(a\), and fixing every other variable \(x_{a,s}\) with \(s\ne j\).

<!-- lean: Formalism.GradedWeylDivisibility.colAdd -->
**Definition 5 (Column addition).** For a scalar \(c\in R\), the column addition sends
\[
x_{a,j}\mapsto x_{a,j}+c\,x_{a,l}
\]
for every row \(a\), and fixes every other variable.

<!-- lean: Formalism.GradedWeylDivisibility.dualWeyl -->
**Definition 6 (Dual Weyl module).** For \(\nu\in\mathbb{N}^n\), the dual Weyl module \(\mathrm{DW}_R(r,n;\nu)\) is the intersection of the column-weighted homogeneous submodule of weight \(\nu\) with the kernels, over all \(l<j\), of the difference between the generic column addition in columns \(l,j\) and the natural inclusion into the polynomial ring with one extra variable \(Y\). Equivalently, a polynomial \(f\) lies in \(\mathrm{DW}_R(r,n;\nu)\) exactly when \(f\) is column-weighted homogeneous of weight \(\nu\) and, for every \(l<j\), the substitution \(x_{a,j}\mapsto x_{a,j}+Yx_{a,l}\) for all rows \(a\) simultaneously leaves \(f\) unchanged as a polynomial identity in \(Y\).

<!-- lean: Formalism.GradedWeylDivisibility.rowAct -->
**Definition 7 (Row action).** For a matrix \(A=(A_{a,b})\in M_r(R)\), the row action \(\mathrm{Row}_A\) is the algebra homomorphism sending
\[
x_{a,j}\mapsto \sum_b A_{a,b}x_{b,j}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.rowGen -->
**Definition 8 (Generic row addition).** For rows \(a,b\), let \(T\) be a new indeterminate. The generic row addition is the algebra homomorphism sending
\[
x_{b,j}\mapsto x_{b,j}+T x_{a,j}
\]
for every column \(j\), and fixing all other variables.

<!-- lean: Formalism.GradedWeylDivisibility.rowDiv -->
**Definition 9 (Row division).** For rows \(a,b\) and a natural number \(e\), the row-division operator \(\mathrm{Div}_{a,b,e}\) sends a polynomial \(f\) to the coefficient of \(T^e\) in the generic row addition \(x_{b,j}\mapsto x_{b,j}+T x_{a,j}\) applied to \(f\). This is a linear endomorphism of \(R[x_{a,j}]\).

<!-- lean: Formalism.GradedWeylDivisibility.initMinor -->
**Definition 10 (Initial minor).** For a size \(d\le n\) and a row selection \(I:\{0,\ldots,d-1\}\to\{0,\ldots,r-1\}\), the initial minor \(\mathrm{Ini}_{R,d,I}\) is the determinant of the \(d\times d\) matrix whose \((p,q)\)-entry is \(x_{I(p),q}\) for \(0\le p,q<d\). Thus it uses the first \(d\) columns.

<!-- lean: Formalism.GradedWeylDivisibility.bideterminant -->
**Definition 11 (Bideterminant).** For a natural number \(K\), sizes \(d_q\le n\) for \(q=0,\ldots,K-1\), and row selections \(I_q:\{0,\ldots,d_q-1\}\to\{0,\ldots,r-1\}\), the bideterminant is
\[
\mathrm{Bid}_R(\mathbf{d},I)=\prod_{q=0}^{K-1}\mathrm{Ini}_{R,d_q,I_q}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.shapeDeg -->
**Definition 12 (Shape degree).** For a size vector \(\mathbf{d}=(d_0,\ldots,d_{K-1})\), the shape degree in column \(t\) is
\[
\mathrm{sh}(\mathbf{d})_t=\#\{q: t<d_q\}.
\]
This is the number of initial minors in the product that use column \(t\).

<!-- lean: Formalism.GradedWeylDivisibility.lpMinor -->
**Definition 13 (Leading principal minor).** For a size \(d\le\min(r,n)\), the leading principal minor \(L_{R,d}\) is the determinant of the \(d\times d\) matrix with entries \(x_{a,t}\) for \(0\le a,t<d\). It is the initial minor with identity row selection.

<!-- lean: Formalism.GradedWeylDivisibility.nuNext -->
**Definition 14 (Shifted sequence).** For \(\nu\in\mathbb{N}^n\), define
\[
\nu^\mathrm{next}_j=
\begin{cases}
\nu_{j+1},& j+1<n,\\
0,& j+1\ge n.
\end{cases}
\]

<!-- lean: Formalism.GradedWeylDivisibility.hw -->
**Definition 15 (Highest-weight polynomial).** For \(n\le r\) and \(\nu\in\mathbb{N}^n\), the highest-weight polynomial is
\[
H_{R,\nu}=\prod_{j=0}^{n-1} L_{R,j+1}^{\,\nu_j-\nu^\mathrm{next}_j},
\]
with truncated natural subtraction in the exponent.

<!-- lean: Formalism.GradedWeylDivisibility.applyWord -->
**Definition 16 (Word action).** A word is a finite list of triples \((a,b,e)\). For a word \(w=(w_1,\ldots,w_m)\), where each \(w_s=(a_s,b_s,e_s)\), the word action is the composition
\[
\mathrm{Div}_{w_1}\circ\cdots\circ\mathrm{Div}_{w_m},
\]
with the rightmost factor acting first, applied to a polynomial.

<!-- lean: Formalism.GradedWeylDivisibility.weyl -->
**Definition 17 (Weyl module).** For \(n\le r\) and \(\nu\in\mathbb{N}^n\), the Weyl module \(\mathrm{Weyl}_R(r,n;\nu)\) is the \(R\)-linear span of all polynomials obtained by applying word actions to the highest-weight polynomial \(H_{R,\nu}\), as the word ranges over all finite lists of triples.

<!-- lean: Formalism.GradedWeylDivisibility.rowNu -->
**Definition 18 (Row weight of \(\nu\)).** For \(\nu\in\mathbb{N}^n\), its extension by zero to row indices is
\[
\tilde\nu_a=
\begin{cases}
\nu_a,& a<n,\\
0,& a\ge n.
\end{cases}
\]

<!-- lean: Formalism.GradedWeylDivisibility.sub -->
**Definition 19 (Variable substitution).** For a finite set of variables \(\sigma\) and a complex matrix \(U=(u_{i j})_{i,j\in\sigma}\), the substitution \(\mathrm{Sub}_U\) is the complex algebra endomorphism of \(\mathbb{C}[x_i]_{i\in\sigma}\) sending
\[
x_i\mapsto\sum_{j\in\sigma}u_{i j}x_j.
\]

<!-- lean: Formalism.GradedWeylDivisibility.BideterminantMem -->
**Definition 20 (Named proposition: bideterminant membership).** For every commutative ring \(R\), natural numbers \(r,n,K\), sizes \(d_q\le n\), and row selections \(I_q\), the bideterminant \(\mathrm{Bid}_R(\mathbf{d},I)\) belongs to \(\mathrm{DW}_R(r,n;\mathrm{sh}(\mathbf{d}))\).

<!-- lean: Formalism.GradedWeylDivisibility.HWMem -->
**Definition 21 (Named proposition: highest-weight membership).** For every commutative ring \(R\), \(n\le r\), and nonincreasing \(\nu\in\mathbb{N}^n\), the highest-weight polynomial \(H_{R,\nu}\) belongs to \(\mathrm{DW}_R(r,n;\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.HWNe -->
**Definition 22 (Named proposition: highest-weight nonzero).** For every commutative ring \(R\) with \(0\ne1\), every \(n\le r\), and every \(\nu\in\mathbb{N}^n\), the highest-weight polynomial \(H_{R,\nu}\) is nonzero.

<!-- lean: Formalism.GradedWeylDivisibility.HWRowWeight -->
**Definition 23 (Named proposition: row weight of highest-weight polynomial).** For every commutative ring \(R\), \(n\le r\), and nonincreasing \(\nu\in\mathbb{N}^n\), the polynomial \(H_{R,\nu}\) is row-weighted homogeneous of weight \(\tilde\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.DualWeylSat -->
**Definition 24 (Named proposition: saturation).** Let \(R\) be a domain. For every \(\nu\in\mathbb{N}^n\), every nonzero \(c\in R\), and every polynomial \(f\), if \(c f\in \mathrm{DW}_R(r,n;\nu)\), then \(f\in \mathrm{DW}_R(r,n;\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.DualWeylPoint -->
**Definition 25 (Named proposition: pointwise description).** Let \(R\) be an infinite domain. For every \(\nu\in\mathbb{N}^n\) and polynomial \(f\), one has \(f\in \mathrm{DW}_R(r,n;\nu)\) if and only if \(f\) is column-weighted homogeneous of weight \(\nu\) and is fixed by every column addition \(x_{a,j}\mapsto x_{a,j}+c\,x_{a,l}\) for all \(l<j\) and all \(c\in R\).

<!-- lean: Formalism.GradedWeylDivisibility.DualWeylRowStable -->
**Definition 26 (Named proposition: row stability).** For every commutative ring \(R\), every \(\nu\in\mathbb{N}^n\), every matrix \(A\in M_r(R)\), and every polynomial \(f\), if \(f\in \mathrm{DW}_R(r,n;\nu)\), then \(\mathrm{Row}_A f\in \mathrm{DW}_R(r,n;\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.RowDivStable -->
**Definition 27 (Named proposition: row-division stability).** For every commutative ring \(R\), every \(\nu\in\mathbb{N}^n\), rows \(a,b\), natural number \(e\), and polynomial \(f\), if \(f\in \mathrm{DW}_R(r,n;\nu)\), then \(\mathrm{Div}_{a,b,e}f\in \mathrm{DW}_R(r,n;\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.DualWeylRowGraded -->
**Definition 28 (Named proposition: row grading).** For every commutative ring \(R\), every \(\nu\in\mathbb{N}^n\), every \(\mu\in\mathbb{N}^r\), and every polynomial \(f\), if \(f\in \mathrm{DW}_R(r,n;\nu)\), then the row-weighted homogeneous component of \(f\) of weight \(\mu\) also belongs to \(\mathrm{DW}_R(r,n;\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.DualWeylMap -->
**Definition 29 (Named proposition: coefficient change).** For every ring homomorphism \(\varphi:R\to S\), every \(\nu\in\mathbb{N}^n\), and every polynomial \(f\), if \(f\in \mathrm{DW}_R(r,n;\nu)\), then the polynomial obtained by applying \(\varphi\) coefficientwise belongs to \(\mathrm{DW}_S(r,n;\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.DualWeylIntRat -->
**Definition 30 (Named proposition: integral-rational comparison).** For every \(\nu\in\mathbb{N}^n\) and every integral polynomial \(f\), one has \(f\in \mathrm{DW}_{\mathbb Z}(r,n;\nu)\) if and only if the image of \(f\) under the inclusion \(\mathbb Z\to\mathbb Q\) belongs to \(\mathrm{DW}_{\mathbb Q}(r,n;\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.WeylLeDual -->
**Definition 31 (Named proposition: Weyl inside dual Weyl).** For every commutative ring \(R\), \(n\le r\), and nonincreasing \(\nu\in\mathbb{N}^n\), the Weyl module \(\mathrm{Weyl}_R(r,n;\nu)\) is contained in the dual Weyl module \(\mathrm{DW}_R(r,n;\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.DualWeylNonDom -->
**Definition 32 (Named proposition: vanishing on non-dominant weights).** Let \(R\) be a domain of characteristic zero. For every \(\nu\in\mathbb{N}^n\), if there exist \(l<j\) with \(\nu_l<\nu_j\), then \(\mathrm{DW}_R(r,n;\nu)\) is the zero submodule.

<!-- lean: Formalism.GradedWeylDivisibility.BideterminantDominance -->
**Definition 33 (Named proposition: dominance for bideterminant monomials).** For every commutative ring \(R\), every bideterminant \(\mathrm{Bid}_R(\mathbf{d},I)\), and every monomial \(m\) appearing with nonzero coefficient in it, one has
\[
\sum_{a=0}^{k-1}d_a(m)\le \sum_{t=0}^{k-1}\mathrm{sh}(\mathbf{d})_t
\]
for every natural number \(k\), and
\[
\sum_{a=0}^{r-1}d_a(m)=\sum_{t=0}^{n-1}\mathrm{sh}(\mathbf{d})_t.
\]

<!-- lean: Formalism.GradedWeylDivisibility.DualWeylMul -->
**Definition 34 (Named proposition: multiplicative structure).** For every commutative ring \(R\), every \(\nu,\mu\in\mathbb{N}^n\), and polynomials \(f,g\), if \(f\in \mathrm{DW}_R(r,n;\nu)\) and \(g\in \mathrm{DW}_R(r,n;\mu)\), then \(fg\in \mathrm{DW}_R(r,n;\nu+\mu)\). Moreover, the constant polynomial \(1\) belongs to \(\mathrm{DW}_R(r,n;0)\).

<!-- lean: Formalism.GradedWeylDivisibility.HWRaise -->
**Definition 35 (Named proposition: raising annihilation).** For every commutative ring \(R\), \(n\le r\), every \(\nu\in\mathbb{N}^n\), rows \(a<b\), and every \(e\ge1\),
\[
\mathrm{Div}_{a,b,e}H_{R,\nu}=0.
\]

<!-- lean: Formalism.GradedWeylDivisibility.WeylRowDivStable -->
**Definition 36 (Named proposition: Weyl row-division stability).** For every commutative ring \(R\), \(n\le r\), every \(\nu\in\mathbb{N}^n\), rows \(a,b\), natural number \(e\), and polynomial \(f\), if \(f\in \mathrm{Weyl}_R(r,n;\nu)\), then \(\mathrm{Div}_{a,b,e}f\in \mathrm{Weyl}_R(r,n;\nu)\).

<!-- lean: Formalism.GradedWeylDivisibility.RowNuSum -->
**Definition 37 (Named proposition: partial sums of row weight).** For every \(n\le r\), every \(\nu\in\mathbb{N}^n\), and every natural number \(k\),
\[
\sum_{a=0}^{k-1}\tilde\nu_a=\sum_{t=0}^{k-1}\nu_t.
\]

<!-- lean: Formalism.GradedWeylDivisibility.InterlaceRange -->
**Definition 38 (Named proposition: interlace range).** Let \(\lambda_0,\ldots,\lambda_n\) and \(\nu_0,\ldots,\nu_{n-1}\) be natural numbers. If
\[
\lambda_{i+1}\le \nu_i\le \lambda_i
\]
for every \(i=0,\ldots,n-1\), then for every \(i\),
\[
\nu_i-\lambda_{i+1}\le \min\left\{\lambda_i-\lambda_{i+1},\ \sum_{j=0}^{n-1}(\nu_j-\lambda_{j+1})\right\}.
\]

For the Fock statements below, recall the Fock pairing. For polynomials \(f,g\) in variables indexed by a set \(\sigma\), with expansions \(f=\sum_m c_m x^m\) and \(g=\sum_m d_m x^m\), define
\[
\langle f,g\rangle_{\mathrm{Fock}}
=\sum_m c_m\,\overline{d_m}\prod_{i\in\sigma}(m_i)!.
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockHerm -->
**Definition 39 (Named proposition: Hermitian symmetry).** For every set \(\sigma\) and polynomials \(f,g\),
\[
\langle g,f\rangle_{\mathrm{Fock}}
=\overline{\langle f,g\rangle_{\mathrm{Fock}}}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockPos -->
**Definition 40 (Named proposition: positive definiteness).** For every set \(\sigma\) and every nonzero polynomial \(f\),
\[
\operatorname{Re}\langle f,f\rangle_{\mathrm{Fock}}>0
\quad\text{and}\quad
\operatorname{Im}\langle f,f\rangle_{\mathrm{Fock}}=0.
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockMono -->
**Definition 41 (Named proposition: monomial orthogonality).** For every set \(\sigma\) and exponent vectors \(m,m'\),
\[
\langle x^m,x^{m'}\rangle_{\mathrm{Fock}}
=
\begin{cases}
\displaystyle\prod_{i\in\sigma}(m_i)!,& m=m',\\
0,& m\ne m'.
\end{cases}
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockWeightOrth -->
**Definition 42 (Named proposition: orthogonal weights).** Let \(w:\sigma\to M\) be a weight function into an additive commutative monoid. If \(f\) is \(w\)-weighted homogeneous of weight \(\mu\), \(g\) is \(w\)-weighted homogeneous of weight \(\mu'\), and \(\mu\ne\mu'\), then
\[
\langle f,g\rangle_{\mathrm{Fock}}=0.
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockSubAdj -->
**Definition 43 (Named proposition: adjunction for variable substitution).** For every finite set \(\sigma\), every complex matrix \(U\), and polynomials \(f,g\),
\[
\langle \mathrm{Sub}_U f,g\rangle_{\mathrm{Fock}}
=
\langle f,\mathrm{Sub}_{U^*} g\rangle_{\mathrm{Fock}},
\]
where \(U^*\) is the conjugate transpose of \(U\).

<!-- lean: Formalism.GradedWeylDivisibility.FockUnitary -->
**Definition 44 (Named proposition: unitary invariance).** For every finite set \(\sigma\), every unitary complex matrix \(U\), and all polynomials \(f,g\),
\[
\langle \mathrm{Sub}_U f,\mathrm{Sub}_U g\rangle_{\mathrm{Fock}}
=
\langle f,g\rangle_{\mathrm{Fock}}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockDet -->
**Definition 45 (Named proposition: determinant norm).** Let
\[
D_r=\det(x_{a,b})_{0\le a,b<r}
\]
in the polynomial ring with variables indexed by pairs \((a,b)\). Then
\[
\langle D_r,D_r\rangle_{\mathrm{Fock}}=r!.
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockRowAdj -->
**Definition 46 (Named proposition: adjunction for row action).** For every complex matrix \(A\) and polynomials \(f,h\),
\[
\langle \mathrm{Row}_A f,h\rangle_{\mathrm{Fock}}
=
\langle f,\mathrm{Row}_{A^*} h\rangle_{\mathrm{Fock}},
\]
where \(A^*\) is the conjugate transpose of \(A\).

<!-- lean: Formalism.GradedWeylDivisibility.DomPow -->
**Definition 47 (Named proposition: dominance product inequality).** Let \(u_0\ge\cdots\ge u_{r-1}\ge0\) be real numbers. If natural sequences \(\mu,\lambda\in\mathbb{N}^r\) satisfy
\[
\sum_{a=0}^{k-1}\mu_a\le \sum_{a=0}^{k-1}\lambda_a
\]
for every natural number \(k\), and
\[
\sum_{a=0}^{r-1}\mu_a=\sum_{a=0}^{r-1}\lambda_a,
\]
then
\[
\prod_{a=0}^{r-1}u_a^{\mu_a}\le \prod_{a=0}^{r-1}u_a^{\lambda_a}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.FockDiagBound -->
**Definition 48 (Named proposition: diagonal Fock bound).** Let \(u_0\ge\cdots\ge u_{r-1}\ge0\) be real numbers, and let \(\Delta\) be the diagonal matrix with entries \(u_a\). Let \(f\) be a complex polynomial in the variables \(x_{a,j}\). Suppose that every monomial \(m\) in the support of \(f\) satisfies
\[
\sum_{a=0}^{k-1}d_a(m)\le \sum_{a=0}^{k-1}\lambda_a
\]
for every natural number \(k\), and
\[
\sum_{a=0}^{r-1}d_a(m)=\sum_{a=0}^{r-1}\lambda_a.
\]
Then
\[
\operatorname{Re}\langle \mathrm{Row}_\Delta f,\mathrm{Row}_\Delta f\rangle_{\mathrm{Fock}}
\le
\left(\prod_{a=0}^{r-1}u_a^{2\lambda_a}\right)
\operatorname{Re}\langle f,f\rangle_{\mathrm{Fock}}.
\]

<!-- lean: Formalism.GradedWeylDivisibility.StandardMonomialSpan -->
**Definition 49 (Named proposition: standard monomial span).** For every nonincreasing \(\nu\in\mathbb{N}^n\), the integral dual Weyl module \(\mathrm{DW}_{\mathbb Z}(r,n;\nu)\) equals the \(\mathbb Z\)-linear span of all integral bideterminants whose shape degree is \(\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.WeylRational -->
**Definition 50 (Named proposition: rational Weyl generation).** For every \(n\le r\), every nonincreasing \(\nu\in\mathbb{N}^n\), and every integral polynomial \(f\in \mathrm{DW}_{\mathbb Z}(r,n;\nu)\), there exists a nonzero integer \(c\) such that
\[
c f\in \mathrm{Weyl}_{\mathbb Z}(r,n;\nu).
\]

<!-- lean: Formalism.GradedWeylDivisibility.DualWeylDominanceOf -->
**Definition 51 (Named proposition: dominance from standard monomials).** Assume the standard monomial span statement of Definition 49. Then for every \(n\le r\), every nonincreasing \(\nu\in\mathbb{N}^n\), every integral polynomial \(f\in \mathrm{DW}_{\mathbb Z}(r,n;\nu)\), and every monomial \(m\) in the support of \(f\), one has
\[
\sum_{a=0}^{k-1}d_a(m)\le \sum_{a=0}^{k-1}\tilde\nu_a
\]
for every natural number \(k\), and
\[
\sum_{a=0}^{r-1}d_a(m)=\sum_{a=0}^{r-1}\tilde\nu_a.
\]
