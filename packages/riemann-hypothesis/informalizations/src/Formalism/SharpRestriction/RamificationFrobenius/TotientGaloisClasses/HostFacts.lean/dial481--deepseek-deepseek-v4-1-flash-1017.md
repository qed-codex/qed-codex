---
module: "src/Formalism/SharpRestriction/RamificationFrobenius/TotientGaloisClasses/HostFacts.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let \(\left(\frac{a}{m}\right)\) denote the Jacobi symbol. A frame \(\varphi\) carries natural numbers \(e\) and \(o\), an additive commutative group \(A\) on the finite set \(\{0,1,\dots,o-1\}\), its multiplicative version \(MA\), the group \(G_0=(\mathbb Z^\times)^2\), the element \(c_0=(-1,-1)\in G_0\), the group \(GG=G_0\times MA\), and the element \(\operatorname{cc}=(c_0,1)\in GG\). The map \(\operatorname{chD}:GG\to\mathbb Z^\times\) sends an element of \(GG\) to the second integer coordinate of its \(G_0\)-component, and \(\Psi=\ker\operatorname{chD}\). A frame is a two-group when \(o=2^j\) for some natural number \(j\).

For \(g\in GG\), write \(g_{G_0}\) for its first component in \(G_0\). If \(g_{G_0}=(a,b)\in(\mathbb Z^\times)^2\), then \(a\) is its first integer coordinate and \(b\) is its second integer coordinate. In \(G_0\), the identity is \((1,1)\).

A host datum \(H\) over \(\varphi\) supplies natural numbers \(q\), \(d\), and \(Q\) satisfying:
- \(q\) and \(d\) are prime;
- \(q\equiv3\pmod8\);
- \(d\equiv7\pmod{16}\);
- \(\left(\frac{-d}{q}\right)=1\);
- \(e\ge2\);
- \(Q>0\);
- \(2^{e+2}\mid Q\);
- \(Q\) is coprime to \(qd\);
- for every odd prime \(l\mid Q\), \(\left(\frac{-d}{l}\right)=1\).

We write
\[
N=Qqd,\qquad S=\{p:p\text{ is prime and }p\mid Q\}.
\]
The datum also contains a Galois number field \(E/\mathbb Q\), a group isomorphism \(g_H:\operatorname{Aut}(E/\mathbb Q)\to GG\), an element \(s\in E\) with \(s^2=-d\), and the rule
\[
\sigma(s)=(g_H(\sigma)_{G_0})_2\,s,
\]
where \((g_H(\sigma)_{G_0})_2\) is the second integer coordinate of \(g_H(\sigma)_{G_0}\). It contains a monoid homomorphism \(\operatorname{art}_H:(\mathbb Z/N\mathbb Z)^\times\to GG\). For \(p\) coprime to \(N\), let \(u_p\) be the unit class of \(p\) modulo \(N\), and define
\[
\psi_H(p)=\text{the first integer coordinate of }\operatorname{art}_H(u_p);
\]
if \(p\) is not coprime to \(N\), set \(\psi_H(p)=0\).

The condition \(\operatorname{PsQ}\) means that for every unit \(u\) modulo \(N\), the first integer coordinate of \(\operatorname{art}_H(u)\) equals \(\left(\frac{u}{q}\right)\), using any integer representative of \(u\) modulo \(N\). The condition \(\operatorname{CoprimeFifteen}\) means that \(Q\) is coprime to \(15\). Put \(K=\mathbb Q(s)\), let \(F\) be the maximal real subfield of \(E\), and put \(\iota=g_H^{-1}(\operatorname{cc})\). For an ideal \(\mathfrak a\) in \(\mathcal O_F\), define
\[
\eta_F(\mathfrak a)=
\begin{cases}
1,&\text{if exactly two primes of }\mathcal O_E\text{ lie over }\mathfrak a,\\
-1,&\text{otherwise}.
\end{cases}
\]
For a rational prime \(p\), let \(n_K(p)\) be the number of primes of \(\mathcal O_K\) lying over \(p\).

For a rational prime \(p\) and a prime ideal \(P\) of \(\mathcal O_E\) lying over \(p\mathbb Z\), we say that an automorphism \(\sigma\in\operatorname{Aut}(E/\mathbb Q)\) is an *arithmetic Frobenius at \(P\)* (over \(\mathbb Z\)) if \(\sigma\) fixes \(P\) setwise and satisfies \(\sigma(x)\equiv x^p\pmod P\) for every \(x\in\mathcal O_E\).

An augmented host datum \(\mathcal H\) over \(\varphi\) is a host datum \(H\) satisfying the derived host axioms, which include in particular:
- \([E:\mathbb Q]=4o\);
- for every prime \(p\nmid N\), every prime \(P\) of \(\mathcal O_E\) lying over \(p\mathbb Z\), and every \(\sigma\in\operatorname{Aut}(E/\mathbb Q)\): \(\sigma\) is an arithmetic Frobenius at \(P\) if and only if \(g_H(\sigma)=\operatorname{art}_H(u)\) for any unit \(u\in(\mathbb Z/N\mathbb Z)^\times\) with \(u\equiv p\pmod N\); and whenever \(\sigma\) is an arithmetic Frobenius at \(P\), the first integer coordinate of \(g_H(\sigma)_{G_0}\) is \(\psi_H(p)\) and the second is \(\left(\frac{-d}{p}\right)\);
- for every prime \(p\), \(n_K(p)=2\) if and only if \(p=2\) or both \(p\ne2\) and \(\left(\frac{-d}{p}\right)=1\);
- for every prime \(p\nmid N\), every prime \(P\) of \(\mathcal O_E\) lying over \(p\mathbb Z\), and every arithmetic Frobenius \(\sigma\) at \(P\), \(\eta_F(P\cap\mathcal O_F)=-1\) if and only if \(\operatorname{cc}\in\langle g_H(\sigma)\rangle\).

We use the same notation \(q,d,Q,N,S,E,g_H,s,\operatorname{art}_H,F,K,\iota,\eta_F,\psi_H\) for the underlying host datum of \(\mathcal H\).

<!-- lean: Formalism.HC.jacobi_neg_recip -->
**Theorem (Quadratic reciprocity with a negative sign).** If \(r\equiv3\pmod4\) and \(p\) is odd, then
\[
\left(\frac{-r}{p}\right)=\left(\frac{p}{r}\right).
\]
Proof. This is the usual quadratic reciprocity law together with the sign rule for \(\left(\frac{-1}{p}\right)\); the condition \(r\equiv3\pmod4\) determines the sign, and \(p\) odd is needed to apply ordinary reciprocity.

<!-- lean: Formalism.HC.jacobi_congr -->
**Theorem (Congruence invariance of the Jacobi symbol).** If \(x\equiv y\pmod p\), then
\[
\left(\frac{x}{p}\right)=\left(\frac{y}{p}\right).
\]
Proof. Reduce \(x\) and \(y\) modulo \(p\); the Jacobi symbol depends only on the residue class modulo its denominator.

<!-- lean: Formalism.HC.HostRaw.q_prime -->
**Lemma (The number \(q\) is prime).** \(q\) is prime.
Proof. This is part of the host hypothesis.

<!-- lean: Formalism.HC.HostRaw.d_prime -->
**Lemma (The number \(d\) is prime).** \(d\) is prime.
Proof. This is part of the host hypothesis.

<!-- lean: Formalism.HC.HostRaw.q_mod_eight -->
**Lemma (Residue of \(q\) modulo eight).** \(q\equiv3\pmod8\).
Proof. This is part of the host hypothesis.

<!-- lean: Formalism.HC.HostRaw.d_mod_sixteen -->
**Lemma (Residue of \(d\) modulo sixteen).** \(d\equiv7\pmod{16}\).
Proof. This is part of the host hypothesis.

<!-- lean: Formalism.HC.HostRaw.q_mod_four -->
**Lemma (Residue of \(q\) modulo four).** \(q\equiv3\pmod4\).
Proof. This follows from \(q\equiv3\pmod8\).

<!-- lean: Formalism.HC.HostRaw.d_mod_four -->
**Lemma (Residue of \(d\) modulo four).** \(d\equiv3\pmod4\).
Proof. This follows from \(d\equiv7\pmod{16}\).

<!-- lean: Formalism.HC.HostRaw.d_mod_eight -->
**Lemma (Residue of \(d\) modulo eight).** \(d\equiv7\pmod8\).
Proof. This follows from \(d\equiv7\pmod{16}\).

<!-- lean: Formalism.HC.HostRaw.q_ne_d -->
**Lemma (The primes \(q\) and \(d\) are distinct).** \(q\ne d\).
Proof. If \(q=d\), then \(q\equiv3\pmod8\) and \(d\equiv7\pmod{16}\), which are incompatible modulo \(8\).

<!-- lean: Formalism.HC.HostRaw.q_ne_two -->
**Lemma (\(q\) is not two).** \(q\ne2\).
Proof. Since \(q\equiv3\pmod8\), \(q\) is odd.

<!-- lean: Formalism.HC.HostRaw.d_ne_two -->
**Lemma (\(d\) is not two).** \(d\ne2\).
Proof. Since \(d\equiv7\pmod{16}\), \(d\) is odd.

<!-- lean: Formalism.HC.HostRaw.coprime_q_d -->
**Lemma (Coprimality of \(q\) and \(d\)).** \(q\) and \(d\) are coprime.
Proof. They are distinct primes.

<!-- lean: Formalism.HC.HostRaw.coprime_QS_q -->
**Lemma (\(Q\) is coprime to \(q\)).** \(Q\) and \(q\) are coprime.
Proof. The host hypothesis gives \(Q\) coprime to \(qd\), hence in particular to \(q\).

<!-- lean: Formalism.HC.HostRaw.coprime_QS_d -->
**Lemma (\(Q\) is coprime to \(d\)).** \(Q\) and \(d\) are coprime.
Proof. The host hypothesis gives \(Q\) coprime to \(qd\), hence in particular to \(d\).

<!-- lean: Formalism.HC.HostRaw.coprime_QSq_d -->
**Lemma (\(Qq\) is coprime to \(d\)).** \(Qq\) and \(d\) are coprime.
Proof. \(Q\) is coprime to \(d\), and \(q\) is coprime to \(d\).

<!-- lean: Formalism.HC.HostRaw.coprime_QSd_q -->
**Lemma (\(Qd\) is coprime to \(q\)).** \(Qd\) and \(q\) are coprime.
Proof. \(Q\) is coprime to \(q\), and \(d\) is coprime to \(q\).

<!-- lean: Formalism.HC.HostRaw.QS_ne_zero -->
**Lemma (\(Q\) is nonzero).** \(Q\ne0\).
Proof. The host datum gives \(Q>0\).

<!-- lean: Formalism.HC.HostRaw.condN_ne_zero -->
**Lemma (The modulus is nonzero).** \(N\ne0\).
Proof. Since \(Q>0\) and \(q,d\) are nonzero primes, the product \(N=Qqd\) is nonzero.

<!-- lean: Formalism.HC.HostRaw.neZero_condN -->
**Lemma (Nonzero modulus for the quotient ring).** The modulus \(N\) is nonzero (\(N\ne0\)), so \(\mathbb Z/N\mathbb Z\) is a finite quotient ring of positive modulus.
Proof. This follows immediately from the preceding lemma \(N\ne0\).

<!-- lean: Formalism.HC.HostRaw.QS_dvd_condN -->
**Lemma (\(Q\) divides \(N\)).** \(Q\mid N\).
Proof. \(N=Qqd\).

<!-- lean: Formalism.HC.HostRaw.q_dvd_condN -->
**Lemma (\(q\) divides \(N\)).** \(q\mid N\).
Proof. \(N=Qqd\).

<!-- lean: Formalism.HC.HostRaw.d_dvd_condN -->
**Lemma (\(d\) divides \(N\)).** \(d\mid N\).
Proof. \(N=Qqd\).

<!-- lean: Formalism.HC.HostRaw.tower_dvd_condN -->
**Lemma (The power of two divides \(N\)).** \(2^{e+2}\mid N\).
Proof. The host datum gives \(2^{e+2}\mid Q\), and \(Q\mid N\).

<!-- lean: Formalism.HC.HostRaw.two_dvd_QS -->
**Lemma (Two divides \(Q\)).** \(2\mid Q\).
Proof. Since \(e\ge2\), the divisor \(2^{e+2}\) of \(Q\) is divisible by \(2\).

<!-- lean: Formalism.HC.HostRaw.sixteen_dvd_QS -->
**Lemma (Sixteen divides \(Q\)).** \(16\mid Q\).
Proof. Since \(e\ge2\), \(2^4=16\) divides \(2^{e+2}\), and \(2^{e+2}\mid Q\).

<!-- lean: Formalism.HC.HostRaw.two_dvd_condN -->
**Lemma (Two divides \(N\)).** \(2\mid N\).
Proof. \(2\mid Q\) and \(Q\mid N\).

<!-- lean: Formalism.HC.HostRaw.sixteen_dvd_condN -->
**Lemma (Sixteen divides \(N\)).** \(16\mid N\).
Proof. \(16\mid Q\) and \(Q\mid N\).

<!-- lean: Formalism.HC.HostRaw.tower_le_QS -->
**Lemma (The power of two is at most \(Q\)).** \(2^{e+2}\le Q\).
Proof. \(Q>0\) and \(2^{e+2}\mid Q\).

<!-- lean: Formalism.HC.HostRaw.q_not_dvd_QS -->
**Lemma (\(q\) does not divide \(Q\)).** \(q\nmid Q\).
Proof. \(Q\) is coprime to the prime \(q\).

<!-- lean: Formalism.HC.HostRaw.d_not_dvd_QS -->
**Lemma (\(d\) does not divide \(Q\)).** \(d\nmid Q\).
Proof. \(Q\) is coprime to the prime \(d\).

<!-- lean: Formalism.HC.HostRaw.d_not_dvd_QSq -->
**Lemma (\(d\) does not divide \(Qq\)).** \(d\nmid Qq\).
Proof. \(Qq\) is coprime to the prime \(d\).

<!-- lean: Formalism.HC.HostRaw.mem_small_iff -->
**Lemma (Membership in the small-prime set).** For every natural number \(p\),
\[
p\in S\iff p\text{ is prime and }p\mid Q.
\]
Proof. By definition \(S\) is the set of prime divisors of \(Q\), and \(Q\ne0\).

<!-- lean: Formalism.HC.HostRaw.two_mem_small -->
**Lemma (Two belongs to \(S\)).** \(2\in S\).
Proof. \(2\) is prime and \(2\mid Q\).

<!-- lean: Formalism.HC.HostRaw.q_notMem_small -->
**Lemma (\(q\) does not belong to \(S\)).** \(q\notin S\).
Proof. Otherwise \(q\mid Q\), contradicting \(q\nmid Q\).

<!-- lean: Formalism.HC.HostRaw.d_notMem_small -->
**Lemma (\(d\) does not belong to \(S\)).** \(d\notin S\).
Proof. Otherwise \(d\mid Q\), contradicting \(d\nmid Q\).

<!-- lean: Formalism.HC.HostRaw.dvd_QSq_iff -->
**Lemma (Prime divisors of \(Qq\)).** If \(p\) is prime, then
\[
p\mid Qq\iff p\mid Q\text{ or }p=q.
\]
Proof. By Euclid’s lemma, and because \(q\) is prime.

<!-- lean: Formalism.HC.HostRaw.dvd_condN_iff -->
**Lemma (Prime divisors of \(N\)).** If \(p\) is prime, then
\[
p\mid N\iff p\mid Q\text{ or }p=q\text{ or }p=d.
\]
Proof. Apply the previous lemma to \(N=(Qq)d\) and use that \(d\) is prime.

<!-- lean: Formalism.HC.HostRaw.dvd_condN_iff_small -->
**Lemma (Prime divisors of \(N\) via \(S\)).** If \(p\) is prime, then
\[
p\mid N\iff p\in S\text{ or }p=q\text{ or }p=d.
\]
Proof. Combine the previous lemma with the description of \(S\).

<!-- lean: Formalism.HC.HostRaw.not_dvd_condN_iff -->
**Lemma (Primes not dividing \(N\)).** If \(p\) is prime, then
\[
p\nmid N\iff p\nmid Q,\ p\ne q,\ p\ne d.
\]
Proof. Negate the prime-divisor description of \(N\).

<!-- lean: Formalism.HC.HostRaw.ne_two_of_not_dvd -->
**Lemma (A number not dividing \(N\) is not two).** If \(p\nmid N\), then \(p\ne2\).
Proof. \(2\mid N\).

<!-- lean: Formalism.HC.HostRaw.ne_q_of_not_dvd -->
**Lemma (A number not dividing \(N\) is not \(q\)).** If \(p\nmid N\), then \(p\ne q\).
Proof. \(q\mid N\).

<!-- lean: Formalism.HC.HostRaw.ne_d_of_not_dvd -->
**Lemma (A number not dividing \(N\) is not \(d\)).** If \(p\nmid N\), then \(p\ne d\).
Proof. \(d\mid N\).

<!-- lean: Formalism.HC.HostRaw.notMem_small_of_not_dvd -->
**Lemma (A number not dividing \(N\) is not in \(S\)).** If \(p\nmid N\), then \(p\notin S\).
Proof. If \(p\in S\), then \(p\mid Q\), hence \(p\mid N\), contradiction.

<!-- lean: Formalism.HC.HostRaw.not_dvd_condN_of_inert -->
**Lemma (Inert primes do not divide \(N\)).** Let \(p\) be prime, \(p\ne2\), and \(\left(\frac{-d}{p}\right)=-1\). Then \(p\nmid N\).
Proof. Suppose \(p\mid N\). By the prime-divisor description, either \(p\mid Q\), \(p=q\), or \(p=d\). If \(p\mid Q\), the defining splitting condition for \(Q\) gives \(\left(\frac{-d}{p}\right)=1\), contradiction. If \(p=q\), the host hypothesis gives \(\left(\frac{-d}{q}\right)=1\), again contradiction. If \(p=d\), then \(d\) divides the numerator \(-d\), so \(\left(\frac{-d}{d}\right)=0\), contradiction.

<!-- lean: Formalism.HC.HostRaw.CoprimeFifteen.three_not_dvd_QS -->
**Lemma (Three does not divide \(Q\) when \(Q\) is coprime to fifteen).** If \(Q\) is coprime to \(15\), then \(3\nmid Q\).
Proof. Since \(3\mid15\), coprimality to \(15\) implies coprimality to \(3\).

<!-- lean: Formalism.HC.HostRaw.CoprimeFifteen.five_not_dvd_QS -->
**Lemma (Five does not divide \(Q\) when \(Q\) is coprime to fifteen).** If \(Q\) is coprime to \(15\), then \(5\nmid Q\).
Proof. Since \(5\mid15\), coprimality to \(15\) implies coprimality to \(5\).

<!-- lean: Formalism.HC.HostRaw.CoprimeFifteen.five_not_dvd_condN -->
**Lemma (Five does not divide \(N\) when \(Q\) is coprime to fifteen).** If \(Q\) is coprime to \(15\), then \(5\nmid N\).
Proof. By the prime-divisor criterion, it suffices that \(5\nmid Q\), \(5\ne q\), and \(5\ne d\). The first holds above; the latter two follow from \(q\equiv3\pmod8\) and \(d\equiv7\pmod{16}\).

<!-- lean: Formalism.HC.HostRaw.CoprimeFifteen.three_not_dvd_condN -->
**Lemma (Three does not divide \(N\) under the stated coprimality).** If \(Q\) is coprime to \(15\) and \(q\ne3\), then \(3\nmid N\).
Proof. By the prime-divisor criterion, it suffices that \(3\nmid Q\), \(3\ne q\), and \(3\ne d\). The first holds above, the second is assumed, and the third follows from \(d\equiv7\pmod{16}\).

<!-- lean: Formalism.HC.HostRaw.psAt_of_coprime -->
**Lemma (Value of \(\psi_H\) at a coprime number).** If \(p\) is coprime to \(N\), then
\[
\psi_H(p)=\text{the first integer coordinate of }\operatorname{art}_H(u_p).
\]
Proof. This is the defining formula for \(\psi_H\) in the case where the coprimality condition holds.

<!-- lean: Formalism.HC.HostRaw.psAt_of_not_coprime -->
**Lemma (Value of \(\psi_H\) at a non-coprime number).** If \(p\) is not coprime to \(N\), then \(\psi_H(p)=0\).
Proof. This is the defining formula for \(\psi_H\) in the non-coprime case.

<!-- lean: Formalism.HC.HostRaw.psAt_eq_one_or -->
**Lemma (\(\psi_H\) takes only the values \(\pm1\) at coprime inputs).** If \(p\) is coprime to \(N\), then \(\psi_H(p)=1\) or \(\psi_H(p)=-1\).
Proof. The first integer coordinate of an element of \(\mathbb Z^\times\) is a unit of \(\mathbb Z\), hence is \(1\) or \(-1\).

<!-- lean: Formalism.HC.HostRaw.val_unitOfCoprime -->
**Lemma (The canonical unit represents \(p\)).** If \(p\) is coprime to \(N\), then \(u_p\equiv p\pmod N\).
Proof. This is the defining congruence for the canonical unit modulo \(N\).

<!-- lean: Formalism.HC.HostRaw.odd_of_coprime -->
**Lemma (Coprime to \(N\) implies odd).** If \(p\) is coprime to \(N\), then \(p\) is odd.
Proof. If \(p\) were even, then \(2\mid p\); since \(2\mid N\), this contradicts coprimality.

<!-- lean: Formalism.HC.HostRaw.PsQ.psAt_eq -->
**Lemma (The \(\operatorname{PsQ}\) condition computes \(\psi_H\)).** Assume \(\operatorname{PsQ}\). If \(p\) is coprime to \(N\), then
\[
\psi_H(p)=\left(\frac{-q}{p}\right).
\]
Proof. By \(\operatorname{PsQ}\), \(\psi_H(p)=\left(\frac{u_p}{q}\right)\). Since \(u_p\equiv p\pmod N\) and \(q\mid N\), we have \(u_p\equiv p\pmod q\), so \(\left(\frac{u_p}{q}\right)=\left(\frac{p}{q}\right)\). Because \(q\equiv3\pmod4\) and \(p\) is odd, the negative-sign reciprocity theorem gives \(\left(\frac{p}{q}\right)=\left(\frac{-q}{p}\right)\).

<!-- lean: Formalism.HC.HostRaw.PsQ.psAt_prime -->
**Lemma (The \(\operatorname{PsQ}\) condition at primes not dividing \(N\)).** Assume \(\operatorname{PsQ}\). If \(p\) is prime and \(p\nmid N\), then
\[
\psi_H(p)=\left(\frac{-q}{p}\right).
\]
Proof. Since \(p\) is prime and \(p\nmid N\), \(p\) is coprime to \(N\); apply the preceding lemma.

<!-- lean: Formalism.HC.HostRaw.sqd_mem_K -->
**Lemma (The square root lies in \(K\)).** \(s\in K\).
Proof. \(K\) is defined as the field generated by \(s\) over \(\mathbb Q\).

<!-- lean: Formalism.HC.HostRaw.finrank_K -->
**Lemma (The quadratic field has degree two).** \([K:\mathbb Q]=2\).
Proof. \(s^2=-d\), so \(s\) satisfies \(X^2+d\). Since \(d>0\), \(-d\) is not a rational square, so the minimal polynomial has degree exactly \(2\).

<!-- lean: Formalism.HC.HostRaw.ncard_primesOver_d -->
**Lemma (The prime \(d\) has one prime above it in \(K\)).** \(n_K(d)=1\).
Proof. This is the ramification statement for the quadratic field generated by a square root of \(-d\); the quadratic ramification criterion gives exactly one prime of \(\mathcal O_K\) over \(d\).

<!-- lean: Formalism.HC.HostRaw.gal_comm -->
**Lemma (The Galois group of \(E/\mathbb Q\) is abelian).** For all \(\sigma,\tau\in\operatorname{Aut}(E/\mathbb Q)\),
\[
\sigma\tau=\tau\sigma.
\]
Proof. The isomorphism \(g_H\) identifies \(\operatorname{Aut}(E/\mathbb Q)\) with \(GG=G_0\times MA\). The group \(G_0=(\mathbb Z^\times)^2\) is abelian, and \(MA\) is the multiplicative group of an additive commutative group, hence abelian. Therefore \(GG\), and hence the Galois group, is abelian.

<!-- lean: Formalism.HC.HostRaw.gal_conj -->
**Lemma (The Galois image of conjugation is \(\operatorname{cc}\)).** \(g_H(\iota)=\operatorname{cc}\).
Proof. This is the definition of \(\iota\) as \(g_H^{-1}(\operatorname{cc})\).

<!-- lean: Formalism.HC.HostRaw.conj_mul_conj -->
**Lemma (Conjugation is an involution at the group level).** \(\iota^2=1\).
Proof. Apply \(g_H\); it sends \(\iota^2\) to \(\operatorname{cc}^2=(c_0^2,1)=1\).

<!-- lean: Formalism.HC.HostRaw.conj_conj -->
**Lemma (Conjugation is an involution on \(E\)).** For every \(x\in E\), \(\iota(\iota(x))=x\).
Proof. This is the pointwise form of \(\iota^2=1\).

<!-- lean: Formalism.HC.HostRaw.conj_ne_one -->
**Lemma (Conjugation is not the identity).** \(\iota\ne1\).
Proof. If \(\iota=1\), then \(g_H(\iota)=1\), but \(g_H(\iota)=\operatorname{cc}=(c_0,1)\ne1\) because \(c_0=(-1,-1)\ne(1,1)\).

<!-- lean: Formalism.HC.HostRaw.conj_sqd -->
**Lemma (Conjugation changes the sign of \(s\)).** \(\iota(s)=-s\).
Proof. The host rule gives \(\sigma(s)\) as the second integer coordinate of \(g_H(\sigma)_{G_0}\) times \(s\). For \(\sigma=\iota\), \(g_H(\iota)=\operatorname{cc}\), whose \(G_0\)-component is \(c_0=(-1,-1)\), so its second integer coordinate is \(-1\). Hence \(\iota(s)=-s\).

<!-- lean: Formalism.HC.HostRaw.hostEmb -->
**Lemma (Every complex embedding is a conjugate of a fixed one).** For every ring homomorphism \(\psi:E\to\mathbb C\), the map
\[
\sigma\mapsto \psi\circ\sigma
\]
from \(\operatorname{Aut}(E/\mathbb Q)\) to ring homomorphisms \(E\to\mathbb C\) is bijective.
Proof. It is injective because \(\psi\) is injective. Since \(E/\mathbb Q\) is Galois, the number of automorphisms equals \([E:\mathbb Q]\), which also equals the number of complex embeddings; hence the injective map is bijective.

<!-- lean: Formalism.HC.HostAx.finrank_EK -->
**Lemma (The relative degree of \(E\) over \(K\)).** Let \(\mathcal H\) be an augmented host datum over \(\varphi\), with underlying host datum \(H\). Then
\[
[E:K]=2o.
\]
Proof. The tower formula gives \([E:\mathbb Q]=[E:K][K:\mathbb Q]\). By the quadratic degree \([K:\mathbb Q]=2\) and the derived host degree relation \([E:\mathbb Q]=4o\), we obtain \([E:K]=2o\).

<!-- lean: Formalism.HC.HostAx.hostClasses -->
**Lemma (Frobenius classes determined by the \(d\)-symbol).** Let \(\mathcal H\) be an augmented host datum over \(\varphi\), with underlying host datum \(H\). Let \(p\) be prime with \(p\nmid N\), let \(P\) be a prime of \(\mathcal O_E\) lying over \(p\), and let \(\sigma\in\operatorname{Aut}(E/\mathbb Q)\) be an arithmetic Frobenius at \(P\). Put \(\chi_d(p)=\left(\frac{-d}{p}\right)\). Then
\[
g_H(\sigma)_{G_0}=1\text{ or }g_H(\sigma)_{G_0}=(-1,1)
\iff
\chi_d(p)=1,
\]
\[
g_H(\sigma)_{G_0}=(1,-1)
\iff
\chi_d(p)=-1\text{ and }\psi_H(p)=1,
\]
\[
g_H(\sigma)_{G_0}=c_0
\iff
\chi_d(p)=-1\text{ and }\psi_H(p)=-1.
\]
Here \(1=(1,1)\) in \(G_0\). Proof. The derived host Frobenius axiom gives that the first integer coordinate of \(g_H(\sigma)_{G_0}\) is \(\psi_H(p)\) and the second is \(\chi_d(p)\). Since both coordinates lie in \(\{1,-1\}\), the three displayed equivalences follow by checking the four elements of \(G_0\).

<!-- lean: Formalism.HC.HostAx.hostClassesQ -->
**Lemma (Frobenius classes under the \(\operatorname{PsQ}\) condition).** Let \(\mathcal H\) be an augmented host datum over \(\varphi\), with underlying host datum \(H\). Assume \(\operatorname{PsQ}\). Let \(p\) be prime with \(p\nmid N\), let \(P\) be a prime of \(\mathcal O_E\) lying over \(p\), and let \(\sigma\in\operatorname{Aut}(E/\mathbb Q)\) be an arithmetic Frobenius at \(P\). Put \(\chi_d(p)=\left(\frac{-d}{p}\right)\) and \(\chi_q(p)=\left(\frac{-q}{p}\right)\). Then
\[
g_H(\sigma)_{G_0}=1\text{ or }g_H(\sigma)_{G_0}=(-1,1)
\iff
\chi_d(p)=1,
\]
\[
g_H(\sigma)_{G_0}=(1,-1)
\iff
\chi_d(p)=-1\text{ and }\chi_q(p)=1,
\]
\[
g_H(\sigma)_{G_0}=c_0
\iff
\chi_d(p)=-1\text{ and }\chi_q(p)=-1.
\]
Proof. Apply the preceding class formula and replace \(\psi_H(p)\) by \(\chi_q(p)\), which is valid under \(\operatorname{PsQ}\) because \(p\nmid N\).

<!-- lean: Formalism.HC.HostAx.frob_iff -->
**Lemma (Characterization of the arithmetic Frobenius).** Let \(\mathcal H\) be an augmented host datum over \(\varphi\), with underlying host datum \(H\). Let \(p\) be prime and coprime to \(N\), let \(P\) be a prime of \(\mathcal O_E\) lying over \(p\), and let \(\sigma\in\operatorname{Aut}(E/\mathbb Q)\). Then \(\sigma\) is an arithmetic Frobenius at \(P\) if and only if
\[
g_H(\sigma)=\operatorname{art}_H(u_p).
\]
Proof. This is the derived host Frobenius comparison, combined with the fact that \(u_p\) is the canonical unit congruent to \(p\) modulo \(N\).

<!-- lean: Formalism.HC.HostAx.frob_mem_Psi_iff -->
**Lemma (Frobenius lies in \(\Psi\) exactly when the \(d\)-symbol is one).** Let \(\mathcal H\) be an augmented host datum over \(\varphi\), with underlying host datum \(H\). Let \(p\) be prime with \(p\nmid N\), let \(P\) be a prime of \(\mathcal O_E\) lying over \(p\), and let \(\sigma\in\operatorname{Aut}(E/\mathbb Q)\) be an arithmetic Frobenius at \(P\). Then
\[
g_H(\sigma)\in\Psi
\iff
\left(\frac{-d}{p}\right)=1.
\]
Proof. Since \(\Psi=\ker\operatorname{chD}\), membership \(g_H(\sigma)\in\Psi\) is equivalent to the second integer coordinate of \(g_H(\sigma)_{G_0}\) being \(1\). By the Frobenius class formula, this is equivalent to \(\left(\frac{-d}{p}\right)=1\).

<!-- lean: Formalism.HC.HostAx.splitK_of_dvd -->
**Lemma (Primes dividing \(Qq\) split in \(K\)).** Let \(\mathcal H\) be an augmented host datum over \(\varphi\), with underlying host datum \(H\). If \(l\) is prime and \(l\mid Qq\), then
\[
n_K(l)=2.
\]
Proof. The derived host splitting axiom says that \(n_K(l)=2\) exactly when \(l=2\), or when \(l\ne2\) and \(\left(\frac{-d}{l}\right)=1\). If \(l=2\), we are done. Otherwise, \(l\mid Qq\), so either \(l\mid Q\) or \(l=q\). In the first case the defining splitting condition for \(Q\) gives \(\left(\frac{-d}{l}\right)=1\); in the second case the host hypothesis gives \(\left(\frac{-d}{q}\right)=1\). Hence the criterion applies.

<!-- lean: Formalism.HC.HostAx.hostSplitK -->
**Theorem (Splitting in \(K\) and Frobenius membership).** Let \(\mathcal H\) be an augmented host datum over \(\varphi\), with underlying host datum \(H\). The following hold.
1. For every prime \(p\),
\[
n_K(p)=2
\iff
p=2\quad\text{or}\quad \bigl(p\ne2\text{ and }\left(\frac{-d}{p}\right)=1\bigr).
\]
2. \(n_K(d)=1\).
3. \(n_K(q)=2\).
4. Let \(p\) be prime with \(p\nmid N\), let \(P\) be a prime of \(\mathcal O_E\) lying over \(p\), and let \(\sigma\in\operatorname{Aut}(E/\mathbb Q)\) be an arithmetic Frobenius at \(P\). Then
\[
g_H(\sigma)\in\Psi
\iff
n_K(p)=2.
\]
Proof. Part 1 is the derived host splitting axiom. Part 2 is the ramification statement at \(d\). Part 3 follows from the preceding lemma with \(l=q\), since \(q\mid Qq\). For part 4, use the \(\Psi\)-membership criterion for Frobenius and part 1; because \(p\nmid N\), we have \(p\ne2\), so the exceptional case \(p=2\) does not occur.

<!-- lean: Formalism.HC.HostAx.eta_eq_neg_one_iff -->
**Theorem (\(\eta_F\) detects the central class).** Let \(\mathcal H\) be an augmented host datum over \(\varphi\), with underlying host datum \(H\). Assume \(\varphi\) is a two-group. Let \(p\) be prime with \(p\nmid N\), let \(P\) be a prime of \(\mathcal O_E\) lying over \(p\), and let \(\sigma\in\operatorname{Aut}(E/\mathbb Q)\) be an arithmetic Frobenius at \(P\). Then
\[
\eta_F(P\cap\mathcal O_F)=-1
\iff
g_H(\sigma)=\operatorname{cc}.
\]
Proof. By the derived host \(\eta\)-axiom (which holds unconditionally), \(\eta_F(P\cap\mathcal O_F)=-1\) if and only if \(\operatorname{cc}\in\langle g_H(\sigma)\rangle\). Since \(\varphi\) is a two-group, the finite group \(MA\) has \(2\)-power order \(o=2^j\). For any \(x\in GG=G_0\times MA\), if \(x^k=\operatorname{cc}=((-1,-1),1)\) for some \(k\in\mathbb Z\), then comparing \(G_0\)-components forces \(k\) to be odd (as squares in \(G_0=(\mathbb Z^\times)^2\) are trivial), so \(x_{G_0}=(-1,-1)\) and the \(k\)-th power map on the \(2\)-group \(MA\) is injective, forcing \(x_{MA}=1\) and hence \(x=\operatorname{cc}\). Conversely, if \(x=\operatorname{cc}\) then trivially \(\operatorname{cc}\in\langle x\rangle\). Applying this equivalence to \(x=g_H(\sigma)\) yields \(\eta_F(P\cap\mathcal O_F)=-1 \iff g_H(\sigma)=\operatorname{cc}\).

<!-- lean: Formalism.HC.HostAx.hostFiniteOrder -->
**Theorem (A prime-order matrix bound).** Let \(\mathcal H\) be an augmented host datum over \(\varphi\), with underlying host datum \(H\). Let \(g\) be prime and let \(M\in M_k(E)\). If \(M^g=1\) and \(M\ne1\), then
\[
g-1\le 4ok.
\]
Proof. The orbit-dimension bound for prime-order matrices gives \(g-1\le [E:\mathbb Q]k\). The derived host degree relation gives \([E:\mathbb Q]=4o\).

<!-- lean: Formalism.HC.HostAx.hostStab -->
**Theorem (Stabilizers of prime-power-order subgroups are trivial).** Let \(\mathcal H\) be an augmented host datum over \(\varphi\), with underlying host datum \(H\). Let \(g\) be prime and suppose \(4ok<g-1\). Let \(\Gamma\le GL_k(E)\) be a subgroup such that every \(\gamma\in\Gamma\) has order a power of \(g\). Then \(\Gamma\) is trivial.
Proof. If \(\gamma\in\Gamma\) is nontrivial and has order \(g^m\) with \(m\ge1\), then \(\gamma^{g^{m-1}}\) has order \(g\) and is nontrivial. The preceding prime-order bound gives \(g-1\le4ok\), contradicting \(4ok<g-1\). Hence every element of \(\Gamma\) is the identity.
