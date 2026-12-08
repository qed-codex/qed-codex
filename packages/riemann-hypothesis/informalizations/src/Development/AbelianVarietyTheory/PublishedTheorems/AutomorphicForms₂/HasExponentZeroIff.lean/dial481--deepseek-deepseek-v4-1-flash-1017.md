---
module: "src/Development/AbelianVarietyTheory/PublishedTheorems/AutomorphicForms₂/HasExponentZeroIff.lean"
declarations: ["GlobalTheory.LocLanglands.unitFilt", "GlobalTheory.LocLanglands.HasExponent", "GlobalTheory.LocLanglands.IsShellReps", "GlobalTheory.LocLanglands.HasExponent.unique", "GlobalTheory.LocLanglands.hasExponent_zero_iff", "GlobalTheory.LocLanglands.antidiag_mul_self", "GlobalTheory.LocLanglands.longElt", "GlobalTheory.LocLanglands.tilde", "GlobalTheory.LocLanglands.corner", "GlobalTheory.LocLanglands.IsTestFun", "GlobalTheory.LocLanglands.EpsFamily"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e329b675a28b9d7383c0e6d1cab20e5f7699f1edbce300f0651c771fd69d6c38", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 24, "undecided": 12, "verified": 11, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `GlobalTheory.LocLanglands`. It opens `NumberField`, `IsDedekindDomain`, `ValuativeRel`, `Matrix`, and the namespaces `GlobalTheory.PRep`, `GlobalTheory.SmGL`, `GlobalTheory.SplitWeil`, and `GlobalTheory.Whittaker`. In the final Galois section it also has local instances from `GlobalTheory.LocalData.complRel` and `GlobalTheory.LocalData.isLocalField` active.

All type variables introduced in this module are Lean types in `Type` (that is, `Type 0`) unless stated otherwise: for example $k,R,\Omega,E,L,K,V,V'$. The abbreviation `EpsFamily A` has type `Type 1`.

For a nonarchimedean local field $k$, I write $\operatorname{val}_k$ for `ValuativeRel.valuation k`, $\varpi_k$ for `ValuativeRel.uniformizer k`, $\operatorname{ord}_k$ for `GlobalTheory.SmGL.ord k`, and $q_k$ for `GlobalTheory.SplitWeil.resCard k`. For a place $v$ of a number field $E$, I write $E_v$ for `v.adicCompletion E`. Also $G(E,\Omega)$ denotes the group of $E$-algebra automorphisms of $\Omega$.

---

## D1. `GlobalTheory.LocLanglands.unitFilt`

For a nonarchimedean local field $k$ with a `ValuativeRel` and topology, and for an explicit natural number $a$, `unitFilt k a` is the subset of $k^\times$ consisting of all units $x$ such that

$$
\operatorname{val}_k(x)=1
\quad\text{and}\quad
\operatorname{val}_k(x-1)\le \varpi_k^a .
$$

Here $k$ is an explicit parameter of the definition, $a$ is explicit, and the field/valuation/topology/local-field assumptions are implicit instance parameters.

---

## D2. `GlobalTheory.LocLanglands.HasExponent`

For a nonarchimedean local field $k$, a multiplicative character $\chi:k^\times\to\mathbb C^\times$, and a natural number $a$, the proposition `HasExponent χ a` says:
1. for every $x\in\operatorname{unitFilt}_k(a)$, one has $\chi(x)=1$;
2. for every $b<a$, there exists $x\in\operatorname{unitFilt}_k(b)$ with $\chi(x)\ne 1$.

The field $k$ is implicit; $\chi$ and $a$ are explicit.

---

## D3. `GlobalTheory.LocLanglands.IsShellReps`

For a nonarchimedean local field $k$, a unit $c\in k^\times$, a natural number $a$, and a finite set $R\subseteq k^\times$, the proposition `IsShellReps c a R` says:
1. every $r\in R$ satisfies
   

$$
\operatorname{ord}_k(r)=\operatorname{ord}_k(c)-a;
$$

2. for every $y\in k^\times$ with $\operatorname{ord}_k(y)=\operatorname{ord}_k(c)-a$, there exists a unique $r\in k^\times$ such that $r\in R$ and
   

$$
\operatorname{val}_k(y-r)\le \operatorname{val}_k(c).
$$

The field $k$ is implicit; $c,a,R$ are explicit.

---

## D4. `GlobalTheory.LocLanglands.IsTateEps`

For a nonarchimedean local field $k$, an additive character $\psi:k\to \mathrm{Circle}$, a multiplicative character $\chi:k^\times\to\mathbb C^\times$, and a complex number $e$, the proposition `IsTateEps ψ χ e` means that there exist $c\in k^\times$, $a\in\mathbb N$, and a finite set $R\subseteq k^\times$ such that:
1. `HasConductor ψ c`;
2. `HasExponent χ a`;
3. `IsShellReps c a R`;
4. the complex number $e$ is

$$
e
=
q_k^{-a/2}
\sum_{r\in R}
\chi(r)^{-1}\,\psi(r),
$$

where $q_k=\operatorname{resCard}(k)$, $a$ is regarded as a complex number in the exponent, $\chi(r)^{-1}$ is the complex number underlying the inverse unit, and $\psi(r)$ is regarded as a complex number via the circle group.

The field $k$ is implicit; $\psi,\chi,e$ are explicit.

---

## D5. `GlobalTheory.LocLanglands.HasExponent.unique`

Let $k$ be a nonarchimedean local field and $\chi:k^\times\to\mathbb C^\times$. If `HasExponent χ a` and `HasExponent χ b`, then $a=b$.

The parameters $\chi,a,b$ are implicit; the hypotheses `HasExponent χ a` and `HasExponent χ b` are explicit. The proof compares $a$ and $b$ by trichotomy. If $a<b$, the second clause of `HasExponent χ b` produces $x\in\operatorname{unitFilt}_k(a)$ with $\chi(x)\ne1$, contradicting the first clause of `HasExponent χ a`. If $b<a$, the same argument is reversed. The case $a=b$ is immediate.

---

## D6. `GlobalTheory.LocLanglands.hasExponent_zero_iff`

For a nonarchimedean local field $k$ and a multiplicative character $\chi:k^\times\to\mathbb C^\times$,

$$
\operatorname{HasExponent}(\chi,0)
\iff
\operatorname{IsUnram}(\chi).
$$

Here `IsUnram χ` is the reference predicate saying that $\chi(x)=1$ whenever $\operatorname{val}_k(x)=1$.

The character $\chi$ is implicit. For the forward implication, one uses the first condition of `HasExponent χ 0`; if $\operatorname{val}_k(x)=1$, then $x\in\operatorname{unitFilt}_k(0)$, because $\varpi_k^0=1$ and $\operatorname{val}_k(x-1)\le 1$. For the reverse implication, `IsUnram χ` gives the first condition, and the second condition is vacuous because no natural number is less than $0$.

---

## D7. `GlobalTheory.LocLanglands.isTateEps_of_isUnram`

Let $k$ be a nonarchimedean local field, $\psi:k\to\mathrm{Circle}$ an additive character, $c\in k^\times$, and $\chi:k^\times\to\mathbb C^\times$. Assume:
1. `HasConductor ψ c`;
2. `IsUnram χ`.

Then

$$
\operatorname{IsTateEps}\bigl(\psi,\chi,\chi(c)^{-1}\bigr),
$$

where $\chi(c)^{-1}$ is regarded as a complex number.

The parameters $\psi,c,\chi$ are implicit; the hypotheses are explicit. The proof takes $a=0$ and $R=\{c\}$. The condition `HasExponent χ 0` follows from `hasExponent_zero_iff` and `IsUnram χ`. The shell condition is checked by showing that every $y$ of the same order as $c$ is close to $c$; this uses `ord_eq_zero_iff` and the multiplicativity of the valuation. Finally `HasConductor ψ c` gives $\psi(c)=1$, so the defining sum has the single term $\chi(c)^{-1}$.

---

## D8. `GlobalTheory.LocLanglands.antidiag_mul_self`

For a natural number $n$ and a commutative ring $R$, let $A$ be the $n\times n$ matrix over $R$ whose $(i,j)$-entry is $1$ if $j=i^{\mathrm{rev}}$, where $i^{\mathrm{rev}}$ is the reversal of the index $i\in\mathrm{Fin}\,n$, and $0$ otherwise. Then

$$
A\cdot A=I_n.
$$

Here $n$ and $R$ are explicit; `CommRing R` is implicit. The proof computes the $(i,j)$-entry of $A^2$ as a sum over $b$. The only possibly nonzero summand is $b=i^{\mathrm{rev}}$, and the resulting entry is $1$ exactly when $j=i$, and $0$ otherwise.

---

## D9. `GlobalTheory.LocLanglands.longElt`

For a natural number $n$ and a commutative ring $R$, `longElt n R` is the unit of the general linear group $\mathrm{GL}_n(R)$ whose underlying matrix is the antidiagonal permutation matrix $A$ from D8:

$$
A_{i,j}=
\begin{cases}
1,&j=i^{\mathrm{rev}},\\
0,&j\ne i^{\mathrm{rev}}.
\end{cases}
$$

Its inverse is again $A$, using D8. The parameters $n,R$ are explicit.

---

## D10. `GlobalTheory.LocLanglands.tilde`

For a natural number $n$, a commutative ring $R$, and $g\in\mathrm{GL}_n(R)$,

$$
\widetilde g = \operatorname{longElt}_n(R)\cdot \operatorname{invT}_n(R)(g),
$$

where $\operatorname{invT}_n(R)$ is the reference monoid homomorphism `GlobalTheory.CuspRep.invT n R` (the transpose-inverse homomorphism). The parameters $n,R$ are implicit; $g$ is explicit.

---

## D11. `GlobalTheory.LocLanglands.corner`

For a natural number $m$, a commutative ring $R$, and $g\in\mathrm{GL}_m(R)$, `corner g` is the element of $\mathrm{GL}_{m+1}(R)$ obtained by block-diagonal embedding:

$$
\operatorname{corner}(g)
=
\operatorname{emb}_2(e)(g,1),
$$

where

$$
e=\operatorname{stdSum}:\mathrm{Fin}\,m\oplus \mathrm{Fin}\,1\to \mathrm{Fin}(m+1)
$$

sends the left summand $\mathrm{Fin}\,m$ to the first $m$ indices and the right summand $\mathrm{Fin}\,1$ to the last index. Thus `corner g` is the block diagonal matrix with $g$ in the upper-left $m\times m$ block and $1$ in the final diagonal entry. The parameters $m,R$ are implicit; $g$ is explicit.

---

## D12. `GlobalTheory.LocLanglands.IsTestFun`

In the Pairs section, $k$ is a field with a topology, and $m$ is a natural number. For a function

$$
f:\mathrm{GL}_m(k)\to\mathbb C,
$$

the proposition `IsTestFun f` means that all three of the following hold:
1. $f$ is left invariant under the unipotent radical $U=\operatorname{unipB}_k(\mathrm{Fin}\,m)$:
   

$$
f(u g)=f(g)
$$

   for all $u\in U$ and all $g\in\mathrm{GL}_m(k)$;
2. $f$ is locally constant;
3. there exists a compact subset $C\subseteq \mathrm{GL}_m(k)$ such that whenever $f(g)\ne0$, there are $u\in U$ and $c\in C$ with
   

$$
g=u c.
$$

The parameters $k,m$ are implicit; $f$ is explicit. No valuation structure is assumed here beyond the field and topology.

---

## D13. `GlobalTheory.LocLanglands.IsInvIntegral`

For $k,m$ as in D12, let

$$
I:(\mathrm{GL}_m(k)\to\mathbb C)\to_{\mathbb C}\mathbb C
$$

be a complex-linear functional. The proposition `IsInvIntegral I` means that for every test function $f$ in the sense of D12 and every $x\in\mathrm{GL}_m(k)$,

$$
I\bigl(g\mapsto f(g x)\bigr)=I(f).
$$

The parameters $k,m$ are implicit; $I$ is explicit.

---

## D14. `GlobalTheory.LocLanglands.HasPairEps`

Let $k$ be a field with a topology, $m\in\mathbb N$, and let $V,V'$ be complex vector spaces. Let

$$
\psi:k\to\mathrm{Circle}
$$

be an additive character,

$$
\pi:\mathrm{GL}_{m+1}(k)\to \mathrm{GL}_{\mathbb C}(V)
$$

a representation,

$$
\tau:\mathrm{GL}_m(k)\to \mathrm{GL}_{\mathbb C}(V')
$$

a representation, and $e\in\mathbb C$. The proposition `HasPairEps ψ π τ e` means:

For every multiplicative character $\omega:k^\times\to\mathbb C^\times$ such that $\tau$ has central character $\omega$ (`HasCentralChar τ ω`), for every $l\in V^*$ and $l'\in (V')^*$, if $l$ is a $\psi$-Whittaker functional for $\pi$ (`IsFunctional ψ π l`) and $l'$ is a $\psi^{-1}$-Whittaker functional for $\tau$ (`IsFunctional ψ⁻¹ τ l'`), then for every invariant integral $I$ (`IsInvIntegral I`), and for every $v\in V$, $v'\in V'$,

$$
\begin{aligned}
&I\!\left(g\mapsto
l\bigl(\pi(\widetilde{\operatorname{corner}(g)})v\bigr)\,
l'\bigl(\tau(\widetilde g)v'\bigr)
\right)\\
&\qquad
=
\omega(-1)^m\,
e\,
I\!\left(g\mapsto
l\bigl(\pi(\operatorname{corner}(g))v\bigr)\,
l'\bigl(\tau(g)v'\bigr)
\right).
\end{aligned}
$$

Here $\widetilde{\phantom{g}}$ is D10, `corner` is D11, and $m$ is the exponent on $\omega(-1)$. The parameters $k,m,V,V'$ are implicit; $\psi,\pi,\tau,e$ are explicit.

---

## D15. `GlobalTheory.LocLanglands.isInvIntegral_zero`

For any field $k$ with a topology, the evaluation functional at the identity,

$$
I(f)=f(1),
$$

on functions $\mathrm{GL}_0(k)\to\mathbb C$, is an invariant integral:

$$
\operatorname{IsInvIntegral}(I).
$$

Here $m=0$. The field $k$ is implicit. The proof uses that $\mathrm{GL}_0(k)$ is trivial: every unit equals $1$, so right translation by any $x$ does not change the value at the identity.

---

## D16. `GlobalTheory.LocLanglands.hasPairEps_zero_iff`

Let $k$ be a field with a topology, $\psi:k\to\mathrm{Circle}$ an additive character, $\chi:k^\times\to\mathbb C^\times$ a multiplicative character, and $e\in\mathbb C$. Then

$$
\operatorname{HasPairEps}
\bigl(
\psi,\,
\operatorname{detRep}_{\mathrm{GL}_1}(\chi),\,
\operatorname{detRep}_{\mathrm{GL}_0}(1),\,
e
\bigr)
\iff
e=1.
$$

Here $\operatorname{detRep}_{\mathrm{GL}_1}(\chi)$ is the one-dimensional determinant representation attached to $\chi$, and $\operatorname{detRep}_{\mathrm{GL}_0}(1)$ is the trivial determinant representation on $\mathrm{GL}_0(k)$. The parameters $\psi,\chi,e$ are explicit.

The proof uses the following reductions. Every element of $\mathrm{GL}_0(k)$ is $1$. Also `corner(1)=1` and `tilde(1)=1` in the relevant groups. Applying the defining equality of `HasPairEps` to the trivial central character, the identity Whittaker functionals, and the invariant integral `isInvIntegral_zero` gives $e=1$. Conversely, if $e=1$, the defining equality is immediate after these same reductions.

---

## D17. `GlobalTheory.LocLanglands.IsLocalArtin`

Fix a field $\Omega$ and a valuation subring $A\subseteq\Omega$. For a number field $E$ with an embedding into $\Omega$ such that $\Omega$ is an algebraic closure of $E$, a place $w$ of $E$, a place $h:\operatorname{IsPlaceOver}(A,w)$, and a monoid homomorphism

$$
a:\operatorname{Weil}(h)\to (E_w)^\times,
$$

the structure `IsLocalArtin h a` is a proposition with the following fields, in order:

1. `surj`: the map $a$ is surjective.
2. `cont`: the composition
   

$$
\operatorname{Ine}(A)\xrightarrow{\operatorname{ineIncl}_h}\operatorname{Weil}(h)\xrightarrow{a}(E_w)^\times
$$

   is continuous.
3. `ord_eq`: for every $\sigma\in\operatorname{Weil}(h)$,
   

$$
\operatorname{ord}_{E_w}(a(\sigma))=-\deg(\sigma).
$$

4. `factor`: every smooth multiplicative character $\xi:\operatorname{Weil}(h)\to\mathbb C^\times$ factors through $a$. Explicitly, for every $\xi$ with `WeilDeligne.IsSmooth ξ`, there exists a smooth character $\chi:(E_w)^\times\to\mathbb C^\times$ such that
   

$$
\xi=\chi\circ a.
$$

5. `glob`: for every global Artin map
   

$$
\operatorname{art}:\operatorname{Ideles}(E)\to \operatorname{Gab}(E,\Omega)
$$

   satisfying `IsGlobalArtin art`, and for every $\sigma\in\operatorname{Weil}(h)$,
   

$$
\operatorname{art}\bigl(\operatorname{localIdele}_E(w)(a(\sigma))\bigr)
   =
   \operatorname{toAb}_{E,\Omega}(\sigma).
$$

The parameters $E,w$ are implicit; $h$ and $a$ are explicit.

---

## D18. `GlobalTheory.LocLanglands.IsLocalArtin.smooth`

In the context of D17, let $a:\operatorname{Weil}(h)\to (E_w)^\times$ satisfy `IsLocalArtin h a`. Let

$$
\chi:(E_w)^\times\to\mathbb C^\times
$$

be a smooth character (`IsSmoothChar χ`). Then the composite

$$
\chi\circ a:\operatorname{Weil}(h)\to\mathbb C^\times
$$

is smooth in the sense of `GlobalTheory.WeilDeligne.IsSmooth`.

The parameters $E,w,h,a,\chi$ are implicit; the hypotheses `IsLocalArtin h a` and `IsSmoothChar χ` are explicit. The proof takes the open kernel of $\chi$ and pulls it back along the continuous map from inertia to $(E_w)^\times$ supplied by the `cont` field of `IsLocalArtin`.

---

## D19. `GlobalTheory.LocLanglands.IsLocalExt`

In the Ind subsection, fix number fields $K,L$ and $\Omega$, with embeddings $K\to\Omega$, $L\to\Omega$, and $K\to L$, and with $\Omega$ an algebraic closure of both $K$ and $L$. Fix a place $v$ of $K$, a valuation subring $A\subseteq\Omega$, and a place $h:\operatorname{IsPlaceOver}(A,v)$. The proposition

$$
\operatorname{IsLocalExt}(L,h)
$$

means:

$$
\forall \sigma\in G(K,\Omega),\quad
\exists \tau\in \operatorname{Weil}(h),\quad
\forall x\in L,\quad
\tau(\operatorname{algebraMap}_{L\to\Omega}(x))
=
\sigma(\operatorname{algebraMap}_{L\to\Omega}(x)).
$$

Here $\tau$ is viewed as an element of $G(K,\Omega)$. The parameter $L$ is explicit, as is $h$; $K,\Omega,A,v$ are implicit.

---

## D20. `GlobalTheory.LocLanglands.Induces`

In the same Ind context, let $v'$ be a place of $L$, let

$$
h':\operatorname{IsPlaceOver}(A,v'),\qquad
h:\operatorname{IsPlaceOver}(A,v),
$$

let $x\in\operatorname{WD}(h')$, and let $y\in\operatorname{WD}(h)$. The proposition `Induces x y` means that there exist natural numbers $m,n$, representations

$$
a:\operatorname{WDRep}(h',\mathbb C^m),\qquad
b:\operatorname{WDRep}(h,\mathbb C^n),
$$

and a complex-linear map

$$
j:\mathbb C^m\to\mathbb C^n
$$

such that:
1. $x=\operatorname{WD.mk}(a)$ and $y=\operatorname{WD.mk}(b)$;
2. $n=[K:L]\,m$, where $[K:L]=\operatorname{Module.finrank}_K L$;
3. for all $\sigma'\in\operatorname{Weil}(h')$ and $\sigma\in\operatorname{Weil}(h)$, if
   

$$
\forall z\in\Omega,\quad \sigma(z)=\sigma'(z),
$$

   then for all $u\in\mathbb C^m$,
   

$$
j(a.\rho(\sigma')(u))=b.\rho(\sigma)(j(u));
$$

4. the span over $\mathbb C$ of all vectors
   

$$
b.\rho(\sigma)(j(u))
   \quad(\sigma\in\operatorname{Weil}(h),\ u\in\mathbb C^m)
$$

   is all of $\mathbb C^n$:
   

$$
\operatorname{span}_{\mathbb C}\{b.\rho(\sigma)(j(u)):\sigma\in\operatorname{Weil}(h),u\in\mathbb C^m\}
   =
   \mathbb C^n.
$$

The parameters $K,L,v,v',h',h$ are implicit; $x,y$ are explicit.

---

## D21. `GlobalTheory.LocLanglands.isLocalExt_self`

In the Ind context, with $L=K$, for any place $h:\operatorname{IsPlaceOver}(A,v)$,

$$
\operatorname{IsLocalExt}(K,h)
$$

holds. The algebraic-closure assumption on $K$ is omitted in the statement of this theorem. The proof takes $\tau=1\in\operatorname{Weil}(h)$. For every $x\in K$, both $\tau$ and any $\sigma\in G(K,\Omega)$ fix $\operatorname{algebraMap}_{K\to\Omega}(x)$, so the required equality holds.

---

## D22. `GlobalTheory.LocLanglands.induces_self`

In the Ind context, in the case $L=K$ and $v'=v$, for every place $h:\operatorname{IsPlaceOver}(A,v)$ and every $x\in\operatorname{WD}(h)$,

$$
\operatorname{Induces}(x,x)
$$

holds.

The parameter $h$ is implicit; $x$ is explicit. The proof chooses a representative $x=\operatorname{WD.mk}(a)$ with $a:\operatorname{WDRep}(h,\mathbb C^n)$, using `WD.exists_rep`. It then takes $m=n$, $a=b$, and $j$ the identity linear map. The dimension condition reduces to $n=[K:K]\,n=n$. The intertwining condition follows because if two Weil elements agree as functions on $\Omega$, they are equal, and the identity map commutes. The span condition holds because $1\in\operatorname{Weil}(h)$ and $a.\rho(1)$ is the identity, so the range already contains all vectors.

---

## D23. `GlobalTheory.LocLanglands.EpsFamily`

Fix a field $\Omega$ and a valuation subring $A\subseteq\Omega$. The abbreviation

$$
\operatorname{EpsFamily}(A)
$$

is a type in `Type 1`. Its elements are functions assigning to:
- every type $L$ in `Type 0` equipped with `Field L`, `NumberField L`, `Algebra L Ω`, and `IsAlgClosure L Ω`;
- every place $v$ of $\mathcal O_L$;
- every $h:\operatorname{IsPlaceOver}(A,v)$;
- every additive character $\psi:L_v\to\mathrm{Circle}$;
- every $x\in\operatorname{WD}(h)$;
a unit of $\mathbb C$, i.e. an element of $\mathbb C^\times$.

The parameter $A$ is explicit; $\Omega$ and its field structure are implicit.

---

## D24. `GlobalTheory.LocLanglands.IsDeligneEps`

Fix $\Omega$ and a valuation subring $A\subseteq\Omega$. For an element

$$
\varepsilon\in\operatorname{EpsFamily}(A),
$$

the structure `IsDeligneEps ε` is a proposition with the following three fields, in order.

1. `add`: For every $L$ in `Type 0` with `Field L`, `NumberField L`, `Algebra L Ω`, and `IsAlgClosure L Ω`; every place $v$ of $\mathcal O_L$; every $h:\operatorname{IsPlaceOver}(A,v)$; and every additive character $\psi:L_v\to\mathrm{Circle}$, if $\psi$ is continuous and $\psi\ne1$, then for all $x,y\in\operatorname{WD}(h)$,
   

$$
\varepsilon_{L,v,h}(\psi)(x\oplus y)
   =
   \varepsilon_{L,v,h}(\psi)(x)\cdot
   \varepsilon_{L,v,h}(\psi)(y),
$$

   where $x\oplus y$ is `WD.lpSum x y` and the equality is in $\mathbb C^\times$.

2. `char`: For the same $L,v,h,\psi$ with $\psi$ continuous and $\psi\ne1$, for every monoid homomorphism
   

$$
a:\operatorname{Weil}(h)\to (L_v)^\times,
$$

   every proof $h_a:\operatorname{IsLocalArtin}(h,a)$, every multiplicative character
   

$$
\chi:(L_v)^\times\to\mathbb C^\times,
$$

   and every proof that $\chi$ is smooth, the complex number underlying
   

$$
\varepsilon_{L,v,h}(\psi)\bigl(
   \operatorname{WD.lpOfChar}(h,\chi\circ a,\text{smoothness proof})
   \bigr)
$$

   satisfies `IsTateEps ψ χ`:
   

$$
\operatorname{IsTateEps}\!\left(
   \psi,\chi,
   \varepsilon_{L,v,h}(\psi)\bigl(
   \operatorname{WD.lpOfChar}(h,\chi\circ a,\text{smoothness proof})
   \bigr)
   \right).
$$

   The smoothness proof is supplied by D18 from $h_a$ and the smoothness of $\chi$.

3. `ind`: For all types $K,L$ in `Type 0` with `Field K`, `NumberField K`, `Algebra K Ω`, `IsAlgClosure K Ω`, `Field L`, `NumberField L`, `Algebra L Ω`, `IsAlgClosure L Ω`, `Algebra K L`, and `IsScalarTower K L Ω`; for all places $v$ of $K$ and $v'$ of $L$; for all $h:\operatorname{IsPlaceOver}(A,v)$ and $h':\operatorname{IsPlaceOver}(A,v')$, if
   

$$
\operatorname{IsLocalExt}(L,h)
$$

   holds, then for all additive characters
   

$$
\psi:K_v\to\mathrm{Circle},\qquad
   \psi':L_{v'}\to\mathrm{Circle},
$$

   if $\psi$ is continuous and $\psi\ne1$, $\psi'$ is continuous, and for every $z\in L$,
   

$$
\psi'(\operatorname{algebraMap}_{L\to L_{v'}}(z))
   =
   \psi\bigl(\operatorname{algebraMap}_{K\to K_v}(\operatorname{Trace}_{K/L}(z))\bigr),
$$

   then for all $x_1,x_2\in\operatorname{WD}(h')$ and $y_1,y_2\in\operatorname{WD}(h)$, if
   

$$
\operatorname{Induces}(x_1,y_1),\qquad
   \operatorname{Induces}(x_2,y_2),\qquad
   \operatorname{lpDim}(x_1)=\operatorname{lpDim}(x_2),
$$

   then
   

$$
\varepsilon_{K,v,h}(\psi)(y_1)\,
   \varepsilon_{L,v',h'}(\psi')(x_2)
   =
   \varepsilon_{K,v,h}(\psi)(y_2)\,
   \varepsilon_{L,v',h'}(\psi')(x_1).
$$

The parameter $\varepsilon$ is explicit; $A$ and $\Omega$ are implicit. The structure itself is a proposition, not a data-carrying type.
