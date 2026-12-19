---
module: "src/Formalism/SizeWindowBrackets/ChainSlopeWindows/GaloisMapComplexConjugation.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module develops the arithmetic and local-field bookkeeping for a “host” construction built from two distinct odd primes \(q,d\) and an integer \(e\ge 0\). The central objects are a modulus
\[
N_{e,q,d}=2^{e+2}qd,
\]
a reciprocity homomorphism from the unit group modulo \(N_{e,q,d}\) to a product of sign groups and a \(2\)-adic quotient group, and the resulting Dirichlet characters. The main results establish:

- existence and uniqueness of Frobenius units at each prime;
- the inertia–conductor correspondence for Dirichlet characters;
- explicit local inertia and Frobenius data for the host arithmetic data at the primes \(2,q,d\) and at unramified primes;
- surjectivity and a Kronecker reciprocity description of the host reciprocity map;
- the conductor and primitive values of the special quadratic character \(\chi_C\);
- an isomorphism of the relevant Galois group with a product of sign groups and a \(2\)-adic quotient;
- the identification of arithmetic inertia and Frobenius in a number field with the corresponding host-theoretic subgroups and cosets.

## 1. Congruence calculus and units modulo a divisor

Let \(N>0\). For a residue \(x\in\mathbb Z/N\mathbb Z\) and natural numbers \(c,k\), the image of the canonical representative \(x.\mathrm{val}\in\{0,\dots,N-1\}\) in \(\mathbb Z/c\mathbb Z\) equals \(k\) if and only if \(x.\mathrm{val}\equiv k\pmod c\). In particular, it equals \(1\) if and only if \(x.\mathrm{val}\equiv 1\pmod c\).

For a unit \(u\) modulo \(N\) and a divisor \(c\mid N\), the reduction of \(u\) modulo \(c\) equals \(1\) if and only if a representative of \(u\) is congruent to \(1\) modulo \(c\). More generally, if \(k\) is coprime to \(c\), the reduction of \(u\) modulo \(c\) equals the canonical unit represented by \(k\) if and only if a representative of \(u\) is congruent to \(k\) modulo \(c\).

For a prime \(p\), write
\[
N_p=\operatorname{ordProj}[p](N),\qquad N^p=\operatorname{ordCompl}[p](N)
\]
for the \(p\)-primary and prime-to-\(p\) parts of \(N\). The local units at \(p\) are
\[
\operatorname{localUnits}(N,p)=\{u\in(\mathbb Z/N\mathbb Z)^\times: u\equiv 1\pmod{N^p}\}.
\]
Equivalently, \(u\) lies in \(\operatorname{localUnits}(N,p)\) exactly when a representative of \(u\) is congruent to \(1\) modulo \(N^p\).

A unit \(w\) modulo \(N\) is a Frobenius unit for \(p\) exactly when
\[
w\equiv p\pmod{N^p},\qquad w\equiv 1\pmod{N_p}.
\]
If two units modulo \(N\) have congruent representatives modulo \(N\), then the units are equal.

The Chinese remainder theorem for units is used in the following form: if \(N=rs\) with \(r,s\) coprime, and if units \(x\) modulo \(r\) and \(y\) modulo \(s\) are given, then there is a unit \(u\) modulo \(N\) whose reductions modulo \(r\) and \(s\) are \(x\) and \(y\), respectively.

If \(p\) is prime, \(N=p^k m\), \(p\nmid m\), and \(m\ne 0\), then
\[
N_p=p^k,\qquad N^p=m.
\]
Also, the canonical unit modulo \(N\) represented by an integer \(m\) coprime to \(N\) reduces modulo any divisor \(c\mid N\) to the class of \(m\) modulo \(c\); in particular, the canonical unit represented by \(1\) is the identity unit.

## 2. Frobenius units and unramified primes

For \(N>0\) and a prime \(p\), there exists a unique unit \(w\) modulo \(N\) satisfying
\[
w\equiv p\pmod{N^p},\qquad w\equiv 1\pmod{N_p}.
\]
This unit is denoted the Frobenius unit \(\operatorname{frobUnit}(N,p)\). It satisfies the two displayed congruences by construction.

If \(p\nmid N\), then \(N^p=N\), so the local units at \(p\) are trivial:
\[
\operatorname{localUnits}(N,p)=\{1\},
\]
and the Frobenius unit satisfies
\[
\operatorname{frobUnit}(N,p)\equiv p\pmod N.
\]

## 3. Dirichlet characters, inertia, and coset means

Let \(E_0=(\mathbb Z/2\mathbb Z)\times(\mathbb Z/2\mathbb Z)\), and let \(H\) be a finite abelian group. Fix a modulus \(N\), a homomorphism
\[
r:(\mathbb Z/N\mathbb Z)^\times \longrightarrow \operatorname{Multiplicative}(E_0\times H),
\]
and an additive character \(\psi:E_0\times H\to\mathbb C^\times\). The Dirichlet character \(\chi_{r,\psi}\) is defined on a unit \(u\) by first applying \(r\), then applying \(\psi\):
\[
\chi_{r,\psi}(u)=\psi\bigl(\operatorname{toAdd}(r(u))\bigr).
\]
On nonunits \(x\in\mathbb Z/N\mathbb Z\), it is set to \(0\).

For the arithmetic data \(\operatorname{cftData}(q_1,d,r)\), the inertia subgroup at a prime \(p\) is the image under \(r\) of \(\operatorname{localUnits}(N,p)\). Thus
\[
x\in \operatorname{inertia}_p
\]
if and only if there is \(u\in\operatorname{localUnits}(N,p)\) such that \(\operatorname{toAdd}(r(u))=x\).

For \(N>0\) and a prime \(p\), the additive character \(\psi\) is trivial on the inertia subgroup at \(p\) if and only if the conductor of \(\chi_{r,\psi}\) divides \(N^p\). Consequently, if \(N>0\) and \(p\) is prime, triviality on the inertia subgroup at \(p\) is equivalent to
\[
p\nmid \operatorname{conductor}(\chi_{r,\psi}).
\]
This is the inertia–conductor correspondence for these characters.

For a subgroup \(I\) of \(E_0\times H\), the coset mean of \(\psi\) over a coset \(h+I\) is
\[
\operatorname{cosetMean}(I,h,\psi)
=\frac1{|I|}\sum_{x\in I}\psi(h+x).
\]
If \(\psi\) is trivial on \(I\), this mean equals \(\psi(h)\). If \(\psi\) is not trivial on \(I\), the mean is \(0\).

For the arithmetic data \(\operatorname{cftData}(q_1,d,r)\) (which packages the primes \(q_1,d\), the inertia subgroups \(\operatorname{inertia}_p\), and the Frobenius elements \(\operatorname{frob}_p=\operatorname{toAdd}(r(\operatorname{frobUnit}(N,p)))\)), the primitive-value function is defined for \(n\in\mathbb N\) by
\[
\operatorname{primVal}(n)=\prod_{p\mid n}\operatorname{cosetMean}\bigl(\operatorname{inertia}_p,v_p(n)\cdot\operatorname{frob}_p,\psi\bigr),
\]
where the product runs over prime divisors \(p\) of \(n\) and \(v_p(n)\) is the \(p\)-adic valuation of \(n\). It has the following ramified behaviour. If \(p\) is prime and \(i\ge 1\), then under triviality of \(\psi\) on the inertia subgroup at \(p\),
\[
\operatorname{primVal}(p^i)=\psi(\operatorname{frob}_p)^i,
\]
while under nontriviality one has
\[
\operatorname{primVal}(p^i)=0.
\]
Moreover, for \(N>0\) and \(n\ne 0\), the primitive value at \(n\) equals the primitive character of \(\chi_{r,\psi}\) evaluated at \(n\) modulo the conductor. For a prime \(p\) and \(i\ne 0\), the coset mean over the inertia subgroup at \(p\) at the point \(i\cdot \operatorname{frob}_p\) equals
\[
\operatorname{primitiveCharacter}_\chi(p)^i.
\]

## 4. Host arithmetic setup

Throughout the host construction one assumes the condition \(\operatorname{HostHyp}(q,d)\), which states that \(q\) and \(d\) are primes satisfying
\[
q\equiv 3\pmod 8,\qquad d\equiv 7\pmod{16},\qquad \left(\frac{-d}{q}\right)=1.
\]
In particular, \(d\equiv 7\pmod 8\) and
\[
q\ne 2,\qquad d\ne 2,\qquad q\ne d.
\]
The host modulus is
\[
\operatorname{hostN}(e,q,d)=2^{e+2}qd,
\]
and it is nonzero under \(\operatorname{HostHyp}(q,d)\).

The local parts of the host modulus are:
\[
\begin{aligned}
\operatorname{ordProj}[2](\operatorname{hostN})&=2^{e+2},
& \operatorname{ordCompl}[2](\operatorname{hostN})&=qd,\\
\operatorname{ordProj}[q](\operatorname{hostN})&=q,
& \operatorname{ordCompl}[q](\operatorname{hostN})&=2^{e+2}d,\\
\operatorname{ordProj}[d](\operatorname{hostN})&=d,
& \operatorname{ordCompl}[d](\operatorname{hostN})&=2^{e+2}q.
\end{aligned}
\]
The corresponding Jacobi-symbol evaluations are
\[
\left(\frac{2}{d}\right)=1,\qquad
\left(\frac{2}{q}\right)=-1,\qquad
\left(\frac{q}{d}\right)=1,\qquad
\left(\frac{d}{q}\right)=-1.
\]
A reciprocity-flip identity is also used: if \(\ell\equiv 3\pmod 4\) and \(m\) is odd, then
\[
\left(\frac{m}{\ell}\right)
=
\left(\frac{-\ell}{m}\right).
\]

## 5. The reciprocity map and its surjectivity

Let
\[
\operatorname{sgn}_2:(\mathbb Z^\times)\to \mathbb Z/2\mathbb Z
\]
be the sign map sending \(1\) to \(0\) and \(-1\) to \(1\). For a prime \(\ell\), let
\[
\operatorname{sQ}_\ell(x)
=
\operatorname{sgn}_2\bigl(\chi_\ell(x)\bigr),
\]
where \(\chi_\ell\) is the quadratic character on \((\mathbb Z/\ell\mathbb Z)^\times\). Thus \(\operatorname{sQ}_\ell(x)=0\) when \(x\) is a square and \(1\) when \(x\) is a nonsquare. One has \(\operatorname{sQ}_\ell(1)=0\). If \(\ell\ne 2\) is prime, then \(\operatorname{sQ}_\ell\) is surjective onto \(\mathbb Z/2\mathbb Z\); in particular, every element of \(\mathbb Z/2\mathbb Z\) is \(0\) or \(1\), and a nonsquare unit exists.

For a prime \(\ell\mid N\), the Legendre-unit homomorphism
\[
\operatorname{legU}(N,\ell):(\mathbb Z/N\mathbb Z)^\times\to (\mathbb Z^\times)
\]
is obtained by first reducing modulo \(\ell\), then applying the quadratic character. If \(u\equiv k\pmod \ell\), then
\[
\operatorname{legU}(N,\ell)(u)=\left(\frac{k}{\ell}\right).
\]

The host reciprocity map
\[
\operatorname{recMap}(e,q,d):
(\mathbb Z/\operatorname{hostN}(e,q,d)\mathbb Z)^\times
\longrightarrow \operatorname{Multiplicative}(E_0\times HA_e)
\]
is defined on a unit \(u\) by reducing \(u\) modulo \(d\), \(q\), and \(2^{e+2}\), and then forming the triple
\[
\bigl(\operatorname{sQ}_d(u\bmod d),\,
\operatorname{sQ}_q(u\bmod q)\bigr),\qquad
\operatorname{hcl}_e(u\bmod 2^{e+2}),
\]
where \(H_e=(\mathbb Z/2^{e+2}\mathbb Z)^\times/\langle -1\rangle\) is the \(2\)-adic quotient group, \(\operatorname{hcl}_e:(\mathbb Z/2^{e+2}\mathbb Z)^\times\to H_e\) is the canonical quotient map, and \(HA_e\) is \(H_e\) written additively.

More generally, if
\[
u\equiv k_d\pmod d,\qquad
u\equiv k_q\pmod q,\qquad
u\equiv k_2\pmod{2^{e+2}},
\]
with \(k_2\) coprime to \(2^{e+2}\), then the first two coordinates of \(\operatorname{recMap}(e,q,d)(u)\) are
\[
\left(\frac{k_d}{d}\right)
\quad\text{and}\quad
\left(\frac{k_q}{q}\right)
\]
encoded as \(0\) for value \(1\) and \(1\) for value \(-1\); the third coordinate is \(\operatorname{hcl}_e\) of the canonical unit represented by \(k_2\). The elementary encoding lemma says that for \(J=\pm1\),
\[
\bigl(0\text{ if }J=1\text{ else }1\bigr)=0
\iff J=1,
\]
and
\[
\bigl(0\text{ if }J=1\text{ else }1\bigr)=1
\iff J=-1.
\]

The Kronecker reciprocity theorem for the host map states that if \(m\) is coprime to \(\operatorname{hostN}(e,q,d)\) and to \(2^{e+2}\), then the first coordinate of \(\operatorname{recMap}(e,q,d)\) at the canonical unit represented by \(m\) is \(0\) or \(1\) according as
\[
\left(\frac{-d}{m}\right)=1
\quad\text{or}\quad
\left(\frac{-d}{m}\right)=-1,
\]
the second coordinate is \(0\) or \(1\) according as
\[
\left(\frac{-q}{m}\right)=1
\quad\text{or}\quad
\left(\frac{-q}{m}\right)=-1,
\]
and the third coordinate is \(\operatorname{hcl}_e\) of the canonical unit represented by \(m\).

The Chinese remainder theorem for the three coprime factors \(2^{e+2},q,d\) implies that any prescribed units modulo these three factors lift to a unit modulo \(\operatorname{hostN}(e,q,d)\). The map \(\operatorname{hcl}_e\) from units modulo \(2^{e+2}\) to \(HA_e\) is surjective, and \(\operatorname{hcl}_e(1)=0\). Therefore the host reciprocity map
\[
\operatorname{recMap}(e,q,d)
\]
is surjective under \(\operatorname{HostHyp}(q,d)\).

## 6. Local structure of the host arithmetic data

Define the host arithmetic data by
\[
\operatorname{hostData}(e,q,d)
=
\operatorname{cftData}(q,d,\operatorname{recMap}(e,q,d)).
\]
Thus its inertia subgroup at \(p\) is the image under \(\operatorname{recMap}(e,q,d)\) of \(\operatorname{localUnits}(\operatorname{hostN}(e,q,d),p)\), and its Frobenius element at \(p\) is the image of the Frobenius unit.

At a prime \(p\) coprime to \(\operatorname{hostN}(e,q,d)\), the inertia subgroup is trivial, and
\[
\operatorname{frob}_p
=
\operatorname{recMap}(e,q,d)\bigl(\operatorname{unitOfCoprime}(p)\bigr).
\]
If \(p\) is prime, \(p\ne 2,q,d\), then \(p\) is coprime to \(\operatorname{hostN}(e,q,d)\).

The local behaviour at the three ramified primes is as follows. Write \(\operatorname{sg}=((0,1),0)\) and \(\operatorname{sgc0}=((1,0),0)\) in \(E_0\times HA_e\). An element \(x\in E_0\times HA_e\) lies in the inertia subgroup at \(2\) if and only if its \(E_0\)-component is zero. The Frobenius element at \(2\) is
\[
\operatorname{frob}_2=\operatorname{sg}.
\]
An element \(x\) lies in the inertia subgroup at \(q\) if and only if
\[
x=0\quad\text{or}\quad x=\operatorname{sg}.
\]
If \(q\) is coprime to \(2^{e+2}\), the Frobenius element at \(q\) is
\[
\operatorname{frob}_q
=
\bigl((0,0),\operatorname{hcl}_e(\operatorname{unitOfCoprime}(q))\bigr).
\]
An element \(x\) lies in the inertia subgroup at \(d\) if and only if
\[
x=0\quad\text{or}\quad x=\operatorname{sgc0}.
\]
If \(d\) is coprime to \(2^{e+2}\), the Frobenius element at \(d\) is
\[
\operatorname{frob}_d
=
\bigl((0,1),\operatorname{hcl}_e(\operatorname{unitOfCoprime}(d))\bigr).
\]
Combining these statements gives the imported local condition \(\operatorname{HostLocal}\) for the host data.

The host data also satisfy the condition \(\operatorname{HostFacts}\) (primality and distinctness of \(q,d\) from \(2\) and each other, trivial inertia outside \(\{2,q,d\}\), first \(E_0\)-coordinate vanishing on inertia and Frobenius at \(2\) and \(q\), and \(\operatorname{inertia}_d=\{0,\operatorname{sgc0}\}\)). To state the balance identity, write \(\operatorname{InPhi}(g)\) for the condition that the first \(E_0\)-coordinate of \(g\in E_0\times H\) is \(0\), \(\Phi_{\mathrm{set}}=\{g\in E_0\times H:\operatorname{InPhi}(g)\}\), and \(\operatorname{partner}(t,g)=((1,1),0)+g+((0,0),t)\) for \(t\in H\). Call a prime \(p\) inert for \(D\) if \(p\notin\{2,q,d\}\) and \(\neg\operatorname{InPhi}(\operatorname{frob}_p)\). For \(N\in\mathbb N\), \(a\in\mathbb R\), \(t\in H\), \(w:E_0\times H\to\mathbb R\), and \(\ell:\operatorname{AddChar}(E_0\times H,\mathbb C)\to\mathbb C\), define
\[
\operatorname{ASK}(D,N,a,t,w)
=
\sum_{\substack{p\le N\\ p\text{ inert}}}2\log p\sum_{\substack{1\le i\le N\\ \neg\operatorname{InPhi}(i\cdot\operatorname{frob}_p)}}\max\!\left(\frac{a}{p^i}-w(\operatorname{partner}(t,i\cdot\operatorname{frob}_p)),0\right)
+
\log d\sum_{i=1}^{N}\sum_{\substack{g-\,i\cdot\operatorname{frob}_d\in\operatorname{inertia}_d\\ \neg\operatorname{InPhi}(g)}}\max\!\left(\frac{a}{d^i}-w(\operatorname{partner}(t,g)),0\right),
\]
\[
\operatorname{MAIN}(\ell,a,w)
=
a\left(\log a-1-\gamma+\ell(\chi_C)-\frac{1}{|\Phi_{\mathrm{set}}|}\sum_{\rho\in\Phi_{\mathrm{set}}}\log w(\rho)\right),
\]
where \(\gamma\) is the Euler–Mascheroni constant, and
\[
\operatorname{De}(D,\ell,a,t,w)
=
\frac{1}{|\Phi_{\mathrm{set}}|}\sum_{\neg\operatorname{InPhi}(g)}\sum_{\psi}\overline{\psi(g)}\,w(\operatorname{partner}(t,g))\,G_\psi\!\left(\frac{a}{w(\operatorname{partner}(t,g))}\right),
\]
where \(\Lambda\) is the von Mangoldt function, \(\gamma\) is the Euler–Mascheroni constant, \(G_0(y) = G_z(y) = \sum_{1\le n\le y}\Lambda(n)(y/n-1) - y\log y + (1+\gamma)y\), and for \(\psi\ne 0\), \(G_\psi(y)=\sum_{1\le n\le y}\Lambda(n)\operatorname{primVal}(n)(y/n-1)+y\,\ell(\psi)\). Then the balance identity
\[
\operatorname{ASK}(\operatorname{hostData},N,a,t,w)
-
\operatorname{MAIN}(\ell,a,w)
=
\operatorname{De}(\operatorname{hostData},\ell,a,t,w)
\]
holds under the stated positivity assumptions \(0<a\), \(w(\rho)>0\) for all \(\rho\in\Phi_{\mathrm{set}}\), and \(a/w(\rho)\le N\) for all \(\rho\in\Phi_{\mathrm{set}}\).

## 7. The special character \(\chi_C\) and its conductor

The additive character
\[
\chi_C:E_0\times H\to \mathbb C^\times
\]
is defined by
\[
\chi_C(g)=
\begin{cases}
1,& g_{0,1}=0,\\
-1,& g_{0,1}\ne 0,
\end{cases}
\]
where \(g_{0,1}\) is the first coordinate of the \(E_0\)-component of \(g\).

For the host data, \(\chi_C\) is trivial on the inertia subgroup at \(2\) and on the inertia subgroup at \(q\). It is not trivial on the inertia subgroup at \(d\).

For \(d>1\), the Jacobi symbol satisfies
\[
\left(\frac{d}{d}\right)=0.
\]
For a prime \(p\) and a natural number \(i\) with \(i\ne 0\) (equivalently, a positive natural number \(i\)), the coset mean of \(\chi_C\) over the inertia subgroup at \(p\), evaluated at \(i\cdot\operatorname{frob}_p\), is
\[
\operatorname{cosetMean}\bigl(\operatorname{inertia}_p,
i\cdot\operatorname{frob}_p,\chi_C\bigr)
=
\left(\left(\frac{p}{d}\right)^i\right)_{\mathbb C},
\]
where the exponent is the natural-number exponent and the resulting integer is viewed as a complex number.

The imported conductor condition \(\operatorname{ChConductor}\) holds for the host character \(\chi_C\). Concretely, the conductor of \(\chi_{r,\chi_C}\), where \(r=\operatorname{recMap}(e,q,d)\), is \(d\). Moreover, for every nonzero \(n\), the primitive value of the host arithmetic data at \(n\) agrees with the primitive character of \(\chi_{r,\chi_C}\), equivalently with the Jacobi symbol \((n/d)\) after reduction modulo \(d\).

Finally, for fixed host data, the map
\[
\psi\longmapsto \chi_{\operatorname{recMap}(e,q,d),\psi}
\]
is injective: if two additive characters give the same Dirichlet character, then the additive characters are equal. This follows from surjectivity of the host reciprocity map.

## 8. The Galois-to-product map

Let \(GG_e=(\mathbb Z^\times\times\mathbb Z^\times)\times H_e\). There is a homomorphism
\[
\operatorname{galoisToProduct}_e:
GG_e\longrightarrow E_0\times HA_e
\]
from \(GG_e\) to the product group, written additively on the target. It satisfies
\[
\operatorname{galoisToProduct}_e(gg')
=
\operatorname{galoisToProduct}_e(g)
+
\operatorname{galoisToProduct}_e(g'),
\]
and
\[
\operatorname{galoisToProduct}_e(1)=0.
\]
It is injective, and in fact it is an isomorphism onto \(E_0\times HA_e\).

On an element \(g=((a,b),t)\in GG_e\), where \(a,b\in(\mathbb Z^\times)\) are sign units and \(t\) is in the \(2\)-adic quotient, the map is given by
\[
\operatorname{galoisToProduct}_e(g)
=
\Bigl(\bigl(
\operatorname{sgn}_2(b),\,
\operatorname{sgn}_2(a)
\bigr),\,
\operatorname{ofMul}(t)\Bigr).
\]
Thus the first coordinate records the sign of the second sign component, and the second coordinate records the sign of the first sign component.

The sign map \(\operatorname{sgn}_2\) is injective on \((\mathbb Z^\times)\) and surjective onto \(\mathbb Z/2\mathbb Z\). The zero condition
\[
\operatorname{sgn}_2(s)=0
\]
is equivalent to \(s=1\). Consequently, the \(E_0\)-component \((\operatorname{sgn}_2(b),\operatorname{sgn}_2(a))\) of \(\operatorname{galoisToProduct}_e(g)\) is \((0,0)\) if and only if the sign-pair component \((a,b)\) of \(g\) is \((1,1)\).

The map sends the special sign element \(\operatorname{sg}_e=((-1,1),1)\in GG_e\) to \(\operatorname{sg}=((0,1),0)\), and sends the element \(((1,-1),1)\) to \(\operatorname{sgc0}=((1,0),0)\).

For a number field \(L\) and elements \(\zeta,a,b\in L\), the condition \(\operatorname{IsLayer}(n,q,d,\zeta,a,b)\) states that \(\zeta\) is a primitive \(2^n\)-th root of unity, \(a^2=-q\), \(b^2=-d\), and \(L=\mathbb Q(\zeta,a,b)\). Write \(E_{\zeta,a,b}=\mathbb Q(a,b,\zeta+\zeta^{-1})\subseteq L\). For \(\sigma\in\operatorname{Gal}(E_{\zeta,a,b}/\mathbb Q)\), define \(\operatorname{galE}_{e,\zeta,a,b}(\sigma)\in GG_e\) to have sign components \((\operatorname{sgn}(\sigma,a),\operatorname{sgn}(\sigma,b))\) (where \(\operatorname{sgn}(\sigma,x)=\pm 1\) according as \(\sigma(x)=\pm x\)) and \(H_e\)-component \(\operatorname{hcl}_e(u)\) for a unit \(u\in(\mathbb Z/2^{e+2}\mathbb Z)^\times\) satisfying \(\sigma(\zeta+\zeta^{-1})=\zeta^u+\zeta^{-u}\) (or \(1\) if none exists). If \(\operatorname{HostHyp}(q,d)\) and \(\operatorname{IsLayer}(e+2,q,d,\zeta,a,b)\) hold, and \(\sigma,\tau\) are automorphisms of \(E_{\zeta,a,b}\), then the map \(\operatorname{galE}_{e,\zeta,a,b}\) is multiplicative:
\[
\operatorname{galE}_{e,\zeta,a,b}(\sigma\tau)
=
\operatorname{galE}_{e,\zeta,a,b}(\sigma)
\,
\operatorname{galE}_{e,\zeta,a,b}(\tau),
\]
and
\[
\operatorname{galE}_{e,\zeta,a,b}(1)=1.
\]
Moreover, first applying \(\operatorname{galE}_{e,\zeta,a,b}\), then \(\operatorname{galoisToProduct}_e\), converts the inverse product into a difference:
\[
\operatorname{galoisToProduct}_e
\bigl(
\operatorname{galE}_{e,\zeta,a,b}(\sigma\tau^{-1})
\bigr)
=
\operatorname{galoisToProduct}_e
\bigl(
\operatorname{galE}_{e,\zeta,a,b}(\sigma)
\bigr)
-
\operatorname{galoisToProduct}_e
\bigl(
\operatorname{galE}_{e,\zeta,a,b}(\tau)
\bigr).
\]

## 9. Field interpretation of inertia and Frobenius

Assume \(\operatorname{HostHyp}(q,d)\) and \(\operatorname{IsLayer}(e+2,q,d,\zeta,a,b)\). Let \(p\) be prime, let \(P\) be a prime ideal over \(p\) in the ring of integers of \(E_{\zeta,a,b}\), and let \(\sigma\) be a Galois automorphism.

The field-theoretic inertia condition
\[
\sigma x-x\in P
\quad\text{for all integral }x
\]
is equivalent to
\[
\operatorname{galoisToProduct}_e
\bigl(
\operatorname{galE}_{e,\zeta,a,b}(\sigma)
\bigr)
\in
\operatorname{inertia}_p(\operatorname{hostData}(e,q,d)).
\]
Thus arithmetic inertia is exactly the preimage of the host inertia subgroup under the composition “first \(\operatorname{galE}\), then \(\operatorname{galoisToProduct}\)”.

For Frobenius, recall that \(\sigma\) is an *arithmetic Frobenius at \(P\)* if \(\sigma(x)-x^p\in P\) for every integral element \(x\in\mathcal O_{E_{\zeta,a,b}}\). Suppose \(\sigma_0\) is an arithmetic Frobenius at \(P\), and suppose
\[
\operatorname{galoisToProduct}_e
\bigl(
\operatorname{galE}_{e,\zeta,a,b}(\sigma_0)
\bigr)
-
\operatorname{frob}_p(\operatorname{hostData}(e,q,d))
\]
lies in the host inertia subgroup at \(p\). Then for every automorphism \(\sigma\), \(\sigma\) is arithmetic Frobenius at \(P\) if and only if
\[
\operatorname{galoisToProduct}_e
\bigl(
\operatorname{galE}_{e,\zeta,a,b}(\sigma)
\bigr)
-
\operatorname{frob}_p(\operatorname{hostData}(e,q,d))
\]
lies in that same host inertia subgroup.

For an odd prime \(p\), a prime ideal \(P\) over \(p\), there exists an arithmetic Frobenius \(\sigma_0\) at \(P\) with prescribed \(2\)-adic component and Jacobi-symbol signs. More precisely, for every \(p\) coprime to \(2^{e+2}\), the second component of \(\operatorname{galE}_{e,\zeta,a,b}(\sigma_0)\) is
\[
\operatorname{hcl}_e(\operatorname{unitOfCoprime}(p)).
\]
If \(p\ne q\), the first sign component of \(\operatorname{galE}_{e,\zeta,a,b}(\sigma_0)\) is
\[
\left(\frac{-q}{p}\right),
\]
and if \(p\ne d\), the second sign component is
\[
\left(\frac{-d}{p}\right).
\]
For \(p=2\), there exists an arithmetic Frobenius \(\sigma_0\) at any prime ideal over \(2\) whose sign-pair component \(\operatorname{galE}_{e,\zeta,a,b}(\sigma_0).1\) is \((-1,1)\).

Combining these facts gives the imported condition \(\operatorname{HostDataField}\). Explicitly, for every prime \(p\), prime ideal \(P\) over \(p\), and automorphism \(\sigma\), the field inertia condition is equivalent to membership of the Galois image in the host inertia subgroup, and the arithmetic-Frobenius condition is equivalent to membership of the Galois image minus the host Frobenius element in the host inertia subgroup.
