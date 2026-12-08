---
module: "src/Formalism/TameInertiaTowers/FinalGroup.lean"
declarations: ["Formalism.TwoAdicCyclotomicDecomposition.tower_group_foundations"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b1cdc4142a6d5e59941665b1a54bd98b4cac9c5f40873d6c1d6fc88cf8e3b522", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module works inside the namespace `Formalism.TwoAdicCyclotomicDecomposition`. There are no ambient variables, typeclass assumptions, local notation, or universe parameters. The single declaration is a closed theorem: it has no explicit or implicit arguments, is not marked noncomputable, and its statement is entirely a proposition. In particular, no type in the statement is required to lie in `Type` rather than an arbitrary universe.

## D1. `Formalism.TwoAdicCyclotomicDecomposition.tower_group_foundations`

This theorem has no hypotheses. Its conclusion is the conjunction, in the following order, of the eighteen closed propositions:

1. `Formalism.TwoAdicCyclotomicDecomposition.UnitsTwoPow`
2. `Formalism.TwoAdicCyclotomicDecomposition.QuotCyclic`
3. `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicOrder`
4. `Formalism.TwoAdicCyclotomicDecomposition.TwoAdicVal`
5. `Formalism.TwoAdicCyclotomicDecomposition.DecompModel`
6. `Formalism.TwoAdicCyclotomicDecomposition.GmRank`
7. `Formalism.TwoAdicCyclotomicDecomposition.GensModel`
8. `Formalism.TwoAdicCyclotomicDecomposition.GamEModel`
9. `Formalism.TwoAdicCyclotomicDecomposition.GGModel`
10. `Formalism.TwoAdicCyclotomicDecomposition.CentralExtAbelian`
11. `Formalism.TwoAdicCyclotomicDecomposition.CommGen`
12. `Formalism.TwoAdicCyclotomicDecomposition.RankBound`
13. `Formalism.TwoAdicCyclotomicDecomposition.NormalOrderTwoCentral`
14. `Formalism.TwoAdicCyclotomicDecomposition.TwistVal`
15. `Formalism.TwoAdicCyclotomicDecomposition.CoinvLength`
16. `Formalism.TwoAdicCyclotomicDecomposition.PGroupGen`
17. `Formalism.TwoAdicCyclotomicDecomposition.GenusModel`
18. `Formalism.TwoAdicCyclotomicDecomposition.GenusAbelian`

Thus the theorem asserts that all eighteen named propositions hold simultaneously, with the conjuncts appearing exactly in the order above.

The proof is direct conjunction introduction. It uses the previously established theorem declarations corresponding exactly to the conjuncts, in the same order:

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

No additional hypotheses or lemmas are used: the proof simply combines these eighteen already established results by repeated conjunction introduction to obtain the displayed conjunction.
