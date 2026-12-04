---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/DegSupermod.lean"
declarations: ["Formalism.HN.degSupermod_of", "Formalism.HN.degree_supermodular"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b02149f219ceba1411f1282575238fb9ba9523b9f322d2bb0bd337da3e27b8a3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 4, "verified": 2, "wrong": 0}
---

# Setting

The module is a `noncomputable section` in the namespace `Formalism.HN`, with `Module` and `Submodule` opened. No new notation is introduced.

The first four declarations lie in a section whose ambient variables are universe-polymorphic types `R`, `V`, `E`, with assumptions that `R` is a ring, `V` is an additive commutative group and an `R`-module, `E` is a normed additive commutative group, and `E` is a real inner-product space. There is also an additive homomorphism `ρ : V →+ E`. In the statements of D1–D4, `ρ` is an explicit parameter, while `R`, `V`, `E` and the typeclass assumptions are implicit. The inner-product assumption is present in the surrounding section but is not needed for the statements of D1–D4; those statements use only the ring, module, additive-group, and normed-group structures on the relevant types. All types `R`, `V`, `E` are arbitrary universe types, not fixed to lie in one universe.

D5 and D6 are universe-polymorphic theorems outside that section. They use the reference propositions `Formalism.HN.DegSupermodZ` and `Formalism.HN.DegSupermod`. All declarations in this module are theorems; there are no new definitions, structures, or instances.

---

## D1. `Formalism.HN.degSupermod_mem_zl`

Let `R`, `V`, `E` be as above, let `ρ : V →+ E` be an additive homomorphism, let `N` be an `R`-submodule of `V`, and let `y ∈ E`. The theorem states

$$
y \in \mathrm{zl}(\rho,N)
\quad\Longleftrightarrow\quad
\exists x \in N,\ \rho(x)=y.
$$

The parameters `ρ`, `N`, and `y` are explicit. The proof is immediate from the definition of `Formalism.HN.zl`: the two sides are definitionally equal, so the proof is reflexivity of the biconditional.

---

## D2. `Formalism.HN.degSupermod_zl_mono`

With the same ambient assumptions, let `A` and `B` be `R`-submodules of `V`, and assume `A ≤ B`. Then

$$
\mathrm{zl}(\rho,A) \le \mathrm{zl}(\rho,B)
$$

as ℤ-submodules of `E`. Here `A` and `B` are implicit parameters, and the hypothesis `A ≤ B` is explicit.

The proof takes an element `y` of `zl(ρ,A)`, uses D1 to write `y = ρ(x)` for some `x ∈ A`, uses `A ≤ B` to get `x ∈ B`, and then uses D1 again for `B` to conclude `y ∈ zl(ρ,B)`.

---

## D3. `Formalism.HN.degSupermod_zl_sup`

With the same ambient assumptions, for `R`-submodules `A` and `B` of `V`,

$$
\mathrm{zl}(\rho,A \sqcup B)
=
\mathrm{zl}(\rho,A) \sqcup \mathrm{zl}(\rho,B).
$$

The supremum on the left is taken in the lattice of `R`-submodules of `V`; the supremum on the right is taken in the lattice of ℤ-submodules of `E`. The parameters `A` and `B` are explicit.

The proof unfolds `Formalism.HN.zl` and uses that passing to underlying additive subgroups commutes with suprema, that the image of an additive subgroup under the additive homomorphism `ρ` commutes with suprema, and that conversion from additive subgroups to ℤ-submodules preserves suprema. Equivalently, the equality can be checked elementwise.

---

## D4. `Formalism.HN.degSupermod_zl_inf`

With the same ambient assumptions, let `L`, `A`, and `B` be `R`-submodules of `V`. Assume:

1. `ρ` is injective on the underlying set of `L`;
2. `A ≤ L`;
3. `B ≤ L`.

Then

$$
\mathrm{zl}(\rho,A \sqcap B)
=
\mathrm{zl}(\rho,A) \sqcap \mathrm{zl}(\rho,B).
$$

The parameters `L`, `A`, and `B` are implicit; the three hypotheses are explicit.

The proof is by antisymmetry. The inclusion

$$
\mathrm{zl}(\rho,A \sqcap B)
\le
\mathrm{zl}(\rho,A) \sqcap \mathrm{zl}(\rho,B)
$$

follows from D2 applied to `A ⊓ B ≤ A` and `A ⊓ B ≤ B`. For the reverse inclusion, take `y` in both `zl(ρ,A)` and `zl(ρ,B)`. By D1, write `y = ρ(a)` with `a ∈ A` and `y = ρ(b)` with `b ∈ B`. Since `A ≤ L` and `B ≤ L`, both `a` and `b` lie in `L`, and injectivity of `ρ` on `L` gives `a = b`. Hence `y = ρ(a)` with `a ∈ A ⊓ B`, so `y ∈ zl(ρ,A ⊓ B)`.

---

## D5. `Formalism.HN.degSupermod_of`

For universes `u`, `v`, and `w`, the theorem has one explicit hypothesis:

$$
h : \texttt{Formalism.HN.DegSupermodZ}.\{w\}.
$$

Its conclusion is

$$
\texttt{Formalism.HN.DegSupermod}.\{u,v,w\}.
$$

Thus, if the integer-lattice supermodularity proposition `Formalism.HN.DegSupermodZ` holds for real inner-product spaces in universe `w`, then the lattice supermodularity proposition `Formalism.HN.DegSupermod` holds for rings in universe `u`, modules in universe `v`, and real inner-product spaces in universe `w`.

The proof unfolds `Formalism.HN.DegSupermod`. It introduces arbitrary `R`, `V`, `E`, an additive homomorphism `ρ`, submodules `L`, `A`, `B`, and the hypotheses that `L` is a lattice (`Formalism.HN.IsLat ρ L`), `A ≤ L`, and `B ≤ L`. From `Formalism.HN.IsLat ρ L` one obtains both injectivity of `ρ` on `L` and discreteness of `zl(ρ,L)`; the discreteness hypothesis is used as an instance for the integer-lattice theorem `h`.

D2 is applied to the inequalities `A ≤ L` and `B ≤ L` to obtain

$$
\mathrm{zl}(\rho,A) \le \mathrm{zl}(\rho,L),
\qquad
\mathrm{zl}(\rho,B) \le \mathrm{zl}(\rho,L).
$$

Then `h` is applied to the integer submodules `zl(ρ,L)`, `zl(ρ,A)`, and `zl(ρ,B)`, using the discreteness of `zl(ρ,L)` and the two inequalities just obtained. This gives the rank equality and degree inequality for the ℤ-submodules `zl(ρ,A)` and `zl(ρ,B)` inside `zl(ρ,L)`.

Finally, D3 rewrites

$$
\mathrm{zl}(\rho,A) \sqcup \mathrm{zl}(\rho,B)
=
\mathrm{zl}(\rho,A \sqcup B),
$$

and D4, using injectivity of `ρ` on `L` together with `A ≤ L` and `B ≤ L`, rewrites

$$
\mathrm{zl}(\rho,A) \sqcap \mathrm{zl}(\rho,B)
=
\mathrm{zl}(\rho,A \sqcap B).
$$

The resulting statement is exactly the rank equality and degree supermodularity required by `Formalism.HN.DegSupermod`, since `Formalism.HN.rk` and `Formalism.HN.deg` are defined by applying `Formalism.F.rk` and `Formalism.F.deg` to `Formalism.HN.zl`.

---

## D6. `Formalism.HN.degree_supermodular`

For arbitrary universe parameters, the theorem states

$$
\texttt{Formalism.HN.DegSupermod}.
$$

The proof applies D5 to the reference theorem `Formalism.HN.degree_supermodular_integral`, which has type `Formalism.HN.DegSupermodZ`. Since D5 is universe-polymorphic and turns `Formalism.HN.DegSupermodZ` into `Formalism.HN.DegSupermod`, this yields the stated supermodularity theorem.
