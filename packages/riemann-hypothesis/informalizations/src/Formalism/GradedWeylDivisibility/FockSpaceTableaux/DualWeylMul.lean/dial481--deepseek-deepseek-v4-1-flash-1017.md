---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/DualWeylMul.lean"
declarations: ["Formalism.GradedWeylDivisibility.dualWeylModuleMul"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "de9ee7567510880bdf0ffc2f3b57ea2bc33783abd5870c4a391b1401c9af2277", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module opens the `MvPolynomial` namespace, lies inside a `noncomputable section`, and works in the namespace `Formalism.GradedWeylDivisibility`. There are no ambient variables or hypotheses declared once for the whole module; the single declaration is a closed theorem.

The proposition `DualWeylMul`, from the reference material, quantifies over a type `R` lying in `Type` (universe 0) with a commutative ring structure. For fixed natural numbers `r`, `n`, weight vectors `ν μ : Fin n → ℕ`, and polynomials `f g : MvPolynomial (Fin r × Fin n) R`, it asserts two things: closure of `dualWeyl` under multiplication with weights added, and membership of `1` in weight `0`.

### D1. `Formalism.GradedWeylDivisibility.dualWeylModuleMul`

This theorem has type `Formalism.GradedWeylDivisibility.DualWeylMul`. Expanding that definition, it states the following.

For every type `R` in `Type` with a commutative ring structure, every `r n : ℕ`, every weight vectors `ν μ : Fin n → ℕ`, and every polynomials

$$
f,g \in \operatorname{MvPolynomial}(\operatorname{Fin} r \times \operatorname{Fin} n, R),
$$

one has the conjunction

$$
\bigl(f \in \operatorname{dualWeyl}(R,r,n,\nu) \to
g \in \operatorname{dualWeyl}(R,r,n,\mu) \to
f g \in \operatorname{dualWeyl}(R,r,n,\nu+\mu)\bigr)
$$

and

$$
1 \in \operatorname{dualWeyl}(R,r,n,0).
$$

Here `ν + μ` is pointwise addition of functions `Fin n → ℕ`, and `0` is the zero weight vector.

There are no separate hypotheses at the level of the theorem; all quantifiers and implications are contained in the statement above.

The proof introduces the arbitrary ring, natural numbers, weights, and polynomials, and constructs the required conjunction. Its first component takes membership proofs for `f` and `g` and applies the earlier theorem `dualWeyl_mul` to obtain `f * g ∈ dualWeyl R r n (ν + μ)`. Its second component is the earlier theorem `one_mem_dualWeyl`, which gives `1 ∈ dualWeyl R r n 0`.
