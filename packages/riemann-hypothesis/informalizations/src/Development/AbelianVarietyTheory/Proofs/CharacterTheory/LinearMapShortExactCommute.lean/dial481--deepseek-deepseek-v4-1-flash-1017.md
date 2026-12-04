---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/LinearMapShortExactCommute.lean"
declarations: ["GlobalTheory.trace_eq_add_of_shortExact"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c95f5ed134ada3a63d544a65f87342081480cf0144d3da825d2eb84ec9d178d3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `GlobalTheory` and introduces no ambient variables, notation, or definitions outside the single theorem below. There are no definitions, structures, or classes in the module, so there is no noncomputable definition to record. The only declaration is a theorem.

All four types `K`, `U`, `V`, `W` lie in `Type` (the lowest universe used in the module), not in arbitrary universes. The typeclass parameters are implicit: `K` is a field, and `U`, `V`, `W` are additive commutative groups with `K`-module structures, each finite-dimensional over `K`. The named parameters are explicit.

## D1. `GlobalTheory.trace_eq_add_of_shortExact`

Let `K` be a field. Let `U`, `V`, and `W` be finite-dimensional `K`-vector spaces. Let

- `i : U → V`,
- `p : V → W`,
- `a : U → U`,
- `b : V → V`,
- `c : W → W`

be `K`-linear maps. Assume, in order:

1. `i` is injective.
2. `p` is surjective.
3. The range of `i` equals the kernel of `p`.
4. `b ∘ i = i ∘ a`, equivalently `b(i(u)) = i(a(u))` for every `u ∈ U`.
5. `p ∘ b = c ∘ p`, equivalently `p(b(v)) = c(p(v))` for every `v ∈ V`.

Then

$$
\operatorname{trace}_K^V(b)
=
\operatorname{trace}_K^U(a)
+
\operatorname{trace}_K^W(c).
$$

Here the trace is the trace of a `K`-linear endomorphism of the corresponding finite-dimensional `K`-vector space, and the equality is in `K`.

The proof proceeds as follows.

1. Since `p` is surjective, choose a `K`-linear right inverse `s : W → V` satisfying `p(s(w)) = w` for all `w ∈ W`. This uses `p.exists_rightInverse_of_surjective` together with the equivalence between surjectivity and having range the whole space.

2. Since `i` is injective, choose a `K`-linear left inverse `r₀ : V → U` satisfying `r₀(i(u)) = u` for all `u ∈ U`. This uses `i.exists_leftInverse_of_injective` together with the equivalence between injectivity and having kernel zero.

3. From the exactness condition `range i = ker p`, derive `p(i(u)) = 0` for all `u ∈ U`.

4. From `b ∘ i = i ∘ a` and `p ∘ b = c ∘ p`, derive the pointwise identities
   

$$
b(i(u)) = i(a(u))
   \quad\text{and}\quad
   p(b(v)) = c(p(v)).
$$

5. Define a `K`-linear map `r : V → U` by
   

$$
r(v) = r_0\bigl(v - s(p(v))\bigr).
$$

   Show that `r(i(u)) = u` for all `u`. Also show that
   

$$
i(r(v)) = v - s(p(v))
$$

   for all `v`. For the latter, note that `v - s(p(v))` lies in the kernel of `p`, hence in the range of `i`; write it as `i(u)`. Then `r(v) = r_0(i(u)) = u`, so `i(r(v)) = i(u) = v - s(p(v))`.

6. Use the previous identity to decompose `b` as
   

$$
b = (b \circ i) \circ r + (b \circ s) \circ p.
$$

   Indeed, for each `v`,
   

$$
b(v)
   = b\bigl(v - s(p(v))\bigr) + b\bigl(s(p(v))\bigr)
   = b\bigl(i(r(v))\bigr) + b\bigl(s(p(v))\bigr).
$$

7. Prove the two identities
   

$$
r \circ (b \circ i) = a
   \quad\text{and}\quad
   p \circ (b \circ s) = c.
$$

   The first follows from `b(i(u)) = i(a(u))` and `r(i(u)) = u`. The second follows from `p(b(v)) = c(p(v))` and `p(s(w)) = w`.

8. Finally, use additivity of the trace:
   

$$
\operatorname{trace}_K^V(b)
   =
   \operatorname{trace}_K^V((b \circ i) \circ r)
   +
   \operatorname{trace}_K^V((b \circ s) \circ p).
$$

   Apply the cyclic trace identity `LinearMap.trace_comp_comm'` twice:
   

$$
\operatorname{trace}_K^V((b \circ i) \circ r)
   =
   \operatorname{trace}_K^U(r \circ (b \circ i)),
$$

   and
   

$$
\operatorname{trace}_K^V((b \circ s) \circ p)
   =
   \operatorname{trace}_K^W(p \circ (b \circ s)).
$$

   Substituting the identities from step 7 gives
   

$$
\operatorname{trace}_K^V(b)
   =
   \operatorname{trace}_K^U(a)
   +
   \operatorname{trace}_K^W(c).
$$

This proves the theorem.
