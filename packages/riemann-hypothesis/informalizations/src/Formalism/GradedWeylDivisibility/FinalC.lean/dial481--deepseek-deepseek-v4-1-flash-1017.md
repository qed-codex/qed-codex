---
module: "src/Formalism/GradedWeylDivisibility/FinalC.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main results are the standard monomial spanning theorem for dual Weyl modules over a commutative domain, its integral form for antitone weights, and the resulting dominance-order inequalities over \(\mathbb Z\). The central idea is to use the column-lexicographic leading term: initial minors and their products have leading coefficient \(1\), every leading exponent of a nonzero dual Weyl element is interlaced, every interlaced exponent with the correct column sums is realized by a semistandard bideterminant, and a leading-term induction then spans the dual Weyl module by standard bideterminants.

Throughout, let \(r,n\) be nonnegative integers. The polynomial variables are \(x_{a,t}\) for rows \(0\le a<r\) and columns \(0\le t<n\). An exponent vector \(m\) is a function on the row-column grid with values in \(\mathbb N\), and \(x^m=\prod_{a,t}x_{a,t}^{m_{a,t}}\). Let \(\varepsilon_{a,t}\) denote the exponent vector with a \(1\) at \((a,t)\) and \(0\) elsewhere. The column-lexicographic order \(\prec_{\mathrm{col}}\) orders the grid coordinates in column-major order (by increasing column \(t=0,\dots,n-1\), and within each column by increasing row \(a=0,\dots,r-1\), i.e., via the index \((a,t)\mapsto a+rt\)) and compares exponent vectors lexicographically at the first (smallest) coordinate where they differ. For a nonzero polynomial \(p\), let \(\operatorname{in}_{\mathrm{col}}(p)\) be the exponent of its largest monomial under \(\prec_{\mathrm{col}}\), and let \(\operatorname{lc}_{\mathrm{col}}(p)\) be the coefficient of that monomial.

For \(q\le n\) and a strictly increasing map \(I:\{0,\dots,q-1\}\to\{0,\dots,r-1\}\), the initial minor is
\[
\Delta_I=\det\bigl(x_{I(p),t}\bigr)_{p,t=0}^{q-1}.
\]
A bideterminant is a product \(\prod_{k=0}^{K-1}\Delta_{I_k}\), where \(I_k:\{0,\dots,sz_k-1\}\to\{0,\dots,r-1\}\) and \(sz_k\le n\). Its shape is
\[
\operatorname{shape}(sz)_t=\#\{k:t<sz_k\},
\]
and its leading exponent is
\[
\operatorname{bidetExp}(sz,I)=\sum_{k=0}^{K-1}\sum_{p=0}^{sz_k-1}\varepsilon_{I_k(p),p}.
\]
For an exponent vector \(m\), its row degree is \(\operatorname{row}_a(m)=\sum_t m_{a,t}\). For a weight \(\nu=(\nu_t)_{t<n}\), set \(\rho_a(\nu)=\nu_a\) if \(a<n\), and \(\rho_a(\nu)=0\) otherwise.

For columns \(l,j\), let \(C_{l,j}:R[x_{a,b}]\to R[t,x_{a,b}]\) be the generic column-addition algebra homomorphism into the polynomial ring with one adjoined auxiliary variable \(t\), sending \(x_{a,j}\mapsto x_{a,j}+t\,x_{a,l}\) and fixing \(x_{a,b}\) for \(b\ne j\), and let \(\iota:R[x_{a,b}]\to R[t,x_{a,b}]\) be the canonical inclusion fixing every \(x_{a,b}\). For any polynomial \(P\in R[t,x_{a,b}]\), write \(\deg_t(P)\) for its degree in the auxiliary variable \(t\). The dual Weyl module \(W_R(r,n,\nu)\) over a commutative ring \(R\) is the intersection of the weighted homogeneous submodule of column weight \(\nu\) with \(\bigcap_{l<j}\ker(C_{l,j}-\iota)\). The two-column weight map \(w_{l,j}\) sends \((a,j)\mapsto\varepsilon_{a,l}\) and \((a,b)\mapsto\varepsilon_{a,b}\) for \(b\ne j\); a polynomial is weighted homogeneous for \(w_{l,j}\) of weight \(\omega\) when all of its monomials have \(w_{l,j}\)-weight \(\omega\), and \(\operatorname{comp}_{u,\omega}(p)\) denotes the sum of all monomials of \(p\) of weight \(\omega\) under a weight map \(u\). For a row \(a_0\) and \(k\ge0\), the peel slice \(P_{l,j,a_0,k}(g)\) is formed from the monomials \(m\) of \(g\) with \(m_{a_0,l}=k\) by erasing the entries at \((a_0,l)\) and \((a_0,j)\). An exponent vector \(m\) is interlaced at columns \(l,j\) with bound \(s\ge0\) when \(\sum_{b\le a} m_{b,j}\le s+\sum_{b<a} m_{b,l}\) for every row \(a\), and \(m\) is interlaced when it is interlaced at \((l,l+1)\) with bound \(0\) for every \(l<n-1\).

<!-- lean: Formalism.GradedWeylDivisibility.minorExpLt -->
**Theorem 1 (Minor exponent inequality).** Let \(q\le n\) and let \(I:\{0,\dots,q-1\}\to\{0,\dots,r-1\}\) be strictly increasing. For every nonidentity permutation \(\sigma\) of \(\{0,\dots,q-1\}\),
\[
\sum_{p=0}^{q-1}\varepsilon_{I(\sigma(p)),p}\prec_{\mathrm{col}}\sum_{p=0}^{q-1}\varepsilon_{I(p),p}.
\]
Thus the unpermuted diagonal monomial is the column-lex largest monomial occurring in the initial minor.

<!-- lean: Formalism.GradedWeylDivisibility.colLexInitMinor -->
**Theorem 2 (Leading term of an initial minor).** Let \(R\) be a nontrivial commutative ring. For \(q\le n\) and strictly increasing \(I:\{0,\dots,q-1\}\to\{0,\dots,r-1\}\), the initial minor \(\Delta_I\) has
\[
\operatorname{in}_{\mathrm{col}}(\Delta_I)=\sum_{p=0}^{q-1}\varepsilon_{I(p),p}
\qquad\text{and}\qquad
\operatorname{lc}_{\mathrm{col}}(\Delta_I)=1.
\]
The proof uses Theorem 1: among the permutations in the determinant, the diagonal monomial is uniquely largest and has coefficient \(1\).

<!-- lean: Formalism.GradedWeylDivisibility.column_lex_bideterminant -->
**Theorem 3 (Leading term of a bideterminant).** Let \(R\) be a nontrivial commutative ring. Let \(K\ge0\), let \(sz_k\le n\), and let \(I_k:\{0,\dots,sz_k-1\}\to\{0,\dots,r-1\}\) be strictly increasing for each \(k\). Then the bideterminant \(\prod_{k=0}^{K-1}\Delta_{I_k}\) has
\[
\operatorname{in}_{\mathrm{col}}\left(\prod_{k=0}^{K-1}\Delta_{I_k}\right)=\operatorname{bidetExp}(sz,I)
\qquad\text{and}\qquad
\operatorname{lc}_{\mathrm{col}}\left(\prod_{k=0}^{K-1}\Delta_{I_k}\right)=1.
\]
This follows by multiplying the leading terms supplied by Theorem 2.

<!-- lean: Formalism.GradedWeylDivisibility.colSums -->
**Theorem 4 (Column sums in the dual Weyl module).** Let \(R\) be a commutative ring, let \(\nu\) be a weight, let \(f\in W_R(r,n,\nu)\), and let \(m\) be a monomial in the support of \(f\). Then for every column \(t\),
\[
\sum_{a=0}^{r-1}m_{a,t}=\nu_t.
\]
Indeed, \(W_R(r,n,\nu)\) lies inside the weighted homogeneous part with column weight \(\nu\).

<!-- lean: Formalism.GradedWeylDivisibility.sSYTPeel -->
**Theorem 5 (Peeling an interlaced exponent).** Let \(\nu\) be a weight and let \(m\) be a nonzero interlaced exponent vector whose column sums are \(\nu_t\). Then there exist an integer \(h\le n\) and a strictly increasing map \(c:\{0,\dots,h-1\}\to\{0,\dots,r-1\}\) such that
\[
t<h \iff \nu_t>0,
\]
the exponent vector
\[
\operatorname{colExp}(c,h)=\sum_{p=0}^{h-1}\varepsilon_{c(p),p}
\]
satisfies \(\operatorname{colExp}(c,h)\le m\) componentwise, the difference \(m-\operatorname{colExp}(c,h)\) is interlaced, and its column sums are
\[
\nu_t-1\quad(t<h),\qquad \nu_t\quad(t\ge h).
\]
Thus one peels one box from each positive column, choosing the rows increasingly; the interlacing hypothesis ensures that the remainder is again interlaced.

<!-- lean: Formalism.GradedWeylDivisibility.sSYTExists -->
**Theorem 6 (Realization by semistandard bideterminants).** Let \(\nu\) be a weight and let \(m\) be an interlaced exponent vector with column sums \(\nu_t\). Then there exist \(K\ge0\), integers \(sz_k\le n\), and strictly increasing maps \(I_k:\{0,\dots,sz_k-1\}\to\{0,\dots,r-1\}\) such that
\[
\operatorname{shape}(sz)=\nu
\qquad\text{and}\qquad
\operatorname{bidetExp}(sz,I)=m.
\]
Equivalently, every interlaced exponent with the prescribed column sums is the leading exponent of a semistandard bideterminant of shape \(\nu\). The proof is by induction on the total size, using the peeling step of Theorem 5.

<!-- lean: Formalism.GradedWeylDivisibility.compDeg -->
**Theorem 7 (Degree bound for column addition on weighted components).** Let \(B\) be a commutative ring, let \(l,j\) be columns, let \(\omega\) be an exponent vector, let \(D\ge0\), and let \(f\) be a polynomial. If
\[
\deg_t\bigl(C_{l,j}(f)\bigr)\le D,
\]
then
\[
\deg_t\bigl(C_{l,j}(\operatorname{comp}_{w_{l,j},\omega}(f))\bigr)\le D.
\]
Thus applying the generic column-addition operator to a single two-column weighted component cannot increase the degree in the auxiliary variable \(t\) beyond the bound valid for the whole polynomial.

<!-- lean: Formalism.GradedWeylDivisibility.leadComp -->
**Theorem 8 (Leading component).** Let \(R\) be a commutative ring, let \(M\) be an additive commutative monoid, let \(u\) be a weight map on the row-column grid with values in \(M\), and let \(f\) be a polynomial. Then the weighted homogeneous component of \(f\) at the weight of its column-lex leading exponent has the same column-lex leading exponent as \(f\):
\[
\operatorname{in}_{\mathrm{col}}\bigl(\operatorname{comp}_{u,u(\operatorname{in}_{\mathrm{col}}(f))}(f)\bigr)
=
\operatorname{in}_{\mathrm{col}}(f).
\]
The leading monomial has weight \(u(\operatorname{in}_{\mathrm{col}}(f))\), so it appears in that component; no larger monomial can appear.

<!-- lean: Formalism.GradedWeylDivisibility.peelDecomp -->
**Theorem 9 (Peel decomposition).** Let \(B\) be a commutative ring, let \(l\ne j\) be columns, let \(a_0\) be a row, let \(\omega\) be an exponent vector, and let \(g\) be weighted homogeneous for \(w_{l,j}\) of weight \(\omega\). Then
\[
g=\sum_{k=0}^{\omega_{a_0,l}}
x_{a_0,l}^{\,k}x_{a_0,j}^{\,\omega_{a_0,l}-k}\,
P_{l,j,a_0,k}(g).
\]
The decomposition separates the monomials according to the exponent at \((a_0,l)\) and peels off the corresponding power.

<!-- lean: Formalism.GradedWeylDivisibility.peelHomog -->
**Theorem 10 (Homogeneity and support of peel slices).** Under the hypotheses of Theorem 9, each slice \(P_{l,j,a_0,k}(g)\) is weighted homogeneous for \(w_{l,j}\) of weight \(\omega\) with the \((a_0,l)\)-entry set to zero, and every monomial in the support of \(P_{l,j,a_0,k}(g)\) has zero exponent at both \((a_0,l)\) and \((a_0,j)\).

<!-- lean: Formalism.GradedWeylDivisibility.peelLead -->
**Theorem 11 (Leading term from the largest nonvanishing slice).** Let \(B\) be a commutative domain, let \(l<j\), let \(a_0\) be a row, let \(\omega\) be an exponent vector, and let \(g\) be weighted homogeneous for \(w_{l,j}\) of weight \(\omega\). Assume
\[
\omega_{b,l}=0\quad\text{for all }b<a_0.
\]
Let \(L\) be such that \(P_{l,j,a_0,L}(g)\ne0\) and \(P_{l,j,a_0,k}(g)=0\) for all \(k>L\). Then
\[
\operatorname{in}_{\mathrm{col}}(g)
=
\varepsilon_{a_0,l}L+\varepsilon_{a_0,j}\bigl(\omega_{a_0,l}-L\bigr)
+
\operatorname{in}_{\mathrm{col}}\bigl(P_{l,j,a_0,L}(g)\bigr).
\]
The largest nonvanishing slice determines the leading monomial. The condition on earlier rows in column \(l\) prevents any smaller row from dominating, and the domain hypothesis ensures the relevant leading coefficient does not vanish.

<!-- lean: Formalism.GradedWeylDivisibility.evalDeg -->
**Theorem 12 (Degree bound under an evaluation substitution).** Let \(B\) be a commutative ring, let \(\tau\) be a type with decidable equality, and let \(\alpha,\beta,\gamma\in\tau\) be pairwise distinct. Let \(\phi\) be the substitution that sends
\[
\alpha\mapsto1,\qquad
\beta\mapsto -X_\gamma,\qquad
v\mapsto X_v\quad(v\notin\{\alpha,\beta\}).
\]
For every polynomial \(p\),
\[
\deg_\gamma(\phi(p))\le \deg_\gamma(p)+\deg_\beta(p).
\]
Indeed, a monomial of \(p\) can acquire \(\gamma\)-degree only from its original \(\gamma\)-power and from the replacement of \(\beta\) by \(-X_\gamma\).

<!-- lean: Formalism.GradedWeylDivisibility.peelDegBound -->
**Theorem 13 (Degree bound for a peeled slice).** Let \(B\) be a commutative domain, let \(l\ne j\), let \(a_0\) be a row, let \(L,e,D\ge0\), and let \(v_k\) be polynomials such that every monomial in \(v_k\) has zero exponents at \((a_0,l)\) and \((a_0,j)\), and \(v_L\ne0\). If
\[
\deg_t\left(
C_{l,j}\left(
\sum_{k=0}^{L}
x_{a_0,l}^{\,k}x_{a_0,j}^{\,e+L-k}v_k
\right)
\right)\le D,
\]
then
\[
e\le D
\qquad\text{and}\qquad
\deg_t\bigl(C_{l,j}(v_L)\bigr)\le D-e+L.
\]
The proof isolates the top slice using the evaluation degree bound of Theorem 12 and the shift \(e+L-k\).

<!-- lean: Formalism.GradedWeylDivisibility.twoColumn -->
**Theorem 14 (Local interlacing of the leading exponent).** Let \(B\) be a commutative domain, let \(l<j\), let \(a_0\in\mathbb N\) be a nonnegative integer, let \(D\ge0\), let \(\omega\) be an exponent vector, and let \(g\ne0\) be weighted homogeneous for \(w_{l,j}\) of weight \(\omega\). Assume
\[
\omega_{b,l}=0\quad\text{for all rows }b<a_0.
\]
If
\[
\deg_t\bigl(C_{l,j}(g)\bigr)\le D,
\]
then the column-lex leading exponent of \(g\) is interlaced at columns \(l,j\) with bound \(D\). The proof combines the peel decomposition, homogeneity of slices, the leading-slice formula, and the peeled degree bound.

<!-- lean: Formalism.GradedWeylDivisibility.leadInterlaced -->
**Theorem 15 (Leading exponent of a dual Weyl element).** Let \(B\) be a commutative domain, let \(\nu\) be a weight, and let \(f\in W_B(r,n,\nu)\) be nonzero. Then \(\operatorname{in}_{\mathrm{col}}(f)\) is interlaced. The proof passes to the leading weighted component using Theorem 8, keeps the column-addition degree bound using Theorem 7, and applies the two-column criterion of Theorem 14 to obtain all local interlacing inequalities.

<!-- lean: Formalism.GradedWeylDivisibility.standardMonomialSpanDomain -->
**Theorem 16 (Standard monomial spanning over a domain).** Let \(B\) be a commutative domain. For every weight \(\nu\), the dual Weyl module \(W_B(r,n,\nu)\) equals the \(B\)-linear span of all bideterminants of shape \(\nu\):
\[
W_B(r,n,\nu)
=
\operatorname{span}_B\left\{
\prod_{k=0}^{K-1}\Delta_{I_k}
:\ 
\operatorname{shape}(sz)=\nu
\right\}.
\]
The inclusion of the span in \(W_B\) holds because bideterminants of shape \(\nu\) have column sums \(\nu\) and satisfy the column-addition relations. For the reverse inclusion, take nonzero \(f\in W_B\). Its leading exponent is interlaced by Theorem 15. Theorem 6 supplies a semistandard bideterminant of shape \(\nu\) with the same leading exponent, and Theorem 3 shows that its leading coefficient is \(1\). Subtracting the coefficient of the leading monomial times this bideterminant leaves an element of \(W_B\) with strictly smaller leading exponent. Induction on the column-lex order terminates and expresses \(f\) as a finite \(B\)-linear combination of standard bideterminants.

<!-- lean: Formalism.GradedWeylDivisibility.standardMonomialSpan -->
**Theorem 17 (Integral standard monomial spanning).** Let \(\nu\) be an antitone weight. Then the integral dual Weyl module \(W_{\mathbb Z}(r,n,\nu)\) equals the \(\mathbb Z\)-linear span of all integral bideterminants of shape \(\nu\):
\[
W_{\mathbb Z}(r,n,\nu)
=
\operatorname{span}_{\mathbb Z}\left\{
\prod_{k=0}^{K-1}\Delta_{I_k}
:\ 
\operatorname{shape}(sz)=\nu
\right\}.
\]
This is the integral form of the spanning theorem; the antitone hypothesis is the dominance condition on the weight.

<!-- lean: Formalism.GradedWeylDivisibility.dualWeylDominanceZ -->
**Theorem 18 (Dominance inequalities over \(\mathbb Z\)).** Let \(n\le r\), let \(\nu\) be an antitone weight, let \(f\in W_{\mathbb Z}(r,n,\nu)\), and let \(m\) be a monomial in the support of \(f\). Then for every nonnegative integer \(k\),
\[
\sum_{a<k}\operatorname{row}_a(m)\le \sum_{a<k}\rho_a(\nu),
\]
and the total row sums agree:
\[
\sum_{a=0}^{r-1}\operatorname{row}_a(m)
=
\sum_{a=0}^{r-1}\rho_a(\nu).
\]
For the first inequality, Theorem 17 writes \(f\) as a finite \(\mathbb Z\)-linear combination of bideterminants of shape \(\nu\). It suffices to check a monomial in one bideterminant. If the bideterminant has factor sizes \(sz_0,\dots,sz_{K-1}\), then the sum of the first \(k\) row degrees of any monomial is at most
\[
\sum_{j=0}^{K-1}\min(k,sz_j).
\]
Since \(\operatorname{shape}(sz)=\nu\), this sum equals \(\sum_{a<k}\rho_a(\nu)\); the hypothesis \(n\le r\) is used to compare the \(r\) rows with the \(n\) columns. Extending by linearity gives the first inequality. For the total equality, Theorem 4 gives \(\sum_a m_{a,t}=\nu_t\) for each column \(t\). Summing over \(t\) yields
\[
\sum_{a=0}^{r-1}\operatorname{row}_a(m)
=
\sum_{t=0}^{n-1}\nu_t
=
\sum_{a=0}^{r-1}\rho_a(\nu),
\]
where the last equality again uses \(n\le r\). The antitone hypothesis on \(\nu\) is used to invoke the integral spanning theorem.
