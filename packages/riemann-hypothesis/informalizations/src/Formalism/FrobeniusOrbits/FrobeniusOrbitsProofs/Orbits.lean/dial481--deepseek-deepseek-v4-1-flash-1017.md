---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/Orbits.lean"
declarations: ["Formalism.FrobeniusOrbits.Orbits.orderOf_conjugation_eq_two", "Formalism.FrobeniusOrbits.Orbits.chD_apply", "Formalism.FrobeniusOrbits.Orbits.prim_bound", "Formalism.FrobeniusOrbits.Orbits.dim_bound", "Formalism.FrobeniusOrbits.hostOrbits", "Formalism.FrobeniusOrbits.hostOrbitsPlaces", "Formalism.FrobeniusOrbits.hostOrbitCount", "Formalism.FrobeniusOrbits.hostFiniteOrder", "Formalism.FrobeniusOrbits.hostOrbitsFin"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e856b57222317a063cc67f0c5ecd8d7f7085629549ffc118de717f14c3aca691", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

The module is a `noncomputable` section and opens `Polynomial`. The ambient namespace is `Formalism.FrobeniusOrbits`. Declarations D1–D4 lie in the nested namespace `Formalism.FrobeniusOrbits.Orbits`; declarations D5–D9 lie in the outer namespace `Formalism.FrobeniusOrbits`.

No ambient variables are declared once for the whole module; each declaration introduces its own hypotheses. We use the following notation and recalled objects from the reference material. Let

$$
G_0=\mathbb Z^\times\times \mathbb Z^\times,\qquad
H(e)=\bigl(\mathbb Z/2^{e+2}\mathbb Z\bigr)^\times/\langle -1\rangle,\qquad
G(e)=G_0\times H(e).
$$

Let

$$
c_0=(-1,-1)\in G_0,\qquad
cc(e)=(c_0,1)\in G(e),\qquad
sg(e)=((-1,1),1)\in G(e).
$$

The homomorphism $chD(e):G(e)\to \mathbb Z^\times$ sends $((x,y),h)$ to $y$. Its kernel is $Psi(e)$. For $g\in G(e)$, $placeOf(g)=g$ if the second coordinate of $g.1$ is $1$, and $placeOf(g)=cc(e)\cdot g$ otherwise. For $g\in G(e)$, $g.1\in G_0$ is its first component and $g.2\in H(e)$ its second component.

For a field $L$, $hostE(\zeta,a,b)$ denotes the intermediate field

$$
\mathbb Q(a,b)\bigl(\zeta+\zeta^{-1}\bigr)
$$

inside $L$, i.e. $\mathbb Q(a,b)\sqcup \mathbb Q(\zeta+\zeta^{-1})$. The predicate $HypOdd(q,d)$ means that $q$ and $d$ are primes, $q\ne d$, $q\ne2$, and $d\ne2$. The predicate $IsLayer(n,q,d,\zeta,a,b)$ means that $\zeta$ is a primitive $2^n$-th root of unity, $a^2=-q$, $b^2=-d$, and $\mathbb Q(\zeta,a,b)=L$.

We write $[E:\mathbb Q]$ for `Module.finrank ℚ E`, and similarly $[K:E]$ for `Module.finrank E K`. In D3, the fields $E,K$ are universe-polymorphic. In D4, $E$ is universe-polymorphic. In D8, the number field $L$ lies in `Type` (universe $0$), as in the reference definition of `HostFiniteOrder`. All other types appearing below are concrete types such as natural numbers, units of $\mathbb Z$, or the groups $G(e)$.

---

D1. `Formalism.FrobeniusOrbits.Orbits.orderOf_conjugation_eq_two`

Statement: In $G_0=\mathbb Z^\times\times\mathbb Z^\times$, the element $c_0=(-1,-1)$ has order $2$:

$$
\operatorname{orderOf}(c_0)=2.
$$

Proof: The proof applies the criterion for an element to have prime order $2$. First it verifies $c_0^2=1$ by the componentwise product in $\mathbb Z^\times\times\mathbb Z^\times$. Then it verifies $c_0\ne1$ because its first coordinate is $-1\ne1$. Hence the order is $2$.

---

D2. `Formalism.FrobeniusOrbits.Orbits.chD_apply`

Statement: For every $e:\mathbb N$ and every $g\in G(e)$,

$$
chD(e)(g)=g.1.2.
$$

Proof: This is a definitional equality. The homomorphism $chD(e)$ is defined as the composite of the first projection $G(e)\to G_0$ and the second projection $G_0=\mathbb Z^\times\times\mathbb Z^\times\to\mathbb Z^\times$. Thus it returns the second coordinate of the $G_0$-component.

---

D3. `Formalism.FrobeniusOrbits.Orbits.prim_bound`

Statement: Let $E,K$ be fields in arbitrary universes. Suppose $E$ and $K$ are $\mathbb Q$-algebras, $K$ is an $E$-algebra, and the scalar structures form a tower $\mathbb Q\to E\to K$. Assume $E$ is finite-dimensional over $\mathbb Q$ and $K$ is finite-dimensional over $E$. Let $g:\mathbb N$ be prime and let $\mu\in K$ be a primitive $g$-th root of unity. Then

$$
g-1\le [E:\mathbb Q]\cdot [K:E].
$$

Proof: The proof first uses transitivity of finite dimensionality to make $K$ finite-dimensional over $\mathbb Q$, and obtains characteristic zero from the $\mathbb Q$-algebra structure. It rewrites the product $[E:\mathbb Q][K:E]$ using the tower law to $[K:\mathbb Q]$.

Let $F=\mathbb Q(\mu)$. Since $K$ is finite over $\mathbb Q$, $\mu$ is integral over $\mathbb Q$. The minimal polynomial of $\mu$ over $\mathbb Q$ divides the $g$-th cyclotomic polynomial $\Phi_g$. Because $g$ is prime, $\Phi_g$ is irreducible over $\mathbb Q$, so the minimal polynomial is $\Phi_g$, and therefore

$$
[F:\mathbb Q]=\deg \Phi_g=\varphi(g)=g-1,
$$

using `cyclotomic.irreducible_rat`, `natDegree_cyclotomic`, and `Nat.totient_prime`. Then the tower law for $F\subseteq K$ gives

$$
[K:\mathbb Q]=[F:\mathbb Q]\cdot [K:F].
$$

Since $[K:F]$ is positive, $[F:\mathbb Q]\le [F:\mathbb Q][K:F]=[K:\mathbb Q]$. Combining with the earlier tower-law identification gives $g-1\le [E:\mathbb Q][K:E]$. The proof uses `Module.finrank_mul_finrank`, `IntermediateField.adjoin.finrank`, `minpoly.eq_of_irreducible_of_monic`, and `Module.finrank_pos`.

---

D4. `Formalism.FrobeniusOrbits.Orbits.dim_bound`

Statement: Let $E$ be a field in an arbitrary universe, equipped with a $\mathbb Q$-algebra structure, and assume $E$ is finite-dimensional over $\mathbb Q$. Let $k,g:\mathbb N$, assume $g$ is prime, and let $M$ be a $k\times k$ matrix over $E$. If

$$
M^g=1\quad\text{and}\quad M\ne1,
$$

then

$$
g-1\le [E:\mathbb Q]\cdot k.
$$

Proof: Let $m$ be the minimal polynomial of $M$ over $E$. Since $E$ is finite-dimensional over $\mathbb Q$, $M$ is integral over $E$, so $m\ne0$. The degree of $m$ is at most $k$, because $m$ divides the characteristic polynomial of $M$, whose degree is $k$.

The hypothesis $M^g=1$ gives that $m$ divides $X^g-1$. Over $E$,

$$
X^g-1=(X-1)\Phi_g.
$$

The polynomial $m$ cannot divide $X-1$, because then $M$ would satisfy $X-1=0$, i.e. $M=1$, contradicting $M\ne1$. Hence some irreducible factor $f$ of $m$ divides $\Phi_g$; otherwise $m$ would be coprime to $\Phi_g$, and from $m\mid (X-1)\Phi_g$ it would follow that $m\mid X-1$, a contradiction.

This factor $f$ satisfies $\deg f\le \deg m\le k$. Let $R=E[\alpha]$ be the field obtained by adjoining a root $\alpha$ of $f$. Then $[R:E]=\deg f$. Since $f\mid \Phi_g$, $\alpha$ is a primitive $g$-th root of unity. Applying D3 (`prim_bound`) with $E$ and $R$ gives

$$
g-1\le [E:\mathbb Q]\cdot [R:E]
=[E:\mathbb Q]\cdot \deg f
\le [E:\mathbb Q]\cdot k.
$$

The proof uses `minpoly.dvd`, `Matrix.aeval_self_charpoly`, `Matrix.charpoly_natDegree_eq_dim`, `cyclotomic_prime_mul_X_sub_one`, and `isRoot_cyclotomic_iff`.

---

D5. `Formalism.FrobeniusOrbits.hostOrbits`

Statement: The proposition `HostOrbits` holds. Explicitly, for every $e:\mathbb N$ and every $\varphi\in G(e)$, if

$$
\varphi.1=c_0
\quad\text{or}\quad
\varphi.1=(1,-1)\in G_0,
$$

then:

1. For every $\tau\in Psi(e)$ and every $i:\mathbb N$,
   

$$
\varphi^i\tau\in Psi(e)\iff i\text{ is even}.
$$

2. If $\varphi.1=c_0$ and $\varphi.2\ne1$, then
   

$$
\operatorname{orderOf}(\varphi.2)\text{ is even}
   \quad\text{and}\quad
   \operatorname{orderOf}(\varphi)=\operatorname{orderOf}(\varphi.2).
$$

Proof: From either allowed value of $\varphi.1$, the second coordinate of $\varphi.1$ is $-1$. For $\tau\in Psi(e)$, the kernel description gives $\tau.1.2=1$. Therefore

$$
(\varphi^i\tau).1.2=(-1)^i.
$$

Membership in $Psi(e)$ is equivalent to this coordinate being $1$, so it is equivalent to $i$ being even.

For the second part, the proof shows that every element $x\in H(e)$ satisfies

$$
x^{2^{e+1}}=1.
$$

Indeed, lift $x$ to a unit modulo $2^{e+2}$; the unit group has cardinal $2^{e+1}$ by the totient formula for a power of $2$. Hence $\operatorname{orderOf}(\varphi.2)$ divides $2^{e+1}$. By `Nat.dvd_prime_pow`, it is a power $2^j$. Since $\varphi.2\ne1$, $j\ne0$, so the order is even.

Now $\varphi=(\varphi.1,\varphi.2)$ lies in the product $G_0\times H(e)$. Its order is the least common multiple of the orders of its two coordinates. In the case $\varphi.1=c_0$, D1 gives $\operatorname{orderOf}(c_0)=2$. Since $\operatorname{orderOf}(\varphi.2)$ is even, $2$ divides it, so

$$
\operatorname{lcm}\bigl(2,\operatorname{orderOf}(\varphi.2)\bigr)
=\operatorname{orderOf}(\varphi.2).
$$

Thus $\operatorname{orderOf}(\varphi)=\operatorname{orderOf}(\varphi.2)$. The proof uses D1 (`orderOf_conjugation_eq_two`), the quotient description of $H(e)$, and the product-order formula.

---

D6. `Formalism.FrobeniusOrbits.hostOrbitsPlaces`

Statement: The proposition `HostOrbitsPlaces` holds. Explicitly, for every $e:\mathbb N$, every $\varphi\in G(e)$ with

$$
\varphi.1=c_0
\quad\text{or}\quad
\varphi.1=(1,-1)\in G_0,
$$

every $\tau\in Psi(e)$, and every $i:\mathbb N$, the following hold:

1. 

$$
\bigl(placeOf(\varphi^i\tau)\bigr).2
   =\varphi.2^i\tau.2.
$$

2. If $\varphi.1=c_0$, then
   

$$
\bigl(placeOf(\varphi^i\tau)\bigr).1=\tau.1.
$$

3. If $\varphi.1=(1,-1)$, then
   

$$
\bigl(placeOf(\varphi^i\tau)\bigr).1
   =
   \bigl(\text{if }i\text{ is even then }1\text{ else }(sg(e)).1\bigr)\cdot \tau.1.
$$

Proof: Since $\tau\in Psi(e)$, we have $\tau.1.2=1$. The proof splits on the parity of $i$.

If $i$ is even, then $\varphi.1^i=1$ for both allowed values of $\varphi.1$. Hence $\varphi^i\tau$ has first component $\tau.1$, and its second coordinate in $G_0$ is $1$. Therefore $placeOf$ returns it unchanged. All three formulas follow directly.

If $i$ is odd, then $(\varphi^i\tau).1.2=(-1)^i\cdot1=-1$, so $placeOf$ multiplies by $cc(e)$. Multiplication by $cc(e)$ does not change the $H(e)$-component, giving the first formula. If $\varphi.1=c_0$, then because $c_0^2=1$,

$$
cc(e)\cdot \varphi^i=c_0\cdot c_0=1
$$

on the $G_0$-component for odd $i$, so the first component becomes $\tau.1$. If $\varphi.1=(1,-1)$, then

$$
cc(e)\cdot \varphi^i
=c_0\cdot(1,-1)
=(-1,1)
=(sg(e)).1,
$$

which is exactly the odd branch of the displayed conditional. The proof uses the definitions of `placeOf`, `cc`, `sg`, and `c0`.

---

D7. `Formalism.FrobeniusOrbits.hostOrbitCount`

Statement: The proposition `HostOrbitCount` holds. Explicitly, for every $e:\mathbb N$, every $\varphi\in G(e)$ with $\varphi.1=c_0$, and every $\tau\in Psi(e)$,

$$
\operatorname{ncard}\bigl\{\,placeOf(\varphi^i\tau)\mid i:\mathbb N\,\bigr\}
=
\operatorname{orderOf}(\varphi.2).
$$

Proof: By D6 (`hostOrbitsPlaces`) applied in the case $\varphi.1=c_0$, for every $i$,

$$
placeOf(\varphi^i\tau)=(\tau.1,\ \varphi.2^i\tau.2).
$$

Thus the range of $i\mapsto placeOf(\varphi^i\tau)$ is the image under the injective map

$$
x\mapsto(\tau.1,x\tau.2)
$$

of the range of the power map $i\mapsto\varphi.2^i$. The latter range is the cyclic submonoid generated by $\varphi.2$, whose cardinality is the order of $\varphi.2$. The proof uses `Set.ncard_image_of_injective`, the identification with `Submonoid.powers`, and `Nat.card_submonoidPowers`.

---

D8. `Formalism.FrobeniusOrbits.hostFiniteOrder`

Statement: The proposition `HostFiniteOrder` holds. Explicitly, for all $e,q,d:\mathbb N$, if $HypOdd(q,d)$, then for every number field $L$ (with $L$ in `Type`), every $\zeta,a,b\in L$ satisfying

$$
IsLayer(e+2,q,d,\zeta,a,b),
$$

for every $k,g:\mathbb N$ with $g$ prime, and for every $k\times k$ matrix $M$ over $hostE(\zeta,a,b)$, if

$$
M^g=1\quad\text{and}\quad M\ne1,
$$

then

$$
g-1\le 2^{e+2}\cdot k.
$$

Proof: The proof applies D4 (`dim_bound`) with $E=hostE(\zeta,a,b)$. This gives

$$
g-1\le [hostE(\zeta,a,b):\mathbb Q]\cdot k.
$$

The reference theorem `Formalism.FrobeniusOrbits.Galois.finrank_cmField`, applied to the hypotheses $HypOdd(q,d)$ and $IsLayer(e+2,q,d,\zeta,a,b)$, gives

$$
[hostE(\zeta,a,b):\mathbb Q]=2^{e+2}.
$$

Substituting this into the inequality yields $g-1\le 2^{e+2}k$. Thus the proof uses D4 and `Galois.finrank_cmField`.

---

D9. `Formalism.FrobeniusOrbits.hostOrbitsFin`

Statement: The conjunction

$$
HostOrbits\ \land\ HostOrbitsPlaces\ \land\ HostOrbitCount\ \land\ HostFiniteOrder
$$

holds.

Proof: This is the ordered conjunction of D5 (`hostOrbits`), D6 (`hostOrbitsPlaces`), D7 (`hostOrbitCount`), and D8 (`hostFiniteOrder`).
