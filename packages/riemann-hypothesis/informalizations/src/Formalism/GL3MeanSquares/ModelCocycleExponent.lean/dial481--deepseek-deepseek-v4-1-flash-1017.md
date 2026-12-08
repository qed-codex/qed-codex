---
module: "src/Formalism/GL3MeanSquares/ModelCocycleExponent.lean"
declarations: ["Formalism.HermitianLattices.ModelCocycles.GenusOneCharacter", "Formalism.HermitianLattices.ModelCocycles.EpsTeichAll"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b36285120278e52da807f83417c3aaff9858f863d7dec245536c69572d0806f7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 13, "undecided": 4, "verified": 2, "wrong": 7}
---

# Setting

All declarations live in the namespace `Formalism.HermitianLattices.ModelCocycles`. The module opens `Finset` and `Formalism.HermitianLattices.IntegralLatticeDensity`, so finite sums and products and the imported coboundary function are available unqualified. There are no ambient variables or hypotheses outside the individual declarations. Every declaration is a plain definition of a closed proposition; none is a theorem, structure, class, instance, or marked noncomputable.

In the statements below, binders written with parentheses in the original are explicit quantifiers; binders written in square brackets are implicit typeclass instance arguments. Every type variable denoted `Type` in the source is a universe-polymorphic Lean type, not required to be `Type 0` or to lie in an arbitrary `Sort`.

I write $\operatorname{cob}_\varphi(a,b)$ for the imported function `Formalism.HermitianLattices.IntegralLatticeDensity.cob φ a b`. I write $\operatorname{star}$ for the star operation, $\operatorname{algebraMap}_{Z,O}$ for the algebra map $Z\to O$, and $O^\times$ for the unit group of $O$.

## D1. `Formalism.HermitianLattices.ModelCocycles.AdjointFromNorm`

Defines the proposition: for all types $Z,O,M,Q$ with the instance assumptions, in order, that $Z$ is a commutative ring, $O$ is a commutative ring, $O$ has a star-ring structure, $O$ is a $Z$-algebra, $M$ is an additive commutative group, $M$ is an $O$-module, $Q$ is an additive commutative group, and $Q$ is a $Z$-module; for all $\varphi:M\to Q$ and $\mathrm{nm}:O\to Z$, if

1. for every $\alpha:O$,
   

$$
\operatorname{algebraMap}_{Z,O}(\mathrm{nm}(\alpha))=\operatorname{star}(\alpha)\alpha,
$$

2. for every $z:Z$ and $a,b:M$,
   

$$
\operatorname{cob}_\varphi(a,\operatorname{algebraMap}_{Z,O}(z)\bullet b)
   =z\bullet \operatorname{cob}_\varphi(a,b),
$$

then for every unit $\alpha:O^\times$, if for every $u:M$,

$$
\varphi(\alpha\bullet u)=\mathrm{nm}(\alpha)\bullet \varphi(u),
$$

then for every $a,b:M$,

$$
\operatorname{cob}_\varphi(\alpha\bullet a,b)
=
\operatorname{cob}_\varphi(a,\operatorname{star}(\alpha)\bullet b),
$$

where $\alpha$ in the last two displays is coerced from $O^\times$ to $O$.

## D2. `Formalism.HermitianLattices.ModelCocycles.AdjointAdd`

Defines the proposition: for all types $O,M,Q$ with the instance assumptions, in order, that $O$ is a commutative ring, $O$ has a star-ring structure, $M$ is an additive commutative group, $M$ is an $O$-module, and $Q$ is an additive commutative group; for all $\varphi:M\to Q$, if

$$
\forall a,a',b:M,\quad
\operatorname{cob}_\varphi(a+a',b)
=
\operatorname{cob}_\varphi(a,b)+\operatorname{cob}_\varphi(a',b),
$$

then for all $\alpha,\alpha':O$, if

$$
\forall a,b:M,\quad
\operatorname{cob}_\varphi(\alpha\bullet a,b)
=
\operatorname{cob}_\varphi(a,\operatorname{star}(\alpha)\bullet b)
$$

and

$$
\forall a,b:M,\quad
\operatorname{cob}_\varphi(\alpha'\bullet a,b)
=
\operatorname{cob}_\varphi(a,\operatorname{star}(\alpha')\bullet b),
$$

then

$$
\forall a,b:M,\quad
\operatorname{cob}_\varphi((\alpha+\alpha')\bullet a,b)
=
\operatorname{cob}_\varphi(a,\operatorname{star}(\alpha+\alpha')\bullet b).
$$

## D3. `Formalism.HermitianLattices.ModelCocycles.SplitVanish`

Defines the proposition: for all types $Z,M,Q$ with the instance assumptions, in order, that $Z$ is a commutative ring, $M$ is an additive commutative group, $M$ is a $Z$-module, $Q$ is an additive commutative group, and $Q$ is a $Z$-module; for all $\varphi:M\to Q$ and $a,\bar a:Z$, if

1. for all $x,x',y:M$,
   

$$
\operatorname{cob}_\varphi(x+x',y)
   =
   \operatorname{cob}_\varphi(x,y)+\operatorname{cob}_\varphi(x',y),
$$

2. for all $z:Z$ and $x,y:M$,
   

$$
\operatorname{cob}_\varphi(z\bullet x,y)
   =
   z\bullet \operatorname{cob}_\varphi(x,y),
$$

3. for all $x,y:M$,
   

$$
\operatorname{cob}_\varphi(a\bullet x,y)
   =
   \operatorname{cob}_\varphi(x,\bar a\bullet y),
$$

4. $a-\bar a$ is a unit in $Z$,
5. for all $u:M$, $\varphi(-u)=\varphi(u)$,
6. $\varphi(0)=0$,
7. for all $x:Q$, if $x+x=0$, then $x=0$,

then

$$
\bigl(\forall x,y:M,\ \operatorname{cob}_\varphi(x,y)=0\bigr)
\quad\text{and}\quad
\bigl(\forall u:M,\ \varphi(u)=0\bigr).
$$

## D4. `Formalism.HermitianLattices.ModelCocycles.IsotropicZero`

Defines the proposition: for all types $Z,O,M,Q$ with the instance assumptions, in order, that $Z$ is a commutative ring, $O$ is a commutative ring, $O$ has a star-ring structure, $O$ is a $Z$-algebra, $M$ is an additive commutative group, $M$ is an $O$-module, $Q$ is an additive commutative group, and $Q$ is a $Z$-module; for all $\varphi:M\to Q$ and $\mathrm{nm}:O\to Z$, if

1. the algebra map $Z\to O$ is injective,
2. for every $\alpha:O$,
   

$$
\operatorname{algebraMap}_{Z,O}(\mathrm{nm}(\alpha))
   =
   \operatorname{star}(\alpha)\alpha,
$$

3. for all $a,a',b:M$,
   

$$
\operatorname{cob}_\varphi(a+a',b)
   =
   \operatorname{cob}_\varphi(a,b)+\operatorname{cob}_\varphi(a',b),
$$

4. for all $\alpha:O$ and $a,b:M$,
   

$$
\operatorname{cob}_\varphi(\alpha\bullet a,b)
   =
   \operatorname{cob}_\varphi(a,\operatorname{star}(\alpha)\bullet b),
$$

5. for all $\alpha:O$ and $u:M$,
   

$$
\varphi(\alpha\bullet u)=\mathrm{nm}(\alpha)\bullet \varphi(u),
$$

then for all finite types $n,\iota$ and all $f:\iota\to n\to O$, if

$$
\forall e,e':\iota,\quad
\sum_{i:n}\operatorname{star}(f(e,i))f(e',i)=0,
$$

then for every $t:\iota\to M$,

$$
\sum_{i:n}
\varphi\left(\sum_{e:\iota} f(e,i)\bullet t(e)\right)
=
0.
$$

## D5. `Formalism.HermitianLattices.ModelCocycles.CrossTermsVanish`

Defines the proposition: for all types $M,N,Q$ with the instance assumptions that $M,N,Q$ are additive commutative groups; for all $\Phi:M\times N\to Q$, if

1. for all $a,a',b:M\times N$,
   

$$
\operatorname{cob}_\Phi(a+a',b)
   =
   \operatorname{cob}_\Phi(a,b)+\operatorname{cob}_\Phi(a',b),
$$

2. for all $x:M$ and $y:N$,
   

$$
\Phi(-x,y)=\Phi(x,y),
$$

then for all $x:M$ and $y:N$,

$$
\operatorname{cob}_\Phi((x,0),(0,y))
+
\operatorname{cob}_\Phi((x,0),(0,y))
=0.
$$

## D6. `Formalism.HermitianLattices.ModelCocycles.EqualPowers`

Defines the proposition: for all types $R,\sigma$ with the instance assumptions that $R$ is a commutative ring, an integral domain, and has characteristic zero; for all $N:\mathbb N$ and all multivariate formal power series $f,g\in R[[\sigma]]$, if

1. $0<N$,
2. the constant coefficient of $f$ is $1$,
3. the constant coefficient of $g$ is $1$,
4. $f^N=g^N$,

then $f=g$.

## D7. `Formalism.HermitianLattices.ModelCocycles.JetsOfLogUnit`

Defines the proposition: for all types $K$ with the instance assumptions that $K$ is a field of characteristic zero; for every subring $R\subseteq K$ and every pair of univariate formal power series $U,f\in K[[X]]$, if

1. for every $n:\mathbb N$, the coefficient of $X^n$ in $U$ lies in $R$,
2. the constant coefficient of $U$ is $1$,
3. the formal derivative of $f$ times $U$ equals the formal derivative of $U$,

then for every $n:\mathbb N$ with $1\le n$,

$$
(n!)\cdot \operatorname{coeff}_n(f)\in R,
$$

where $n!$ is regarded as an element of $K$.

## D8. `Formalism.HermitianLattices.ModelCocycles.GenusOneCharacter`

Defines the proposition: for every $x\in(\mathbb Z/2\mathbb Z)\times(\mathbb Z/2\mathbb Z)$,

$$
\bigl(\text{if }x=0\text{ then }1\text{ else }-1\bigr)
\cdot (-1)^{\operatorname{val}(x_1+x_2)}
=
(-1)^{\operatorname{val}(x_1x_2)},
$$

where $x_1,x_2$ are the two components of $x$ in $\mathbb Z/2\mathbb Z$, the sums and products are taken in $\mathbb Z/2\mathbb Z$, and $\operatorname{val}$ is the natural representative in $\{0,1\}$. The equality is in $\mathbb Z$.

## D9. `Formalism.HermitianLattices.ModelCocycles.EpsTeichAll`

Defines the proposition: for every natural number $p$ with $p$ prime, if $p\ne 2$, then for every Witt vector

$$
\varepsilon\in W_p(\overline{\mathbb F_p}),
$$

where $\overline{\mathbb F_p}$ is the algebraic closure of $\mathbb Z/p\mathbb Z$, if

$$
\varepsilon^{p^2-1}=-1,
$$

then

$$
\operatorname{frobenius}(\operatorname{frobenius}(\varepsilon))=-\varepsilon.
$$

The Frobenius maps are the Witt-vector Frobenius maps, and all equalities are in the Witt-vector ring.

## D10. `Formalism.HermitianLattices.ModelCocycles.ChiPower`

Defines the proposition: for all types $E,A$ with the instance assumptions that $E$ is a field with a star-ring structure and $A$ is a commutative group; for every finite set $\Psi$ of ring homomorphisms $E\to\mathbb C$, every group homomorphism $\iota:\operatorname{unitary}(E)\to A$, every subgroup $K\le A$, and every group homomorphism $\chi:A\to \mathrm{Circle}$, if

1. for every $k\in K$, $\chi(k)=1$,
2. for every unitary $z\in \operatorname{unitary}(E)$,
   

$$
\chi(\iota(z))
   =
   \prod_{\tau\in\Psi}\tau(z)^{-1},
$$

   with both sides regarded in $\mathbb C$,

then for every $t:A$, $h:\mathbb N$, $z\in\operatorname{unitary}(E)$, and $k:A$, if $k\in K$ and

$$
t^h=\iota(z)k
$$

in $A$, then

$$
\chi(t)^h
=
\prod_{\tau\in\Psi}\tau(z)^{-1}
$$

in $\mathbb C$, where $\chi(t)\in\mathrm{Circle}$ is coerced to $\mathbb C$.

## D11. `Formalism.HermitianLattices.ModelCocycles.ChiModulusAll`

Defines the proposition: for all types $E,A$ with the instance assumptions that $E$ is a field with a star-ring structure and $A$ is a commutative group; for every finite set $\Psi$ of ring homomorphisms $E\to\mathbb C$, every group homomorphism $\iota:\operatorname{unitary}(E)\to A$, every subgroup $K\le A$, and every group homomorphism $\chi:A\to \mathrm{Circle}$, if

1. every ring homomorphism $\tau:E\to\mathbb C$ satisfies
   

$$
\tau(\operatorname{star}(x))
   =
   \overline{\tau(x)}
   \quad\text{for all }x:E,
$$

   where the bar is complex conjugation,
2. for every $k\in K$, $\chi(k)=1$,
3. for every unitary $z\in\operatorname{unitary}(E)$,
   

$$
\chi(\iota(z))
   =
   \prod_{\tau\in\Psi}\tau(z)^{-1}
$$

   in $\mathbb C$,

then for every $t:A$, positive $h:\mathbb N$, $z\in\operatorname{unitary}(E)$, and $k:A$, if $k\in K$ and

$$
t^h=\iota(z)k
$$

in $A$, then for every ring homomorphism $s:\mathbb C\to\mathbb C$,

$$
\left\|s\bigl(\chi(t)\bigr)\right\|=1,
$$

where $\chi(t)\in\mathrm{Circle}$ is coerced to $\mathbb C$ before applying $s$, and the norm is the complex absolute value.

## D12. `Formalism.HermitianLattices.ModelCocycles.ModelCocycleExponent`

Defines the proposition: for all types $E,V$ with the instance assumptions that $E$ is a field of characteristic zero with a star-ring structure and $V$ is an additive commutative group; for every function $h:V\to V\to E$ and every $s:E$, if

1. for all $x,x',y:V$,
   

$$
h(x+x',y)=h(x,y)+h(x',y),
$$

2. for all $x,y:V$,
   

$$
h(x,y)=\operatorname{star}(h(y,x)),
$$

3. $\operatorname{star}(s)=-s$,

then for all $x,y:V$ and $a,b:E$, if $\operatorname{star}(a)=a$, $\operatorname{star}(b)=b$, and

$$
h(x,y)=\frac{a+bs}{2},
$$

then

$$
\frac b2
-
\frac{h(x+y,x+y)-h(x,x)-h(y,y)}2
=
\frac{b-a}{2},
$$

with all arithmetic and division by $2$ taken in $E$.

## D13. `Formalism.HermitianLattices.ModelCocycles.ModelCocycleTwo`

Defines the proposition: for every natural number $d$, if $d\equiv 7\pmod 8$, then

1. there exists $\delta\in\mathbb Q_2$ such that
   

$$
\delta^2=-d,
$$

   where $d$ is regarded as an element of $\mathbb Q_2$;
2. for every $\delta\in\mathbb Q_2$ satisfying $\delta^2=-d$,
   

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

Here $\mathbb Q_2$ is the field of $2$-adic numbers and $\|\cdot\|$ is its $2$-adic norm.
