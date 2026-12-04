---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/SlopeLeMuMaxOf.lean"
declarations: ["Formalism.F.slopeLeMuMax_of", "Formalism.F.muMaxMono_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "47c023d8b388367f514fa17b457dd45618e648c0e57ff8e6f33045d7c1137a3f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module works in the namespace `Formalism.F` and has one universe parameter `u`. It introduces no new definitions, notation, structures, classes, or instances; it contains only the two theorems listed below. Both theorems are conditional consequences of the reference proposition `SlopesBdd.{u}`. The space quantified by `SlopesBdd.{u}`, `SlopeLeMuMax.{u}`, and `MuMaxMono.{u}` lies in `Type u`, and is equipped with the assumptions appearing in those reference declarations: a normed additive commutative group structure, a real inner product space structure, and finite-dimensionality over `ℝ`. The submodules involved are ℤ-submodules. Neither theorem is marked noncomputable.

D1. `Formalism.F.slopeLeMuMax_of`

For every universe `u`, this theorem takes as an explicit hypothesis the proposition `SlopesBdd.{u}`. Its conclusion is the proposition `SlopeLeMuMax.{u}`.

Concretely, assuming `SlopesBdd.{u}`, the theorem states: for every type `E` in `Type u` with a normed additive commutative group structure, a real inner product space structure, and finite-dimensionality over `ℝ`, and for every pair of ℤ-submodules `L` and `N` of `E`, if `L` has discrete topology, if `N ≤ L`, and if `N ≠ ⊥`, then

$$
\operatorname{slope} N \le \operatorname{muMax} L.
$$

Here `slope` and `muMax` are the reference definitions in `Formalism.F`.

Proof description: introduce the arbitrary space `E`, the submodules `L,N`, and the three hypotheses. Apply the assumed `SlopesBdd.{u}` to `E`, `L`, and the discreteness of `L` to obtain that `slopes L` is bounded above. The conditions `N ≤ L` and `N ≠ ⊥` show that `slope N` belongs to `slopes L`, because `N` itself witnesses the existential defining membership in `slopes L`. Since `muMax L` is defined as the supremum of `slopes L`, the standard supremum-membership lemma `le_csSup` gives

$$
\operatorname{slope} N \le \operatorname{sSup}(\operatorname{slopes} L)=\operatorname{muMax} L.
$$

D2. `Formalism.F.muMaxMono_of`

For every universe `u`, this theorem takes as an explicit hypothesis the proposition `SlopesBdd.{u}`. Its conclusion is the proposition `MuMaxMono.{u}`.

Concretely, assuming `SlopesBdd.{u}`, the theorem states: for every type `E` in `Type u` with a normed additive commutative group structure, a real inner product space structure, and finite-dimensionality over `ℝ`, and for every pair of ℤ-submodules `L` and `N` of `E`, if `L` has discrete topology, if `N ≤ L`, and if `N ≠ ⊥`, then

$$
\operatorname{muMax} N \le \operatorname{muMax} L.
$$

Proof description: introduce `E`, `L`, `N`, and the hypotheses. Apply `SlopesBdd.{u}` to `E`, `L`, and discreteness of `L` to get that `slopes L` is bounded above. The set `slopes N` is nonempty because `N ≠ ⊥` and `N ≤ N`, so `slope N` belongs to `slopes N`. Moreover, `slopes N` is contained in `slopes L`: if a real number is represented as `slope M` for some submodule `M ≤ N` with `M ≠ ⊥`, then transitivity gives `M ≤ L`, so the same number also belongs to `slopes L`. Thus every element of `slopes N` is bounded above by an element of `slopes L` (indeed it lies in `slopes L`). Applying the standard supremum comparison lemma `csSup_le_csSup` with boundedness of `slopes L`, nonemptiness of `slopes N`, and this comparison yields

$$
\operatorname{sSup}(\operatorname{slopes} N)\le \operatorname{sSup}(\operatorname{slopes} L).
$$

By the definition of `muMax`, this is exactly

$$
\operatorname{muMax} N \le \operatorname{muMax} L.
$$
