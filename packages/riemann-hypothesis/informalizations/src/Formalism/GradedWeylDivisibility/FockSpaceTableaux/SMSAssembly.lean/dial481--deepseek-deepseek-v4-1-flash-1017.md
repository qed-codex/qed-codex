---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/SMSAssembly.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves a single assembly theorem: four imported hypotheses together imply the standard monomial span description of the dual Weyl module. At the formal level, the imported proposition `SMSAssembly` is the curried implication from `ColumnLexBideterminant` to `ColSums` to `SSYTExists` to `LeadInterlaced` to `StandardMonomialSpanDomain`; it is a proposition definition, not an assumed fact. The theorem below proves this proposition.

Let \(B\) be a commutative integral domain, fix natural numbers \(r,n\), and let \(\nu:\{0,\dots,n-1\}\to\mathbb N\) be a weight vector. Write \(B[X_{i,t}]\) for the polynomial ring in commuting variables \(X_{i,t}\) indexed by \((i,t)\in\{0,\dots,r-1\}\times\{0,\dots,n-1\}\). An exponent vector is a finitely supported function \(m:\{0,\dots,r-1\}\times\{0,\dots,n-1\}\to\mathbb N\), with corresponding monomial \(X^m=\prod_{i,t}X_{i,t}^{m(i,t)}\). The column weight of \(X_{i,t}\) is the standard basis vector \(e_t\in\mathbb N^n\); a polynomial \(f\in B[X_{i,t}]\) is column-weighted homogeneous of weight \(\nu\) if every \(m\in\operatorname{supp}(f)\) satisfies \(\sum_{i=0}^{r-1}m(i,t)=\nu(t)\) for all \(0\le t<n\). For \(0\le l<j<n\), let \(\Phi_{l,j}:B[X_{i,t}]\to B[Y,X_{i,t}]\) be the \(B\)-algebra homomorphism sending \(X_{i,j}\mapsto X_{i,j}+Y X_{i,l}\) and \(X_{i,t}\mapsto X_{i,t}\) for \(t\ne j\), and let \(\varepsilon:B[X_{i,t}]\to B[Y,X_{i,t}]\) be the canonical inclusion sending \(X_{i,t}\mapsto X_{i,t}\). The dual Weyl submodule \(\mathcal D_{B,r,n,\nu}\subseteq B[X_{i,t}]\) is the \(B\)-submodule of all polynomials \(f\) that are column-weighted homogeneous of weight \(\nu\) and satisfy \(\Phi_{l,j}(f)=\varepsilon(f)\) for all \(0\le l<j<n\).

For a finite number of columns \(K\in\mathbb N\), a column-height vector \(s=(s_0,\dots,s_{K-1})\) with \(0\le s_k\le n\), and row maps \(I_k:\{0,\dots,s_k-1\}\to\{0,\dots,r-1\}\), the initial minor of column \(k\) is \(\Delta_{I_k}^{(s_k)}=\det(X_{I_k(p),q})_{0\le p,q<s_k}\), the bideterminant is
\[
b_{s,I}=\prod_{k=0}^{K-1}\Delta_{I_k}^{(s_k)},
\]
the shape degree \(\operatorname{sh}(s):\{0,\dots,n-1\}\to\mathbb N\) is \(\operatorname{sh}(s)(t)=\#\{k\in\{0,\dots,K-1\}:t<s_k\}\), and the bideterminant exponent vector is
\[
\operatorname{be}(s,I)=\sum_{k=0}^{K-1}\sum_{p=0}^{s_k-1}e_{(I_k(p),p)},
\]
where \(e_{(i,t)}\) is the unit exponent vector with \(1\) at \((i,t)\) and \(0\) elsewhere. Let
\[
\mathcal S_{B,r,n,\nu}
=
\operatorname{span}_{B}\{\, b_{s,I} : \operatorname{sh}(s)=\nu \,\},
\]
where the span is taken over all finite \(K\), all column-height vectors \(s\) with \(0\le s_k\le n\), and all row maps \(I_k:\{0,\dots,s_k-1\}\to\{0,\dots,r-1\}\). The standard monomial span domain property `StandardMonomialSpanDomain` asserts that for every commutative integral domain \(B\), all \(r,n\in\mathbb N\), and every \(\nu:\{0,\dots,n-1\}\to\mathbb N\),
\[
\mathcal D_{B,r,n,\nu} = \mathcal S_{B,r,n,\nu}.
\]

Let \(\prec_{r,n}\) be the column-lexicographic monomial order on exponent vectors \(m:\{0,\dots,r-1\}\times\{0,\dots,n-1\}\to\mathbb N\), obtained by transporting the lexicographic order along the column-major bijection \(\kappa_{r,n}(i,t)=tr+i\). For \(f\in B[X_{i,t}]\), let \(\operatorname{deg}_{\mathrm{colLex}}(f)\) denote the \(\prec_{r,n}\)-leading exponent of \(f\) (the maximum element of \(\operatorname{supp}(f)\) for \(f\ne 0\), and \(0\) for \(f=0\)) and let \(\operatorname{lc}(f)\) be the coefficient of \(X^{\operatorname{deg}_{\mathrm{colLex}}(f)}\) in \(f\). An exponent vector \(m\) is *interlaced* if for all adjacent columns \(l,j\in\{0,\dots,n-1\}\) with \(j=l+1\) and every row \(a\in\{0,\dots,r-1\}\),
\[
\sum_{b\le a}m(b,j)\le \sum_{b<a}m(b,l).
\]

The four imported hypotheses state the following:
1. `ColumnLexBideterminant`: for every nontrivial commutative ring \(R\), all \(r,n,K\in\mathbb N\), all \(s_k\le n\), and all strictly increasing row maps \(I_k:\{0,\dots,s_k-1\}\to\{0,\dots,r-1\}\), one has \(\operatorname{deg}_{\mathrm{colLex}}(b_{s,I})=\operatorname{be}(s,I)\) and \(\operatorname{lc}(b_{s,I})=1\).
2. `ColSums`: for every commutative ring \(R\), all \(r,n,\nu\), every \(f\in\mathcal D_{R,r,n,\nu}\), every \(m\in\operatorname{supp}(f)\), and every column \(t\in\{0,\dots,n-1\}\), one has \(\sum_{a=0}^{r-1}m(a,t)=\nu(t)\).
3. `SSYTExists`: for all \(r,n,\nu\) and every interlaced exponent vector \(m\) with column sums \(\sum_{a=0}^{r-1}m(a,t)=\nu(t)\) for all \(t\), there exist \(K\in\mathbb N\), \(s_k\le n\), and strictly increasing row maps \(I_k:\{0,\dots,s_k-1\}\to\{0,\dots,r-1\}\) such that \(\operatorname{sh}(s)=\nu\) and \(\operatorname{be}(s,I)=m\).
4. `LeadInterlaced`: for every commutative integral domain \(B\), all \(r,n,\nu\), and every nonzero \(f\in\mathcal D_{B,r,n,\nu}\), the leading exponent \(\operatorname{deg}_{\mathrm{colLex}}(f)\) is interlaced.

<!-- lean: Formalism.GradedWeylDivisibility.semistandard_module_assembly -->
**Theorem (Semistandard module assembly).** The proposition `SMSAssembly` holds. Equivalently, assume the four hypotheses `ColumnLexBideterminant`, `ColSums`, `SSYTExists`, and `LeadInterlaced` above. Then for every commutative integral domain \(B\), all \(r,n\in\mathbb N\), and every \(\nu:\{0,\dots,n-1\}\to\mathbb N\), the dual Weyl module equals the \(B\)-linear span of all bideterminants whose shape degree is \(\nu\):
\[
\mathcal D_{B,r,n,\nu} = \mathcal S_{B,r,n,\nu}.
\]

**Proof.** We prove the two inclusions.

First, let \(f\in \mathcal D_{B,r,n,\nu}\). We show \(f\in \mathcal S_{B,r,n,\nu}\) by well-founded induction on the column-lexicographic degree of \(f\). More precisely, the induction statement is: for every \(d\) and every \(f\in \mathcal D_{B,r,n,\nu}\), if the column-lexicographic degree of \(f\) represents \(d\), then \(f\in \mathcal S_{B,r,n,\nu}\). If \(f=0\), then \(f\) lies in the span because a span is a submodule. Suppose \(f\ne 0\). Its leading monomial lies in its support. The column-sums hypothesis applies to \(f\) and its leading monomial, and the leading-interlacing hypothesis applies to \(f\) because \(f\ne 0\). The semistandard tableau existence hypothesis then produces \(K,s,I\) with \(0\le s_k\le n\), \(\operatorname{sh}(s)=\nu\), together with the comparison datum for the bideterminant hypothesis and an exponent comparison.

Applying the column-lexicographic bideterminant hypothesis to this tableau gives a degree comparison for \(b_{s,I}\) and the fact that \(b_{s,I}\) is monic. Chaining the degree comparison with the exponent comparison from the tableau shows that \(b_{s,I}\) and \(f\) have the same column-lexicographic degree, hence the same leading monomial. By the imported bideterminant membership theorem (`BideterminantMem`: for every commutative ring \(R\), all \(r,n,K\in\mathbb N\), all \(s_k\le n\), and all row maps \(I_k\), one has \(b_{s,I}\in\mathcal D_{R,r,n,\operatorname{sh}(s)}\)), \(b_{s,I}\) lies in the dual Weyl module for shape degree \(\operatorname{sh}(s)\); since \(\operatorname{sh}(s)=\nu\), it lies in \(\mathcal D_{B,r,n,\nu}\). Also \(b_{s,I}\) is one of the generators of \(\mathcal S_{B,r,n,\nu}\).

Let \(c=\operatorname{lc}(f)\) be the leading coefficient of \(f\) with respect to the column-lexicographic order. Since \(b_{s,I}\) is monic and has the same leading monomial as \(f\), the polynomial \(c\,b_{s,I}\) has leading coefficient \(c\) and the same leading monomial as \(f\). Because \(\mathcal D_{B,r,n,\nu}\) is a \(B\)-submodule, the difference
\[
f-c\,b_{s,I}
\]
again lies in \(\mathcal D_{B,r,n,\nu}\). If this difference is zero, it lies in \(\mathcal S_{B,r,n,\nu}\). If it is nonzero, the leading-term cancellation lemma for the column-lexicographic order — subtracting \(c\) times a monic polynomial whose leading monomial equals that of \(f\) strictly lowers the column-lexicographic degree — shows that the difference has strictly smaller column-lexicographic degree than \(f\). The induction hypothesis therefore applies to the difference, so it lies in \(\mathcal S_{B,r,n,\nu}\). Since \(b_{s,I}\) is a generator of the span, \(c\,b_{s,I}\in \mathcal S_{B,r,n,\nu}\). Hence
\[
f=(f-c\,b_{s,I})+c\,b_{s,I}
\]
lies in \(\mathcal S_{B,r,n,\nu}\). This proves \(\mathcal D_{B,r,n,\nu}\subseteq \mathcal S_{B,r,n,\nu}\).

Conversely, every generator \(b_{s,I}\) with \(\operatorname{sh}(s)=\nu\) lies in \(\mathcal D_{B,r,n,\nu}\) by the imported bideterminant membership theorem (`BideterminantMem`). Since \(\mathcal D_{B,r,n,\nu}\) is a \(B\)-submodule, it contains the entire span of these generators, so \(\mathcal S_{B,r,n,\nu}\subseteq \mathcal D_{B,r,n,\nu}\).

Together the two inclusions give \(\mathcal D_{B,r,n,\nu}=\mathcal S_{B,r,n,\nu}\), as required.
