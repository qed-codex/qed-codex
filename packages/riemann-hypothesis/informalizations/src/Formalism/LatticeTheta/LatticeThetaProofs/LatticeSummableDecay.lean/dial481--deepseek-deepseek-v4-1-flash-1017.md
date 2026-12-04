---
module: "src/Formalism/LatticeTheta/LatticeThetaProofs/LatticeSummableDecay.lean"
declarations: ["Formalism.H.lattice_summable_decay"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "12674fe594893d610b131822f24a3cda73bd6bd2a244d0d32ce12ba38ec305ea", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a noncomputable section inside the namespace `Formalism.H`. It opens the namespaces `MeasureTheory`, `Filter`, `Asymptotics`, and `Topology`. There are no ambient section variables outside the single theorem.

The theorem is universe-polymorphic: for an arbitrary universe `u`, it concerns a type `V : Type u`. The type `V` is assumed to carry, in order, a normed additive commutative group structure, a real inner-product-space structure over `ℝ`, finite dimension over `ℝ`, a measurable-space structure, and a Borel-space structure compatible with the topology. Thus `V` is a finite-dimensional real inner-product space with the listed measurable/Borel structure. No type in this declaration is required to lie in `Type` rather than in an arbitrary universe.

The asymptotic notation used in the proof is big-O with respect to the cocompact filter on `V`. The module contains no definitions, structures, classes, or instances beyond the single theorem below.

## D1. `Formalism.H.lattice_summable_decay`

For every universe `u` and every type `V : Type u` satisfying
`[NormedAddCommGroup V]`, `[InnerProductSpace ℝ V]`, `[FiniteDimensional ℝ V]`,
`[MeasurableSpace V]`, and `[BorelSpace V]`, the proposition
`Formalism.H.LatticeSummableDecay V` holds.

The theorem has no additional hypotheses beyond these typeclass assumptions. The argument `V` is explicit; the typeclass assumptions are implicit.

Proof description:

1. The proof unfolds the definition of `Formalism.H.LatticeSummableDecay`. It fixes an arbitrary `ℤ`-submodule `L` of `V` equipped with a discrete topology and an `IsZLattice ℝ L` structure, an arbitrary function `g : V → ℂ`, an arbitrary real number `b`, the hypothesis that the real rank of `V` over `ℝ` is less than `b`, and the hypothesis that `g` is big-O of the function sending `v` to the real power `‖v‖` raised to `-b`, with respect to the cocompact filter on `V`. The goal is to show that the family of values `g(l)`, indexed by `l ∈ L` and viewed in `V`, is summable.

2. From the big-O hypothesis, the proof obtains a real constant `C` and an eventual bound along the cocompact filter on `V`: eventually, the norm of `g(v)` is at most `C` times the norm of the function `‖v‖^(-b)`. Since `‖v‖^(-b)` is nonnegative, the norm of that power is rewritten as the power itself, giving the eventual estimate that the norm of `g(v)` is at most `C * ‖v‖^(-b)`.

3. Using the earlier result `ZLattice.rank ℝ L`, the proof obtains the equality between the `ℤ`-rank of `L` and the `ℝ`-rank of `V`.

4. The hypothesis that the real rank of `V` is less than `b`, together with the rank equality from step 3, satisfies the summability criterion `ZLattice.summable_norm_rpow L (-b)`. This yields summability of the family `‖z‖^(-b)` indexed by `z ∈ L`.

5. The proof next shows that the coercion map from `L` to `V` tends to the cocompact filter on `V` as the index tends to cofinite on `L`. It uses that `L` is closed and discrete. More precisely, `AddSubgroup.isClosed_of_discrete` gives closedness of the underlying additive subgroup, `isDiscrete_iff_discreteTopology` supplies discreteness from the discrete-topology instance, and `tendsto_coe_cofinite_of_isDiscrete` gives the required tendsto statement for the coercion map.

6. Pulling back the eventual bound from step 2 along this tendsto statement gives, eventually in the cofinite filter on `L`, the estimate that the norm of `g(z)` is at most `C * ‖z‖^(-b)` for `z ∈ L`.

7. From step 4, the result `Summable.mul_left` gives summability of the family `C * ‖z‖^(-b)` indexed by `z ∈ L`.

8. Applying `Summable.of_norm_bounded_eventually` with the majorant from step 7 and the eventual norm estimate from step 6 gives summability of the family `g(z)` indexed by `z ∈ L`.

Since `L`, `g`, and `b` were arbitrary, this establishes `Formalism.H.LatticeSummableDecay V`.
