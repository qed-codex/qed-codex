---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LeadInterlaced.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves two facts in the polynomial model of the graded Weyl/Fock-space setting. The main result is a reduction theorem: three structural hypotheses—degree compatibility for a column-add operation, stability of the leading exponent under weighted homogeneous components, and a two-column interlacing estimate—imply that every nonzero element of the dual Weyl space has interlaced leading exponent. The key auxiliary observation is that marking every original polynomial variable by the “original” part of a two-part variable set makes the extra part absent, so the degree in that extra variable is zero.

We use the following notation. Let \(B\) be a commutative ring, let \(\Sigma\) be a set, and let \(B[\Sigma]\) denote the polynomial ring with variables indexed by \(\Sigma\). Adjoin one extra variable \(\star\notin\Sigma\) to form the variable set \(\Sigma\sqcup\{\star\}\), which has an “original” part and one extra part. Let \(\rho_\Sigma:B[\Sigma]\to B[\Sigma\sqcup\{\star\}]\) be the injective renaming that sends each original variable \(x\in\Sigma\) to the corresponding original variable in \(\Sigma\sqcup\{\star\}\). Let \(\deg_\star\) denote the degree in the single extra variable \(\star\).

<!-- lean: Formalism.GradedWeylDivisibility.lclint_degreeOf_none_rename_some -->
**Lemma 1 (No extra-variable degree after marking original variables).** For every commutative ring \(B\), every set \(\Sigma\), and every polynomial \(p\in B[\Sigma]\), the degree in \(\star\) of the renamed polynomial \(\rho_\Sigma(p)\) is zero:
\[
\deg_\star\bigl(\rho_\Sigma(p)\bigr)=0.
\]

Proof. The support of \(\rho_\Sigma(p)\) is obtained from the support of \(p\) by applying the injective renaming to exponent vectors. Hence every exponent vector occurring in \(\rho_\Sigma(p)\) lies in the image of the original variable set, so its coefficient at \(\star\) is zero. Therefore the maximum exponent of \(\star\) among monomials of \(\rho_\Sigma(p)\) is \(0\), which is exactly \(\deg_\star(\rho_\Sigma(p))=0\). This uses only the injectivity of the renaming and the fact that the extra variable \(\star\) is not in the image of the original variable set.

For the main theorem, let \(r,n\in\mathbb N\), and set
\[
X_{r,n}=\{0,\dots,r-1\}\times\{0,\dots,n-1\}.
\]
We think of the first coordinate as a row index and the second as a column index. Write \(\mathbb N^{(X_{r,n})}\) for the finitely supported exponent vectors on \(X_{r,n}\). Enumerate \(X_{r,n}\) in column-major order via the bijection \(\kappa(a,t)=a+rt\in\{0,\dots,rn-1\}\). The column-lexicographic monomial order \(\preceq\) on \(\mathbb N^{(X_{r,n})}\) compares exponent vectors lexicographically after reindexing by \(\kappa\): for \(m\ne m'\), \(m\prec m'\) if and only if at the least \(\kappa(a,t)\) where \(m(a,t)\ne m'(a,t)\), one has \(m(a,t)<m'(a,t)\). For any polynomial \(f\in B[X_{r,n}]\), let \(\operatorname{LE}(f)\in\mathbb N^{(X_{r,n})}\) denote its leading exponent with respect to \(\preceq\) (the maximum exponent vector in the support of \(f\) when \(f\ne0\), and \(\operatorname{LE}(0)=0\)).

For columns \(l,j\), let
\[
C_{l,j}:B[X_{r,n}]\to B[X_{r,n}\sqcup\{\star\}]
\]
be the column-add generator, the \(B\)-algebra homomorphism sending \(x_{(a,j)}\mapsto x_{(a,j)}+x_\star x_{(a,l)}\) and \(x_{(a,t)}\mapsto x_{(a,t)}\) for \(t\neq j\). Let \(w_{l,j}:X_{r,n}\to\mathbb N^{(X_{r,n})}\) be the two-column weight sending \((a,j)\) to the unit basis vector at \((a,l)\) and every other \((a,t)\) to the unit basis vector at \((a,t)\). For a weight map \(w:X_{r,n}\to M\) into an additive commutative monoid \(M\) and a weight value \(q\in M\), let \(f_{w,q}\) denote the weighted homogeneous component of \(f\) of weight \(q\): the sum of all monomials of \(f\) whose total weight is \(q\).

For \(s\in\mathbb N\) and columns \(l,j\), an exponent vector \(m\in\mathbb N^{(X_{r,n})}\) satisfies the single-pair interlacing condition at threshold \(s\), denoted \(\operatorname{Int}_{s,l,j}(m)\), if for every row \(a\in\{0,\dots,r-1\}\),
\[
\sum_{b\le a} m(b,j) \le s + \sum_{b<a} m(b,l).
\]

The three structural hypotheses are as follows.

1. Degree compatibility. For every commutative ring \(B\), every \(l,j\), every weight value \(\omega\in\mathbb N^{(X_{r,n})}\), every \(s\in\mathbb N\), and every \(f\in B[X_{r,n}]\), if
\[
\deg_\star\bigl(C_{l,j}(f)\bigr)\le s,
\]
then
\[
\deg_\star\bigl(C_{l,j}(f_{w_{l,j},\omega})\bigr)\le s.
\]

2. Leading-component stability. For every commutative ring \(R\), every additive commutative monoid \(M\), every weight map \(w:X_{r,n}\to M\), and every \(f\in R[X_{r,n}]\), if \(d=\operatorname{LE}(f)\) and
\[
q=\sum_{x\in X_{r,n}} d(x)\,w(x)\in M,
\]
then
\[
\operatorname{LE}(f_{w,q})=d.
\]

3. Two-column interlacing. For every commutative ring \(B\) that is a domain, every \(l<j\), every \(a_0,s\in\mathbb N\), every \(\omega\in\mathbb N^{(X_{r,n})}\), and every nonzero polynomial \(g\in B[X_{r,n}]\), if \(g\) is weighted homogeneous of weight \(\omega\) for \(w_{l,j}\), if
\[
\omega(b,l)=0
\]
for every row \(b\) with \(b<a_0\), and if
\[
\deg_\star\bigl(C_{l,j}(g)\bigr)\le s,
\]
then the leading exponent \(\operatorname{LE}(g)\) satisfies \(\operatorname{Int}_{s,l,j}(\operatorname{LE}(g))\).

Define the column weight \(w_{\mathrm{col}}:X_{r,n}\to\mathbb N^n\) by sending \((a,t)\) to the \(t\)-th standard basis vector \(e_t\in\mathbb N^n\); thus a polynomial \(f\in B[X_{r,n}]\) is weighted homogeneous of column degree \(\nu:\{0,\dots,n-1\}\to\mathbb N\) if every exponent vector \(m\) in the support of \(f\) satisfies \(\sum_{a=0}^{r-1} m(a,t)=\nu(t)\) for every column \(t\in\{0,\dots,n-1\}\). For a parameter \(\nu:\{0,\dots,n-1\}\to\mathbb N\), let \(D_{B,r,n,\nu}\subset B[X_{r,n}]\) be the dual Weyl space, consisting of all polynomials that are weighted homogeneous of column degree \(\nu\) and satisfy \(C_{l,j}(f)=\rho_{X_{r,n}}(f)\) for all \(l<j\). In particular, if \(f\in D_{B,r,n,\nu}\) and \(l<j\), then
\[
C_{l,j}(f)=\rho_{X_{r,n}}(f).
\]
The global interlacing predicate \(\operatorname{Intl}(d)\) means that for every adjacent pair of columns \(l,j\) with \(j=l+1\), the single-pair condition \(\operatorname{Int}_{0,l,j}(d)\) holds.

<!-- lean: Formalism.GradedWeylDivisibility.leadInterlaced_of -->
**Theorem 2 (Lead interlacing from the three structural hypotheses).** Assume the three structural hypotheses above. Let \(B\) be a commutative ring that is a domain, let \(r,n\in\mathbb N\), let \(\nu:\{0,\dots,n-1\}\to\mathbb N\), and let \(f\in D_{B,r,n,\nu}\) be nonzero. Then the leading exponent of \(f\) is interlaced:
\[
\operatorname{Intl}\bigl(\operatorname{LE}(f)\bigr).
\]

Proof. Fix an adjacent pair of columns \(l,j\) with \(j=l+1\), so in particular \(l<j\). Let
\[
d=\operatorname{LE}(f)\in\mathbb N^{(X_{r,n})}
\]
be the leading exponent of \(f\). Set
\[
q=\sum_{x\in X_{r,n}} d(x)\,w_{l,j}(x)\in\mathbb N^{(X_{r,n})},
\]
and let
\[
h=f_{w_{l,j},q}
\]
be the weighted homogeneous component of \(f\) of weight \(q\).

By leading-component stability applied to \(f\), the weighted homogeneous component \(h\) has the same leading exponent as \(f\):
\[
\operatorname{LE}(h)=d.
\]
Moreover, the coefficient of \(d\) in \(h\) equals the coefficient of \(d\) in \(f\): the monomial with exponent \(d\) has weight exactly \(q\), so it is retained in the component of weight \(q\), and no other monomial contributes to the coefficient at \(d\). Since \(f\) is nonzero and \(d\) is its leading exponent, the coefficient of \(d\) in \(f\) is nonzero. Hence the coefficient of \(d\) in \(h\) is nonzero, and therefore \(h\neq 0\).

Because \(f\) lies in the dual Weyl space and \(l<j\), we have
\[
C_{l,j}(f)=\rho_{X_{r,n}}(f).
\]
By Lemma 1, \(\deg_\star(\rho_{X_{r,n}}(f))=0\), so
\[
\deg_\star\bigl(C_{l,j}(f)\bigr)=0\le 0.
\]
Now apply degree compatibility with threshold \(s=0\) and weight value \(q\). It gives
\[
\deg_\star\bigl(C_{l,j}(h)\bigr)\le 0.
\]
The polynomial \(h\) is weighted homogeneous of weight \(q\) for \(w_{l,j}\), by construction as a weighted homogeneous component. The vanishing condition in the two-column hypothesis is vacuous when \(a_0=0\), since there are no rows \(b\) with \(b<0\). Therefore the two-column interlacing hypothesis applies to \(h\), with \(a_0=0\), \(s=0\), and weight \(\omega=q\). It yields
\[
\operatorname{Int}_{0,l,j}\bigl(\operatorname{LE}(h)\bigr).
\]
Using \(\operatorname{LE}(h)=d\), this becomes
\[
\operatorname{Int}_{0,l,j}(d).
\]
Since the adjacent pair \(l,j\) with \(j=l+1\) was arbitrary, the single-pair conditions hold for all adjacent columns. Hence
\[
\operatorname{Intl}(d)=\operatorname{Intl}\bigl(\operatorname{LE}(f)\bigr),
\]
as required. This proves the theorem.
