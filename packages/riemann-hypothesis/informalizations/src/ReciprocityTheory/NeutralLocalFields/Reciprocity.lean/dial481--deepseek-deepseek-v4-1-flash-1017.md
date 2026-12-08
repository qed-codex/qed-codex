---
module: "src/ReciprocityTheory/NeutralLocalFields/Reciprocity.lean"
declarations: ["Neutral.B1.IsFiniteAbelian", "Neutral.B1.isFiniteAbelian_bot", "Neutral.B1.Ideles", "Neutral.B1.diagUnits", "Neutral.B1.IdeleClassGroup", "Neutral.B1.IsUniformiserAt", "Neutral.B1.exists_isUniformiserAt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "cf3b49c8e3405a3c31d48e9e7257375f95f74a7383d5fb348a6a923770efffc4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 41, "undecided": 22, "verified": 7, "wrong": 12}
---

# Setting

All declarations are in the namespace `Neutral.B1` and in a `noncomputable` section. The namespaces `NumberField`, `IsDedekindDomain`, `ValuativeRel`, and `Topology` are open.

The module has three ambient contexts:

- In the Galois section, there is a type $F$ in a universe (`Type*`) with a field structure. The type $F$ is an explicit section parameter; the field structure is instance-implicit.
- In the local section, there is a type $K$ in a universe with a field structure, a `ValuativeRel K` structure, and a topological-space structure. The type $K$ is an explicit section parameter; the structures are instance-implicit. For `LocalReciprocity` and `LocalExistence`, an additional instance `IsNonarchimedeanLocalField K` is assumed.
- In the global and Chebotarev sections, there is a type $K$ in a universe with field and number-field structures. The type $K$ is an explicit section parameter; the structures are instance-implicit.

All type parameters written as `Type*` are universe-polymorphic. The abbreviations `Ideles` and `IdeleClassGroup` are declared as `Type _`, i.e. types in the universe of the adele ring, not propositions. All definitions are noncomputable because of the surrounding `noncomputable section`; `finiteSingle` additionally uses classical choice.

## D1. `Neutral.B1.IsFiniteAbelian`

This is a `Prop`-valued structure. For an ambient field $F$, it is a structure on an intermediate field

$$
L : \operatorname{IntermediateField}(F,\overline F),
$$

where $\overline F$ is `AlgebraicClosure F`. The parameter $L$ is explicit. Its fields, in order, are:

1. `finiteDimensional`: $L$ is finite-dimensional over $F$.
2. `isGalois`: the extension $F \subseteq L$ is Galois.
3. `comm`: any two $F$-algebra automorphisms of $L$ commute under multiplication.

## D2. `Neutral.B1.isFiniteAbelian_bot`

For any field $F$, the bottom intermediate field

$$
\bot \subseteq \overline F
$$

satisfies `IsFiniteAbelian F ⊥`.

Proof: the finite-dimensional and Galois fields are supplied by typeclass inference. For commutativity, the proof shows that every $F$-algebra automorphism of the bottom field is the identity: every element of the bottom field is of the form $\operatorname{algebraMap}(r)$ for some $r \in F$, and an $F$-algebra automorphism fixes such elements by `AlgEquiv.commutes`. Hence every automorphism equals $1$, so any two automorphisms commute.

## D3. `Neutral.B1.toAb`

For a field $F$, this is the canonical monoid homomorphism

$$
\operatorname{toAb}_F : \operatorname{Gal}(\overline F/F) \longrightarrow \operatorname{Gal}(\overline F/F)^{\mathrm{ab}}
$$

from the absolute Galois group of $F$ to its abelianization, defined as the quotient map.

## D4. `Neutral.B1.abRestrict`

For a field $F$, an intermediate field $L$ of $\overline F$, and a proof

$$
h : \texttt{IsFiniteAbelian}(F,L),
$$

this defines a monoid homomorphism

$$
\texttt{abRestrict}(F,L,h) :
\operatorname{Gal}(\overline F/F)^{\mathrm{ab}}
\longrightarrow (L \simeq_F L).
$$

It is induced by restricting an element of the absolute Galois group to $L$. The construction uses the finite-dimensionality and Galois hypotheses from $h$, and uses $h.\text{comm}$ to regard $(L \simeq_F L)$ as commutative during the quotient lift. The compatibility condition is that the kernel of the restriction homomorphism is closed, because it is the fixing subgroup of $L$, and contains the commutator subgroup.

## D5. `Neutral.B1.abRestrict_mk`

Let $L$ be an intermediate field, $h : \texttt{IsFiniteAbelian}(F,L)$, and let

$$
g : \overline F \simeq_F \overline F.
$$

With the Galois instance supplied by $h$, one has

$$
\texttt{abRestrict}(F,L,h)(\operatorname{toAb}_F(g))
=
\operatorname{restrictNormalHom}_L(g),
$$

i.e. the induced map sends the abelianized class of $g$ to the restriction of $g$ to $L$.

Proof: unfold `abRestrict` and `toAb`, then apply the quotient-lift computation `QuotientGroup.lift_mk'`, which says that lifting a quotient class represented by $g$ gives the original map evaluated at $g$.

## D6. `Neutral.B1.integersBar`

For a field $K$ with the local-section structures, this defines the subalgebra

$$
\texttt{integersBar}(K)
\subseteq \operatorname{AlgebraicClosure}(K)
$$

over $\mathcal O[K]$ given by the integral closure of $\mathcal O[K]$ in $\operatorname{AlgebraicClosure}(K)$.

## D7. `Neutral.B1.maxIdealBar`

For the same $K$, this defines the subset

$$
\texttt{maxIdealBar}(K)\subseteq \operatorname{AlgebraicClosure}(K)
$$

consisting of those $y$ such that

$$
y \in \texttt{integersBar}(K)
\quad\text{and}\quad
\bigl(y=0 \text{ or } y^{-1}\notin \texttt{integersBar}(K)\bigr).
$$

It is a set, not an ideal structure.

## D8. `Neutral.B1.IsUniformiser`

For $\pi \in K$, the predicate `IsUniformiser(K,π)` holds iff there exists a proof $h_\pi : \pi \in \mathcal O[K]$ such that the element

$$
\langle \pi, h_\pi\rangle \in \mathcal O[K]
$$

is irreducible.

## D9. `Neutral.B1.IsFrobeniusLift`

For an automorphism

$$
g : \operatorname{AlgebraicClosure}(K)\simeq_K \operatorname{AlgebraicClosure}(K),
$$

the predicate `IsFrobeniusLift(K,g)` holds iff for every

$$
x\in \texttt{integersBar}(K),
$$

one has

$$
g(x)-x^{\operatorname{Nat.card}(\mathfrak k[K])}
\in \texttt{maxIdealBar}(K),
$$

where $\mathfrak k[K]$ is the residue field appearing in the source. Thus $g$ acts as a lift of Frobenius on integral elements modulo `maxIdealBar`.

## D10. `Neutral.B1.normGroup`

For an intermediate field $L$ of $\operatorname{AlgebraicClosure}(K)$ over $K$, this defines the subgroup

$$
\texttt{normGroup}(K,L)\le K^\times
$$

equal to the range of the map on units induced by the algebra norm

$$
\operatorname{Norm}_{L/K}: L \to K.
$$

Thus it is the subgroup of $K^\times$ consisting of norms of units of $L$.

## D11. `Neutral.B1.IsLocalArtinMap`

For a monoid homomorphism

$$
\operatorname{Art}: K^\times \to \operatorname{Gal}(\overline K/K)^{\mathrm{ab}},
$$

the predicate `IsLocalArtinMap(K,Art)` is the conjunction of the following conditions, in order:

1. $\operatorname{Art}$ is continuous.
2. $\operatorname{Art}$ is injective.
3. The range of $\operatorname{Art}$ is dense.
4. For every unit $\pi \in K^\times$, if its underlying element is a uniformiser of $K$, then for every
   

$$
g : \overline K \simeq_K \overline K
$$

   with $\operatorname{toAb}_K(g)=\operatorname{Art}(\pi)$, the automorphism $g$ is a Frobenius lift.
5. For every intermediate field $L$ and every $h:\texttt{IsFiniteAbelian}(K,L)$, the composite
   

$$
K^\times \xrightarrow{\operatorname{Art}}
   \operatorname{Gal}(\overline K/K)^{\mathrm{ab}}
   \xrightarrow{\texttt{abRestrict}(K,L,h)}
   (L\simeq_K L)
$$

   is surjective, and its kernel is exactly `normGroup(K,L)`.

## D12. `Neutral.B1.LocalReciprocity`

Assume $K$ is a nonarchimedean local field. Then `LocalReciprocity(K)` is the proposition that there exists a monoid homomorphism

$$
\operatorname{Art}: K^\times \to \operatorname{Gal}(\overline K/K)^{\mathrm{ab}}
$$

satisfying `IsLocalArtinMap(K,Art)`.

## D13. `Neutral.B1.LocalExistence`

Assume $K$ is a nonarchimedean local field. Then `LocalExistence(K)` is the proposition that for every subgroup

$$
H\le K^\times,
$$

if $H$ is open in $K^\times$ and has finite index in $K^\times$, then there exist an intermediate field $L$ and a proof

$$
h:\texttt{IsFiniteAbelian}(K,L)
$$

such that

$$
\texttt{normGroup}(K,L)=H.
$$

## D14. `Neutral.B1.Ideles`

For a number field $K$, `Ideles(K)` is the abbreviation

$$
\texttt{Ideles}(K) := \bigl(\operatorname{AdeleRing}(\mathcal O_K,K)\bigr)^\times,
$$

the type of units of the adele ring of $K$. It is a type in the universe of the adele ring.

## D15. `Neutral.B1.diagUnits`

For a number field $K$, this defines the monoid homomorphism

$$
\texttt{diagUnits}(K): K^\times \to \texttt{Ideles}(K)
$$

induced on units by the algebra map

$$
K \to \operatorname{AdeleRing}(\mathcal O_K,K).
$$

It sends a unit $k\in K^\times$ to the principal idele represented by the diagonal adele with all components given by $k$.

## D16. `Neutral.B1.IdeleClassGroup`

For a number field $K$, this is the abbreviation

$$
\texttt{IdeleClassGroup}(K)
:=
\texttt{Ideles}(K)\big/\bigl(\texttt{diagUnits}(K)\bigr).\mathrm{range},
$$

the quotient of the idele group by the subgroup of principal ideles. It is a type.

## D17. `Neutral.B1.IsUnramifiedIn`

For a number field $K$, a height-one prime $v$ of $\mathcal O_K$, a field $L$ with an algebra structure over $K$, the predicate

$$
\texttt{IsUnramifiedIn}(K,v,L)
$$

holds iff for every prime ideal $Q$ of $\mathcal O_L$ lying over $v.\mathrm{asIdeal}$, the ramification index

$$
Q.\mathrm{ramificationIdx}(\mathcal O_K)
$$

equals $1$.

## D18. `Neutral.B1.IsFrobAt`

Let $L/K$ be finite-dimensional, let

$$
\tau : L \simeq_K L,
$$

and let $Q$ be an ideal of $\mathcal O_L$. Then `IsFrobAt(K,L,τ,Q)` holds iff the induced automorphism of $\mathcal O_L$ over $\mathcal O_K$, obtained via `galRestrict` and viewed as an algebra homomorphism, is arithmetic Frobenius at $Q$.

## D19. `Neutral.B1.IsComplexConjugationAt`

Let $w$ be an infinite place of $K$, let $L/K$ be a field extension, and let

$$
\tau : L \simeq_K L.
$$

Then `IsComplexConjugationAt(K,w,L,τ)` holds iff for every ring homomorphism

$$
\varphi : L \to \mathbb C
$$

whose restriction along $K\to L$ equals the chosen embedding $w.\mathrm{embedding}$, and for every $x\in L$,

$$
\overline{\varphi(x)} = \varphi(\tau x),
$$

where the bar denotes complex conjugation. Thus $\tau$ induces complex conjugation at $w$ under every complex embedding of $L$ extending $w$.

## D20. `Neutral.B1.IsUniformiserAt`

For a height-one prime $v$ and an element $x$ of the $v$-adic completion $K_v$, the predicate `IsUniformiserAt(K,v,x)` holds iff there exists a proof

$$
h_x : x \in v.\mathrm{adicCompletionIntegers}(K)
$$

such that the element $\langle x,h_x\rangle$ is irreducible in the ring $v.\mathrm{adicCompletionIntegers}(K)$.

## D21. `Neutral.B1.IsSupportedAt`

For an idele $a$ and a height-one prime $v$, the predicate `IsSupportedAt(K,a,v)` holds iff:

1. For every infinite place $w$ of $K$, the infinite component $a_w$ equals $1$.
2. For every height-one prime $v'\neq v$, the finite component $a_{v'}$ equals $1$.

Thus $a$ is trivial at infinity and at all finite places except possibly $v$.

## D22. `Neutral.B1.IsGlobalArtinMap`

For a monoid homomorphism

$$
\operatorname{Art}: \texttt{IdeleClassGroup}(K)
\to \operatorname{Gal}(\overline K/K)^{\mathrm{ab}},
$$

the predicate `IsGlobalArtinMap(K,Art)` is the conjunction of the following conditions, in order:

1. $\operatorname{Art}$ is continuous.
2. $\operatorname{Art}$ is surjective.
3. The kernel of $\operatorname{Art}$ equals the connected component of the identity in `IdeleClassGroup(K)`.
4. For every intermediate field $L$, every $h:\texttt{IsFiniteAbelian}(K,L)$, every height-one prime $v$ of $\mathcal O_K$, if $v$ is unramified in $L$, then for every idele $a$ supported at $v$:
   - if the $v$-component $a_v$ is a uniformiser at $v$, then for every prime ideal $Q$ of $\mathcal O_L$ lying over $v.\mathrm{asIdeal}$, the automorphism
     

$$
\texttt{abRestrict}(K,L,h)\bigl(\operatorname{Art}([a])\bigr)
$$

     is Frobenius at $Q$;
   - if the valuation of $a_v$ is $1$, then
     

$$
\texttt{abRestrict}(K,L,h)\bigl(\operatorname{Art}([a])\bigr)=1.
$$

5. For every intermediate field $L$, every $h:\texttt{IsFiniteAbelian}(K,L)$, every real infinite place $w$ of $K$, and every idele $a$ satisfying:
   - all finite components of $a$ are $1$;
   - all infinite components of $a$ except the $w$-component are $1$;
   - the $w$-component is $-1$;
   then the automorphism
   

$$
\texttt{abRestrict}(K,L,h)\bigl(\operatorname{Art}([a])\bigr)
$$

   is complex conjugation at $w$ on $L$.

Here $[a]$ denotes the class of $a$ in `IdeleClassGroup(K)`.

## D23. `Neutral.B1.GlobalReciprocity`

For a number field $K$, `GlobalReciprocity(K)` is the proposition that there exists a monoid homomorphism

$$
\operatorname{Art}: \texttt{IdeleClassGroup}(K)
\to \operatorname{Gal}(\overline K/K)^{\mathrm{ab}}
$$

satisfying `IsGlobalArtinMap(K,Art)`.

## D24. `Neutral.B1.GlobalExistence`

For a number field $K$, `GlobalExistence(K)` is the proposition that for every monoid homomorphism

$$
\operatorname{Art}: \texttt{IdeleClassGroup}(K)
\to \operatorname{Gal}(\overline K/K)^{\mathrm{ab}},
$$

if `IsGlobalArtinMap(K,Art)` holds, then for every subgroup

$$
H\le \texttt{IdeleClassGroup}(K),
$$

if $H$ is open and has finite index in `IdeleClassGroup(K)`, then there exist an intermediate field $L$ and a proof

$$
h:\texttt{IsFiniteAbelian}(K,L)
$$

such that

$$
\ker\left(
\texttt{abRestrict}(K,L,h)\circ \operatorname{Art}
\right)=H.
$$

## D25. `Neutral.B1.rayUnits`

Let $m_0$ be an ideal of $\mathcal O_K$ and let $m_\infty$ be a set of infinite places of $K$. Then `rayUnits(K,m₀,mInf)` is the set of ideles $a$ such that:

1. For every $w\in m_\infty$, the infinite component $a_w$ is a square.
2. For every height-one prime $v$ of $\mathcal O_K$,
   

$$
\operatorname{val}_v(a_v)=1,
$$

   and there exists $x\in m_0$ such that
   

$$
\operatorname{val}_v(a_v-1)
   \le
   \operatorname{val}_v\bigl(\operatorname{algebraMap}_{K\to K_v}(x)\bigr),
$$

   where $x$ is viewed in $K$ and then in the $v$-adic completion.

## D26. `Neutral.B1.one_mem_rayUnits`

For any ideal $m_0$ and any set $m_\infty$ of infinite places, the identity idele $1$ belongs to `rayUnits(K,m₀,mInf)`.

Proof: for each $w\in m_\infty$, $1$ is a square. For each finite place $v$, the valuation of $1$ is $1$ by `map_one`; choosing $x=0\in m_0$, the required inequality for $1-1=0$ holds by simplification.

## D27. `Neutral.B1.finiteSingle`

For a height-one prime $v$, this defines a monoid homomorphism

$$
\texttt{finiteSingle}(K,v):
v.\mathrm{adicCompletion}(K)
\longrightarrow
\operatorname{FiniteAdeleRing}(\mathcal O_K,K).
$$

It sends $x$ to the restricted-product element whose $v$-coordinate is $x$ and whose other finite-place coordinates are $1$. It is defined using classical choice and is a monoid homomorphism.

## D28. `Neutral.B1.localIdele`

For a height-one prime $v$, this defines a monoid homomorphism

$$
\texttt{localIdele}(K,v):
(v.\mathrm{adicCompletion}(K))^\times
\longrightarrow
\texttt{Ideles}(K).
$$

It is induced on units by the monoid homomorphism

$$
x \mapsto \bigl(1,\ \texttt{finiteSingle}(K,v)(x)\bigr)
$$

from $v.\mathrm{adicCompletion}(K)$ to the adele ring. Thus a local unit $x$ maps to the idele with infinite part $1$ and finite part supported only at $v$, with $v$-coordinate $x$.

## D29. `Neutral.B1.localIdele_snd_self`

For a height-one prime $v$ and a unit

$$
x\in (v.\mathrm{adicCompletion}(K))^\times,
$$

the $v$-th finite component of the idele `localIdele(K,v,x)` equals $x$:

$$
\bigl(\texttt{localIdele}(K,v,x)\bigr)_{v}=x.
$$

Proof: unfold the construction to the restricted-product single-coordinate element, then apply `Pi.mulSingle_eq_same`.

## D30. `Neutral.B1.localIdele_isSupportedAt`

For a height-one prime $v$ and a local unit $x$, the idele `localIdele(K,v,x)` is supported at $v$:

$$
\texttt{IsSupportedAt}(K,\texttt{localIdele}(K,v,x),v).
$$

Proof: the infinite components are $1$ by definition. For a finite place $v'\neq v$, the finite coordinate is $1$ by `Pi.mulSingle_eq_of_ne`.

## D31. `Neutral.B1.valued_algebraMap_eq_one`

Let $v$ be a height-one prime, let $y\in \mathcal O_K$, and assume

$$
y\notin v.\mathrm{asIdeal}.
$$

Then the $v$-adic valuation of the image of $y$ in the $v$-adic completion is $1$:

$$
\operatorname{val}_v\bigl(\operatorname{algebraMap}_{K\to K_v}(y)\bigr)=1.
$$

Proof: rewrite the element as the image from $\mathcal O_K$ to the completion, then use
`HeightOneSpectrum.valuedAdicCompletion_eq_valuation'` and
`HeightOneSpectrum.valuation_eq_one_iff_notMem`, together with $y\notin v.\mathrm{asIdeal}$.

## D32. `Neutral.B1.mem_rayUnits_of_isSupportedAt`

Let $m_0$ be an ideal, $m_\infty$ a set of infinite places, $a$ an idele, $v$ a height-one prime. Assume:

1. `IsSupportedAt(K,a,v)`;
2. $\neg\, m_0 \le v.\mathrm{asIdeal}$;
3. $\operatorname{val}_v(a_v)=1$.

Then

$$
a\in \texttt{rayUnits}(K,m_0,m_\infty).
$$

Proof: the infinite-place square condition follows from support, since all infinite components are $1$. For the finite condition at a place $v'$:

- If $v'=v$, use $\neg\,m_0\le v.\mathrm{asIdeal}$ to choose $y\in m_0$ with $y\notin v.\mathrm{asIdeal}$. By D31, $\operatorname{val}_v(y)=1$. The ultrametric inequality gives
  

$$
\operatorname{val}_v(a_v-1)
  \le \max(\operatorname{val}_v(a_v),\operatorname{val}_v(1))=1,
$$

  so it is bounded by $\operatorname{val}_v(y)$.
- If $v'\neq v$, use support to get $a_{v'}=1$, choose $x=0\in m_0$, and the required inequality for $1-1=0$ holds by simplification.

## D33. `Neutral.B1.localIdele_neg_one_mem_rayUnits`

Let $m_0$ be an ideal, $m_\infty$ a set of infinite places, and $v$ a height-one prime. If

$$
\neg\, m_0 \le v.\mathrm{asIdeal},
$$

then

$$
\texttt{localIdele}(K,v,-1)\in \texttt{rayUnits}(K,m_0,m_\infty)
$$

and

$$
\texttt{localIdele}(K,v,-1)\neq 1.
$$

Proof: membership follows from D32 using `localIdele_isSupportedAt`, the hypothesis $\neg\,m_0\le v.\mathrm{asIdeal}$, and the fact that the valuation of $-1$ is $1$. For nonidentity, if `localIdele(K,v,-1)` were equal to $1$, applying the $v$-th finite component and D29 would give $-1=1$ in $K_v$. Then the image of $2$ under $K\to K_v$ would be $0$, contradicting injectivity of the map $K\to K_v$ and $2\neq 0$.

## D34. `Neutral.B1.RayClassFieldExistence`

For a number field $K$, `RayClassFieldExistence(K)` is the proposition that for every monoid homomorphism

$$
\operatorname{Art}: \texttt{IdeleClassGroup}(K)
\to \operatorname{Gal}(\overline K/K)^{\mathrm{ab}},
$$

if `IsGlobalArtinMap(K,Art)` holds, then for every nonzero ideal $m_0$ of $\mathcal O_K$, and every set $m_\infty$ of infinite places all of which are real, there exist an intermediate field $L$ and a proof

$$
h:\texttt{IsFiniteAbelian}(K,L)
$$

such that:

1. For every idele $a$,
   

$$
\texttt{abRestrict}(K,L,h)\bigl(\operatorname{Art}([a])\bigr)=1
$$

   iff there exist $k\in K^\times$ and $u\in \texttt{rayUnits}(K,m_0,m_\infty)$ with
   

$$
a=\texttt{diagUnits}(K,k)\cdot u.
$$

2. For every height-one prime $v$ with $\neg\,m_0\le v.\mathrm{asIdeal}$, the place $v$ is unramified in $L$.

## D35. `Neutral.B1.localNormGroup`

For a height-one prime $v$ and a field $L$ with an algebra structure over $K$, this defines the subgroup

$$
\texttt{localNormGroup}(K,v,L)\le (K_v)^\times
$$

equal to the range of the map on units induced by the algebra norm

$$
\operatorname{Norm}_{(L\otimes_K K_v)/K_v}:
L\otimes_K K_v \to K_v,
$$

where $K_v=v.\mathrm{adicCompletion}(K)$. No finite-dimensional hypothesis is included in this declaration.

## D36. `Neutral.B1.decompGroup`

Let $L/K$ be finite-dimensional and let $Q$ be an ideal of $\mathcal O_L$. Then

$$
\texttt{decompGroup}(K,L,Q)\le (L\simeq_K L)
$$

is the subgroup of $K$-automorphisms of $L$ whose induced automorphism of $\mathcal O_L$ over $\mathcal O_K$ stabilizes $Q$. Equivalently, it is the preimage under `galRestrict` of the stabilizer of $Q$ in the group of $\mathcal O_K$-algebra automorphisms of $\mathcal O_L$.

## D37. `Neutral.B1.localComposite`

Given a global Artin map candidate

$$
\operatorname{Art}: \texttt{IdeleClassGroup}(K)
\to \operatorname{Gal}(\overline K/K)^{\mathrm{ab}},
$$

an intermediate field $L$, a proof $h:\texttt{IsFiniteAbelian}(K,L)$, and a height-one prime $v$, this defines the monoid homomorphism

$$
\texttt{localComposite}(K,\operatorname{Art},L,h,v):
(K_v)^\times \to (L\simeq_K L)
$$

as the composite

$$
(K_v)^\times
\xrightarrow{\texttt{localIdele}(K,v)}
\texttt{Ideles}(K)
\xrightarrow{\text{quotient}}
\texttt{IdeleClassGroup}(K)
\xrightarrow{\operatorname{Art}}
\operatorname{Gal}(\overline K/K)^{\mathrm{ab}}
\xrightarrow{\texttt{abRestrict}(K,L,h)}
(L\simeq_K L).
$$

## D38. `Neutral.B1.exists_isUniformiserAt`

For every height-one prime $v$ of $\mathcal O_K$, there exists a unit

$$
\pi\in (K_v)^\times
$$

such that `IsUniformiserAt(K,v,π)` holds.

Proof: use `IsDiscreteValuationRing.exists_irreducible` on the discrete valuation ring $v.\mathrm{adicCompletionIntegers}(K)$ to obtain an irreducible element $\varpi$. Its underlying element of $K_v$ is nonzero because $\varpi$ is irreducible. Convert it to a unit of $K_v$, and use the membership proof and irreducibility of $\varpi$ as the required witnesses.

## D39. `Neutral.B1.LocalGlobalCompatibility`

For a number field $K$, `LocalGlobalCompatibility(K)` is the proposition that for every monoid homomorphism

$$
\operatorname{Art}: \texttt{IdeleClassGroup}(K)
\to \operatorname{Gal}(\overline K/K)^{\mathrm{ab}},
$$

if `IsGlobalArtinMap(K,Art)` holds, then for every intermediate field $L$, every $h:\texttt{IsFiniteAbelian}(K,L)$, and every height-one prime $v$, the following hold:

1. The kernel of `localComposite(K,Art,L,h,v)` is `localNormGroup(K,v,L)`.
2. For every prime ideal $Q$ of $\mathcal O_L$ lying over $v.\mathrm{asIdeal}$, the range of `localComposite(K,Art,L,h,v)` is `decompGroup(K,L,Q)`.
3. For every uniformiser $\pi$ at $v$ in $K_v^\times$, and every prime ideal $Q$ of $\mathcal O_L$ lying over $v.\mathrm{asIdeal}$, the automorphism
   

$$
\texttt{localComposite}(K,\operatorname{Art},L,h,v)(\pi)
$$

   is Frobenius at $Q$.

The finite-dimensionality instance needed for the Frobenius statement is supplied by $h$.

## D40. `Neutral.B1.frobeniusSet`

Let $L/K$ be finite-dimensional and let $C$ be a conjugacy class of $K$-automorphisms of $L$. Then

$$
\texttt{frobeniusSet}(K,L,C)\subseteq \operatorname{HeightOneSpectrum}(\mathcal O_K)
$$

is the set of height-one primes $v$ such that:

1. $v$ is unramified in $L$;
2. there exists a prime ideal $Q$ of $\mathcal O_L$ lying over $v.\mathrm{asIdeal}$;
3. there exists $\sigma$ in the carrier of the conjugacy class $C$ such that $\sigma$ is Frobenius at $Q$.

## D41. `Neutral.B1.ChebotarevDensity'`

Let $L$ be a number field, finite-dimensional and Galois over $K$, and let $C$ be a conjugacy class of $K$-automorphisms of $L$. Then `ChebotarevDensity'(K,L,C)` is the proposition that the set `frobeniusSet(K,L,C)` has Dirichlet density

$$
\frac{|\operatorname{carrier}(C)|}{|\operatorname{Gal}(L/K)|},
$$

where both cardinalities are natural numbers cast to real numbers. Formally this is the predicate
`NumberField.Set.HasDirichletDensity` applied to `frobeniusSet(K,L,C)` and the real number

$$
\frac{\operatorname{Nat.card}(C.\mathrm{carrier})}{\operatorname{Nat.card}(L\simeq_K L)}.
$$
