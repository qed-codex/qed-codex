---
module: "src/Formalism/QuotientMetricDivisors/DualMu.lean"
declarations: ["Formalism.DivisionValues.DualMu"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a202a8fadd9769e580b758d25496b8b9959eb1f48d885f11dc35028748b2a698", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The declaration is in the namespace `Formalism.DivisionValues`. The file opens `Module` and `NumberField` and sits inside a `noncomputable section`. There are no ambient variables or assumptions outside the declaration: `Formalism.DivisionValues.DualMu` is a closed proposition with no explicit arguments. Its quantified type variable $K$ is a type in `Type` (universe $0$), not a universe-polymorphic type. The only declaration in the module is a definition, not a theorem, so there is no proof to describe.

## D1. `Formalism.DivisionValues.DualMu`

`Formalism.DivisionValues.DualMu` is defined to be the following proposition.

For every type $K$ in `Type`, equipped with a field structure, a number-field structure, a star-ring structure, and a totally-complex structure, and for every natural number $D$ with $0<D$, the following holds.

For every function

$$
X : \operatorname{InfinitePlace}(K) \to \operatorname{Mat}_{D\times D}(\mathbb C)
$$

from the infinite places of $K$ to $D\times D$ complex matrices, if for every infinite place $v$ the determinant $\det X_v$ is a unit of $\mathbb C$, then for every submodule

$$
R \le_{\mathcal O_K} K^D
$$

over the ring of integers $\mathcal O_K$ of $K$, assumed to satisfy `Submodule.IsLattice K R`, one has the equality of real numbers

$$
\operatorname{muDef}\Bigl((\mathrm{Pi.basisFun}(K,\mathrm{Fin}\,D))^{\mathrm{dualBasis}},
\ \mathrm{dualFrame}(X),\ \mathrm{dualLat}(R)\Bigr)
=
\frac{\operatorname{lcv}(X,R)}{D}.
$$

Here the left-hand side is the value of `Formalism.HN.muDef` on the dual basis of the standard basis of $K^D$, the dual frame `Formalism.HN.dualFrame X`, and the dual lattice `Formalism.HN.dualLat R`. The right-hand side is the real number `Formalism.DivisionValues.lcv X R` divided by $D$, where the natural number $D$ is coerced to a real number.
