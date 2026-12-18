---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/PeelHomog.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies a coordinate-peeling operation on multivariate polynomials over a commutative ring. For a selected row \(a_0\), two column indices \(l,j\), and a natural number \(k\), the peel operation keeps the monomials whose exponent at \((a_0,l)\) equals \(k\), then erases the exponents at \((a_0,l)\) and \((a_0,j)\). The first main result identifies the support of the peeled polynomial: every exponent that survives comes from an original monomial with \((a_0,l)\)-exponent \(k\), after those two erasures. The second main result shows that peeling preserves weighted homogeneity with respect to the multi-degree that merges column \(j\) into column \(l\), and that every exponent in the peeled support has zero \((a_0,l)\)- and \((a_0,j)\)-coordinates. The central idea is a splitting of each exponent vector into its erased part plus its two distinguished column contributions, which makes the weighted-degree calculation immediate.

Let
\[
I=\{0,\dots,r-1\}\times\{0,\dots,n-1\},
\]
and write \(X_{a,t}\) for the variable indexed by \((a,t)\in I\). An exponent vector is a finitely supported function \(\alpha:I\to\mathbb N\); the corresponding monomial is
\[
X^\alpha=\prod_{(a,t)\in I}X_{a,t}^{\alpha(a,t)}.
\]
For a polynomial \(g\in B[X_{a,t}]\), let \(c_\alpha(g)\in B\) be the coefficient of \(X^\alpha\), and let
\[
\operatorname{supp}(g)=\{\alpha:c_\alpha(g)\ne0\}.
\]
For \((a,t)\in I\), let \(E_{a,t}\) denote the operation on exponent vectors that sets the \((a,t)\)-coordinate to zero. Let \(e_{a,t}\) be the unit exponent vector with value \(1\) at \((a,t)\) and \(0\) elsewhere.

For \(l,j\in\{0,\dots,n-1\}\), \(a_0\in\{0,\dots,r-1\}\), and \(k\in\mathbb N\), define the peel operation by
\[
P_{l,j,a_0,k}(g)
=
\sum_{\substack{\alpha\in\operatorname{supp}(g)\\ \alpha(a_0,l)=k}}
c_\alpha(g)\,
X^{\,E_{a_0,j}(E_{a_0,l}(\alpha))}.
\]
Thus the exponent is first erased at \((a_0,l)\), then at \((a_0,j)\).

For \(l,j\in\{0,\dots,n-1\}\), define the merging map \(p_{l,j}:I\to\mathbb N^{(I)}\) by
\[
p_{l,j}(a,t)=
\begin{cases}
e_{a,l},& t=j,\\
e_{a,t},& t\ne j.
\end{cases}
\]
The associated weighted degree of an exponent vector \(\alpha\) is
\[
W_{l,j}(\alpha)
=
\sum_{(a,t)\in I}\alpha(a,t)\,p_{l,j}(a,t),
\]
with the sum taken in the free commutative monoid of finitely supported exponent vectors. A polynomial \(g\) is weighted homogeneous of degree \(\omega\) with respect to \(W_{l,j}\) if \(W_{l,j}(\alpha)=\omega\) for every \(\alpha\in\operatorname{supp}(g)\).

<!-- lean: Formalism.GradedWeylDivisibility.lcpeel_support -->
**Theorem 1 (Support of the peel).** Let \(B\) be a commutative ring, \(r,n\in\mathbb N\), \(l,j\in\{0,\dots,n-1\}\), \(a_0\in\{0,\dots,r-1\}\), \(k\in\mathbb N\), and \(g\in B[X_{a,t}]\). Let \(\delta\) be an exponent vector. If the coefficient of \(X^\delta\) in \(P_{l,j,a_0,k}(g)\) is nonzero, then there exists an exponent vector \(\eta\in\operatorname{supp}(g)\) such that
\[
\eta(a_0,l)=k
\qquad\text{and}\qquad
\delta=E_{a_0,j}\bigl(E_{a_0,l}(\eta)\bigr).
\]

**Proof.** By definition, \(P_{l,j,a_0,k}(g)\) is the finite sum over all \(\eta\in\operatorname{supp}(g)\) satisfying \(\eta(a_0,l)=k\) of the monomials
\[
c_\eta(g)\,X^{\,E_{a_0,j}(E_{a_0,l}(\eta))}.
\]
The coefficient of \(X^\delta\) in a finite sum is the sum of the coefficients of \(X^\delta\) in the summands. Since this total coefficient is nonzero, at least one summand has nonzero coefficient at \(\delta\). For that summand, indexed by some \(\eta\), the filter condition gives \(\eta(a_0,l)=k\), and \(\eta\) lies in \(\operatorname{supp}(g)\). The monomial with exponent \(\varepsilon=E_{a_0,j}(E_{a_0,l}(\eta))\) and coefficient \(c_\eta(g)\) contributes \(c_\eta(g)\) to the coefficient of \(X^\delta\) when \(\delta=\varepsilon\), and contributes \(0\) otherwise. Nonvanishing therefore forces \(\delta=\varepsilon\). This proves the claim.

We next record the elementary calculation used in the homogeneity theorem. Fix distinct \(l,j\) and \(a_0\), and write \(W=W_{l,j}\). For an exponent vector \(\alpha\), put
\[
\alpha^\ast=E_{a_0,j}\bigl(E_{a_0,l}(\alpha)\bigr).
\]
Since \(l\ne j\), the coordinates \((a_0,l)\) and \((a_0,j)\) are distinct, and the erased part plus the two distinguished contributions reconstructs \(\alpha\):
\[
\alpha=\alpha^\ast+\alpha(a_0,l)e_{a_0,l}+\alpha(a_0,j)e_{a_0,j}.
\]
The merging map sends both \(e_{a_0,l}\) and \(e_{a_0,j}\) to \(e_{a_0,l}\). Since \(\alpha^\ast\) has zero \((a_0,l)\)- and \((a_0,j)\)-coordinates, \(W(\alpha^\ast)\) has zero \((a_0,l)\)-coordinate. Therefore
\[
W(\alpha)
=
W(\alpha^\ast)+\bigl(\alpha(a_0,l)+\alpha(a_0,j)\bigr)e_{a_0,l}.
\]
Thus \(W(\alpha^\ast)\) is obtained from \(W(\alpha)\) by erasing the \((a_0,l)\)-coordinate. In particular, if \(W(\alpha)=\omega\), then
\[
W(\alpha^\ast)=E_{a_0,l}(\omega).
\]

<!-- lean: Formalism.GradedWeylDivisibility.sliceHomogeneous -->
**Theorem 2 (Peel homogeneity).** Let \(B\) be a commutative ring, \(r,n\in\mathbb N\), and let \(l,j\in\{0,\dots,n-1\}\) with \(l\ne j\). For every \(a_0\in\{0,\dots,r-1\}\), every exponent vector \(\omega\), every \(k\in\mathbb N\), and every \(g\in B[X_{a,t}]\), if \(g\) is weighted homogeneous of degree \(\omega\) with respect to \(W_{l,j}\), then:

1. \(P_{l,j,a_0,k}(g)\) is weighted homogeneous of degree \(E_{a_0,l}(\omega)\) with respect to \(W_{l,j}\);
2. every exponent vector in \(\operatorname{supp}\bigl(P_{l,j,a_0,k}(g)\bigr)\) has zero \((a_0,l)\)- and \((a_0,j)\)-coordinates.

**Proof.** For the first assertion, let \(\rho\) be an exponent vector in the support of \(P_{l,j,a_0,k}(g)\). By definition of support, its coefficient in the peeled polynomial is nonzero, so Theorem 1 gives an exponent vector \(\eta\in\operatorname{supp}(g)\) such that
\[
\eta(a_0,l)=k
\qquad\text{and}\qquad
\rho=E_{a_0,j}\bigl(E_{a_0,l}(\eta)\bigr).
\]
Because \(g\) is weighted homogeneous of degree \(\omega\), we have \(W_{l,j}(\eta)=\omega\). The auxiliary calculation with \(\eta^\ast=\rho\) then yields
\[
W_{l,j}(\rho)=E_{a_0,l}(\omega).
\]
Hence every exponent in the peeled support has weighted degree \(E_{a_0,l}(\omega)\), proving weighted homogeneity.

For the second assertion, let again \(\rho\in\operatorname{supp}(P_{l,j,a_0,k}(g))\). Theorem 1 writes
\[
\rho=E_{a_0,j}\bigl(E_{a_0,l}(\eta)\bigr)
\]
for some \(\eta\in\operatorname{supp}(g)\). The inner erasure sets the \((a_0,l)\)-coordinate to zero, and the outer erasure sets the \((a_0,j)\)-coordinate to zero. Since \(l\ne j\), these are distinct coordinates, so both coordinates of \(\rho\) vanish:
\[
\rho(a_0,l)=0
\qquad\text{and}\qquad
\rho(a_0,j)=0.
\]
This proves the support condition.
