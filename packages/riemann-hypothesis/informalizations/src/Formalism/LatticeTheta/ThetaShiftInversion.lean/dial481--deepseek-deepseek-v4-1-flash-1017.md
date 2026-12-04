---
module: "src/Formalism/LatticeTheta/ThetaShiftInversion.lean"
declarations: ["Formalism.H.dualIsLattice", "Formalism.H.dualDual", "Formalism.H.thetaSummable", "Formalism.H.thetaPos", "Formalism.H.covolumeDual", "Formalism.H.poissonDecay", "Formalism.H.poissonSchwartz", "Formalism.H.thetaShiftInversion", "Formalism.H.thetaInversion"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "25181563ebba07c8a5d1058a6323010252da500ab69a8c2ebd30cbe689b78cfd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.H`. It contains a section with an explicit variable `V : Type*`, i.e. an arbitrary type in an arbitrary universe. The implicit typeclass assumptions in force for all declarations are, in order:

`[NormedAddCommGroup V]`, `[InnerProductSpace ℝ V]`, `[FiniteDimensional ℝ V]`.

For declarations D5–D9, the section additionally has the implicit assumptions

`[MeasurableSpace V]`, `[BorelSpace V]`,

in that order after the previous assumptions. Declarations D1–D4 do not have these measurable-space assumptions in their statements.

No local notation is introduced. The module declares only theorems; it contains no definitions, structures, classes, or global instances. No noncomputable marker appears. In the proofs of D3 and D4, the Borel measurable structure on `V` is supplied locally, but this does not appear in the theorem statements.

All declarations have `V` as their only explicit parameter; the listed typeclass assumptions are implicit.

---

## D1. `Formalism.H.dualIsLattice`

**Statement.** For the explicit type `V` satisfying the Setting assumptions, the theorem states

`Formalism.H.DualIsLattice V`.

There are no additional explicit arguments or hypotheses.

**Proof.** The proof establishes the universal condition in `DualIsLattice V`. It fixes an arbitrary integer submodule `Λ` of `V` with `[DiscreteTopology Λ]` and `[IsZLattice ℝ Λ]`. Using `Formalism.H.exists_basis_span_eq`, it obtains a finite index type with decidable equality and a real basis `e` of `V` such that the integer span of the range of `e` is `Λ`. Let `eD` be the dual basis of `e` with respect to the inner-product bilinear form; nondegeneracy is supplied by `Formalism.H.dualLattice_innerₗ_nondegenerate`. The theorem `Formalism.H.dualLattice_dual_span_eq` identifies the dual of the integer span of `e` with the integer span of `eD`. Rewriting by the equality `span_ℤ(range e) = Λ`, this gives an equality expressing `dual Λ` as the integer span of a basis. Applying `Formalism.H.isLattice_of_eq_span` to `eD` and this equality yields both `DiscreteTopology (dual Λ)` and, under that discreteness, `IsZLattice ℝ (dual Λ)`. This proves the required universal statement.

---

## D2. `Formalism.H.dualDual`

**Statement.** For the explicit type `V` satisfying the Setting assumptions, the theorem states

`Formalism.H.DualDual V`.

There are no additional explicit arguments or hypotheses.

**Proof.** The proof fixes an arbitrary integer submodule `Λ` with `[DiscreteTopology Λ]` and `[IsZLattice ℝ Λ]`. Using `Formalism.H.exists_basis_span_eq`, it obtains a real basis `e` whose integer span is `Λ`. It rewrites `Λ` as this integer span. Applying `Formalism.H.dualLattice_dual_span_eq` to `e` computes the inner dual as the integer span of the dual basis of `e`. Applying `Formalism.H.dualLattice_dual_span_eq` again computes the outer dual as the integer span of the double dual basis. The identity `LinearMap.BilinForm.dualBasis_dualBasis`, using symmetry of the inner-product bilinear form from `Formalism.H.innerₗ_isSymm`, identifies the double dual basis with the original basis `e`. Thus the double dual of `Λ` is again the integer span of `e`, which is `Λ`. This proves the universal condition in `DualDual V`.

---

## D3. `Formalism.H.thetaSummable`

**Statement.** For the explicit type `V` satisfying the Setting assumptions, the theorem states

`Formalism.H.ThetaSummable V`.

There are no additional explicit arguments or hypotheses, and no measurable-space assumptions appear in the statement.

**Proof.** In the proof, `V` is temporarily equipped with its Borel measurable structure. The theorem `Formalism.H.thetaSummable_of` is then applied to two earlier results: `Formalism.H.poisson_periodization V`, giving the required periodization property, and `Formalism.H.gaussian_fourier_transform V`, giving the required Gaussian Fourier-transform property. The conclusion is `ThetaSummable V`.

---

## D4. `Formalism.H.thetaPos`

**Statement.** For the explicit type `V` satisfying the Setting assumptions, the theorem states

`Formalism.H.ThetaPos V`.

There are no additional explicit arguments or hypotheses, and no measurable-space assumptions appear in the statement.

**Proof.** In the proof, `V` is temporarily equipped with its Borel measurable structure. The theorem `Formalism.H.thetaPos_of` is applied to the preceding theorem D3, `Formalism.H.thetaSummable V`, which supplies the required summability hypothesis. The conclusion is `ThetaPos V`.

---

## D5. `Formalism.H.covolumeDual`

**Statement.** For the explicit type `V` satisfying the Setting assumptions together with the additional assumptions `[MeasurableSpace V]` and `[BorelSpace V]`, the theorem states

`Formalism.H.CovolumeDual V`.

There are no additional explicit arguments or hypotheses.

**Proof.** The proof establishes the universal statement in `CovolumeDual V`. It fixes an arbitrary integer submodule `Λ` with `[DiscreteTopology Λ]`, `[IsZLattice ℝ Λ]`, `[DiscreteTopology (dual Λ)]`, and `[IsZLattice ℝ (dual Λ)]`. Using `Formalism.H.exists_basis_span_eq`, it obtains a finite index type with decidable equality and a real basis `e` whose integer span is `Λ`, and replaces `Λ` by that integer span. Let `o` be the orthonormal basis obtained by reindexing the standard orthonormal basis along the index equivalence between its basis and `e`. Let `eD` be the dual basis of `e` with respect to the inner-product bilinear form; nondegeneracy is supplied by `Formalism.H.covolDual_nondegenerate`.

The theorem `Formalism.H.covolDual_det_mul` applied to `o` and `e` gives

$$
\det_o(eD)\det_o(e)=1 .
$$

The proof records that `e` and `eD` are linearly independent over `ℤ`, and that the integer span of `eD` is `dual (span_ℤ(range e))`, using `Formalism.H.dualLattice_dual_span_eq`. It constructs integer bases of the original lattice and its dual from these independent sets, and identifies their underlying vectors with `e` and `eD`.

Then the covolume formula `ZLattice.covolume_eq_det_mul_measureReal` is applied twice, once to the dual lattice and once to the original lattice, both with respect to the orthonormal basis `o.toBasis`. The real volume of the fundamental domain of `o.toBasis` is `1` by `Formalism.H.covolDual_vol_fd`. Hence the two covolumes are the absolute values of the corresponding determinants. The determinant product above gives `det_o(eD) = det_o(e)⁻¹`. Taking absolute values and using the identity for the absolute value of an inverse gives

$$
\operatorname{covolume}(\operatorname{dual}\Lambda)
=
\operatorname{covolume}(\Lambda)^{-1}.
$$

This proves `CovolumeDual V`.

---

## D6. `Formalism.H.poissonDecay`

**Statement.** For the explicit type `V` satisfying the Setting assumptions together with `[MeasurableSpace V]` and `[BorelSpace V]`, the theorem states

`Formalism.H.PoissonDecay V`.

There are no additional explicit arguments or hypotheses.

**Proof.** The proof applies `Formalism.H.poissonDecay_of` to five earlier results in order:

1. D1, `Formalism.H.dualIsLattice V`;
2. `Formalism.H.lattice_summable_decay V`;
3. `Formalism.H.poisson_periodization V`;
4. `Formalism.H.unfolding_fourier_coefficient V`;
5. `Formalism.H.lattice_fourier_series V`.

The conclusion is `PoissonDecay V`.

---

## D7. `Formalism.H.poissonSchwartz`

**Statement.** For the explicit type `V` satisfying the Setting assumptions together with `[MeasurableSpace V]` and `[BorelSpace V]`, the theorem states

`Formalism.H.PoissonSchwartz V`.

There are no additional explicit arguments or hypotheses.

**Proof.** The proof applies `Formalism.H.poissonSchwartz_of` to two earlier results: D6, `Formalism.H.poissonDecay V`, and `Formalism.H.schwartz_decay_gaussian V`. The conclusion is `PoissonSchwartz V`.

---

## D8. `Formalism.H.thetaShiftInversion`

**Statement.** For the explicit type `V` satisfying the Setting assumptions together with `[MeasurableSpace V]` and `[BorelSpace V]`, the theorem states

`Formalism.H.ThetaShiftInversion V`.

There are no additional explicit arguments or hypotheses.

**Proof.** The proof applies `Formalism.H.thetaShiftInversion_of` to three earlier results in order:

1. D6, `Formalism.H.poissonDecay V`;
2. `Formalism.H.poisson_periodization V`;
3. `Formalism.H.gaussian_fourier_transform V`.

The conclusion is `ThetaShiftInversion V`.

---

## D9. `Formalism.H.thetaInversion`

**Statement.** For the explicit type `V` satisfying the Setting assumptions together with `[MeasurableSpace V]` and `[BorelSpace V]`, the theorem states

`Formalism.H.ThetaInversion V`.

There are no additional explicit arguments or hypotheses.

**Proof.** The proof applies `Formalism.H.thetaInversion_of` to the preceding theorem D8, `Formalism.H.thetaShiftInversion V`. The conclusion is `ThetaInversion V`.
