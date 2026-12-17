---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/OrdUnimod.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The module proves two structural properties of a family of number fields \(E\) built from a primitive \(2^{e+2}\)-nd root of unity \(\zeta\) and square roots \(a,b\) of \(-q,-d\). The main results are the ordinary-prime criterion for the host field and the unimodularity criterion for its inverse fractional ideals. The central tools are the description of the ring of integers as an integral closure, the compatibility of integrality with Galois automorphisms, the behavior of inverse fractional ideals under those automorphisms, and the relation between the different ideal and the trace dual.

Throughout, for a number field \(L\) and elements \(\zeta,a,b\in L\), let \(E=\mathbb Q(a,b,\zeta+\zeta^{-1})\subseteq L\) denote the host intermediate field attached to \(\zeta,a,b\). Let \(O_E\) be its ring of integers, and let \(\widetilde{B}\) denote the fractional ideal of \(E\) associated to an ideal \(B\subseteq O_E\).

<!-- lean: Formalism.FrobeniusOrbits.OrdUnimod.mem_one_iff' -->
**Lemma 1 (Membership in the unit fractional ideal).** For \(t\in E\), one has
\[
t\in 1 \quad\Longleftrightarrow\quad t \text{ is integral over } \mathbb Z,
\]
where \(1\) is the unit fractional ideal of \(O_E\) in \(E\).

**Proof.** The unit fractional ideal is the image of \(O_E\) in \(E\). Since \(O_E\) is the integral closure of \(\mathbb Z\) in \(E\), membership in that image is exactly integrality over \(\mathbb Z\). \(\square\)

<!-- lean: Formalism.FrobeniusOrbits.OrdUnimod.integ_iff -->
**Lemma 2 (Integrality is Galois-invariant).** Let \(\sigma\) be a \(\mathbb Q\)-algebra automorphism of \(E\). For every \(t\in E\),
\[
\sigma(t)\text{ is integral over }\mathbb Z
\quad\Longleftrightarrow\quad
t\text{ is integral over }\mathbb Z.
\]

**Proof.** Since \(\sigma\) fixes \(\mathbb Q\), it fixes \(\mathbb Z\). If \(t\) satisfies a monic polynomial over \(\mathbb Z\), applying \(\sigma\) gives a monic polynomial over \(\mathbb Z\) satisfied by \(\sigma(t)\). Conversely apply the same argument to \(\sigma^{-1}\). \(\square\)

<!-- lean: Formalism.FrobeniusOrbits.OrdUnimod.smul_ne_bot -->
**Lemma 3 (Nonzero ideals remain nonzero under Galois action).** Let \(\sigma\) be a \(\mathbb Q\)-algebra automorphism of \(E\), and let \(B\subseteq O_E\) be an ideal. If \(B\neq 0\), then the pointwise image \(\sigma B\) is also nonzero.

**Proof.** The automorphism \(\sigma\) preserves integrality by Lemma 2, hence acts bijectively on \(O_E\). If \(\sigma B=0\), applying \(\sigma^{-1}\) gives \(B=0\), contradiction. \(\square\)

<!-- lean: Formalism.FrobeniusOrbits.OrdUnimod.mem_inv_smul -->
**Lemma 4 (Inverse fractional ideals under Galois action).** Let \(\sigma\) be a \(\mathbb Q\)-algebra automorphism of \(E\), let \(B\subseteq O_E\) be a nonzero ideal, and let \(y\in E\). Then
\[
\sigma(y)\in \bigl(\widetilde{\sigma B}\bigr)^{-1}
\quad\Longleftrightarrow\quad
y\in \widetilde B^{\,-1}.
\]

**Proof.** For a nonzero fractional ideal \(J\), recall that \(z\in J^{-1}\) iff \(z w\) is integral over \(\mathbb Z\) for every \(w\in J\). This follows from Lemma 1.

The assumption \(B\neq0\) and Lemma 3 give that both \(\widetilde B\) and \(\widetilde{\sigma B}\) are nonzero. Suppose first that \(\sigma(y)\in(\widetilde{\sigma B})^{-1}\). For every \(z\in B\), we have \(\sigma(z)\in \sigma B\), hence \(\sigma(y)\sigma(z)=\sigma(yz)\) is integral over \(\mathbb Z\). By Lemma 2, \(yz\) is integral over \(\mathbb Z\). Thus \(y\in\widetilde B^{-1}\).

Conversely, suppose \(y\in\widetilde B^{-1}\). Let \(w\in\sigma B\), so \(w=\sigma(z)\) for some \(z\in B\). Then \(yz\) is integral over \(\mathbb Z\), and Lemma 2 shows that \(\sigma(yz)=\sigma(y)w\) is integral over \(\mathbb Z\). Hence \(\sigma(y)\in(\widetilde{\sigma B})^{-1}\). \(\square\)

<!-- lean: Formalism.FrobeniusOrbits.hostOrdinary -->
**Theorem 5 (Ordinary host layers).** Let \(e,q,d\in\mathbb N\). Assume that \(q,d\) are primes with
\[
q\equiv 3\pmod 8,\qquad d\equiv 7\pmod{16},\qquad \left(\frac{-d}{q}\right)=1.
\]
Let \(L\) be a number field and let \(\zeta,a,b\in L\) satisfy:
- \(\zeta\) is a primitive \(2^{e+2}\)-nd root of unity;
- \(a^2=-q\) and \(b^2=-d\);
- \(L=\mathbb Q(\zeta,a,b)\).

Let \(E=\mathbb Q(a,b,\zeta+\zeta^{-1})\) be the host field, let \(G=\operatorname{Aut}(E/\mathbb Q)\), and let \(GG_e=(\mathbb Z^\times\times\mathbb Z^\times)\times\bigl((\mathbb Z/2^{e+2}\mathbb Z)^\times/\langle -1\rangle\bigr)\). Let \(\operatorname{galE}:G\to GG_e\) be the Galois-coordinate map whose first two signs record how an automorphism acts on \(a\) and \(b\) (\(+1\) if fixed, \(-1\) otherwise) and whose second factor records the class of the exponent \(u\in(\mathbb Z/2^{e+2}\mathbb Z)^\times\) with \(\sigma(\zeta+\zeta^{-1})=\zeta^u+\zeta^{-u}\) (or \(1\) if none exists). Let \(\Psi_e=\{((s_1,s_2),h)\in GG_e: s_2=1\}\le GG_e\). For every prime \(p\) and every prime ideal \(P\subseteq O_E\) lying over \(p\), the following are equivalent:

1. For all \(\sigma,\tau\in G\), if \(\tau\) stabilizes \(P\), then
\[
\operatorname{galE}(\sigma\tau)\in\Psi_e
\quad\Longleftrightarrow\quad
\operatorname{galE}(\sigma)\in\Psi_e.
\]

2. The quadratic field \(F_b=\mathbb Q(b)\) has exactly two primes over \(p\).

**Proof.** Let \(S=\operatorname{Stab}_G(P)\). First observe that condition 1 is equivalent to
\[
\forall \tau\in S,\qquad \operatorname{galE}(\tau)\in\Psi_e.
\]
Indeed, taking \(\sigma=1\) gives the necessity. Conversely, if every stabilizer element lies in \(\Psi_e\), then for \(\sigma\in G\) and \(\tau\in S\),
\[
\operatorname{galE}(\sigma\tau)=\operatorname{galE}(\sigma)\operatorname{galE}(\tau),
\]
with the product on the right taken in the coordinate group, and right multiplication by an element of the subgroup \(\Psi_e\) does not change membership in \(\Psi_e\).

Now use the decomposition and Frobenius data for the layer.

If \(p=2\), the split and decomposition data show that \(F_b\) has exactly two primes over \(p\), and every element of \(S\) lies in \(\Psi_e\). Thus both conditions hold.

If \(p=q\), the split and decomposition data again give exactly two primes over \(p\), and every element of \(S\) lies in \(\Psi_e\). Thus both conditions hold.

If \(p=d\), the split data give exactly one prime of \(F_b\) over \(p\). The decomposition data also provide an element \(\tau_0\in S\) whose Galois coordinates have second coordinate \(-1\); in particular \(\operatorname{galE}(\tau_0)\notin\Psi_e\). Hence condition 1 fails, and both sides are false.

It remains to consider primes \(p\notin\{2,q,d\}\). Let \(\varphi\in S\) be an arithmetic Frobenius at \(P\). The split data give
\[
F_b\text{ has exactly two primes over }p
\quad\Longleftrightarrow\quad
\operatorname{galE}(\varphi)\in\Psi_e.
\]
If condition 1 holds, then \(\varphi\in S\) implies \(\operatorname{galE}(\varphi)\in\Psi_e\), so \(F_b\) has two primes over \(p\).

Conversely, assume \(\operatorname{galE}(\varphi)\in\Psi_e\). The same split data imply \(\left(\frac{-d}{p}\right)=1\). We claim that then every \(\tau\in S\) lies in \(\Psi_e\). Suppose otherwise. Since the second coordinate of \(\operatorname{galE}(\tau)\) is \(\pm1\), it must be \(-1\), so \(\tau(b)=-b\). Let \(\beta\in O_E\) be an integral representative of \(b\), so \(\beta^2=-d\). Choose \(r\in\mathbb Z\) with \(r^2\equiv -d\pmod p\). Then
\[
(\beta-r)(\beta+r)=\beta^2-r^2\equiv -d-r^2\equiv 0\pmod P.
\]
Since \(P\) is prime, either \(\beta-r\in P\) or \(\beta+r\in P\). If \(\beta-s\in P\) for some integer \(s\), then applying \(\tau\) gives \(-\beta-s\in P\) because \(\tau\) stabilizes \(P\). Subtracting the two elements gives \(2\beta\in P\), hence
\[
(2\beta)^2=4\beta^2=-4d\in P.
\]
Since \(P\) is closed under negation, also \(4d\in P\). Because \(P\) lies over \(p\), this gives \(p\mid 4d\), contradicting \(p\notin\{2,d\}\). Therefore every \(\tau\in S\) lies in \(\Psi_e\), so condition 1 holds. This completes all cases. \(\square\)

<!-- lean: Formalism.FrobeniusOrbits.hostUnimodular -->
**Theorem 6 (Unimodular host layers).** Let \(e,q,d\in\mathbb N\) and let \(L,\zeta,a,b\) satisfy the layer hypotheses of Theorem 5. Let \(E=\mathbb Q(a,b,\zeta+\zeta^{-1})\) be the host field, let \(K_0=\mathbb Q(b)\subseteq E\) be the quadratic intermediate field generated by \(b\), and let \(O_E,O_{K_0}\) be their rings of integers. Let \(\sigma\in\operatorname{Aut}(E/\mathbb Q)\) satisfy \(\operatorname{galE}(\sigma)=\mathrm{cc}_e\), where \(\mathrm{cc}_e=((-1,-1),1)\in GG_e\). Let \(\mathfrak b\subseteq O_E\) be an ideal such that
\[
\mathcal D_{E/K_0}=\mathfrak b\,(\sigma\mathfrak b),
\]
where \(\mathcal D_{E/K_0}\) is the different ideal and \(\sigma\mathfrak b\) is the pointwise Galois image. Then for every \(x\in E\),
\[
x\in \widetilde{\mathfrak b}^{\,-1}
\quad\Longleftrightarrow\quad
\forall y\in \widetilde{\mathfrak b}^{\,-1},\quad
\operatorname{Tr}_{E/K_0}\bigl(x\,\sigma(y)\bigr)
\in O_{K_0},
\]
where the trace is the field trace from \(E\) to \(K_0\), and the condition on the right means that the trace lies in the image of \(O_{K_0}\) in \(K_0\).

**Proof.** Put \(B=\widetilde{\mathfrak b}\) and \(B'=\widetilde{\sigma\mathfrak b}\). The different ideal is nonzero, so the displayed factorization makes \(B\) and \(B'\) nonzero.

For a fractional ideal \(J\), let
\[
J^\vee=\{z\in E:\operatorname{Tr}_{E/K_0}(zJ)\subseteq O_{K_0}\}
\]
be its trace dual. The standard relation between the different and the trace dual of the unit fractional ideal gives
\[
(1)^\vee=\mathcal D_{E/K_0}^{-1}.
\]
Using \(\mathcal D_{E/K_0}=B B'\), we obtain
\[
(1)^\vee=(B B')^{-1}.
\]
The dual operation satisfies \(J^\vee=(1)^\vee J^{-1}\). Hence, for \(J=(B')^{-1}\),
\[
\bigl((B')^{-1}\bigr)^\vee
=(1)^\vee\bigl((B')^{-1}\bigr)^{-1}
=(B B')^{-1}B'
=B^{-1}.
\]
By the definition of the trace dual,
\[
B^{-1}
=
\left\{z\in E:\ \forall w\in (B')^{-1},\ 
\operatorname{Tr}_{E/K_0}(z w)\in O_{K_0}\right\}.
\]
Now Lemma 4 says that, for \(y\in E\),
\[
\sigma(y)\in (B')^{-1}
\quad\Longleftrightarrow\quad
y\in B^{-1}.
\]
Thus the set \((B')^{-1}\) is exactly the image under \(\sigma\) of \(B^{-1}\). Applying the displayed description of \(B^{-1}\) to \(z=x\) gives
\[
x\in B^{-1}
\quad\Longleftrightarrow\quad
\forall y\in B^{-1},\quad
\operatorname{Tr}_{E/K_0}(x\,\sigma(y))\in O_{K_0},
\]
which is the desired equivalence. \(\square\)
