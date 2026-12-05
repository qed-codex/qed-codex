---
module: "src/Formalism/LocalRingCardinality/DataTies.lean"
declarations: ["Formalism.BasicNotions.cdScaleTie", "Formalism.BasicNotions.dsigTie", "Formalism.BasicNotions.TwCoverPair", "Formalism.BasicNotions.twCoverPair_of", "Formalism.BasicNotions.Ties", "Formalism.BasicNotions.GoodFTAll"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c1f3d3ea172bd9f09caeebb6368ab425c6f1339f7cece10f2dbb0331a1e88742", "reformalizer": "gpt-6.2-sol", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file opens `MeasureTheory`, `Matrix` and `Formalism.MainNotions.S` (the source of `umat`, `IsDS`, `IsFdeg`, `epsSH` and `lamSH`). It then enters a `noncomputable section` and the namespace `Formalism.BasicNotions`. There are no section variables.

Everything is about one global data package `D : D7` (the structure `Formalism.BasicNotions.D7`). Its fields used here are:
* `R` (ranks), `hc` (Harish-Chandra parameter per archimedean index) and `dsig` (a real number per index);
* `s` (it carries `cdScale`, a nonnegative real for each natural `n` and sign vector `Fin n → Bool`), `cd` (its field `cd` gives, for naturals $P, Q$, a measure on `UpqT P Q`);
* `what₂` (row data, with `Tau`, `LL`, `places`, `muAt`, `mu0`, `ft`, `ft0`);
* `LL0`, an `IntermediateField ℚ` of `what₂.LL`;
* `nd` (an `NData`, with `goodRow`) and `ntw` (an `NTw`, twist data with index type `Tw`, primes `l i`, local rings `O0 i`, and two ring embeddings `emb0 i` and `emb0b i` of `LL0` into `FractionRing (O0 i)`).

Notation:
* $N_D$ is the natural number $2r_S + k + 1$, where $r_S$ is the field `rS` and $k$ the field `k` of the ranks `D.R` (written in that order with `*` and `+`);
* $O_L$ is the ring of integers `NumberField.RingOfIntegers` of the field `↥D.LL0`.

## D1. `Formalism.BasicNotions.cdScaleTie`

A def (Prop) with explicit argument `D : Formalism.BasicNotions.D7`. Value: the following holds for all:
* `n : ℕ` and `ε : Fin n → Bool`;
* naturals `P` and `Q`;
* an equivalence `e` between the sum type `Fin P ⊕ Fin Q` and `Fin n`,

provided `e` sends left indices to positive signs and right indices to negative ones. That is:
* for every `i`, the sign `ε` at `e` of the left injection `Sum.inl i` is `true`;
* for every `j`, the sign at `e` of `Sum.inr j` is `false`.

The statement: for every set `A` of elements of the subgroup `Formalism.REAL.UJ ε` with `MeasurableSet A`, the measure $c\cdot\mu$ of `A` equals `D.cd.cd P Q` of the set of `g` (in `UpqT P Q`) for which some `a ∈ A` satisfies:
* `umat a` equals `Matrix.reindex e e` applied to `Formalism.BasicNotions.UpqT.mat g`.

Here:
* $\mu$ is `Formalism.REAL.muG ε`;
* the scalar $c$ is `D.s.cdScale n ε`, coerced to `ENNReal`;
* $c$ acts on the measure by `•`, and the resulting measure is applied to `A`.

## D2. `Formalism.BasicNotions.dsigTie`

A def (Prop) with explicit argument `D : Formalism.BasicNotions.D7`. Value: the following holds for all:
* `τ : D.what₂.Tau`;
* a type `(H : Type)` with instance binders `[NormedAddCommGroup H]` and `[InnerProductSpace ℂ H]` (real instance binders inside the `∀`);
* `σ`, a map from complex $N_D\times N_D$ matrices to `H →L[ℂ] H`;
* `d : ℝ`.

Let $\varepsilon$ be `epsSH D.R` and $\lambda$ be `lamSH D.R` applied to `D.hc τ`. If `IsDS` holds for $\varepsilon$, $\lambda$ and `σ`, and `IsFdeg` holds with the measure $c\cdot\mu$, the map `σ` and `d`, then `d = D.dsig τ`. Here:
* $\mu$ is `Formalism.REAL.muG` at $\varepsilon$;
* $c$ is the field `cdScale` of `D.s`, with the size argument left as `_` and the sign vector $\varepsilon$, coerced to `ENNReal`.

## D3. `Formalism.BasicNotions.TwCoverPair`

A def (Prop) with explicit argument `D : Formalism.BasicNotions.D7`. Value: the following holds for every natural `p` with `p.Prime` and every `w : IsDedekindDomain.HeightOneSpectrum` $O_L$ such that
* the cast of `p` into $O_L$ (written `((p : ℕ) : …)`) lies in `w.asIdeal`;
* there is a place `w'` in `D.what₂.places.Pl` whose weight `D.what₂.muAt w'` differs from the base weight `D.what₂.mu0`, and, for every `x` in $O_L$, `x ∈ w.asIdeal` iff the valuation of `x` at `w'` (the field `val` of `D.what₂.places`, applied to `w'`) is positive. Here `x` is coerced first to `↥D.LL0` and then to `D.what₂.LL`.

The conclusion: there is an index `i` with `D.ntw.l i = p` such that one of the two following alternatives (`∨`) holds. Write $O_i$ for `D.ntw.O0 i`, $\mathfrak m_i$ for `IsLocalRing.maximalIdeal` of $O_i$, and $K_i$ for `FractionRing` of $O_i$.
1. For every `x` in $O_L$: `x ∈ w.asIdeal` iff some `y` in $\mathfrak m_i$ has `algebraMap` $O_i\to K_i$ sending `y` to `D.ntw.emb0 i` of `x` (coerced to `↥D.LL0`).
2. The same with `D.ntw.emb0b i` in place of `D.ntw.emb0 i`.

## D4. `Formalism.BasicNotions.twCoverPair_of`

A theorem. Arguments: implicit `D : Formalism.BasicNotions.D7`; explicit hypothesis `h : NTw.CoverAtSplitPlaces D.ntw`, which is the one-sided version of D3 using only `emb0`. Statement: `TwCoverPair D`.

Proof (a term). Take `fun p hp w hw hw' => …`. Destructure `h p hp w hw hw'` with a `let` pattern into `⟨i, hi, h1⟩`. Return `⟨i, hi, Or.inl h1⟩`, i.e. use the first alternative.

## D5. `Formalism.BasicNotions.Ties`

A structure in `Prop` with explicit parameter `(D : D7)`. Its fields, in order:
1. `cdScale_tie : cdScaleTie D`.
2. `dsig_tie : dsigTie D`.
3. `bu_def : Rows.BuDefQ D.what₂`.
4. `tw_cover : TwCoverPair D`.
5. `baseField_isGalois`: `IsGalois ℚ` of the field `↥D.LL0`.
6. `ft_occ`: every `π` occurs as a row type. Either there is `σ` with `D.what₂.ft σ = π`, or there is `σ` with `D.what₂.ft0 σ = π`.

## D6. `Formalism.BasicNotions.GoodFTAll`

A def (Prop) with explicit argument `D : Formalism.BasicNotions.D7`. Value: for every `σ`, `D.nd.goodRow σ` holds, i.e. every row type `σ` (of type `D.what₂.FT`) is good.
