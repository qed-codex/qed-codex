---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/WeylLeDual.lean"
declarations: ["Formalism.GradedWeylDivisibility.weylLeDual_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e296454aa82a4e74fbc3db437411fffec17cbc7d3b97957696fe0c5cda8650f6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is a `noncomputable section`. It opens the `MvPolynomial` namespace, and all declarations are inside the namespace `Formalism.GradedWeylDivisibility`. There are no ambient variables or global assumptions declared in the module. The theorem is stated using the propositions already named in the reference material. In those propositions, the commutative ring parameter is quantified over `Type` (that is, `Type 0`), not over an arbitrary universe. The theorem itself has no explicit type parameters; its two explicit arguments are proofs of `Formalism.GradedWeylDivisibility.HWMem` and `Formalism.GradedWeylDivisibility.RowDivStable`.

## D1. `Formalism.GradedWeylDivisibility.weylLeDual_of`

This theorem has two explicit hypotheses, in this order:

1. `h1`, a proof of `Formalism.GradedWeylDivisibility.HWMem`;
2. `h2`, a proof of `Formalism.GradedWeylDivisibility.RowDivStable`.

Its conclusion is the proposition `Formalism.GradedWeylDivisibility.WeylLeDual`. Thus the theorem states that `HWMem` together with `RowDivStable` implies `WeylLeDual`.

The proof uses an auxiliary private induction result: under the same hypotheses `h1` and `h2`, for every commutative ring `R` in `Type`, natural numbers `r` and `n` with `n ≤ r`, a function `ν : Fin n → ℕ` that is antitone, and every list `w` of triples in `Fin r × Fin r × ℕ`, the element
`applyWord R w (hw R hn ν)`
belongs to `dualWeyl R r n ν`.

That auxiliary result is proved by induction on the list `w`:

- For the empty list, `applyWord` performs no row divisions, so the goal is exactly that `hw R hn ν` belongs to `dualWeyl R r n ν`; this is supplied by `h1` applied to `R`, `r`, `n`, `hn`, `ν`, and the antitonicity hypothesis.
- For a list with first entry `x = (a,b,k)` followed by a tail `w`, the definition of `applyWord` makes the element equal to
  `rowDiv R a b k (applyWord R w (hw R hn ν))`.
  The induction hypothesis gives membership of the tail element in `dualWeyl R r n ν`; then `h2` applies to this membership and gives membership of the row-divided element in the same `dualWeyl`.

The main theorem then proceeds as follows. It unfolds `WeylLeDual` and introduces an arbitrary commutative ring `R`, natural numbers `r,n` with `hn : n ≤ r`, a function `ν : Fin n → ℕ`, and a proof that `ν` is antitone. The goal becomes the submodule inclusion
`weyl R r n hn ν ≤ dualWeyl R r n ν`.
Unfolding the definition of `weyl` expresses the left-hand side as the `R`-span of the range of the map sending a list `w` to `applyWord R w (hw R hn ν)`. Applying `Submodule.span_le` reduces the inclusion to checking that every such generator lies in `dualWeyl R r n ν`. For an arbitrary list `w`, this is exactly the auxiliary induction result above, applied with `h1`, `h2`, `R`, `r`, `n`, `hn`, `ν`, the antitonicity proof, and `w`. Hence the desired inclusion holds.
