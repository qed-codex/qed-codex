---
module: "src/Formalism/RealPlaceAnalysis/StatementB.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up a small algebraic and combinatorial framework around an array of coefficients satisfying the \(gl\) commutation relation, together with powers and traces of that array, Hessenberg vectors, shifted spectral parameters, an upper triangular matrix, divided-difference coefficients, and a Vandermonde product. It then introduces nine named propositions—not proved in the module—asserting power covariance, centrality of traces, annihilation of upper entries on Hessenberg vectors, a diagonal recurrence, a characteristic-polynomial annihilation proposition, a proposition on a sum of entries of an inverse matrix, two divided-difference propositions, and a trace formula proposition on Hessenberg vectors. The central idea encoded by these propositions is that the \(gl\) relation makes powers of the coefficient array behave like matrix units, while the Hessenberg condition forces strict upper entries to vanish and controls the diagonal action through shifted parameters.

Throughout, indices run over \(\{0,\ldots,n-1\}\), and all sums and products over indices are finite.

<!-- lean: Formalism.REAL.epow -->
**Definition 1 (Powers of a coefficient array).** Let \(R\) be a unital ring, let \(n\) be a natural number, and let \(E=(E_{ab})\) be an \(n\times n\) array with entries in \(R\). Define elements \(P^{(k)}_{ab}\in R\) for \(k\ge 0\) by
\[
P^{(0)}_{ab}=
\begin{cases}
1,& a=b,\\
0,& a\ne b,
\end{cases}
\qquad
P^{(k+1)}_{ab}=\sum_{c=0}^{n-1} P^{(k)}_{ac}E_{cb}.
\]
This is the \(k\)-th power of the array \(E\) under matrix multiplication. When \(R\) is an endomorphism ring, multiplication is composition; in the product \(P^{(k)}_{ac}E_{cb}\), the right factor \(E_{cb}\) is applied first, then \(P^{(k)}_{ac}\).

<!-- lean: Formalism.REAL.etr -->
**Definition 2 (Trace of powers).** For \(R,n,E\) as above and \(k\ge 0\), define
\[
\tau_k(E)=\sum_{a=0}^{n-1}P^{(k)}_{aa}.
\]
This is the trace of the \(k\)-th power of \(E\).

<!-- lean: Formalism.REAL.IsHW -->
**Definition 3 (Hessenberg vector).** Let \(V\) be a complex vector space, let \(n\) be a natural number, let \(E=(E_{ab})\) be an \(n\times n\) array of complex-linear endomorphisms of \(V\), let \(\nu=(\nu_a)\in\mathbb C^n\), and let \(v\in V\). We call \(v\) a Hessenberg vector for \(E\) with parameters \(\nu\) if
\[
E_{aa}v=\nu_a v\quad(a=0,\ldots,n-1),
\qquad
E_{ab}v=0\quad(a<b).
\]

<!-- lean: Formalism.REAL.lsh -->
**Definition 4 (Shifted parameters).** For \(n\) and \(\nu=(\nu_a)\in\mathbb C^n\), define the shifted parameter vector \(\sigma(\nu)\in\mathbb C^n\) by
\[
\sigma(\nu)_a=\nu_a+n-1-a,
\]
where \(n\) and \(a\) are viewed as complex numbers.

<!-- lean: Formalism.REAL.Amat -->
**Definition 5 (Upper triangular matrix).** For \(l=(l_a)\in\mathbb C^n\), let \(A(l)\) be the \(n\times n\) complex matrix whose entries are
\[
A(l)_{ab}=
\begin{cases}
l_a,& a=b,\\
-1,& a<b,\\
0,& a>b.
\end{cases}
\]
Thus \(A(l)\) has diagonal entries \(l_a\), every strictly upper-triangular entry (\(a<b\)) equal to \(-1\), and all entries below the diagonal equal to \(0\).

<!-- lean: Formalism.REAL.Dfac -->
**Definition 6 (Divided-difference coefficients).** For \(l=(l_a)\in\mathbb C^n\) and \(s\in\{0,\ldots,n-1\}\), define
\[
D_s(l)=\prod_{a\ne s}\frac{l_s-l_a-1}{l_s-l_a},
\]
where the product is over all indices \(a\) different from \(s\). In the statements below where \(l\) is injective, all denominators are nonzero.

<!-- lean: Formalism.REAL.vand -->
**Definition 7 (Vandermonde product).** For \(l=(l_a)\in\mathbb C^n\), define
\[
\operatorname{Vand}(l)=\prod_{a=0}^{n-1}\prod_{b:\,a<b}(l_a-l_b).
\]
This is the Vandermonde product over all pairs \(a<b\).

We say that an array \(E\) with entries in a unital ring \(R\) is a \(gl\)-array if it satisfies the \(gl\) commutation relation
\[
E_{ab}E_{cd}-E_{cd}E_{ab}
=
\delta_{bc}E_{ad}-\delta_{da}E_{cb}
\qquad(a,b,c,d),
\]
where \(\delta_{pq}=1\) if \(p=q\) and \(0\) otherwise.

<!-- lean: Formalism.REAL.EpowCov -->
**Definition 8 (Power covariance proposition).** The proposition \(\mathrm{EpowCov}\) asserts the following: for every unital ring \(R\), every \(n\), every \(n\times n\) \(gl\)-array \(E\) over \(R\), every \(k\ge 0\), and all indices \(a,b,c,d\),
\[
E_{cd}P^{(k)}_{ab}-P^{(k)}_{ab}E_{cd}
=
\delta_{da}P^{(k)}_{cb}-\delta_{bc}P^{(k)}_{ad},
\]
where \(P^{(k)}\) is built from \(E\) as in Definition 1.

<!-- lean: Formalism.REAL.EtrCentral -->
**Definition 9 (Trace centrality proposition).** The proposition \(\mathrm{EtrCentral}\) asserts the following: for every unital ring \(R\), every \(n\), every \(n\times n\) \(gl\)-array \(E\) over \(R\), every \(k\ge 0\), and all indices \(c,d\),
\[
\tau_k(E)E_{cd}=E_{cd}\tau_k(E),
\]
where \(\tau_k(E)\) is defined as in Definition 2.

<!-- lean: Formalism.REAL.UpperKill -->
**Definition 10 (Upper annihilation proposition).** The proposition \(\mathrm{UpperKill}\) asserts the following: for every complex vector space \(V\), every \(n\), every \(n\times n\) \(gl\)-array \(E\) of complex-linear endomorphisms of \(V\), every \(\nu\in\mathbb C^n\), every Hessenberg vector \(v\) for \(E\) and \(\nu\), every \(k\ge 0\), and all indices \(a<b\),
\[
P^{(k)}_{ab}v=0,
\]
where \(P^{(k)}\) is built from \(E\) with endomorphism multiplication as in Definition 1.

<!-- lean: Formalism.REAL.HWDiag -->
**Definition 11 (Diagonal recurrence proposition).** The proposition \(\mathrm{HWDiag}\) asserts the following: for every complex vector space \(V\), every \(n\), every \(n\times n\) \(gl\)-array \(E\) of complex-linear endomorphisms of \(V\), every \(\nu\in\mathbb C^n\), and every Hessenberg vector \(v\) for \(E\) and \(\nu\), for all \(k\ge 0\) and all \(a\),
\[
P^{(k+1)}_{aa}v
=
\sigma(\nu)_a\,P^{(k)}_{aa}v
-
\sum_{b:\,a<b}P^{(k)}_{bb}v,
\]
where \(\sigma(\nu)\) is the shifted parameter vector from Definition 4.

<!-- lean: Formalism.REAL.DiagChar -->
**Definition 12 (Characteristic-polynomial annihilation proposition).** The proposition \(\mathrm{DiagChar}\) asserts the following: for every complex vector space \(V\), every \(n\), every \(n\times n\) \(gl\)-array \(E\) of complex-linear endomorphisms of \(V\), every \(\nu\in\mathbb C^n\), and every Hessenberg vector \(v\) for \(E\) and \(\nu\), let
\[
Q_\nu(X)=\prod_{s=0}^{n-1}\bigl(X-\sigma(\nu)_s\bigr).
\]
Then for every \(a\),
\[
\sum_{i=0}^{n}[X^i]Q_\nu\,P^{(i)}_{aa}v=0,
\]
where \([X^i]Q_\nu\) denotes the coefficient of \(X^i\) in \(Q_\nu\).

<!-- lean: Formalism.REAL.PPGen -->
**Definition 13 (Proposition on a sum of inverse-matrix entries).** The proposition \(\mathrm{PPGen}\) asserts the following: for every \(n\), every \(l\in\mathbb C^n\), and every \(u\in\mathbb C\) such that \(u\ne l_a\) for all \(a\),
\[
\sum_{a=0}^{n-1}\sum_{b=0}^{n-1}
\bigl((uI-A(l))^{-1}\bigr)_{ab}
=
1-\prod_{a=0}^{n-1}\frac{u-l_a-1}{u-l_a},
\]
where \(I\) is the \(n\times n\) identity matrix and \(A(l)\) is the upper triangular matrix from Definition 5.

<!-- lean: Formalism.REAL.DsVand -->
**Definition 14 (Divided differences via Vandermonde proposition).** The proposition \(\mathrm{DsVand}\) asserts the following: for every \(n\) and every injective \(l\in\mathbb C^n\), for every \(s\),
\[
D_s(l)=\frac{\operatorname{Vand}(l-\varepsilon^{(s)})}{\operatorname{Vand}(l)},
\]
where \(\varepsilon^{(s)}\) is the vector with \(1\) in coordinate \(s\) and \(0\) in all other coordinates, and \(l-\varepsilon^{(s)}\) is formed coordinatewise.

<!-- lean: Formalism.REAL.DsSum -->
**Definition 15 (Sum of divided-difference coefficients proposition).** The proposition \(\mathrm{DsSum}\) asserts the following: for every \(n\) and every injective \(l\in\mathbb C^n\),
\[
\sum_{s=0}^{n-1}D_s(l)=n,
\]
where \(n\) on the right is viewed as a complex number.

<!-- lean: Formalism.REAL.TrPowHW -->
**Definition 16 (Trace formula on Hessenberg vectors proposition).** The proposition \(\mathrm{TrPowHW}\) asserts the following: for every complex vector space \(V\), every \(n\), every \(n\times n\) \(gl\)-array \(E\) of complex-linear endomorphisms of \(V\), every \(\nu\in\mathbb C^n\), and every Hessenberg vector \(v\) for \(E\) and \(\nu\), if the shifted parameter vector \(\sigma(\nu)\) is injective, then for every \(k\ge 0\),
\[
\tau_k(E)v
=
\left(\sum_{s=0}^{n-1}D_s(\sigma(\nu))\,\sigma(\nu)_s^k\right)v.
\]
Here \(\tau_k(E)\) is the trace of the \(k\)-th power of \(E\) from Definition 2, applied as an endomorphism to \(v\).
