---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/FSatakeC.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

This module develops the elementary matrix-cell decomposition for a unitary group attached to a valued field with an involution, together with its consequences for spherical functions. The central results are: every element of the Borel subgroup times the maximal compact subgroup admits a cell decomposition
\[
b k = T(a)\,u\,k',
\]
where \(T(a)\) is a standard diagonal torus element, \(u\) is unipotent upper triangular, and \(k'\) lies in the maximal compact subgroup; the exponent vector \(a\) in this decomposition is unique; and spherical functions are constant on each such cell up to an explicitly computed character value. The final theorem is a vanishing statement: under the global spherical-existence hypothesis, a spherical function vanishes off the Borel-times-maximal-compact set.

The module does not prove the global spherical-existence hypothesis itself; that hypothesis is assumed in the final vanishing theorem.

## Setting and notation

Let \(L\) be a field equipped with a discrete multiplicative valuation \(v:L\to\Gamma\cup\{0\}\), where \(\Gamma\cong\mathbb Z\) is written multiplicatively with generator \(\gamma<1\) (corresponding to \(-1\in\mathbb Z\)). Define the additive valuation \(\operatorname{ord}:L\to\mathbb Z\) by setting \(\operatorname{ord}(0)=0\) and, for \(x\neq 0\), letting \(\operatorname{ord}(x)\) be the unique integer such that
\[
v(x)=\gamma^{\operatorname{ord}(x)}.
\]
Then the valuation ring is
\[
O_L=\{x\in L:\operatorname{ord}(x)\ge 0\}.
\]
Let \(\mathfrak m_L=\{x\in L:v(x)<1\}=\{0\}\cup\{x\in L:\operatorname{ord}(x)>0\}\) be its maximal ideal.

Fix a ring endomorphism \(\sigma:L\to L\) and a natural number \(n\). Let \(J\) be the anti-identity matrix of size \(n\), so \(J_{ij}=1\) if \(i+j+1=n\) and \(J_{ij}=0\) otherwise. For a matrix \(M\), put
\[
M^\ast={}^t\sigma(M),
\]
the transpose of the matrix obtained by applying \(\sigma\) entrywise. Define
\[
G_{\sigma,n}=\{g\in GL_n(L): g^\ast J g=J\}.
\]
This is a subgroup of \(GL_n(L)\). We write \(G=G_{\sigma,n}\).

Let \(\mathcal B\) be the set of upper triangular elements of \(G\):
\[
\mathcal B=\{b\in G: b_{ij}=0\text{ whenever }j<i\}.
\]
Let
\[
\mathcal K=G\cap GL_n(O_L)
\]
be the maximal compact subgroup of integral points. Let \(\mathcal U\) be the unipotent upper triangular subgroup:
\[
\mathcal U=\{u\in \mathcal B: u_{ii}=1\text{ for all }i\}.
\]

For \(\varpi\in L\), \(m\in\mathbb N\), and \(a=(a_0,\dots,a_{m-1})\in\mathbb Z^m\), define the diagonal matrix \(T_{\varpi,n,m}(a)\) by
\[
T_{\varpi,n,m}(a)_{ii}=
\begin{cases}
\varpi^{a_i}, & i<m,\\
\varpi^{-a_{n-1-i}}, & n-m\le i<n,\\
1, & \text{otherwise},
\end{cases}
\]
with the understanding that the first and last cases are used only when the indicated index ranges make sense. In all applications below, \(2m\le n\), so the two nontrivial ranges are disjoint.

A uniformizer is an element \(\varpi\in L\) with \(\operatorname{ord}(\varpi)=1\), equivalently \(v(\varpi)=\gamma\). We say that \((\varpi,\sigma,q)\) is unramified-involution data if:

1. \(\sigma^2=\mathrm{id}\);
2. \(\sigma\) preserves the valuation: \(\operatorname{ord}(\sigma(x))=\operatorname{ord}(x)\) for all \(x\in L\);
3. \(\sigma(\varpi)=\varpi\);
4. \(\operatorname{ord}(\varpi)=1\);
5. there exists \(x\in O_L\) such that \(\sigma(x)-x\) is a unit of \(O_L\);
6. \(q\ge 2\), and the residue field \(O_L/\mathfrak m_L\) has cardinality \(q^2\).

Let \(q_{\mathbb C}\) denote the image of the natural number \(q\) in \(\mathbb C\). For \(\alpha:\{0,\dots,m-1\}\to\mathbb C\) and \(b\in G\), define
\[
\chi_{q,\alpha}(b)=
\prod_{i=0}^{m-1}
\alpha_i^{\operatorname{ord}(b_{ii})}
q_{\mathbb C}^{-\operatorname{ord}(b_{ii})(n-1-2i)},
\]
with the convention that the factor is \(1\) if \(i\ge n\); in the applications below \(2m\le n\), so \(i<n\) automatically.

A function \(\phi:G\to\mathbb C\) is \((q,\alpha)\)-spherical if for all \(b\in\mathcal B\), \(k\in\mathcal K\), and \(g\in G\),
\[
\phi(b g k)=\chi_{q,\alpha}(b)\,\phi(g).
\]

The global spherical-existence property is the following statement. For every complete valued field \(L\) with the above structure, every uniformizer \(\varpi\), every endomorphism \(\sigma\), every \(q,n,m\) satisfying the unramified-involution conditions and \(2m\le n\le 2m+1\), and every \(\alpha:\{0,\dots,m-1\}\to\mathbb C\) with all \(\alpha_i\neq 0\), there exists a \((q,\alpha)\)-spherical function \(\phi_0\) such that \(\phi_0(1)=1\), and every \((q,\alpha)\)-spherical function \(\psi\) is a scalar multiple of \(\phi_0\):
\[
\psi(g)=\psi(1)\,\phi_0(g)\qquad(g\in G).
\]
This property is assumed, not proved, in the final theorem below.

## Matrix and diagonal facts

<!-- lean: Formalism.UG.P.fSatake_borel_of_diag -->
**Theorem 1 (Diagonal elements are upper triangular).** Let \(d\in G\) and suppose that the matrix of \(d\) is diagonal, say \(d_{\mathrm{mat}}=\operatorname{diag}(e_0,\dots,e_{n-1})\). Then \(d\in\mathcal B\).

*Proof.* If \(j<i\), then the \((i,j)\)-entry of a diagonal matrix is \(0\). Hence \(d\) is upper triangular. \(\square\)

<!-- lean: Formalism.UG.P.fSatake_borel_one -->
**Theorem 2 (The identity is upper triangular).** The identity element of \(G\) lies in \(\mathcal B\).

*Proof.* The identity matrix is diagonal, so this follows from Theorem 1 with all diagonal entries equal to \(1\). \(\square\)

<!-- lean: Formalism.UG.P.fSatake_ne_zero_of_borel -->
**Theorem 3 (Upper triangular unitary elements have nonzero diagonal entries).** If \(b\in\mathcal B\), then \(b_{ii}\neq 0\) for every \(i\).

*Proof.* Since \(b\) is upper triangular, its determinant is the product of its diagonal entries:
\[
\det(b)=\prod_{i=0}^{n-1} b_{ii}.
\]
Because \(b\in G\subseteq GL_n(L)\), the determinant is nonzero. If some \(b_{ii}\) were zero, the product would be zero, a contradiction. \(\square\)

<!-- lean: Formalism.UG.P.fSatake_tMat_apply_lt -->
**Theorem 4 (The standard diagonal torus has the prescribed entry).** Let \(\varpi\in L\), \(m\in\mathbb N\), and \(a:\{0,\dots,m-1\}\to\mathbb Z\). If \(j<m\) and \(j<n\), then
\[
T_{\varpi,n,m}(a)_{jj}=\varpi^{a_j}.
\]

*Proof.* This is immediate from the first case in the definition of \(T_{\varpi,n,m}(a)\). \(\square\)

<!-- lean: Formalism.UG.P.fSatake_borel_tMat -->
**Theorem 5 (Standard diagonal matrices are upper triangular).** Let \(t\in G\). If the matrix of \(t\) is \(T_{\varpi,n,m}(a)\), then \(t\in\mathcal B\).

*Proof.* The matrix \(T_{\varpi,n,m}(a)\) is diagonal, so Theorem 1 applies. \(\square\)

<!-- lean: Formalism.UG.P.fSatake_tMat_exists -->
**Theorem 6 (Existence of standard diagonal elements in the unitary group).** Assume that \((\varpi,\sigma,q)\) is unramified-involution data and that \(2m\le n\). Then for every \(a:\{0,\dots,m-1\}\to\mathbb Z\), there exists \(t\in G\) whose matrix is \(T_{\varpi,n,m}(a)\).

*Proof.* Write \(d_i=T_{\varpi,n,m}(a)_{ii}\). Since \(\varpi\neq 0\), all \(d_i\) are nonzero. Because \(\sigma(\varpi)=\varpi\), we have \(\sigma(d_i)=d_i\) for every \(i\). The condition \(2m\le n\) ensures that the first and last blocks do not overlap. Consequently, whenever \(i+j+1=n\), the construction of \(T_{\varpi,n,m}(a)\) gives
\[
d_i d_j=1.
\]
Indeed, a first-block entry \(\varpi^{a_i}\) is paired with a last-block entry \(\varpi^{-a_i}\), and the middle entries are \(1\). Therefore
\[
(T_{\varpi,n,m}(a))^\ast J\,T_{\varpi,n,m}(a)
=
\operatorname{diag}(d_i)\,J\,\operatorname{diag}(d_i)
=J,
\]
because the only nonzero entries of \(J\) occur at anti-diagonal positions, where \(d_i d_j=1\). Hence \(T_{\varpi,n,m}(a)\in G\). Its inverse is the diagonal matrix with entries \(d_i^{-1}\). \(\square\)

<!-- lean: Formalism.UG.P.fSatake_diag_mem_K -->
**Theorem 7 (Integral diagonal elements belong to the maximal compact subgroup).** Let \(d\in G\), and suppose that
\[
d_{\mathrm{mat}}=\operatorname{diag}(e_0,\dots,e_{n-1}),
\qquad
(d^{-1})_{\mathrm{mat}}=\operatorname{diag}(e_0^{-1},\dots,e_{n-1}^{-1}),
\]
and that \(v(e_i)=1\) for all \(i\). Then \(d\in\mathcal K\).

*Proof.* The condition \(v(e_i)=1\) means that \(e_i\ne 0\) and both \(e_i\) and \(e_i^{-1}\) lie in \(O_L\). Hence the diagonal matrix \(\operatorname{diag}(e_i)\) belongs to \(GL_n(O_L)\). Since \(d\in G\) and its matrix is this integral diagonal matrix, it lies in \(G\cap GL_n(O_L)=\mathcal K\). \(\square\)

<!-- lean: Formalism.UG.P.fSatake_K_int -->
**Theorem 8 (Entries of integral points lie in the valuation ring).** If \(k\in\mathcal K\), then \(k_{ij}\in O_L\) for all \(i,j\).

*Proof.* By definition \(\mathcal K=G\cap GL_n(O_L)\), so the matrix of \(k\) has all entries in \(O_L\). \(\square\)

## The cell decomposition

<!-- lean: Formalism.UG.P.fSatake_cell_exists -->
**Theorem 9 (Cell decomposition for Borel times maximal compact).** Assume that \((\varpi,\sigma,q)\) is unramified-involution data and that
\[
2m\le n\le 2m+1.
\]
Let \(b\in\mathcal B\) and \(k\in\mathcal K\). Then there exist \(a:\{0,\dots,m-1\}\to\mathbb Z\), \(u\in\mathcal U\), and \(k'\in\mathcal K\) such that
\[
(b k)_{\mathrm{mat}}
=
T_{\varpi,n,m}(a)\,u_{\mathrm{mat}}\,k'_{\mathrm{mat}}.
\]

*Proof.* By Theorem 3, every diagonal entry \(b_{ii}\) is nonzero. For \(i=0,\dots,m-1\), set
\[
a_i=\operatorname{ord}(b_{ii}).
\]
Since \(2m\le n\), we have \(i<n\). By Theorem 6, choose \(t\in G\) with matrix \(T_{\varpi,n,m}(a)\). For \(i<m\), its diagonal entries are
\[
t_{ii}=\varpi^{a_i}=\varpi^{\operatorname{ord}(b_{ii})}.
\]
Define
\[
d_i=b_{ii}\,t_{ii}^{-1}.
\]
Let \(D\in G\) be the diagonal element with matrix \(\operatorname{diag}(d_0,\dots,d_{n-1})\). We claim that \(D\in\mathcal K\).

First, \(D\in G\). Indeed, for an anti-diagonal pair \(i+j+1=n\), the defining relation for \(b\in G\) and the upper triangularity of \(b\) give
\[
\sigma(b_{ii})\,b_{jj}=1.
\]
Similarly, by the construction of \(T_{\varpi,n,m}(a)\),
\[
t_{ii}\,t_{jj}=1
\]
for the same pair. Since \(\sigma(t_{ii})=t_{ii}\), it follows that
\[
\sigma(d_i)\,d_j
=
\sigma(b_{ii})\,b_{jj}\,(t_{ii}\,t_{jj})^{-1}
=1.
\]
Thus \(D\) satisfies the anti-diagonal relation defining \(G\).

Next, all \(d_i\) are units in \(O_L\). For \(i<m\), this is immediate:
\[
\operatorname{ord}(d_i)
=
\operatorname{ord}(b_{ii})-\operatorname{ord}(t_{ii})
=
a_i-a_i=0.
\]
For \(i\ge m\), pair \(i\) with \(j=n-1-i\). The inequality \(n\le 2m+1\) ensures that either \(j<m\), or else \(i=j=m\) and \(n=2m+1\). If \(j<m\), then \(\operatorname{ord}(d_j)=0\), and the relation \(\sigma(d_i)d_j=1\), together with \(\sigma\)-invariance of the valuation, gives \(\operatorname{ord}(d_i)=0\). In the middle case \(i=j=m\), the relation \(\sigma(d_i)d_i=1\) gives \(2\operatorname{ord}(d_i)=0\), hence \(\operatorname{ord}(d_i)=0\). Thus every \(d_i\) is a unit of \(O_L\). By Theorem 7, \(D\in\mathcal K\).

Now define
\[
u=t^{-1}bD^{-1},\qquad k'=Dk.
\]
Since \(t,D\in\mathcal B\) and \(\mathcal B\) is a subgroup, \(u\in\mathcal B\). Its diagonal entries are
\[
u_{ii}
=
t_{ii}^{-1}\,b_{ii}\,d_i^{-1}
=
t_{ii}^{-1}\,b_{ii}\,(b_{ii}t_{ii}^{-1})^{-1}
=
1.
\]
Hence \(u\in\mathcal U\). Also \(k'\in\mathcal K\), because \(\mathcal K\) is a subgroup. Finally,
\[
t\,u\,k'
=
t\,(t^{-1}bD^{-1})\,(Dk)
=
bk.
\]
Taking matrices gives the desired decomposition. \(\square\)

<!-- lean: Formalism.UG.P.fSatake_cell_unique -->
**Theorem 10 (Uniqueness of the diagonal exponent).** Assume that \((\varpi,\sigma,q)\) is unramified-involution data and that \(2m\le n\). Let \(a,a':\{0,\dots,m-1\}\to\mathbb Z\), let \(u,u'\in\mathcal U\), and let \(k,k'\in\mathcal K\). If
\[
T_{\varpi,n,m}(a)\,u_{\mathrm{mat}}\,k_{\mathrm{mat}}
=
T_{\varpi,n,m}(a')\,u'_{\mathrm{mat}}\,k'_{\mathrm{mat}},
\]
then \(a=a'\).

*Proof.* By Theorem 6, choose \(t,t'\in G\) with matrices \(T_{\varpi,n,m}(a)\) and \(T_{\varpi,n,m}(a')\), respectively. The matrix equality is equivalent to
\[
t u k=t' u' k'
\]
in \(G\). Rearranging gives
\[
w:=(t'u')^{-1}(t u)=k'k^{-1}.
\]
Thus \(w\in\mathcal K\). On the other hand, \(t,t'\) are diagonal and hence upper triangular, while \(u,u'\) are upper triangular. Therefore \(w\) is upper triangular as well.

For \(j<m\), compare diagonal entries in
\[
t u=t'u'\,w.
\]
Because \(u,u'\) are unipotent and diagonal matrices multiply diagonally,
\[
(t u)_{jj}=\varpi^{a_j},
\qquad
(t'u')_{jj}=\varpi^{a'_j}.
\]
Since \(w\) is upper triangular, the diagonal entry of the product \(t'u'\,w\) is the product of the diagonal entries, so
\[
\varpi^{a_j}=\varpi^{a'_j}\,w_{jj}.
\]
Hence
\[
\operatorname{ord}(w_{jj})=a_j-a'_j.
\]
Because \(w\in\mathcal K\), Theorem 8 gives \(w_{jj}\in O_L\), so \(\operatorname{ord}(w_{jj})\ge 0\). Thus \(a'_j\le a_j\).

To get the reverse inequality, let \(j'=n-1-j\). Since \(w\in G\) and \(w\) is upper triangular, the anti-diagonal relation gives
\[
\sigma(w_{jj})\,w_{j'j'}=1.
\]
Taking \(\operatorname{ord}\) and using that \(\sigma\) preserves the valuation,
\[
\operatorname{ord}(w_{jj})+\operatorname{ord}(w_{j'j'})=0.
\]
Again \(w_{j'j'}\in O_L\), so \(\operatorname{ord}(w_{j'j'})\ge 0\). Therefore \(\operatorname{ord}(w_{jj})\le 0\). Combined with \(\operatorname{ord}(w_{jj})\ge 0\), we get \(\operatorname{ord}(w_{jj})=0\), hence \(a_j=a'_j\). Since \(j<m\) was arbitrary, \(a=a'\). \(\square\)

<!-- lean: Formalism.UG.P.fSatake_phi_cell -->
**Theorem 11 (Spherical functions on a cell are determined by the diagonal exponent).** Assume that \((\varpi,\sigma,q)\) is unramified-involution data and that \(2m\le n\). Let \(\alpha:\{0,\dots,m-1\}\to\mathbb C\), let \(\phi:G\to\mathbb C\) be \((q,\alpha)\)-spherical, and let \(x,u,k\in G\). Suppose \(u\in\mathcal U\), \(k\in\mathcal K\), and
\[
x_{\mathrm{mat}}
=
T_{\varpi,n,m}(a)\,u_{\mathrm{mat}}\,k_{\mathrm{mat}}
\]
for some \(a:\{0,\dots,m-1\}\to\mathbb Z\). Then
\[
\phi(x)
=
\left(
\prod_{i=0}^{m-1}
\alpha_i^{a_i}\,
q_{\mathbb C}^{-a_i(n-1-2i)}
\right)
\phi(1).
\]

*Proof.* By Theorem 6, choose \(t\in G\) with matrix \(T_{\varpi,n,m}(a)\). Then \(x=t u k\) in \(G\). Since \(t u\in\mathcal B\) and \(k\in\mathcal K\), the spherical property gives
\[
\phi(x)=\chi_{q,\alpha}(t u)\,\phi(1).
\]
For \(i<m\), the diagonal entry of \(t u\) is
\[
(t u)_{ii}=t_{ii}u_{ii}=\varpi^{a_i}.
\]
Because \(\operatorname{ord}(\varpi)=1\), we have \(\operatorname{ord}((t u)_{ii})=a_i\). Substituting into the definition of \(\chi_{q,\alpha}\) yields
\[
\chi_{q,\alpha}(t u)
=
\prod_{i=0}^{m-1}
\alpha_i^{a_i}\,
q_{\mathbb C}^{-a_i(n-1-2i)}.
\]
This proves the formula. \(\square\)

<!-- lean: Formalism.UG.P.fSatake_vanish -->
**Theorem 12 (Vanishing of spherical functions outside the Borel–maximal compact set).** Assume the global spherical-existence property. Let \(L\) be complete, let \((\varpi,\sigma,q)\) be unramified-involution data, and suppose
\[
2m\le n\le 2m+1.
\]
Let \(\alpha:\{0,\dots,m-1\}\to\mathbb C\) with \(\alpha_i\neq 0\) for all \(i\), let \(\phi:G\to\mathbb C\) be \((q,\alpha)\)-spherical, and let \(x\in G\). If \(x\) is not of the form \(b k\) with \(b\in\mathcal B\) and \(k\in\mathcal K\), then
\[
\phi(x)=0.
\]

*Proof.* By the global spherical-existence property, applied to the complete field \(L\) and the given data, there is a \((q,\alpha)\)-spherical function \(\phi_0\) with \(\phi_0(1)=1\) such that every \((q,\alpha)\)-spherical function \(\psi\) satisfies
\[
\psi(g)=\psi(1)\,\phi_0(g)
\]
for all \(g\in G\).

Let
\[
\psi(g)=
\begin{cases}
\phi(g), & g\in\mathcal B\mathcal K,\\
0, & g\notin\mathcal B\mathcal K,
\end{cases}
\]
where \(\mathcal B\mathcal K=\{b k:b\in\mathcal B,\ k\in\mathcal K\}\). We claim that \(\psi\) is \((q,\alpha)\)-spherical. Indeed, for \(b\in\mathcal B\), \(k\in\mathcal K\), and \(g\in G\), we have \(g\in\mathcal B\mathcal K\) if and only if \(b g k\in\mathcal B\mathcal K\), because \(\mathcal B\) and \(\mathcal K\) are subgroups. If \(g\in\mathcal B\mathcal K\), the spherical property of \(\phi\) gives
\[
\psi(b g k)=\phi(b g k)=\chi_{q,\alpha}(b)\phi(g)=\chi_{q,\alpha}(b)\psi(g).
\]
If \(g\notin\mathcal B\mathcal K\), then \(b g k\notin\mathcal B\mathcal K\), and both sides are zero. Thus \(\psi\) is spherical.

Also \(\psi(1)=\phi(1)\), since \(1=1\cdot 1\in\mathcal B\mathcal K\). For the given \(x\notin\mathcal B\mathcal K\), we have \(\psi(x)=0\). By the uniqueness part of the global spherical-existence property,
\[
\psi=\psi(1)\phi_0=\phi(1)\phi_0=\phi.
\]
Therefore
\[
\phi(x)=\psi(x)=0.
\]
This proves the vanishing statement. \(\square\)
