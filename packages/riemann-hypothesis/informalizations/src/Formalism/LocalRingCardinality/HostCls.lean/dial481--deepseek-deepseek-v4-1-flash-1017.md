---
module: "src/Formalism/LocalRingCardinality/HostCls.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

The main result is a six-way classification of natural numbers defined by a raw arithmetic host datum, together with exact criteria for conductor divisibility and for the split, signal, and inert classes in terms of Jacobi symbols and Frobenius signs. The module also proves basic rank and degree inequalities for the host CM number field.

## Raw host data and prime classes

Fix a frame \(\varphi\), with exponent \(\varepsilon_\varphi\), and a raw host \(H\) over \(\varphi\). Its arithmetic parameters consist of a positive integer \(S_H\) and two distinct primes \(q_H\) and \(d_H\) satisfying \(2^{\varepsilon_\varphi+2}\mid S_H\), \(\gcd(S_H,q_Hd_H)=1\), and \(q_H\equiv 3\pmod 4\). Set the conductor
\[
C_H=S_H q_H d_H,
\]
and let \(\operatorname{Sm}_H\) be the set of prime divisors of \(S_H\). We write
\[
J_H(p)=\left(\frac{-d_H}{p}\right)
\]
for the Jacobi symbol. The raw host also supplies an Artin map from the units modulo \(C_H\) to a finite group whose first factor is \((\mathbb Z^\times)^2\). For \(p\) coprime to \(C_H\), let \(\pi_H(p)\) be the integer underlying the first coordinate of the first component of the Artin image of the unit class of \(p\) modulo \(C_H\); if \(p\) is not coprime to \(C_H\), set \(\pi_H(p)=0\). Thus \(\pi_H(p)\in\{1,-1\}\) whenever \(\gcd(p,C_H)=1\) (in particular, for every prime \(p\nmid C_H\)).

The prime class \(\operatorname{pc}_H(p)\) is the following six-way label:
\[
\operatorname{pc}_H(p)=
\begin{cases}
R_2, & p\in \operatorname{Sm}_H,\\
R_q, & p\notin \operatorname{Sm}_H,\ p=q_H,\\
R_d, & p\notin \operatorname{Sm}_H,\ p\neq q_H,\ p=d_H,\\
\mathrm{Split}, & p\notin \operatorname{Sm}_H,\ p\neq q_H,d_H,\ J_H(p)=1,\\
\mathrm{Signal}, & p\notin \operatorname{Sm}_H,\ p\neq q_H,d_H,\ J_H(p)\neq 1,\ \pi_H(p)=1,\\
\mathrm{Inert}, & \text{otherwise}.
\end{cases}
\]

<!-- lean: Formalism.BasicNotions.primeClass_eq_ramified_iff -->
**Theorem (Characterization of the small class).** For every natural number \(p\),
\[
\operatorname{pc}_H(p)=R_2 \quad\Longleftrightarrow\quad p\in \operatorname{Sm}_H.
\]
This is immediate from the first clause in the definition.

<!-- lean: Formalism.BasicNotions.primeClass_eq_ramQ_iff -->
**Theorem (Characterization of the \(q\)-ramified class).** For every natural number \(p\),
\[
\operatorname{pc}_H(p)=R_q \quad\Longleftrightarrow\quad p=q_H.
\]
Since \(\gcd(S_H,q_Hd_H)=1\), no prime divisor of \(S_H\) equals \(q_H\). Hence the first clause cannot apply when \(p=q_H\), and the second clause gives the result.

<!-- lean: Formalism.BasicNotions.primeClass_eq_ramD_iff -->
**Theorem (Characterization of the \(d\)-ramified class).** For every natural number \(p\),
\[
\operatorname{pc}_H(p)=R_d \quad\Longleftrightarrow\quad p=d_H.
\]
The host hypothesis gives \(q_H\neq d_H\), and \(\gcd(S_H,q_Hd_H)=1\) gives \(d_H\notin\operatorname{Sm}_H\). The definition then gives the equivalence.

<!-- lean: Formalism.BasicNotions.primeClass_eq_splitK_iff -->
**Theorem (Characterization of the split class).** For every natural number \(p\),
\[
\operatorname{pc}_H(p)=\mathrm{Split}
\Longleftrightarrow
p\notin\operatorname{Sm}_H,\quad p\neq q_H,\quad p\neq d_H,\quad J_H(p)=1.
\]
This is exactly the fourth clause of the definition.

<!-- lean: Formalism.BasicNotions.primeClass_eq_signal_iff -->
**Theorem (Characterization of the signal class).** For every natural number \(p\),
\[
\operatorname{pc}_H(p)=\mathrm{Signal}
\Longleftrightarrow
p\notin\operatorname{Sm}_H,\quad p\neq q_H,\quad p\neq d_H,\quad J_H(p)\neq 1,\quad \pi_H(p)=1.
\]
This is exactly the fifth clause of the definition.

<!-- lean: Formalism.BasicNotions.primeClass_eq_inert_iff -->
**Theorem (Characterization of the inert class).** For every natural number \(p\),
\[
\operatorname{pc}_H(p)=\mathrm{Inert}
\Longleftrightarrow
p\notin\operatorname{Sm}_H,\quad p\neq q_H,\quad p\neq d_H,\quad J_H(p)\neq 1,\quad \pi_H(p)\neq 1.
\]
This is the remaining case of the definition.

<!-- lean: Formalism.BasicNotions.primeClass_two -->
**Theorem (Two is small).** \(\operatorname{pc}_H(2)=R_2\). Since \(2^{\varepsilon_\varphi+2}\mid S_H\), the prime \(2\) divides \(S_H\). As \(S_H>0\), \(2\) is a prime divisor of \(S_H\), so \(2\in\operatorname{Sm}_H\).

<!-- lean: Formalism.BasicNotions.primeClass_q -->
**Theorem (\(q\) is \(q\)-ramified).** \(\operatorname{pc}_H(q_H)=R_q\). By \(\gcd(S_H,q_Hd_H)=1\), we have \(q_H\notin\operatorname{Sm}_H\), so the second clause applies.

<!-- lean: Formalism.BasicNotions.primeClass_d -->
**Theorem (\(d\) is \(d\)-ramified).** \(\operatorname{pc}_H(d_H)=R_d\). Again \(d_H\notin\operatorname{Sm}_H\), and \(q_H\neq d_H\), so the third clause applies.

<!-- lean: Formalism.BasicNotions.dvd_condN_iff_primeClass -->
**Theorem (Conductor divisibility and ramified classes).** Let \(p\) be prime. Then
\[
p\mid C_H
\Longleftrightarrow
\operatorname{pc}_H(p)\in\{R_2,R_q,R_d\}.
\]
Indeed, \(C_H=S_Hq_Hd_H\). Since \(p\) is prime, \(p\mid C_H\) if and only if \(p\mid S_H\), \(p\mid q_H\), or \(p\mid d_H\). The first condition is \(p\in\operatorname{Sm}_H\), because \(S_H>0\). The other two are \(p=q_H\) and \(p=d_H\), because \(q_H\) and \(d_H\) are prime. The previous characterizations of the three classes give the result.

<!-- lean: Formalism.BasicNotions.not_dvd_condN_iff_primeClass -->
**Theorem (Conductor nondivisibility and nonramified classes).** Let \(p\) be prime. Then
\[
p\nmid C_H
\Longleftrightarrow
\operatorname{pc}_H(p)\in\{\mathrm{Split},\mathrm{Signal},\mathrm{Inert}\}.
\]
This is the complement of the preceding conductor-divisibility theorem, using the fact that the six classes exhaust all cases.

<!-- lean: Formalism.BasicNotions.not_dvd_of_splitK -->
**Theorem (Split primes avoid the conductor).** If \(p\) is prime and \(\operatorname{pc}_H(p)=\mathrm{Split}\), then \(p\nmid C_H\). This follows from the preceding theorem.

<!-- lean: Formalism.BasicNotions.not_dvd_of_signal -->
**Theorem (Signal primes avoid the conductor).** If \(p\) is prime and \(\operatorname{pc}_H(p)=\mathrm{Signal}\), then \(p\nmid C_H\). This follows from the preceding theorem.

<!-- lean: Formalism.BasicNotions.not_dvd_conductor_of_inert -->
**Theorem (Inert primes avoid the conductor).** If \(p\) is prime and \(\operatorname{pc}_H(p)=\mathrm{Inert}\), then \(p\nmid C_H\). This follows from the preceding theorem.

<!-- lean: Formalism.BasicNotions.jacobi_d_eq_one_or -->
**Theorem (The Jacobi symbol is a sign).** Let \(p\) be prime with \(p\neq d_H\). Then
\[
J_H(p)=1 \quad\text{or}\quad J_H(p)=-1.
\]
The host hypothesis makes \(d_H\) prime. Since \(p\) is prime and \(p\neq d_H\), the integer \(-d_H\) is coprime to \(p\). The sign lemma for the Jacobi symbol then gives the conclusion.

<!-- lean: Formalism.BasicNotions.primeClass_eq_inert_iff_symbols -->
**Theorem (Inert classes in terms of signs).** Let \(p\) be prime. Then
\[
\operatorname{pc}_H(p)=\mathrm{Inert}
\Longleftrightarrow
p\nmid C_H,\quad J_H(p)=-1,\quad \pi_H(p)=-1.
\]
By the conductor-nondivisibility theorem, \(p\nmid C_H\) is equivalent to \(p\notin\operatorname{Sm}_H\), \(p\neq q_H\), and \(p\neq d_H\). Under this condition, \(p\neq d_H\), so the Jacobi symbol is \(\pm1\); hence \(J_H(p)\neq1\) is equivalent to \(J_H(p)=-1\). Also \(\pi_H(p)=\pm1\) when \(p\nmid C_H\), so \(\pi_H(p)\neq1\) is equivalent to \(\pi_H(p)=-1\). Substitution into the characterization of the inert class gives the result.

<!-- lean: Formalism.BasicNotions.primeClass_eq_signal_iff' -->
**Theorem (Signal classes in terms of signs).** Let \(p\) be prime. Then
\[
\operatorname{pc}_H(p)=\mathrm{Signal}
\Longleftrightarrow
p\nmid C_H,\quad J_H(p)=-1,\quad \pi_H(p)=1.
\]
Again \(p\nmid C_H\) is equivalent to the three exclusion conditions \(p\notin\operatorname{Sm}_H\), \(p\neq q_H\), \(p\neq d_H\). Since then \(p\neq d_H\), the sign theorem replaces \(J_H(p)\neq1\) by \(J_H(p)=-1\). The characterization of the signal class then gives the equivalence.

<!-- lean: Formalism.BasicNotions.primeClass_eq_splitK_iff' -->
**Theorem (Split classes in terms of signs).** Let \(p\) be prime. Then
\[
\operatorname{pc}_H(p)=\mathrm{Split}
\Longleftrightarrow
p\nmid C_H,\quad J_H(p)=1.
\]
This follows from the characterization of the split class together with the equivalence between \(p\nmid C_H\) and the three exclusion conditions \(p\notin\operatorname{Sm}_H\), \(p\neq q_H\), \(p\neq d_H\).

## Rank data

A rank datum \(R\) consists of a frame \(\varphi_R\), natural numbers \(k_R,m_R,t_R\), and the following inequalities: \(k_R\) and \(m_R\) are even, \(t_R\) is odd, \(2\le m_R\), \(m_R+3\le k_R\), \(k_R+m_R+4\le t_R\), \(3m_R<t_R\), \(m_R\le 2\operatorname{ord}(\varphi_R)\), \(2\operatorname{ord}(\varphi_R)\le k_R\), and \(m_R^2\le k_R+m_R(t_R+1)\). Write \(o_R=\operatorname{ord}(\varphi_R)\) and \(\varepsilon_R=\varepsilon_{\varphi_R}\) for the order and exponent of \(\varphi_R\). The rank and doubled rank of \(R\) are defined by
\[
n_R=o_R,\qquad f_R=2n_R.
\]
The frame \(\varphi_R\) includes a finite abelian group of order \(o_R\) with a specified base element \(g_0\), whose additive order we denote by \(n_{0,R}\).

<!-- lean: Formalism.BasicNotions.Ranks.n_eq_ord -->
**Theorem (Rank equals frame order).** \(n_R=o_R\). This holds by definition of \(n_R\).

<!-- lean: Formalism.BasicNotions.Ranks.f_eq_ord -->
**Theorem (Doubling rank formula).** \(f_R=2o_R\). This follows immediately from \(f_R=2n_R\) and \(n_R=o_R\).

<!-- lean: Formalism.BasicNotions.Ranks.n_pos' -->
**Theorem (Positivity of the rank).** \(0<n_R\). Since \(2\le m_R\) and \(m_R\le 2o_R=2n_R\), we get \(2\le 2n_R\), hence \(n_R>0\).

<!-- lean: Formalism.BasicNotions.Ranks.two_pow_le_n -->
**Theorem (Power-of-two lower bound).** \(2^{\varepsilon_R}\le n_R\). The frame supplies the divisibility \(2^{\varepsilon_R}\mid o_R\). Since \(n_R=o_R\) is positive, this divisibility implies \(2^{\varepsilon_R}\le n_R\).

<!-- lean: Formalism.BasicNotions.Ranks.baseRank_le_rank -->
**Theorem (Base rank is at most the rank).** \(n_{0,R}\le n_R\). By Lagrange's theorem, the additive order \(n_{0,R}\) of \(g_0\) divides the finite group order \(o_R\). Since \(o_R>0\), we have \(n_{0,R}\le o_R=n_R\).

## Extended host data

Let \(\mathcal H\) be an extended host over \(R\). Its underlying raw host has parameters \(q_{\mathcal H},d_{\mathcal H},S_{\mathcal H},C_{\mathcal H}\) and satisfies \(2\le\varepsilon_R\). The extended host further provides a Galois CM number field \(E_{\mathcal H}/\mathbb Q\) of degree
\[
\dim_{\mathbb Q} E_{\mathcal H}=4o_R,
\]
a fixed complex embedding \(\varphi_0:E_{\mathcal H}\hookrightarrow\mathbb C\), and a group isomorphism \(\operatorname{gal}_{\mathcal H}:\operatorname{Gal}(E_{\mathcal H}/\mathbb Q)\xrightarrow{\sim} G_R\) onto the finite Galois-parameter group \(G_R\) of \(\varphi_R\). For each \(g\in G_R\), let \(\sigma_g=\operatorname{gal}_{\mathcal H}^{-1}(g)\in\operatorname{Gal}(E_{\mathcal H}/\mathbb Q)\), and define the complex embedding \(\operatorname{emb}_{\mathcal H}(g)=\varphi_0\circ\sigma_g:E_{\mathcal H}\hookrightarrow\mathbb C\).

<!-- lean: Formalism.BasicNotions.Host.four_le_two_pow -->
**Theorem (Four is at most a power of two).** \(4\le 2^{\varepsilon_R}\). Since \(2\le\varepsilon_R\), we have \(2^2\le 2^{\varepsilon_R}\).

<!-- lean: Formalism.BasicNotions.Host.four_le_n' -->
**Theorem (Four is at most the rank).** \(4\le n_R\). This follows from \(4\le 2^{\varepsilon_R}\) and \(2^{\varepsilon_R}\le n_R\).

<!-- lean: Formalism.BasicNotions.Host.psAt_prime -->
**Theorem (Prime Frobenius values are quadratic characters).** Let \(p\) be prime with \(p\nmid C_{\mathcal H}\). Then
\[
\pi_{\mathcal H}(p)=\left(\frac{-q_{\mathcal H}}{p}\right).
\]
The defining property of the Frobenius values gives \(\pi_{\mathcal H}(p)=\left(\frac{p}{q_{\mathcal H}}\right)\). Since \(p\nmid C_{\mathcal H}\) and \(2\mid S_{\mathcal H}\mid C_{\mathcal H}\), we have \(p\neq2\), so \(p\) is odd. The host hypothesis gives \(q_{\mathcal H}\equiv3\pmod4\). Quadratic reciprocity for these odd primes converts \(\left(\frac{p}{q_{\mathcal H}}\right)\) into \(\left(\frac{-q_{\mathcal H}}{p}\right)\).

<!-- lean: Formalism.BasicNotions.Host.MuCond.even_im_hermitian_sub -->
**Theorem (Evenness of integral sums under the multiplicity condition).** Let \(\iota\) be a finite type, let \(g:\iota\to G_R\), and let \(e:\iota\to\mathbb Q\). Assume the multiplicity condition \(\mathrm{MuCond}_{\mathcal H}(g,e)\): for every root of unity \(\zeta\in E_{\mathcal H}\),
\[
\prod_{\tau\in\iota}\operatorname{emb}_{\mathcal H}(g_\tau)(\zeta)^{\operatorname{num}(e_\tau)}=1,
\]
where \(\operatorname{num}(e_\tau)\) is the numerator of the rational number \(e_\tau\). If every \(e_\tau\) is an integer, then there exists an integer \(w\) such that
\[
\sum_{\tau\in\iota} e_\tau=2w.
\]
Apply the multiplicity condition to \(\zeta=-1\), which is a root of unity. Each embedding sends \(-1\) to \(-1\), so the product becomes
\[
\prod_{\tau\in\iota}(-1)^{\operatorname{num}(e_\tau)}.
\]
Because each \(e_\tau\) is an integer, \(\operatorname{num}(e_\tau)=e_\tau\). Hence the product equals \((-1)^{\sum_\tau e_\tau}\). It is equal to \(1\) in \(\mathbb C\), so the exponent \(\sum_\tau e_\tau\) is even.

<!-- lean: Formalism.BasicNotions.Host.finrank_E' -->
**Theorem (Degree formula).** \(\dim_{\mathbb Q}E_{\mathcal H}=2f_R\). Since \(\dim_{\mathbb Q}E_{\mathcal H}=4o_R\) and \(f_R=2o_R\), we have \(\dim_{\mathbb Q}E_{\mathcal H}=2f_R\).
