---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Fcompose.lean"
declarations: ["Formalism.UG.P.satake_inert", "Formalism.UG.P.satake_mul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e889acc4c22249c3ceb9fd8b7e48b1a1ae723913b323851b8912d8e68bee86c2", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.UG.P`. It introduces no ambient variables, no section assumptions, no notation, and no noncomputable definitions. Its two declarations are theorems with no explicit parameters and no explicit hypotheses; each proves a closed proposition named in the `Formalism.UG` namespace. The only earlier result used in both proofs is the theorem `Formalism.UG.P.exists_spherical_function_unitary`, whose conclusion is `Formalism.UG.SphericalExistsU`.

## D1. `Formalism.UG.P.satake_inert`

This theorem has no parameters and no hypotheses. Its conclusion is the proposition

`Formalism.UG.SatakeInert`.

The proof applies the earlier theorem `Formalism.UG.P.satake_transform_inert_prime` to the proof `Formalism.UG.P.exists_spherical_function_unitary`. Indeed, `Formalism.UG.P.satake_transform_inert_prime` takes a proof of `Formalism.UG.SphericalExistsU` and returns `Formalism.UG.SatakeInert`; the theorem `Formalism.UG.P.exists_spherical_function_unitary` has exactly conclusion `Formalism.UG.SphericalExistsU`. No other arguments are supplied.

## D2. `Formalism.UG.P.satake_mul`

This theorem has no parameters and no hypotheses. Its conclusion is the proposition

`Formalism.UG.SatMul`.

The proof applies the earlier theorem `Formalism.UG.P.satake_transform_multiplicative` to the proof `Formalism.UG.P.exists_spherical_function_unitary`. The theorem `Formalism.UG.P.satake_transform_multiplicative` takes a proof of `Formalism.UG.SphericalExistsU` and returns `Formalism.UG.SatMul`; the theorem `Formalism.UG.P.exists_spherical_function_unitary` supplies precisely that required proof. No other arguments are supplied.
