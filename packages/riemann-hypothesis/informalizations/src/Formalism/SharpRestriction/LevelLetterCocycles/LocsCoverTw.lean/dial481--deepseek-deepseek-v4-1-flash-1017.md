---
module: "src/Formalism/SharpRestriction/LevelLetterCocycles/LocsCoverTw.lean"
declarations: ["Formalism.MainNotions.N.LocsCoverTw", "Formalism.MainNotions.N.locsCoverTw_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "64875f91df039db0241efd638a3b4520f9cff406f88d2eefdfa4e2ca8f3aec1b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in a `noncomputable section` and uses the namespace `Formalism.MainNotions.N`. There are no ambient variables or global hypotheses: every parameter is explicit in the declarations below. No local notation is introduced.

The main parameter, written `D`, is an element of `Formalism.BasicNotions.D7`, a structure whose type lies in `Type 1`. The declarations use in particular the fields `D.R`, `D.what₂`, and `D.nd`: `D.R` is a `Formalism.BasicNotions.Ranks`, `D.what₂` is a `Formalism.BasicNotions.Rows.Data D.R`, and `D.nd` is a `Formalism.BasicNotions.NData D.R D.host D.what₂`. The definition below is a proposition, so it has no computational content.

## D1. `Formalism.MainNotions.N.LocsCoverTw`

For an explicit parameter `D : Formalism.BasicNotions.D7`, the definition `Formalism.MainNotions.N.LocsCoverTw D` is the following proposition:

For every natural number `j'` and every place `w'` of `D.what₂.places`, if

1. $1 \le j'$,
2. $j' \le D.R.m$,
3. $D.what₂.muAt(w') \ne D.what₂.mu0$,

then

$$
\sum_{i \in D.nd.locs(j',w')}
  \operatorname{finrank}_{D.nd.O(i)}(D.nd.Mt(i))
=
\operatorname{finrank}_{D.what₂.LL}
  \bigl(D.what₂.MtL(D.what₂.muTw(w'),j')\bigr).
$$

Here `j'` has type `ℕ` and `w'` has type `D.what₂.places.Pl`. The set `D.nd.locs j' w'` is a finite set of indices `i` of type `D.nd.Loc`; for each such `i`, `D.nd.O i` is a commutative ring and `D.nd.Mt i` is a module over it. The right-hand side is the finite rank of the module `D.what₂.MtL (D.what₂.muTw w') j'` over the field `D.what₂.LL`. The equality is an equality of natural numbers. The parameter `D` is explicit.

## D2. `Formalism.MainNotions.N.locsCoverTw_of`

For every explicit `D : Formalism.BasicNotions.D7` and every explicit proof `h` of the proposition `D.nd.LocsCover`, the theorem concludes `Formalism.MainNotions.N.LocsCoverTw D`.

Equivalently, the theorem states the implication

$$
D.nd.LocsCover \longrightarrow \operatorname{LocsCoverTw}(D).
$$

The hypothesis `D.nd.LocsCover` is the corresponding cover condition attached to the `NData` field `D.nd`; after substituting `D.R`, `D.host`, and `D.what₂` into that definition, it is exactly the same universal statement as the definition of `LocsCoverTw D`.

The proof is direct: unfolding the definition of `Formalism.MainNotions.N.LocsCoverTw` and the defining equation of `Formalism.BasicNotions.NData.LocsCover` shows that the hypothesis `h` has precisely the required type. Thus the proof is just `h`, used as a proof of the unfolded conclusion. No other earlier results or additional lemmas are used.
