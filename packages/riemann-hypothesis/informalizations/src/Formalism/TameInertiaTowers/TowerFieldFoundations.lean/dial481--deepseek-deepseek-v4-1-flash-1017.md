---
module: "src/Formalism/TameInertiaTowers/TowerFieldFoundations.lean"
declarations: ["Formalism.TwoAdicCyclotomicDecomposition.layerConj", "Formalism.TwoAdicCyclotomicDecomposition.layerReal", "Formalism.TwoAdicCyclotomicDecomposition.layerDecompTwo", "Formalism.TwoAdicCyclotomicDecomposition.layerInertiaTwo", "Formalism.TwoAdicCyclotomicDecomposition.layerEFGTwo", "Formalism.TwoAdicCyclotomicDecomposition.layerInertiaTame", "Formalism.TwoAdicCyclotomicDecomposition.layerFrob", "Formalism.TwoAdicCyclotomicDecomposition.tower_field_foundations", "Formalism.TwoAdicCyclotomicDecomposition.towerProperties"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c771232190bb7d095dede8fcea5926a6f7031e564024cea8fc8ee0f30d616d96", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.TwoAdicCyclotomicDecomposition`. It declares no ambient variables, no type parameters, and no hypotheses at module level. It introduces no notation, structures, classes, instances, or definitions; the only declarations are theorems. All nine theorem statements are propositions, and no declaration is marked noncomputable. The module refers to earlier propositions and theorems of the same namespace; those earlier names are cited below and are not described further.

## D1. `Formalism.TwoAdicCyclotomicDecomposition.layerConj`

This theorem has no explicit parameters. It asserts the proposition
`Formalism.TwoAdicCyclotomicDecomposition.LayerConj`.

Proof: it is obtained by applying the earlier theorem
`Formalism.TwoAdicCyclotomicDecomposition.layerConj_of` to the earlier theorem
`Formalism.TwoAdicCyclotomicDecomposition.layerGalois`.

## D2. `Formalism.TwoAdicCyclotomicDecomposition.layerReal`

This theorem has no explicit parameters. It asserts the proposition
`Formalism.TwoAdicCyclotomicDecomposition.LayerReal`.

Proof: it is obtained by applying the earlier theorem
`Formalism.TwoAdicCyclotomicDecomposition.layerReal_of` to
`Formalism.TwoAdicCyclotomicDecomposition.layerGalois` and to the result of D1,
`Formalism.TwoAdicCyclotomicDecomposition.layerConj`.

## D3. `Formalism.TwoAdicCyclotomicDecomposition.layerDecompTwo`

This theorem has no explicit parameters. It asserts the proposition
`Formalism.TwoAdicCyclotomicDecomposition.LayerDecompTwo`.

Proof: it is obtained by applying the earlier theorem
`Formalism.TwoAdicCyclotomicDecomposition.layerDecompTwo_of` to
`Formalism.TwoAdicCyclotomicDecomposition.layerGalois`.

## D4. `Formalism.TwoAdicCyclotomicDecomposition.layerInertiaTwo`

This theorem has no explicit parameters. It asserts the proposition
`Formalism.TwoAdicCyclotomicDecomposition.LayerInertiaTwo`.

Proof: it is obtained by applying the earlier theorem
`Formalism.TwoAdicCyclotomicDecomposition.layerInertiaTwo_of` to
`Formalism.TwoAdicCyclotomicDecomposition.layerGalois`.

## D5. `Formalism.TwoAdicCyclotomicDecomposition.layerEFGTwo`

This theorem has no explicit parameters. It asserts the proposition
`Formalism.TwoAdicCyclotomicDecomposition.LayerEFGTwo`.

Proof: it is obtained by applying the earlier theorem
`Formalism.TwoAdicCyclotomicDecomposition.layerEFGTwo_of` to
`Formalism.TwoAdicCyclotomicDecomposition.layerGalois` and to the result of D2,
`Formalism.TwoAdicCyclotomicDecomposition.layerReal`.

## D6. `Formalism.TwoAdicCyclotomicDecomposition.layerInertiaTame`

This theorem has no explicit parameters. It asserts the proposition
`Formalism.TwoAdicCyclotomicDecomposition.LayerInertiaTame`.

Proof: it is obtained by applying the earlier theorem
`Formalism.TwoAdicCyclotomicDecomposition.layerInertiaTame_of` to
`Formalism.TwoAdicCyclotomicDecomposition.layerGalois`.

## D7. `Formalism.TwoAdicCyclotomicDecomposition.layerFrob`

This theorem has no explicit parameters. It asserts the proposition
`Formalism.TwoAdicCyclotomicDecomposition.LayerFrob`.

Proof: it is obtained by applying the earlier theorem
`Formalism.TwoAdicCyclotomicDecomposition.layerFrob_of` to
`Formalism.TwoAdicCyclotomicDecomposition.layerGalois`.

## D8. `Formalism.TwoAdicCyclotomicDecomposition.tower_field_foundations`

This theorem has no explicit parameters. It asserts the ninefold conjunction, in this order,
`Formalism.TwoAdicCyclotomicDecomposition.LayerExists`
`∧ Formalism.TwoAdicCyclotomicDecomposition.LayerGalois`
`∧ Formalism.TwoAdicCyclotomicDecomposition.LayerConj`
`∧ Formalism.TwoAdicCyclotomicDecomposition.LayerReal`
`∧ Formalism.TwoAdicCyclotomicDecomposition.LayerDecompTwo`
`∧ Formalism.TwoAdicCyclotomicDecomposition.LayerInertiaTwo`
`∧ Formalism.TwoAdicCyclotomicDecomposition.LayerEFGTwo`
`∧ Formalism.TwoAdicCyclotomicDecomposition.LayerInertiaTame`
`∧ Formalism.TwoAdicCyclotomicDecomposition.LayerFrob`.

Proof: the conjunction is constructed by supplying, in order, the earlier theorem
`Formalism.TwoAdicCyclotomicDecomposition.layerExists`, the earlier theorem
`Formalism.TwoAdicCyclotomicDecomposition.layerGalois`, and then the results D1–D7:
`Formalism.TwoAdicCyclotomicDecomposition.layerConj`,
`Formalism.TwoAdicCyclotomicDecomposition.layerReal`,
`Formalism.TwoAdicCyclotomicDecomposition.layerDecompTwo`,
`Formalism.TwoAdicCyclotomicDecomposition.layerInertiaTwo`,
`Formalism.TwoAdicCyclotomicDecomposition.layerEFGTwo`,
`Formalism.TwoAdicCyclotomicDecomposition.layerInertiaTame`,
`Formalism.TwoAdicCyclotomicDecomposition.layerFrob`.

## D9. `Formalism.TwoAdicCyclotomicDecomposition.towerProperties`

This theorem has no explicit parameters. Its conclusion is the right-associated conjunction
`(A) ∧ InvLength ∧ (B)`, i.e. `A ∧ (InvLength ∧ B)`, where:

- `A` is the eighteenfold conjunction, in this order,
  `Formalism.TwoAdicCyclotomicDecomposition.UnitsTwoPow`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.QuotCyclic`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.TwoAdicOrder`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.TwoAdicVal`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.DecompModel`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.GmRank`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.GensModel`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.GamEModel`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.GGModel`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.CentralExtAbelian`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.CommGen`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.RankBound`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.NormalOrderTwoCentral`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.TwistVal`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.CoinvLength`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.PGroupGen`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.GenusModel`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.GenusAbelian`;

- the middle conjunct is
  `Formalism.TwoAdicCyclotomicDecomposition.InvLength`;

- `B` is exactly the ninefold conjunction from D8, namely
  `Formalism.TwoAdicCyclotomicDecomposition.LayerExists`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.LayerGalois`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.LayerConj`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.LayerReal`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.LayerDecompTwo`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.LayerInertiaTwo`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.LayerEFGTwo`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.LayerInertiaTame`
  `∧ Formalism.TwoAdicCyclotomicDecomposition.LayerFrob`.

Proof: the theorem is constructed as a nested conjunction with three supplied components. The first component is an eighteenfold conjunction built, in order, from the earlier theorems
`Formalism.TwoAdicCyclotomicDecomposition.unitsTwoPow`,
`Formalism.TwoAdicCyclotomicDecomposition.quotCyclic`,
`Formalism.TwoAdicCyclotomicDecomposition.twoAdicOrder`,
`Formalism.TwoAdicCyclotomicDecomposition.twoAdicVal`,
`Formalism.TwoAdicCyclotomicDecomposition.decompModel`,
`Formalism.TwoAdicCyclotomicDecomposition.gmRank`,
`Formalism.TwoAdicCyclotomicDecomposition.gensModel`,
`Formalism.TwoAdicCyclotomicDecomposition.gamEModel`,
`Formalism.TwoAdicCyclotomicDecomposition.ggModel`,
`Formalism.TwoAdicCyclotomicDecomposition.centralExtAbelian`,
`Formalism.TwoAdicCyclotomicDecomposition.commGen`,
`Formalism.TwoAdicCyclotomicDecomposition.rankBound`,
`Formalism.TwoAdicCyclotomicDecomposition.normalOrderTwoCentral`,
`Formalism.TwoAdicCyclotomicDecomposition.twistVal`,
`Formalism.TwoAdicCyclotomicDecomposition.coinvLength`,
`Formalism.TwoAdicCyclotomicDecomposition.pGroupGen`,
`Formalism.TwoAdicCyclotomicDecomposition.genusModel`,
`Formalism.TwoAdicCyclotomicDecomposition.genusAbelian`.
The second supplied component is the earlier theorem
`Formalism.TwoAdicCyclotomicDecomposition.invLength`.
The third supplied component is D8,
`Formalism.TwoAdicCyclotomicDecomposition.tower_field_foundations`.
