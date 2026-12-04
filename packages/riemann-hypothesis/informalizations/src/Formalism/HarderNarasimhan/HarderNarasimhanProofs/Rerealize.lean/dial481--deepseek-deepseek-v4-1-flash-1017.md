---
module: "src/Formalism/HarderNarasimhan/HarderNarasimhanProofs/Rerealize.lean"
declarations: ["Formalism.HN.Rerealization.eq_of_eq", "Formalism.HN.Rerealization.inner_eq", "Formalism.HN.Rerealization.covol_rk_eq", "Formalism.HN.Rerealization.covol_eq_exp", "Formalism.HN.Rerealization.transfer", "Formalism.HN.lattice_rerealization"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3c9068faa567703927b3bc952dcc316df56efdadfc2ddaffa70a4c8b543fd639", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 6, "undecided": 0, "verified": 6, "wrong": 0}
---

# Setting

The module is a `noncomputable` section. It opens the namespaces `Module` and `NumberField`, and works inside the namespace `Formalism.HN`. The first five declarations lie in the subnamespace `Formalism.HN.Rerealization`; the last lies directly in `Formalism.HN`. No local notation is introduced.

For the declarations in `Formalism.HN.Rerealization`, the ambient variables are as follows. In the section `Lat`, `G` is an additive commutative group; `E` and `F` are finite-dimensional real inner-product spaces, each with a normed additive commutative group structure. All of `G,E,F` are universe-polymorphic. In the section `Abs`, `R` is a ring, `V` is an `R`-module, and `E` and `E₂` are finite-dimensional real inner-product spaces. These types are also universe-polymorphic. The theorem D4 uses a separate universe-polymorphic type `E'` with the same finite-dimensional real inner-product structure.

The final theorem is a closed theorem proving the proposition `Formalism.HN.Rerealize`; that proposition quantifies its types as `Type`, not as arbitrary universes. The module does not introduce any new notation beyond opening the above namespaces.

---

## D1. `Formalism.HN.Rerealization.eq_of_eq`

Let `G` be an additive commutative group, and let `E` and `F` be finite-dimensional real inner-product spaces. Let

$$
\alpha : G \to E,\qquad \beta : G \to F
$$

be additive homomorphisms, and assume

$$
\|\beta(g)\| = \|\alpha(g)\|
$$

for every `g : G`. For any `x y : G`, if `α x = α y`, then `β x = β y`.

Proof: consider `x - y`. Since `α` is additive and `α x = α y`, one has `α(x-y)=0`. The norm hypothesis gives `‖β(x-y)‖ = ‖α(x-y)‖ = 0`. Hence `β(x-y)=0`, and by additivity `β x = β y`.

---

## D2. `Formalism.HN.Rerealization.inner_eq`

Let `G`, `E`, `F`, `α`, `β`, and the norm-preservation hypothesis be as in D1. Then for every `x y : G`,

$$
\langle \beta x, \beta y \rangle_{\mathbb R}
=
\langle \alpha x, \alpha y \rangle_{\mathbb R}.
$$

Proof: apply the real polarization identity to both sides, expressing the inner product in terms of norms of sums and differences. Additivity of `α` and `β` rewrites the norms of `β(x+y)` and `β(x-y)` into the corresponding norms for `α`, and the hypothesis `‖β(g)‖ = ‖α(g)‖` makes the two polarization expressions equal.

---

## D3. `Formalism.HN.Rerealization.covol_rk_eq`

Let `G` be an additive commutative group, and let `E` and `F` be finite-dimensional real inner-product spaces. Let

$$
\alpha : G \to E,\qquad \beta : G \to F
$$

be additive homomorphisms satisfying `‖β(g)‖ = ‖α(g)‖` for all `g : G`. Let `H` be an additive subgroup of `G`. Let

$$
L_\alpha = (H.\mathrm{map}\,\alpha)_{\mathbb Z},\qquad
L_\beta = (H.\mathrm{map}\,\beta)_{\mathbb Z}
$$

be the integer submodules of `E` and `F` obtained from the images of `H` under `α` and `β`. Assume that `L_α` and `L_β` are discrete. Then

$$
\operatorname{covol}(L_\beta) = \operatorname{covol}(L_\alpha)
\quad\text{and}\quad
\operatorname{rk}(L_\beta) = \operatorname{rk}(L_\alpha).
$$

Proof: the proof uses two auxiliary private facts. First, for a fixed integer lattice, the determinant of the Gram matrix of the images of a basis is independent of the chosen integer basis; this follows by writing the change-of-basis matrix over `ℤ`, observing that its determinant is `±1`, and using the transformation rule for Gram determinants. Second, if two discrete integer lattices are related by a `ℤ`-linear equivalence preserving the ambient real inner product, then their covolumes are equal.

For the main proof, choose for each `y ∈ L_α` an element `g ∈ H` with `α(g)=y`, and define a map `τ : L_α → L_β` by `τ(y)=β(g)`. The choice is well-defined by D1. The map is additive. It preserves norms by the hypothesis `‖β(g)‖=‖α(g)‖`, hence is injective; it is surjective because every element of `L_β` has the form `β(g)` with `g ∈ H`. Thus `τ` is a `ℤ`-linear equivalence. By D2, it also preserves inner products. The auxiliary inner-product-preserving equivalence result gives equality of covolumes, and the finrank equality of `τ` gives equality of ranks.

---

## D4. `Formalism.HN.Rerealization.covol_eq_exp`

Let `E'` be a finite-dimensional real inner-product space, let `L` be an integer submodule of `E'`, and assume `L` is discrete. Then

$$
\operatorname{covol}(L)
=
\exp\bigl(-\operatorname{deg}(L)\bigr).
$$

Proof: by definition, `deg L = - log(covol L)`. The discreteness hypothesis supplies the positivity theorem for covolumes, so `covol L > 0`. Then

$$
\exp(-\deg L)
=
\exp(\log(\operatorname{covol} L))
=
\operatorname{covol} L.
$$

---

## D5. `Formalism.HN.Rerealization.transfer`

Let `R` be a ring, let `V` be an `R`-module, and let `E` and `E₂` be finite-dimensional real inner-product spaces. Let

$$
\rho : V \to E,\qquad \rho_2 : V \to E_2
$$

be additive homomorphisms satisfying

$$
\|\rho_2(x)\| = \|\rho(x)\|
$$

for every `x : V`. Let `L` be a submodule of `V`. Assume `IsLat ρ L` and `IsLat ρ₂ L`.

Then the following three assertions hold.

1. For every submodule `N ≤ L` of `V`,

$$
\operatorname{covol}(zl\,\rho_2\,N)=\operatorname{covol}(zl\,\rho\,N),
$$

$$
\operatorname{rk}(\rho_2,N)=\operatorname{rk}(\rho,N),
$$

$$
\operatorname{deg}(\rho_2,N)=\operatorname{deg}(\rho,N),
$$

and

$$
\operatorname{slope}(\rho_2,N)=\operatorname{slope}(\rho,N).
$$

2. For every submodule `N` of `V`,

$$
\operatorname{IsSat}(\rho_2,L,N)
\iff
\operatorname{IsSat}(\rho,L,N).
$$

3. For every submodule `N` of `V`, if `IsSat ρ L N`, then

$$
\operatorname{covol}\!\left(\operatorname{quot}(zl\,\rho_2\,L)(zl\,\rho_2\,N)\right)
=
\operatorname{covol}\!\left(\operatorname{quot}(zl\,\rho\,L)(zl\,\rho\,N)\right),
$$

and the corresponding integer-lattice slopes are equal:

$$
\operatorname{slope}\!\left(\operatorname{quot}(zl\,\rho_2\,L)(zl\,\rho_2\,N)\right)
=
\operatorname{slope}\!\left(\operatorname{quot}(zl\,\rho\,L)(zl\,\rho\,N)\right).
$$

Proof: first apply the basic saturation properties to `(ρ,L)` and to `(ρ₂,L)`. These supply the discreteness needed for submodules `N ≤ L` and also the quotient discreteness and rank/degree additivity for saturated submodules. For `N ≤ L`, apply D3 to the additive subgroup `N` with maps `ρ` and `ρ₂`; the norm hypothesis gives equality of covolumes and ranks. Equality of degrees follows from equality of covolumes and the definition of degree, and equality of slopes follows from equality of degrees and ranks.

For the saturation equivalence, use the characterization of saturation for a lattice: `N` is saturated in `L` exactly when `N ≤ L` and no strictly larger submodule `N' ≤ L` has the same rank. Since the ranks of `ρ` and `ρ₂` agree on all submodules of `L`, the two saturation conditions coincide.

For the quotient assertion, let `N` be saturated for `ρ`. By the previous equivalence it is also saturated for `ρ₂`. The quotient discreteness and the rank/degree additivity for quotients, together with the already established equality of ranks and degrees for `L` and `N`, give equality of quotient ranks and quotient degrees. D4 converts the equality of quotient degrees into equality of quotient covolumes, using the discreteness of the quotients. The equality of quotient slopes then follows from the equal quotient degrees and quotient ranks.

---

## D6. `Formalism.HN.lattice_rerealization`

The theorem has exactly the type

$$
\texttt{Formalism.HN.Rerealize},
$$

the proposition defined in the reference material. There are no additional hypotheses beyond those quantified in that proposition.

Proof: introduce the data of `Formalism.HN.Rerealize`: a number field `K`, vector spaces `V` and `V''` over `K` with compatible `𝓞_K`-module structures, a finite index type `ι` for a basis `b` of `V`, a finite index type `κ` for a basis `b''` of `V''`, Hermitian data `X` and `X''`, an injective `K`-linear map `ψ : V → V''`, the determinant-unit assumptions, and the pointwise equality of the norm functions `normAt` under `ψ`. Let `A` be a finitely generated `𝓞_K`-submodule of `V`.

Define an additive map

$$
\rho_2 : V \to \mathbb R\text{-Euclidean space},
\qquad
\rho_2(x)=\operatorname{realize}(b'',X'')(\psi x).
$$

Using the squared-norm formula for `realize` and the assumed equality of all `normAt` values under `ψ`, one obtains

$$
\|\rho_2(x)\| = \|\operatorname{realize}(b,X)(x)\|
$$

for every `x`.

For every `𝓞_K`-submodule `N` of `V`, the integer lattice `zl` associated to the image of `N` under `ψ` is the same as the integer lattice associated to `N` under `ρ₂`. This follows from the membership description of `zl`: an ambient point belongs to `zl ρ N` exactly when it is the image under `ρ` of some element of `N`.

Because `ψ` is injective, the map `N ↦ N.\mathrm{map}(\psi)` is an order embedding on submodules. On submodules of `A`, its image is exactly the collection of submodules of `A.\mathrm{map}(\psi)`; it preserves the bottom submodule and preserves equality with the top submodule `A`. It also preserves the quantity `rkK`, since it sends the `K`-span of `N` isomorphically onto the `K`-span of its image, and finrank is invariant under an injective linear map.

The place-lattice structure theorem gives `IsLat` for `A` under `realize(b,X)` and for `A.\mathrm{map}(\psi)` under `realize(b'',X'')`. Therefore `IsLat` also holds for `ρ₂` on `A`: injectivity follows from injectivity of `ψ` together with the corresponding injectivity for the image lattice, and discreteness follows from the identification of the associated integer lattices.

Now apply the transfer theorem D5 to the two realizations and to the map `ρ₂`. It gives, for every `N ≤ A`, equality of covolumes, ranks, degrees, and slopes; it gives equivalence of the saturation conditions; and it gives equality of quotient covolumes and quotient slopes for saturated submodules.

Using the identification of integer lattices and the equality of `rkK` under `ψ`, the proof derives equality of `ht`, `size`, `slope`, and `sizeQ` for corresponding submodules. The required equalities for `A` itself are then obtained as follows:

- `ht` is equal because its defining formula uses only `nPl`, `rkK`, the discriminant, and the covolume of the associated integer lattice.
- `size` is equal because it is a power of `ht` and `rkK`.
- `slope` is equal by D5.
- `muMax` is equal by comparing the defining sets of slopes of nonzero submodules `N ≤ A` with the corresponding set for the image submodule; the bijection `N ↦ N.\mathrm{map}(\psi)` preserves slopes and nonzero-ness.
- `muMin` is equal by comparing the defining sets of slopes of quotients by saturated proper submodules; the saturation equivalence and quotient-slope equality from D5 identify the two sets.
- `leastSize` is equal by comparing the defining sets of sizes of nonzero submodules.
- `largestSize` is equal by comparing the defining sets of `sizeQ` values for saturated proper submodules.

Thus all seven equalities required by `Formalism.HN.Rerealize` hold.
