---
module: "src/Development/AbelianVarietyTheory/Proofs/FlagMeasures/IsCharIffCoord.lean"
declarations: ["GlobalTheory.GLm.IndChar.isChar_iff_coord", "GlobalTheory.GLm.IndChar.isChar_induced"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8b54747405e579f0928bdf837ce9be1aa57d6798fa2a3bf4df732ebc0719add6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 2, "undecided": 0, "verified": 2, "wrong": 0}
---

# Setting

The module is in the namespace `GlobalTheory.GLm.IndChar`. It opens `GlobalTheory.GLq` and `GlobalTheory.GLm` (among other namespaces) and opens the scoped `Classical` scope, so classical decidability is available for the membership conditionals appearing in the statements.

All quantified types in the two declarations are in `Type`, not in a universe variable. In particular, the group type `G` is a `Type`; in the second theorem the subgroup `H` is a subtype of `G`, hence also a `Type`, and the character is a function `H → ℂ`. The field is the complex field `ℂ`.

There are no definitions, structures, or classes in this module. The two declarations are theorems. The unqualified name `IsChar` in the second declaration denotes `GlobalTheory.GLq.IsChar`, not `GlobalTheory.BI.IsChar`.

## D1. `GlobalTheory.GLm.IndChar.isChar_iff_coord`

This theorem has an implicit type parameter `G : Type` with a group structure. It then has an explicit parameter `χ : G → ℂ`.

The statement is:

For every group type `G` and every function `χ : G → ℂ`, the following are equivalent:

1. `GlobalTheory.GLq.IsChar χ`, meaning that `χ` is the character of some finite-dimensional complex representation of `G`;
2. `GlobalTheory.BI.IsChar ℂ ℂ χ`, meaning that there are a natural number `n` and a complex representation of `G` on `Fin n → ℂ` whose character, after applying the algebra map from `ℂ` to `ℂ`, is pointwise equal to `χ`.

Since the algebra map from `ℂ` to `ℂ` is the identity, the second condition is equivalently the assertion that `χ` is the character of a finite-dimensional coordinate representation over `ℂ`.

Proof outline:

- For the forward implication, assume `GlobalTheory.GLq.IsChar χ`. Unpack it as a finite-dimensional complex representation `V` of `G` with character pointwise equal to `χ`. Choose a finite basis of the underlying finite-dimensional complex vector space of `V`, giving a linear equivalence `e` from that space to the coordinate space `Fin (finrank_ℂ V) → ℂ`. Transport the representation of `V` across `e` using `GlobalTheory.BI.transportRep`. The theorem `GlobalTheory.BI.character_transportRep` says that the transported representation has the same character as the original representation. Using the hypothesis that the original character equals `χ`, this gives a witness for `GlobalTheory.BI.IsChar ℂ ℂ χ`, with dimension `finrank_ℂ V` and the transported representation.
- For the reverse implication, assume `GlobalTheory.BI.IsChar ℂ ℂ χ`. Unpack it as a natural number `n`, a representation `ρ` of `G` on `Fin n → ℂ`, and a pointwise equality between `χ` and the algebra-map image of the character of `ρ`. Since the algebra map from `ℂ` to `ℂ` is the identity, the character of `ρ` itself equals `χ`. The finite-dimensional representation `FDRep.of ρ` then witnesses `GlobalTheory.GLq.IsChar χ`.

## D2. `GlobalTheory.GLm.IndChar.isChar_induced`

This theorem is stated as a universal statement. Its parameters, in order, are:

- an explicit type `G : Type`;
- an implicit instance giving `G` a group structure;
- an implicit instance giving `G` finiteness, specifically a `Fintype` instance;
- an explicit subgroup `H : Subgroup G`;
- an explicit function `φ : H → ℂ`;
- an explicit hypothesis that `φ` satisfies `GlobalTheory.GLq.IsChar`.

The conclusion is that a certain explicitly defined function `G → ℂ` satisfies `GlobalTheory.GLq.IsChar`.

The function is defined as follows. For `x : G`,

$$
x \mapsto
(\operatorname{Nat.card} H : \mathbb{C})^{-1}
\sum_{y \in G}
\begin{cases}
\varphi(\langle y^{-1} x y,\ h\rangle), & \text{if } h : y^{-1} x y \in H,\\
0, & \text{otherwise}.
\end{cases}
$$

Here the sum is the finite sum over all elements `y` of `G`, using the `Fintype` instance on `G`. The expression `Nat.card H` is the cardinality of the subgroup `H` as a type, coerced to `ℂ`, and the inverse is taken in `ℂ`. The conditional uses classical decidability for the proposition `y^{-1} x y ∈ H`. The term `⟨y^{-1} x y, h⟩` is the element of the subgroup `H` whose underlying element is `y^{-1} x y`.

There is no normality assumption on `H`, and no further assumption on `φ` beyond being a complex character of `H`.

Proof outline:

- Fix `G`, its group and finite-type structures, the subgroup `H`, the function `φ`, and the hypothesis that `φ` is a complex character of `H`.
- Apply the forward direction of `GlobalTheory.GLm.IndChar.isChar_iff_coord` to the character `φ` on the group `H`. This converts `GlobalTheory.GLq.IsChar φ` into `GlobalTheory.BI.IsChar ℂ ℂ φ`.
- Apply the reference theorem `GlobalTheory.BI.isChar_ind` with base fields both equal to `ℂ`, group `G`, subgroup `H`, and function `φ`. Its hypotheses are satisfied because `ℂ` has characteristic zero and `G` is finite via the `Fintype` instance. This yields `GlobalTheory.BI.IsChar ℂ ℂ (GlobalTheory.BI.ind H φ)`.
- Next, prove that the explicitly displayed function in the statement is equal to `GlobalTheory.BI.ind H φ`. Recall that `GlobalTheory.BI.ind H φ` is defined using the inverse of `Nat.card H`, a finite sum `∑ᶠ` over `G`, and the auxiliary function `GlobalTheory.BI.ext0`, which is the same membership conditional: it returns `φ` of the subgroup element if the argument lies in `H`, and returns `0` otherwise. The proof uses function extensionality, unfolds `GlobalTheory.BI.ind`, converts the finite sum `∑ᶠ` over `G` into the ordinary finite sum `∑ y : G` using `finsum_eq_sum_of_fintype`, and then identifies the summands. This gives equality between the displayed induced function and `GlobalTheory.BI.ind H φ`.
- Rewrite the goal using this equality, so the goal becomes the assertion that `GlobalTheory.BI.ind H φ` is a `GlobalTheory.GLq.IsChar`.
- Finally, apply the reverse direction of `GlobalTheory.GLm.IndChar.isChar_iff_coord` to convert `GlobalTheory.BI.IsChar ℂ ℂ (GlobalTheory.BI.ind H φ)` back into `GlobalTheory.GLq.IsChar (GlobalTheory.BI.ind H φ)`, which is the required conclusion.
