---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/Inertia.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

Let $e$ be a nonnegative integer. Put

$$
U_e=(\mathbb Z/2^{e+2}\mathbb Z)^\times,\qquad
H_e=U_e/\{\pm1\},
$$

and let $\operatorname{cl}_e\colon U_e\to H_e$ be the quotient map. Set $G_0=(\mathbb Z^\times)^2$ and $\mathcal G_e=G_0\times H_e$. For $n\ge1$, set

$$
\Gamma_n=(\mathbb Z/2^n\mathbb Z)^\times\times G_0.
$$

The odd-prime hypothesis on a pair $(q,d)$ means that $q,d$ are distinct odd primes. The host hypothesis means that $q,d$ are primes satisfying $q\equiv 3\pmod 8$, $d\equiv 7\pmod{16}$, and Jacobi symbol $\left(\frac{-d}{q}\right)=1$ (in particular, $q,d$ are distinct odd primes congruent to $3\pmod 4$).

Let $L$ be a number field and let $\zeta,a,b\in L$. The layer condition at level $n$ means that $\zeta$ is a primitive $2^n$-th root of unity, $a^2=-q$, $b^2=-d$, and $\mathbb Q(\zeta,a,b)=L$. We use the host intermediate field $K$, the compositum of $\mathbb Q(a,b)$ and the maximal real cyclotomic subfield $\mathbb Q(\zeta+\zeta^{-1})$; thus $K$ contains $\zeta+\zeta^{-1}$, and in general $\zeta\notin K$. For an automorphism $\sigma$ of $K$ over $\mathbb Q$, because $a^2=-q$ and $b^2=-d$, there are signs $\varepsilon_a,\varepsilon_b\in\{\pm1\}$ with

$$
\sigma(a)=\varepsilon_a a,\qquad \sigma(b)=\varepsilon_b b.
$$

To define the cyclotomic component, choose an extension $\tau\in\operatorname{Gal}(L/\mathbb Q)$ of $\sigma$, write $\tau(\zeta)=\zeta^u$, and take the class $\operatorname{cl}_e(u)\in H_e$. Changing the extension multiplies $u$ by a power of $-1$, so this class is independent of the choice. This defines

$$
\operatorname{gal}_e(\sigma)=\bigl((\varepsilon_a,\varepsilon_b),\operatorname{cl}_e(u)\bigr)\in\mathcal G_e.
$$

For $\tau\in\operatorname{Gal}(L/\mathbb Q)$, define

$$
\operatorname{galMap}(\tau)=(u,\varepsilon_a,\varepsilon_b)\in\Gamma_{e+2},
$$

where $\tau(\zeta)=\zeta^u$, $\tau(a)=\varepsilon_a a$, and $\tau(b)=\varepsilon_b b$. We say that an automorphism fixes all integral elements modulo an ideal $P$ if $\sigma x-x\in P$ for every integral element $x$ in the relevant ring of integers. For ideals $P\subseteq\mathcal O_K$ and $Q\subseteq\mathcal O_L$, we write $Q\mid P$ if $Q$ lies over $P$, i.e. the contraction of $Q$ to $\mathcal O_K$ is $P$. Finally, let

$$
c_e=((-1,-1),1)\in\mathcal G_e
$$

be the distinguished class with sign $-1$ on both $a$ and $b$ and trivial cyclotomic part.

<!-- lean: Formalism.FrobeniusOrbits.Inertia.two_mem_of_pow -->
**Lemma 1 (Power criterion for a prime ideal).** Let $R$ be a commutative domain, let $J$ be an ideal of $R$, let $i\ge0$, and let $\eta\in R$. If $\eta^{2^i}=1$, $\eta\ne1$, and $\eta-1\in J$, then $2\in J$.

*Proof.* Induct on $i$. For $i=0$, the equality $\eta=1$ contradicts $\eta\ne1$. For the induction step, if $\eta^2=1$, then $(\eta-1)(\eta+1)=0$. Since $R$ is a domain and $\eta\ne1$, we get $\eta=-1$, hence $2=-(\eta-1)\in J$. If $\eta^2\ne1$, apply the induction hypothesis to $\eta^2$. We have

$$
(\eta^2)^{2^i}=\eta^{2^{i+1}}=1,
$$

and

$$
\eta^2-1=(\eta+1)(\eta-1)\in J
$$

because $\eta-1\in J$. Thus $2\in J$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Inertia.omega_integral -->
**Lemma 2 (Integrality of $(1+X)/2$).** Let $F$ be a number field, let $r$ be a natural number with $r\equiv3\pmod4$, and let $X\in F$ satisfy $X^2=-r$. Then $(1+X)/2$ is integral over $\mathbb Z$.

*Proof.* Write $r=4k+3$. Set $\omega=(1+X)/2$, so $X=2\omega-1$. The relation $X^2=-r$ gives

$$
4\omega^2-4\omega+1=-(4k+3),
$$

hence

$$
\omega^2-\omega+(k+1)=0.
$$

Thus $\omega$ is a root of the monic polynomial $T^2-T+(k+1)\in\mathbb Z[T]$, so it is integral over $\mathbb Z$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Inertia.sqrt_fixed -->
**Lemma 3 (A square root cannot be fixed modulo a prime over a different prime).** Let $F$ be a number field, let $r,p$ be primes with $r\equiv3\pmod4$ and $p\ne r$, let $P$ be a prime ideal of $\mathcal O_F$ lying over $p$, let $\sigma$ be a $\mathbb Q$-automorphism of $F$, and let $X\in F$ satisfy $X^2=-r$ and $\sigma X=-X$. Then it is not true that $\sigma y-y\in P$ for every $y\in\mathcal O_F$.

*Proof.* Suppose the contrary. By Lemma 2, $\omega=(1+X)/2\in\mathcal O_F$. Hence $\sigma\omega-\omega\in P$. But

$$
\sigma\omega-\omega
=\frac{1-X}{2}-\frac{1+X}{2}
=-X.
$$

Thus $X\in P$, so $X^2=-r\in P$. Since $P$ lies over $p$, the integer $r$ belongs to $p\mathbb Z$, so $p\mid r$. Because $r,p$ are primes and $p\ne r$, this is impossible. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Inertia.hcl_one -->
**Lemma 4 (The class of $1$ is trivial).** For every $e$, $\operatorname{cl}_e(1)=1$ in $H_e$.

*Proof.* The quotient map sends the identity unit to the identity class. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Inertia.neg_one_ne_one' -->
**Lemma 5 ($-1\ne1$ in the units of $\mathbb Z$).** In the unit group of $\mathbb Z$, the element $-1$ is not equal to $1$.

*Proof.* Comparing integer values gives $-1\ne1$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Inertia.algebraMap_smul -->
**Lemma 6 (Compatibility of induced maps on rings of integers).** Let $K$ be the host field inside the number field $L$. Let $\sigma$ be a $\mathbb Q$-automorphism of $K$, let $\tau$ be a $\mathbb Q$-automorphism of $L$, and suppose that $\tau$ extends $\sigma$, i.e. for every $x\in K$, the element $\tau(x)\in L$ is the image of $\sigma(x)\in K$ under the inclusion $K\hookrightarrow L$. Then for every $x\in\mathcal O_K$,

$$
\iota(\sigma x)=\tau(\iota x),
$$

where $\iota\colon \mathcal O_K\hookrightarrow\mathcal O_L$ is the natural inclusion.

*Proof.* Both sides are elements of $\mathcal O_L$ whose images in $L$ are equal to $\tau(x)$. Since $\mathcal O_L\hookrightarrow L$ is injective, they are equal. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Inertia.mem_of_restrict -->
**Lemma 7 (Restricting congruence from $L$ to $K$).** Let $P$ be an ideal of $\mathcal O_K$, let $Q$ be an ideal of $\mathcal O_L$ lying over $P$, let $\sigma$ be a $\mathbb Q$-automorphism of $K$, and let $\tau$ be a $\mathbb Q$-automorphism of $L$ extending $\sigma$. If $\tau y-y\in Q$ for every $y\in\mathcal O_L$, then $\sigma x-x\in P$ for every $x\in\mathcal O_K$.

*Proof.* Fix $x\in\mathcal O_K$. Since $Q$ lies over $P$, membership of $\sigma x-x$ in $P$ is equivalent to membership of its image under $\mathcal O_K\to\mathcal O_L$ in $Q$. By Lemma 6, that image is $\tau(\iota x)-\iota x$, which lies in $Q$ by hypothesis. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Inertia.mem_of_lift -->
**Lemma 8 (Lifting congruence from $K$ to $L$).** Let $P$ be an ideal of $\mathcal O_K$, let $Q$ be an ideal of $\mathcal O_L$ lying over $P$, let $\sigma$ be a $\mathbb Q$-automorphism of $K$, and let $\tau$ be a $\mathbb Q$-automorphism of $L$ extending $\sigma$. If $\sigma x-x\in P$ for every $x\in\mathcal O_K$, then for every $y\in\mathcal O_K$,

$$
\tau(\iota y)-\iota y\in Q.
$$

Here $\iota\colon\mathcal O_K\hookrightarrow\mathcal O_L$ is the natural inclusion.

*Proof.* By Lemma 6, $\tau(\iota y)=\iota(\sigma y)$. Hence

$$
\tau(\iota y)-\iota y=\iota(\sigma y-y).
$$

Since $\sigma y-y\in P$ and $Q$ lies over $P$, its image lies in $Q$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Inertia.hcl_eq_one -->
**Lemma 9 (Cyclotomic class vanishes under a congruence for $\zeta+\zeta^{-1}$).** Let $h$ be a layer at level $e+2$ for the pair $(q,d)$, let $p$ be a prime with $p\ne2$, let $Q$ be a prime ideal of $\mathcal O_L$ lying over $p$, let $\tau\in\operatorname{Gal}(L/\mathbb Q)$, and let $\Theta\in\mathcal O_L$ have image $\zeta+\zeta^{-1}$ in $L$. If $\tau\Theta-\Theta\in Q$, then

$$
\operatorname{cl}_e(u)=1\in H_e,
$$

where $\tau(\zeta)=\zeta^u$.

*Proof.* Write $u$ modulo $2^{e+2}$ as $v$ with $0\le v<2^{e+2}$. Then $\tau(\zeta)=\zeta^v$. Let $Z,Zi\in\mathcal O_L$ be the images of $\zeta,\zeta^{-1}$. They are units satisfying $ZZi=1$ and $Z^{2^{e+2}}=Zi^{2^{e+2}}=1$. A direct computation gives

$$
\tau(\Theta)-\Theta
=Zi^v(Z^{v+1}-1)(Z^vZi-1).
$$

Since $Q$ is prime and contains this product, one of the three factors lies in $Q$. The first factor is a unit, so it cannot lie in a proper prime ideal. If the second factor lies in $Q$, then Lemma 1 applied to $Z^{v+1}$ forces $v+1=2^{e+2}$, so $u=-1$. If the third factor lies in $Q$, Lemma 1 applied to $Z^vZi$ forces $v=1$, so $u=1$. In both cases $u=\pm1$, and the class of $\pm1$ in $H_e$ is trivial. The hypothesis $p\ne2$ is used here to rule out $2\in Q$: if $2\in Q$, then $p\mid2$, contradicting $p\ne2$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Inertia.sub_h -->
**Lemma 10 (Triviality of the cyclotomic component from inertia).** Assume the odd-prime hypothesis on $(q,d)$, let $h$ be a layer at level $e+2$, let $p$ be a prime with $p\ne2$, let $P$ be a prime ideal of $\mathcal O_K$ lying over $p$, and let $\sigma$ be a $\mathbb Q$-automorphism of $K$. If $\sigma x-x\in P$ for every $x\in\mathcal O_K$, then the second coordinate of $\operatorname{gal}_e(\sigma)$ is $1\in H_e$.

*Proof.* The odd-prime hypothesis and the layer condition make $L/\mathbb Q$ a Galois (in particular, normal) extension, so $\sigma\in\operatorname{Gal}(K/\mathbb Q)$ extends to some $\tau\in\operatorname{Gal}(L/\mathbb Q)$. Choose a prime ideal $Q$ of $\mathcal O_L$ lying over $P$. By Lemma 8, $\tau$ fixes the image of every element of $\mathcal O_K$ modulo $Q$. Let $\Theta=\zeta+\zeta^{-1}\in\mathcal O_L$. Then $\tau\Theta-\Theta\in Q$, so Lemma 9 gives $\operatorname{cl}_e(u)=1$, where $u$ records the action of $\tau$ on $\zeta$. Since $\tau$ extends $\sigma$, this is exactly the $H_e$-coordinate of $\operatorname{gal}_e(\sigma)$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Inertia.sign_one -->
**Lemma 11 (A quadratic sign cannot be $-1$ under inertia).** Let $X\in K$, let $s\in\mathbb Z^\times$, and let $\sigma$ be a $\mathbb Q$-automorphism of $K$ with $\sigma X=sX$ in $L$. Let $r$ be a prime with $r\equiv3\pmod4$, suppose $X^2=-r$ in $L$, let $p$ be a prime with $p\ne r$, and let $P$ be a prime ideal of $\mathcal O_K$ lying over $p$. If $\sigma x-x\in P$ for every $x\in\mathcal O_K$, then $s=1$.

*Proof.* If $s=-1$, then $\sigma X=-X$. Lemma 3 applied to the number field $K$, the element $X$, the automorphism $\sigma$, and the prime ideal $P$ says that it is impossible for $\sigma x-x\in P$ to hold for every $x\in\mathcal O_K$. This contradiction forces $s=1$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.Inertia.sup -->
**Lemma 12 (Lifting inertia from $L$ to $K$).** Assume the odd-prime hypothesis on $(q,d)$, let $h$ be a layer at level $e+2$, let $p$ be a natural number, let $P$ be a prime ideal of $\mathcal O_K$ lying over the ideal generated by $p$, let $\sigma$ be a $\mathbb Q$-automorphism of $K$, and let $g=(u,\varepsilon_a,\varepsilon_b)\in\Gamma_{e+2}$. Suppose

$$
\operatorname{gal}_e(\sigma)=\bigl((\varepsilon_a,\varepsilon_b),\operatorname{cl}_e(u)\bigr).
$$

Assume that for every $\tau\in\operatorname{Gal}(L/\mathbb Q)$ with $\operatorname{galMap}(\tau)=g$, for every prime ideal $Q$ of $\mathcal O_L$ lying over the ideal generated by $p$, and for every $y\in\mathcal O_L$, one has $\tau y-y\in Q$. Then $\sigma x-x\in P$ for every $x\in\mathcal O_K$.

*Proof.* Extend $\sigma$ to some $\tau_1\in\operatorname{Gal}(L/\mathbb Q)$. Its action on $\zeta$ has the same class in $H_e$ as $u$, and its signs on $a,b$ are $\varepsilon_a,\varepsilon_b$. If its actual unit is $u$, use $\tau_1$. If its actual unit is $-u$, let $\tau_0$ be the automorphism that inverts $\zeta$ and fixes $a,b$, and take $\tau=\tau_1\circ\tau_0$, meaning first apply $\tau_0$ and then $\tau_1$. Since $\tau_0$ fixes $K$, the composition $\tau$ still extends $\sigma$; its signs on $a,b$ are $\varepsilon_a,\varepsilon_b$, and its cyclotomic coordinate is $u$. Thus we obtain $\tau$ with $\operatorname{galMap}(\tau)=g$ extending the signs of $\sigma$. Choose a prime ideal $Q$ of $\mathcal O_L$ lying over $P$. Then $Q$ also lies over the ideal generated by $p$, by transitivity. By hypothesis, $\tau y-y\in Q$ for every $y\in\mathcal O_L$. Lemma 7 then gives $\sigma x-x\in P$ for every $x\in\mathcal O_K$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.hostInertia -->
**Theorem 13 (Host inertia).** Assume the host hypothesis on $(q,d)$. Let $L$ be a number field, let $(\zeta,a,b)$ be a layer at level $e+2$, let $K$ be the host field, and let $\sigma$ be a $\mathbb Q$-automorphism of $K$. Then the following hold.

1. For every prime ideal $P$ of $\mathcal O_K$ lying over $2$,

$$
\bigl(\forall x\in\mathcal O_K,\ \sigma x-x\in P\bigr)
\iff
\operatorname{gal}_e(\sigma)=((1,1),\ast),
$$

i.e. the signs of $\sigma$ on both $a$ and $b$ are $+1$.

2. For every prime ideal $P$ of $\mathcal O_K$ lying over $q$,

$$
\bigl(\forall x\in\mathcal O_K,\ \sigma x-x\in P\bigr)
\iff
\operatorname{gal}_e(\sigma)=1
\ \text{or}\
\operatorname{gal}_e(\sigma)=((-1,1),1).
$$

3. For every prime ideal $P$ of $\mathcal O_K$ lying over $d$,

$$
\bigl(\forall x\in\mathcal O_K,\ \sigma x-x\in P\bigr)
\iff
\operatorname{gal}_e(\sigma)=1
\ \text{or}\
\operatorname{gal}_e(\sigma)=((1,-1),1).
$$

*Proof.* For primes over $2$, if $\sigma$ fixes all integral elements modulo $P$, Lemma 11 applied to $a$ with $r=q$ and to $b$ with $r=d$ gives signs $+1$ on both. Conversely, if the signs are $+1$, the lifting criterion of Lemma 12 with the appropriate cyclotomic lift and the known local inertia at $2$ gives the congruence for all integral elements.

For primes over $q$, if $\sigma$ fixes all integral elements modulo $P$, Lemma 10 gives trivial $H_e$-coordinate, and Lemma 11 applied to $b$ with $r=d$ gives sign $+1$ on $b$. The sign on $a$ may be $\pm1$, yielding exactly $1$ or $((-1,1),1)$. Conversely, these two possibilities are checked by Lemma 12 together with the known tame inertia at $q$.

The case of primes over $d$ is symmetric: Lemma 10 gives trivial $H_e$-coordinate, Lemma 11 applied to $a$ with $r=q$ gives sign $+1$ on $a$, and the sign on $b$ may be $\pm1$, yielding exactly $1$ or $((1,-1),1)$. $\square$

<!-- lean: Formalism.FrobeniusOrbits.hostUnramEF -->
**Theorem 14 (Unramified exclusion).** Assume the host hypothesis on $(q,d)$. Let $L$ be a number field, let $(\zeta,a,b)$ be a layer at level $e+2$, let $K$ be the host field, let $P$ be a nonzero prime ideal of $\mathcal O_K$, and let $\sigma$ be a $\mathbb Q$-automorphism of $K$. If

$$
\operatorname{gal}_e(\sigma)=c_e=((-1,-1),1),
$$

then $\sigma$ does not fix all integral elements modulo $P$. Equivalently, there exists $x\in\mathcal O_K$ with $\sigma x-x\notin P$.

*Proof.* Let $\ell$ be the rational prime under $P$. If $\ell=q$, apply Lemma 11 to $b$ with $r=d$ and $p=q$. The hypotheses $p\ne r$ hold because $q\ne d$. Since $\sigma$ is assumed to fix all integral elements modulo $P$, the lemma gives sign $+1$ on $b$. But $\operatorname{gal}_e(\sigma)=c_e$ has sign $-1$ on $b$, contradicting Lemma 5. If $\ell\ne q$, apply Lemma 11 to $a$ with $r=q$ and $p=\ell$. Here $p\ne r$ because $\ell\ne q$. The lemma gives sign $+1$ on $a$, but $c_e$ has sign $-1$ on $a$, again contradicting Lemma 5. Thus no such congruence can hold for all integral elements. $\square$
