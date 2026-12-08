---
module: "src/Formalism/GL3MeanSquares/GenusMassVolumeResults.lean"
declarations: ["Formalism.HermitianLattices.Final.genus_mass_volume_results"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9187bd09c8fbece29939f0559fad123d3b3571f1bc93286befd92ff32df30c29", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.HermitianLattices.Final`. It introduces no ambient variables, no universe parameters, no typeclass assumptions, no notation, and no local hypotheses. The only declaration in the module is the theorem considered below. It is not marked noncomputable. The theorem is closed: it has no explicit parameters, no implicit parameters, and no typeclass arguments. Its statement is a proposition in `Prop`; no type in the statement is required to lie in `Type`.

## D1. `Formalism.HermitianLattices.Final.genus_mass_volume_results`

The theorem has no hypotheses. Its conclusion is the iterated conjunction, in the displayed order, of the following 44 propositions. Lean parses the conjunction chain right-associatively; mathematically it is the conjunction of all 44 listed propositions.

Let $P_1,\ldots,P_{44}$ be the following propositions, in this order:

1. $P_1$ is `Formalism.HermitianLattices.GenusMassVolumes.SW_hecke_gap`.
2. $P_2$ is `Formalism.HermitianLattices.GenusMassVolumes.SW_hecke_gap_sharp`.
3. $P_3$ is `Formalism.HermitianLattices.GenusMassVolumes.SW_hecke_terms`.
4. $P_4$ is `Formalism.HermitianLattices.GenusMassVolumes.SW_height_integral`.
5. $P_5$ is `Formalism.HermitianLattices.GenusMassVolumes.SW_real_gaussian`.
6. $P_6$ is `Formalism.HermitianLattices.GenusMassVolumes.SW_real_decay`.
7. $P_7$ is `Formalism.HermitianLattices.GenusMassVolumes.ball_volume`.
8. $P_8$ is `Formalism.HermitianLattices.GenusMassVolumes.SelfDualMeasure`.
9. $P_9$ is `Formalism.HermitianLattices.GenusMassVolumes.SphereVolumeDerivative`.
10. $P_{10}$ is `Formalism.HermitianLattices.GenusMassVolumes.SplitDensity`.
11. $P_{11}$ is `Formalism.HermitianLattices.GenusMassVolumes.InertDensity`.
12. $P_{12}$ is `Formalism.HermitianLattices.GenusMassVolumes.GlobalArithmeticIdentity`.
13. $P_{13}$ is `Formalism.HermitianLattices.GenusMassVolumes.LogLValueFinitePlaces`.
14. $P_{14}$ is `Formalism.HermitianLattices.GenusMassVolumes.LogLFunctionEulerBound`.
15. $P_{15}$ is `Formalism.HermitianLattices.GenusMassVolumes.WeightedSumEqQuadraticForm`.
16. $P_{16}$ is `Formalism.HermitianLattices.GenusMassVolumes.RankLeTwiceMin`.
17. $P_{17}$ is `Formalism.HermitianLattices.GenusMassVolumes.OppositeSignRhoDifferenceEqCard`.
18. $P_{18}$ is `Formalism.HermitianLattices.GenusMassVolumes.CumulantLowerBound`.
19. $P_{19}$ is `Formalism.HermitianLattices.GenusMassVolumes.LogMomentConvexity`.
20. $P_{20}$ is `Formalism.HermitianLattices.GenusMassVolumes.ComplexGaussianIntegral`.
21. $P_{21}$ is `Formalism.HermitianLattices.GenusMassVolumes.GaussianRayIntegral`.
22. $P_{22}$ is `Formalism.HermitianLattices.GenusMassVolumes.ExponentialTailIntegral`.
23. $P_{23}$ is `Formalism.HermitianLattices.GenusMassVolumes.TailNegligible`.
24. $P_{24}$ is `Formalism.HermitianLattices.GenusMassVolumes.ThresholdConstantRescaledEpsilonBounds`.
25. $P_{25}$ is `Formalism.HermitianLattices.GenusMassVolumes.GrassmannianVolume`.
26. $P_{26}$ is `Formalism.HermitianLattices.GenusMassVolumes.JointLowerBound`.
27. $P_{27}$ is `Formalism.HermitianLattices.GenusMassVolumes.DegreeLeMulPowSignatureBound`.
28. $P_{28}$ is `Formalism.HermitianLattices.GenusMassVolumes.LocalColumnIndex`.
29. $P_{29}$ is `Formalism.HermitianLattices.GenusMassVolumes.IndexRatioComparison`.
30. $P_{30}$ is `Formalism.HermitianLattices.GenusMassVolumes.RankCountExact`.
31. $P_{31}$ is `Formalism.HermitianLattices.GenusMassVolumes.LeastNoncompactGap`.
32. $P_{32}$ is `Formalism.HermitianLattices.GenusMassVolumes.RankThresholdInequalityEventually`.
33. $P_{33}$ is `Formalism.HermitianLattices.GenusMassVolumes.RankMulPowThreeHalvesLeFourthPower`.
34. $P_{34}$ is `Formalism.HermitianLattices.GenusMassVolumes.DimensionMassJointBound`.
35. $P_{35}$ is `Formalism.HermitianLattices.GenusMassVolumes.VolumeParameterBounds`.
36. $P_{36}$ is `Formalism.HermitianLattices.GenusMassVolumes.LogVolumeLeParameter`.
37. $P_{37}$ is `Formalism.HermitianLattices.GenusMassVolumes.BracketCoefficients`.
38. $P_{38}$ is `Formalism.HermitianLattices.GenusMassVolumes.LogMassFormula`.
39. $P_{39}$ is `Formalism.HermitianLattices.GenusMassVolumes.BracketSumBound`.
40. $P_{40}$ is `Formalism.HermitianLattices.GenusMassVolumes.InitialSumIdentity`.
41. $P_{41}$ is `Formalism.HermitianLattices.GenusMassVolumes.InterlacedProductComparison`.
42. $P_{42}$ is `Formalism.HermitianLattices.GenusMassVolumes.PowerProductTwoSidedBounds`.
43. $P_{43}$ is `Formalism.HermitianLattices.GenusMassVolumes.MeanSquareRequiresDegreeBound`.
44. $P_{44}$ is `Formalism.HermitianLattices.GenusMassVolumes.NormalizedLogRatioVandermondeVariation`.

The conclusion of the theorem is

$$
P_1 \land P_2 \land \cdots \land P_{44}.
$$

The proof is a 44-fold conjunction introduction. It uses the following earlier theorems from `Formalism.HermitianLattices.GenusMassVolumes`, in exactly the same order, to establish the corresponding conjuncts:

1. `Formalism.HermitianLattices.GenusMassVolumes.hecke_spectral_gap` proves $P_1$.
2. `Formalism.HermitianLattices.GenusMassVolumes.sharp_hecke_spectral_gap` proves $P_2$.
3. `Formalism.HermitianLattices.GenusMassVolumes.hecke_operator_terms` proves $P_3$.
4. `Formalism.HermitianLattices.GenusMassVolumes.height_integral_formula` proves $P_4$.
5. `Formalism.HermitianLattices.GenusMassVolumes.real_gaussian_integral` proves $P_5$.
6. `Formalism.HermitianLattices.GenusMassVolumes.real_place_decay` proves $P_6$.
7. `Formalism.HermitianLattices.GenusMassVolumes.volume_euclidean_ball` proves $P_7$.
8. `Formalism.HermitianLattices.GenusMassVolumes.self_dual_lattice_measure` proves $P_8$.
9. `Formalism.HermitianLattices.GenusMassVolumes.sphere_surface_volume` proves $P_9$.
10. `Formalism.HermitianLattices.GenusMassVolumes.density_split_primes` proves $P_{10}$.
11. `Formalism.HermitianLattices.GenusMassVolumes.density_inert_primes` proves $P_{11}$.
12. `Formalism.HermitianLattices.GenusMassVolumes.global_arithmetic_identity` proves $P_{12}$.
13. `Formalism.HermitianLattices.GenusMassVolumes.log_l_value_bound` proves $P_{13}$.
14. `Formalism.HermitianLattices.GenusMassVolumes.log_l_value_field_bound` proves $P_{14}$.
15. `Formalism.HermitianLattices.GenusMassVolumes.weighted_sum_eq_quadratic_form` proves $P_{15}$.
16. `Formalism.HermitianLattices.GenusMassVolumes.rank_formula` proves $P_{16}$.
17. `Formalism.HermitianLattices.GenusMassVolumes.weight_shift_product` proves $P_{17}$.
18. `Formalism.HermitianLattices.GenusMassVolumes.cumulant_expansion` proves $P_{18}$.
19. `Formalism.HermitianLattices.GenusMassVolumes.log_moment_convexity` proves $P_{19}$.
20. `Formalism.HermitianLattices.GenusMassVolumes.gaussian_integral_formula` proves $P_{20}$.
21. `Formalism.HermitianLattices.GenusMassVolumes.gaussian_ray_integral'` proves $P_{21}$.
22. `Formalism.HermitianLattices.GenusMassVolumes.exponential_tail_integral` proves $P_{22}$.
23. `Formalism.HermitianLattices.GenusMassVolumes.tail_negligible` proves $P_{23}$.
24. `Formalism.HermitianLattices.GenusMassVolumes.parameter_choice_bounds` proves $P_{24}$.
25. `Formalism.HermitianLattices.GenusMassVolumes.grassmannian_volume` proves $P_{25}$.
26. `Formalism.HermitianLattices.GenusMassVolumes.joint_lower_bound` proves $P_{26}$.
27. `Formalism.HermitianLattices.GenusMassVolumes.joint_upper_bound` proves $P_{27}$.
28. `Formalism.HermitianLattices.GenusMassVolumes.local_index_formula` proves $P_{28}$.
29. `Formalism.HermitianLattices.GenusMassVolumes.index_ratio_bound` proves $P_{29}$.
30. `Formalism.HermitianLattices.GenusMassVolumes.rank_count_bis` proves $P_{30}$.
31. `Formalism.HermitianLattices.GenusMassVolumes.least_noncompact_gap` proves $P_{31}$.
32. `Formalism.HermitianLattices.GenusMassVolumes.hypotheses_of_third_theorem` proves $P_{32}$.
33. `Formalism.HermitianLattices.GenusMassVolumes.rank_mul_pow_three_halves_le_fourth_power` proves $P_{33}$.
34. `Formalism.HermitianLattices.GenusMassVolumes.dimension_mass_joint_bound` proves $P_{34}$.
35. `Formalism.HermitianLattices.GenusMassVolumes.volume_parameter_bounds` proves $P_{35}$.
36. `Formalism.HermitianLattices.GenusMassVolumes.volume_parameter_le_log` proves $P_{36}$.
37. `Formalism.HermitianLattices.GenusMassVolumes.mass_coefficients` proves $P_{37}$.
38. `Formalism.HermitianLattices.GenusMassVolumes.log_mass_formula` proves $P_{38}$.
39. `Formalism.HermitianLattices.GenusMassVolumes.bracket_bound` proves $P_{39}$.
40. `Formalism.HermitianLattices.GenusMassVolumes.initial_sum_identity` proves $P_{40}$.
41. `Formalism.HermitianLattices.GenusMassVolumes.initial_sum_comparison` proves $P_{41}$.
42. `Formalism.HermitianLattices.GenusMassVolumes.mass_corollary` proves $P_{42}$.
43. `Formalism.HermitianLattices.GenusMassVolumes.corollary_needs_degree` proves $P_{43}$.
44. `Formalism.HermitianLattices.GenusMassVolumes.joint_variation_bound` proves $P_{44}$.

The proof combines these proofs by repeated conjunction introduction, in the listed order, and does not use any other declaration from this module.
