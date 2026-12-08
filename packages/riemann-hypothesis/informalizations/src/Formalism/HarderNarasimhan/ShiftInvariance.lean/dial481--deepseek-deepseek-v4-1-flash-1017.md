---
module: "src/Formalism/HarderNarasimhan/ShiftInvariance.lean"
declarations: ["Formalism.HN.satR", "Formalism.HN.finSup", "Formalism.HN.satBasic", "Formalism.HN.ratioMax", "Formalism.HN.degSupermod", "Formalism.HN.muChar", "Formalism.HN.hnStep_spec", "Formalism.HN.slopeIneq", "Formalism.HN.hnSum", "Formalism.HN.hnSlopes", "Formalism.HN.shiftInvariance", "Formalism.HN.duality", "Formalism.HN.piSum", "Formalism.HN.plLat", "Formalism.HN.sizeMu", "Formalism.HN.gramBlock", "Formalism.HN.rescaleCovol", "Formalism.HN.twist", "Formalism.HN.slopeIneqMean", "Formalism.HN.htGram", "Formalism.HN.htImage", "Formalism.HN.sizeIneq", "Formalism.HN.rerealize", "Formalism.HN.quotRealize", "Formalism.HN.theoremFSharp", "Formalism.HN.theoremF", "Formalism.HN.dualPl"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7e71343c7a79182246ea2e9e8999adad308ccc8a0a00de0730337d0125974077", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 27, "undecided": 0, "verified": 27, "wrong": 0}
---

# Setting

The module is in namespace `Formalism.HN`. It introduces no ambient variables, typeclass assumptions, notation, definitions, structures, classes, or instances. Every declaration below is a theorem alias: a closed theorem whose conclusion is one of the named propositions from the reference material. There are no explicit hypotheses on any of these theorem declarations. The named propositions may be universe-polymorphic, and the aliases inherit that polymorphism. No declaration is marked noncomputable; they are proofs, not data.

For each theorem below, the named proposition is exactly the one from the reference material. The proof description records the reference theorem or construction used in the module.

## D1. `Formalism.HN.satR`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.SatR`.

The proof is directly the reference theorem `Formalism.HN.real_saturation_property`.

## D2. `Formalism.HN.finSup`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.FinSup`.

The proof is directly the reference theorem `Formalism.HN.finite_supremum_slopes`.

## D3. `Formalism.HN.satBasic`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.SatBasic`.

The proof is directly the reference theorem `Formalism.HN.saturation_basic_properties`.

## D4. `Formalism.HN.ratioMax`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.RatioMax`.

The proof is directly the reference theorem `Formalism.HN.maximal_slope_ratio`.

## D5. `Formalism.HN.degSupermod`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.DegSupermod`.

The proof is directly the reference theorem `Formalism.HN.degree_supermodular`.

## D6. `Formalism.HN.muChar`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.MuChar`.

The proof is directly the reference theorem `Formalism.HN.slope_characterization`.

## D7. `Formalism.HN.hnStep_spec`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.HNStep`.

The proof applies the reference theorem `Formalism.HN.hnStep_of` to six earlier hypotheses, in this order: `Formalism.HN.degSupermod` (D5), `Formalism.HN.muChar` (D6), `Formalism.HN.ratioMax` (D4), `Formalism.HN.finSup` (D2), `Formalism.HN.satR` (D1), and `Formalism.HN.satBasic` (D3). The conclusion of that application is `Formalism.HN.HNStep`.

## D8. `Formalism.HN.slopeIneq`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.SlopeIneq`.

The proof is directly the reference theorem `Formalism.HN.slope_inequality_general`.

## D9. `Formalism.HN.hnSum`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.HNSum`.

The proof is directly the reference theorem `Formalism.HN.polygon_slope_sum`.

## D10. `Formalism.HN.hnSlopes`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.HNSlopes`.

The proof is directly the reference theorem `Formalism.HN.polygon_slopes_characterization`.

## D11. `Formalism.HN.shiftInvariance`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.ShiftInvariance`.

The proof applies the reference theorem `Formalism.HN.shiftInvariance_of` to `Formalism.HN.muChar` (D6), again to `Formalism.HN.muChar` (D6), and then to `Formalism.HN.hnSlopes` (D10), in that order. The conclusion is `Formalism.HN.ShiftInvariance`.

## D12. `Formalism.HN.duality`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.Duality`.

The proof is directly the reference theorem `Formalism.HN.slope_duality_formula`.

## D13. `Formalism.HN.piSum`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.PiSum`.

The proof is directly the reference theorem `Formalism.HN.product_slope_sum`.

## D14. `Formalism.HN.plLat`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.PlLat`.

The proof is directly the reference theorem `Formalism.HN.place_lattice_structure`.

## D15. `Formalism.HN.sizeMu`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.SizeMu`.

The proof is directly the reference theorem `Formalism.HN.size_maximal_slope`.

## D16. `Formalism.HN.gramBlock`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.GramBlock`.

The proof is directly the reference theorem `Formalism.HN.gram_block_determinant`.

## D17. `Formalism.HN.rescaleCovol`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.RescaleCovol`.

The proof is directly the reference theorem `Formalism.HN.rescale_covolume_formula`.

## D18. `Formalism.HN.twist`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.Twist`.

The proof applies the reference theorem `Formalism.HN.twist_of` to `Formalism.HN.rescaleCovol` (D17), `Formalism.HN.plLat` (D14), and `Formalism.HN.shiftInvariance` (D11), in that order. The conclusion is `Formalism.HN.Twist`.

## D19. `Formalism.HN.slopeIneqMean`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.SlopeIneqMean`.

The proof is directly the reference theorem `Formalism.HN.slope_inequality_mean`.

## D20. `Formalism.HN.htGram`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.HtGram`.

The proof is directly the reference theorem `Formalism.HN.height_gram_determinant`.

## D21. `Formalism.HN.htImage`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.HtImage`.

The proof is directly the reference theorem `Formalism.HN.height_image_formula`.

## D22. `Formalism.HN.sizeIneq`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.SizeIneq`.

The proof applies the reference theorem `Formalism.HN.sizeIneq_of` to `Formalism.HN.size_maximal_slope`, `Formalism.HN.height_image_formula`, and `Formalism.HN.place_lattice_structure`, in that order. These are the same reference theorems that establish D15, D21, and D14 respectively.

## D23. `Formalism.HN.rerealize`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.Rerealize`.

The proof is directly the reference theorem `Formalism.HN.lattice_rerealization`.

## D24. `Formalism.HN.quotRealize`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.QuotRealize`.

The proof is directly the reference theorem `Formalism.HN.quotient_lattice_realization`.

## D25. `Formalism.HN.theoremFSharp`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.TheoremFSharp`.

The proof is directly the reference theorem `Formalism.HN.frame_theorem_sharp`.

## D26. `Formalism.HN.theoremF`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.TheoremF`.

The proof is directly the reference theorem `Formalism.HN.frame_theorem_log_ideal`.

## D27. `Formalism.HN.dualPl`

No explicit parameters or hypotheses. The theorem proves the proposition `Formalism.HN.DualPl`.

The proof is directly the reference theorem `Formalism.HN.dual_polygon_identity`.
