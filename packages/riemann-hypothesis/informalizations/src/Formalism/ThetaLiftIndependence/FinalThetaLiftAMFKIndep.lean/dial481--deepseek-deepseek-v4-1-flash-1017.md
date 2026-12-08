---
module: "src/Formalism/ThetaLiftIndependence/FinalThetaLiftAMFKIndep.lean"
declarations: ["Formalism.ThetaLiftIndependence.final_gaussOp"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "258416ad67e4db31d15820b52125b5d06ca1406950f64fa9a6005f3ba423e324", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.ThetaLiftIndependence`. It introduces no ambient variables, no typeclass assumptions, and no local notation. Its only declaration is a theorem; it introduces no data, no definitions, and no noncomputable declarations. The theorem itself has no explicit parameters, no implicit parameters, no universe parameters, and no hypotheses. Its statement is the closed proposition `Formalism.ThetaLiftIndependence.GaussOp`, as defined in the reference material.

## D1. `Formalism.ThetaLiftIndependence.final_gaussOp`

This is a theorem. It has no parameters and no hypotheses. Its conclusion is the proposition

`Formalism.ThetaLiftIndependence.GaussOp`.

The proof is immediate: it uses exactly the earlier result `Formalism.ThetaLiftIndependence.gaussOp_eq`, whose statement is precisely `Formalism.ThetaLiftIndependence.GaussOp`. Thus the theorem is proved directly by that result, with no additional arguments, cases, or auxiliary lemmas.
