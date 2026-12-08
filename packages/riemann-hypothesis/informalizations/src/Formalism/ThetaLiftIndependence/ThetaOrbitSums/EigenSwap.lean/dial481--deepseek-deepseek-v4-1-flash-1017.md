---
module: "src/Formalism/ThetaLiftIndependence/ThetaOrbitSums/EigenSwap.lean"
declarations: ["Formalism.ThetaLiftIndependence.EigenvalueSwapLemmas.eig_le"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f2a0ccd8714734c47c701fc551c735884a8c44532b4572d979b4139e24b770f1", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `Formalism.ThetaLiftIndependence`, inside the nested namespace `EigenvalueSwapLemmas`. It introduces no ambient variables, no local notation, and no noncomputable definitions. The only declaration is a theorem.

The three type parameters are all required to lie in `Type` (that is, ordinary `Type 0`, with no universe polymorphism): a field `𝕜`; an additive commutative group `E` with a `𝕜`-module structure and finite dimension over `𝕜`; and an additive commutative group `F` with a `𝕜`-module structure and finite dimension over `𝕜`.

For a `𝕜`-linear endomorphism `T` of a vector space `V` and a scalar `μ`, its `μ`-eigenspace is the submodule of vectors `v` satisfying `T v = μ • v`. In the statement this is written `Module.End.eigenspace T μ`. Composition `B ∘ A` means “apply `A`, then `B`.”

## D1. `Formalism.ThetaLiftIndependence.EigenvalueSwapLemmas.eig_le`

Let `𝕜` be a field. Let `E` and `F` be finite-dimensional `𝕜`-vector spaces, presented as additive commutative groups with `𝕜`-module structures. The type parameters and the field/module/finite-dimensionality assumptions are implicit. The explicit parameters are:

1. a `𝕜`-linear map `A : E → F`;
2. a `𝕜`-linear map `B : F → E`;
3. a scalar `μ : 𝕜`;
4. a proof `hμ : μ ≠ 0`.

The theorem concludes

$$
\dim_{\mathbb{k}} \operatorname{Eig}_{\mu}(B \circ A)
\;\le\;
\dim_{\mathbb{k}} \operatorname{Eig}_{\mu}(A \circ B),
$$

where `Eig_μ(B ∘ A)` is the `μ`-eigenspace of the endomorphism `B ∘ A` of `E`, and `Eig_μ(A ∘ B)` is the `μ`-eigenspace of the endomorphism `A ∘ B` of `F`. The dimensions are the `𝕜`-finrank of these eigenspaces.

Proof description:

First, the proof defines the natural map from the `μ`-eigenspace of `B ∘ A` to the `μ`-eigenspace of `A ∘ B` by sending a vector `x` to `A x`. To show this is well-defined, suppose `x` satisfies `(B ∘ A) x = μ • x`. Then

$$
(A \circ B)(A x)
= A(B(A x))
= A((B \circ A)x)
= A(\mu \bullet x)
= \mu \bullet A x,
$$

using the eigenvalue equation for `x` and the linearity of `A`. This step uses the eigenspace membership criterion `Module.End.mem_eigenspace_iff`, evaluation of composition `LinearMap.comp_apply`, and preservation of scalar multiplication by a linear map, `map_smul`.

Next, the proof shows that this restricted map is injective. Suppose `x` and `y` are in the `μ`-eigenspace of `B ∘ A` and satisfy `A x = A y`. Applying `B` gives `(B ∘ A)x = (B ∘ A)y`. The eigenvalue equations give `μ • x = μ • y`. Since `μ ≠ 0`, scalar multiplication by `μ` on `E` is injective, using `smul_right_injective E hμ`. Hence `x = y`.

Finally, the proof applies `LinearMap.finrank_le_finrank_of_injective` to the injective linear map obtained by restricting `A` to the source eigenspace and corestricting it to the target eigenspace. This gives the desired inequality of `𝕜`-dimensions.
