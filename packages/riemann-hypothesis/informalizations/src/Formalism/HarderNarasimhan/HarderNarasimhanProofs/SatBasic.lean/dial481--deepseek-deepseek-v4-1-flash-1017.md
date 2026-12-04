---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/SatBasic.lean"
declarations: ["Formalism.HN.satBasic_zl_mono", "Formalism.HN.satBasic_zl_bot", "Formalism.HN.saturation_basic_properties"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "594f501b69f53eb951e22fce4865477cb332acef5ed60db22e4bf46a15b58d1c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.HN`, is noncomputable, and opens the `Module` and `Submodule` namespaces. No new notation is introduced.

For D1 and D2 there is a section with universe-polymorphic types `R`, `V`, `E`, where `R` is a ring, `V` is an additive commutative group and an `R`-module, `E` is a normed additive commutative group and a real inner-product space, and there is an explicit additive homomorphism `ρ : V →+ E`. There is no finite-dimensionality assumption on `E` in this section. All types may live in arbitrary universes; none is forced to lie specifically in `Type`. The expression `Formalism.HN.zl ρ N` is the reference-defined ℤ-submodule of `E` attached to an `R`-submodule `N` of `V`.

D3 lies outside that section and has no explicit ambient variables. It is a universe-polymorphic theorem whose conclusion is the proposition `Formalism.HN.SatBasic`; that proposition itself quantifies over `R`, `V`, `E` with the usual ring, module, normed-space, inner-product-space, and finite-dimensionality assumptions.

---

## D1. `Formalism.HN.satBasic_zl_mono`

For all `R`, `V`, `E` as in the Setting, for every additive homomorphism `ρ : V →+ E`, and for all `R`-submodules `A` and `B` of `V`, if `A ≤ B`, then

$$
\operatorname{zl}(\rho,A)\le \operatorname{zl}(\rho,B)
$$

as ℤ-submodules of `E`.

The parameters `R`, `V`, `E`, the typeclass assumptions, and the submodules `A`, `B` are implicit. The homomorphism `ρ` is explicit, and the hypothesis `A ≤ B` is explicit.

Proof: take an element `x` of `zl ρ A`. By the characterization `Formalism.HN.satR_mem_zl`, `x = ρ y` for some `y ∈ A`. Since `A ≤ B`, also `y ∈ B`, so the same characterization gives `x ∈ zl ρ B`. Hence `zl ρ A ≤ zl ρ B`.

---

## D2. `Formalism.HN.satBasic_zl_bot`

For all `R`, `V`, `E` as in the Setting and every additive homomorphism `ρ : V →+ E`,

$$
\operatorname{zl}\bigl(\rho,\bot\bigr)=\bot,
$$

where the bottom on the left is the zero `R`-submodule of `V` and the bottom on the right is the zero ℤ-submodule of `E`.

The parameters `R`, `V`, `E`, the typeclass assumptions, and `ρ` are as in the Setting; `ρ` is explicit.

Proof: prove equality by extensionality. Using `Formalism.HN.satR_mem_zl`, an element belongs to `zl ρ ⊥` exactly when it is `ρ y` for some `y ∈ ⊥`. Such `y` is zero, so `ρ y = 0`. Conversely, if an element is zero, it is `ρ 0` with `0 ∈ ⊥`. Thus `zl ρ ⊥ = ⊥`.

---

## D3. `Formalism.HN.saturation_basic_properties`

This theorem has no explicit hypotheses and is universe-polymorphic. Its statement is

$$
\texttt{Formalism.HN.SatBasic}.
$$

Thus it proves the entire proposition `Formalism.HN.SatBasic`.

Proof: introduce the quantified data: a ring `R`, an `R`-module `V`, a finite-dimensional real inner-product space `E`, an additive homomorphism `ρ : V →+ E`, a submodule `L`, and a hypothesis `IsLat ρ L`. From `IsLat ρ L`, obtain injectivity of `ρ` on `L` and discreteness of the topology on `zl ρ L`.

First, using D1 and `Formalism.F.discreteTopology_of_le`, show that for every submodule `N ≤ L`, the topology on `zl ρ N` is discrete. Next, establish a reverse-inclusion lemma: if `A ≤ L`, `B ≤ L`, and `zl ρ B ≤ zl ρ A`, then `B ≤ A`. Indeed, for `y ∈ B`, the element `ρ y` lies in `zl ρ B`, hence in `zl ρ A`, so `ρ y = ρ z` for some `z ∈ A`. Since `z ∈ L` and `y ∈ L`, injectivity of `ρ` on `L` gives `z = y`, so `y ∈ A`.

The proof then establishes the eight conjuncts of `SatBasic` in order.

1. Every submodule `N ≤ L` is `IsLat ρ N`: injectivity on `N` is the restriction of injectivity on `L`, and discreteness follows from the earlier discreteness result.

2. If `A ≤ B ≤ L`, then `rk ρ A ≤ rk ρ B` by D1 and `Formalism.F.att_rk_le`. If additionally `rk ρ A = rk ρ B`, then `deg ρ A ≤ deg ρ B`. This uses `Formalism.F.covolAntiSameRank` to compare covolumes, `Formalism.F.covol_pos` for positivity, and monotonicity of the real logarithm to convert the covolume comparison into the stated degree inequality.

3. If `S` is saturated in `L`, `S ≤ N ≤ L`, and `rk ρ N = rk ρ S`, then `N = S`. Since `S ≤ N` is already assumed, it remains to show `N ≤ S`. For `x ∈ zl ρ N`, apply `Formalism.HN.exists_smul_mem_of_finrank_eq` to the inclusion `zl ρ S ≤ zl ρ N` and the equality of ranks to obtain a nonzero integer `a` with `a • x ∈ zl ρ S`. Then `x` is a real scalar multiple of `a • x`, hence lies in the real span of `zl ρ S`. Also `x ∈ zl ρ L` because `N ≤ L`. The saturation condition for `S` gives `x ∈ zl ρ S`. The reverse-inclusion lemma then gives `N ≤ S`, and with `S ≤ N` this yields `N = S`.

4. For `N ≤ L`, one has `rk ρ N = 0` if and only if `N = ⊥`. If `rk ρ N = 0`, then `zl ρ N = ⊥`; otherwise `Formalism.F.att_rk_pos` would give positive rank. For `y ∈ N`, the element `ρ y` lies in `zl ρ N = ⊥`, so `ρ y = 0`. Since `y ∈ L` and `0 ∈ L`, injectivity of `ρ` on `L` gives `y = 0`, hence `N = ⊥`. Conversely, if `N = ⊥`, then D2 gives `zl ρ ⊥ = ⊥`, and the rank of the zero ℤ-submodule is zero.

5. `deg ρ ⊥ = 0`. By D2, `zl ρ ⊥ = ⊥`. The first part of `Formalism.F.covolBasic` gives `covol ⊥ = 1`, and therefore `deg ρ ⊥ = -log 1 = 0`.

6. `IsSat ρ L ⊥`. By D2, `zl ρ ⊥ = ⊥`. The inclusion `⊥ ≤ zl ρ L` is automatic, and the saturation condition is trivial because an element in the real span of `⊥` is zero.

7. `IsSat ρ L L`. Both the inclusion `L ≤ L` and the saturation condition for `zl ρ L` relative to itself are reflexive.

8. If `S` is saturated in `L`, then

$$
\operatorname{rk}\bigl(\operatorname{quot}(zl ρ L)(zl ρ S)\bigr)
= \operatorname{rk} ρ L-\operatorname{rk} ρ S,
$$

$$
\operatorname{rk} ρ S\le \operatorname{rk} ρ L,
$$

and

$$
\deg\bigl(\operatorname{quot}(zl ρ L)(zl ρ S)\bigr)
= \deg ρ L-\deg ρ S.
$$

Apply `Formalism.F.degQuot` to `zl ρ L` and `zl ρ S`, using discreteness of `zl ρ L` and saturation of `zl ρ S` in `zl ρ L`. It gives discreteness of the quotient, the rank identity

$$
\operatorname{rk}(zl ρ L)
= \operatorname{rk}(zl ρ S)+\operatorname{rk}(\operatorname{quot}(zl ρ L)(zl ρ S)),
$$

and the degree identity

$$
\deg(zl ρ L)=\deg(zl ρ S)+\deg(\operatorname{quot}(zl ρ L)(zl ρ S)).
$$

Rearranging these identities gives the three stated conclusions.
