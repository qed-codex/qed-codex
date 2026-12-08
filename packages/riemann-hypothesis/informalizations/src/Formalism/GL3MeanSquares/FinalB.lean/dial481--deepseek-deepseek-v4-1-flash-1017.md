---
module: "src/Formalism/GL3MeanSquares/FinalB.lean"
declarations: ["Formalism.HermitianLattices.Final.model_cocycle_identities", "Formalism.HermitianLattices.Final.lattice_and_zeta_arithmetic_estimates", "Formalism.HermitianLattices.Final.cumulant_and_partition_function_estimates"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "82422b79bbc23a5b8addbc26707637c6960dfe5458a80c524ed7f3c4b5c88b2d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.HermitianLattices.Final`. It introduces no ambient variables, no typeclass assumptions, no local notation, and no noncomputable definitions. All three declarations are closed theorems with no explicit or implicit parameters. Their conclusions are propositions, and the conjunctions appearing in their statements are parsed right-associatively in Lean.

No declaration in this module introduces a type that must lie in `Type`; the only data are the referenced propositions from other namespaces.

---

## D1. `Formalism.HermitianLattices.Final.model_cocycle_identities`

This theorem has no hypotheses. Its conclusion is the right-associated conjunction of the following thirteen propositions, in this order:

1. `Formalism.HermitianLattices.ModelCocycles.AdjointFromNorm`
2. `Formalism.HermitianLattices.ModelCocycles.AdjointAdd`
3. `Formalism.HermitianLattices.ModelCocycles.SplitVanish`
4. `Formalism.HermitianLattices.ModelCocycles.IsotropicZero`
5. `Formalism.HermitianLattices.ModelCocycles.CrossTermsVanish`
6. `Formalism.HermitianLattices.ModelCocycles.EqualPowers`
7. `Formalism.HermitianLattices.ModelCocycles.JetsOfLogUnit`
8. `Formalism.HermitianLattices.ModelCocycles.GenusOneCharacter`
9. `Formalism.HermitianLattices.ModelCocycles.EpsTeichAll`
10. `Formalism.HermitianLattices.ModelCocycles.ChiPower`
11. `Formalism.HermitianLattices.ModelCocycles.ChiModulusAll`
12. `Formalism.HermitianLattices.ModelCocycles.ModelCocycleExponent`
13. `Formalism.HermitianLattices.ModelCocycles.ModelCocycleTwo`

The proof is an anonymous constructor for this nested conjunction. It supplies the conjuncts in exactly the displayed order using, respectively:

1. `Formalism.HermitianLattices.ModelCocycles.adjoint_from_norm`
2. `Formalism.HermitianLattices.ModelCocycles.adjoint_additive`
3. `Formalism.HermitianLattices.ModelCocycles.split_component_vanishes`
4. `Formalism.HermitianLattices.ModelCocycles.isotropic_vector_zero`
5. `Formalism.HermitianLattices.ModelCocycles.cross_terms_vanish`
6. `Formalism.HermitianLattices.ModelCocycles.equal_powers_formula`
7. `Formalism.HermitianLattices.ModelCocycles.jets_of_log_unit`
8. `Formalism.HermitianLattices.ModelCocycles.genus_one_character`
9. `Formalism.HermitianLattices.ModelCocycles.teichmuller_unit_all_primes`
10. `Formalism.HermitianLattices.ModelCocycles.character_power_formula`
11. `Formalism.HermitianLattices.ModelCocycles.character_modulus_all`
12. `Formalism.HermitianLattices.ModelCocycles.model_cocycle_exponent`
13. `Formalism.HermitianLattices.ModelCocycles.model_cocycle_order_two`

No other results are used.

---

## D2. `Formalism.HermitianLattices.Final.lattice_and_zeta_arithmetic_estimates`

This theorem has no hypotheses. Its conclusion is the right-associated conjunction of the following thirteen propositions, in this order:

1. `Formalism.HermitianLattices.LatticeEstimates.Ms_min`
2. `Formalism.HermitianLattices.LatticeEstimates.Ms_entry`
3. `Formalism.HermitianLattices.LatticeEstimates.Ms_hadamard`
4. `Formalism.HermitianLattices.LatticeEstimates.Ms_between`
5. `Formalism.HermitianLattices.LatticeEstimates.MeanValueInequalityRadial`
6. `Formalism.HermitianLattices.LatticeEstimates.WeightedCauchySchwarz`
7. `Formalism.HermitianLattices.LatticeEstimates.L1LeSqrtCardOfL2`
8. `Formalism.HermitianLattices.LatticeEstimates.UnitaryMinorNormLeOne`
9. `Formalism.HermitianLattices.LatticeEstimates.InverseNormLeOfIntegerInner`
10. `Formalism.HermitianLattices.LatticeEstimates.InterlacingLogSquareBound`
11. `Formalism.HermitianLattices.LatticeEstimates.MuMaxBoundOfAntitoneWeight`
12. `Formalism.HermitianLattices.LatticeEstimates.AntitoneWeightLogBoundExists`
13. `Formalism.HermitianLattices.LatticeEstimates.Col_other`

The proof is an anonymous constructor for this nested conjunction. It supplies the conjuncts in exactly the displayed order using, respectively:

1. `Formalism.HermitianLattices.LatticeEstimates.moduli_minimum_bound`
2. `Formalism.HermitianLattices.LatticeEstimates.moduli_entry_bound`
3. `Formalism.HermitianLattices.LatticeEstimates.hadamard_inequality_bound`
4. `Formalism.HermitianLattices.LatticeEstimates.moduli_intermediate_bound`
5. `Formalism.HermitianLattices.LatticeEstimates.mean_value_inequality_radial`
6. `Formalism.HermitianLattices.LatticeEstimates.block_cauchy_schwarz`
7. `Formalism.HermitianLattices.LatticeEstimates.L1LeSqrtCardOfL2_statement`
8. `Formalism.HermitianLattices.LatticeEstimates.third_zeta_minor_bound`
9. `Formalism.HermitianLattices.LatticeEstimates.inverse_norm_le_of_integer_inner`
10. `Formalism.HermitianLattices.LatticeEstimates.third_zeta_arithmetic_bound`
11. `Formalism.HermitianLattices.LatticeEstimates.fourth_zeta_arithmetic_bound`
12. `Formalism.HermitianLattices.LatticeEstimates.fifth_zeta_arithmetic_bound`
13. `Formalism.HermitianLattices.LatticeEstimates.column_other_entries`

No other results are used.

---

## D3. `Formalism.HermitianLattices.Final.cumulant_and_partition_function_estimates`

This theorem has no hypotheses. Its conclusion is the right-associated conjunction of the following twelve propositions, in this order:

1. `Formalism.HermitianLattices.CumulantEstimateDefs.SW_hecke_charsums`
2. `Formalism.HermitianLattices.CumulantEstimateDefs.VolumeDependsOnSumOfRecurrence`
3. `Formalism.HermitianLattices.CumulantEstimateDefs.QuadraticFormLowerBound`
4. `Formalism.HermitianLattices.CumulantEstimateDefs.QuadraticFormUpperBound`
5. `Formalism.HermitianLattices.CumulantEstimateDefs.CumulantUpperBound`
6. `Formalism.HermitianLattices.CumulantEstimateDefs.SinhBounds`
7. `Formalism.HermitianLattices.CumulantEstimateDefs.EigenvalueSumBound`
8. `Formalism.HermitianLattices.CumulantEstimateDefs.DecayExponentLowerBound`
9. `Formalism.HermitianLattices.CumulantEstimateDefs.TailAlongRay`
10. `Formalism.HermitianLattices.CumulantEstimateDefs.PartitionFunctionBound`
11. `Formalism.HermitianLattices.CumulantEstimateDefs.HilbertSchmidtHalfBound`
12. `Formalism.HermitianLattices.CumulantEstimateDefs.UnipotentRadicalCard`

The proof is an anonymous constructor for this nested conjunction. It supplies the conjuncts in exactly the displayed order using, respectively:

1. `Formalism.HermitianLattices.CumulantEstimateDefs.hecke_character_sums`
2. `Formalism.HermitianLattices.CumulantEstimateDefs.volume_eq_siegel_mass`
3. `Formalism.HermitianLattices.CumulantEstimateDefs.quadratic_form_lower_bound`
4. `Formalism.HermitianLattices.CumulantEstimateDefs.quadratic_form_upper_bound`
5. `Formalism.HermitianLattices.CumulantEstimateDefs.cumulant_upper_bound`
6. `Formalism.HermitianLattices.CumulantEstimateDefs.hyperbolic_sine_bound`
7. `Formalism.HermitianLattices.CumulantEstimateDefs.height_parameter_bound`
8. `Formalism.HermitianLattices.CumulantEstimateDefs.exponent_alpha_bound`
9. `Formalism.HermitianLattices.CumulantEstimateDefs.tail_along_ray_bound`
10. `Formalism.HermitianLattices.CumulantEstimateDefs.partition_function_bound`
11. `Formalism.HermitianLattices.CumulantEstimateDefs.hilbert_schmidt_half_bound`
12. `Formalism.HermitianLattices.CumulantEstimateDefs.lattice_rank_cardinality`

No other results are used.
