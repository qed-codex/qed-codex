---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/IsGrpPullback.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.OAct", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.resG", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.secOn", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.LBIso"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2b5873575054fa6a0ae1954924330436b8e4daa14f794dcdd5293bae22ccc2f0", "reformalizer": "gpt-6.2-sol", "total": 6, "undecided": 0, "verified": 5, "wrong": 1}
---

# Setting

Lean 4 (v4.33.1) with Mathlib, in a `noncomputable section`, namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. Opened: `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, and `ReciprocityTheory.ChartRestriction.G.Semi`. From the latter comes the line-bundle structure `LB X` on a scheme $X$: an index type `ι`, chart opens `U i`, and transition units `g i j` in the units of $\Gamma(X, U_i\sqcap U_j)$; also `LB.Iso L M` (a generator of the quotient bundle of $M$ by $L$) whose predicate `IsGen` says it is a genuine trivialisation. From the namespace itself, `Sp K` is the scheme `Spec (CommRingCat.of K)`. For a group object $G$ in `Over S`, morphisms $T \to G$ form a monoid under the group law (product written `*`), and `IsMonHom` says a morphism respects the monoid structure. Composition $f$ then $g$ is written `f ≫ g`.

Section variables: implicit schemes $S$ and $X$, both in `Scheme.{0}`. Each declaration takes only those it mentions (implicitly, before its own binders); a declaration that binds its own $X$ shadows the section variable.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.abLocus`

Arguments: implicit scheme $S$; explicit object $G$ of `Over S` (no group structure required). Value: the set of points $s$ of $S$ such that for every type $K$ with instances `[Field K]` and `[IsAlgClosed K]` and every morphism $t$ from `Sp K` to $S$: if $s$ lies in the set-theoretic range of $t$ (`Set.range` of $t$ as a map on points), then the second projection `pullback.snd` of the pullback of the structure morphism `G.hom` along $t$ is proper (`IsProper`). In words: the locus of points over which all geometric fibres of $G$ are proper.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.OAct`

A `structure` with parameters: implicit scheme $S$; explicit type $O$ with instance `[CommRing O]`; explicit object $G$ of `Over S` with instance `[GrpObj G]`. It describes an action of the ring $O$ on the group object $G$ by endomorphisms. Its fields, in order:

1. `act` : a function sending each $a\in O$ to an endomorphism of $G$ (a morphism $G\to G$ in `Over S`).
2. `hom` : for every $a$, the morphism `act a` is a monoid morphism (`IsMonHom`).
3. `one` : `act 1` is the identity morphism of $G$.
4. `mul` : for all $a, b$, `act` at $a\cdot b$ equals the composite `act a` followed by `act b` (that is, first `act a` and then `act b`, written with `≫`).
5. `add` : for all $a, b$, `act` at $a+b$ equals the product `act a * act b` in the monoid of endomorphisms of $G$ (pointwise group law).

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback`

Arguments: implicit scheme $S$ (the section variable, coming first), then implicit scheme $S'$ (in `Scheme.{0}`); explicit $G'$ of `Over S'` with `[GrpObj G']`; explicit $G$ of `Over S` with `[GrpObj G]`; explicit morphism $f : S'\to S$; explicit morphism of schemes $\varphi$ from `G'.left` to `G.left`. Value: the conjunction of

* the square is a pullback: `IsPullback` with arguments, in order, $\varphi$, `G'.hom`, `G.hom` and $f$ (top map $\varphi$, left map `G'.hom`, right map `G.hom`, bottom map $f$);
* compatibility with the group laws: for every object $T$ of `Over S'`, all morphisms $x, y$ from $T$ to $G'$, and all morphisms $x_0, y_0$ from `Over.mk` of (`T.hom` followed by $f$) to $G$ (i.e. $T$ viewed over $S$): if the underlying scheme morphism of $x_0$ equals that of $x$ followed by $\varphi$, and that of $y_0$ equals that of $y$ followed by $\varphi$, then the underlying morphism of the product $x_0 * y_0$ equals the underlying morphism of $x * y$ followed by $\varphi$.

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.resG` (abbreviation)

An `abbrev`. Arguments: explicit scheme $X$ (its own binder, `Scheme.{0}`; the section variable $S$ is not used); implicit opens $U$, $V$ of $X$; explicit proof $h$ of $V\le U$. Value: the ring homomorphism from $\Gamma(X,U)$ to $\Gamma(X,V)$ given by the restriction map: the presheaf of $X$ applied (`map`) to `homOfLE h`, passed to the opposite category (`.op`), and then the underlying ring homomorphism (`.hom`).

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.secOn`

Arguments: implicit scheme $X$ (section variable); explicit line bundle $L$ (of type `LB X`); explicit open $V$ of $X$. Value: a set of families $s$ assigning to each chart index $i$ an element $s_i\in\Gamma(X, V\sqcap U_i)$ (a dependent function type over the chart indices). It is the set of those $s$ such that for all chart indices $i, j$, on the triple intersection $V\sqcap U_i\sqcap U_j$ (parsed as $(V\sqcap U_i)\sqcap U_j$):

$s_i$ restricted (via `resG X`) from $V\sqcap U_i$ to the triple intersection, with inclusion proof `inf_le_left`,

equals the product of

* the transition unit `L.g i j`, coerced to an element of $\Gamma(X, U_i\sqcap U_j)$, restricted to the triple intersection, the inclusion into $U_i\sqcap U_j$ being proved by `le_inf` of (`inf_le_left` composed via `trans` with `inf_le_right`) and `inf_le_right`;
* $s_j$ restricted from $V\sqcap U_j$ to the triple intersection, the inclusion proved by `le_inf` of (`inf_le_left` composed via `trans` with `inf_le_left`) and `inf_le_right`.

So `secOn L V` is the set of sections of $L$ over $V$, written in local charts.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.LBIso`

Arguments: implicit scheme $X$ (section variable); explicit line bundles $L$ and $M$ on $X$ (type `LB X`). Value: the proposition that there exists $w$ of type `LB.Iso L M` with `w.IsGen`; i.e. $L$ and $M$ are isomorphic line bundles.
