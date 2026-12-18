---
module: "src/Formalism/FrobeniusOrbits/HostCorollaries.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module assembles the final corollaries of the Frobenius-orbit development, packaging results proved in the imported modules into standalone corollaries and two summary bundles. The main results are two package theorems: one collecting the field-arithmetic invariants of a family of host fields \(E\) over admissible layers, and one collecting the place-orbit, pro-\(p\), conductor, and thick-set properties. The central idea is that an explicit Galois-action map on \(E\), together with its specification on the three generators \(a_E,b_E,\theta_E\), determines complex conjugation, the real subfield, the CM type, arithmetic Frobenius elements, decomposition and inertia groups, splitting in an auxiliary quadratic field, ramification, and the conductor. A separate group-theoretic and combinatorial part controls place orbits and produces thick sets with a quantitative lower bound.

We fix a nonnegative integer \(r\), the exponent parameter. There are two admissibility conditions on a pair \((q,d)\) used below: odd-admissibility means that \(q\) and \(d\) are distinct odd primes, and host-admissibility means that \(q\) and \(d\) are primes with \(q\equiv 3\pmod 8\), \(d\equiv 7\pmod{16}\), and \(\left(\frac{-d}{q}\right)=1\); each theorem states which one it uses. Let \(L\) be a number field, and let \(\zeta,a,b\in L\) form a layer of exponent \(r+2\) for \((q,d)\) (meaning \(\zeta\) is a primitive \(2^{r+2}\)-th root of unity, \(a^2=-q\), \(b^2=-d\), and \(L=\mathbb Q(\zeta,a,b)\)). Inside \(L\), define the cyclotomic real subfield \(F_1(\zeta)=\mathbb Q(\zeta+\zeta^{-1})\), the quadratic field \(K=\mathbb Q(b)\), and the host field \(E=\mathbb Q(a,b)\sqcup F_1(\zeta)\subseteq L\). Let \(a_E,b_E,\theta_E\in E\) denote the elements \(a\), \(b\), and \(\zeta+\zeta^{-1}\) viewed in \(E\), let \(K_{\mathrm{in}}=\mathbb Q(b_E)\subseteq E\) be the corresponding copy of \(K\) inside \(E\), and let \(F\subseteq E\) be the maximal real subfield of \(E\). Let \(\mathcal O_E,\mathcal O_F,\mathcal O_K,\mathcal O_{K_{\mathrm{in}}}\) be the corresponding rings of integers. For a prime \(p\), write \(g_K(p)\) for the number of prime ideals of \(\mathcal O_K\) above \(p\).

On the group-theoretic side, set
\[
H_r = (\mathbb Z/2^{r+2}\mathbb Z)^\times / \langle -1\rangle, \qquad
G_r = (\mathbb Z^\times \times \mathbb Z^\times) \times H_r,
\]
writing elements of \(G_r\) as \(((\varepsilon_1,\varepsilon_2),h)\) with \(\varepsilon_1,\varepsilon_2\in\mathbb Z^\times\) and \(h\in H_r\). Let \(h_r\colon (\mathbb Z/2^{r+2}\mathbb Z)^\times \to H_r\) be the quotient map \(u\mapsto u\langle -1\rangle\), and define the elements \(c_r,s_r\in G_r\) and the index-two subgroup \(\Psi_r\le G_r\) by
\[
c_r = ((-1,-1),1), \qquad s_r = ((-1,1),1), \qquad \Psi_r = \{((\varepsilon_1,\varepsilon_2),h)\in G_r : \varepsilon_2 = 1\} = \ker\bigl(((\varepsilon_1,\varepsilon_2),h)\mapsto \varepsilon_2\bigr).
\]
For \(\tau\in\operatorname{Gal}(L/\mathbb Q)\), the layer's Galois parametrization \(\operatorname{galMap}\colon \operatorname{Gal}(L/\mathbb Q)\to (\mathbb Z/2^{r+2}\mathbb Z)^\times\times\mathbb Z^\times\times\mathbb Z^\times\) sends \(\tau\) to \((u_\tau,\operatorname{sgn}_\tau(a),\operatorname{sgn}_\tau(b))\), where \(u_\tau\in(\mathbb Z/2^{r+2}\mathbb Z)^\times\) is the unique unit with \(\tau(\zeta)=\zeta^{\operatorname{val}(u_\tau)}\) and \(\operatorname{sgn}_\tau(x)\in\mathbb Z^\times\) is \(1\) if \(\tau(x)=x\) and \(-1\) otherwise.
For \(\sigma\in\operatorname{Gal}(E/\mathbb Q)\), the Galois-action map \(\gamma\colon \operatorname{Gal}(E/\mathbb Q)\to G_r\) is defined by \(\gamma(\sigma)=((\varepsilon_1(\sigma),\varepsilon_2(\sigma)),h(\sigma))\), where \(\varepsilon_1(\sigma),\varepsilon_2(\sigma)\in\mathbb Z^\times\) record the signs by which \(\sigma\) acts on \(a_E\) and \(b_E\) (taking the value \(-1\) if \(\sigma\) negates the element and \(1\) otherwise), and \(h(\sigma)=h_r(u)\) whenever there exists \(u\in(\mathbb Z/2^{r+2}\mathbb Z)^\times\) with integer representative \(u_0\in\{0,\dots,2^{r+2}-1\}\) such that \(\sigma(\theta_E)=\zeta^{u_0}+\zeta^{-u_0}\) (and \(h(\sigma)=1\) if no such \(u\) exists). Complex conjugation on \(\mathbb C\) is denoted by an overline.

For the place-orbit and combinatorial results of Theorem 10, a finite set \(S\subset\mathbb N\) has *no \(\ell\)-relations* if for all pairwise distinct \(s_1,s_2,s_3\in S\) and all integers \(i,j\) with \(0<|i|\le\ell\), \(0<|j|\le\ell\), and \(i\neq j\), one has \(j(s_2-s_1)\neq i(s_3-s_1)\). For a prime ideal \(\mathfrak p\) of \(\mathcal O_F\), the *eta function* is defined by \(\eta(\mathfrak p)=1\) if there are exactly \(2\) prime ideals of \(\mathcal O_E\) above \(\mathfrak p\), and \(\eta(\mathfrak p)=-1\) otherwise. Finally, the *place map* \(\operatorname{place}\colon G_r\to G_r\) is defined by \(\operatorname{place}(g)=g\) if \(g\in\Psi_r\) (i.e., \(\varepsilon_2=1\)) and \(\operatorname{place}(g)=c_r g\) otherwise.

<!-- lean: Formalism.FrobeniusOrbits.Final.conj -->
**Theorem 1 (Complex conjugation and the CM structure).** Assume \((q,d)\) is odd-admissible and \(L,\zeta,a,b\) form a layer of exponent \(r+2\). Then \(E\) is a CM field. Moreover, for every complex embedding \(\varphi\colon E\to\mathbb C\) and every \(\sigma\in\operatorname{Gal}(E/\mathbb Q)\), the identity
\[
\varphi(\sigma x)=\overline{\varphi(x)}
\]
holds for all \(x\in E\) if and only if \(\gamma(\sigma)=c_r\).

<!-- lean: Formalism.FrobeniusOrbits.Final.real -->
**Theorem 2 (The real subfield).** Under the same odd-admissibility and layer hypotheses, \(F\) has degree \(2^{r+1}\) over \(\mathbb Q\). For \(x\in E\), the following are equivalent: (i) \(x\in F\); (ii) \(x\) is fixed by every \(\sigma\in\operatorname{Gal}(E/\mathbb Q)\) with \(\gamma(\sigma)=c_r\); (iii) viewed as an element of \(L\), \(x\) lies in \(\mathbb Q(ab,\zeta+\zeta^{-1})\).

<!-- lean: Formalism.FrobeniusOrbits.Final.f1 -->
**Theorem 3 (Real-subfield characterization of the cyclotomic layer).** Assume odd-admissibility. Then \(\mathbb Q(\zeta)\) is a cyclotomic extension of conductor \(2^{r+2}\). The maximal real subfield of \(\mathbb Q(\zeta)\) is identified with \(F_1(\zeta)\subset L\): for \(x\in\mathbb Q(\zeta)\), \(x\) lies in the maximal real subfield if and only if its image in \(L\) lies in \(F_1(\zeta)\). The field \(F_1(\zeta)\) has degree \(2^r\) over \(\mathbb Q\). Every element of \(F_1(\zeta)\) is totally real: for every complex embedding \(\varphi\) of \(L\), \(\overline{\varphi(x)}=\varphi(x)\). Finally, for \(\sigma\in\operatorname{Gal}(E/\mathbb Q)\), the second component of \(\gamma(\sigma)\) is \(1\) if and only if \(\sigma\) fixes \(F_1(\zeta)\) pointwise.

<!-- lean: Formalism.FrobeniusOrbits.Final.cmType -->
**Theorem 4 (CM type).** Under odd-admissibility, define the set of complex embeddings
\[
\mathcal C = \{\varphi\colon E\to\mathbb C : \varphi(b_E) = i\sqrt{d}\}.
\]
Then \(\mathcal C\) is a CM type on \(E\): for every complex embedding \(\varphi\colon E\to\mathbb C\), exactly one of \(\varphi\) and \(\overline{\cdot}\circ\varphi\) belongs to \(\mathcal C\). The cardinality of \(\mathcal C\) is \(2^{r+1}\). For \(\varphi\in\mathcal C\) and \(\sigma\in\operatorname{Gal}(E/\mathbb Q)\), the embedding \(x\mapsto\varphi(\sigma x)\) belongs to \(\mathcal C\) if and only if \(\gamma(\sigma)\in\Psi_r\).

<!-- lean: Formalism.FrobeniusOrbits.Final.frob -->
**Theorem 5 (Arithmetic Frobenius).** Assume odd-admissibility. Let \(p\) be a prime with \(p\neq 2,q,d\), and let \(P\) be a prime of \(\mathcal O_E\) above \(p\). There exists an arithmetic Frobenius element at \(P\). Write \(\gamma(\sigma)=((\varepsilon_1(\sigma),\varepsilon_2(\sigma)),h(\sigma))\). For \(\sigma\in\operatorname{Gal}(E/\mathbb Q)\), \(\sigma\) is an arithmetic Frobenius at \(P\) if and only if the integer representative of \(\varepsilon_1(\sigma)\) equals the Jacobi symbol \((-q/p)\), the integer representative of \(\varepsilon_2(\sigma)\) equals \((-d/p)\), and \(h(\sigma)=h_r(u)\) for some unit \(u\) modulo \(2^{r+2}\) whose residue is \(p\). Moreover, the only automorphism of \(E\) acting trivially on \(\mathcal O_E\) modulo \(P\) is the identity.

<!-- lean: Formalism.FrobeniusOrbits.Final.splitK -->
**Theorem 6 (Splitting in the quadratic field \(K\)).** Assume host-admissibility. For every prime \(p\), the number \(g_K(p)\) equals \(2\) if and only if \(p=2\) or (\(p\neq 2\) and the Jacobi symbol \((-d/p)=1\)). In particular \(g_K(d)=1\) and \(g_K(q)=2\). For any prime \(p\) with \(p\neq 2,q,d\), any prime \(P\) of \(\mathcal O_E\) above \(p\), and any arithmetic Frobenius \(\sigma\) at \(P\), one has \(\gamma(\sigma)\in\Psi_r\) if and only if \(g_K(p)=2\).

<!-- lean: Formalism.FrobeniusOrbits.Final.efgTwo -->
**Theorem 7 (The prime \(2\) in \(E\) and \(F\)).** Assume host-admissibility. In \(E\), the prime \(2\) has ramification index \(2^r\), inertia degree \(2\), and exactly two primes above it. In \(F\), the prime \(2\) has exactly one prime above it, ramification index \(2^r\), and inertia degree \(2\).

<!-- lean: Formalism.FrobeniusOrbits.Final.ramified -->
**Theorem 8 (Ramified primes).** Assume \(r\ge 1\) and host-admissibility. Let \(p\) be a prime and \(P\) a prime of \(\mathcal O_E\) above \(p\). The inertia subgroup at \(P\) is nontrivial—equivalently, there exists a nontrivial \(\sigma\in\operatorname{Gal}(E/\mathbb Q)\) such that \(\sigma x\equiv x\pmod P\) for all \(x\in\mathcal O_E\)—if and only if \(p\in\{2,q,d\}\).

<!-- lean: Formalism.FrobeniusOrbits.Final.host_field -->
**Theorem 9 (Field-arithmetic package).** The following properties all hold simultaneously.

(a) (Explicit example.) The pair \((11,7)\) is host-admissible, and for every \(r\) there exist a number field \(L\) and elements \(\zeta,a,b\) forming a layer of exponent \(r+2\) for \((11,7)\).

(b) (Group structure.) For every \(r\), the group \(G_r\) has order \(2^{r+2}\); the subgroup \(\Psi_r\) has index \(2\); \(c_r\notin\Psi_r\); \(s_r\in\Psi_r\); \(c_r\) has order \(2\); the subgroup \(H_r\) is cyclic of order \(2^r\); the element \(h_r(5)\) has order \(2^r\); and there is an isomorphism from the additive group of \(\mathbb Z/2^r\mathbb Z\) to \(H_r\) sending \(1\) to \(h_r(5)\).

(c) (Order formula.) For every \(r\), every natural number \(j\), every integer \(l\), and every unit \(u\) modulo \(2^{r+2}\) with \(u\equiv l\pmod{2^{r+2}}\), the order of \(h_r(u)\) is at most \(2^j\) if and only if \(l\) is congruent to \(1\) or \(-1\) modulo \(2^{\max(r+2-j,0)}\) (so the modulus is \(1\) when \(j\ge r+2\)). Moreover, for every element \(x\in G_r\), \(c_r\) lies in the cyclic subgroup generated by \(x\) if and only if \(x=c_r\).

(d) (Reciprocity sign.) For every host-admissible pair \((q,d)\), the Jacobi symbol \((-q/d)\) equals \(-1\).

(e) (Fixed field.) Under odd-admissibility, \(E=\mathbb Q(\zeta+\zeta^{-1},a,b)\). An element \(x\in L\) lies in \(E\) if and only if every \(\tau\in\operatorname{Gal}(L/\mathbb Q)\) whose layer parameter is \((-1,1,1)\) fixes \(x\).

(f) (Galois property.) Under odd-admissibility, \(E/\mathbb Q\) is Galois of degree \(2^{r+2}\). The map \(\gamma\colon\operatorname{Gal}(E/\mathbb Q)\to G_r\) is a group homomorphism and a bijection.

(g) (Galois action specification.) Under odd-admissibility, let \(\sigma\in\operatorname{Gal}(E/\mathbb Q)\) and write \(\gamma(\sigma)=((\varepsilon_1,\varepsilon_2),h)\). Then \(\sigma(a_E)=\varepsilon_1 a\) and \(\sigma(b_E)=\varepsilon_2 b\). For a unit \(u\) modulo \(2^{r+2}\), the \(H\)-component \(h\) equals \(h_r(u)\) if and only if \(\sigma(\theta_E)=\zeta^{u_0}+\zeta^{-u_0}\), where \(u_0\) is the integer representative of \(u\). If \(\tau\in\operatorname{Gal}(L/\mathbb Q)\) restricts to \(\sigma\) on \(E\) and corresponds to the triple \((u,\varepsilon_1,\varepsilon_2)\) in the layer’s Galois parametrization, then \(\gamma(\sigma)=((\varepsilon_1,\varepsilon_2),h_r(u))\).

(h) The conjugacy property of Theorem 1.

(i) The real-subfield property of Theorem 2.

(j) The real-subfield characterization of Theorem 3.

(k) (Roots of unity.) Under host-admissibility and \(q\neq 3\), the only roots of unity in \(E\) are \(1\) and \(-1\).

(l) The arithmetic Frobenius property of Theorem 5.

(m) (Inertia subgroups at \(2,q,d\).) Under host-admissibility, for a prime \(P\) of \(\mathcal O_E\) above \(2\) and \(\sigma\in\operatorname{Gal}(E/\mathbb Q)\), \(\sigma\) is in the inertia subgroup at \(P\) if and only if the pair of unit components of \(\gamma(\sigma)\) equals \((1,1)\). For \(P\) above \(q\), \(\sigma\) is in the inertia subgroup if and only if \(\gamma(\sigma)=1\) or \(\gamma(\sigma)=s_r\). For \(P\) above \(d\), \(\sigma\) is in the inertia subgroup if and only if \(\gamma(\sigma)=1\) or \(\gamma(\sigma)=((1,-1),1)\).

(n) (Complex conjugation is never inertial.) Under host-admissibility, if \(\gamma(\sigma)=c_r\), then for every nonzero prime ideal \(P\) of \(\mathcal O_E\) there exists \(x\in\mathcal O_E\) with \(\sigma x-x\notin P\). Equivalently, \(c_r\) is not in the inertia subgroup of any nonzero prime.

(o) (Decomposition groups at \(2,q,d\).) Under host-admissibility, fix units \(u_q\) and \(u_d\) modulo \(2^{r+2}\) with residues \(q\) and \(d\). For a prime \(P\) of \(\mathcal O_E\) above \(2\), an automorphism \(\sigma\) stabilizes \(P\) if and only if \(\gamma(\sigma)\in\Psi_r\). For \(P\) above \(q\), \(\sigma\) stabilizes \(P\) if and only if the second unit component \(\varepsilon_2(\sigma)\) equals \(1\) and there exists \(k\in\mathbb N\) such that \(h(\sigma)=h_r(u_q)^k\). For \(P\) above \(d\), \(\sigma\) stabilizes \(P\) if and only if there exists \(k\in\mathbb N\) such that the first unit component \(\varepsilon_1(\sigma)\) equals \((-1)^k\) and \(h(\sigma)=h_r(u_d)^k\).

(p) (Complex conjugation does not stabilize these primes.) Under host-admissibility, if \(\gamma(\sigma)=c_r\), then \(\sigma\) does not stabilize any prime above \(2\), any prime above \(q\), or, when \(r\ge 2\), any prime above \(d\).

(q) The \(2\)-adic \(e/f/g\) property of Theorem 7.

(r) The splitting property in \(K\) of Theorem 6.

(s) The CM-type property of Theorem 4.

<!-- lean: Formalism.FrobeniusOrbits.Final.host_places -->
**Theorem 10 (Place-orbit and thick-set package).** The following properties all hold simultaneously.

(a) (Thick orbits.) Let \(n\) be a positive integer and \(\ell\ge 2\). Let \(S\) be a finite set of natural numbers such that \(4\ell s<n\) for all \(s\in S\) and \(S\) has no \(\ell\)-relations. For \(u_0,t,w\in\mathbb Z/n\mathbb Z\), the following hold. If the additive order of \(w\) is greater than \(4\ell\), then for every integer \(i_0\) the interval \(\{i_0,i_0+1,\dots,i_0+\ell-1\}\) contains at most two indices \(i\) for which \(t+i w\) lies in the translate of \(S\) by \(u_0\). If the additive order of \(w\) is at most \(4\ell\), then the set of all \(x\in\mathbb Z/n\mathbb Z\) for which \(x=t+i w\) for some integer \(i\) and \(x\) lies in the translate of \(S\) by \(u_0\) has cardinality at most one.

(b) (Existence of thick sets.) There is a positive constant \(C\) such that for every natural number \(n\) and every integer \(\ell\ge 2\) there exists a finite set \(S\) of natural numbers with \(4\ell s<n\) for all \(s\in S\), no \(\ell\)-relations, and
\[
\frac{n}{\ell}\exp\left(-C\sqrt{\log n\,\log \ell}\right)\le |S|,
\]
where the displayed logarithm is understood with \(\log 0=0\).

(c) (Top-set selection.) Let \(\alpha\) and \(\iota\) be finite sets, let \(\delta,\beta\) be real numbers with \(0<\delta\le 1\) and \(0\le\beta\), let \(\omega\colon\iota\to\mathbb R\) be nonnegative, and let \(\mathrm{Bad}\) be a predicate on \(\iota\times\alpha\times\mathcal P(\alpha)\). Suppose \(16\le\delta|\alpha|\) and suppose that for every \(p\in\iota\) and \(t\in\alpha\),
\[
\sum_{T\subseteq \alpha} \mathbf 1_{t\in T\ \text{and}\ \mathrm{Bad}(p,t,T)}\,\mathrm{bern}_\delta(T)\le \beta\delta,
\]
where \(\mathrm{bern}_\delta(T)=\delta^{|T|}(1-\delta)^{|\alpha|-|T|}\). Then there exists \(T\subseteq\alpha\) such that
\[
\frac{\delta|\alpha|}{2}\le |T|\le 2\delta|\alpha|
\]
and
\[
\sum_{p\in\iota} \omega(p)\,|\{t\in T:\mathrm{Bad}(p,t,T)\}|
\le 4\beta\delta|\alpha|\sum_{p\in\iota}\omega(p).
\]

(d) (Pro-\(p\) finite-order property.) Let \(\pi\) be a prime. Let \(X\) be a compact, totally disconnected topological group such that every open normal subgroup has index a power of \(\pi\). Then every element of finite order in \(X\) has order a power of \(\pi\).

(e) (Stability in linear groups.) Under odd-admissibility, let \(k\) be a natural number and \(\lambda\) a prime with \(2^{r+2}k<\lambda-1\). Then every subgroup \(\Gamma\) of \(\mathrm{GL}_k(E)\) all of whose elements have \(\lambda\)-power order is trivial.

(f) (Ordinary condition.) Under host-admissibility, let \(p\) be a prime and \(P\) a prime of \(\mathcal O_E\) above \(p\). The following are equivalent: (i) for all \(\sigma,\tau\in\operatorname{Gal}(E/\mathbb Q)\) with \(\tau\) stabilizing \(P\), one has \(\gamma(\sigma\tau)\in\Psi_r\) if and only if \(\gamma(\sigma)\in\Psi_r\); (ii) the quadratic field \(K\) splits \(p\), i.e. \(g_K(p)=2\). Equivalently, the image of the decomposition group at \(P\) under \(\gamma\) is contained in \(\Psi_r\) exactly when \(g_K(p)=2\).

(g) (Unimodular trace description.) Under host-admissibility, let \(\sigma\in\operatorname{Gal}(E/\mathbb Q)\) with \(\gamma(\sigma)=c_r\). Let \(\mathfrak b\) be an ideal of \(\mathcal O_E\) such that the relative different \(\mathfrak D_{E/K_{\mathrm{in}}}\) of \(E\) over \(K_{\mathrm{in}}\) equals \(\mathfrak b\cdot\sigma(\mathfrak b)\). Then for \(x\in E\), \(x\) lies in the inverse fractional ideal \(\mathfrak b^{-1}\) if and only if for every \(y\in\mathfrak b^{-1}\), the trace \(\operatorname{Tr}_{E/K_{\mathrm{in}}}(x\cdot\sigma(y))\) is an algebraic integer over \(K_{\mathrm{in}}\), i.e. lies in the image of \(\mathcal O_{K_{\mathrm{in}}}\) in \(K_{\mathrm{in}}\).

(h) (Conductor.) Under host-admissibility, for every positive integer \(m\), there exists a \(\mathbb Q\)-algebra embedding of \(E\) into the \(m\)-th cyclotomic field \(\mathbb Q(\zeta_m)\) if and only if the integer
\[
\begin{cases}
qd, & r=0,\\
2^{r+2}qd, & r>0,
\end{cases}
\]
divides \(m\).

(i) (Eta function.) Under host-admissibility, every nonzero prime \(\mathfrak p\) of \(F\) either splits completely in \(E\) (two primes above \(\mathfrak p\)) or is inert (one prime above \(\mathfrak p\) with inertia degree \(2\)). For the eta function \(\eta\) on primes of \(F\), for any prime \(p\neq 2,q,d\), any prime \(P\) of \(E\) above \(p\), and any arithmetic Frobenius \(\sigma\) at \(P\), one has \(\eta(P\cap\mathcal O_F)=-1\) if and only if \(\gamma(\sigma)=c_r\). If \(p=2\), if \(p=q\), or if \(p=d\) and \(r\ge 2\), then \(\eta(P\cap\mathcal O_F)=1\) for every prime \(P\) of \(E\) above \(p\).

(j) (Orbit count for a sign component.) For every \(r\), let \(\psi\in G_r\) have pair of unit components \((1,-1)\). For every \(\rho\in\Psi_r\), the order of \(\psi\) is the least common multiple of \(2\) and the order of the \(H\)-component of \(\psi\), and the set of places obtained by applying the place map to the elements \(\psi^i\rho\) for \(i\ge 0\) has cardinality equal to the order of \(\psi\).
