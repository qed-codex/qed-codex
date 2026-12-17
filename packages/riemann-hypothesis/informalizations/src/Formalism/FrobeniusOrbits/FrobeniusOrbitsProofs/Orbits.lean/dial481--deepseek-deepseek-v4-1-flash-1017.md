---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/Orbits.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module studies a family of groups built from the units of the integers and the units of the rings \(\mathbb Z/2^{e+2}\mathbb Z\) modulo \(\pm1\). Its main results are the four host-orbit assertions—parity and order of elements, action on places, orbit cardinality, and a finite-order matrix bound—together with their conjunction. The central idea is that the distinguished element \(C_0=(-1,-1)\) acts by a sign on the character defining the subset \(\Psi_e\), so membership in \(\Psi_e\) is governed by parity; the \(2\)-power quotient forces the relevant orders to be even; and cyclotomic dimension estimates reduce the matrix-order bound to a degree computation.

Let \(U=\mathbb Z^{\times}\) be the group of units of the integers. Put \(G_0=U\times U\) and \(C_0=(-1,-1)\). For \(e\ge0\), let \(R_e=\mathbb Z/2^{e+2}\mathbb Z\), let \(H_e=R_e^{\times}/\langle -1\rangle\), and set \(G_e=G_0\times H_e\). The character \(\chi_e:G_e\to U\) is the projection to the second \(U\)-coordinate of the \(G_0\)-factor: if \(g=((a,b),h)\), then \(\chi_e(g)=b\). Let \(\Psi_e=\ker\chi_e\). The module also uses the element \(\kappa_e=(C_0,1)=((-1,-1),1)\in G_e\), the place map \(\operatorname{place}_e:G_e\to G_e\) given by \(\operatorname{place}_e(x)=x\) when \(\chi_e(x)=1\) and \(\operatorname{place}_e(x)=\kappa_e x\) otherwise, and the element \(\sigma_e=((-1,1),1)\in G_e\), whose first coordinate \((\sigma_e)_1=(-1,1)\in G_0\) appears below.

<!-- lean: Formalism.FrobeniusOrbits.Orbits.orderOf_conjugation_eq_two -->
**Lemma 1.** The element \(C_0=(-1,-1)\in G_0\) has order \(2\).

Indeed, each coordinate \(-1\) has order \(2\) in \(U\), and \(-1\ne1\); hence \(C_0\ne1\) and \(C_0^2=1\).

<!-- lean: Formalism.FrobeniusOrbits.Orbits.chD_apply -->
**Lemma 2.** For every \(e\) and every \(g\in G_e\), the character value \(\chi_e(g)\) is the second coordinate of the \(G_0\)-component of \(g\). Equivalently, if \(g=((a,b),h)\), then \(\chi_e(g)=b\).

This is immediate from the definition of \(\chi_e\).

<!-- lean: Formalism.FrobeniusOrbits.Orbits.prim_bound -->
**Lemma 3 (Primitive-root dimension bound).** Let \(F\) and \(K\) be fields, both \(\mathbb Q\)-algebras, with \(K\) an \(F\)-algebra and with the scalar tower \(\mathbb Q\to F\to K\). Assume \([F:\mathbb Q]\) and \([K:F]\) are finite. If \(g\) is prime and \(\mu\in K\) is a primitive \(g\)-th root of unity, then
\[
g-1\le [F:\mathbb Q][K:F].
\]

Since \(K\) is a \(\mathbb Q\)-algebra, it has characteristic \(0\). The tower \(\mathbb Q\to F\to K\) makes \(K\) finite-dimensional over \(\mathbb Q\), so \(\mu\) is integral over \(\mathbb Q\). Its minimal polynomial over \(\mathbb Q\) is the \(g\)-th cyclotomic polynomial, which is irreducible for prime \(g\), and its degree is \(g-1\). Hence \([\mathbb Q(\mu):\mathbb Q]=g-1\). By the tower law,
\[
[K:\mathbb Q]=[K:\mathbb Q(\mu)]\,[\mathbb Q(\mu):\mathbb Q]
\]
and also \([K:\mathbb Q]=[F:\mathbb Q][K:F]\). Since \([K:\mathbb Q(\mu)]\ge1\), the desired inequality follows.

<!-- lean: Formalism.FrobeniusOrbits.Orbits.dim_bound -->
**Lemma 4 (Matrix dimension bound).** Let \(B\) be a field that is a finite-dimensional \(\mathbb Q\)-algebra. Let \(g\) be prime and \(k\ge0\). If \(M\in M_k(B)\) satisfies \(M^g=I\) and \(M\ne I\), then
\[
g-1\le [B:\mathbb Q]\,k.
\]

Let \(m\) be the minimal polynomial of \(M\) over \(B\). Since \(M^g=I\), \(m\) divides \(X^g-1\). For prime \(g\),
\[
X^g-1=(X-1)\Phi_g(X),
\]
where \(\Phi_g\) is the \(g\)-th cyclotomic polynomial. Because \(M\ne I\), \(m\) does not divide \(X-1\). By Cayley–Hamilton, \(\deg m\le k\). Since \(m\) divides the product and not the first factor, some irreducible factor \(f\) of \(m\) divides \(\Phi_g\). The quotient \(B[X]/(f)\) is a field extension of \(B\) of degree \(\deg f\le k\) and contains a primitive \(g\)-th root of unity, namely the class of \(X\). Applying Lemma 3 with base \(B\) gives
\[
g-1\le [B:\mathbb Q]\deg f\le [B:\mathbb Q]k.
\]

<!-- lean: Formalism.FrobeniusOrbits.hostOrbits -->
**Theorem 5 (Parity and order in the host orbits).** Let \(e\ge0\) and \(\phi\in G_e\). Assume \(\phi_1=C_0\) or \(\phi_1=(1,-1)\). Then:

1. For every \(\tau\in\Psi_e\) and every \(i\ge0\),
\[
\phi^i\tau\in\Psi_e \quad\text{if and only if}\quad i \text{ is even}.
\]

2. If \(\phi_1=C_0\) and \(\phi_2\ne1\), then \(\operatorname{ord}(\phi_2)\) is even and
\[
\operatorname{ord}(\phi)=\operatorname{ord}(\phi_2).
\]

For the first assertion, \(\tau\in\Psi_e\) means \(\chi_e(\tau)=1\). Under either allowed value of \(\phi_1\), the character value \(\chi_e(\phi)\) is \(-1\). Hence
\[
\chi_e(\phi^i\tau)=(-1)^i,
\]
so \(\phi^i\tau\in\Psi_e\) exactly when \(i\) is even.

For the second assertion, let \(N=2^{e+1}\). Every element \(x\in H_e\) satisfies \(x^N=1\): choosing a representative unit in \(R_e^\times\), the unit group has order \(2^{e+1}\), and the same relation holds in the quotient. Thus \(\operatorname{ord}(\phi_2)\) divides \(2^{e+1}\), so it is a power of \(2\). Since \(\phi_2\ne1\), its order is greater than \(1\), hence even. The order of the product \(\phi=(\phi_1,\phi_2)\) is
\[
\operatorname{lcm}\bigl(\operatorname{ord}(\phi_1),\operatorname{ord}(\phi_2)\bigr).
\]
By Lemma 1, \(\operatorname{ord}(\phi_1)=\operatorname{ord}(C_0)=2\). Since \(\operatorname{ord}(\phi_2)\) is even, the least common multiple is \(\operatorname{ord}(\phi_2)\).

<!-- lean: Formalism.FrobeniusOrbits.hostOrbitsPlaces -->
**Theorem 6 (Action on places).** Let \(e\ge0\), \(\phi\in G_e\), \(\tau\in\Psi_e\), and \(i\ge0\). Assume \(\phi_1=C_0\) or \(\phi_1=(1,-1)\). Then:

1. The second component satisfies
\[
\bigl(\operatorname{place}_e(\phi^i\tau)\bigr)_2=\phi_2^i\tau_2.
\]

2. If \(\phi_1=C_0\), then
\[
\bigl(\operatorname{place}_e(\phi^i\tau)\bigr)_1=\tau_1.
\]

3. If \(\phi_1=(1,-1)\), then
\[
\bigl(\operatorname{place}_e(\phi^i\tau)\bigr)_1=
\begin{cases}
\tau_1, & i \text{ even},\\
(\sigma_e)_1\tau_1, & i \text{ odd}.
\end{cases}
\]

As in Theorem 5, \(\chi_e(\tau)=1\) and \(\chi_e(\phi)=-1\), so \(\chi_e(\phi^i\tau)=(-1)^i\). If \(i\) is even, \(\operatorname{place}_e\) fixes \(\phi^i\tau\). If \(i\) is odd, \(\operatorname{place}_e\) multiplies by \(\kappa_e\). The second-coordinate formula follows because \(\kappa_e\) has second coordinate \(1\). The first-coordinate formulas are the direct coordinate computations in the two cases \(\phi_1=C_0\) and \(\phi_1=(1,-1)\), with the auxiliary element \(\sigma_e\) recording the remaining first-coordinate factor in the second case.

<!-- lean: Formalism.FrobeniusOrbits.hostOrbitCount -->
**Theorem 7 (Orbit cardinality).** Let \(e\ge0\), let \(\phi\in G_e\) with \(\phi_1=C_0\), and let \(\tau\in\Psi_e\). Then the set
\[
\left\{\operatorname{place}_e(\phi^i\tau): i\ge0\right\}
\]
has cardinality \(\operatorname{ord}(\phi_2)\).

By Theorem 6, since \(\phi_1=C_0\),
\[
\operatorname{place}_e(\phi^i\tau)=(\tau_1,\phi_2^i\tau_2).
\]
The map \(x\mapsto(\tau_1,x\tau_2)\) from \(H_e\) to \(G_e\) is injective by right cancellation. Therefore the cardinality of the displayed set equals the cardinality of the cyclic subgroup generated by \(\phi_2\), namely \(\operatorname{ord}(\phi_2)\).

<!-- lean: Formalism.FrobeniusOrbits.hostFiniteOrder -->
**Theorem 8 (Finite-order matrix bound).** Let \(e,q,d\) be natural numbers with \(q\) and \(d\) distinct odd primes, and let \(L\) be a number field with elements \(\zeta,a,b\in L\) forming a layer of level \(e+2\) (that is, \(\zeta\) is a primitive \(2^{e+2}\)-th root of unity, \(a^2=-q\), \(b^2=-d\), and \(L=\mathbb Q(\zeta,a,b)\)). Write \(W_{\zeta,a,b}=\mathbb Q(a,b,\zeta+\zeta^{-1})\subseteq L\) for the host field attached to the layer; the layer hypothesis gives \([W_{\zeta,a,b}:\mathbb Q]=2^{e+2}\). For every \(k\ge0\), every prime \(g\), and every \(k\times k\) matrix \(N\) over \(W_{\zeta,a,b}\), if \(N^g=I\) and \(N\ne I\), then
\[
g-1\le 2^{e+2}k.
\]

Apply Lemma 4 to the field \(W_{\zeta,a,b}\), the prime \(g\), and the matrix \(N\). It yields
\[
g-1\le [W_{\zeta,a,b}:\mathbb Q]\,k.
\]
The layer degree computation gives \([W_{\zeta,a,b}:\mathbb Q]=2^{e+2}\), so the conclusion follows.

<!-- lean: Formalism.FrobeniusOrbits.hostOrbitsFin -->
**Theorem 9.** The four host-orbit assertions hold simultaneously: the parity and order statement of Theorem 5, the place-action statement of Theorem 6, the orbit-cardinality statement of Theorem 7, and the finite-order matrix bound of Theorem 8.

This is the conjunction of Theorems 5 through 8.
