---
module: "src/Formalism/TameInertiaTowers/StatementField.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module sets up the formal statement of a two-adic cyclotomic layer: a number field generated over \(\mathbb Q\) by a primitive \(2^n\)-th root of unity \(\zeta\) together with square roots \(a,b\) of \(-q\) and \(-d\). The central device is a parameter map from the Galois group to the product
\[
U_n=(\mathbb Z/2^n\mathbb Z)^\times \times \mathbb Z^\times \times \mathbb Z^\times,
\]
recording the exponent of an automorphism on \(\zeta\) and the signs by which it fixes or changes \(a\) and \(b\). The module then states, as named propositions rather than proved theorems, a package of expected Galois-theoretic, conjugation-theoretic, decomposition, inertia, Frobenius, and \(2\)-adic ramification properties of such layers. The only proved assertion in the module is that the residue hypothesis \(q\equiv3\pmod 8\), \(d\equiv7\pmod 8\) implies the odd-prime hypothesis.

Throughout, for \(n\in\mathbb N\), write
\[
U_n=(\mathbb Z/2^n\mathbb Z)^\times \times \mathbb Z^\times \times \mathbb Z^\times,
\]
where \(\mathbb Z^\times=\{\pm1\}\), and write elements as \(g=(g_1,g_2,g_3)\). Let
\[
j_n=(-1,-1,-1)\in U_n.
\]
For natural numbers \(q,d\), define subgroups
\[
H_q(n)=\langle(1,-1,1)\rangle\subseteq U_n,\qquad
H_d(n)=\langle(1,1,-1)\rangle\subseteq U_n,
\]
\[
I_2(n)=\{(u,1,1):u\in(\mathbb Z/2^n\mathbb Z)^\times\},
\]
\[
D_2(n)=\{(u,v,1):u\in(\mathbb Z/2^n\mathbb Z)^\times,\ v\in\mathbb Z^\times\}.
\]
For a number field \(L\), let \(\mathcal O_L\) be its ring of integers and \(L^+\) its maximal real subfield. For a rational prime \(r\), let \(e_L(r)\), \(f_L(r)\), and \(g_L(r)\) denote respectively the ramification index of \((r)\) in \(\mathcal O_L\), its inertia degree, and the number of primes of \(\mathcal O_L\) above \((r)\). For an odd prime \(p\), \(\left(\frac{m}{p}\right)\) denotes the Jacobi symbol.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.IsLayer -->
**Definition 1 (Layer).** Let \(n,q,d\in\mathbb N\), let \(L\) be a field with a \(\mathbb Q\)-algebra structure, and let \(\zeta,a,b\in L\). The assertion that \((\zeta,a,b)\) is an \(n,q,d\)-layer for \(L\) means:
1. \(\zeta\) is a primitive \(2^n\)-th root of unity;
2. \(a^2=-q\) in \(L\);
3. \(b^2=-d\) in \(L\);
4. \(\mathbb Q(\zeta,a,b)=L\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.sgn -->
**Definition 2 (Sign of an automorphism on an element).** Let \(L\) be a field with a \(\mathbb Q\)-algebra structure, let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), and let \(x\in L\). Define \(\varepsilon_x(\sigma)\in\mathbb Z^\times\) by
\[
\varepsilon_x(\sigma)=
\begin{cases}
1, & \sigma x=x,\\
-1, & \sigma x\ne x.
\end{cases}
\]

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.galMap -->
**Definition 3 (Galois parameter map).** Let \(n\in\mathbb N\), let \(L\) be a field with a \(\mathbb Q\)-algebra structure, and let \(\zeta,a,b\in L\) with \(\zeta\) primitive of order \(2^n\). For \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), let \(\theta_\zeta(\sigma)\in(\mathbb Z/2^n\mathbb Z)^\times\) be the unique unit such that
\[
\sigma(\zeta)=\zeta^{\theta_\zeta(\sigma)}.
\]
Define
\[
\rho_{\zeta,a,b}(\sigma)
=
\bigl(\theta_\zeta(\sigma),\ \varepsilon_a(\sigma),\ \varepsilon_b(\sigma)\bigr)
\in U_n.
\]

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.HypOdd -->
**Definition 4 (Odd-prime hypothesis).** For \(q,d\in\mathbb N\), the assertion \(\operatorname{HypOdd}(q,d)\) means that \(q\) and \(d\) are primes, \(q\ne d\), \(q\ne2\), and \(d\ne2\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.HypQD -->
**Definition 5 (Residue hypothesis).** For \(q,d\in\mathbb N\), the assertion \(\operatorname{HypQD}(q,d)\) means that \(q\) and \(d\) are primes,
\[
q\equiv3\pmod 8,\qquad d\equiv7\pmod 8.
\]

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.HypQD.toHypOdd -->
**Lemma 1 (The residue hypothesis implies the odd-prime hypothesis).** For all \(q,d\in\mathbb N\), if \(\operatorname{HypQD}(q,d)\), then \(\operatorname{HypOdd}(q,d)\).

*Proof.* Assume \(q,d\) are primes with \(q\equiv3\pmod8\) and \(d\equiv7\pmod8\). If \(q=2\), then \(q\equiv2\pmod8\), contradicting \(q\equiv3\pmod8\); hence \(q\ne2\). Similarly, if \(d=2\), then \(d\equiv2\pmod8\), contradicting \(d\equiv7\pmod8\); hence \(d\ne2\). If \(q=d\), then their residues modulo \(8\) would be equal, contradicting \(3\ne7\pmod8\); hence \(q\ne d\). Therefore all conditions in \(\operatorname{HypOdd}(q,d)\) hold. \(\square\)

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.LayerExists -->
**Definition 6 (Layer existence proposition).** The proposition \(\operatorname{LayerExists}\) asserts that for every \(n,q,d\in\mathbb N\) there exist a number field \(L\) and elements \(\zeta,a,b\in L\) such that \((\zeta,a,b)\) is an \(n,q,d\)-layer for \(L\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.LayerGalois -->
**Definition 7 (Galois structure proposition).** The proposition \(\operatorname{LayerGalois}\) asserts the following. Let \(n,q,d\in\mathbb N\) with \(1\le n\) and \(\operatorname{HypOdd}(q,d)\). Let \(L\) be a number field, and let \(\zeta,a,b\in L\) be an \(n,q,d\)-layer. Then:
1. \(L/\mathbb Q\) is Galois;
2. \([L:\mathbb Q]=2^{n+1}\);
3. \(\rho_{\zeta,a,b}\) is multiplicative: for all \(\sigma,\tau\in\operatorname{Gal}(L/\mathbb Q)\),
\[
\rho_{\zeta,a,b}(\sigma\tau)
=
\rho_{\zeta,a,b}(\sigma)\rho_{\zeta,a,b}(\tau);
\]
4. \(\rho_{\zeta,a,b}\) is bijective.

Thus, under these hypotheses, \(\rho_{\zeta,a,b}\) is an isomorphism of groups from \(\operatorname{Gal}(L/\mathbb Q)\) to \(U_n\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.LayerConj -->
**Definition 8 (Conjugation proposition).** The proposition \(\operatorname{LayerConj}\) asserts the following. Let \(n,q,d\in\mathbb N\) with \(1\le n\) and \(\operatorname{HypOdd}(q,d)\). Let \(L\) be a number field, let \(\zeta,a,b\in L\) be an \(n,q,d\)-layer, let \(\varphi:L\to\mathbb C\) be a ring homomorphism, and let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\). Then
\[
\bigl(\forall x\in L,\ \varphi(\sigma x)=\overline{\varphi(x)}\bigr)
\iff
\rho_{\zeta,a,b}(\sigma)=j_n.
\]
Here \(\overline{\cdot}\) denotes complex conjugation.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.LayerReal -->
**Definition 9 (Real-subfield proposition).** The proposition \(\operatorname{LayerReal}\) asserts the following. Let \(n,q,d\in\mathbb N\) with \(1\le n\) and \(\operatorname{HypOdd}(q,d)\). Let \(L\) be a number field, and let \(\zeta,a,b\in L\) be an \(n,q,d\)-layer. Then:
1. \(L\) is a CM field;
2. for every \(x\in L\),
\[
x\in L^+
\iff
\forall \sigma\in\operatorname{Gal}(L/\mathbb Q),\quad
\rho_{\zeta,a,b}(\sigma)=j_n\implies \sigma x=x;
\]
3. \([L^+:\mathbb Q]=2^n\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.LayerDecompTwo -->
**Definition 10 (Decomposition group at \(2\) proposition).** The proposition \(\operatorname{LayerDecompTwo}\) asserts the following. Let \(n,q,d\in\mathbb N\) with \(1\le n\) and \(\operatorname{HypQD}(q,d)\). Let \(L\) be a number field, let \(\zeta,a,b\in L\) be an \(n,q,d\)-layer, let \(P_{\mathrm{dec}}\) be a prime ideal of \(\mathcal O_L\) lying over \((2)\), and let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\). Then
\[
\sigma\in\operatorname{Stab}_{\operatorname{Gal}(L/\mathbb Q)}(P_{\mathrm{dec}})
\iff
\rho_{\zeta,a,b}(\sigma)\in D_2(n).
\]
Here the stabilizer is taken for the Galois action on ideals.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.LayerInertiaTwo -->
**Definition 11 (Inertia group at \(2\) proposition).** The proposition \(\operatorname{LayerInertiaTwo}\) asserts the following. Let \(n,q,d\in\mathbb N\) with \(1\le n\) and \(\operatorname{HypQD}(q,d)\). Let \(L\) be a number field, let \(\zeta,a,b\in L\) be an \(n,q,d\)-layer, let \(P_{\mathrm{in}}\) be a prime ideal of \(\mathcal O_L\) lying over \((2)\), and let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\). Then
\[
\bigl(\forall x\in\mathcal O_L,\ \sigma\cdot x-x\in P_{\mathrm{in}}\bigr)
\iff
\rho_{\zeta,a,b}(\sigma)\in I_2(n).
\]

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.LayerInertiaTame -->
**Definition 12 (Tame inertia proposition).** The proposition \(\operatorname{LayerInertiaTame}\) asserts the following. Let \(n,q,d\in\mathbb N\) with \(1\le n\) and \(\operatorname{HypOdd}(q,d)\). Let \(L\) be a number field, and let \(\zeta,a,b\in L\) be an \(n,q,d\)-layer. Then:
1. for every prime ideal \(P_q\) of \(\mathcal O_L\) lying over \((q)\) and every \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\),
\[
\bigl(\forall x\in\mathcal O_L,\ \sigma\cdot x-x\in P_q\bigr)
\iff
\rho_{\zeta,a,b}(\sigma)\in H_q(n);
\]
2. for every prime ideal \(P_d\) of \(\mathcal O_L\) lying over \((d)\) and every \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\),
\[
\bigl(\forall x\in\mathcal O_L,\ \sigma\cdot x-x\in P_d\bigr)
\iff
\rho_{\zeta,a,b}(\sigma)\in H_d(n).
\]

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.LayerFrob -->
**Definition 13 (Frobenius proposition).** The proposition \(\operatorname{LayerFrob}\) asserts the following. Let \(n,q,d\in\mathbb N\) with \(1\le n\) and \(\operatorname{HypOdd}(q,d)\). Let \(L\) be a number field, let \(\zeta,a,b\in L\) be an \(n,q,d\)-layer, and let \(p\) be a prime with \(p\ne2\), \(p\ne q\), and \(p\ne d\). For every prime ideal \(P_p\) of \(\mathcal O_L\) lying over \((p)\):
1. there exists \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\) that is an arithmetic Frobenius at \(P_p\);
2. for every \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), \(\sigma\) is an arithmetic Frobenius at \(P_p\) if and only if
\[
(\rho_{\zeta,a,b}(\sigma))_1=p\pmod{2^n},
\]
\[
(\rho_{\zeta,a,b}(\sigma))_2=\left(\frac{-q}{p}\right),
\qquad
(\rho_{\zeta,a,b}(\sigma))_3=\left(\frac{-d}{p}\right),
\]
where the second and third components are regarded as elements of \(\mathbb Z^\times\subset\mathbb Z\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.LayerEFGTwo -->
**Definition 14 (\(2\)-adic EFG proposition).** The proposition \(\operatorname{LayerEFGTwo}\) asserts the following. Let \(n,q,d\in\mathbb N\) with \(1\le n\) and \(\operatorname{HypQD}(q,d)\). Let \(L\) be a number field, and let \(\zeta,a,b\in L\) be an \(n,q,d\)-layer. Then
\[
e_L(2)=2^{n-1},\qquad f_L(2)=2,\qquad g_L(2)=2,
\]
and
\[
g_{L^+}(2)=1,\qquad e_{L^+}(2)=2^{n-1},\qquad f_{L^+}(2)=2.
\]
