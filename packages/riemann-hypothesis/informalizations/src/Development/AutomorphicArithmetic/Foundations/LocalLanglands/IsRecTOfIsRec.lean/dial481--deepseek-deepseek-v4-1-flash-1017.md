---
module: "src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/IsRecTOfIsRec.lean"
declarations: ["UpperTheory.Zero.LLC.Toral", "UpperTheory.Zero.LLC.AbConverse"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "4d4022ce0199fc5dcec0dc67c9df614985341ea512741de9a81d8713fb1bb419", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 9, "verified": 2, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `UpperTheory.Zero.LLC`. It opens the ambient namespaces for number fields, Dedekind domains, conjugate self-dual formalism, Galois reciprocity, polynomials, Weil–Deligne representations, local GL representations, local Langlands, and related support notions. It also installs locally, as instances, `GlobalTheory.LocalData.complRel` and `GlobalTheory.LocalData.isLocalField`, so that every adic completion $w.\mathrm{adicCompletion}(E)$ is used as a nonarchimedean local field with its valuation.

All type variables introduced by this module are in `Type` (universe level $0$), not in a universe-polymorphic `Type*`. For D1–D3, $k$ is a type in `Type` equipped with `Field k`, `ValuativeRel k`, `TopologicalSpace k`, and `IsNonarchimedeanLocalField k`. For D4–D11, $E$ and $\Omega$ are types in `Type` with `Field E`, `NumberField E`, `Field Ω`, `Algebra E Ω`, and `IsAlgClosure E Ω`; $A$ is a valuation subring of $\Omega$; $w$ is a height-one spectrum of $\mathcal O_E$; and $h$ is a proof that $A$ is a place over $w$. These are implicit section variables unless a declaration explicitly binds them. We write $w.\mathrm{adicCompletion}(E)$ for the completion of $E$ at $w$. Also `IrrGL k` denotes the sigma-type of irreducible classes for $GL_n(k)$, and for $x\in IrrGL k$, $x.1$ is the dimension $n$.

D1. `UpperTheory.Zero.LLC.GoodCusp`

For $y\in IrrGL(k)$, `GoodCusp(y)` is the proposition that either

$$
y.1=1,
$$

or both of the following hold:

1. There exists a natural number $g$ with a proof that $g$ is prime, and a continuous ring equivalence

$$
i:\mathbb Q_g\simeq k.
$$

2. There exist $y_0\in IrrGL(k)$, a multiplicative character $\chi:k^\times\to\mathbb C^\times$, and a proof $h_\chi$ that $\chi$ is smooth, such that

$$
\mathrm{fixed}(y_0.\mathrm{rep},\; \mathrm{KOne}(k,\mathrm{Fin}(y_0.1)))\ne \bot
$$

and

$$
y=y_0.\mathrm{tw}(\chi,h_\chi).
$$

Here `fixed` is the fixed-vector submodule for the subgroup `KOne`, and `tw` is the twist operation on irreducible local representations.

D2. `UpperTheory.Zero.LLC.Good`

For $x\in IrrGL(k)$, `Good(x)` is the proposition that there exists a multiset $s$ of elements of $IrrGL(k)$ such that

$$
\mathrm{HasSupport}(x.\mathrm{rep},s)
$$

and every $y\in s$ satisfies `GoodCusp(y)`.

D3. `UpperTheory.Zero.LLC.Toral`

For $x\in IrrGL(k)$, `Toral(x)` is the proposition that there exists a multiset $s$ of elements of $IrrGL(k)$ such that

$$
\mathrm{HasSupport}(x.\mathrm{rep},s)
$$

and every $y\in s$ satisfies $y.1=1$. Thus the support consists entirely of one-dimensional irreducibles.

D4. `UpperTheory.Zero.LLC.TypeLaw`

Let $E,\Omega,A,w,h$ be as in Setting, and let

$$
rc:IrrGL(w.\mathrm{adicCompletion}(E))\to WD(h).
$$

The place-over proof $h$ is an explicit parameter of `TypeLaw`; $rc$ is explicit. The proposition `TypeLaw(h,rc)` says the following.

For every type $E'$ in `Type` equipped with `Field E'`, `NumberField E'`, `Algebra E E'`, `Algebra E' Ω`, `IsScalarTower E E' Ω`, and `IsAlgClosure E' Ω`, for every prime $g$, every height-one spectrum $w'$ of $\mathcal O_{E'}$, and every place-over proof $h'$ that $A$ is a place over $w'$, the following holds.

For every continuous ring equivalence

$$
i:\mathbb Q_g\simeq w.\mathrm{adicCompletion}(E),
$$

for every positive natural number $n$, if the image of the natural number $g$ in $\mathcal O_{E'}$ is not in $(w'.\mathrm{asIdeal})^2$ and

$$
\mathrm{normV}(w')=g^n,
$$

then for every local Artin map

$$
a':Weil(h')\to (w'.\mathrm{adicCompletion}(E'))^\times
$$

satisfying `IsLocalArtin(h',a')`, for every type $K$ in `Type` with `Field K` and `Algebra (ZMod g) K`, for every surjective ring homomorphism

$$
\mathrm{red}:\mathcal O_{E'}\to K
$$

whose kernel is $w'.\mathrm{asIdeal}$, for every multiplicative character

$$
\theta:K^\times\to\mathbb C^\times
$$

satisfying `IsRegularChar(g,n,θ)`, for every finite-dimensional complex representation

$$
\tau:GL_n(\mathbb Z/g)\to GL(V)
$$

whose character is cuspidal, and which satisfies the following formula: for every $y\in GL_n(\mathbb Z/g)$ whose characteristic polynomial is irreducible and for every $z\in K^\times$ such that $z$ is a root in $K$ of the characteristic polynomial of $y$,

$$
\tau.\mathrm{character}(y)
=(-1)^{n-1}\sum_{j=0}^{n-1}\theta\bigl(z^{g^j}\bigr),
$$

where the right side is regarded in $\mathbb C$, then for every irreducible smooth representation

$$
\sigma \text{ of } GL_n(w.\mathrm{adicCompletion}(E))
$$

such that

$$
\mathrm{Inflates}\bigl(\sigma.\rho\circ \mathrm{map}(i),\tau\bigr),
$$

the following two assertions hold:

1. $(rc(\mathrm{cls}(\sigma))).\mathrm{mono0}$.
2. For every $t\in \mathrm{Ine}_{E'}(A)$, every $x\in\mathcal O_{E'}$, and every $z\in K^\times$ with $\mathrm{red}(x)=z$, if

$$
\mathrm{Valued.v}\!\left(
a'(\mathrm{ineIncl}(h',t))
-\mathrm{algebraMap}_{E'}(w'.\mathrm{adicCompletion}(E'))(x)
\right)<1,
$$

then

$$
(rc(\mathrm{cls}(\sigma))).\mathrm{inePol}
\bigl(\mathrm{restrictScalars}_E(t)\bigr)
=
\prod_{j=0}^{n-1}
\left(X-C\bigl(\theta(z^{g^j})\bigr)\right)
$$

in $\mathbb C[X]$. Here $t$ is viewed inside $G(E',\Omega)$ and then restricted to an $E$-linear automorphism of $\Omega$.

D5. `UpperTheory.Zero.LLC.LawsT`

The ambient place-over proof $h$ is implicit. The structure `LawsT(a,ha,rc)` has explicit parameters

$$
a:Weil(h)\to (w.\mathrm{adicCompletion}(E))^\times,
$$

$$
ha:\mathrm{IsLocalArtin}(h,a),
$$

$$
rc:IrrGL(w.\mathrm{adicCompletion}(E))\to WD(h).
$$

It is a proposition-valued structure with the following fields, in order.

1. `dim`: for every $x\in IrrGL(w.\mathrm{adicCompletion}(E))$,

$$
(rc(x)).\mathrm{lpDim}=x.1.
$$

2. `one`: for every multiplicative character $\chi:(w.\mathrm{adicCompletion}(E))^\times\to\mathbb C^\times$ and every proof $h_\chi$ that $\chi$ is smooth,

$$
rc(\mathrm{ofChar}(\chi,h_\chi))
=
\mathrm{lpOfChar}\bigl(h,\chi\circ a,ha.\mathrm{smooth}(h_\chi)\bigr).
$$

3. `langlands`: for every list $l$ of segments of $w.\mathrm{adicCompletion}(E)$ and every $x\in IrrGL(w.\mathrm{adicCompletion}(E))$, if the multiset associated to $l$ is an $L$-parameter for $x.\mathrm{rep}$, i.e.

$$
\mathrm{IsL}((l:\mathrm{Multiset}),x.\mathrm{rep}),
$$

then

$$
rc(x)=\mathrm{segSum}(rc,l).
$$

4. `cusp`: for every $x$, if $x$ is cuspidal, then $rc(x)$ is an irreducible Weil–Deligne representation:

$$
x.\mathrm{IsCusp}\implies \mathrm{IsIrrWD}(rc(x)).
$$

5. `nu`: for every $x$ and every real number $s$,

$$
rc\bigl(x.\mathrm{nu}(s)\bigr)=(rc(x)).\mathrm{lpTw}(s),
$$

where the real $s$ is coerced to $\mathbb C$ in the argument of $x.\mathrm{nu}$.

6. `absCentral`: for every $x$, every multiplicative character $\omega$ that is a central character of $x.\mathrm{rep}$, and every $\sigma\in Weil(h)$,

$$
\left\| \prod (rc(x)).\mathrm{eig}(\sigma) \right\|
=
\left\| \omega(a(\sigma)) \right\|,
$$

where the right side is regarded in $\mathbb C$.

7. `twist`: for every $x$, every smooth multiplicative character $\chi$, and proof $h_\chi$, if $x$ is `Good`, then

$$
rc(x.\mathrm{tw}(\chi,h_\chi))
=
(rc(x)).\mathrm{lpChar}\bigl(rc(\mathrm{ofChar}(\chi,h_\chi))\bigr).
$$

8. `central`: for every $x$ and every central character $\omega$ of $x.\mathrm{rep}$, if $x$ is `Good`, then for every $\sigma\in Weil(h)$,

$$
\prod (rc(x)).\mathrm{eig}(\sigma)=\omega(a(\sigma))
$$

in $\mathbb C$.

9. `dual`: for every $n$, every pair $\pi,\pi'$ of irreducible representations of $GL_n(w.\mathrm{adicCompletion}(E))$, if $\mathrm{cls}(\pi)$ is `Good` and $\pi'$ is equivalent to the contragredient of $\pi$, then

$$
rc(\mathrm{cls}(\pi'))=(rc(\mathrm{cls}(\pi))).\mathrm{lpDual}.
$$

10. `inj`: for every $x,y\in IrrGL(w.\mathrm{adicCompletion}(E))$, if $y$ is `Good` and $rc(x)=rc(y)$, then $x=y$.

11. `depth`: for every $x$, if $x$ is `Good` and

$$
\mathrm{fixed}\bigl(x.\mathrm{rep},\mathrm{KOne}(w.\mathrm{adicCompletion}(E),\mathrm{Fin}(x.1))\bigr)\ne\bot,
$$

then $rc(x)$ is tame, i.e. `IsTameWD(rc(x))`.

12. `type`: `TypeLaw(h,rc)`.

D6. `UpperTheory.Zero.LLC.IsRecT`

The place-over proof $h$ is explicit; $rc$ is explicit. For

$$
rc:IrrGL(w.\mathrm{adicCompletion}(E))\to WD(h),
$$

`IsRecT(h,rc)` is the proposition that there exist

$$
a:Weil(h)\to (w.\mathrm{adicCompletion}(E))^\times
$$

and a proof

$$
ha:\mathrm{IsLocalArtin}(h,a)
$$

such that `LawsT(a,ha,rc)` holds.

D7. `UpperTheory.Zero.LLC.RecTExists`

`RecTExists` is the proposition that for every $E,\Omega$ in `Type` with
`Field E`, `NumberField E`, `Field Ω`, `Algebra E Ω`, `IsAlgClosure E Ω`, for every valuation subring $A$ of $\Omega$, every height-one spectrum $w$ of $\mathcal O_E$, and every place-over proof $h$ that $A$ is a place over $w$, there exists

$$
rc:IrrGL(w.\mathrm{adicCompletion}(E))\to WD(h)
$$

such that `IsRecT(h,rc)` holds.

D8. `UpperTheory.Zero.LLC.RecTUnique`

`RecTUnique` is the proposition that for every such $E,\Omega,A,w,h$ and every pair

$$
rc,rc':IrrGL(w.\mathrm{adicCompletion}(E))\to WD(h),
$$

if both `IsRecT(h,rc)` and `IsRecT(h,rc')` hold, then for every $x\in IrrGL(w.\mathrm{adicCompletion}(E))$, if $x$ is `Good`, then

$$
rc(x)=rc'(x).
$$

Thus uniqueness is asserted only on the `Good` part.

D9. `UpperTheory.Zero.LLC.AbConverse`

The ambient $h$ is implicit. For

$$
y\in WD(h),\qquad x\in IrrGL(w.\mathrm{adicCompletion}(E)),
$$

`AbConverse(y,x)` is the proposition that for every family

$$
\xi:\mathrm{Fin}(x.1)\to (Weil(h)\to\mathbb C^\times)
$$

of multiplicative characters, if for every $t\in \mathrm{Ine}_{E}(A)$,

$$
y.\mathrm{charPol}(\mathrm{ineIncl}(h,t))
=
\prod_{j\in \mathrm{Fin}(x.1)}
\left(X-C\bigl(\xi_j(\mathrm{ineIncl}(h,t))\bigr)\right)
$$

in $\mathbb C[X]$, then `Toral(x)` holds. The product is over all $j\in\mathrm{Fin}(x.1)$, and each $\xi_j$ is evaluated at the element $\mathrm{ineIncl}(h,t)\in Weil(h)$.

D10. `UpperTheory.Zero.LLC.lawsT_of_laws`

For fixed $E,\Omega,A,w,h$, let

$$
a:Weil(h)\to (w.\mathrm{adicCompletion}(E))^\times,\qquad
ha:\mathrm{IsLocalArtin}(h,a),
$$

let $\epsilon$ be an epsilon family for $A$, and let

$$
rc:IrrGL(w.\mathrm{adicCompletion}(E))\to WD(h).
$$

The theorem states: if

$$
H:\mathrm{Laws}(a,ha,\epsilon,rc)
$$

and

$$
h_T:\mathrm{TypeLaw}(h,rc),
$$

then

$$
\mathrm{LawsT}(a,ha,rc).
$$

The proof constructs the fields of `LawsT` one by one. The `dim`, `one`, and `langlands` fields are exactly the corresponding fields of $H$. The `cusp` field takes the forward implication from the equivalence field $H.\mathrm{cusp}(x)$. The `nu` field is the reference theorem `GlobalTheory.LocLanglands.Laws.nu_eq` applied to $H$. The `absCentral` field uses $H.\mathrm{central}(x,\omega,h_\omega,\sigma)$ to rewrite the product of eigenvalues as $\omega(a(\sigma))$, after which the two complex norms are identical. The `twist` field uses $H.\mathrm{twist}$, ignoring the extra `Good` hypothesis. The `central` field uses $H.\mathrm{central}$, ignoring the extra `Good` hypothesis. The `dual` field uses $H.\mathrm{dual}$, again ignoring the extra `Good` hypothesis. The `inj` field is obtained from the injectivity part of $H.\mathrm{bij}$: if $rc(x)=rc(y)$, then $x=y$. The `depth` field takes the forward implication from $H.\mathrm{depth}(x)$. Finally, the `type` field is $h_T$.

D11. `UpperTheory.Zero.LLC.isRecT_of_isRec`

For fixed $E,\Omega,A,w,h$, assume

$$
h_D:\mathrm{GlobalTheory.Published.DepthZeroTypeInertia}.
$$

For any

$$
rc:IrrGL(w.\mathrm{adicCompletion}(E))\to WD(h),
$$

if

$$
H:\mathrm{IsRec}(h,rc),
$$

then

$$
\mathrm{IsRecT}(h,rc).
$$

The proof first establishes `TypeLaw(h,rc)`. It unfolds `TypeLaw` and, for each choice of the auxiliary data $E'$, $g$, $w'$, $h'$, $i$, $n$, $a'$, $K$, $\mathrm{red}$, $\theta$, $\tau$, and $\sigma$, applies the hypothesis $h_D$ to those same data and to the given `IsRec(h,rc)` proof $H$; this yields exactly the required conclusion. Next, `IsRec(h,rc)` is unfolded to obtain a local Artin map $a$, a proof $ha$, an epsilon family $\epsilon$, a proof that $\epsilon$ is Deligne, and a proof of `Laws(a,ha,\epsilon,rc)`. Applying D10, `lawsT_of_laws`, to that `Laws` proof and the newly obtained `TypeLaw` proof gives `LawsT(a,ha,rc)`. Hence the existential defining `IsRecT(h,rc)` is satisfied by $a$ and $ha$.
