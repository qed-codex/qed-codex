---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/CovolEqCovolume.lean"
declarations: ["Formalism.F.covol_eq_covolume'"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b3139a1d86b1193f720957539a4fdc308e98da4e2941cb4af2f3ec2ccba3fc7a", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespaces `Module`, `Submodule`, and `MeasureTheory`. It lies in a `noncomputable section` and declares the namespace `Formalism.F`. The module contains only the theorem described below; it introduces no ambient variables, no local notation, and no definitions.

The theorem is universe-polymorphic: the space $E$ is quantified over an arbitrary universe $\mathrm{Type}_u$, not necessarily over $\mathrm{Type}$. The theorem itself has no explicit parameters; all hypotheses are bound inside the proposition it proves.

## D1. `Formalism.F.covol_eq_covolume'`

This is a theorem proving the proposition `Formalism.F.CovolEqCovolume`. Unfolded, the theorem states:

For every universe $u$, for every type $E : \mathrm{Type}_u$, with a normed additive commutative group structure, an inner product space structure over $\mathbb R$, finite-dimensionality over $\mathbb R$, a measurable-space structure, and a Borel-space structure, and for every $\mathbb Z$-submodule $L$ of $E$, assuming that $L$ has the discrete topology and that $L$ is a $\mathbb Z$-lattice in $E$ over $\mathbb R$, one has

$$
\operatorname{covol} L = \operatorname{ZLattice.covolume} L,
$$

where the left side is `Formalism.F.covol L` and the right side is `ZLattice.covolume L`. Both sides are real numbers.

The theorem has no instance status and no additional conclusion beyond this equality.

### Proof description

The proof proceeds by introducing the space $E$, its five typeclass assumptions, the submodule $L$, and the two typeclass assumptions `DiscreteTopology L` and `IsZLattice ℝ L`. It then uses classical logic.

First, because $L$ is assumed discrete, the definition of `Formalism.F.covol` selects the nontrivial branch. Thus, with $b$ the chosen $\mathbb Z$-basis `Module.finBasis ℤ L` of $L$, viewed as vectors in $E$, one has

$$
\operatorname{covol} L
=
\sqrt{\det G_b},
$$

where $G_b$ is the real Gram matrix of the vectors $b_i$ in $E$.

Next, the proof forms the real basis $b_{\mathbb R}$ of $E$ obtained from $b$ by `Basis.ofZLatticeBasis ℝ L`. It uses `ZLattice.rank ℝ L` to get

$$
\dim_{\mathbb R} E = \operatorname{rank}_{\mathbb Z} L.
$$

Reindexing the standard orthonormal basis of $E$ along this equality gives an orthonormal real basis $o$ of $E$, indexed by the same finite set as $b$. Let $A$ be the change-of-basis matrix expressing $b_{\mathbb R}$ in the basis $o$, namely $A = o.toBasis.toMatrix b_{\mathbb R}$.

The proof then verifies two Gram-matrix facts. Since $o$ is orthonormal, its Gram matrix is the identity. Using the definition of $A$ and the identity `Basis.ofZLatticeBasis_apply`, the vectors $b_i$ are expressed as the corresponding columns of $A$ in the basis $o$. Applying `Formalism.F.gram_sum_smul_eq_transpose_mul` with the orthonormal basis $o$ and the matrix $A$, and using that the Gram matrix of $o$ is the identity, gives

$$
G_b = A^T A.
$$

Consequently,

$$
\det G_b = \det(A^T A) = (\det A)^2.
$$

The proof rewrites this determinant using `Matrix.det_mul`, `Matrix.det_transpose`, `Basis.det_apply`, and `sq`, obtaining

$$
\det G_b = (o.toBasis.det b_{\mathbb R})^2.
$$

Therefore

$$
\operatorname{covol} L = \sqrt{\det G_b}
= \left| o.toBasis.det b_{\mathbb R} \right|,
$$

using `Real.sqrt_sq_eq_abs`.

For the other side, the proof relates `ZLattice.covolume L` to the volume of a fundamental domain. Using `ZLattice.covolume_eq_measure_fundamentalDomain` applied to $L$, the volume measure, and `ZLattice.isAddFundamentalDomain` for $b$, it obtains

$$
\operatorname{ZLattice.covolume} L
=
\operatorname{volume}(\operatorname{ZSpan.fundamentalDomain} b_{\mathbb R}).\operatorname{toReal}.
$$

Then it applies `ZSpan.measure_fundamentalDomain` to $b_{\mathbb R}$, the volume measure, and the orthonormal basis $o.toBasis$. This expresses the volume of the fundamental domain of $b_{\mathbb R}$ as the absolute determinant of the change-of-basis matrix $A$ times the volume of the fundamental domain of the orthonormal basis $o.toBasis$.

Finally, the proof shows that the fundamental domain of the orthonormal basis $o.toBasis$ has volume $1$. This uses `MeasureTheory.measure_congr`, `ZSpan.fundamentalDomain_ae_parallelepiped`, `OrthonormalBasis.coe_toBasis`, and `OrthonormalBasis.volume_parallelepiped`. After substituting this unit volume, the right side becomes the real number $\left| \det A \right|$. The final rewrites use `Real.sqrt_sq_eq_abs`, the two fundamental-domain measure identities, `mul_one`, and `ENNReal.toReal_ofReal` applied to the nonnegativity of the absolute value. Hence both sides equal $\left| \det A \right|$, proving

$$
\operatorname{covol} L = \operatorname{ZLattice.covolume} L.
$$
