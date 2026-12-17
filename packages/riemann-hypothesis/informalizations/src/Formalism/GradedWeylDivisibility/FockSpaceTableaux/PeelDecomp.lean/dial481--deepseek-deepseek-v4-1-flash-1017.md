---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/PeelDecomp.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(B\) be a commutative ring. Fix nonnegative integers \(r,n\), a row \(a_0\in\{0,\dots,r-1\}\), and two distinct columns \(l\neq j\) in \(\{0,\dots,n-1\}\). Write \(X_{a,t}\) for the polynomial variable indexed by the row \(a\) and column \(t\). For an exponent vector \(m\) on row-column pairs, let
\[
X^m=\prod_{a,t} X_{a,t}^{m(a,t)}
\]
be the corresponding monomial.

Define the pairing map \(\Pi_{l,j}\) on exponent vectors by identifying, in each row, the two columns \(l\) and \(j\): the \((a,l)\)-coordinate of \(\Pi_{l,j}m\) is \(m(a,l)+m(a,j)\), the \((a,j)\)-coordinate is \(0\), and all other coordinates are unchanged. Thus \(\Pi_{l,j}m=\omega\) means in particular that for every row \(a\),
\[
m(a,l)+m(a,j)=\omega(a,l).
\]

For a polynomial \(h\) and a natural number \(k\), define the peeling operator \(\operatorname{Peel}_{l,j,a_0,k}(h)\) as follows. Take the sum of the monomial terms of \(h\) whose exponent vector \(m\) satisfies \(m(a_0,l)=k\), and in each such monomial delete the two exponents at \((a_0,l)\) and \((a_0,j)\), keeping all other exponents and the same coefficient. Equivalently, if \(c_m\) is the coefficient of \(X^m\) in \(h\), then
\[
\operatorname{Peel}_{l,j,a_0,k}(h)
=
\sum_{\substack{m\in\operatorname{supp}(h)\\ m(a_0,l)=k}}
c_m\,X^{\,m-m(a_0,l)e_{a_0,l}-m(a_0,j)e_{a_0,j}},
\]
where \(e_{a,t}\) is the standard exponent vector with a \(1\) in position \((a,t)\) and \(0\) elsewhere. This is a finite sum because \(h\) has finite support.

<!-- lean: Formalism.GradedWeylDivisibility.peelDecomposition -->
**Theorem 1 (Peeling decomposition).** Let \(\omega\) be a finitely supported natural-valued degree vector on row-column pairs. Suppose \(g\) is homogeneous of degree \(\omega\) for the pairing \(\Pi_{l,j}\): for every monomial exponent \(m\) occurring in \(g\), one has \(\Pi_{l,j}m=\omega\). Then
\[
g
=
\sum_{k=0}^{\omega(a_0,l)}
X_{a_0,l}^{\,k}\,
X_{a_0,j}^{\,\omega(a_0,l)-k}\,
\operatorname{Peel}_{l,j,a_0,k}(g).
\]

**Proof.** Write the monomial expansion of \(g\) as
\[
g=\sum_{m\in\operatorname{supp}(g)} c_m X^m,
\]
with coefficients \(c_m\in B\). Fix a monomial exponent \(m\) occurring in \(g\). By the homogeneity hypothesis, \(\Pi_{l,j}m=\omega\). Looking at the \((a_0,l)\)-coordinate of this equality gives
\[
m(a_0,l)+m(a_0,j)=\omega(a_0,l). \tag{1}
\]
Here the assumption \(l\neq j\) ensures that the two distinguished coordinates are distinct, so the pairing formula separates them cleanly.

Now fix \(k\) with \(0\le k\le \omega(a_0,l)\). Consider the product
\[
X_{a_0,l}^{k}X_{a_0,j}^{\omega(a_0,l)-k}
\operatorname{Peel}_{l,j,a_0,k}(g).
\]
The peeling operator selects precisely those monomials \(X^m\) of \(g\) for which \(m(a_0,l)=k\), after removing the exponents in the two distinguished variables. Multiplying by the two powers restores the exponent at \((a_0,l)\) to \(k\) and the exponent at \((a_0,j)\) to \(\omega(a_0,l)-k\). By (1), since \(m(a_0,l)=k\), we have
\[
m(a_0,j)=\omega(a_0,l)-k.
\]
Therefore the restored monomial is exactly the original monomial \(X^m\), with the same coefficient \(c_m\). Hence
\[
X_{a_0,l}^{k}X_{a_0,j}^{\omega(a_0,l)-k}
\operatorname{Peel}_{l,j,a_0,k}(g)
=
\sum_{\substack{m\in\operatorname{supp}(g)\\ m(a_0,l)=k}} c_m X^m.
\]

Finally, by (1) and nonnegativity of \(m(a_0,j)\), every occurring exponent satisfies \(0\le m(a_0,l)\le \omega(a_0,l)\). Thus the fibers \(\{m:m(a_0,l)=k\}\), for \(k=0,\dots,\omega(a_0,l)\), form a finite partition of the support of \(g\). Summing the displayed identity over these \(k\) gives
\[
\sum_{k=0}^{\omega(a_0,l)}
X_{a_0,l}^{k}X_{a_0,j}^{\omega(a_0,l)-k}
\operatorname{Peel}_{l,j,a_0,k}(g)
=
\sum_{m\in\operatorname{supp}(g)} c_m X^m
=
g.
\]
This is the desired decomposition.
