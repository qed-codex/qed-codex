---
module: "src/Formalism/HarderNarasimhan/StatementPl.lean"
declarations: ["Formalism.HN.nPl", "Formalism.HN.logDisc"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "56a5bd401194d365ea37ad69c52c1a3b3e7a3479d12b249f9d9ee1d0c2253b28", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 20, "verified": 2, "wrong": 1}
---

# Setting

The module is a noncomputable section in the namespace `Formalism.HN`, with `open Module NumberField`. The ring of integers of a number field $K$ is denoted by $\mathcal O_K$, and `InfinitePlace K` denotes the type of infinite places of $K$.

There is an ambient section `Pl` with universe-polymorphic variables:
- $K:\mathtt{Type}^*$ with `[Field K]`, `[NumberField K]`, `[StarRing K]`;
- $V:\mathtt{Type}^*$ with `[AddCommGroup V]`, `[Module K V]`, `[Module (𝓞 K) V]`, `[IsScalarTower (𝓞 K) K V]`;
- $\iota:\mathtt{Type}^*$ with `[Fintype ι]`, `[DecidableEq ι]`;
- $W:\mathtt{Type}^*$ with `[AddCommGroup W]`, `[Module K W]`, `[Module (𝓞 K) W]`, `[IsScalarTower (𝓞 K) K W]`;
- $\kappa:\mathtt{Type}^*$ with `[Fintype κ]`, `[DecidableEq κ]`.

A given declaration in this section uses the subset of these assumptions that actually occurs in its type or value. The declarations D16–D23 are outside this section and explicitly quantify over types in `Type` (i.e. `Type 0`), with the assumptions listed in their own sections. All definitions are noncomputable.

---

## D1. `Formalism.HN.nPl`

For an explicit parameter $K$ (a field and number field), `nPl K` is the natural number

$$
\#\{\text{infinite places of }K\},
$$

i.e. the cardinality of `InfinitePlace K`. The elaborated assumptions are `[Field K]` and `[NumberField K]`; the `StarRing` assumption from the ambient section is not used.

## D2. `Formalism.HN.logDisc`

For an explicit parameter $K$ (a field and number field), `logDisc K` is the real number

$$
\log \left|\operatorname{disc}(K)\right|,
$$

where $\operatorname{disc}(K)$ is the discriminant of $K$, viewed as a real number, and the logarithm is the real logarithm. The assumptions are `[Field K]` and `[NumberField K]`.

## D3. `Formalism.HN.rkK`

Let $K$ be a field and number field, and let $V$ be an additive commutative group with a $K$-module structure and an $\mathcal O_K$-module structure. For an explicit $\mathcal O_K$-submodule $L\subseteq V$, `rkK L` is the $K$-dimension of the $K$-linear span of $L$:

$$
\operatorname{rkK}(L)=\operatorname{finrank}_K\bigl(\operatorname{span}_K(L)\bigr),
$$

where $L$ is regarded as a subset of $V$. The assumptions are `[Field K]`, `[NumberField K]`, `[AddCommGroup V]`, `[Module K V]`, and `[Module (𝓞 K) V]`. No scalar-tower assumption is used.

## D4. `Formalism.HN.ht`

Let $K$ be a field, number field, and star ring; let $V$ be an additive commutative group with $K$-module and $\mathcal O_K$-module structures; let $\iota$ be a finite decidable index type. The explicit arguments are a basis $b:\operatorname{Basis}\iota K V$, a family of complex matrices $X:\operatorname{InfinitePlace}(K)\to \operatorname{Matrix}\iota\iota\mathbb C$, and an $\mathcal O_K$-submodule $L\subseteq V$. Then

$$
\operatorname{ht}(b,X,L)
=
2^{\,nPl(K)\cdot rkK(L)}
\cdot
\left|\operatorname{disc}(K)\right|^{-\frac{rkK(L)}{2}}
\cdot
\operatorname{covol}\bigl(\operatorname{zl}(\operatorname{realize}(b,X),L)\bigr).
$$

Here `realize b X` and `zl` are the reference constructions. The assumptions are `[Field K]`, `[NumberField K]`, `[StarRing K]`, `[AddCommGroup V]`, `[Module K V]`, `[Module (𝓞 K) V]`, `[Fintype ι]`, and `[DecidableEq ι]`. No scalar-tower assumption is used.

## D5. `Formalism.HN.size`

With the same parameters and assumptions as `ht`, the explicit arguments are $b,X,L$. Then

$$
\operatorname{size}(b,X,L)
=
\operatorname{ht}(b,X,L)^{\frac{1}{2\,nPl(K)\,rkK(L)}}.
$$

The real power is total even when the denominator is zero.

## D6. `Formalism.HN.htQ`

With the same parameters and assumptions as `ht`, but with two explicit $\mathcal O_K$-submodules $L,S\subseteq V$,

$$
\operatorname{htQ}(b,X,L,S)
=
2^{\,nPl(K)\,(rkK(L)-rkK(S))}
\cdot
\left|\operatorname{disc}(K)\right|^{-\frac{rkK(L)-rkK(S)}{2}}
\cdot
\operatorname{covol}\!\left(
\operatorname{quot}\bigl(
\operatorname{zl}(\operatorname{realize}(b,X),L),
\operatorname{zl}(\operatorname{realize}(b,X),S)
\bigr)
\right).
$$

Here $rkK(L)-rkK(S)$ is the real difference of the two natural numbers.

## D7. `Formalism.HN.sizeQ`

With the same parameters and assumptions as `htQ`, the explicit arguments are $b,X,L,S$. Then

$$
\operatorname{sizeQ}(b,X,L,S)
=
\operatorname{htQ}(b,X,L,S)^{\frac{1}{2\,nPl(K)\,(rkK(L)-rkK(S))}}.
$$

Again the exponent uses the real difference $rkK(L)-rkK(S)$.

## D8. `Formalism.HN.leastSize`

With the same parameters and assumptions as `size`, the explicit arguments are $b,X$ and an $\mathcal O_K$-submodule $B\subseteq V$. Then

$$
\operatorname{leastSize}(b,X,B)
=
\inf\left\{
t\in\mathbb R
\;\middle|\;
\exists R\subseteq B,\ R\neq 0,\ \operatorname{size}(b,X,R)=t
\right\}.
$$

Here $R$ ranges over $\mathcal O_K$-submodules of $V$, and $R\neq 0$ means $R\neq \bot$. No finite-generation hypothesis is imposed.

## D9. `Formalism.HN.largestSize`

With the same parameters and assumptions as `sizeQ`, the explicit arguments are $b,X$ and an $\mathcal O_K$-submodule $A\subseteq V$. Then

$$
\operatorname{largestSize}(b,X,A)
=
\sup\left\{
t\in\mathbb R
\;\middle|\;
\exists S\subseteq V,\ 
\operatorname{IsSat}(\operatorname{realize}(b,X),A,S),\ 
S\neq A,\ 
\operatorname{sizeQ}(b,X,A,S)=t
\right\}.
$$

Here $S$ ranges over $\mathcal O_K$-submodules of $V$, and `IsSat` is the reference saturatedness predicate.

## D10. `Formalism.HN.gramPl`

Let $K$ be a field, $V$ an additive commutative group with a $K$-module structure, and $\iota$ a finite decidable index type. The explicit arguments are a basis $b:\operatorname{Basis}\iota K V$, a family $X:\operatorname{InfinitePlace}(K)\to \operatorname{Matrix}\iota\iota\mathbb C$, an infinite place $v$, and a map $e:\operatorname{Fin} j\to V$, where $j:\mathbb N$ is an implicit parameter. Then `gramPl b X v e` is the $j\times j$ complex matrix whose $(a,c)$-entry is

$$
\operatorname{majAt}(b,X,v,e(a),e(c)).
$$

Here `majAt` is the reference construction. The assumptions are `[Field K]`, `[AddCommGroup V]`, `[Module K V]`, `[Fintype ι]`, and `[DecidableEq ι]`. No number-field, star-ring, $\mathcal O_K$-module, or scalar-tower assumption is used.

## D11. `Formalism.HN.opNormAt`

Let $K$ be a field; $V,W$ additive commutative groups with $K$-module structures; and $\iota,\kappa$ finite decidable index types. The explicit arguments are bases $b:\operatorname{Basis}\iota K V$, $b':\operatorname{Basis}\kappa K W$, families of complex matrices $X:\operatorname{InfinitePlace}(K)\to \operatorname{Matrix}\iota\iota\mathbb C$ and $X':\operatorname{InfinitePlace}(K)\to \operatorname{Matrix}\kappa\kappa\mathbb C$, an infinite place $v$, and a $K$-linear map $\varphi:V\to W$. Then `opNormAt b X b' X' v φ` is the operator norm of the continuous linear map obtained from the complex matrix

$$
(X'(v))^{-1}\,
\cdot\,
\operatorname{map}_{v.\mathrm{embedding}}\bigl(\operatorname{toMatrix}_{b,b'}(\varphi)\bigr)
\cdot\,
X(v),
$$

where `map` applies the complex embedding $v.\mathrm{embedding}$ entrywise, and then one converts the resulting matrix to a Euclidean linear map and takes its continuous-linear-map norm. The assumptions are `[Field K]`, `[AddCommGroup V]`, `[Module K V]`, `[AddCommGroup W]`, `[Module K W]`, `[Fintype ι]`, `[DecidableEq ι]`, `[Fintype κ]`, and `[DecidableEq κ]`.

## D12. `Formalism.HN.htMap`

Let $K$ be a field and number field; $V,W$ additive commutative groups with $K$-module structures; and $\iota,\kappa$ finite decidable index types. The explicit arguments are $b,X,b',X'$, and a $K$-linear map $\varphi:V\to W$. Then

$$
\operatorname{htMap}(b,X,b',X',\varphi)
=
\frac{1}{nPl(K)}
\sum_{v:\operatorname{InfinitePlace}(K)}
\log\!\left(
\operatorname{opNormAt}(b,X,b',X',v,\varphi)^2
\right).
$$

The assumptions are `[Field K]`, `[NumberField K]`, `[AddCommGroup V]`, `[Module K V]`, `[AddCommGroup W]`, `[Module K W]`, `[Fintype ι]`, `[DecidableEq ι]`, `[Fintype κ]`, and `[DecidableEq κ]`. No star-ring, $\mathcal O_K$-module, or scalar-tower assumption is used.

## D13. `Formalism.HN.muDef`

Let $K$ be a field, number field, and star ring; $V$ an additive commutative group with $K$-module and $\mathcal O_K$-module structures; and $\iota$ a finite decidable index type. The explicit arguments are $b,X,L$. Then

$$
\operatorname{muDef}(b,X,L)
=
2\,\operatorname{slope}\bigl(\operatorname{realize}(b,X),L\bigr)
-
\log 2
+
\frac{\operatorname{logDisc}(K)}{\operatorname{finrank}_{\mathbb Q}(K)}.
$$

Here `slope` is `Formalism.HN.slope`. The assumptions are `[Field K]`, `[NumberField K]`, `[StarRing K]`, `[AddCommGroup V]`, `[Module K V]`, `[Module (𝓞 K) V]`, `[Fintype ι]`, and `[DecidableEq ι]`. No scalar-tower assumption is used.

## D14. `Formalism.HN.muMaxDef`

With the same parameters and assumptions as `muDef`,

$$
\operatorname{muMaxDef}(b,X,L)
=
2\,\operatorname{muMax}\bigl(\operatorname{realize}(b,X),L\bigr)
-
\log 2
+
\frac{\operatorname{logDisc}(K)}{\operatorname{finrank}_{\mathbb Q}(K)}.
$$

Here `muMax` is `Formalism.HN.muMax`.

## D15. `Formalism.HN.muMinDef`

With the same parameters and assumptions as `muDef`,

$$
\operatorname{muMinDef}(b,X,L)
=
2\,\operatorname{muMin}\bigl(\operatorname{realize}(b,X),L\bigr)
-
\log 2
+
\frac{\operatorname{logDisc}(K)}{\operatorname{finrank}_{\mathbb Q}(K)}.
$$

Here `muMin` is `Formalism.HN.muMin`.

## D16. `Formalism.HN.PlLat`

`PlLat` is the proposition asserting the following. For all types $K,V,\iota$ in `Type` (`Type 0`), with assumptions
`[Field K]`, `[NumberField K]`, `[StarRing K]`,
`[AddCommGroup V]`, `[Module K V]`, `[Module (𝓞 K) V]`, `[IsScalarTower (𝓞 K) K V]`,
`[Fintype ι]`, `[DecidableEq ι]`,
for every basis $b:\operatorname{Basis}\iota K V$ and every

$$
X:\operatorname{InfinitePlace}(K)\to \operatorname{Matrix}\iota\iota\mathbb C,
$$

if $\det(X(v))$ is a unit for every infinite place $v$, then for every finitely generated $\mathcal O_K$-submodule $L\subseteq V$, the following three assertions hold:
1. $\operatorname{IsLat}(\operatorname{realize}(b,X),L)$;
2. $\operatorname{rk}(\operatorname{realize}(b,X),L)=\operatorname{finrank}_{\mathbb Q}(K)\cdot rkK(L)$;
3. $0<\operatorname{ht}(b,X,L)$.

## D17. `Formalism.HN.HtGram`

`HtGram` is the proposition asserting the following. For all $K,V,\iota$ in `Type`, with assumptions
`[Field K]`, `[NumberField K]`, `[StarRing K]`, `[IsTotallyComplex K]`,
`[AddCommGroup V]`, `[Module K V]`, `[Module (𝓞 K) V]`, `[IsScalarTower (𝓞 K) K V]`,
`[Fintype ι]`, `[DecidableEq ι]`,
for every $b,X$, if $\det(X(v))$ is a unit for all $v$, then for every natural number $j$ and every map $e:\operatorname{Fin} j\to V$, if $e$ is $K$-linearly independent, then:
1. 

$$
\operatorname{ht}\bigl(b,X,\operatorname{span}_{\mathcal O_K}(\operatorname{range} e)\bigr)
=
\prod_{v:\operatorname{InfinitePlace}(K)}
\operatorname{Re}\!\left(\det\bigl(\operatorname{gramPl}(b,X,v,e)\bigr)\right);
$$

2. for every finitely generated $\mathcal O_K$-submodule $L\subseteq V$, if

$$
\operatorname{span}_{\mathcal O_K}(\operatorname{range} e)\le L
\quad\text{and}\quad
rkK(L)=j,
$$

then

$$
\operatorname{ht}(b,X,L)\cdot
\left(\operatorname{relIndex}\bigl(\operatorname{span}_{\mathcal O_K}(\operatorname{range} e)_{\mathbb Z},L_{\mathbb Z}\bigr):\mathbb R\right)
=
\operatorname{ht}\bigl(b,X,\operatorname{span}_{\mathcal O_K}(\operatorname{range} e)\bigr),
$$

where the index is the index of the corresponding additive subgroups, coerced to a real number.

## D18. `Formalism.HN.SizeMu`

`SizeMu` is the proposition asserting the following. For all $K,V,\iota$ in `Type`, with assumptions
`[Field K]`, `[NumberField K]`, `[StarRing K]`, `[IsTotallyComplex K]`,
`[AddCommGroup V]`, `[Module K V]`, `[Module (𝓞 K) V]`, `[IsScalarTower (𝓞 K) K V]`,
`[Fintype ι]`, `[DecidableEq ι]`,
for every $b,X$, if $\det(X(v))$ is a unit for all $v$, then for every finitely generated $\mathcal O_K$-submodule $L\subseteq V$ with $L\neq \bot$, setting

$$
c=\frac{\log 2}{2}-\frac{\operatorname{logDisc}(K)}{2\,\operatorname{finrank}_{\mathbb Q}(K)},
$$

the following six assertions hold:
1. $\operatorname{size}(b,X,L)=\exp\!\bigl(c-\operatorname{slope}(\operatorname{realize}(b,X),L)\bigr)$;
2. $\operatorname{muDef}(b,X,L)=-2\log(\operatorname{size}(b,X,L))$;
3. for every $\mathcal O_K$-submodule $S\subseteq V$, if $\operatorname{IsSat}(\operatorname{realize}(b,X),L,S)$ and $S\neq L$, then

$$
\operatorname{sizeQ}(b,X,L,S)
=
\exp\!\left(
c-
\operatorname{slope}_F\!\left(
\operatorname{quot}\bigl(
\operatorname{zl}(\operatorname{realize}(b,X),L),
\operatorname{zl}(\operatorname{realize}(b,X),S)
\bigr)
\right)
\right),
$$

where $\operatorname{slope}_F$ is `Formalism.F.slope`;
4. $\operatorname{leastSize}(b,X,L)=\exp\!\bigl(c-\operatorname{muMax}(\operatorname{realize}(b,X),L)\bigr)$;
5. $\operatorname{largestSize}(b,X,L)=\exp\!\bigl(c-\operatorname{muMin}(\operatorname{realize}(b,X),L)\bigr)$;
6. for every finitely generated $\mathcal O_K$-submodule $L'\subseteq V$, if $L\le L'$ and $rkK(L')=rkK(L)$, then

$$
\operatorname{ht}(b,X,L')\le \operatorname{ht}(b,X,L).
$$

## D19. `Formalism.HN.HtImage`

`HtImage` is the proposition asserting the following. For all $K,V,\iota,W,\kappa$ in `Type`, with assumptions
`[Field K]`, `[NumberField K]`, `[StarRing K]`, `[IsTotallyComplex K]`,
`[AddCommGroup V]`, `[Module K V]`, `[Module (𝓞 K) V]`, `[IsScalarTower (𝓞 K) K V]`,
`[Fintype ι]`, `[DecidableEq ι]`,
`[AddCommGroup W]`, `[Module K W]`, `[Module (𝓞 K) W]`, `[IsScalarTower (𝓞 K) K W]`,
`[Fintype κ]`, `[DecidableEq κ]`,
for every $b,X,b',X'$, if all determinants $\det(X(v))$ and $\det(X'(v))$ are units, then for every $K$-linear map $\varphi:V\to W$ and every finitely generated $\mathcal O_K$-submodule $A\subseteq V$, one has:
1. 

$$
\operatorname{IsSat}\bigl(
\operatorname{realize}(b,X),A,
A\sqcap(\ker\varphi)\text{ restricted to }\mathcal O_K
\bigr);
$$

2. 

$$
\operatorname{ht}\bigl(b',X',A.map(\varphi|_{\mathcal O_K})\bigr)
\le
\left(
\prod_{v:\operatorname{InfinitePlace}(K)}
\operatorname{opNormAt}(b,X,b',X',v,\varphi)^{2\,rkK(A.map(\varphi|_{\mathcal O_K}))}
\right)
\cdot
\operatorname{htQ}\bigl(
b,X,A,
A\sqcap(\ker\varphi)\text{ restricted to }\mathcal O_K
\bigr).
$$

## D20. `Formalism.HN.SizeIneq`

`SizeIneq` is the proposition asserting the following. With the same types and assumptions as `HtImage`, for every $b,X,b',X'$, if all determinants $\det(X(v))$ and $\det(X'(v))$ are units, then for every $K$-linear map $\varphi:V\to W$ and finitely generated $\mathcal O_K$-submodules $A\subseteq V$, $B\subseteq W$, if

$$
A.map(\varphi|_{\mathcal O_K})\le B
\quad\text{and}\quad
A.map(\varphi|_{\mathcal O_K})\neq \bot,
$$

then

$$
\frac{\operatorname{leastSize}(b',X',B)}{\operatorname{largestSize}(b,X,A)}
\le
\left(
\prod_{v:\operatorname{InfinitePlace}(K)}
\operatorname{opNormAt}(b,X,b',X',v,\varphi)
\right)^{\frac{1}{nPl(K)}}.
$$

## D21. `Formalism.HN.Twist`

`Twist` is the proposition asserting the following. For all $K,V,\iota$ in `Type`, with assumptions
`[Field K]`, `[NumberField K]`, `[StarRing K]`, `[IsTotallyComplex K]`,
`[AddCommGroup V]`, `[Module K V]`, `[Module (𝓞 K) V]`, `[IsScalarTower (𝓞 K) K V]`,
`[Fintype ι]`, `[DecidableEq ι]`,
for every $b,X$ and every $c:\operatorname{InfinitePlace}(K)\to\mathbb R$, if $\det(X(v))$ is a unit and $c(v)>0$ for every $v$, define

$$
X'(v)=(c(v):\mathbb C)\cdot X(v),
\qquad
t=\frac{1}{nPl(K)}\sum_{v:\operatorname{InfinitePlace}(K)}\log(c(v)).
$$

Then for every finitely generated $\mathcal O_K$-submodule $L\subseteq V$:
1. if $L\neq \bot$, then

$$
\operatorname{slope}(\operatorname{realize}(b,X'),L)
=
\operatorname{slope}(\operatorname{realize}(b,X),L)+t;
$$

2. if $L\neq \bot$, then

$$
\operatorname{muMax}(\operatorname{realize}(b,X'),L)
=
\operatorname{muMax}(\operatorname{realize}(b,X),L)+t,
$$

and

$$
\operatorname{muMin}(\operatorname{realize}(b,X'),L)
=
\operatorname{muMin}(\operatorname{realize}(b,X),L)+t;
$$

3. if $L\neq \bot$, then

$$
\operatorname{muDef}(b,X',L)=\operatorname{muDef}(b,X,L)+2t,
$$

$$
\operatorname{muMaxDef}(b,X',L)=\operatorname{muMaxDef}(b,X,L)+2t,
$$

$$
\operatorname{muMinDef}(b,X',L)=\operatorname{muMinDef}(b,X,L)+2t;
$$

4. for every real $\theta$,

$$
\operatorname{hnStep}(\operatorname{realize}(b,X'),L,\theta+t)
=
\operatorname{hnStep}(\operatorname{realize}(b,X),L,\theta).
$$

## D22. `Formalism.HN.SlopeIneqMean`

`SlopeIneqMean` is the proposition asserting the following. With the same types and assumptions as `HtImage`, for every $b,X,b',X'$, if all determinants $\det(X(v))$ and $\det(X'(v))$ are units, then for every $K$-linear map $\varphi:V\to W$ and every finitely generated $\mathcal O_K$-submodule $A\subseteq V$, if

$$
A.map(\varphi|_{\mathcal O_K})\neq \bot,
$$

then:
1. 

$$
\operatorname{muMinDef}(b,X,A)-\operatorname{htMap}(b,X,b',X',\varphi)
\le
\operatorname{muMinDef}\bigl(b',X',A.map(\varphi|_{\mathcal O_K})\bigr);
$$

2. for every finitely generated $\mathcal O_K$-submodule $B\subseteq W$ with

$$
A.map(\varphi|_{\mathcal O_K})\le B,
$$

one has

$$
\operatorname{muMinDef}(b,X,A)
\le
\operatorname{muMaxDef}(b',X',B)+\operatorname{htMap}(b,X,b',X',\varphi),
$$

and if $\varphi$ is injective on the underlying set of $A$, then

$$
\operatorname{muMaxDef}(b,X,A)
\le
\operatorname{muMaxDef}(b',X',B)+\operatorname{htMap}(b,X,b',X',\varphi).
$$

## D23. `Formalism.HN.RescaleCovol`

`RescaleCovol` is the proposition asserting the following. For all $K,V,\iota$ in `Type`, with assumptions
`[Field K]`, `[NumberField K]`, `[StarRing K]`, `[IsTotallyComplex K]`,
`[AddCommGroup V]`, `[Module K V]`, `[Module (𝓞 K) V]`, `[IsScalarTower (𝓞 K) K V]`,
`[Fintype ι]`, `[DecidableEq ι]`,
for every $b,X,c:\operatorname{InfinitePlace}(K)\to\mathbb R$, if $\det(X(v))$ is a unit and $c(v)>0$ for every $v$, then for every finitely generated $\mathcal O_K$-submodule $N\subseteq V$,

$$
\operatorname{covol}\!\left(
\operatorname{zl}\bigl(
\operatorname{realize}(b,\,v\mapsto c(v)\cdot X(v)),N
\bigr)
\right)
=
\left(\prod_{v:\operatorname{InfinitePlace}(K)} c(v)\right)^{-2\,rkK(N)}
\cdot
\operatorname{covol}\!\left(
\operatorname{zl}\bigl(
\operatorname{realize}(b,X),N
\bigr)
\right).
$$
