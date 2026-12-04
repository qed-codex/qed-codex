---
module: "src/Formalism/LatticeSlopes/LatticeSlopesProofs/DiscreteTopologyOfLe.lean"
declarations: ["Formalism.F.discreteTopology_of_le"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "e3423249b35222175ef0208fe53c63def85c8fda4e0a498c6575c1d26a0f203d", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.F`.

Throughout, `E` is a type in an arbitrary universe, written `E : Type*`. It is assumed to carry the following structures in order:

- `NormedAddCommGroup E`
- `InnerProductSpace ℝ E`
- `FiniteDimensional ℝ E`

These assumptions are ambient instance assumptions available to the declaration. No additional notation is introduced. No definition is marked noncomputable.

## D1. `Formalism.F.discreteTopology_of_le`

Let `E` be as in the Setting. The theorem has the following parameters, in order:

- `L N : Submodule ℤ E`, implicit;
- `h : N ≤ L`, explicit;
- `hL : DiscreteTopology L`, an instance-implicit assumption.

The conclusion is:

$$
\operatorname{DiscreteTopology}(N).
$$

Equivalently: if `N` and `L` are integer submodules of `E`, `N` is contained in `L`, and the subtype `L` has the discrete topology, then the subtype `N` also has the discrete topology.

The proof applies `DiscreteTopology.of_continuous_injective` to the inclusion map

$$
f : N \to L
$$

induced by the containment `N ≤ L`. This map is `Submodule.inclusion h`. Its continuity is obtained from continuity of the subtype-value map followed by the subtype construction into `L`, using `continuous_subtype_val.subtype_mk`. Its injectivity is supplied by `Submodule.inclusion_injective h`. Since the target `L` is assumed discrete via `hL`, the criterion `DiscreteTopology.of_continuous_injective` yields `DiscreteTopology N`.
