---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/HWInClosed.lean"
declarations: ["Formalism.GradedWeylDivisibility.hwInClosed_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9da0f6cff29c370cfaeb207b985f1e8b4cc129ec46780dda9dec23048041c0f9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the namespace `MvPolynomial`, places all declarations in the namespace `Formalism.GradedWeylDivisibility`, and is contained in a `noncomputable section`. The single declaration below has no explicit universe parameters or ambient type variables. It refers to the propositions `HWLine`, `RowDivClosedGraded`, and `HWInClosed`, which are definitions from the surrounding development as supplied in the reference material.

## D1. `Formalism.GradedWeylDivisibility.hwInClosed_of`

The theorem has two hypotheses, in this order:

1. `h1 : HWLine`;
2. `h2 : RowDivClosedGraded`.

Its conclusion is `HWInClosed`.

Equivalently, the theorem says that if the line property `HWLine` holds and the graded row-divisibility closure property `RowDivClosedGraded` holds, then the membership property `HWInClosed` holds.

The proof proceeds as follows. To establish `HWInClosed`, fix natural numbers `r` and `n`, a proof `hn : n ≤ r`, a function `ν : Fin n → ℕ`, and an assumption `hν : Antitone ν`. Then fix a submodule `M` of `MvPolynomial (Fin r × Fin n) ℚ` together with the assumptions that `M ≤ dualWeyl ℚ r n ν`, that `M` is row-division closed, and that `M ≠ ⊥`.

Using `lhwin_exists_killed` applied to `h2`, `M`, the row-division closedness of `M`, and the nontriviality `M ≠ ⊥`, the proof obtains an element `v ∈ M` such that `v ≠ 0` and such that for all `a b : Fin r` with `a < b`, and for all natural numbers `k` with `1 ≤ k`, one has `rowDiv ℚ a b k v = 0`.

Since `M ≤ dualWeyl ℚ r n ν` and `v ∈ M`, we have `v ∈ dualWeyl ℚ r n ν`. The annihilation condition just obtained is exactly the row-divisibility vanishing hypothesis required by `h1`. Therefore applying `h1` with field `ℚ`, parameters `r`, `n`, `hn`, `ν`, antitonicity `hν`, and element `v` yields some scalar `c : ℚ` such that

$$
v = c \cdot \mathrm{hw}(\mathbb{Q}, hn, \nu).
$$

The scalar `c` is nonzero: if `c = 0`, then the displayed equality gives `v = 0`, contradicting `v ≠ 0`.

Because `c ≠ 0`, the equality can be rearranged to

$$
\mathrm{hw}(\mathbb{Q}, hn, \nu) = c^{-1} \cdot v.
$$

Since `M` is a submodule and `v ∈ M`, it is closed under scalar multiplication, so `c^{-1} \cdot v ∈ M`. Hence `hw ℚ hn ν ∈ M`, which is precisely the conclusion required by `HWInClosed`.
