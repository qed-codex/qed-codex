---
module: "src/Formalism/GL3MeanSquares/HookFormulaTorsion/TeichmullerUnitAllPrimes.lean"
declarations: ["Formalism.HermitianLattices.ModelCocycles.adjoint_from_norm", "Formalism.HermitianLattices.ModelCocycles.adjoint_additive", "Formalism.HermitianLattices.ModelCocycles.cross_terms_vanish", "Formalism.HermitianLattices.ModelCocycles.genus_one_character", "Formalism.HermitianLattices.ModelCocycles.split_component_vanishes", "Formalism.HermitianLattices.ModelCocycles.equal_powers_formula", "Formalism.HermitianLattices.ModelCocycles.character_power_formula", "Formalism.HermitianLattices.ModelCocycles.character_modulus_all", "Formalism.HermitianLattices.ModelCocycles.model_cocycle_exponent", "Formalism.HermitianLattices.ModelCocycles.isotropic_vector_zero", "Formalism.HermitianLattices.ModelCocycles.model_cocycle_order_two", "Formalism.HermitianLattices.ModelCocycles.jets_of_log_unit", "Formalism.HermitianLattices.ModelCocycles.teichmuller_unit_all_primes"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d57a1d5360fbfb5f2105758081a5ccd72afeda753e39b12205aeaa71c563bcac", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 0, "verified": 13, "wrong": 0}
---

# Setting

The module lives in the namespace `Formalism.HermitianLattices.ModelCocycles` and opens `Finset` and `Formalism.HermitianLattices.IntegralLatticeDensity`. It introduces no ambient variables, typeclass assumptions, notation, structures, classes, instances, or noncomputable definitions. Every listed declaration is a theorem whose type is the corresponding named proposition from the reference material; thus the theorem declarations themselves have no explicit arguments, and all quantification and hypotheses are those inside the named proposition. All type variables occurring in these propositions are in `Type` (Lean’s `Type 0`), not in an arbitrary universe. The module also contains a private auxiliary theorem used only in D13.

---

### D1. `Formalism.HermitianLattices.ModelCocycles.adjoint_from_norm`

This theorem proves the proposition `AdjointFromNorm`. Explicitly, it asserts the following. Let $Z,O,M,Q$ be types with $Z$ and $O$ commutative rings, $O$ a star ring, $O$ an algebra over $Z$, $M$ an additive commutative group and an $O$-module, and $Q$ an additive commutative group and a $Z$-module. Let $\varphi:M\to Q$ and $nm:O\to Z$. Assume:

1. for all $\alpha\in O$, $\operatorname{algebraMap}(nm(\alpha))=\alpha^*\alpha$;
2. for all $z\in Z$ and $a,b\in M$, $\operatorname{cob}_\varphi(a,z\cdot b)=z\cdot\operatorname{cob}_\varphi(a,b)$.

Then for every unit $\alpha\in O^\times$, if for all $u\in M$,

$$
\varphi(\alpha\cdot u)=nm(\alpha)\cdot \varphi(u),
$$

then for all $a,b\in M$,

$$
\operatorname{cob}_\varphi(\alpha\cdot a,b)
=
\operatorname{cob}_\varphi(a,\alpha^*\cdot b).
$$

Proof: the proof introduces the parameters and fixes a unit $\alpha$. It first proves the auxiliary identity

$$
\operatorname{cob}_\varphi(\alpha\cdot a,\alpha\cdot b')
=
nm(\alpha)\cdot \operatorname{cob}_\varphi(a,b')
$$

for all $a,b'$. This is obtained by unfolding the defining formula for `cob`, using additivity of scalar multiplication on $a+b'$, applying the hypothesis $\varphi(\alpha\cdot u)=nm(\alpha)\cdot\varphi(u)$ to the three values of $\varphi$, and distributing scalar multiplication over subtraction. The auxiliary identity is then applied with $b'=\alpha^{-1}\cdot b$. The left side simplifies using $\alpha\alpha^{-1}=1$. On the right side, the $Z$-linearity hypothesis is used backwards with scalar $z=nm(\alpha)$ to rewrite

$$
nm(\alpha)\cdot\operatorname{cob}_\varphi(a,\alpha^{-1}\cdot b)
$$

as

$$
\operatorname{cob}_\varphi\bigl(a,\operatorname{algebraMap}(nm(\alpha))\cdot(\alpha^{-1}\cdot b)\bigr).
$$

The norm identity rewrites $\operatorname{algebraMap}(nm(\alpha))$ as $\alpha^*\alpha$, and associativity together with $\alpha\alpha^{-1}=1$ gives the desired result.

---

### D2. `Formalism.HermitianLattices.ModelCocycles.adjoint_additive`

This theorem proves the proposition `AdjointAdd`. Explicitly, let $O,M,Q$ be types with $O$ a commutative star ring, $M$ an additive commutative group and an $O$-module, and $Q$ an additive commutative group. Let $\varphi:M\to Q$. Assume:

1. for all $a,a',b\in M$,

$$
\operatorname{cob}_\varphi(a+a',b)=\operatorname{cob}_\varphi(a,b)+\operatorname{cob}_\varphi(a',b).
$$

Then for all $\alpha,\alpha'\in O$, if

$$
\forall a,b,\quad \operatorname{cob}_\varphi(\alpha\cdot a,b)=\operatorname{cob}_\varphi(a,\alpha^*\cdot b)
$$

and the same identity holds with $\alpha'$ in place of $\alpha$, then for all $a,b\in M$,

$$
\operatorname{cob}_\varphi((\alpha+\alpha')\cdot a,b)
=
\operatorname{cob}_\varphi(a,(\alpha+\alpha')^*\cdot b).
$$

Proof: the proof first notes the symmetry

$$
\operatorname{cob}_\varphi(a,b)=\operatorname{cob}_\varphi(b,a),
$$

which follows from commutativity of addition and the defining formula for `cob`. It then rewrites $(\alpha+\alpha')\cdot a$ as $\alpha\cdot a+\alpha'\cdot a$, uses additivity in the first argument to split the `cob`, applies the two assumed adjunction identities, and finally uses symmetry and additivity in the first argument in reverse to combine the two resulting terms into $\operatorname{cob}_\varphi(a,(\alpha^*+(\alpha')^*)\cdot b)$. Since $(\alpha+\alpha')^*=\alpha^*+(\alpha')^*$, this is the target.

---

### D3. `Formalism.HermitianLattices.ModelCocycles.cross_terms_vanish`

This theorem proves the proposition `CrossTermsVanish`. Explicitly, let $M,N,Q$ be additive commutative groups and let $\Phi:M\times N\to Q$. Assume:

1. for all $a,a',b\in M\times N$,

$$
\operatorname{cob}_\Phi(a+a',b)=\operatorname{cob}_\Phi(a,b)+\operatorname{cob}_\Phi(a',b);
$$

2. for all $x\in M$ and $y\in N$,

$$
\Phi(-x,y)=\Phi(x,y).
$$

Then for all $x\in M$ and $y\in N$,

$$
\operatorname{cob}_\Phi((x,0),(0,y))
+
\operatorname{cob}_\Phi((x,0),(0,y))
=0.
$$

Proof: the proof first shows that

$$
\operatorname{cob}_\Phi((0,0),(0,y))=0
$$

by applying additivity to $(0,0)=(0,0)+(0,0)$. Next, additivity applied to the first arguments $(x,0)$ and $(-x,0)$ gives

$$
\operatorname{cob}_\Phi((x,0),(0,y))+
\operatorname{cob}_\Phi((-x,0),(0,y))
=
\operatorname{cob}_\Phi((0,0),(0,y))=0.
$$

The negation hypothesis $\Phi(-x,y)=\Phi(x,y)$ implies

$$
\operatorname{cob}_\Phi((-x,0),(0,y))
=
\operatorname{cob}_\Phi((x,0),(0,y)).
$$

Substituting this into the previous identity gives the desired doubled term equal to zero.

---

### D4. `Formalism.HermitianLattices.ModelCocycles.genus_one_character`

This theorem proves the proposition `GenusOneCharacter`. Explicitly, for every $x\in \mathbb Z/2\mathbb Z\times \mathbb Z/2\mathbb Z$,

$$
\bigl(\text{if }x=0\text{ then }1\text{ else }-1\bigr)
\cdot (-1)^{(x_1+x_2).\mathrm{val}}
=
(-1)^{(x_1x_2).\mathrm{val}},
$$

where $x_1,x_2$ are the two components of $x$ and `.val` denotes the natural representative in $\{0,1\}$.

Proof: the proof unfolds the proposition and performs a finite case check with `decide`.

---

### D5. `Formalism.HermitianLattices.ModelCocycles.split_component_vanishes`

This theorem proves the proposition `SplitVanish`. Explicitly, let $Z,M,Q$ be types with $Z$ a commutative ring, $M$ an additive commutative group and a $Z$-module, and $Q$ an additive commutative group and a $Z$-module. Let $\varphi:M\to Q$ and let $a,\bar a\in Z$. Assume:

1. for all $x,x',y\in M$,

$$
\operatorname{cob}_\varphi(x+x',y)=\operatorname{cob}_\varphi(x,y)+\operatorname{cob}_\varphi(x',y);
$$

2. for all $z\in Z$ and $x,y\in M$,

$$
\operatorname{cob}_\varphi(z\cdot x,y)=z\cdot \operatorname{cob}_\varphi(x,y);
$$

3. for all $x,y\in M$,

$$
\operatorname{cob}_\varphi(a\cdot x,y)=\operatorname{cob}_\varphi(x,\bar a\cdot y);
$$

4. $a-\bar a$ is a unit of $Z$;
5. for all $u\in M$, $\varphi(-u)=\varphi(u)$;
6. $\varphi(0)=0$;
7. for all $x\in Q$, if $x+x=0$ then $x=0$.

Then

$$
(\forall x,y\in M,\ \operatorname{cob}_\varphi(x,y)=0)
$$

and

$$
\forall u\in M,\ \varphi(u)=0.
$$

Proof: the proof first notes again that `cob` is symmetric. For arbitrary $x,y$, it shows

$$
(a-\bar a)\cdot\operatorname{cob}_\varphi(x,y)=0.
$$

Indeed, after splitting the scalar action, the first term $a\cdot\operatorname{cob}_\varphi(x,y)$ is rewritten by the $Z$-linearity hypothesis, then by the adjunction identity, then by symmetry and $Z$-linearity again, eventually becoming $\bar a\cdot\operatorname{cob}_\varphi(x,y)$, so the two terms cancel. Since $a-\bar a$ is a unit, multiplying by its inverse gives $\operatorname{cob}_\varphi(x,y)=0$. Thus all `cob` terms vanish.

For $\varphi(u)$, the proof uses $\operatorname{cob}_\varphi(u,-u)=0$. Unfolding `cob` gives

$$
\varphi(0)-\varphi(u)-\varphi(-u)=0.
$$

Using $\varphi(0)=0$ and $\varphi(-u)=\varphi(u)$, this yields $\varphi(u)+\varphi(u)=0$. The no-2-torsion hypothesis then gives $\varphi(u)=0$.

---

### D6. `Formalism.HermitianLattices.ModelCocycles.equal_powers_formula`

This theorem proves the proposition `EqualPowers`. Explicitly, let $R$ be a commutative ring that is a domain and has characteristic zero. Let $\sigma$ be a type, let $N$ be a natural number, and let $f,g$ be multivariate power series over $R$ in variables $\sigma$. Assume:

1. $0<N$;
2. the constant coefficient of $f$ is $1$;
3. the constant coefficient of $g$ is $1$;
4. $f^N=g^N$.

Then $f=g$.

Proof: the proof uses the geometric-sum identity for commuting $f$ and $g$:

$$
f^N-g^N=(f-g)\sum_{i=0}^{N-1} f^i g^{N-1-i}.
$$

Since $f^N=g^N$, the product is zero. Multivariate power series over a domain form a domain, so either $f-g=0$, giving $f=g$, or the geometric sum is zero. In the second case, applying the constant coefficient map gives a sum of $N$ terms each equal to $1$, hence the constant coefficient is $N$. But $N\neq 0$ in characteristic zero because $N>0$, a contradiction. Therefore $f=g$.

---

### D7. `Formalism.HermitianLattices.ModelCocycles.character_power_formula`

This theorem proves the proposition `ChiPower`. Explicitly, let $E$ be a field with a star ring structure. Let $\Psi$ be a finite set of ring homomorphisms $E\to\mathbb C$. Let $A$ be a commutative group, let $\iota:\mathrm{unitary}(E)\to A$ be a group homomorphism, let $K\le A$ be a subgroup, and let $\chi:A\to\mathrm{Circle}$ be a group homomorphism. Assume:

1. for all $k\in K$, $\chi(k)=1$;
2. for every unitary $z\in E$,

$$
\chi(\iota(z))=\prod_{\tau\in\Psi}\tau(z)^{-1}
$$

as an identity in $\mathbb C$.

Then for all $t\in A$, $h\in\mathbb N$, $z\in\mathrm{unitary}(E)$, and $k\in A$, if $k\in K$ and

$$
t^h=\iota(z)k,
$$

then

$$
\chi(t)^h=\prod_{\tau\in\Psi}\tau(z)^{-1}
$$

as an identity in $\mathbb C$.

Proof: the proof computes

$$
\chi(t)^h=\chi(t^h)=\chi(\iota(z)k)=\chi(\iota(z))\chi(k)=\chi(\iota(z)).
$$

The assumed formula identifies $\chi(\iota(z))$ with the desired product. Coercion from the circle group to $\mathbb C$ preserves powers.

---

### D8. `Formalism.HermitianLattices.ModelCocycles.character_modulus_all`

This theorem proves the proposition `ChiModulusAll`. Explicitly, let $E$ be a field with a star ring structure, let $\Psi$ be a finite set of ring homomorphisms $E\to\mathbb C$, let $A$ be a commutative group, let $\iota:\mathrm{unitary}(E)\to A$, let $K\le A$, and let $\chi:A\to\mathrm{Circle}$. Assume:

1. for every ring homomorphism $\tau:E\to\mathbb C$ and every $x\in E$,

$$
\tau(x^*)=\overline{\tau(x)};
$$

2. for all $k\in K$, $\chi(k)=1$;
3. for every unitary $z\in E$,

$$
\chi(\iota(z))=\prod_{\tau\in\Psi}\tau(z)^{-1}
$$

as an identity in $\mathbb C$.

Then for all $t\in A$, $h\in\mathbb N$, $z\in\mathrm{unitary}(E)$, and $k\in A$, if $0<h$, $k\in K$, and

$$
t^h=\iota(z)k,
$$

then for every ring homomorphism $s:\mathbb C\to\mathbb C$,

$$
\left\|s(\chi(t))\right\|=1,
$$

where $\chi(t)$ is viewed in $\mathbb C$ and the norm is the complex norm.

Proof: the proof first invokes D7 to obtain the power formula for $\chi(t)$. For each $\tau\in\Psi$, unitarity of $z$ gives $z^*z=1$. Applying $s\circ\tau$ and the star-compatibility assumption gives

$$
\overline{s(\tau(z))}\,s(\tau(z))=1.
$$

Taking norms gives $\|s(\tau(z))\|^2=1$, hence $\|s(\tau(z))\|=1$, using nonnegativity of the norm. Then applying $s$ and the norm to the power formula expresses $\|s(\chi(t))\|^h$ as the product over $\tau$ of $\|s(\tau(z))^{-1}\|$, which is $1$. Since $h>0$ and the norm is nonnegative, $\|s(\chi(t))\|=1$.

---

### D9. `Formalism.HermitianLattices.ModelCocycles.model_cocycle_exponent`

This theorem proves the proposition `ModelCocycleExponent`. Explicitly, let $E$ be a field with characteristic zero and a star ring structure, let $V$ be an additive commutative group, let $h:V\times V\to E$, and let $s\in E$. Assume:

1. for all $x,x',y\in V$,

$$
h(x+x',y)=h(x,y)+h(x',y);
$$

2. for all $x,y\in V$,

$$
h(x,y)=h(y,x)^*;
$$

3. $s^*=-s$.

Then for all $x,y\in V$ and $a,b\in E$, if $a^*=a$, $b^*=b$, and

$$
h(x,y)=\frac{a+bs}{2},
$$

then

$$
\frac b2-\frac{h(x+y,x+y)-h(x,x)-h(y,y)}2
=
\frac{b-a}{2}.
$$

Proof: the proof first derives additivity of $h$ in its second argument:

$$
h(x,y+y')=h(x,y)+h(x,y')
$$

using the Hermitian symmetry, additivity in the first argument, and star additivity. It then computes

$$
h(y,x)=h(x,y)^*=\left(\frac{a+bs}{2}\right)^*
=\frac{a-bs}{2},
$$

using $a^*=a$, $b^*=b$, and $s^*=-s$. Finally it expands

$$
h(x+y,x+y)=h(x,x)+h(x,y)+h(y,x)+h(y,y),
$$

substitutes the two formulas, and simplifies by ring arithmetic to obtain the desired identity.

---

### D10. `Formalism.HermitianLattices.ModelCocycles.isotropic_vector_zero`

This theorem proves the proposition `IsotropicZero`. Explicitly, let $Z,O,M,Q$ be types with $Z$ and $O$ commutative rings, $O$ a star ring, $O$ an algebra over $Z$, $M$ an additive commutative group and an $O$-module, and $Q$ an additive commutative group and a $Z$-module. Let $\varphi:M\to Q$ and $nm:O\to Z$. Assume:

1. the algebra map $Z\to O$ is injective;
2. for all $\alpha\in O$, $\operatorname{algebraMap}(nm(\alpha))=\alpha^*\alpha$;
3. for all $a,a',b\in M$,

$$
\operatorname{cob}_\varphi(a+a',b)=\operatorname{cob}_\varphi(a,b)+\operatorname{cob}_\varphi(a',b);
$$

4. for all $\alpha\in O$ and $a,b\in M$,

$$
\operatorname{cob}_\varphi(\alpha\cdot a,b)=\operatorname{cob}_\varphi(a,\alpha^*\cdot b);
$$

5. for all $\alpha\in O$ and $u\in M$,

$$
\varphi(\alpha\cdot u)=nm(\alpha)\cdot\varphi(u).
$$

Then for all finite types $n$ and $\iota$, every function $f:\iota\to n\to O$ satisfying

$$
\forall e,e'\in\iota,\qquad
\sum_{i\in n} f(e,i)^* f(e',i)=0,
$$

and every $t:\iota\to M$,

$$
\sum_{i\in n}\varphi\left(\sum_{e\in\iota} f(e,i)\cdot t(e)\right)=0.
$$

Proof: the proof introduces all data and notes symmetry of `cob`. From additivity in the first argument and symmetry it derives additivity in the second argument. Injectivity of the algebra map and the norm identity at $0$ give $nm(0)=0$; then the transformation formula gives $\varphi(0)=0$. It defines an additive homomorphism $c(a,b)=\operatorname{cob}_\varphi(a,b)$ in the second variable. The main claim is that for every finite subset $S\subseteq \iota$,

$$
\sum_{i\in n}\varphi\left(\sum_{e\in S} f(e,i)\cdot t(e)\right)=0.
$$

This is proved by induction on $S$. For $S=\varnothing$, all inner sums are $0$, so the claim follows from $\varphi(0)=0$. For $S=\{a\}\cup S'$ with $a\notin S'$, each inner sum splits as $f(a,i)\cdot t(a)+$ the sum over $S'$. Unfolding `cob` writes

$$
\varphi(\text{total})
=
\operatorname{cob}_\varphi(f(a,i)\cdot t(a),\text{rest})
+\varphi(f(a,i)\cdot t(a))
+\varphi(\text{rest}).
$$

The sum of the `rest` terms vanishes by the induction hypothesis. The middle sum vanishes because $\varphi(f(a,i)\cdot t(a))=nm(f(a,i))\cdot\varphi(t(a))$, and injectivity of the algebra map reduces the required identity $\sum_i nm(f(a,i))=0$ to

$$
\sum_i f(a,i)^*f(a,i)=0,
$$

which is the isotropic hypothesis with $e=e'=a$. For the cross-term sum, adjunction gives

$$
\operatorname{cob}_\varphi(f(a,i)\cdot t(a),\text{rest})
=
\operatorname{cob}_\varphi(t(a), f(a,i)^*\cdot\text{rest}).
$$

Additivity of $c$ in the second variable rewrites the double sum, and after swapping sums the inner sum over $i$ for each $e\in S'$ becomes

$$
c\left(t(a),\left(\sum_i f(a,i)^*f(e,i)\right)\cdot t(e)\right),
$$

which is zero by the isotropic hypothesis. Thus the induction claim holds. Taking $S=\iota$ gives the conclusion.

---

### D11. `Formalism.HermitianLattices.ModelCocycles.model_cocycle_order_two`

This theorem proves the proposition `ModelCocycleTwo`. Explicitly, for every $d\in\mathbb N$, if $d\bmod 8=7$, then:

1. there exists $\delta\in\mathbb Q_2$ such that

$$
\delta^2=-(d:\mathbb Q_2);
$$

2. for every $\delta\in\mathbb Q_2$ with $\delta^2=-(d:\mathbb Q_2)$,

$$
\left\|\frac{1-\delta}{2\delta}\right\|\le 1,
\qquad
\left\|\frac{-(1+\delta)}{2\delta}\right\|\le 1,
$$

and for all $a,b\in\mathbb Q_2$,

$$
\frac{1-\delta}{2\delta}\cdot\frac{a+b\delta}{2}
+
\frac{-(1+\delta)}{2\delta}\cdot\frac{a-b\delta}{2}
=
\frac{b-a}{2}.
$$

Here the norm is the $2$-adic norm on $\mathbb Q_2$.

Proof: since $d\equiv 7\pmod 8$, write $d+1=8m$. The existence of a $2$-adic square root of $-d$ is proved by Hensel’s lemma for the polynomial $X^2+d$ over $\mathbb Z_2$ at the point $1$. The value at $1$ is $1+d=8m$, whose $2$-adic norm is at most $1/8$, while the derivative at $1$ is $2$, whose norm is $1/2$. Thus Hensel’s condition holds, and the resulting root in $\mathbb Z_2$ gives $\delta\in\mathbb Q_2$ with $\delta^2=-d$.

For an arbitrary root $\delta$, the proof first observes that $d$ is odd, so $\|d\|=1$. From $\delta^2=-d$ it gets $\|\delta\|^2=1$, hence $\|\delta\|=1$ and $\delta\neq 0$. Thus $\delta$ lies in $\mathbb Z_2$. The equation $\delta^2=-d$ and $d+1=8m$ give

$$
(1-\delta)(1+\delta)=1-\delta^2=1+d=2\cdot(4m).
$$

Since $2$ is prime in $\mathbb Z_2$, it divides one of the factors; because the two factors differ by $2$, it divides both. Hence $1-\delta=2c$ and $1+\delta=2c'$ for some $c,c'\in\mathbb Z_2$. Therefore

$$
\frac{1-\delta}{2\delta}=\frac{c}{\delta},
\qquad
\frac{-(1+\delta)}{2\delta}=-\frac{c'}{\delta},
$$

and these have norm at most $1$ because $c,c'\in\mathbb Z_2$ and $\|\delta\|=1$. The final displayed identity is pure field algebra: after clearing denominators, both sides reduce to $(b-a)/2$.

---

### D12. `Formalism.HermitianLattices.ModelCocycles.jets_of_log_unit`

This theorem proves the proposition `JetsOfLogUnit`. Explicitly, let $K$ be a field of characteristic zero, let $R\le K$ be a subring, and let $U,f$ be formal power series over $K$. Assume:

1. for every $n$, the coefficient of $X^n$ in $U$ lies in $R$;
2. the constant coefficient of $U$ is $1$;
3. $\frac{d}{dX}f\cdot U=\frac{d}{dX}U$.

Then for every $n\in\mathbb N$ with $1\le n$,

$$
(n!:\!K)\cdot [X^n]f\in R.
$$

Proof: let $g=\frac{d}{dX}f$. The proof first shows by strong induction on $n$ that every coefficient of $g$ lies in $R$. From the identity $gU=\frac{d}{dX}U$, taking the coefficient of $X^n$ and isolating the term involving the constant coefficient of $U$ gives

$$
[X^n]g
=
(n+1)[X^{n+1}]U
-
\sum_{x<n} [X^x]g\cdot [X^{n-x}]U.
$$

The first term lies in $R$ because coefficients of $U$ lie in $R$, and each summand lies in $R$ by the induction hypothesis and the coefficient hypothesis. Hence $[X^n]g\in R$.

Now for $n\ge 1$, write $n=k+1$. The coefficient identity for the derivative gives

$$
[X^k]g=(k+1)[X^{k+1}]f.
$$

Multiplying by $k!$ and using $(k+1)! = k!(k+1)$, one obtains

$$
((k+1)!:\!K)\cdot [X^{k+1}]f
=
(k!:\!K)\cdot [X^k]g.
$$

Since $k!\in R$ and $[X^k]g\in R$, the right side lies in $R$. This is the desired statement.

---

### D13. `Formalism.HermitianLattices.ModelCocycles.teichmuller_unit_all_primes`

This theorem proves the proposition `EpsTeichAll`. Explicitly, for every prime $p$, if $p\neq 2$, then for every element

$$
\varepsilon\in W_p(\overline{\mathbb F_p})
$$

of the Witt vectors over the algebraic closure of $\mathbb F_p$, if

$$
\varepsilon^{p^2-1}=-1,
$$

then

$$
\operatorname{frob}(\operatorname{frob}(\varepsilon))=-\varepsilon,
$$

where $\operatorname{frob}$ is the Witt-vector Frobenius.

Proof: the theorem is obtained by applying the private auxiliary lemma `witt_frobenius_sq_eq_neg` to the field $k=\overline{\mathbb F_p}$. That auxiliary lemma states that for any field $k$ of characteristic $p$ with perfect ring structure, any odd prime $p$, and any $\varepsilon\in W_p(k)$ satisfying $\varepsilon^{p^2-1}=-1$, one has $\operatorname{frob}(\operatorname{frob}(\varepsilon))=-\varepsilon$.

The auxiliary proof is as follows. Put $N=p^2-1$. Since $p$ is an odd prime, $N$ is even and $N+1=p^2$. Let

$$
a=\operatorname{frob}(\operatorname{frob}(\varepsilon)),
\qquad
b=-\varepsilon.
$$

The assumption and multiplicativity of Frobenius give $a^N=-1$. Since $N$ is even, $b^N=(-1)^N\varepsilon^N=-1$. Hence $a^N=b^N$. The geometric-sum identity gives

$$
(a-b)\sum_{i=0}^{N-1}a^i b^{N-1-i}=0.
$$

Witt vectors over a field form a domain, so either $a-b=0$, which is the conclusion, or the geometric sum is zero. In the second case, apply the constant-coefficient map $c$. It satisfies $c(\operatorname{frob}(x))=c(x)^p$. From the definitions and $a^N=b^N=-1$, one gets $c(a)=c(b)$ and $c(b)^N=-1$. Applying $c$ to the zero geometric sum makes every summand equal to $c(b)^{N-1}$, so

$$
N\cdot c(b)^{N-1}=0.
$$

In characteristic $p$, $N=p^2-1$ is $-1$, hence $c(b)^{N-1}=0$. Since $N>1$, this forces $c(b)=0$, contradicting $c(b)^N=-1$. Thus the second case is impossible, and $a=b$, i.e. $\operatorname{frob}(\operatorname{frob}(\varepsilon))=-\varepsilon$.
