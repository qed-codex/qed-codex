---
module: "src/Development/AbelianVarietyTheory/Proofs/CharacterTheory/ExistsCharacterQuotientOfInjectiveIntertwining.lean"
declarations: ["GlobalTheory.BI.exists_isChar_eq_add_of_injective"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "473bee769697208f968e2fbecc1be4cc4125cc836339729e5c614842863b9333", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 1, "undecided": 0, "verified": 1, "wrong": 0}
---

# Setting

The module is contained in the namespace `GlobalTheory.BI`, and the single theorem below is stated inside that namespace. No additional ambient variables, notation, or noncomputable definitions are introduced.

All types appearing in the theorem are ordinary types in `Type`, not universe-polymorphic types. Thus, for the theorem, `K`, `L`, `G`, `V`, and `W` are all types in `Type`. The assumptions are: `K` and `L` are fields; `L` is a `K`-algebra; `G` is a group; `V` and `W` are finite-dimensional `K`-vector spaces. The representations are over `K`, and characters are then mapped into `L` via the algebra map `K → L`.

---

## D1. `GlobalTheory.BI.exists_isChar_eq_add_of_injective`

Let `K` and `L` be fields with a `K`-algebra structure on `L`, let `G` be a group, and let `V` and `W` be finite-dimensional `K`-vector spaces. Let

- `ρ : Representation K G V`,
- `σ : Representation K G W`,
- `f : Representation.IntertwiningMap σ ρ`,

so that the underlying linear map of `f` is a `K`-linear map `W → V` satisfying the intertwining relation with respect to `σ` and `ρ`.

The theorem states:

If the underlying map of `f` is injective, then there exists a function

`c : G → L`

such that:

1. `c` is a character over `L` from `K`, i.e. `GlobalTheory.BI.IsChar K L c` holds;
2. for every `g : G`,
   

$$
\operatorname{algebraMap}_{K\to L}\bigl(\rho.\mathrm{character}(g)\bigr)
   =
   \operatorname{algebraMap}_{K\to L}\bigl(\sigma.\mathrm{character}(g)\bigr)
   +
   c(g).
$$

Equivalently, under an injective intertwining map from `σ` into `ρ`, the difference between the `L`-valued character of `ρ` and the `L`-valued character of `σ` is again a character over `L`.

### Proof description

The proof proceeds as follows.

1. From the intertwining property of `f`, for every `g : G` one obtains the commutation relation
   

$$
\rho(g)\circ f = f\circ \sigma(g).
$$

   This is recorded as `hcomm`.

2. Using this commutation relation, the proof shows that the range of the underlying linear map of `f` is stable under every `ρ(g)`. Explicitly, if a vector in `V` has the form `f(w)`, then
   

$$
\rho(g)(f(w)) = f(\sigma(g)w),
$$

   so it again lies in the range of `f`. This supplies the necessary stability condition for forming the quotient representation of `ρ` on
   

$$
V / \operatorname{range}(f).
$$

3. The proof defines the function `c : G → L` by taking, for each `g`, the scalar in `L` obtained by applying the algebra map `K → L` to the character value at `g` of the quotient representation of `ρ` on `V / range(f)`.

4. To show that this `c` is a character over `L`, the proof applies the earlier theorem
   `GlobalTheory.T.isCharacterOverSubfield_of_representation`
   to the quotient representation of `ρ` on `V / range(f)`. That theorem gives that the scalar extension of the character of any finite-dimensional `K`-representation is an `L`-valued character over `K`. Only its first conclusion is used here.

5. For the identity involving `ρ`, `σ`, and `c`, the proof fixes `g : G` and applies the earlier theorem
   `GlobalTheory.T.linear_map_short_exact_commute`
   to the short exact sequence
   

$$
0 \longrightarrow W \xrightarrow{f} V \xrightarrow{q} V/\operatorname{range}(f) \longrightarrow 0,
$$

   where `q` is the quotient map. The associated endomorphisms are `σ(g)` on `W`, `ρ(g)` on `V`, and the induced quotient endomorphism on `V / range(f)`. The hypotheses of that theorem are verified using:
   - injectivity of `f`;
   - surjectivity of the quotient map `q`;
   - the fact that the kernel of `q` is the range of `f`;
   - the intertwining relation `ρ(g) ∘ f = f ∘ σ(g)`;
   - the definition of the quotient representation, which gives compatibility of `ρ(g)` with the quotient map.

   The conclusion is the trace identity
   

$$
\operatorname{tr}_V(\rho(g))
   =
   \operatorname{tr}_W(\sigma(g))
   +
   \operatorname{tr}_{V/\operatorname{range}(f)}(\bar\rho(g)),
$$

   where `\bar\rho(g)` is the induced quotient endomorphism.

6. Applying the algebra map `K → L` to this trace identity and using additivity gives exactly
   

$$
\operatorname{algebraMap}_{K\to L}(\rho.\mathrm{character}(g))
   =
   \operatorname{algebraMap}_{K\to L}(\sigma.\mathrm{character}(g))
   +
   c(g).
$$

   Together with the already established character property of `c`, this completes the proof.
