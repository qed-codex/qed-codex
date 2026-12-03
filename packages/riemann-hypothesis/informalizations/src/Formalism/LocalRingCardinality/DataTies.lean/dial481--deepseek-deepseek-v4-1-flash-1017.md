---
module: "src/Formalism/LocalRingCardinality/DataTies.lean"
declarations: ["Formalism.BasicNotions.cdScaleTie", "Formalism.BasicNotions.dsigTie", "Formalism.BasicNotions.GoodFTAll"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0f973e24b73f4e497a366d5a7d2f3a4718863120759111fc837cdeb5d086a7f9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 2, "verified": 3, "wrong": 1}
---

# Setting

The module is in the namespace `Formalism.BasicNotions`, with `MeasureTheory`, `Matrix`, and `Formalism.MainNotions.S` opened, inside a noncomputable section. The definitions below are therefore noncomputable. No ambient variables are declared.

The declarations concern an object $D$ of type `Formalism.BasicNotions.D7`; `D7` is a structure in `Type 1`. We use `Formalism.REAL.UJ ε` and `Formalism.REAL.muG ε` as in the reference material. Because `Formalism.MainNotions.S` is opened, the abbreviation `umat` denotes `Formalism.MainNotions.S.umat`. The notation $\mathfrak O_K$ denotes the ring of integers of $K$, and $\to L[\mathbb C]$ denotes continuous complex-linear maps.

In D2, the type $H$ is required to be a type in the lowest universe `Type`, not a universe-polymorphic type.

## D1. `Formalism.BasicNotions.cdScaleTie`

For an explicit $D :$ `Formalism.BasicNotions.D7`, `Formalism.BasicNotions.cdScaleTie D` is the proposition asserting the following.

For every natural number $n$, every function $\varepsilon : \mathrm{Fin}(n) \to \mathrm{Bool}$, every pair of natural numbers $P,Q$, and every equivalence

$$
e : \mathrm{Fin}(P) \oplus \mathrm{Fin}(Q) \simeq \mathrm{Fin}(n),
$$

assume that

$$
\forall i : \mathrm{Fin}(P),\ \varepsilon(e(\mathrm{inl}\,i)) = \mathrm{true},
$$

and

$$
\forall j : \mathrm{Fin}(Q),\ \varepsilon(e(\mathrm{inr}\,j)) = \mathrm{false}.
$$

Then for every set $A$ of elements of `Formalism.REAL.UJ ε`, if $A$ is measurable, the following equality of extended nonnegative real numbers holds:

$$
\bigl((D.s.\mathrm{cdScale}(n,\varepsilon) : \mathrm{ENNReal}) \bullet \mathrm{muG}(\varepsilon)\bigr)(A)
=
(D.cd.\mathrm{cd}(P,Q))\Bigl(
\{ g : \mathrm{UpqT}(P,Q) \mid
\exists a \in A,\ \mathrm{umat}(a) =
\mathrm{Matrix.reindex}(e,e)(\mathrm{UpqT.mat}(g)) \}
\Bigr).
$$

Here $D.s.\mathrm{cdScale}(n,\varepsilon)$ is the `cdScale` field of `D.s`, a nonnegative real, coerced to `ENNReal` and used to scalar-multiply the measure `Formalism.REAL.muG ε`. Also $D.cd.\mathrm{cd}(P,Q)$ is the measure field of the `CDHaar` structure $D.cd$, evaluated at $P,Q$.

## D2. `Formalism.BasicNotions.dsigTie`

For an explicit $D :$ `Formalism.BasicNotions.D7`, `Formalism.BasicNotions.dsigTie D` is the proposition asserting the following.

Let

$$
N = 2 \cdot D.R.rS + D.R.k + 1.
$$

For every $\tau : D.what₂.Tau$, every type $H$ with a normed additive commutative group structure and an inner product space structure over $\mathbb C$, every function

$$
\sigma : \mathrm{Matrix}(\mathrm{Fin}(N),\mathrm{Fin}(N),\mathbb C)
  \to (H \to L[\mathbb C] H),
$$

and every real number $d$, assume that

$$
\mathrm{IsDS}(\mathrm{epsSH}(D.R),\ \mathrm{lamSH}(D.R,\ D.hc(\tau)),\ \sigma)
$$

holds, and assume that

$$
\mathrm{IsFdeg}\Bigl(
  (D.s.\mathrm{cdScale}(N,\mathrm{epsSH}(D.R)) : \mathrm{ENNReal})
    \bullet \mathrm{muG}(\mathrm{epsSH}(D.R)),
  \sigma,\ d
\Bigr)
$$

holds. Then

$$
d = D.dsig(\tau).
$$

Here $D.hc(\tau)$ is an `HCParam D.R`, and $D.dsig$ is the field `dsig : D.what₂.Tau → ℝ` of $D7$.

## D3. `Formalism.BasicNotions.TwCoverPair`

For an explicit $D :$ `Formalism.BasicNotions.D7`, `Formalism.BasicNotions.TwCoverPair D` is the proposition asserting the following.

For every natural number $p$, if $p$ is prime, and for every height-one prime $w$ of the ring of integers $\mathfrak O_{\,\uparrow D.LL0}$, if the natural number $p$, regarded as an element of $\mathfrak O_{\,\uparrow D.LL0}$, belongs to $w.\mathrm{asIdeal}$, and if there exists a place

$$
w' : D.what₂.places.Pl
$$

such that

$$
D.what₂.muAt(w') \ne D.what₂.mu0
$$

and such that for every $x : \mathfrak O_{\,\uparrow D.LL0}$,

$$
x \in w.\mathrm{asIdeal}
\iff
0 < D.what₂.places.val(w')(((x : \uparrow D.LL0) : D.what₂.LL)),
$$

then there exists an index

$$
i : D.ntw.Tw
$$

such that

$$
D.ntw.l(i) = p
$$

and either the following condition holds:

$$
\forall x : \mathfrak O_{\,\uparrow D.LL0},\quad
x \in w.\mathrm{asIdeal}
\iff
\exists y \in \mathrm{Max}(D.ntw.O0(i)),\
\mathrm{algebraMap}(D.ntw.O0(i), \mathrm{FractionRing}(D.ntw.O0(i)))(y)
=
D.ntw.emb0(i)(x : \uparrow D.LL0),
$$

or the same condition with `D.ntw.emb0b(i)` in place of `D.ntw.emb0(i)`.

Here $\mathrm{Max}(D.ntw.O0(i))$ denotes `IsLocalRing.maximalIdeal (D.ntw.O0 i)`.

## D4. `Formalism.BasicNotions.twCoverPair_of`

For an implicit $D :$ `Formalism.BasicNotions.D7`, `Formalism.BasicNotions.twCoverPair_of` is the theorem with hypothesis

$$
h : \mathrm{NTw.CoverAtSplitPlaces}(D.ntw)
$$

and conclusion

$$
\mathrm{TwCoverPair}(D).
$$

The proof unpacks the definition of `NTw.CoverAtSplitPlaces` at the arguments $p$, the proof that $p$ is prime, $w$, the membership proof for $p$ in $w.\mathrm{asIdeal}$, and the hypothesis giving the place $w'$. It obtains an index $i$ with $D.ntw.l(i)=p$ together with the characterization using `D.ntw.emb0(i)`. It then returns the same index $i$ and chooses the left disjunct in the conclusion of `TwCoverPair`.

## D5. `Formalism.BasicNotions.Ties`

For an explicit $D :$ `Formalism.BasicNotions.D7`, `Formalism.BasicNotions.Ties D` is a structure in `Prop` with the following fields, in order.

1. `cdScale_tie`: a proof of `Formalism.BasicNotions.cdScaleTie D`.

2. `dsig_tie`: a proof of `Formalism.BasicNotions.dsigTie D`.

3. `bu_def`: a proof of `Formalism.BasicNotions.Rows.BuDefQ D.what₂`.

4. `tw_cover`: a proof of `Formalism.BasicNotions.TwCoverPair D`.

5. `baseField_isGalois`: a proof of
   

$$
\mathrm{IsGalois}(\mathbb Q, \uparrow D.LL0).
$$

6. `ft_occ`: for every element $\pi : D.what₂.FT$, either there exists
   

$$
\sigma : \mathrm{Fin}(D.what₂.Drows)
$$

   such that
   

$$
D.what₂.ft(\sigma) = \pi,
$$

   or there exists
   

$$
\sigma : \mathrm{Fin}(D.what₂.D0)
$$

   such that
   

$$
D.what₂.ft0(\sigma) = \pi.
$$

## D6. `Formalism.BasicNotions.GoodFTAll`

For an explicit $D :$ `Formalism.BasicNotions.D7`, `Formalism.BasicNotions.GoodFTAll D` is the proposition

$$
\forall \sigma : D.what₂.FT,\quad D.nd.\mathrm{goodRow}(\sigma).
$$

Thus it asserts that every element of $D.what₂.FT$ is a good row for the `NData` object $D.nd$.
