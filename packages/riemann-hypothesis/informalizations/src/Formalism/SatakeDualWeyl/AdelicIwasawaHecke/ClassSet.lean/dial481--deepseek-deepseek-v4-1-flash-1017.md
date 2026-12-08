---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/ClassSet.lean"
declarations: ["Formalism.UG.P.lattice_class_set_finite_local_holds", "Formalism.UG.P.lattice_class_set_finite_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "34b869086b29bad56fcd150df42b47a3ac18bbc6e8905a1763fe0291858baf75", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module lives in the namespace `Formalism.UG.P`. It introduces no section variables, no typeclass assumptions, no local notation, and no definitions, structures, classes, or instances. Both listed declarations are closed theorems with no explicit arguments. Neither is marked noncomputable.

The two theorems are direct applications of earlier aggregation results in the same namespace. In both proofs the module first derives the hypothesis `Formalism.UG.CS.SpanRecover` internally by applying `Formalism.UG.P.span_recovery_of_integral_adelic_approx` to `Formalism.UG.P.integral_adele_approximation_holds`. This derived hypothesis is used in the construction of `Formalism.UG.CS.ClassInj` and `Formalism.UG.CS.DualBound`; it is not an external hypothesis of either theorem.

## D1. `Formalism.UG.P.lattice_class_set_finite_local_holds`

This theorem has no hypotheses and no explicit parameters. Its conclusion is the proposition `Formalism.UG.ClassSetFiniteL`.

In the proof, the theorem first obtains `Formalism.UG.CS.SpanRecover` from `Formalism.UG.P.integral_adele_approximation_holds` using `Formalism.UG.P.span_recovery_of_integral_adelic_approx`. It then applies `Formalism.UG.P.classSetFiniteL_of` with the following arguments, in this order:

1. `Formalism.UG.P.sigma_involution_holds`, as the proof of `Formalism.UG.CS.SigmaInvol`.
2. `Formalism.UG.P.trace_form_positive`, as the proof of `Formalism.UG.CS.TracePos`.
3. `Formalism.UG.P.hermitian_form_symmetry_holds`, as the proof of `Formalism.UG.CS.FormSymm`.
4. `Formalism.UG.P.unitary_isometry_lattice_holds`, as the proof of `Formalism.UG.CS.IsomUJ`.
5. `Formalism.UG.P.global_lattice_isLattice_holds`, as the proof of `Formalism.UG.CS.GlobLatLattice`.
6. The result of applying `Formalism.UG.P.class_injective_of_span_recovery` to the derived `SpanRecover` hypothesis and to `Formalism.UG.P.global_lattice_equiv_holds`, giving `Formalism.UG.CS.ClassInj`.
7. `Formalism.UG.P.scale_bound_holds`, as the proof of `Formalism.UG.CS.ScaleBound`.
8. The result of applying `Formalism.UG.P.dual_lattice_bound_holds` to the derived `SpanRecover` hypothesis, giving `Formalism.UG.CS.DualBound`.
9. The result of applying `Formalism.UG.P.class_set_finite_bounded_holds` to `Formalism.UG.P.covolume_of_dual_holds`, giving `Formalism.UG.CS.ClassSetFiniteBdd`.
10. `Formalism.UG.P.standard_lattice_full_holds`, as the proof of `Formalism.UG.CS.StdLatFull`.

The conclusion of this application is exactly `Formalism.UG.ClassSetFiniteL`.

## D2. `Formalism.UG.P.lattice_class_set_finite_holds`

This theorem has no hypotheses and no explicit parameters. Its conclusion is the proposition `Formalism.UG.ClassSetFinite`.

The proof is identical in its preliminary step to D1: it first derives `Formalism.UG.CS.SpanRecover` from `Formalism.UG.P.integral_adele_approximation_holds` using `Formalism.UG.P.span_recovery_of_integral_adelic_approx`. It then applies `Formalism.UG.P.classSetFinite_of`, with the same ten arguments in the same order as in D1:

1. `Formalism.UG.P.sigma_involution_holds`.
2. `Formalism.UG.P.trace_form_positive`.
3. `Formalism.UG.P.hermitian_form_symmetry_holds`.
4. `Formalism.UG.P.unitary_isometry_lattice_holds`.
5. `Formalism.UG.P.global_lattice_isLattice_holds`.
6. The result of `Formalism.UG.P.class_injective_of_span_recovery` applied to the derived `SpanRecover` hypothesis and to `Formalism.UG.P.global_lattice_equiv_holds`.
7. `Formalism.UG.P.scale_bound_holds`.
8. The result of `Formalism.UG.P.dual_lattice_bound_holds` applied to the derived `SpanRecover` hypothesis.
9. The result of `Formalism.UG.P.class_set_finite_bounded_holds` applied to `Formalism.UG.P.covolume_of_dual_holds`.
10. `Formalism.UG.P.standard_lattice_full_holds`.

The conclusion of this application is exactly `Formalism.UG.ClassSetFinite`.
