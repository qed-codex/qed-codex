---
module: "src/Formalism/SatakeDualWeyl/AdelicIwasawaHecke/Ipindep.lean"
declarations: ["Formalism.UG.P.mem_stabAt_mul_iff", "Formalism.UG.P.card_stabAt_mul", "Formalism.UG.P.inner_product_independent"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "df4ea5810f51555ba7fcbe29a505ec122226410772dad2a21ba7c301c8829bf5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

The module is a noncomputable section. It opens the namespace `Formalism.UG` and works inside the namespace `Formalism.UG.P`. Thus the three declarations have full names `Formalism.UG.P.mem_stabAt_mul_iff`, `Formalism.UG.P.card_stabAt_mul`, and `Formalism.UG.P.inner_product_independent`.

There is an ambient variable `G : Type` with a group structure `[Group G]`. The type `G` lies in `Type`, not a higher universe. This ambient `G` is used by D1 and D2. D3 is a closed proposition and has no free ambient parameters.

The module introduces no new definitions, structures, or classes; it contains only the three theorems below. It uses the reference notions `Formalism.UG.stabAt`, `Formalism.UG.AMF`, `Formalism.UG.ipAMF`, `Formalism.UG.IpIndep`, and `Formalism.UG.ClassSet`. Standard notation for group multiplication, subgroup coercions, `Nat.card`, and finite sums is in force.

# D1. `Formalism.UG.P.mem_stabAt_mul_iff`

Let `G` be a group, let `Γ` and `K` be subgroups of `G`, let `g : G`, `γ : Γ`, `κ : K`, and `δ : Γ`. Then

$$
\delta \in \operatorname{stabAt}(\Gamma,K,(\gamma:G)\,g\,\kappa)
\iff
\gamma^{-1}\delta\gamma \in \operatorname{stabAt}(\Gamma,K,g).
$$

Here `γ⁻¹ * δ * γ` is computed inside the subgroup `Γ`, and membership on the right is membership in the set `stabAt Γ K g`, which is a subset of `Γ`.

Equivalently, unfolding the definition of `stabAt`, the statement says

$$
\big(((\gamma g\kappa)^{-1})\,\delta\,(\gamma g\kappa)\big)\in K
\iff
\big(g^{-1}(\gamma^{-1}\delta\gamma)g\big)\in K.
$$

Proof: The proof unfolds `stabAt` and proves the group identity

$$
((\gamma g\kappa)^{-1})\,\delta\,(\gamma g\kappa)
=
\kappa^{-1}\bigl(g^{-1}(\gamma^{-1}\delta\gamma)g\bigr)\kappa .
$$

It then removes the outer conjugating factors using the facts that `κ ∈ K` and `κ⁻¹ ∈ K`. First one cancels on the right by `κ`, then one cancels on the left by `κ⁻¹`, using the subgroup closure of `K`. No earlier theorem from this module is used.

# D2. `Formalism.UG.P.card_stabAt_mul`

Let `G` be a group, let `Γ` and `K` be subgroups of `G`, let `g : G`, `γ : Γ`, and `κ : K`. Then

$$
\operatorname{Nat.card}\bigl(\operatorname{stabAt}(\Gamma,K,(\gamma:G)\,g\,\kappa)\bigr)
=
\operatorname{Nat.card}\bigl(\operatorname{stabAt}(\Gamma,K,g)\bigr).
$$

Both sides are the cardinality, as a natural number via `Nat.card`, of the corresponding set of elements of `Γ`.

Proof: The proof constructs an explicit bijection between the two stabilizer subsets. In the forward direction it sends an element `δ` of the stabilizer at `(γ:G) * g * κ` to

$$
\gamma^{-1}\delta\gamma \in \Gamma .
$$

In the inverse direction it sends an element `η` of the stabilizer at `g` to

$$
\gamma\,\eta\,\gamma^{-1}\in \Gamma .
$$

The forward map preserves the stabilizer condition by the forward implication of D1. The inverse map preserves the stabilizer condition by the backward implication of D1, after substituting `δ = γ η γ⁻¹` and simplifying. The two maps are mutually inverse by group simplification and extensionality of subtype elements. Finally, `Nat.card_congr` applied to this bijection gives the stated equality of cardinalities. Thus D2 uses D1.

# D3. `Formalism.UG.P.inner_product_independent`

This theorem has no explicit parameters. It proves the closed proposition

$$
\texttt{Formalism.UG.IpIndep}.
$$

Unfolding `Formalism.UG.IpIndep`, the statement is as follows. For every group `G`, every pair of subgroups `Γ` and `K` of `G`, every field `k` with `CharZero k`, every additive commutative group `W` with a `k`-module structure, every representation `ρ` of `Γ` on `W`, and every finite double-coset set `ClassSet Γ K`, suppose `B : W →ₗ[k] W →ₗ[k] k` is a `k`-bilinear form invariant under `ρ`, meaning

$$
B(\rho(\gamma)w)(\rho(\gamma)w') = B(w)(w')
$$

for all `γ : Γ` and all `w,w' : W`. Then for any two functions

$$
s,s' : \operatorname{ClassSet}(\Gamma,K)\to G
$$

that select representatives of double cosets, i.e.

$$
\operatorname{DoubleCoset.mk}(\Gamma,K)(s(c))=c,
\qquad
\operatorname{DoubleCoset.mk}(\Gamma,K)(s'(c))=c
$$

for every double coset `c`, and assuming every stabilizer `stabAt Γ K g` is finite, one has for all `f ∈ AMF k Γ K ρ` and all `f' ∈ AMF k Γ K ρ` that

$$
\operatorname{ipAMF}(B,s,f,f') =
\operatorname{ipAMF}(B,s',f,f').
$$

The proof proceeds by comparing the two sums term by term. It introduces all quantified objects and assumptions. For each double coset `c`, the hypotheses that `s c` and `s' c` both represent `c` give, via `DoubleCoset.eq`, elements `γ : Γ` and `κ : K` such that

$$
s'(c)=(\gamma:G)\,(s(c))\,(\kappa:G).
$$

The definition of `ipAMF` is then unfolded, so the desired equality becomes an equality of finite sums over the double cosets `c`. The proof applies sum congruence over the finite index set, reducing to equality of the summands for each fixed `c`.

For a fixed `c`, rewrite `s'(c)` as `γ s(c) κ`. The theorem D2, applied with `g = s(c)`, gives

$$
\operatorname{Nat.card}\bigl(\operatorname{stabAt}(\Gamma,K,\gamma s(c)\kappa)\bigr)
=
\operatorname{Nat.card}\bigl(\operatorname{stabAt}(\Gamma,K,s(c))\bigr),
$$

so the inverse-cardinality factors in the two summands agree. The membership hypotheses `f ∈ AMF k Γ K ρ` and `f' ∈ AMF k Γ K ρ` give

$$
f(\gamma s(c)\kappa)=\rho(\gamma)(f(s(c))),
\qquad
f'(\gamma s(c)\kappa)=\rho(\gamma)(f'(s(c))).
$$

The invariance hypothesis on `B` then gives

$$
B(\rho(\gamma)(f(s(c))))(\rho(\gamma)(f'(s(c))))
=
B(f(s(c)))(f'(s(c))).
$$

Combining these equalities shows the summand indexed by `c` for `s` equals the corresponding summand for `s'`. Summing over all `c` yields the claimed equality.

The proof uses D2, and through D2 indirectly uses D1. It does not use D1 directly. The characteristic-zero hypothesis and the finite-stabilizer hypothesis are present in the statement but are not used in the proof; the finiteness of the double-coset set is used to form the sums in `ipAMF`.
