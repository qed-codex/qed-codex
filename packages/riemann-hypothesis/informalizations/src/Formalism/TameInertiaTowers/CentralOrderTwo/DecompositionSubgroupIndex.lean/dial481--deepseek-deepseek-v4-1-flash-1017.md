---
module: "src/Formalism/TameInertiaTowers/CentralOrderTwo/DecompositionSubgroupIndex.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module proves the two-adic splitting data for the Galois layers appearing in a cyclotomic tower. The central results are: under the Galois layer hypothesis, every prime over \(2\) has ramification index \(2^{n-1}\), inertia degree \(2\), and there are exactly two primes over \(2\); consequently the decomposition and inertia subgroups are identified with explicit subgroups \(\Delta_n\) and \(\mathcal I_n\) of the layer group \(G_n\). When the real layer hypothesis is also assumed, the same ramification and inertia data are obtained for the maximal real subfield. The key inputs are elementary sign and half-element constructions for quadratic generators, a cyclotomic ramification estimate, and the fundamental \(efg\)-identity together with subgroup index counts.

**Notation.** Throughout, \(L\) denotes a number field with ring of integers \(\mathcal O_L\), and \(P\subset\mathcal O_L\) is an ideal. We say that \(P\) lies over \(2\) if \(P\cap\mathbb Z=(2)\). For a prime \(P\) over \(2\), write \(e(P/(2))\) and \(f(P/(2))\) for its ramification index and inertia degree over \(2\). For \(n\ge 1\), set
\[
G_n=(\mathbb Z/2^n\mathbb Z)^\times\times\{\pm1\}\times\{\pm1\},
\]
\[
\Delta_n=\{(u,v,1):u\in(\mathbb Z/2^n\mathbb Z)^\times,\ v\in\{\pm1\}\},
\]
\[
\mathcal I_n=\{(u,1,1):u\in(\mathbb Z/2^n\mathbb Z)^\times\}.
\]
Also set \(J_n=(-1,-1,-1)\in G_n\).

For a primitive \(2^n\)-th root of unity \(\zeta\) and elements \(a,b\in L\), define \(\kappa_\zeta(\sigma)\) by \(\sigma(\zeta)=\zeta^{\kappa_\zeta(\sigma)}\), and define
\[
\operatorname{sgn}(\sigma,x)=
\begin{cases}
1,&\sigma(x)=x,\\
-1,&\sigma(x)\ne x.
\end{cases}
\]
The layer map is
\[
\operatorname{gal}_{\zeta,a,b}(\sigma)=
\bigl(\kappa_\zeta(\sigma),\operatorname{sgn}(\sigma,a),\operatorname{sgn}(\sigma,b)\bigr)\in G_n.
\]

A \(2\)-adic layer datum consists of \(n\ge1\), primes \(q,d\) with \(q\equiv3\pmod8\) and \(d\equiv7\pmod8\), a primitive \(2^n\)-th root \(\zeta\), and elements \(a,b\in L\) satisfying \(a^2=-q\), \(b^2=-d\), and \(L=\mathbb Q(\zeta,a,b)\). An odd layer datum is the same with \(q,d\) distinct odd primes.

The Galois layer condition asserts that for every odd layer datum, \(L/\mathbb Q\) is Galois of degree \(2^{n+1}\) and \(\operatorname{gal}_{\zeta,a,b}\) is a group isomorphism from \(\operatorname{Gal}(L/\mathbb Q)\) onto \(G_n\). The real layer condition asserts that for every odd layer datum, \(L\) is a CM field, its maximal real subfield \(K\) is the fixed field of any automorphism whose layer image is \(J_n\), and \([K:\mathbb Q]=2^n\). The decomposition layer condition asserts that for every \(2\)-adic layer datum and prime \(P\) over \(2\), an automorphism stabilizes \(P\) exactly when its layer image lies in \(\Delta_n\). The inertia layer condition asserts that an automorphism acts trivially on the residue field modulo \(P\) exactly when its layer image lies in \(\mathcal I_n\). The \(efg\)-layer condition asserts that in \(L\) one has \(e(P/(2))=2^{n-1}\), \(f(P/(2))=2\), and exactly two primes over \(2\), while in \(K\) there is exactly one prime over \(2\), with ramification index \(2^{n-1}\) and inertia degree \(2\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.two_intCast_mem_iff -->
**Theorem 1 (Integer membership in an ideal over two).** Let \(L\) be a number field, let \(P\subset\mathcal O_L\) lie over \((2)\), and let \(m\in\mathbb Z\). Then \(m\in P\) if and only if \(2\mid m\).

Indeed, since \(P\cap\mathbb Z=(2)\), an integer belongs to \(P\) exactly when it belongs to \((2)\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.exists_int_quad -->
**Theorem 2 (Integrality of a quadratic generator).** Let \(x\in L\) and \(c\in\mathbb Z\), and suppose \(x^2=x+c\). Then there exists \(X\in\mathcal O_L\) such that \(X\) maps to \(x\) under \(\mathcal O_L\hookrightarrow L\) and \(X^2=X+c\) in \(\mathcal O_L\).

The element \(x\) is a root of the monic polynomial \(T^2-T-c\), hence is integral over \(\mathbb Z\). Since \(L\) is a number field, the integral elements of \(L\) are precisely \(\mathcal O_L\). The equation descends to \(\mathcal O_L\) because \(\mathcal O_L\hookrightarrow L\) is injective.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.gal_sq_fix -->
**Theorem 3 (Automorphisms act by sign on square roots of integers).** Let \(L\) be a field with a \(\mathbb Q\)-algebra structure, let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), let \(y\in L\), and let \(m\in\mathbb Z\). If \(y^2=m\), then \(\sigma(y)=y\) or \(\sigma(y)=-y\).

Since \(\sigma\) fixes integers, \((\sigma y)^2=y^2\). In a field, \(u^2=v^2\) implies \(u=v\) or \(u=-v\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.half_elt -->
**Theorem 4 (Half-element construction).** Let \(L\) be a number field, let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), let \(x\in L\), and let \(c\in\mathbb Z\). Suppose \(x^2=4c+1\) and \(\sigma(x)=-x\). Then there exists \(W\in\mathcal O_L\) such that
\[
W^2=W+c,\qquad \sigma(W)=1-W,
\]
where \(\sigma\) acts on \(\mathcal O_L\) through its action on \(L\).

Take \(W=(1+x)/2\). Then \(W^2-W=c\), so \(W\) is a root of \(T^2-T-c\) and hence lies in \(\mathcal O_L\). Also \(\sigma(W)=(1-x)/2=1-W\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.stab_fix -->
**Theorem 5 (Stabilizers fix a suitable square root).** Let \(L\) be a number field, let \(x\in L\), and let \(c\in\mathbb Z\) satisfy \(x^2=4(2c)+1\). Let \(P\subset\mathcal O_L\) be a prime over \(2\), and let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\) stabilize \(P\). Then \(\sigma(x)=x\).

By Theorem 3, if \(\sigma(x)\ne x\), then \(\sigma(x)=-x\). Theorem 4 with \(2c\) in place of \(c\) gives \(W\in\mathcal O_L\) with \(W^2=W+2c\) and \(\sigma(W)=1-W\). Reducing modulo \(P\), since \(2c\in P\), the class of \(W\) satisfies \(w^2=w\), so \(w=0\) or \(w=1\) in the residue field. But \(\sigma\) stabilizes \(P\), hence induces a field automorphism of the residue field fixing \(0\) and \(1\). The relation \(\sigma(W)=1-W\) would send \(0\) to \(1\) or \(1\) to \(0\), a contradiction. Thus \(\sigma(x)=x\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.inertia_fix -->
**Theorem 6 (Inertia fixes a suitable square root).** Let \(L\) be a number field, let \(x\in L\), and let \(c\in\mathbb Z\) satisfy \(x^2=4c+1\). Let \(P\subset\mathcal O_L\) be a prime over \(2\), and let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\) satisfy \(\sigma(y)-y\in P\) for every \(y\in\mathcal O_L\). Then \(\sigma(x)=x\).

If not, Theorem 3 gives \(\sigma(x)=-x\). Theorem 4 yields \(W\in\mathcal O_L\) with \(W^2=W+c\) and \(\sigma(W)=1-W\). The inertia condition gives \(1-2W=\sigma(W)-W\in P\). Hence \((1-2W)^2=4c+1\) lies in \(P\). By Theorem 1, this forces \(2\mid(4c+1)\), impossible. Therefore \(\sigma(x)=x\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.two_le_inertiaDeg -->
**Theorem 7 (Odd constant forces inertia degree at least two).** Let \(P\subset\mathcal O_L\) be a prime over \(2\), let \(W\in\mathcal O_L\), and let \(c\in\mathbb Z\). Suppose \(W^2=W+c\) and \(2\nmid c\). Then \(f(P/(2))\ge2\).

If \(f(P/(2))=1\), then \(\mathcal O_L/P\cong\mathbb F_2\), so the class of \(W\) is \(0\) or \(1\). If \(W\in P\), then \(c=W(W-1)\in P\); if \(W-1\in P\), the same conclusion holds. Thus \(c\in P\), and Theorem 1 gives \(2\mid c\), contradiction.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.le_ramificationIdx -->
**Theorem 8 (Ramification from a high-order root of unity).** Let \(k\ge0\), let \(\zeta\in L\) be a primitive \(2^{k+1}\)-st root of unity, and let \(P\subset\mathcal O_L\) be a prime over \(2\). Then
\[
2^k\le e(P/(2)).
\]

Let \(Z\) be the image of \(\zeta\) in \(\mathcal O_L\). The cyclotomic factorization over primitive \(2^{k+1}\)-st roots, together with \(\Phi_{2^{k+1}}(1)=2\), shows that \((Z-1)^{2^k}\) is associated to \(2\) in \(\mathcal O_L\). Since \(P\) lies over \(2\), we have \(2\in P\), hence \((Z-1)^{2^k}\in P\). Because \(P\) is prime, \(Z-1\in P\). Therefore the ideal \((2)\) is contained in \(P^{2^k}\), so the multiplicity of \(P\) in \((2)\), namely \(e(P/(2))\), is at least \(2^k\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.sgn_eq_one_iff -->
**Theorem 9 (Sign equals one exactly on fixed points).** Let \(L\) be a field with a \(\mathbb Q\)-algebra structure, let \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), and let \(x\in L\). Then \(\operatorname{sgn}(\sigma,x)=1\) if and only if \(\sigma(x)=x\).

This is immediate from the definition of \(\operatorname{sgn}\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.decomposition_subgroup_index -->
**Theorem 10 (Index of the decomposition subgroup).** For every \(n\), the subgroup \(\Delta_n\le G_n\) has index \(2\).

The quotient \(G_n/\Delta_n\) is the projection onto the last factor \(\{\pm1\}\), which has order \(2\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.inertia_subgroup_index -->
**Theorem 11 (Index of the inertia subgroup).** For every \(n\), the subgroup \(\mathcal I_n\le G_n\) has index \(4\).

The quotient \(G_n/\mathcal I_n\) is \(\{\pm1\}\times\{\pm1\}\), which has order \(4\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.two_isPrime -->
**Theorem 12 (The ideal generated by two is prime).** The principal ideal \((2)\subset\mathbb Z\) is prime.

Indeed, \(2\) is a prime integer and is nonzero.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.efg_L -->
**Theorem 13 (Two-adic \(efg\) data in a Galois layer).** Assume the Galois layer condition. Let \(n\ge1\), let \(q,d\) satisfy \(q\equiv3\pmod8\) and \(d\equiv7\pmod8\), let \(\zeta,a,b\in L\) form a \(2\)-adic layer datum, and let \(P\subset\mathcal O_L\) be a prime over \(2\). Then
\[
e(P/(2))=2^{n-1},\qquad f(P/(2))=2,
\]
and exactly two primes of \(\mathcal O_L\) lie over \(2\).

Let \(g\) be the number of primes over \(2\). By the Galois layer condition, \(L/\mathbb Q\) is Galois of degree \(2^{n+1}\), so the fundamental identity gives \(e f g=2^{n+1}\) with the same \(e,f\) for every prime over \(2\).

Since \(q\equiv3\pmod8\), write \(-q=4(2c_q+1)+1\). Then \(a^2=4(2c_q+1)+1\), and \(W_q=(1+a)/2\) satisfies \(W_q^2=W_q+(2c_q+1)\) with \(2c_q+1\) odd. Theorem 7 gives \(f\ge2\). Since \(\zeta\) is a primitive \(2^n\)-th root, Theorem 8 with \(k=n-1\) gives \(e\ge2^{n-1}\).

Since \(d\equiv7\pmod8\), write \(-d=4(2c_d)+1\). Thus \(b^2=4(2c_d)+1\). The Galois layer condition supplies an automorphism \(\tau\) with \(\operatorname{gal}_{\zeta,a,b}(\tau)=(1,1,-1)\). Theorem 9 gives \(\tau(b)\ne b\). If \(\tau\) stabilized \(P\), Theorem 5 with \(c=c_d\) would give \(\tau(b)=b\), contradiction. Hence \(\tau P\ne P\), so \(g\ge2\).

Now \(e f\ge2^{n-1}\cdot2=2^n\), while \(e f g=2^{n+1}\) and \(g\ge2\) give \(e f\le2^n\). Therefore \(e f=2^n\), \(g=2\), and the inequalities force \(e=2^{n-1}\) and \(f=2\).

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.layerDecompTwo_of -->
**Theorem 14 (Galois layer implies the decomposition condition).** Assume the Galois layer condition. Then for every \(2\)-adic layer datum, every prime \(P\subset\mathcal O_L\) over \(2\), and every \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), \(\sigma\) stabilizes \(P\) if and only if \(\operatorname{gal}_{\zeta,a,b}(\sigma)\in\Delta_n\).

If \(\sigma\) stabilizes \(P\), Theorem 5 applied to \(b\) gives \(\sigma(b)=b\), so the last component of \(\operatorname{gal}_{\zeta,a,b}(\sigma)\) is \(1\), i.e. the image lies in \(\Delta_n\).

Conversely, let \(S\) be the stabilizer of \(P\). Theorem 13 gives \(|S|=e f=2^n\). The map \(\operatorname{gal}_{\zeta,a,b}\) is bijective, so the preimage of \(\Delta_n\) has index equal to the index of \(\Delta_n\) in \(G_n\), namely \(2\) by Theorem 10. Hence this preimage has size \(2^{n+1}/2=2^n\). Since \(S\) is contained in this preimage and the two have equal size, they coincide.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.layerInertiaTwo_of -->
**Theorem 15 (Galois layer implies the inertia condition).** Assume the Galois layer condition. Then for every \(2\)-adic layer datum, every prime \(P\subset\mathcal O_L\) over \(2\), and every \(\sigma\in\operatorname{Gal}(L/\mathbb Q)\), the condition \(\sigma(y)-y\in P\) for all \(y\in\mathcal O_L\) holds if and only if \(\operatorname{gal}_{\zeta,a,b}(\sigma)\in\mathcal I_n\).

If \(\sigma\) is inertial, Theorem 6 applied to \(a\) and to \(b\) gives \(\sigma(a)=a\) and \(\sigma(b)=b\). Hence both signs are \(1\), so the image lies in \(\mathcal I_n\).

Conversely, the inertia subgroup has size \(e=2^{n-1}\) by Theorem 13. The preimage of \(\mathcal I_n\) under the bijection has index equal to the index of \(\mathcal I_n\) in \(G_n\), namely \(4\) by Theorem 11, hence size \(2^{n+1}/4=2^{n-1}\). The inertia subgroup is contained in this preimage, and equality of sizes gives equality.

<!-- lean: Formalism.TwoAdicCyclotomicDecomposition.layerEFGTwo_of -->
**Theorem 16 (Galois and real layers imply full \(efg\) data).** Assume the Galois layer condition and the real layer condition. Then for every \(2\)-adic layer datum, in \(L\) one has \(e(P/(2))=2^{n-1}\), \(f(P/(2))=2\), and exactly two primes over \(2\); in the maximal real subfield \(K\), there is exactly one prime over \(2\), with ramification index \(2^{n-1}\) and inertia degree \(2\).

The assertions for \(L\) are Theorem 13. The real layer condition gives \([K:\mathbb Q]=2^n\), and \(K\) is the fixed field of an automorphism \(\tau\) with \(\operatorname{gal}_{\zeta,a,b}(\tau)=J_n\). The Galois layer condition makes \(\operatorname{Gal}(L/\mathbb Q)\) abelian, so \(K/\mathbb Q\) is Galois.

As in the proof of Theorem 13, \(b^2=4(2c_d)+1\) and \(\tau(b)\ne b\). If \(\tau\) stabilized \(P\), Theorem 5 would give \(\tau(b)=b\), so \(\tau P\ne P\). Since there are exactly two primes over \(2\) in \(L\), they are \(P\) and \(\tau P\). Because \(\tau\) fixes \(K\), these two primes have the same restriction \(P_K=P\cap\mathcal O_K\) to \(K\). Hence \(K\) has exactly one prime over \(2\).

Let \(e_K=e(P_K/(2))\) and \(f_K=f(P_K/(2))\). The fundamental identity in the Galois extension \(K/\mathbb Q\), together with the uniqueness of \(P_K\), gives \(e_K f_K=[K:\mathbb Q]=2^n\). The tower formulas
\[
e(P/(2))=e(P/P_K)e_K,\qquad f(P/(2))=f(P/P_K)f_K
\]
show \(e_K\le2^{n-1}\) and \(f_K\le2\). Thus \(e_K f_K\le2^n\), so equality holds and \(e_K=2^{n-1}\), \(f_K=2\).
