---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/PeelLead.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is the **slice-leading identity** for weighted homogeneous polynomials. It says that after one fixes a pair of columns \(l<j\), collapses their weights to the column \(l\), and peels off the largest surviving exponent in that column, the column-major lexicographic leading exponent of the original polynomial is obtained by restoring the complementary exponent in column \(j\) and adding the leading exponent of the peeled polynomial. The central idea is to compare the leading monomial of the original polynomial with the monomial obtained by lifting the leading monomial of the peeled polynomial back through the paired-weight homogeneity relation.

Let \(R\) be a commutative domain. Fix integers \(r,n\ge 0\), and write the variables as \(x_{b,t}\) for rows \(b\in\{0,\dots,r-1\}\) and columns \(t\in\{0,\dots,n-1\}\). An exponent vector is a finitely supported function
\[
m:\{0,\dots,r-1\}\times\{0,\dots,n-1\}\to \mathbb N,
\]
and we write
\[
X^m=\prod_{b,t} x_{b,t}^{m(b,t)}.
\]
For a polynomial \(h\), its support is the set of exponent vectors \(m\) for which the coefficient of \(X^m\) in \(h\) is nonzero.

Fix columns \(l<j\). The paired weight map \(W_{l,j}\) sends an exponent vector \(m\) to the exponent vector \(W_{l,j}(m)\) defined by
\[
W_{l,j}(m)(b,l)=m(b,l)+m(b,j),\qquad
W_{l,j}(m)(b,t)=m(b,t)\quad(t\ne l,j),\qquad
W_{l,j}(m)(b,j)=0.
\]
Thus the two columns \(l\) and \(j\) are collapsed to the single weight coordinate in column \(l\). A polynomial \(g\) is weighted homogeneous of weight \(\omega\) for this pairing if every monomial occurring in \(g\) has weighted exponent \(\omega\), i.e. \(W_{l,j}(m)=\omega\) for every \(m\) in the support of \(g\).

The column-major lexicographic order on exponent vectors compares two vectors by looking at the first variable in the order
\[
(0,0),(1,0),\dots,(r-1,0),(0,1),(1,1),\dots,(r-1,1),\dots,(0,n-1),\dots,(r-1,n-1),
\]
i.e. columns are read from left to right and rows from top to bottom within a column. At the first coordinate where the two exponent vectors differ, the larger exponent is declared larger. For a nonzero polynomial \(h\), let \(\operatorname{lead}_{\mathrm{colLex}}(h)\) denote the largest exponent vector in the support of \(h\) under this order.

Fix also a row \(a_0\). For an exponent vector \(m\), let \(\pi(m)\) be the exponent vector obtained from \(m\) by setting the two coordinates \((a_0,l)\) and \((a_0,j)\) to zero and leaving all other coordinates unchanged. For \(k\in\mathbb N\), define the peeled polynomial
\[
\operatorname{Peel}_k(g)
=
\sum_{\substack{m\in \operatorname{supp}(g)\\ m(a_0,l)=k}}
c_m X^{\pi(m)},
\]
where \(c_m\) is the coefficient of \(X^m\) in \(g\). Thus \(\operatorname{Peel}_k(g)\) keeps exactly the monomials whose \((a_0,l)\)-exponent is \(k\) and then deletes the two paired coordinates in row \(a_0\).

Let \(\varepsilon_{b,t}\) denote the standard basis exponent vector with value \(1\) at \((b,t)\) and value \(0\) elsewhere. All additions of exponent vectors are pointwise, and subtraction of natural numbers is truncated subtraction.

<!-- lean: Formalism.GradedWeylDivisibility.sliceLeading -->
**Theorem 1 (Slice-leading identity).** Let \(R\) be a commutative domain. Fix \(r,n\ge 0\), columns \(l<j\), a row \(a_0\), an exponent vector \(\omega\), a polynomial \(g\in R[x_{b,t}]\), and \(K\in\mathbb N\). Assume:

1. \(g\) is weighted homogeneous of weight \(\omega\) for the paired weight map \(W_{l,j}\);
2. for every row \(b<a_0\), one has \(\omega(b,l)=0\);
3. \(\operatorname{Peel}_K(g)\ne 0\);
4. for every \(k>K\), one has \(\operatorname{Peel}_k(g)=0\).

Then
\[
\operatorname{lead}_{\mathrm{colLex}}(g)
=
\varepsilon_{a_0,l}K
+
\varepsilon_{a_0,j}\bigl(\omega(a_0,l)-K\bigr)
+
\operatorname{lead}_{\mathrm{colLex}}\bigl(\operatorname{Peel}_K(g)\bigr).
\]
Under assumptions 1 and 3, the natural-number subtraction \(\omega(a_0,l)-K\) is the ordinary difference, because any monomial with \((a_0,l)\)-exponent \(K\) has its paired exponent in column \(j\) equal to \(\omega(a_0,l)-K\).

**Proof.** Put \(P_k=\operatorname{Peel}_k(g)\). By assumption 3, \(P_K\ne 0\), so its leading exponent
\[
d=\operatorname{lead}_{\mathrm{colLex}}(P_K)
\]
is defined. By the definition of the peel operation, \(d=\pi(m_0)\) for some exponent vector \(m_0\) in the support of \(g\) with \(m_0(a_0,l)=K\). Weighted homogeneity at row \(a_0\) gives
\[
K+m_0(a_0,j)=W_{l,j}(m_0)(a_0,l)=\omega(a_0,l),
\]
so \(m_0(a_0,j)=\omega(a_0,l)-K\). Since \(\pi(m_0)\) deletes the two coordinates \((a_0,l)\) and \((a_0,j)\), we may reconstruct \(m_0\) as
\[
m_0
=
\varepsilon_{a_0,l}K
+
\varepsilon_{a_0,j}\bigl(\omega(a_0,l)-K\bigr)
+
d. \tag{1}
\]

We now show that \(m_0\) is the column-major lexicographic leading exponent of \(g\). Let \(m\) be any exponent vector in the support of \(g\). There are three cases according to the value of \(m(a_0,l)\).

First suppose \(m(a_0,l)<K\). Consider any coordinate \((b,t)\) preceding \((a_0,l)\) in column-major order. Then either \(t<l\), or \(t=l\) and \(b<a_0\). If \(t<l\), then \(t\ne l,j\), so weighted homogeneity gives
\[
m(b,t)=\omega(b,t)=m_0(b,t).
\]
If \(t=l\) and \(b<a_0\), then assumption 2 gives \(\omega(b,l)=0\). Weighted homogeneity at row \(b\) gives
\[
m(b,l)+m(b,j)=0,\qquad m_0(b,l)+m_0(b,j)=0,
\]
so \(m(b,l)=m_0(b,l)=0\). Thus \(m\) and \(m_0\) agree at every coordinate before \((a_0,l)\), while at \((a_0,l)\) we have
\[
m(a_0,l)<K=m_0(a_0,l).
\]
Therefore \(m<m_0\) in column-major lexicographic order.

Next suppose \(m(a_0,l)=K\). By weighted homogeneity at row \(a_0\),
\[
m(a_0,j)=\omega(a_0,l)-K.
\]
Hence
\[
m
=
\varepsilon_{a_0,l}K
+
\varepsilon_{a_0,j}\bigl(\omega(a_0,l)-K\bigr)
+
\pi(m).
\]
Because \(m\) is in the support of \(g\), the coefficient of \(X^{\pi(m)}\) in \(P_K\) is the coefficient of \(X^m\) in \(g\): any other monomial of \(g\) with the same \((a_0,l)\)-exponent \(K\) and the same deletion \(\pi(m)\) would differ only in its \((a_0,j)\)-exponent, but weighted homogeneity forces that exponent to be \(\omega(a_0,l)-K\). Thus \(\pi(m)\) lies in the support of \(P_K\). Since \(d\) is the leading exponent of \(P_K\), we have \(\pi(m)\le d\). Adding the fixed exponent vector \(\varepsilon_{a_0,l}K+\varepsilon_{a_0,j}(\omega(a_0,l)-K)\) preserves the column-major order, so from (1) we get \(m\le m_0\).

Finally suppose \(m(a_0,l)>K\). As just noted, weighted homogeneity implies that the coefficient of \(X^{\pi(m)}\) in \(P_{m(a_0,l)}\) is exactly the coefficient of \(X^m\) in \(g\), which is nonzero because \(m\) is in the support of \(g\). Hence \(P_{m(a_0,l)}\ne 0\). But \(m(a_0,l)>K\), contradicting assumption 4. Therefore this case cannot occur.

Thus every support exponent of \(g\) is at most \(m_0\) under column-major order, and \(m_0\) itself lies in the support of \(g\). Hence
\[
\operatorname{lead}_{\mathrm{colLex}}(g)=m_0.
\]
Combining this with (1) gives the claimed identity.
