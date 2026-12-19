---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/NcardEqTwoIff.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(K\) be a CM number field, let \(K^+\) be its maximal real subfield, and let \(\mathcal O_K\), \(\mathcal O_{K^+}\) be the corresponding rings of integers. Write \(\iota_K\) for the complex conjugation on \(K\). The first part of the module establishes the basic Galois theory of \(K/K^+\), and then applies it to the action of conjugation on prime ideals. The second part specializes these results to a host field \(E(\zeta,a,b)\) arising from a two-adic cyclotomic layer, identifies the host complex conjugation under the host Galois parametrization, and proves the global host eta property.

<!-- lean: Formalism.FrobeniusOrbits.Eta.cases -->
**Theorem 1.** Let \(K\) be a CM number field and let \(K^+\) be its maximal real subfield. Every \(K^+\)-algebra automorphism of \(K\) is either the identity or the complex conjugation \(\iota_K\).

*Proof.* Since \(K/K^+\) is a quadratic Galois extension, the group \(\operatorname{Aut}_{K^+}(K)\) has order \([K:K^+]=2\). The complex conjugation is a nontrivial element of this group. If \(g\) were neither \(1\) nor \(\iota_K\), then \(1,\iota_K,g\) would be three distinct elements of a two-element group, impossible. \(\square\)

<!-- lean: Formalism.FrobeniusOrbits.Eta.card_gal -->
**Theorem 2.** Let \(K\) be a CM number field and let \(K^+\) be its maximal real subfield. Then
\[
|\operatorname{Aut}_{K^+}(K)|=2.
\]

*Proof.* By the Galois correspondence for the quadratic extension \(K/K^+\), the number of \(K^+\)-automorphisms of \(K\) equals the degree \([K:K^+]=2\). \(\square\)

<!-- lean: Formalism.FrobeniusOrbits.Eta.isGaloisGroup -->
**Instance 3.** Let \(K\) be a CM number field and let \(K^+\) be its maximal real subfield. The group \(\operatorname{Aut}_{K^+}(K)\) is a Galois group for the ring extension \(\mathcal O_K/\mathcal O_{K^+}\), meaning it acts faithfully on \(\mathcal O_K\) by \(\mathcal O_{K^+}\)-algebra automorphisms with fixed ring \(\mathcal O_{K^+}\).

*Proof.* The fields \(K\) and \(K^+\) are the fraction fields of \(\mathcal O_K\) and \(\mathcal O_{K^+}\), respectively, and \(K/K^+\) is finite Galois. Hence the action of \(\operatorname{Aut}_{K^+}(K)\) restricts to a faithful action on the integral closure \(\mathcal O_K\) by \(\mathcal O_{K^+}\)-algebra automorphisms with fixed ring \(\mathcal O_{K^+}\). \(\square\)

For a nonzero prime ideal \(\mathfrak p\) of \(\mathcal O_{K^+}\), let \(\mathcal P(\mathfrak p)\) be the set of prime ideals of \(\mathcal O_K\) lying over \(\mathfrak p\), and put
\[
n(\mathfrak p)=|\mathcal P(\mathfrak p)|.
\]
Let \(f(\mathfrak p)\) denote the common inertia degree of the primes over \(\mathfrak p\) in the Galois extension \(K/K^+\).

<!-- lean: Formalism.FrobeniusOrbits.Eta.split_or_inert -->
**Theorem 4.** Let \(K\) be a CM number field. Assume that for every nonzero prime ideal \(P\) of \(\mathcal O_K\), conjugation does not act trivially on \(\mathcal O_K/P\); explicitly,
\[
\neg\,\forall x\in \mathcal O_K,\quad \iota_K(x)-x\in P.
\]
Then for every nonzero prime ideal \(\mathfrak p\) of \(\mathcal O_{K^+}\), either
\[
n(\mathfrak p)=2,
\]
or
\[
n(\mathfrak p)=1\quad\text{and}\quad f(\mathfrak p)=2.
\]
Thus every nonzero prime of \(K^+\) either splits completely or is inert in \(K\).

*Proof.* Choose a prime \(P\) of \(\mathcal O_K\) lying over \(\mathfrak p\); such a prime exists by lying-over for the integral extension \(\mathcal O_{K^+}\subseteq \mathcal O_K\). Since \(\mathfrak p\neq 0\), also \(P\neq 0\). Let \(I_P\le \operatorname{Aut}_{K^+}(K)\) be the inertia subgroup of \(P\). By Theorem 1, every element of \(\operatorname{Aut}_{K^+}(K)\) is either \(1\) or \(\iota_K\). If \(\iota_K\in I_P\), then \(\iota_K(x)-x\in P\) for every \(x\in \mathcal O_K\), contradicting the hypothesis. Hence \(I_P=1\).

The fundamental identity for primes in a Galois extension gives
\[
n(\mathfrak p)\,|I_P|\,f(\mathfrak p)=[K:K^+]=2.
\]
Since \(|I_P|=1\) and \(f(\mathfrak p)\) is a positive integer, we get \(n(\mathfrak p)f(\mathfrak p)=2\). Therefore either \(n(\mathfrak p)=2\), or \(n(\mathfrak p)=1\) and \(f(\mathfrak p)=2\). \(\square\)

<!-- lean: Formalism.FrobeniusOrbits.Eta.ncard_eq_two_iff -->
**Theorem 5.** Let \(K\) be a CM number field and assume the same nontriviality hypothesis as in Theorem 4. Let \(P\) be a nonzero prime ideal of \(\mathcal O_K\), and let \(\mathfrak p=P\cap \mathcal O_{K^+}\). Then
\[
n(\mathfrak p)=2
\quad\Longleftrightarrow\quad
\iota_K(P)\neq P.
\]

*Proof.* Let \(G=\operatorname{Aut}_{K^+}(K)\), so \(|G|=2\) by Theorem 2. Let \(D_P=\{g\in G:gP=P\}\) be the stabilizer of \(P\). The orbit-stabilizer theorem gives
\[
n(\mathfrak p)\,|D_P|=|G|=2.
\]
If \(n(\mathfrak p)=2\) and \(\iota_K(P)=P\), then \(\iota_K\in D_P\). Since \(\iota_K\neq 1\), the stabilizer has order \(2\), so \(n(\mathfrak p)|D_P|=4\), contradicting \(n(\mathfrak p)|D_P|=2\). Thus \(n(\mathfrak p)=2\) implies \(\iota_K(P)\neq P\).

Conversely, if \(\iota_K(P)\neq P\), then \(\iota_K\notin D_P\). By Theorem 1, the only elements of \(G\) are \(1\) and \(\iota_K\), so \(D_P=\{1\}\). Hence \(|D_P|=1\), and \(n(\mathfrak p)|D_P|=2\) gives \(n(\mathfrak p)=2\). \(\square\)

Now let \(e,q,d\) be natural numbers. The odd-prime hypothesis says that \(q\) and \(d\) are distinct odd primes. The layer condition for exponent \(e+2\) says that \(\zeta\) is a primitive \(2^{e+2}\)-th root of unity, \(a^2=-q\), \(b^2=-d\), and \(L=\mathbb Q(\zeta,a,b)\). Define the intermediate fields \(E_0(a,b)=\mathbb Q(a,b)\) and \(F_1(\zeta)=\mathbb Q(\zeta+\zeta^{-1})\) inside \(L\). The host field is their compositum
\[
E(\zeta,a,b)=E_0(a,b)\lor F_1(\zeta)=\mathbb Q(a,b,\zeta+\zeta^{-1}).
\]
Under the odd-prime and layer hypotheses, \(E(\zeta,a,b)\) is a CM field.

<!-- lean: Formalism.FrobeniusOrbits.Eta.cQ -->
**Definition 6.** Let \(q,d\) satisfy the odd-prime hypothesis, and let \(\zeta,a,b\) satisfy the layer condition for exponent \(e+2\). Define \(c_Q\) to be the complex conjugation on the CM field \(E(\zeta,a,b)\), regarded as a \(\mathbb Q\)-algebra automorphism of \(E(\zeta,a,b)\).

Let \(G_0=\mathbb Z^\times\times\mathbb Z^\times=\{\pm1\}^2\) and \(H(e)=(\mathbb Z/2^{e+2}\mathbb Z)^\times/\langle -1\rangle\). Write \(a_E(\zeta,a,b)\) and \(b_E(\zeta,a,b)\) for \(a\) and \(b\) viewed as elements of \(E(\zeta,a,b)\), and \(\theta_E(\zeta,a,b)\) for \(\zeta+\zeta^{-1}\) viewed in \(E(\zeta,a,b)\). Let \(\operatorname{gal}_E:\operatorname{Aut}_{\mathbb Q}(E(\zeta,a,b))\to G_0\times H(e)\) be the host Galois parametrization defined by
\[
\operatorname{gal}_E(\sigma)=\bigl((\operatorname{sgn}_\sigma(a_E(\zeta,a,b)),\,\operatorname{sgn}_\sigma(b_E(\zeta,a,b))),\,\operatorname{hPart}_e(\sigma)\bigr),
\]
where \(\operatorname{sgn}_\sigma(x)=1\) if \(\sigma(x)=x\) and \(-1\) otherwise, and \(\operatorname{hPart}_e(\sigma)\in H(e)\) is the coset \([u]\) of a unit \(u\in(\mathbb Z/2^{e+2}\mathbb Z)^\times\) satisfying \(\sigma(\theta_E(\zeta,a,b))=\zeta^{\operatorname{val}(u)}+\zeta^{-\operatorname{val}(u)}\) in \(L\) (or \(1\in H(e)\) if no such \(u\) exists). Set
\[
cc(e)=(c_0,1)\in G_0\times H(e),
\]
where \(c_0=(-1,-1)\in G_0\) and \(1\) is the identity of \(H(e)\).

<!-- lean: Formalism.FrobeniusOrbits.Eta.galE_cQ -->
**Theorem 7.** With the odd-prime and layer hypotheses of Definition 6,
\[
\operatorname{gal}_E(c_Q)=cc(e).
\]

*Proof.* By the host Galois theorem, \(\operatorname{gal}_E\) is a bijective multiplicative parametrization. Let \(\sigma_0\) be the unique automorphism of \(E(\zeta,a,b)\) over \(\mathbb Q\) such that \(\operatorname{gal}_E(\sigma_0)=cc(e)\). The host real-subfield property shows that \(\sigma_0\) fixes the maximal real subfield \(E(\zeta,a,b)^+\). Hence \(\sigma_0\) is an automorphism of the CM field \(E(\zeta,a,b)\) over its maximal real subfield. By Theorem 1, \(\sigma_0\) is either the identity or the complex conjugation \(c_Q\). It cannot be the identity, because then \(\operatorname{gal}_E(\sigma_0)=1\), while \(\operatorname{gal}_E(\sigma_0)=cc(e)\) and \(cc(e)\neq1\) since its first sign coordinate is \(-1\). Therefore \(\sigma_0=c_Q\), and \(\operatorname{gal}_E(c_Q)=cc(e)\). \(\square\)

Let \(F(\zeta,a,b)=E(\zeta,a,b)^+\) denote the maximal real subfield of \(E(\zeta,a,b)\), and define the eta invariant \(\eta_{\zeta,a,b}\) on ideals \(\mathfrak p\) of \(\mathcal O_{F(\zeta,a,b)}\) by
\[
\eta_{\zeta,a,b}(\mathfrak p)=
\begin{cases}
1, & \text{if } |\mathcal P(\mathfrak p)|=2,\\
-1, & \text{otherwise},
\end{cases}
\]
where \(\mathcal P(\mathfrak p)\) is the set of prime ideals of \(\mathcal O_{E(\zeta,a,b)}\) lying over \(\mathfrak p\). For a prime ideal \(P\) of \(\mathcal O_{E(\zeta,a,b)}\), write \(P\cap \mathcal O_{F(\zeta,a,b)}\) for its contraction to \(\mathcal O_{F(\zeta,a,b)}\). Say that \(q,d\in\mathbb N\) satisfy the *host hypothesis* if \(q\) and \(d\) are primes with \(q\equiv 3\pmod 8\), \(d\equiv 7\pmod{16}\), and Jacobi symbol \(\left(\frac{-d}{q}\right)=1\) (which implies that \(q\) and \(d\) are distinct odd primes).

<!-- lean: Formalism.FrobeniusOrbits.hostEta -->
**Theorem 8 (Host eta property).** Let \(q,d\) satisfy the host hypothesis, which implies the odd-prime hypothesis. For every \(e\in\mathbb N\), every number field \(L\), and every \(\zeta,a,b\in L\) satisfying the layer condition for exponent \(e+2\), the following three assertions hold for the host field \(E=E(\zeta,a,b)\) and auxiliary field \(F=F(\zeta,a,b)\).

1. For every nonzero prime ideal \(\mathfrak p\) of \(\mathcal O_F\), either the number of primes of \(\mathcal O_E\) over \(\mathfrak p\) is \(2\), or there is exactly one prime over \(\mathfrak p\) and its inertia degree is \(2\).

2. Let \(p\) be a prime with \(p\neq 2\), \(p\neq q\), and \(p\neq d\). Let \(P\) be a prime ideal of \(\mathcal O_E\) lying over \(p\), and let \(\sigma\) be an automorphism of \(E\) over \(\mathbb Q\) that is an arithmetic Frobenius at \(P\). Then
\[
\eta_{\zeta,a,b}\bigl(P\cap \mathcal O_F\bigr)=-1
\quad\Longleftrightarrow\quad
\operatorname{gal}_E(\sigma)=cc(e).
\]

3. Let \(p\) be a prime such that \(p=2\), or \(p=q\), or \(p=d\) with \(2\le e\). Let \(P\) be a prime ideal of \(\mathcal O_E\) lying over \(p\). Then
\[
\eta_{\zeta,a,b}\bigl(P\cap \mathcal O_F\bigr)=1.
\]

*Proof.* The host hypothesis gives the odd-prime hypothesis. By the imported CM-field theorem for the host field, \(E\) is a CM field. Let \(\iota_E=c_Q\) be its complex conjugation. The imported host unramifiedness result, together with Theorem 7, shows that for every nonzero prime \(P\) of \(\mathcal O_E\), conjugation does not act trivially on \(\mathcal O_E/P\). Thus the nontriviality hypothesis of Theorem 4 holds for the CM field \(E\).

Assertion 1 is exactly Theorem 4 applied to the CM field \(E\).

For assertion 2, first note that unfolding the definition of the eta invariant gives
\[
\eta_{\zeta,a,b}\bigl(P\cap \mathcal O_F\bigr)=-1
\quad\Longleftrightarrow\quad
\iota_E(P)=P.
\]
Indeed, the eta invariant is \(1\) precisely when the contraction splits completely, and by Theorem 5 this is equivalent to \(\iota_E(P)\neq P\).

Suppose first that \(\eta_{\zeta,a,b}(P\cap \mathcal O_F)=-1\), so \(\iota_E\) stabilizes \(P\). The decomposition of the stabilizer of \(P\) shows that \(\iota_E\) lies in the subgroup generated by the inertia subgroup at \(P\) and by \(\sigma\). Since \(p\neq 2,q,d\), the imported Frobenius result says that the inertia subgroup at \(P\) is trivial, so \(\iota_E=\sigma^k\) for some integer \(k\). Applying \(\operatorname{gal}_E\) and using Theorem 7 gives
\[
\operatorname{gal}_E(\sigma)^k=cc(e).
\]
Reading the two sign coordinates, we find that both signs of \(\operatorname{gal}_E(\sigma)\) raised to the \(k\)-th power are \(-1\). Since each sign is \(\pm1\) and \(1^k=1\neq-1\), both sign coordinates must be \(-1\), and then \((-1)^k=-1\) forces \(k\) to be odd. Reading the cyclic coordinate, its \(k\)-th power is \(1\). The group \(H(e)=(\mathbb Z/2^{e+2}\mathbb Z)^\times/\langle -1\rangle\) is a quotient of \((\mathbb Z/2^{e+2}\mathbb Z)^\times\), whose order is \(2^{e+1}\). Hence \(|H(e)|\) divides \(2^{e+1}\), so the order of the cyclic coordinate divides \(2^{e+1}\), and it also divides the odd integer \(k\). Therefore its order is \(1\), so the cyclic coordinate is \(1\). Since the two sign coordinates are \(-1\), we conclude \(\operatorname{gal}_E(\sigma)=cc(e)\).

Conversely, suppose \(\operatorname{gal}_E(\sigma)=cc(e)\). Since \(\operatorname{gal}_E(c_Q)=cc(e)\) and \(\operatorname{gal}_E\) is injective, we get \(\sigma=c_Q\). An arithmetic Frobenius at \(P\) stabilizes \(P\), so \(c_Q\) stabilizes \(P\). Therefore \(\eta_{\zeta,a,b}(P\cap \mathcal O_F)=-1\). This proves assertion 2.

For assertion 3, let \(p\) be as stated and let \(P\) be a prime of \(\mathcal O_E\) over \(p\). The imported decomposition result for complex conjugation states that in these cases \(c_Q\) does not belong to the stabilizer of \(P\); equivalently, \(\iota_E(P)\neq P\). By Theorem 5, the contraction \(P\cap \mathcal O_F\) has exactly two primes over it. Since the eta invariant is \(1\) precisely when the number of primes over the contraction is \(2\), we obtain
\[
\eta_{\zeta,a,b}\bigl(P\cap \mathcal O_F\bigr)=1.
\]
This proves assertion 3 and hence the host eta property. \(\square\)
