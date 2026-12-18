---
module: "src/Formalism/SizeWindowBrackets/GaloisToProductIsIso.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module constructs local host data for an $L$-function chain: a Frobenius unit modulo a modulus $N$, local unit and inertia subgroups, a character
\[
r_{e,q,d}\colon (\mathbb Z/(2^{e+2}qd)\mathbb Z)^\times \longrightarrow \mathcal E\times \mathcal A_e,
\]
assembled from Legendre symbols at $d$ and $q$ and the $2$-primary quotient modulo $\pm1$, and the arithmetic datum $\operatorname{hostData}_{e,q,d}$ obtained from it. The central idea is the Chinese-remainder decomposition of the host modulus $2^{e+2}qd$: the two copies of $\mathbb Z/2\mathbb Z$ record the quadratic characters at $d$ and $q$, while the remaining $2$-primary unit class is remembered modulo $\pm1$. The module then states a long list of named propositions specifying the intended Frobenius, inertia, conductor, Kronecker, Galois, and character-injectivity properties of these constructions. It does not prove those named propositions; the only proved assertions in the module are the three divisibility lemmas for the host modulus. No external mathematical sources are named in the module.

We write
\[
\mathcal E=(\mathbb Z/2\mathbb Z)^2
\]
with additive notation. For $e\ge0$, let
\[
C_e=(\mathbb Z/2^{e+2}\mathbb Z)^\times/\{\pm1\},
\qquad
\mathcal G_e=(\mathbb Z^\times\times\mathbb Z^\times)\times C_e,
\]
where $\mathbb Z^\times=\{\pm1\}$; the additive group underlying $C_e$ is denoted $\mathcal A_e$ and is defined below. For a modulus $N$, write $U_N=(\mathbb Z/N\mathbb Z)^\times$. If $m\mid N$, the reduction map is $\rho_{N,m}\colon U_N\to U_m$. For a prime $p$, write $v_p(N)$ for the exponent of $p$ in $N$, and put
\[
\operatorname{ordProj}_p(N)=p^{v_p(N)},\qquad
\operatorname{ordCompl}_p(N)=N/p^{v_p(N)}.
\]
For an additive commutative group $H$, an additive character is a homomorphism from $H$ to the multiplicative group $\mathbb C^\times$ (mapping addition to multiplication).

The imported hypothesis $\operatorname{HostHyp}(q,d)$ means that $q$ and $d$ are primes with $q\equiv3\pmod 8$, $d\equiv7\pmod{16}$, and the Jacobi symbol $(-d/q)$ equals $1$. For $g=(x,h)\in\mathcal E\times H$, with $x=(x_1,x_2)\in(\mathbb Z/2\mathbb Z)^2$, the predicate $\operatorname{InPhi}(g)$ means $x_1=0$. The set $\Phi$ is the set of all such $g$. We use the imported elements
\[
\mathbf{sg}=((0,1),0),\qquad
\mathbf{sgc0}=((1,0),0),\qquad
\mathbf c=((1,1),0),
\]
and $\operatorname{topPl}(t)=((0,0),t)$ for $t\in H$. The partner map is
\[
\operatorname{partner}(t,g)=g+\mathbf c+\operatorname{topPl}(t).
\]
The additive character $\chi_C$ is $1$ when the first coordinate of the $\mathcal E$-component of its argument is $0$, and $-1$ otherwise.

An arithmetic datum $D$ on a finite abelian group $H$ consists of natural numbers $q_1(D)$ and $d(D)$, additive subgroups $I_p(D)\le \mathcal E\times H$ for each $p\in\mathbb N$, and Frobenius elements $F_p(D)\in\mathcal E\times H$ for each $p\in\mathbb N$. The predicate $\operatorname{IsInert}(D,p)$ means that $p$ is prime, $p\ne2$, $p\ne q_1(D)$, $p\ne d(D)$, and $F_p(D)\notin\Phi$. The structure $\operatorname{HostFacts}(D)$ means: $q_1(D)$ and $d(D)$ are odd distinct primes; $I_p(D)=0$ for every odd prime $p$ different from $q_1(D),d(D)$; for $p=2$ or $p=q_1(D)$, every element of $I_p(D)$ lies in $\Phi$ and $F_p(D)$ lies in $\Phi$; and $I_{d(D)}(D)=\{0,\mathbf{sgc0}\}$.

For an arithmetic datum $D$ and additive character $\psi$, the coset mean of a subgroup $I$ at $h$ is
\[
\operatorname{cosetMean}(I,h,\psi)=\frac{1}{|I|}\sum_{x\in I}\psi(h+x),
\]
and
\[
\operatorname{primVal}(D,\psi,n)
=\prod_{p\mid n}\operatorname{cosetMean}\bigl(I_p(D),\ v_p(n)F_p(D),\ \psi\bigr).
\]
The von Mangoldt function is $\Lambda$. Set
\[
\operatorname{Sz}(y)=\sum_{1\le n\le \lfloor y\rfloor}\Lambda(n)\left(\frac yn-1\right),
\qquad
\operatorname{Gz}(y)=\operatorname{Sz}(y)-y\log y+(1+\gamma)y,
\]
where $\gamma$ is Euler’s constant. For a function $\lambda$ on additive characters,
\[
\operatorname{GPsi}(D,\lambda,\psi,y)=
\begin{cases}
\operatorname{Gz}(y), & \psi \text{ is the trivial character},\\[2mm]
\displaystyle \sum_{1\le n\le\lfloor y\rfloor}\Lambda(n)\operatorname{primVal}(D,\psi,n)\left(\frac yn-1\right)+y\,\lambda(\psi), & \text{otherwise}.
\end{cases}
\]
The auxiliary functions appearing in the balance proposition are
\[
\operatorname{askP}(D,N,a,t,w,p)
=\sum_{\substack{1\le i\le N\\ i F_p(D)\notin\Phi}}
\max\left(\frac{a}{p^i}-w(\operatorname{partner}(t,i F_p(D))),0\right),
\]
\[
\operatorname{askD}(D,N,a,t,w)
=\sum_{i=1}^{N}\sum_{\substack{g\in\mathcal E\times H\\ g-i F_{d(D)}(D)\in I_{d(D)}(D)\\ g\notin\Phi}}
\max\left(\frac{a}{d(D)^i}-w(\operatorname{partner}(t,g)),0\right),
\]
\[
\operatorname{ASK}(D,N,a,t,w)
=\sum_{\substack{0\le p\le N\\ \operatorname{IsInert}(D,p)}}
2\log p\,\operatorname{askP}(D,N,a,t,w,p)
+\log(d(D))\operatorname{askD}(D,N,a,t,w),
\]
\[
\operatorname{MAIN}(\lambda,a,w)
=a\left(\log a-1-\gamma+\lambda(\chi_C)
-\frac{1}{|\Phi|}\sum_{\rho\in\Phi}\log w(\rho)\right),
\]
and
\[
\operatorname{De}(D,\lambda,a,t,w)
=\frac{1}{|\Phi|}\sum_{g\notin\Phi}\sum_{\psi}
\overline{\psi(g)}\,w(\operatorname{partner}(t,g))\,
\operatorname{GPsi}\left(D,\lambda,\psi,\frac{a}{w(\operatorname{partner}(t,g))}\right),
\]
where the inner sum is over all additive characters $\psi$ of $\mathcal E\times H$.

For a number field $F$ and elements $\zeta,a,b\in F$, the predicate $\operatorname{IsLayer}(n,q,d,\zeta,a,b)$ means that $\zeta$ is a primitive $2^n$-th root of unity, $a^2=-q$, $b^2=-d$, and $F=\mathbb Q(\zeta,a,b)$. The field $\operatorname{hostE}(\zeta,a,b)$ is the compositum of $\mathbb Q(a,b)$ and $\mathbb Q(\zeta+\zeta^{-1})$. For a $\mathbb Q$-automorphism $\sigma$ of $\operatorname{hostE}(\zeta,a,b)$, the map $\operatorname{galE}_e(\zeta,a,b,\sigma)\in\mathcal G_e$ records the signs of $\sigma$ on $a$ and $b$ and the class modulo $\pm1$ of the unit $u$ determined by $\sigma(\zeta+\zeta^{-1})=\zeta^u+\zeta^{-u}$, when such a $u$ exists. For a prime ideal $P$ of the ring of integers $\mathcal O$ of $\operatorname{hostE}(\zeta,a,b)$ lying over $p\mathbb Z$, a $\mathbb Q$-automorphism $\sigma$ of $\operatorname{hostE}(\zeta,a,b)$ is an arithmetic Frobenius at $P$ over $\mathbb Z$ if $\sigma(x)\equiv x^{|\mathbb Z/(P\cap\mathbb Z)|}\pmod P$ (equivalently, $\sigma(x)\equiv x^p\pmod P$) for every $x\in\mathcal O$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.localUnits -->
**Definition (Local unit subgroup).** For natural numbers $N,p$, the local unit subgroup is the kernel of the reduction map
\[
U_N\longrightarrow U_{\operatorname{ordCompl}_p(N)}.
\]
Thus it consists of units modulo $N$ that become $1$ modulo the $p$-complementary part of $N$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.IsFrobUnit -->
**Definition (Frobenius unit).** For natural numbers $N,p$ and a unit $w\in U_N$, the unit $w$ is a Frobenius unit if its reduction modulo $\operatorname{ordCompl}_p(N)$ equals $p$ and its reduction modulo $\operatorname{ordProj}_p(N)$ equals $1$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.frobUnit -->
**Definition (Chosen Frobenius unit).** For natural numbers $N,p$, the Frobenius unit is a chosen Frobenius unit if one exists, and is the identity unit otherwise.

<!-- lean: Formalism.LFunctionChainParameters.LHost.cftData -->
**Definition (Class-field-theoretic arithmetic datum).** Let $N$ be a natural number and let $H$ be a finite abelian group. Given natural numbers $q_1,d$ and a homomorphism
\[
r\colon U_N\longrightarrow \mathcal E\times H
\]
written multiplicatively on the right, the associated arithmetic datum $D$ has $q_1(D)=q_1$, $d(D)=d$, inertia subgroup
\[
I_p(D)=r(\text{local unit subgroup for }N,p)
\]
for every $p\in\mathbb N$, and Frobenius element
\[
F_p(D)=r(\text{chosen Frobenius unit for }N,p)
\]
for every $p\in\mathbb N$. The subgroup is regarded in the additive group $\mathcal E\times H$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.dirChar -->
**Definition (Dirichlet character attached to a homomorphism and an additive character).** Let $N$ be a natural number, let $H$ be an abelian group, let
\[
r\colon U_N\longrightarrow \mathcal E\times H
\]
be a homomorphism, and let $\psi$ be an additive character of $\mathcal E\times H$. The associated Dirichlet character modulo $N$ is defined on a unit class $u\in U_N$ by
\[
u\longmapsto \psi(r(u)),
\]
and is defined to be $0$ on nonunits modulo $N$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.hostN -->
**Definition (Host modulus).** For natural numbers $e,q,d$, the host modulus is
\[
\operatorname{hostN}(e,q,d)=2^{e+2}qd.
\]

<!-- lean: Formalism.LFunctionChainParameters.LHost.HA -->
**Definition (Additive $2$-primary quotient).** For a natural number $e$, let $\mathcal A_e$ be the additive group underlying the quotient
\[
C_e=(\mathbb Z/2^{e+2}\mathbb Z)^\times/\{\pm1\}.
\]

<!-- lean: Formalism.LFunctionChainParameters.LHost.sgn2 -->
**Definition (Sign map to $\mathbb Z/2\mathbb Z$).** The sign map
\[
\operatorname{sgn}_2\colon \mathbb Z^\times\longrightarrow \mathbb Z/2\mathbb Z
\]
sends $+1$ to $0$ and $-1$ to $1$. It is a group homomorphism from the sign group to the additive group $\mathbb Z/2\mathbb Z$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.legU -->
**Definition (Legendre-symbol map modulo a divisor).** Let $\ell$ be a prime dividing a natural number $N$. The map
\[
\operatorname{legU}_{N,\ell}\colon U_N\longrightarrow \mathbb Z^\times
\]
is obtained by first reducing a unit modulo $N$ to a unit modulo $\ell$, and then applying the quadratic character modulo $\ell$ (the Legendre symbol).

<!-- lean: Formalism.LFunctionChainParameters.LHost.d_dvd_hostN -->
**Lemma ($d$ divides the host modulus).** For all natural numbers $e,q,d$,
\[
d\mid \operatorname{hostN}(e,q,d).
\]
Indeed, $\operatorname{hostN}(e,q,d)=d\,(2^{e+2}q)$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.q_dvd_hostN -->
**Lemma ($q$ divides the host modulus).** For all natural numbers $e,q,d$,
\[
q\mid \operatorname{hostN}(e,q,d).
\]
Indeed, $\operatorname{hostN}(e,q,d)=q\,(2^{e+2}d)$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.two_dvd_hostN -->
**Lemma ($2^{e+2}$ divides the host modulus).** For all natural numbers $e,q,d$,
\[
2^{e+2}\mid \operatorname{hostN}(e,q,d).
\]
Indeed, $\operatorname{hostN}(e,q,d)=2^{e+2}(qd)$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.recMap -->
**Definition (Host reciprocity map).** Let $q$ and $d$ be primes and let $e$ be a natural number. The host reciprocity map is the homomorphism
\[
r_{e,q,d}\colon U_{\operatorname{hostN}(e,q,d)}
\longrightarrow \mathcal E\times \mathcal A_e
\]
defined on a unit $u$ by
\[
u\longmapsto
\Bigl(\operatorname{sgn}_2(\operatorname{legU}_{N,d}(u)),\
\operatorname{sgn}_2(\operatorname{legU}_{N,q}(u)),\
[u]_{C_e}\Bigr),
\]
where $N=\operatorname{hostN}(e,q,d)$ and $[u]_{C_e}$ is the class modulo $\pm1$ of the reduction of $u$ to $(\mathbb Z/2^{e+2}\mathbb Z)^\times$. Here $\mathcal E\times\mathcal A_e$ is viewed with its group operation written multiplicatively when forming the homomorphism $r_{e,q,d}$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.hostData -->
**Definition (Host arithmetic datum).** For primes $q,d$ and a natural number $e$, the host arithmetic datum is the arithmetic datum on $\mathcal A_e$ obtained from the class-field-theoretic construction with first prime $q$, second prime $d$, and homomorphism $r_{e,q,d}$:
\[
\operatorname{hostData}_{e,q,d}
=\operatorname{cftData}\bigl(q,d,r_{e,q,d}\bigr).
\]

<!-- lean: Formalism.LFunctionChainParameters.LHost.FrobUnitSpec -->
**Definition (Frobenius-unit specification).** The named proposition $\mathrm{FrobUnitSpec}$ asserts that for all natural numbers $N,p$ with $N\ne0$ and $p$ prime, the chosen Frobenius unit is a Frobenius unit, and it is the unique Frobenius unit modulo $N$ for $p$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.UnramSpec -->
**Definition (Unramified specification).** The named proposition $\mathrm{UnramSpec}$ asserts that for all natural numbers $N,p$ with $N\ne0$, $p$ prime, and $p\nmid N$, the local unit subgroup is trivial, and the chosen Frobenius unit reduces to $p$ modulo $N$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.DirCharSpec -->
**Definition (Dirichlet-character specification).** Let $H$ be a finite additive commutative group with decidable equality. The named proposition $\mathrm{DirCharSpec}(H)$ asserts that for every natural number $N$, every homomorphism
\[
r\colon U_N\longrightarrow \mathcal E\times H,
\]
and every additive character $\psi$ of $\mathcal E\times H$, the associated Dirichlet character satisfies
\[
\operatorname{dirChar}(r,\psi)(u)=\psi(r(u))
\]
for every unit class $u\in U_N$, and vanishes at every nonunit class modulo $N$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.InertiaConductor -->
**Definition (Inertia and conductor specification).** Let $H$ be a finite abelian group. The named proposition $\mathrm{InertiaConductor}(H)$ asserts that for all natural numbers $N,q_1,d$, every homomorphism $r\colon U_N\to\mathcal E\times H$, every additive character $\psi$, and every prime $p$ with $N\ne0$, the character $\psi$ is trivial on the inertia subgroup $I_p$ of the arithmetic datum $\operatorname{cftData}(q_1,d,r)$ if and only if $p$ does not divide the conductor of the Dirichlet character $\operatorname{dirChar}(r,\psi)$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.PrimValRamified -->
**Definition (Ramified primitive-value specification).** Let $H$ be a finite abelian group. The named proposition $\mathrm{PrimValRamified}(H)$ asserts that for all $N,q_1,d$, all homomorphisms $r\colon U_N\to\mathcal E\times H$, all additive characters $\psi$, all primes $p$, and all $i\ge1$, the following hold:
\[
\psi \text{ is trivial on } I_p(D)
\implies
\operatorname{primVal}(D,\psi,p^i)=\psi(F_p(D))^i,
\]
and
\[
\psi \text{ is not trivial on } I_p(D)
\implies
\operatorname{primVal}(D,\psi,p^i)=0,
\]
where $D=\operatorname{cftData}(q_1,d,r)$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.PrimValPrimitive -->
**Definition (Primitive-value specification).** Let $H$ be a finite abelian group. The named proposition $\mathrm{PrimValPrimitive}(H)$ asserts that for all $N,q_1,d$, all homomorphisms $r\colon U_N\to\mathcal E\times H$, all additive characters $\psi$, and all nonzero natural numbers $n$ with $N\ne0$, writing $\chi=\operatorname{dirChar}(r,\psi)$ and $\chi_{\mathrm{prim}}$ for its associated primitive Dirichlet character, one has
\[
\operatorname{primVal}(D,\psi,n)
=\chi_{\mathrm{prim}}
\bigl(n\bmod \operatorname{conductor}(\chi)\bigr),
\]
where $D=\operatorname{cftData}(q_1,d,r)$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.HostLocalParts -->
**Definition (Prime-power parts of the host modulus).** The named proposition $\mathrm{HostLocalParts}$ asserts that for all $e,q,d$ satisfying $\operatorname{HostHyp}(q,d)$, the prime-primary and prime-complementary parts of the host modulus are
\[
\operatorname{ordProj}_2(\operatorname{hostN})=2^{e+2},
\qquad
\operatorname{ordCompl}_2(\operatorname{hostN})=qd,
\]
\[
\operatorname{ordProj}_q(\operatorname{hostN})=q,
\qquad
\operatorname{ordCompl}_q(\operatorname{hostN})=2^{e+2}d,
\]
\[
\operatorname{ordProj}_d(\operatorname{hostN})=d,
\qquad
\operatorname{ordCompl}_d(\operatorname{hostN})=2^{e+2}q.
\]

<!-- lean: Formalism.LFunctionChainParameters.LHost.RecKronecker -->
**Definition (Kronecker-symbol description of the host map).** The named proposition $\mathrm{RecKronecker}$ asserts that for all primes $q,d$ and all $e$ satisfying $\operatorname{HostHyp}(q,d)$, for every natural number $m$ coprime to $\operatorname{hostN}(e,q,d)$ and to $2^{e+2}$, writing $u_m$ for the unit class of $m$ modulo $\operatorname{hostN}(e,q,d)$, the two $\mathbb Z/2\mathbb Z$-coordinates of $r_{e,q,d}(u_m)$ satisfy
\[
\text{first coordinate}=0 \iff \left(\frac{-d}{m}\right)=1,
\qquad
\text{first coordinate}=1 \iff \left(\frac{-d}{m}\right)=-1,
\]
\[
\text{second coordinate}=0 \iff \left(\frac{-q}{m}\right)=1,
\qquad
\text{second coordinate}=1 \iff \left(\frac{-q}{m}\right)=-1,
\]
and the $\mathcal A_e$-coordinate equals the class modulo $\pm1$ of the unit class of $m$ modulo $2^{e+2}$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.RecSurjective -->
**Definition (Surjectivity of the host map).** The named proposition $\mathrm{RecSurjective}$ asserts that for all primes $q,d$ and all $e$ satisfying $\operatorname{HostHyp}(q,d)$, the host reciprocity map $r_{e,q,d}$ is surjective.

<!-- lean: Formalism.LFunctionChainParameters.LHost.HostLocal -->
**Definition (Local host description).** The named proposition $\mathrm{HostLocal}$ asserts that for all primes $q,d$ and all $e$ satisfying $\operatorname{HostHyp}(q,d)$, the following local data hold for $D=\operatorname{hostData}_{e,q,d}$:

1. For every prime $p$ coprime to $\operatorname{hostN}(e,q,d)$, the inertia subgroup $I_p(D)$ is trivial and
\[
F_p(D)=r_{e,q,d}([p]),
\]
where $[p]$ is the unit class of $p$.

2. For $p=2$, the inertia subgroup is
\[
I_2(D)=\{x\in\mathcal E\times\mathcal A_e : \text{the }\mathcal E\text{-component of }x\text{ is }0\},
\]
and $F_2(D)=\mathbf{sg}$.

3. For $p=q$, the inertia subgroup is
\[
I_q(D)=\{0,\mathbf{sg}\},
\]
and, writing $[q]_{C_e}\in\mathcal A_e$ for the class modulo $\pm1$ of the unit $q\pmod{2^{e+2}}$,
\[
F_q(D)=((0,0),[q]_{C_e}).
\]

4. For $p=d$, the inertia subgroup is
\[
I_d(D)=\{0,\mathbf{sgc0}\},
\]
and, writing $[d]_{C_e}\in\mathcal A_e$ for the class modulo $\pm1$ of the unit $d\pmod{2^{e+2}}$,
\[
F_d(D)=((0,1),[d]_{C_e}).
\]

<!-- lean: Formalism.LFunctionChainParameters.LHost.HostFactsHost -->
**Definition (Host facts specification).** The named proposition $\mathrm{HostFactsHost}$ asserts that for all primes $q,d$ and all $e$ satisfying $\operatorname{HostHyp}(q,d)$, the arithmetic datum $\operatorname{hostData}_{e,q,d}$ satisfies $\operatorname{HostFacts}$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.ChConductor -->
**Definition (Conductor of the central quadratic character).** The named proposition $\mathrm{ChConductor}$ asserts that for all primes $q,d$ and all $e$ satisfying $\operatorname{HostHyp}(q,d)$, the Dirichlet character attached to $r_{e,q,d}$ and to the character $\chi_C$ has conductor $d$, and for every nonzero natural number $n$,
\[
\operatorname{primVal}\bigl(\operatorname{hostData}_{e,q,d},\chi_C,n\bigr)
=\left(\frac{n}{d}\right),
\]
where the Jacobi symbol is regarded as a complex number.

<!-- lean: Formalism.LFunctionChainParameters.LHost.BalanceHost -->
**Definition (Host balance identity).** The named proposition $\mathrm{BalanceHost}$ asserts that for all primes $q,d$ and all $e$ satisfying $\operatorname{HostHyp}(q,d)$, for every function $\lambda$ on additive characters of $\mathcal E\times\mathcal A_e$, every real $a>0$, every $t\in\mathcal A_e$, and every weight $w\colon\mathcal E\times\mathcal A_e\to\mathbb R$ such that $w(\rho)>0$ for all $\rho\in\Phi$, and for every natural number $N$ with
\[
\frac{a}{w(\rho)}\le N\qquad(\rho\in\Phi),
\]
one has
\[
\operatorname{ASK}(D,N,a,t,w)-\operatorname{MAIN}(\lambda,a,w)
=\operatorname{De}(D,\lambda,a,t,w),
\]
where $D=\operatorname{hostData}_{e,q,d}$ and $\operatorname{ASK}$ is regarded as a complex number.

<!-- lean: Formalism.LFunctionChainParameters.LHost.galoisToProduct -->
**Definition (Galois-to-product map).** For a natural number $e$, the Galois-to-product map
\[
\operatorname{galoisToProduct}_e\colon \mathcal G_e\longrightarrow \mathcal E\times\mathcal A_e
\]
is defined on an element $g=(s_1,s_2,c)\in\mathbb Z^\times\times\mathbb Z^\times\times C_e$ by
\[
g\longmapsto \bigl((\operatorname{sgn}_2(s_2),\operatorname{sgn}_2(s_1)),c\bigr).
\]
Thus the second sign becomes the first $\mathbb Z/2\mathbb Z$-coordinate, the first sign becomes the second coordinate, and the $C_e$-class is retained.

<!-- lean: Formalism.LFunctionChainParameters.LHost.GaloisToProductIsIso -->
**Definition (Galois-to-product isomorphism specification).** The named proposition $\mathrm{GaloisToProductIsIso}$ asserts that for every natural number $e$, the map $\operatorname{galoisToProduct}_e$ is bijective, and for all $g,g'\in\mathcal G_e$,
\[
\operatorname{galoisToProduct}_e(gg')
=\operatorname{galoisToProduct}_e(g)+\operatorname{galoisToProduct}_e(g').
\]
Thus it is an isomorphism from the multiplicative group $\mathcal G_e$ to the additive group $\mathcal E\times\mathcal A_e$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.HostDataField -->
**Definition (Field-theoretic host-data compatibility).** The named proposition $\mathrm{HostDataField}$ asserts that for all primes $q,d$ and all $e$ satisfying $\operatorname{HostHyp}(q,d)$, for every number field $F$, every $\zeta,a,b\in F$ satisfying
\[
\operatorname{IsLayer}(e+2,q,d,\zeta,a,b),
\]
every prime $p$, every prime ideal $P$ of the ring of integers of $\operatorname{hostE}(\zeta,a,b)$ lying over $p\mathbb Z$, and every $\mathbb Q$-automorphism $\sigma$ of $\operatorname{hostE}(\zeta,a,b)$, the following two equivalences hold:
\[
\bigl(\forall x\in\mathcal O,\ \sigma x-x\in P\bigr)
\iff
\operatorname{galoisToProduct}_e\bigl(\operatorname{galE}_e(\zeta,a,b,\sigma)\bigr)
\in I_p(D),
\]
and
\[
\bigl(\sigma\text{ is an arithmetic Frobenius at }P\text{ over }\mathbb Z\bigr)
\iff
\operatorname{galoisToProduct}_e\bigl(\operatorname{galE}_e(\zeta,a,b,\sigma)\bigr)-F_p(D)
\in I_p(D),
\]
where $D=\operatorname{hostData}_{e,q,d}$ and $\mathcal O$ is the ring of integers of $\operatorname{hostE}(\zeta,a,b)$.

<!-- lean: Formalism.LFunctionChainParameters.LHost.DirCharInjective -->
**Definition (Injectivity of the host Dirichlet-character construction).** The named proposition $\mathrm{DirCharInjective}$ asserts that for all primes $q,d$ and all $e$ satisfying $\operatorname{HostHyp}(q,d)$, the map
\[
\psi\longmapsto \operatorname{dirChar}(r_{e,q,d},\psi)
\]
from additive characters of $\mathcal E\times\mathcal A_e$ to Dirichlet characters modulo $\operatorname{hostN}(e,q,d)$ is injective.

<!-- lean: Formalism.LFunctionChainParameters.LHost.instDecidableEqHA -->
**Instance (Decidable equality on the additive $2$-primary quotient).** For every natural number $e$, equality of elements of $\mathcal A_e$ is decidable.

<!-- lean: Formalism.LFunctionChainParameters.LHost.instFintypeHA -->
**Instance (Finite type of the additive $2$-primary quotient).** For every natural number $e$, the additive group $\mathcal A_e$ is finite.
