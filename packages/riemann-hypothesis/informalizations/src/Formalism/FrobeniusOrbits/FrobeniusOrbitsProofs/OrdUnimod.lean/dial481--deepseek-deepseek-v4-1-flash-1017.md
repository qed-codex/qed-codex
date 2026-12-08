---
module: "src/Formalism/FrobeniusOrbits/FrobeniusOrbitsProofs/OrdUnimod.lean"
declarations: ["Formalism.FrobeniusOrbits.OrdUnimod.mem_one_iff'", "Formalism.FrobeniusOrbits.OrdUnimod.integ_iff", "Formalism.FrobeniusOrbits.OrdUnimod.smul_ne_bot", "Formalism.FrobeniusOrbits.OrdUnimod.mem_inv_smul", "Formalism.FrobeniusOrbits.hostOrdinary", "Formalism.FrobeniusOrbits.hostUnimodular"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "45b8b539654ffed0b82225df5a317a0065549a04c10f8d511dee6c9ac768118a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

The module is a `noncomputable` section. It opens the namespaces `NumberField`, `IntermediateField`, and `Ideal`, and uses the scoped notations `Pointwise` and `nonZeroDivisors`. The main namespace is `Formalism.FrobeniusOrbits`. The first four declarations are in the nested namespace `Formalism.FrobeniusOrbits.OrdUnimod`; after that namespace is closed, the last two declarations are in `Formalism.FrobeniusOrbits` and use the `OrdUnimod` results.

For D1–D4 the ambient variables are natural numbers `e q d`, a type `L` with `Field L` and `NumberField L`, and elements `ζ a b : L`. The type `L` is introduced as `L : Type`. We write $E=\operatorname{hostE}\zeta a b$. The notation $\mathcal O_E$ denotes the ring of integers of $E$. The type

$$
\operatorname{FractionalIdeal}(\mathcal O_E)^0 E
$$

is the type of fractional ideals of $E$ whose denominators are the nonzero divisors of $\mathcal O_E$. The expression $\sigma \bullet B$ denotes the pointwise action of a $\mathbb Q$-algebra automorphism $\sigma$ of $E$ on an ideal $B$ of $\mathcal O_E$. The variables `e q d` do not occur in the statements of D1–D4.

D5 and D6 are theorems with no explicit arguments; they prove the named propositions `HostOrdinary` and `HostUnimodular`, respectively. Their definitions quantify over the data described in the reference material.

## D1. `Formalism.FrobeniusOrbits.OrdUnimod.mem_one_iff'`

Let $L$ be a number field, let $\zeta,a,b\in L$, and put $E=\operatorname{hostE}\zeta a b$. For every $t\in E$,

$$
t\in \left(1:\operatorname{FractionalIdeal}(\mathcal O_E)^0 E\right)
\quad\Longleftrightarrow\quad
\operatorname{IsIntegral}\mathbb Z\, t .
$$

Thus an element of $E$ lies in the unit fractional ideal if and only if it is integral over $\mathbb Z$.

Proof: rewrite membership in the unit fractional ideal using `FractionalIdeal.mem_one_iff`, then rewrite the resulting condition using `IsIntegralClosure.isIntegral_iff` for the integral closure $\mathcal O_E$. This identifies membership in the unit fractional ideal with lying in the image of $\mathcal O_E$, equivalently with being integral over $\mathbb Z$.

## D2. `Formalism.FrobeniusOrbits.OrdUnimod.integ_iff`

Let $E=\operatorname{hostE}\zeta a b$. For every $\mathbb Q$-algebra automorphism

$$
\sigma:E\simeq_{\mathbb Q} E
$$

and every $t\in E$,

$$
\operatorname{IsIntegral}\mathbb Z\,(\sigma t)
\quad\Longleftrightarrow\quad
\operatorname{IsIntegral}\mathbb Z\, t .
$$

So integrality over $\mathbb Z$ is invariant under every $\mathbb Q$-algebra automorphism of $E$.

Proof: apply `isIntegral_algEquiv` to the $\mathbb Z$-algebra equivalence obtained by restricting $\sigma$ to $\mathbb Z$. Equivalently, one direction maps an integrality relation for $t$ along $\sigma$, and the reverse direction maps an integrality relation for $\sigma t$ along $\sigma^{-1}$.

## D3. `Formalism.FrobeniusOrbits.OrdUnimod.smul_ne_bot`

Let $E=\operatorname{hostE}\zeta a b$. For every $\mathbb Q$-algebra automorphism $\sigma$ of $E$, every ideal $B$ of $\mathcal O_E$, and every hypothesis $B\ne \bot$,

$$
\sigma\bullet B \ne \bot .
$$

Thus the pointwise image of a nonzero ideal under an automorphism is again nonzero.

Proof: suppose $\sigma\bullet B=\bot$. Apply $\sigma^{-1}$ to both sides. Using the fact that the action is a group action, $\sigma^{-1}\bullet(\sigma\bullet B)=B$. On the other hand, the pointwise action sends the bottom ideal to the bottom ideal. Hence $B=\bot$, contradicting $B\ne\bot$.

## D4. `Formalism.FrobeniusOrbits.OrdUnimod.mem_inv_smul`

Let $E=\operatorname{hostE}\zeta a b$. Let $\sigma$ be a $\mathbb Q$-algebra automorphism of $E$, let $B$ be an ideal of $\mathcal O_E$, assume $B\ne\bot$, and let $y\in E$. Then

$$
\sigma y \in \left((\sigma\bullet B:\operatorname{Ideal}\mathcal O_E)
  :\operatorname{FractionalIdeal}(\mathcal O_E)^0 E\right)^{-1}
\quad\Longleftrightarrow\quad
y \in \left((B:\operatorname{Ideal}\mathcal O_E)
  :\operatorname{FractionalIdeal}(\mathcal O_E)^0 E\right)^{-1}.
$$

That is, after transporting the integral ideal $B$ by $\sigma$, the inverse fractional ideal is transported correspondingly.

Proof: first note the compatibility

$$
\operatorname{algebraMap}_{\mathcal O_E,E}(\sigma\bullet z)
=
\sigma\bigl(\operatorname{algebraMap}_{\mathcal O_E,E}(z)\bigr)
\qquad(z\in\mathcal O_E),
$$

which follows from the definition of the action of $\sigma$ on $\mathcal O_E$. The coercions of $B$ and $\sigma\bullet B$ to fractional ideals are nonzero: for $B$ this is the hypothesis $B\ne\bot$, and for $\sigma\bullet B$ it follows from D3 and `FractionalIdeal.coeIdeal_ne_zero`.

Rewrite both sides using `FractionalIdeal.mem_inv_iff` for these nonzero fractional ideals. This reduces the desired equivalence to a statement about all products with elements of the ideal lying in the unit fractional ideal. Use D1 to replace membership in the unit fractional ideal by integrality over $\mathbb Z$, and use D2 to transport integrality across $\sigma$.

For the forward direction, assume $\sigma y\in(\sigma\bullet B)^{-1}$. Given $z\in B$, the element $\sigma\bullet z$ lies in $\sigma\bullet B$. The inverse-fractional-ideal hypothesis gives integrality of $(\sigma y)\operatorname{algebraMap}(\sigma\bullet z)$. Rewriting with the compatibility and D2 gives integrality of $y\operatorname{algebraMap}z$, hence $y\in B^{-1}$.

For the reverse direction, assume $y\in B^{-1}$. Given $w\in\sigma\bullet B$, write $w=\sigma\bullet w'$ with $w'\in\sigma\bullet B$; equivalently use that $\sigma^{-1}\bullet w'\in B$. Applying the hypothesis $y\in B^{-1}$ to $\sigma^{-1}\bullet w'$, and rewriting $w'=\sigma(\sigma^{-1}\bullet w')$ with the compatibility and D2, gives integrality of $(\sigma y)\operatorname{algebraMap}w'$. Hence $\sigma y\in(\sigma\bullet B)^{-1}$.

## D5. `Formalism.FrobeniusOrbits.hostOrdinary`

The theorem has no explicit arguments and proves

$$
\texttt{Formalism.FrobeniusOrbits.HostOrdinary}.
$$

Unfolded, it states the following. For all $e,q,d\in\mathbb N$ satisfying `HostHyp q d`, for every number field $L$ and all $\zeta,a,b\in L$ satisfying

$$
\texttt{IsLayer}(e+2,q,d,\zeta,a,b),
$$

for every prime $p$ and every prime ideal $P$ of $\mathcal O_E$, where $E=\operatorname{hostE}\zeta a b$, lying over $p\mathbb Z$, the following are equivalent:

1. For all $\mathbb Q$-algebra automorphisms $\sigma,\tau$ of $E$, if $\tau$ stabilizes $P$, then
   

$$
\operatorname{galE}(e,\zeta,a,b)(\sigma\tau)\in \Psi_e
   \quad\Longleftrightarrow\quad
   \operatorname{galE}(e,\zeta,a,b)(\sigma)\in \Psi_e .
$$

2. The number of primes of $\mathcal O_{\operatorname{Kd}b}$ lying over $p\mathbb Z$ is $2$.

Proof outline. Fix the data. From `HostHyp q d` obtain `HypOdd q d`: $q,d$ are odd primes, $q\ne d$, and the stated congruence and Jacobi conditions hold. In particular $q\ne2$ and $d\ne2$.

Use `hostGalois` to obtain that `galE` is multiplicative and bijective. From multiplicativity and bijectivity, derive

$$
\operatorname{galE}(1)=1.
$$

Use `mem_Psi_iff`, or equivalently the fact that `Psi e` is the kernel of the second-coordinate character, to know

$$
g\in\Psi_e \quad\Longleftrightarrow\quad g_{1,2}=1.
$$

Let $P$ be fixed and let $\operatorname{Stab}(P)$ be its stabilizer. The displayed condition in item 1 is first reduced to the simpler condition

$$
(\ast)\qquad
\forall \tau\in\operatorname{Stab}(P),\quad
\operatorname{galE}(\tau)\in\Psi_e .
$$

Indeed, if $(\ast)$ holds, then for $\tau\in\operatorname{Stab}(P)$ the factor $\operatorname{galE}(\tau)$ lies in the subgroup $\Psi_e$, so membership of $\operatorname{galE}(\sigma\tau)=\operatorname{galE}(\sigma)\operatorname{galE}(\tau)$ in $\Psi_e$ is equivalent to membership of $\operatorname{galE}(\sigma)$. Conversely, apply the original condition with $\sigma=1$, using $\operatorname{galE}(1)=1$ and $1\in\Psi_e$.

Next use `hostSplitK_of` together with `hostFrob_of hostGalois hostGalSpec` to obtain `HostSplitK` for this layer. Use `hostFrob_of hostGalois hostGalSpec` to obtain `HostFrob` for this layer. Use `hostDecomp` to obtain the descriptions of stabilizers of primes over $2,q,d$.

The proof splits into cases.

- If $p=2$, then the description from `hostDecomp` for primes over $2$ gives directly that every $\tau$ stabilizing $P$ satisfies $\operatorname{galE}(\tau)\in\Psi_e$. Thus $(\ast)$ is true. The first clause of `HostSplitK`, evaluated at $p=2$, gives that the number of primes over $2$ in $\mathcal O_{\operatorname{Kd}b}$ is $2$. Hence both sides are true.

- If $p=q$, the second clause of `hostDecomp` says that $\tau\in\operatorname{Stab}(P)$ implies the second coordinate of $\operatorname{galE}(\tau)$ is $1$. Hence $\operatorname{galE}(\tau)\in\Psi_e$, so $(\ast)$ is true. The `HostSplitK` clause for the prime $q$ gives that the number of primes over $q$ in $\mathcal O_{\operatorname{Kd}b}$ is $2$. Hence both sides are true.

- If $p=d$, use bijectivity of `galE` to choose $\sigma_0$ with
  

$$
\operatorname{galE}(\sigma_0)=((-1,-1),\operatorname{hcl}(u_d)),
$$

  where $u_d$ is the unit corresponding to $d$ modulo $2^{e+2}$. The third clause of `hostDecomp` shows that $\sigma_0$ stabilizes $P$. If $(\ast)$ held, then $\operatorname{galE}(\sigma_0)\in\Psi_e$, so its second coordinate would be $1$, contradicting $-1\ne1$. Thus $(\ast)$ is false. The `HostSplitK` clause for $d$ gives that the number of primes over $d$ in $\mathcal O_{\operatorname{Kd}b}$ is $1$, so the right-hand side is also false.

- In the remaining case $p\ne2,q,d$, use `HostFrob` to obtain an arithmetic Frobenius element $\varphi$ at $P$. A private auxiliary lemma in the module shows that an arithmetic Frobenius at $P$ stabilizes $P$. The final clause of `HostSplitK` states that for such a Frobenius $\varphi$,
  

$$
\operatorname{galE}(\varphi)\in\Psi_e
  \quad\Longleftrightarrow\quad
  \#\{\text{primes over }p\text{ in }\mathcal O_{\operatorname{Kd}b}\}=2.
$$

  If $(\ast)$ holds, then $\varphi\in\operatorname{Stab}(P)$ gives $\operatorname{galE}(\varphi)\in\Psi_e$, hence the number of primes over $p$ is $2$. Conversely, if that number is $2$, the same `HostSplitK` clause gives $\operatorname{galE}(\varphi)\in\Psi_e$. The first clause of `HostSplitK`, evaluated at $p$, then yields
  

$$
\operatorname{jacobiSym}(-d,p)=1.
$$

  A second private auxiliary lemma states: under the present `HypOdd` and `IsLayer` hypotheses, if $p$ is prime, $p\ne2,d$, $P$ lies over $p$, $\operatorname{jacobiSym}(-d,p)=1$, and $\tau$ stabilizes $P$, then the second coordinate of $\operatorname{galE}(\tau)$ is $1$. Applying this to an arbitrary $\tau\in\operatorname{Stab}(P)$ gives $\operatorname{galE}(\tau)\in\Psi_e$, proving $(\ast)$.

The second private auxiliary lemma is proved by choosing an integral element $\beta\in\mathcal O_E$ mapping to $b$, so that $\beta^2=-d$. Assuming the second coordinate of $\operatorname{galE}(\tau)$ is $-1$, one gets $\tau(b)=-b$. From $\operatorname{jacobiSym}(-d,p)=1$, $-d$ is a square modulo $p$, so choose $r$ with $p\mid r^2+d$. Then $(\beta-r)(\beta+r)\in P$. Since $P$ is prime, either $\beta-r\in P$ or $\beta+r\in P$. Applying $\tau$ to the first possibility gives $-\beta-r\in P$, and then the difference of the two elements produces $4d\in P$, forcing $p\mid 4d$, contradicting $p\ne2,d$. The other possibility is handled similarly. Hence the second coordinate cannot be $-1$, so it is $1$.

## D6. `Formalism.FrobeniusOrbits.hostUnimodular`

The theorem has no explicit arguments and proves

$$
\texttt{Formalism.FrobeniusOrbits.HostUnimodular}.
$$

Unfolded, it states the following. For all $e,q,d\in\mathbb N$ satisfying `HostHyp q d`, for every number field $L$ and all $\zeta,a,b\in L$ satisfying

$$
\texttt{IsLayer}(e+2,q,d,\zeta,a,b),
$$

put $E=\operatorname{hostE}\zeta a b$ and $K=\operatorname{KinE}\zeta a b$. For every $\mathbb Q$-algebra automorphism $\sigma$ of $E$ with

$$
\operatorname{galE}(e,\zeta,a,b)(\sigma)=\operatorname{cc}(e),
$$

and for every ideal $\mathfrak b$ of $\mathcal O_E$ satisfying

$$
\operatorname{differentIdeal}(\mathcal O_K,\mathcal O_E)
=
\mathfrak b\,(\sigma\bullet\mathfrak b),
$$

one has, for every $x\in E$,

$$
x\in \left(\mathfrak b:\operatorname{FractionalIdeal}(\mathcal O_E)^0 E\right)^{-1}
$$

if and only if for every

$$
y\in \left(\mathfrak b:\operatorname{FractionalIdeal}(\mathcal O_E)^0 E\right)^{-1},
$$

the trace

$$
\operatorname{Trace}_{E/K}(x\,\sigma y)
$$

lies in the image of $\mathcal O_K$ under the algebra map $\mathcal O_K\to K$.

Proof outline. The proof begins by making the fraction-ring lift algebra and scalar-tower instances `FractionRing.liftAlgebra` and `FractionRing.isScalarTower_liftAlgebra` local instances. Let

$$
I=(\mathfrak b:\operatorname{FractionalIdeal}(\mathcal O_E)^0 E),
\qquad
J=(\sigma\bullet\mathfrak b:\operatorname{FractionalIdeal}(\mathcal O_E)^0 E),
$$

and let

$$
D=\operatorname{dual}_{\mathcal O_K,K}
(1:\operatorname{FractionalIdeal}(\mathcal O_E)^0 E).
$$

First show $D\ne0$, using `FractionalIdeal.dual_ne_zero` applied to the unit fractional ideal.

Coerce the hypothesis

$$
\operatorname{differentIdeal}(\mathcal O_K,\mathcal O_E)
=
\mathfrak b\,(\sigma\bullet\mathfrak b)
$$

to fractional ideals. Using `FractionalIdeal.coeIdeal_mul` and `coeIdeal_differentIdeal`, obtain

$$
I J = D^{-1}.
$$

In particular $I J\ne0$. Hence each factor is nonzero, so $I\ne0$ and $J\ne0$; consequently $\mathfrak b\ne\bot$ by `FractionalIdeal.coeIdeal_ne_zero`.

From $I J=D^{-1}$ one gets

$$
D=(I J)^{-1}.
$$

A calculation using `FractionalIdeal.dual_eq_mul_inv` gives

$$
\operatorname{dual}_{\mathcal O_K,K}(J^{-1})=I^{-1}.
$$

Therefore, for any $z\in E$, the condition $z\in I^{-1}$ is equivalent, by rewriting with the previous equality and `FractionalIdeal.mem_dual`, to the condition

$$
\forall w\in J^{-1},\quad
\operatorname{Trace}_{E/K}(z w)
\in
\operatorname{image}\bigl(\mathcal O_K\to K\bigr).
$$

This is the form used at the end.

It remains to translate between $w\in J^{-1}=(\sigma\bullet\mathfrak b)^{-1}$ and $y\in I^{-1}=\mathfrak b^{-1}$. This is exactly D4 `mem_inv_smul`: for $y\in E$,

$$
\sigma y\in(\sigma\bullet\mathfrak b)^{-1}
\quad\Longleftrightarrow\quad
y\in\mathfrak b^{-1}.
$$

Thus, assuming the trace condition for all $w\in J^{-1}$, one obtains it for all $y\in I^{-1}$ by taking $w=\sigma y$. Conversely, assuming the trace condition for all $y\in I^{-1}$, one obtains it for all $w\in J^{-1}$ by taking $y=\sigma^{-1}w$, using D4 to see $y\in I^{-1}$, and then using $\sigma y=w$. This proves the required equivalence.
