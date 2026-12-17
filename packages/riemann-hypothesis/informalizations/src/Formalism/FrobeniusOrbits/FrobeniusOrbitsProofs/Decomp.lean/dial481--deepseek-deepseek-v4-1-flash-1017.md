---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/Decomp.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

## Overview

The module proves a decomposition theorem for Frobenius orbits in a two-adic cyclotomic layer. The main results are the decomposition statement for prime-ideal stabilizers, its conjugation companion, and their conjunction. The central idea is to reduce the study of stabilizers of primes over $2$, over an odd prime $q$, and over an odd prime $d$ to three computable pieces: the action of arithmetic Frobenius on the finite residue field, the inertia subgroup acting trivially on that residue field, and the signs of the automorphism on the two quadratic radicals $\sqrt{-q}$ and $\sqrt{-d}$. The cyclotomic part is recorded by a class in the quotient of the units modulo $2^{e+2}$ by $\{\pm1\}$. The technical heart is that inertia has trivial cyclotomic component, while arithmetic Frobenius contributes the prescribed cyclotomic unit and fixed quadratic signs.

## 1. Setting and notation

Let $M$ be a number field with ring of integers $\mathcal O_M$. If $\mathfrak Q$ is a prime ideal of $\mathcal O_M$ lying over a rational prime $p$, the arithmetic Frobenius at $\mathfrak Q$ is the automorphism $F$ of $M$ over $\mathbb Q$ that stabilizes $\mathfrak Q$ and acts on the residue field $\mathcal O_M/\mathfrak Q$ by $x\mapsto x^p$. Equivalently, for every $x\in\mathcal O_M$,

$$
F(x)-x^p\in \mathfrak Q.
$$

The stabilizer of an ideal $I$ under a group action is the subgroup of elements $g$ with $gI=I$.

Let $L$ be a number field, let $\zeta,a,b\in L$, and let $e$ be a natural number. Let $E_0(a,b)=\mathbb Q(a,b)$ and $F_1(\zeta)=\mathbb Q(\zeta+\zeta^{-1})$. The host field is the Lean intermediate field `hostE ζ a b`, defined as their compositum

$$
\operatorname{hostE}(\zeta,a,b)=E_0(a,b)\sqcup F_1(\zeta)=\mathbb Q(a,b,\zeta+\zeta^{-1}).
$$

We write $H=\operatorname{hostE}(\zeta,a,b)$. In the layer applications $H$ contains $a$, $b$, and $\theta=\zeta+\zeta^{-1}$. We write $\alpha$ for `aE ζ a b` and $\beta$ for `bE ζ a b`; these are the images of $a$ and $b$ in $H$.

The layer condition `IsLayer (e+2) q d ζ a b` says that $\zeta$ is a primitive $2^{e+2}$-th root of unity,

$$
a^2=-q,\qquad b^2=-d,\qquad L=\mathbb Q(\zeta,a,b).
$$

The odd-prime hypothesis `HypOdd q d` says that $q$ and $d$ are odd primes with $q\ne d$. The main decomposition theorem uses the stronger hypothesis `HostHyp q d`: $q$ and $d$ are primes with $q\equiv3\pmod8$, $d\equiv7\pmod{16}$, and Jacobi symbol $\left(\frac{-d}{q}\right)=1$.

Let

$$
U_e=\left((\mathbb Z/2^{e+2}\mathbb Z)^\times\right)/\{\pm1\}.
$$

The quotient is the Lean type `HGrp e`; let `hcl e` be the quotient map from the unit group to $U_e$, and write $\operatorname{cl}_e$ for this map. Thus $\operatorname{cl}_e(1)=1$ and $\operatorname{cl}_e(-1)=1$. The full Galois invariant group is

$$
\mathcal G_e=\{\pm1\}\times\{\pm1\}\times U_e.
$$

For an automorphism $\sigma$ of $H$ over $\mathbb Q$, the Lean invariant is `galE e ζ a b σ`; we write

$$
\Phi_e(\sigma)=(\varepsilon_a(\sigma),\varepsilon_b(\sigma),\eta_e(\sigma))
$$

for this triple, where $\varepsilon_a(\sigma)\in\{\pm1\}$ is determined by $\sigma(\alpha)=\varepsilon_a(\sigma)\alpha$, and similarly $\sigma(\beta)=\varepsilon_b(\sigma)\beta$. The cyclotomic component $\eta_e(\sigma)\in U_e$ is the class of a unit $u$ satisfying

$$
\sigma(\theta)=\zeta^u+\zeta^{-u},
$$

when such a unit exists; otherwise it is the identity class. The class is well-defined modulo $\pm1$ because $u$ and $-u$ give the same element of $U_e$.

Let `cc e` be the element $c_e=(-1,-1,1)\in\mathcal G_e$. Let $\chi_e:\mathcal G_e\to\{\pm1\}$ be the projection onto the second sign coordinate, $\chi_e(\varepsilon_a,\varepsilon_b,\eta)=\varepsilon_b$ (so $\chi_e(c_e)=-1$), and let `Psi e` be its kernel $\Psi_e=\{g\in\mathcal G_e:\varepsilon_b(g)=1\}$.

## 2. Frobenius on residue fields and the inertia decomposition

<!-- lean: Formalism.FrobeniusOrbits.Decomp.frob_pow_mk -->
**Lemma 1.** Let $M$ be a number field, let $p$ be a natural number, and let $\mathfrak Q$ be an ideal of $\mathcal O_M$ lying over $(p)$. Let $F$ be arithmetic Frobenius at $\mathfrak Q$. For every $k\ge0$ and every $x\in\mathcal O_M$,

$$
\operatorname{red}_{\mathfrak Q}(F^k(x))=\operatorname{red}_{\mathfrak Q}(x)^{p^k},
$$

where $\operatorname{red}_{\mathfrak Q}$ is reduction modulo $\mathfrak Q$.

*Proof.* For $k=0$ this is clear. For the induction step, the Frobenius property gives

$$
\operatorname{red}_{\mathfrak Q}(F(y))=\operatorname{red}_{\mathfrak Q}(y)^p
$$

for all $y$. Applying this to $y=F^k(x)$, using multiplicativity of reduction, and using the induction hypothesis gives the claim. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.stab_frob_pow -->
**Lemma 2.** Let $p$ be a prime, let $\mathfrak Q$ be a prime ideal of $\mathcal O_M$ lying over $p$, and let $F$ be arithmetic Frobenius at $\mathfrak Q$. If $\sigma$ stabilizes $\mathfrak Q$, then there exists $k\ge0$ such that

$$
\sigma(x)-F^k(x)\in \mathfrak Q
$$

for every $x\in\mathcal O_M$.

*Proof.* Because $p$ is prime and $\mathfrak Q$ lies over $p$, the residue field $\mathcal O_M/\mathfrak Q$ is a finite field of characteristic $p$. Since $\sigma$ stabilizes $\mathfrak Q$, it induces an automorphism $\overline\sigma$ of this finite field over $\mathbb F_p$. Every automorphism of a finite field over $\mathbb F_p$ is a power of the Frobenius automorphism, so for some $k\ge0$,

$$
\overline\sigma(y)=y^{p^k}
$$

for all $y$ in the residue field. Taking $y=\operatorname{red}_{\mathfrak Q}(x)$ and using Lemma 1 gives $\operatorname{red}_{\mathfrak Q}(\sigma(x))=\operatorname{red}_{\mathfrak Q}(F^k(x))$, hence $\sigma(x)-F^k(x)\in\mathfrak Q$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.stab_eq_inertia_mul -->
**Proposition 3.** Let $p$ be a prime, let $\mathfrak Q$ be a prime ideal of $\mathcal O_M$ lying over $p$, and let $F$ be arithmetic Frobenius at $\mathfrak Q$. If $\sigma$ stabilizes $\mathfrak Q$, then there exist $k\ge0$ and an automorphism $\rho$ of $M$ over $\mathbb Q$ such that

$$
\rho(x)-x\in\mathfrak Q\quad\text{for all }x\in\mathcal O_M,
$$

and

$$
\sigma=\rho\circ F^k,
$$

where $F^k$ is applied first and then $\rho$.

*Proof.* By Lemma 2 choose $k$ with $\sigma(x)-F^k(x)\in\mathfrak Q$ for all $x$. Define $\rho=\sigma\circ(F^k)^{-1}$, so $(F^k)^{-1}$ is applied first and then $\sigma$. Then for every $x$,

$$
\rho(x)-x=\sigma((F^k)^{-1}(x))-(F^k)((F^k)^{-1}(x))\in\mathfrak Q.
$$

Also $\sigma=\rho\circ F^k$. $\square$

## 3. Stabilizers and restriction to the host field

<!-- lean: Formalism.FrobeniusOrbits.Decomp.mem_stab_of -->
**Lemma 4.** Let a group $G$ act on a commutative ring $S$, and let $I$ be an ideal of $S$. If $g\in G$ satisfies

$$
g z\in I \iff z\in I
$$

for every $z\in S$, then $g$ stabilizes $I$.

*Proof.* It suffices to show $gI=I$. For $z\in S$,

$$
z\in gI \iff g^{-1}z\in I.
$$

Using the hypothesis with $g^{-1}z$, we have $g(g^{-1}z)=z\in I$ if and only if $g^{-1}z\in I$. Hence $z\in gI$ if and only if $z\in I$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.smul_mem_iff_of_stab -->
**Lemma 5.** Let a group $G$ act on a commutative ring $S$, and let $I$ be an ideal of $S$. If $g$ stabilizes $I$, then

$$
g z\in I \iff z\in I
$$

for every $z\in S$.

*Proof.* Since $gI=I$, we have $g z\in I$ if and only if $g z\in gI$, which is equivalent to $z\in I$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.restrict_smul -->
**Lemma 6.** Let $H$ be the host field inside a number field $L$. Let $\sigma$ be an automorphism of $H$ over $\mathbb Q$, and let $\tau$ be an automorphism of $L$ over $\mathbb Q$. Suppose that for every $y\in H$,

$$
\tau(y)=\sigma(y)
$$

inside $L$, where $y\in H\subseteq L$ and $\sigma(y)\in H\subseteq L$. Then for every $x\in\mathcal O_H$,

$$
\operatorname{algmap}_{H,L}(\sigma\bullet x)=\tau\bullet\operatorname{algmap}_{H,L}(x),
$$

where $\operatorname{algmap}_{H,L}$ is the natural inclusion of rings of integers and $\bullet$ denotes the induced action on integral elements.

*Proof.* Both sides are elements of $\mathcal O_L$. It is enough to check equality in $L$. Under the embedding, the left side is the image in $L$ of $\sigma(x)$, and the right side is $\tau(x)$, and these agree by the extension hypothesis. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.mem_P_iff -->
**Lemma 7.** Let $\mathfrak P$ be an ideal of $\mathcal O_H$, let $\mathfrak Q$ be an ideal of $\mathcal O_L$ lying over $\mathfrak P$, and let $x\in\mathcal O_H$. Then

$$
x\in\mathfrak P \iff \operatorname{algmap}_{H,L}(x)\in\mathfrak Q.
$$

*Proof.* Lying over means $\mathfrak P=\mathfrak Q\cap\mathcal O_H$, equivalently $\mathfrak P$ is the inverse image of $\mathfrak Q$ under the inclusion map. This is exactly the stated equivalence. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.stab_restrict -->
**Lemma 8.** Let $\mathfrak P$ be an ideal of $\mathcal O_H$, and let $\mathfrak Q$ be an ideal of $\mathcal O_L$ lying over $\mathfrak P$. Let $\sigma$ be an automorphism of $H$ over $\mathbb Q$, and let $\tau$ be an automorphism of $L$ over $\mathbb Q$ extending $\sigma$. If $\tau$ stabilizes $\mathfrak Q$, then $\sigma$ stabilizes $\mathfrak P$.

*Proof.* Let $x\in\mathcal O_H$. By Lemma 7, $\sigma\bullet x\in\mathfrak P$ if and only if $\operatorname{algmap}(\sigma\bullet x)\in\mathfrak Q$. By Lemma 6 this image is $\tau\bullet\operatorname{algmap}(x)$. Since $\tau$ stabilizes $\mathfrak Q$, Lemma 5 gives that this is equivalent to $\operatorname{algmap}(x)\in\mathfrak Q$, which by Lemma 7 is equivalent to $x\in\mathfrak P$. Thus $\sigma\bullet x\in\mathfrak P$ if and only if $x\in\mathfrak P$ for all $x$, and Lemma 4 gives that $\sigma$ stabilizes $\mathfrak P$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.frob_restrict -->
**Lemma 9.** Let $p$ be a natural number, let $\mathfrak Q$ be an ideal of $\mathcal O_L$ lying over $p$, and let $\mathfrak P$ be an ideal of $\mathcal O_H$ such that $\mathfrak Q$ lies over $\mathfrak P$ and $\mathfrak P$ lies over $p$. Let $\sigma$ be an automorphism of $H$ over $\mathbb Q$, and let $\tau$ be an automorphism of $L$ over $\mathbb Q$ extending $\sigma$. If $\tau$ is arithmetic Frobenius at $\mathfrak Q$, then $\sigma$ is arithmetic Frobenius at $\mathfrak P$.

*Proof.* Let $x\in\mathcal O_H$. Since $\tau$ is arithmetic Frobenius at $\mathfrak Q$,

$$
\tau(\operatorname{algmap}(x))-\operatorname{algmap}(x)^p\in\mathfrak Q.
$$

By Lemma 6, $\operatorname{algmap}(\sigma\bullet x)=\tau\bullet\operatorname{algmap}(x)$, and $\operatorname{algmap}(x^p)=\operatorname{algmap}(x)^p$. Hence

$$
\operatorname{algmap}(\sigma\bullet x-x^p)\in\mathfrak Q.
$$

By Lemma 7, $\sigma\bullet x-x^p\in\mathfrak P$. Thus $\sigma$ is arithmetic Frobenius at $\mathfrak P$. $\square$

## 4. Cyclotomic unit classes and quadratic radicals

<!-- lean: Formalism.FrobeniusOrbits.Decomp.hcl_at_one -->
**Lemma 10.** For every $e$, $\operatorname{cl}_e(1)=1$ in $U_e$.

*Proof.* The quotient map sends the identity unit to the identity class. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.hcl_neg_one' -->
**Lemma 11.** For every $e$, $\operatorname{cl}_e(-1)=1$ in $U_e$.

*Proof.* In the quotient by the subgroup generated by $-1$, the class of $-1$ is trivial. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.aE_sq_eq_neg_q -->
**Lemma 12.** Assume the layer condition for $e+2,q,d,\zeta,a,b$. In the host field, the image $\alpha$ of $a$ satisfies

$$
\alpha^2=-q.
$$

*Proof.* The layer condition includes $a^2=-q$ in $L$. Since $\alpha$ is the image of $a$ in $H$, the same relation holds in $H$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.bE_sq' -->
**Lemma 13.** Assume the layer condition for $e+2,q,d,\zeta,a,b$. In the host field, the image $\beta$ of $b$ satisfies

$$
\beta^2=-d.
$$

*Proof.* The layer condition includes $b^2=-d$ in $L$, and $\beta$ is the image of $b$ in $H$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.omega_integral -->
**Lemma 14.** Let $F$ be a number field, let $r$ be a natural number with $r\equiv3\pmod4$, and let $X\in F$ satisfy $X^2=-r$. Then

$$
\omega=\frac{1+X}{2}
$$

is integral over $\mathbb Z$.

*Proof.* Write $r+1=4m$ with $m\in\mathbb Z$. A direct computation using $X^2=-r$ gives

$$
\omega^2-\omega+m=0.
$$

Thus $\omega$ is a root of the monic polynomial $T^2-T+m\in\mathbb Z[T]$, so it is integral over $\mathbb Z$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.two_mem -->
**Lemma 15.** Let $M$ be a number field and let $\mathfrak P$ be an ideal of $\mathcal O_M$ lying over $2$. Then $2\in\mathfrak P$.

*Proof.* Lying over $2$ means that $\mathfrak P\cap\mathbb Z=(2)$. Hence $2\in\mathfrak P$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.stab_two_sgn -->
**Lemma 16.** Assume the odd-prime hypothesis, $d\equiv7\pmod{16}$, and the layer condition for $e+2,q,d,\zeta,a,b$. Let $\mathfrak P$ be a prime ideal of $\mathcal O_H$ lying over $2$. If $\sigma$ stabilizes $\mathfrak P$, then

$$
\varepsilon_b(\sigma)=1.
$$

That is, $\sigma(\beta)=\beta$.

*Proof.* Since $d\equiv7\pmod{16}$, we have $d\equiv3\pmod4$ and $d+1=8m$ for some integer $m$. By Lemma 13, $\beta^2=-d$. By Lemma 14 applied to $r=d$ and $X=\beta$, the element

$$
\omega=\frac{1+\beta}{2}
$$

is integral over $\mathbb Z$, hence lies in $\mathcal O_H$.

Suppose for contradiction that $\sigma(\beta)\ne\beta$. Since $\sigma$ fixes $\beta^2$, we have $(\sigma(\beta))^2=\beta^2$, so

$$
(\sigma(\beta)-\beta)(\sigma(\beta)+\beta)=0.
$$

As $\sigma(\beta)\ne\beta$, we get $\sigma(\beta)=-\beta$. Hence $\sigma(\omega)=1-\omega$. Also

$$
\omega(1-\omega)=\frac{1-\beta^2}{4}=\frac{1+d}{4}=2m.
$$

Because $\mathfrak P$ lies over $2$, Lemma 15 gives $2\in\mathfrak P$, so $\omega(1-\omega)\in\mathfrak P$. Since $\mathfrak P$ is prime, either $\omega\in\mathfrak P$ or $1-\omega\in\mathfrak P$.

If $\omega\in\mathfrak P$, then applying $\sigma$ and using that $\sigma$ stabilizes $\mathfrak P$ gives

$$
1-\omega=\sigma(\omega)\in\mathfrak P.
$$

If $1-\omega\in\mathfrak P$, then applying $\sigma$ and using that $\sigma$ stabilizes $\mathfrak P$ gives

$$
\omega=\sigma(1-\omega)=1-\sigma(\omega)=1-(1-\omega)\in\mathfrak P,
$$

where the middle equality uses $\sigma(\omega)=1-\omega$. Thus in either case both $\omega$ and $1-\omega$ lie in $\mathfrak P$, hence $1=\omega+(1-\omega)\in\mathfrak P$, contradicting that $\mathfrak P$ is a proper prime ideal. Therefore $\sigma(\beta)=\beta$, so $\varepsilon_b(\sigma)=1$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Decomp.hPart_inertia -->
**Lemma 17.** Assume the odd-prime hypothesis and the layer condition for $e+2,q,d,\zeta,a,b$. Let $p$ be an odd prime, let $\mathfrak Q$ be a prime ideal of $\mathcal O_L$ lying over $p$, and let $\mathfrak P$ be an ideal of $\mathcal O_H$ such that $\mathfrak Q$ lies over $\mathfrak P$. Let $\rho$ be an automorphism of $H$ over $\mathbb Q$ satisfying

$$
\rho(x)-x\in\mathfrak P
$$

for every $x\in\mathcal O_H$. Then the cyclotomic component of $\rho$ is trivial:

$$
\eta_e(\rho)=1.
$$

*Proof.* Let $\theta=\zeta+\zeta^{-1}$. Since $\zeta$ is a primitive $2^{e+2}$-th root of unity, $\theta$ is integral and belongs to $H$. Also $\zeta$ belongs to $L$ and is integral, so it defines an element $z$ of $\mathcal O_L/\mathfrak Q$. Let $N=2^{e+2}$.

The hypothesis $\rho(x)-x\in\mathfrak P$ for all $x\in\mathcal O_H$, together with Lemma 7, implies that $\rho$ fixes $\theta$ modulo $\mathfrak Q$. If $\eta_e(\rho)$ is represented by a unit $u$, choose an integer $n$ representing $u$. Then the congruence

$$
\rho(\theta)\equiv\theta\pmod{\mathfrak Q}
$$

becomes

$$
z^n+z^{-n}=z+z^{-1}
$$

in the residue field.

Because $p$ is odd, $2\notin\mathfrak Q$. Since $\zeta^{N/2}=-1$, if $z^{N/2}=1$ then $2\in\mathfrak Q$, a contradiction. Hence $z$ has order exactly $N$ in the residue field. Rearranging the displayed equation and using $z^N=1$ gives

$$
(z^{n+1}-1)(z^{n+N-1}-1)=0.
$$

Since $z$ has order $N$, either $n\equiv-1\pmod N$ or $n\equiv1\pmod N$. Thus $u$ is congruent to $1$ or $-1$ modulo $N$, so its class in $U_e$ is trivial. If the cyclotomic component was defined as the identity because no such unit exists, it is already trivial. Hence $\eta_e(\rho)=1$. $\square$

## 5. The main decomposition theorems

<!-- lean: Formalism.FrobeniusOrbits.hostDecomp -->
**Theorem 18.** The predicate `HostDecomp` holds. Assume `HostHyp q d`. Let $L$ be a number field and let $\zeta,a,b\in L$ satisfy the layer condition for $e+2,q,d,\zeta,a,b$. Let $u_q,u_d\in(\mathbb Z/2^{e+2}\mathbb Z)^\times$ satisfy

$$
u_q\equiv q,\qquad u_d\equiv d \pmod{2^{e+2}}.
$$

For every automorphism $\sigma$ of the host field $H=E_0(a,b)\sqcup F_1(\zeta)$ over $\mathbb Q$, the following three equivalences hold.

1. For every prime ideal $\mathfrak P$ of $\mathcal O_H$ lying over $2$,

$$
\sigma \text{ stabilizes } \mathfrak P \iff \Phi_e(\sigma)\in\Psi_e.
$$

2. For every prime ideal $\mathfrak P$ of $\mathcal O_H$ lying over $q$,

$$
\sigma \text{ stabilizes } \mathfrak P
\iff
\Bigl(\varepsilon_b(\sigma)=1\ \text{and there exists }k\ge0\text{ with }\eta_e(\sigma)=\operatorname{cl}_e(u_q)^k\Bigr).
$$

3. For every prime ideal $\mathfrak P$ of $\mathcal O_H$ lying over $d$,

$$
\sigma \text{ stabilizes } \mathfrak P
\iff
\Bigl(\text{there exists }k\ge0\text{ such that }\varepsilon_a(\sigma)=(-1)^k
\text{ and }\eta_e(\sigma)=\operatorname{cl}_e(u_d)^k\Bigr).
$$

*Proof.* In each of the three cases, choose a prime ideal $\mathfrak Q$ of $\mathcal O_L$ lying over $\mathfrak P$.

For primes over $2$, the forward direction stays on $H$: Lemma 16 shows that stabilization of $\mathfrak P$ forces $\varepsilon_b(\sigma)=1$, which is exactly membership in $\Psi_e$. Conversely, if $\Phi_e(\sigma)\in\Psi_e$, one lifts $\sigma$ to an automorphism $\tau$ of $L$ over $\mathbb Q$, uses the layer decomposition at $2$ to deduce that $\tau$ stabilizes $\mathfrak Q$, and applies Lemma 8 to descend stabilization to $\mathfrak P$.

For primes over $q$, choose an arithmetic Frobenius $F\in\operatorname{Gal}(L/\mathbb Q)$ at $\mathfrak Q$ and restrict $F$ to an automorphism $\sigma_F$ of $H$; by Lemma 9, $\sigma_F$ is arithmetic Frobenius at $\mathfrak P$. The odd-prime Frobenius calculations on $L$ (using $\left(\frac{-d}{q}\right)=1$ from `HostHyp q d`) show that $\sigma_F$ has cyclotomic component $\operatorname{cl}_e(u_q)$ and sign $1$ on $\beta$. In the forward direction, staying on $H$, Proposition 3 writes a stabilizer $\sigma$ of $\mathfrak P$ as $\rho\circ \sigma_F^k$, with $\sigma_F^k$ applied first and then $\rho$, where $\rho$ is inertial at $\mathfrak P$. Lemma 17 gives $\eta_e(\rho)=1$, and the odd inertia calculation on $H$ gives $\varepsilon_b(\rho)=1$. Hence $\varepsilon_b(\sigma)=1$ and $\eta_e(\sigma)=\operatorname{cl}_e(u_q)^k$. Conversely, given these conditions, one constructs the required inertial automorphism $\iota$ in the explicit Galois group of $L$ at $\mathfrak Q$, multiplies it by $F^k$ (which stabilizes $\mathfrak Q$), restricts $\iota\circ F^k$ to an automorphism $\sigma'$ of $H$, and uses injectivity of $\Phi_e$ to identify $\sigma'=\sigma$; Lemma 8 then gives stabilization of $\mathfrak P$.

For primes over $d$, the argument is analogous. Choose an arithmetic Frobenius $F\in\operatorname{Gal}(L/\mathbb Q)$ at $\mathfrak Q$ and restrict it to an arithmetic Frobenius $\sigma_F$ at $\mathfrak P$ on $H$ via Lemma 9. The reciprocity consequence of `HostHyp q d` fixes the sign of $F$ on $\alpha$, giving $\varepsilon_a(\sigma_F)=-1$ and cyclotomic component $\operatorname{cl}_e(u_d)$. In the forward direction, Proposition 3 on $H$ writes $\sigma=\rho\circ\sigma_F^k$ with $\rho$ inertial at $\mathfrak P$; Lemma 17 gives $\eta_e(\rho)=1$ and the odd inertia calculation gives $\varepsilon_a(\rho)=1$, yielding $\varepsilon_a(\sigma)=(-1)^k$ and $\eta_e(\sigma)=\operatorname{cl}_e(u_d)^k$. Conversely, one constructs an inertial automorphism $\iota\in\operatorname{Gal}(L/\mathbb Q)$ at $\mathfrak Q$ matching the residual sign on $\beta$, restricts $\iota\circ F^k$ to $H$, identifies the restriction with $\sigma$ by injectivity of $\Phi_e$, and applies Lemma 8 to conclude that $\sigma$ stabilizes $\mathfrak P$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.hostDecompConj -->
**Theorem 19.** The predicate `HostDecompConj` holds. Assume `HostHyp q d`. Let $L$ be a number field and let $\zeta,a,b\in L$ satisfy the layer condition for $e+2,q,d,\zeta,a,b$. Let $\sigma$ be an automorphism of $H$ over $\mathbb Q$ with

$$
\Phi_e(\sigma)=c_e=(-1,-1,1).
$$

Let $p$ be a natural number such that either $p=2$, or $p=q$, or $p=d$ with $2\le e$. Then for every prime ideal $\mathfrak P$ of $\mathcal O_H$ lying over $p$, the automorphism $\sigma$ does not stabilize $\mathfrak P$.

*Proof.* We use Theorem 18.

For $p=2$, the character $\chi_e$ satisfies $\chi_e(c_e)=-1$, so $c_e\notin\Psi_e$. By the first equivalence of Theorem 18, $\sigma$ cannot stabilize any prime over $2$.

For $p=q$, the second equivalence of Theorem 18 would require $\varepsilon_b(\sigma)=1$, but $c_e$ has second sign $-1$. Hence no prime over $q$ is stabilized.

For $p=d$ with $2\le e$, the third equivalence of Theorem 18 would require

$$
\varepsilon_a(\sigma)=(-1)^k,\qquad \eta_e(\sigma)=\operatorname{cl}_e(u_d)^k
$$

for some $k$. Since $\varepsilon_a(c_e)=-1$, the first condition forces $k$ to be odd. The second condition then says that $u_d^k$ lies in the subgroup $\{\pm1\}$ modulo $2^{e+2}$. Because $2\le e$, we have $16\mid 2^{e+2}$, so reducing modulo $16$ is legitimate. But $u_d\equiv d\equiv7\pmod{16}$, and for odd $k$,

$$
7^k\equiv7\pmod{16},
$$

since $7^2\equiv1\pmod{16}$. This is neither $1$ nor $-1$ modulo $16$, contradiction. Thus no prime over $d$ is stabilized. $\square$

<!-- lean: Formalism.FrobeniusOrbits.hostDecompBoth -->
**Theorem 20.** Both `HostDecomp` and `HostDecompConj` hold simultaneously: the decomposition theorem for stabilizers of primes over $2,q,d$ and the conjugation companion for the element $c_e$ are valid under the stated hypotheses.

*Proof.* This is the conjunction of Theorem 18 and Theorem 19. $\square$
