---
module: "src/Formalism/RealPlaceAnalysis/ThirdArithmeticHolds.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module collects a package of algebraic and analytic identities for a matrix of generators satisfying the \(\mathfrak{gl}_n\) commutation relations, together with corresponding highest-weight, Casimir, growth, characteristic-polynomial, and quantum-minor identities. The central objects are the Casimir element, a two-colour weighted Casimir, powers of the generator matrix, and the quantum determinant built from shifted generator matrices. A key idea is that the weighted Casimir diagonal identity follows from the ordinary sum-of-squares identity by filtering the generator matrix according to a two-colour sign, while the characteristic and quantum-determinant identities follow from the same \(\mathfrak{gl}_n\) commutation relations.

Throughout, indices such as \(a,b,c,d\) run over \(\{0,\dots,n-1\}\), and \(\delta_{ab}\) is the Kronecker delta. A matrix \(E=(E_{ab})\) has entries in a not necessarily commutative ring, or in an endomorphism ring of a complex vector space. The \(\mathfrak{gl}_n\) relation is
\[
E_{ab}E_{cd}-E_{cd}E_{ab}
=\delta_{bc}E_{ad}-\delta_{da}E_{cb}.
\]
When the entries are endomorphisms, products mean composition.

For real vectors \(u=(u_a)\), write
\[
Q(u)=\sum_{a=0}^{n-1}u_a^2.
\]
Let \(\varepsilon\) be a two-colouring of the index set. Define
\[
\rho_C(\varepsilon)_a
=\frac{\#\{b:a<b,\ \varepsilon_b=\varepsilon_a\}
-\#\{b:b<a,\ \varepsilon_b=\varepsilon_a\}}{2},
\]
\[
\rho_N(\varepsilon)_a
=\frac{\#\{b:a<b,\ \varepsilon_b\ne\varepsilon_a\}
-\#\{b:b<a,\ \varepsilon_b\ne\varepsilon_a\}}{2},
\]
and
\[
\varsigma_\varepsilon(a,b)=
\begin{cases}
1,&\varepsilon_a=\varepsilon_b,\\
-1,&\varepsilon_a\ne\varepsilon_b.
\end{cases}
\]
Define the Casimir elements
\[
\mathcal C(E)=\sum_{a,b}E_{ab}E_{ba},
\qquad
\mathcal C_\varepsilon(E)=\sum_{\varepsilon_a=\varepsilon_b}E_{ab}E_{ba}.
\]
For a complex inner product space, an entry matrix \(E\) is \(\varepsilon\)-unitary if
\[
\langle E_{ab}x,y\rangle
=\jmath\bigl(\varsigma_\varepsilon(a,b)\bigr)\,
\langle x,E_{ba}y\rangle
\]
for all \(a,b\) and all vectors \(x,y\), where \(\jmath:\mathbb R\to\mathbb C\) is the canonical embedding.

A vector \(w\) has real weight \(\mu\) if \(E_{aa}w=\jmath(\mu_a)w\) for every \(a\). It is an \(\varepsilon\)-highest-weight vector of weight \(\mu\) if in addition \(E_{ab}w=0\) whenever \(a<b\) and \(\varepsilon_a=\varepsilon_b\).

For \(k\ge0\), write \(E^k\) for the matrix power with \(E^0\) the identity matrix and
\[
(E^{k+1})_{ab}=\sum_x (E^k)_{ax}E_{xb}.
\]
Its trace is \(\operatorname{tr}(E^k)=\sum_a(E^k)_{aa}\).

<!-- lean: Formalism.REAL.casKHighest -->
**Theorem 1 (Casimir eigenvalue on a highest-weight vector).** Let \(V\) be a complex vector space, let \(E\) satisfy the \(\mathfrak{gl}_n\) relation, let \(\mu\) be a real weight, and let \(w\in V\). If \(w\) is an \(\varepsilon\)-highest-weight vector of weight \(\mu\), then
\[
\mathcal C_\varepsilon(E)w
=
\jmath\bigl(Q(\mu+\rho_C(\varepsilon))-Q(\rho_C(\varepsilon))\bigr)w.
\]

<!-- lean: Formalism.REAL.sumSq -->
**Theorem 2 (Sum-of-squares identity).** Let \(V\) be a complex inner product space, let \(E\) be \(\varepsilon\)-unitary, and let \(w\in V\). Then
\[
\jmath\left(\sum_{a,b}\lVert E_{ab}w\rVert^2\right)
=
\left\langle w,\bigl(2\mathcal C_\varepsilon(E)-\mathcal C(E)\bigr)w\right\rangle.
\]

<!-- lean: Formalism.REAL.wdCas -->
**Theorem 3 (Weighted Casimir diagonal identity).** Let \(V\) be a complex inner product space, let \(E\) satisfy the \(\mathfrak{gl}_n\) relation and be \(\varepsilon\)-unitary, let \(\mu\) be a real weight, and let \(w\in V\). If \(w\) is an \(\varepsilon\)-highest-weight vector of weight \(\mu\), then
\[
\left\langle w,\mathcal C(E)w\right\rangle
=
\jmath\left(
\bigl(Q(\mu+\rho_C(\varepsilon))-Q(\rho_C(\varepsilon))\bigr)\lVert w\rVert^2
-\sum_{\varepsilon_a\ne\varepsilon_b}\lVert E_{ab}w\rVert^2
\right).
\]

*Proof.* Define \(F_{ab}=E_{ab}\) when \(\varepsilon_a=\varepsilon_b\), and \(F_{ab}=0\) otherwise. Then \(F\) is \(\varepsilon\)-unitary: on equal colours this is the \(\varepsilon\)-unitarity of \(E\), while on unequal colours both sides vanish. Also
\[
\mathcal C(F)=\mathcal C_\varepsilon(E)=\mathcal C_\varepsilon(F).
\]
The sum-of-squares identity applied to \(E\) gives
\[
\left\langle w,\bigl(2\mathcal C_\varepsilon(E)-\mathcal C(E)\bigr)w\right\rangle
=
\jmath\left(\sum_{a,b}\lVert E_{ab}w\rVert^2\right).
\]
The same identity applied to \(F\) gives
\[
\left\langle w,\mathcal C_\varepsilon(E)w\right\rangle
=
\jmath\left(\sum_{\varepsilon_a=\varepsilon_b}\lVert E_{ab}w\rVert^2\right).
\]
By Theorem 1, using the \(\mathfrak{gl}_n\) relation and the highest-weight hypothesis,
\[
\mathcal C_\varepsilon(E)w
=
\jmath\bigl(Q(\mu+\rho_C(\varepsilon))-Q(\rho_C(\varepsilon))\bigr)w.
\]
Hence
\[
\left\langle w,\mathcal C_\varepsilon(E)w\right\rangle
=
\jmath\bigl(Q(\mu+\rho_C(\varepsilon))-Q(\rho_C(\varepsilon))\bigr)\lVert w\rVert^2.
\]
Splitting the full sum into equal-colour and unequal-colour terms and subtracting the equal-colour identity from the first identity yields the claimed formula. \(\square\)

<!-- lean: Formalism.REAL.rhoStd -->
**Theorem 4 (Standard half-sum decomposition).** For every \(n\), every two-colouring \(\varepsilon\), and every \(a\),
\[
\rho_C(\varepsilon)_a+\rho_N(\varepsilon)_a
=
\frac{n-1}{2}-a.
\]

Let \(e_a\) be the standard basis vector, and put
\[
\alpha_{a,b}=e_a-e_b.
\]

<!-- lean: Formalism.REAL.omEigen -->
**Theorem 5 (Root eigenvalue identity).** For every \(n\), every two-colouring \(\varepsilon\), every real vector \(\lambda\), and every \(a\ne b\), set \(z=\lambda+\rho_N(\varepsilon)-\rho_C(\varepsilon)\). Then
\[
\frac{
Q(z+\alpha_{a,b}+\rho_C(\varepsilon))
-Q(\rho_C(\varepsilon))-n
-\bigl(Q(z+\rho_C(\varepsilon))-Q(\rho_C(\varepsilon))\bigr)
}{2}
=
\bigl(\lambda_a+\rho_N(\varepsilon)_a-\lambda_b-\rho_N(\varepsilon)_b+1\bigr)
-\frac n2.
\]

<!-- lean: Formalism.REAL.uGap -->
**Theorem 6 (Unitary spectral gap).** Let \(n\), \(\varepsilon\), a real vector \(\lambda\), and a real number \(g\) be given. If \(a<b\), \(\varepsilon_a\ne\varepsilon_b\), and
\[
g\le \lambda_a-\lambda_b,
\]
then
\[
g-2n
\le
\bigl(\lambda_a+\rho_N(\varepsilon)_a-\lambda_b-\rho_N(\varepsilon)_b+1\bigr)
-\frac n2.
\]

<!-- lean: Formalism.REAL.growthIter -->
**Theorem 7 (Iterated growth bound).** Let \(V\) be a normed complex vector space, let \(X:V\to V\) be a complex-linear endomorphism, let \(U_j\subseteq V\) be complex subspaces for \(j\ge0\), and let \(B,\Gamma\ge0\). Suppose that for every \(j\ge0\) and every \(w\in U_j\),
\[
Xw\in U_{j+1},
\qquad
\lVert Xw\rVert\le \Gamma(B+j)\lVert w\rVert.
\]
Then for every \(j,k\ge0\) and every \(w\in U_j\),
\[
\lVert X^k w\rVert
\le
\Gamma^k(B+j+k)^k\lVert w\rVert.
\]

<!-- lean: Formalism.REAL.taylorRadius -->
**Theorem 8 (Taylor radius summability).** Let \(\Gamma,m,t\ge0\). If
\[
\Gamma t\,e<1,
\]
where \(e\) is the base of the natural logarithm, then the series
\[
\sum_{k=0}^{\infty}
\frac{(\Gamma t)^k(m+k)^k}{k!}
\]
converges.

<!-- lean: Formalism.REAL.casCentral -->
**Theorem 9 (Centrality of the Casimirs).** Let \(A\) be a ring and let \(E\) satisfy the \(\mathfrak{gl}_n\) relation. Then \(\mathcal C(E)\) commutes with every \(E_{cd}\). Moreover, if \(\varepsilon_c=\varepsilon_d\), then \(\mathcal C_\varepsilon(E)\) commutes with \(E_{cd}\).

<!-- lean: Formalism.REAL.epowCov -->
**Theorem 10 (Covariance of generator powers).** Let \(A\) be a ring and let \(E\) satisfy the \(\mathfrak{gl}_n\) relation. For every \(k\ge0\) and all \(a,b,c,d\),
\[
E_{cd}(E^k)_{ab}-(E^k)_{ab}E_{cd}
=
\delta_{da}(E^k)_{cb}-\delta_{bc}(E^k)_{ad}.
\]

<!-- lean: Formalism.REAL.etrCentral -->
**Theorem 11 (Centrality of traces of powers).** Let \(A\) be a ring and let \(E\) satisfy the \(\mathfrak{gl}_n\) relation. For every \(k\ge0\), the trace \(\operatorname{tr}(E^k)\) commutes with every \(E_{cd}\).

Let \(\nu=(\nu_a)\) be a complex vector. Define
\[
\ell_s(\nu)=\nu_s+n-1-s
\qquad (0\le s<n),
\]
and let
\[
P_\nu(X)=\prod_{s=0}^{n-1}\bigl(X-\ell_s(\nu)\bigr)
=\sum_{i=0}^{n}p_iX^i
\]
be the corresponding complex polynomial. A vector \(v\) is a highest-weight vector of complex weight \(\nu\) if
\[
E_{aa}v=\nu_a v\quad\text{for all }a,
\qquad
E_{ab}v=0\quad\text{for all }a<b.
\]
The cyclic module \(\mathcal Z(E,v)\) is the smallest complex subspace containing \(v\) and stable under every \(E_{ab}\).

<!-- lean: Formalism.REAL.diagChar -->
**Theorem 12 (Diagonal characteristic identity).** Let \(V\) be a complex vector space, let \(E\) satisfy the \(\mathfrak{gl}_n\) relation, let \(\nu\) be a complex weight, and let \(v\) be a highest-weight vector of weight \(\nu\). For every \(a\),
\[
\sum_{i=0}^{n}p_i\,(E^i)_{aa}v=0.
\]

<!-- lean: Formalism.REAL.charId -->
**Theorem 13 (Characteristic identity on the cyclic module).** In the setting of Theorem 12, for every \(x\in\mathcal Z(E,v)\) and all \(a,b\),
\[
\sum_{i=0}^{n}p_i\,(E^i)_{ab}x=0.
\]

Let \(A\) be a complex algebra, with structure map \(\iota_A:\mathbb C\to A\). For a matrix \(E=(E_{ab})\) of elements of \(A\) and \(u\in\mathbb C\), define
\[
\Theta(E,u)_{ab}=\iota_A(u)\delta_{ab}+E_{ab}.
\]
For \(t\ge0\) and maps \(a,b:\{0,\dots,t-1\}\to\{0,\dots,n-1\}\), define the quantum minor
\[
M_{a,b}(E,u)
=
\sum_{\sigma\in S_t}
\operatorname{sgn}(\sigma)
\prod_{k=0}^{t-1}
\Theta(E,u-k)_{a(\sigma(k)),b(k)},
\]
where the product is taken in increasing order of \(k\). The quantum determinant is
\[
D(E,u)=M_{\mathrm{id},\mathrm{id}}(E,u)
\]
with \(t=n\).

<!-- lean: Formalism.REAL.qSkewRow -->
**Theorem 14 (Row alternation of quantum minors).** Let \(A\) be a complex algebra, let \(E\) be an arbitrary matrix of elements of \(A\), let \(a,b:\{0,\dots,t-1\}\to\{0,\dots,n-1\}\), let \(\tau\) be a permutation of \(\{0,\dots,t-1\}\), and let \(u\in\mathbb C\). Then
\[
M_{a\circ\tau,b}(E,u)
=
\operatorname{sgn}(\tau)M_{a,b}(E,u),
\]
where \(a\circ\tau\) means \(k\mapsto a(\tau(k))\).

<!-- lean: Formalism.REAL.qSkewCol -->
**Theorem 15 (Column alternation of quantum minors).** Let \(A\) be a complex algebra, let \(E\) satisfy the \(\mathfrak{gl}_n\) relation, let \(a,b:\{0,\dots,t-1\}\to\{0,\dots,n-1\}\), let \(\tau\) be a permutation of \(\{0,\dots,t-1\}\), and let \(u\in\mathbb C\). Then
\[
M_{a,b\circ\tau}(E,u)
=
\operatorname{sgn}(\tau)M_{a,b}(E,u),
\]
where \(b\circ\tau\) means \(k\mapsto b(\tau(k))\).

<!-- lean: Formalism.REAL.qDetHW -->
**Theorem 16 (Quantum determinant on a highest-weight vector).** Let \(V\) be a complex vector space, let \(E\) satisfy the \(\mathfrak{gl}_n\) relation, let \(\nu\) be a complex weight, and let \(v\) be a highest-weight vector of weight \(\nu\). For every \(u\in\mathbb C\),
\[
D(E,u)v
=
\left(\prod_{k=0}^{n-1}(u-k+\nu_k)\right)v.
\]

<!-- lean: Formalism.REAL.qDetCentral -->
**Theorem 17 (Centrality of the quantum determinant).** Let \(A\) be a complex algebra and let \(E\) satisfy the \(\mathfrak{gl}_n\) relation. For every \(u\in\mathbb C\) and all \(c,d\), the element \(D(E,u)\) commutes with \(E_{cd}\).

For \(j\in\{0,\dots,m\}\), let \(j^\uparrow:\{0,\dots,m-1\}\to\{0,\dots,m\}\) be the increasing injection omitting \(j\).

<!-- lean: Formalism.REAL.qComatrix -->
**Theorem 18 (Quantum comatrix identity).** Let \(A\) be a complex algebra, let \(E=(E_{ab})_{0\le a,b\le m}\) satisfy the \(\mathfrak{gl}_{m+1}\) relation, and let \(u\in\mathbb C\). For all \(i,l\in\{0,\dots,m\}\),
\[
\sum_{j=0}^{m}
(-1)^{i+j}
M_{j^\uparrow,i^\uparrow}(E,u)\,
\Theta(E,u-m)_{j,l}
=
\begin{cases}
D(E,u),& i=l,\\
0,& i\ne l.
\end{cases}
\]
