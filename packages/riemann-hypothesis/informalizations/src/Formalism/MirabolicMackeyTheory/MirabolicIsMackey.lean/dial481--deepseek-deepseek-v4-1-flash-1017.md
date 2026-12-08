---
module: "src/Formalism/MirabolicMackeyTheory/MirabolicIsMackey.lean"
declarations: ["Formalism.EigenvalueLevelCeiling.idxMono", "Formalism.EigenvalueLevelCeiling.idxScaleIn", "Formalism.EigenvalueLevelCeiling.idxCutLe", "Formalism.EigenvalueLevelCeiling.idxTransport", "Formalism.EigenvalueLevelCeiling.latInter", "Formalism.EigenvalueLevelCeiling.threeForms", "Formalism.EigenvalueLevelCeiling.threeFormsSum", "Formalism.EigenvalueLevelCeiling.idxFull", "Formalism.EigenvalueLevelCeiling.idxPsiGood", "Formalism.EigenvalueLevelCeiling.orthOfMackey", "Formalism.EigenvalueLevelCeiling.lemmaGG", "Formalism.EigenvalueLevelCeiling.mackeyProd", "Formalism.EigenvalueLevelCeiling.dataTrace", "Formalism.EigenvalueLevelCeiling.lengthRamified", "Formalism.EigenvalueLevelCeiling.onLocal", "Formalism.EigenvalueLevelCeiling.ramBasic", "Formalism.EigenvalueLevelCeiling.placeSum", "Formalism.EigenvalueLevelCeiling.depthCases", "Formalism.EigenvalueLevelCeiling.normaliserPair", "Formalism.EigenvalueLevelCeiling.levelPair", "Formalism.EigenvalueLevelCeiling.shareNum", "Formalism.EigenvalueLevelCeiling.unipNum", "Formalism.EigenvalueLevelCeiling.budgetNum", "Formalism.EigenvalueLevelCeiling.errSumGood", "Formalism.EigenvalueLevelCeiling.onSum", "Formalism.EigenvalueLevelCeiling.absorbOn", "Formalism.EigenvalueLevelCeiling.unitChange", "Formalism.EigenvalueLevelCeiling.onExport"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a450c3c8eaf8cff6b4358809903e11741adca63440d0017b6ca4521727700f2a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 30, "undecided": 0, "verified": 28, "wrong": 2}
---

# Setting

The module lies in the namespace `Formalism.EigenvalueLevelCeiling`. It introduces no ambient variables, no notation, no structures, classes, or new definitions. Every declaration in the module is a theorem, and each theorem is a closed proof of one of the named propositions from the reference material. The declarations have no explicit parameters of their own; their types are exactly the named propositions `IdxMono`, `IdxScaleIn`, etc. No noncomputable definitions are declared. No type parameter or universe parameter is introduced by this module itself; universe choices occur only inside the referenced propositions.

## D1. `Formalism.EigenvalueLevelCeiling.idxMono`

The theorem `idxMono` has statement `Formalism.EigenvalueLevelCeiling.IdxMono`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.index_monotone`.

## D2. `Formalism.EigenvalueLevelCeiling.idxScaleIn`

The theorem `idxScaleIn` has statement `Formalism.EigenvalueLevelCeiling.IdxScaleIn`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.index_scale_inclusion`.

## D3. `Formalism.EigenvalueLevelCeiling.idxCutLe`

The theorem `idxCutLe` has statement `Formalism.EigenvalueLevelCeiling.IdxCutLe`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.index_truncation_le`.

## D4. `Formalism.EigenvalueLevelCeiling.idxTransport`

The theorem `idxTransport` has statement `Formalism.EigenvalueLevelCeiling.IdxTransport`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.index_transport`.

## D5. `Formalism.EigenvalueLevelCeiling.latInter`

The theorem `latInter` has statement `Formalism.EigenvalueLevelCeiling.LatInter`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.lattice_intersection`.

## D6. `Formalism.EigenvalueLevelCeiling.threeForms`

The theorem `threeForms` has statement `Formalism.EigenvalueLevelCeiling.ThreeForms`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.three_forms`.

## D7. `Formalism.EigenvalueLevelCeiling.threeFormsSum`

The theorem `threeFormsSum` has statement `Formalism.EigenvalueLevelCeiling.ThreeFormsSum`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.three_forms_sum`.

## D8. `Formalism.EigenvalueLevelCeiling.idxFull`

The theorem `idxFull` has statement `Formalism.EigenvalueLevelCeiling.IdxFull`. The declaration has no explicit arguments.

Proof: the proof unfolds `Formalism.EigenvalueLevelCeiling.IdxFull` and introduces its quantified data. In the notation of that proposition, it fixes a place `w`, submodules `M`, `Th`, `ThK`, assumes that `M`, `Th`, and `ThK` are lattices in the whole space and that `Th ≤ M`, then fixes `σ ≠ 0` with `Th ≤ sc σ ThK`, and finally fixes real numbers `E` and `r` satisfying the bound for `lix w M Th`.

It first applies `idxScaleIn` (D2) to `M` and `ThK` at `σ`. This gives two facts: `sc σ ThK` is again a lattice in the whole space, and the equality

$$
\mathrm{lix}_w(M,\mathrm{sc}\,\sigma\,ThK)
=
\mathrm{lix}_w(M,ThK)+\operatorname{finrank}_K(Z)\cdot v_w(\sigma),
$$

after rewriting `finrank K ⊤` as `finrank K Z`.

Next it applies `idxMono` (D1) with the two lattices `Th` and `sc σ ThK`, using the hypothesis `Th ≤ sc σ ThK`. This gives

$$
\mathrm{lix}_w(M,\mathrm{sc}\,\sigma\,ThK)\le \mathrm{lix}_w(M,Th).
$$

Substituting the equality above and casting to real numbers gives

$$
(\mathrm{lix}_w(M,ThK):\mathbb R)
+
(\operatorname{finrank}_K Z:\mathbb R)\,(v_w(\sigma):\mathbb R)
\le
(\mathrm{lix}_w(M,Th):\mathbb R).
$$

Combining this with the assumed bound

$$
(\mathrm{lix}_w(M,Th):\mathbb R)
\le
(\operatorname{finrank}_K Z:\mathbb R)E+r
$$

by linear arithmetic yields

$$
(\mathrm{lix}_w(M,ThK):\mathbb R)
\le
(\operatorname{finrank}_K Z:\mathbb R)(E-(v_w(\sigma):\mathbb R))+r,
$$

which is the required conclusion. The proof uses `finrank_top`, casting between integers and reals, and `nlinarith`.

## D9. `Formalism.EigenvalueLevelCeiling.idxPsiGood`

The theorem `idxPsiGood` has statement `Formalism.EigenvalueLevelCeiling.IdxPsiGood`. The declaration has no explicit arguments.

Proof: it applies the reference theorem `Formalism.EigenvalueLevelCeiling.idxPsiGood_of` to the four earlier results, in order: `idxMono` (D1), `idxScaleIn` (D2), `idxCutLe` (D3), and `latInter` (D5).

## D10. `Formalism.EigenvalueLevelCeiling.orthOfMackey`

The theorem `orthOfMackey` has statement `Formalism.EigenvalueLevelCeiling.OrthOfMackey`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.orthogonality_of_mackey`.

## D11. `Formalism.EigenvalueLevelCeiling.lemmaGG`

The theorem `lemmaGG` has statement `Formalism.EigenvalueLevelCeiling.LemmaGG`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.good_index_GG`.

## D12. `Formalism.EigenvalueLevelCeiling.mackeyProd`

The theorem `mackeyProd` has statement `Formalism.EigenvalueLevelCeiling.MackeyProd`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.mackey_product`.

## D13. `Formalism.EigenvalueLevelCeiling.mirabolicMackey`

The theorem `mirabolicMackey` has statement `Formalism.EigenvalueLevelCeiling.MirabolicMackey`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.mirabolic_mackey_pair`.

## D14. `Formalism.EigenvalueLevelCeiling.mirabolicIsMackey`

The theorem `mirabolicIsMackey` has statement `Formalism.EigenvalueLevelCeiling.MirabolicIsMackey`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.mirabolic_is_mackey`.

## D15. `Formalism.EigenvalueLevelCeiling.dataTrace`

The theorem `dataTrace` has statement `Formalism.EigenvalueLevelCeiling.DataTrace`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.data_trace`.

## D16. `Formalism.EigenvalueLevelCeiling.lengthRamified`

The theorem `lengthRamified` has statement `Formalism.EigenvalueLevelCeiling.LengthRamified`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.length_ramified`.

## D17. `Formalism.EigenvalueLevelCeiling.onLocal`

The theorem `onLocal` has statement `Formalism.EigenvalueLevelCeiling.OnLocal`. The declaration has no explicit arguments.

Proof: it applies the reference theorem `Formalism.EigenvalueLevelCeiling.onLocal_of` to the seven earlier results, in order: `idxMono` (D1), `idxCutLe` (D3), `idxTransport` (D4), `latInter` (D5), `threeForms` (D6), `idxPsiGood` (D9), and `lemmaGG` (D11).

## D18. `Formalism.EigenvalueLevelCeiling.ramBasic`

The theorem `ramBasic` has statement `Formalism.EigenvalueLevelCeiling.RamBasic`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.ramified_basic_bound`.

## D19. `Formalism.EigenvalueLevelCeiling.placeSum`

The theorem `placeSum` has statement `Formalism.EigenvalueLevelCeiling.PlaceSum`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.place_sum`.

## D20. `Formalism.EigenvalueLevelCeiling.depthCases`

The theorem `depthCases` has statement `Formalism.EigenvalueLevelCeiling.DepthCases`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.depth_cases`.

## D21. `Formalism.EigenvalueLevelCeiling.normaliserPair`

The theorem `normaliserPair` has statement `Formalism.EigenvalueLevelCeiling.NormaliserPair`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.normaliser_pair`.

## D22. `Formalism.EigenvalueLevelCeiling.levelPair`

The theorem `levelPair` has statement `Formalism.EigenvalueLevelCeiling.LevelPair`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.level_pair`.

## D23. `Formalism.EigenvalueLevelCeiling.shareNum`

The theorem `shareNum` has statement `Formalism.EigenvalueLevelCeiling.ShareNum`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.share_numeric`.

## D24. `Formalism.EigenvalueLevelCeiling.unipNum`

The theorem `unipNum` has statement `Formalism.EigenvalueLevelCeiling.UnipNum`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.unipotent_numeric`.

## D25. `Formalism.EigenvalueLevelCeiling.budgetNum`

The theorem `budgetNum` has statement `Formalism.EigenvalueLevelCeiling.BudgetNum`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.budget_numeric`.

## D26. `Formalism.EigenvalueLevelCeiling.errSumGood`

The theorem `errSumGood` has statement `Formalism.EigenvalueLevelCeiling.ErrSumGood`. The declaration has no explicit arguments. The source proof is a `first` block; the matching first proof is the reference theorem `Formalism.EigenvalueLevelCeiling.error_sum_good_places`, which has exactly type `Formalism.EigenvalueLevelCeiling.ErrSumGood`.

## D27. `Formalism.EigenvalueLevelCeiling.onSum`

The theorem `onSum` has statement `Formalism.EigenvalueLevelCeiling.OnSum`. The declaration has no explicit arguments.

Proof: it applies the reference theorem `Formalism.EigenvalueLevelCeiling.onSum_of` to the three earlier results, in order: `placeSum` (D19), `ramBasic` (D18), and `errSumGood` (D26).

## D28. `Formalism.EigenvalueLevelCeiling.absorbOn`

The theorem `absorbOn` has statement `Formalism.EigenvalueLevelCeiling.AbsorbOn`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.absorb_local_conditions`.

## D29. `Formalism.EigenvalueLevelCeiling.unitChange`

The theorem `unitChange` has statement `Formalism.EigenvalueLevelCeiling.UnitChange`. The declaration has no explicit arguments. Its proof is exactly the reference theorem `Formalism.EigenvalueLevelCeiling.unit_change'`.

## D30. `Formalism.EigenvalueLevelCeiling.onExport`

The theorem `onExport` has statement `Formalism.EigenvalueLevelCeiling.OnExport`. The declaration has no explicit arguments. The source proof is a `first` block; according to the reference material, the applicable final branch is obtained by applying the reference theorem `Formalism.EigenvalueLevelCeiling.onExport_of` to the earlier result `ramBasic` (D18).
