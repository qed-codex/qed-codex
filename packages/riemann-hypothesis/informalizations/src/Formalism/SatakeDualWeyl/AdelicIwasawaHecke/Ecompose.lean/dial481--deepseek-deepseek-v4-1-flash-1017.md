---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Ecompose.lean"
declarations: ["Formalism.UG.P.hecke_algebra_GL_commutative", "Formalism.UG.P.satake_transform_hecke_operator_Tj"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "65c7cd35da7888a074627e4328a743344e7212b3e9ae88dd1eb7840989feda67", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.UG.P`. It introduces no ambient variables, no section parameters, no universe variables, no local notation, and no definitions. Both declarations are closed theorems with no explicit arguments.

The declarations refer to the propositions `Formalism.UG.HeckeCommGL` and `Formalism.UG.SatakeTj`, which are `Prop`-valued. No new type is introduced, so there is no universe issue in this module. The module contains only theorem declarations, so there is no noncomputability annotation.

## D1. `Formalism.UG.P.hecke_algebra_GL_commutative`

This is a theorem with no explicit parameters and no hypotheses. Its conclusion is the proposition `Formalism.UG.HeckeCommGL`.

The proof applies the earlier theorem `Formalism.UG.P.hecke_algebra_GL_comm_of_cartan` to the proof `Formalism.UG.P.cartan_decomposition_holds`. Since `Formalism.UG.P.hecke_algebra_GL_comm_of_cartan` takes a proof of `Formalism.UG.CartanDecomp` and concludes `Formalism.UG.HeckeCommGL`, and `Formalism.UG.P.cartan_decomposition_holds` has conclusion `Formalism.UG.CartanDecomp`, the result follows directly. No other results or cases are used.

## D2. `Formalism.UG.P.satake_transform_hecke_operator_Tj`

This is a theorem with no explicit parameters and no hypotheses. Its conclusion is the proposition `Formalism.UG.SatakeTj`.

The proof applies the earlier theorem `Formalism.UG.P.satake_Tj_of_spherical_cosets` to the proofs `Formalism.UG.P.exists_spherical_function` and `Formalism.UG.P.Tj_double_coset_decomposition`. The theorem `Formalism.UG.P.satake_Tj_of_spherical_cosets` takes a proof of `Formalism.UG.SphericalExists` and a proof of `Formalism.UG.TjCosets` and concludes `Formalism.UG.SatakeTj`. The supplied proofs have conclusions `Formalism.UG.SphericalExists` and `Formalism.UG.TjCosets`, respectively, so the conclusion follows directly. No other results or cases are used.
