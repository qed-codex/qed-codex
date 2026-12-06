---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/TensorBasis.lean"
declarations: ["Formalism.GradedWeylDivisibility.ldtensor_span_prod", "Formalism.GradedWeylDivisibility.ldtensor_glue_apply", "Formalism.GradedWeylDivisibility.ldtensor_glue_injective", "Formalism.GradedWeylDivisibility.ldtensor_prod_monomial", "Formalism.GradedWeylDivisibility.ldtensor_tprod_linInd", "Formalism.GradedWeylDivisibility.ldtensor_prod_linInd_field", "Formalism.GradedWeylDivisibility.tensor_power_basis"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "65be51c34edebc8f111f4eb7629438c15a56083f10b1badae592490ef1f37627", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 0, "verified": 7, "wrong": 4}
---

# Setting

The module is written in the namespace `Formalism.GradedWeylDivisibility`, inside a `noncomputable section`. It opens `MvPolynomial` and `PiTensorProduct`, opens the scoped notation `Pointwise`, and opens `Module`. All type parameters are universe-polymorphic (`Type*`); no type in this module is forced to lie specifically in `Type` rather than in an arbitrary universe.

Throughout, `MvPolynomial (Fin k × Fin n) K` denotes the polynomial ring over `K` in the variables indexed by pairs `(a,b)` with `a : Fin k` and `b : Fin n`. The notation `monomial m c` denotes the polynomial with the single exponent vector `m` and coefficient `c`. The notation `tprod K F` denotes the pure tensor in the tensor product of an `S`-indexed family of `K`-modules. The map `blockEmb K s` is the variable-renaming `K`-algebra homomorphism from the reference material, sending a variable `v` to the variable `(s,v)`.

A `section Field` supplies ambient variables: a field `K`, a finite type `S` with decidable equality, and natural numbers `k,n`. In statements below, `K` is explicit when it occurs in the statement; `S,k,n` are implicit. The first two declarations are outside this field section. The last declaration is outside it as well.

---

## D1. `Formalism.GradedWeylDivisibility.ldtensor_prod_mem_prod`

Let `R` and `A` be commutative semirings, let `A` be an `R`-algebra, and let `S` be a type. Let `T` be a finite set of elements of `S`. For each `s : S`, let `N s` be an `R`-submodule of `A`, and let `x s` be an element of `A`. Assume that for every `s ∈ T`, one has `x s ∈ N s`. Then

$$
\prod_{s\in T} x_s \in \prod_{s\in T} N_s,
$$

where the right-hand side is the finite product of submodules under the usual submodule multiplication inside `A`. The parameters `T`, `N`, `x`, and the hypothesis `hx : ∀ s ∈ T, x s ∈ N s` are explicit; `R,A,S` are implicit.

Proof: the proof is by induction on the finite set `T`. For the empty set, the product of the elements is `1`, and `1` lies in the unit submodule; this is obtained from the fact that the unit submodule is contained in itself. For an insertion `T = insert s T₀` with `s ∉ T₀`, the product splits as `x s * ∏_{t∈T₀} x_t`, and the product submodule splits as `N s * ∏_{t∈T₀} N_t`. The hypothesis gives `x s ∈ N s`, and the induction hypothesis gives the product over `T₀` in the corresponding product submodule. The conclusion follows from closure of submodule multiplication under multiplication of representatives.

---

## D2. `Formalism.GradedWeylDivisibility.ldtensor_span_prod`

Let `R` be a commutative ring, `K` a commutative ring, and let `K` be an `R`-algebra. Let `S` be a finite type, let `k,n` be natural numbers, and let `ι` assign a type `ι s` to each `s : S`. For each `s`, let

$$
b_s : \iota_s \to \mathrm{MvPolynomial}(\mathrm{Fin}\,k \times \mathrm{Fin}\,n, K)
$$

and let

$$
F_s \in \mathrm{MvPolynomial}(\mathrm{Fin}\,k \times \mathrm{Fin}\,n, K).
$$

Assume that for every `s : S`,

$$
F_s \in \operatorname{span}_R(\operatorname{range} b_s).
$$

Then

$$
\prod_{s:S} \mathrm{blockEmb}_{K,s}(F_s)
\in
\operatorname{span}_R
\left\{
\prod_{s:S} \mathrm{blockEmb}_{K,s}(b_s(i_s))
\;\middle|\;
i : \prod_{s:S} \iota_s
\right\}.
$$

Here the product over `S` is finite, and the span on the right is the `R`-submodule span inside the polynomial ring in variables `S × (Fin k × Fin n)`. The parameters `b`, `F`, and the hypothesis `hF` are explicit; `R,K,S,k,n,ι` are implicit.

Proof: for each `s`, since `F_s` lies in the `R`-span of the range of `b_s` and `blockEmb K s` is `R`-linear, the element `blockEmb K s (F_s)` lies in the `R`-span of the range of `blockEmb K s ∘ b_s`. Apply D1 to the finite set `S` with these spans as the submodules and with `blockEmb K s (F_s)` as the elements. This gives membership in the product of those spans. Rewriting that product of spans by the product-span identity expresses it as the span of all finite products of chosen elements from the ranges. Choosing, for each `s`, an index `i_s` representing the chosen element from the range of `b_s`, the product is exactly one of the displayed products. Hence the desired membership follows.

---

## D3. `Formalism.GradedWeylDivisibility.ldtensor_glue_apply`

This statement sits in the field section, but its type does not mention the field `K`. Let `S` be a finite type with decidable equality, let `k,n` be natural numbers, let

$$
\alpha : S \to (\mathrm{Fin}\,k \times \mathrm{Fin}\,n \to_0 \mathbb N),
$$

let `s : S`, and let `v : Fin k × Fin n`. For each `t : S`, regard `α t` as a finitely supported exponent function, and map it into exponent functions on `S × (Fin k × Fin n)` by sending `v` to `(t,v)`. Then

$$
\left(\sum_{t:S} (\alpha_t)\text{ mapped by } v \mapsto (t,v)\right)(s,v)
=
\alpha_s(v).
$$

The parameters `α,s,v` are explicit; `S,k,n` are implicit.

Proof: evaluate the finite sum pointwise. The sum over `t` reduces to the single term `t = s`, because for `t ≠ s`, the image of the map `v ↦ (t,v)` never has first coordinate `s`, so it vanishes at `(s,v)`. For `t = s`, evaluation of the mapped finitely supported function at `v` is exactly `α_s(v)`.

---

## D4. `Formalism.GradedWeylDivisibility.ldtensor_glue_injective`

Again this statement does not mention the field `K`. Let `S` be a finite type with decidable equality, and let `k,n` be natural numbers. The map

$$
\alpha \mapsto \sum_{t:S} (\alpha_t)\text{ mapped by } v \mapsto (t,v)
$$

from

$$
S \to (\mathrm{Fin}\,k \times \mathrm{Fin}\,n \to_0 \mathbb N)
$$

to

$$
S \times (\mathrm{Fin}\,k \times \mathrm{Fin}\,n) \to_0 \mathbb N
$$

is injective. There are no explicit term arguments; `S,k,n` are implicit.

Proof: suppose two families `α` and `β` have the same glued finitely supported function. For arbitrary `s : S` and `v : Fin k × Fin n`, evaluate both sides at `(s,v)`. By D3, the left side evaluates to `α_s(v)` and the right side to `β_s(v)`. Hence `α_s = β_s` for every `s`, so `α = β`.

---

## D5. `Formalism.GradedWeylDivisibility.ldtensor_prod_monomial`

Let `K` be a field, let `S` be a finite type with decidable equality, and let `k,n` be natural numbers. For

$$
\alpha : S \to (\mathrm{Fin}\,k \times \mathrm{Fin}\,n \to_0 \mathbb N),
$$

one has

$$
\prod_{s:S} \mathrm{blockEmb}_{K,s}\bigl(\mathrm{monomial}(\alpha_s,1)\bigr)
=
\mathrm{monomial}\left(
\sum_{t:S} (\alpha_t)\text{ mapped by } v \mapsto (t,v),
\,1
\right).
$$

The parameter `α` is explicit; `K` is explicit in the statement, while `S,k,n` are implicit.

Proof: `blockEmb K s` is a variable-renaming map, so it sends the monomial with exponent vector `α_s` and coefficient `1` to the monomial with exponent vector obtained by inserting the first coordinate `s`. The product of monomials is the monomial whose exponent vector is the sum of the exponent vectors, and whose coefficient is the product of the coefficients. Since all coefficients are `1`, the result is the displayed monomial with glued exponent vector.

---

## D6. `Formalism.GradedWeylDivisibility.ldtensor_psi`

Let `K` be a field, let `S` be a finite type with decidable equality, and let `k,n` be natural numbers. The definition gives a `K`-linear map

$$
\Psi :
\bigotimes_{s:S} \mathrm{MvPolynomial}(\mathrm{Fin}\,k \times \mathrm{Fin}\,n, K)
\longrightarrow
\mathrm{MvPolynomial}(S \times (\mathrm{Fin}\,k \times \mathrm{Fin}\,n), K).
$$

It is induced by the multilinear map which sends a family `(F_s)_{s:S}` to

$$
\prod_{s:S} \mathrm{blockEmb}_{K,s}(F_s).
$$

The parameter `K` is explicit; `S,k,n` are implicit. The definition is noncomputable.

---

## D7. `Formalism.GradedWeylDivisibility.ldtensor_psi_tprod`

With `K,S,k,n` as in D6, let

$$
F : S \to \mathrm{MvPolynomial}(\mathrm{Fin}\,k \times \mathrm{Fin}\,n, K).
$$

Then

$$
\Psi(\mathrm{tprod}_K(F))
=
\prod_{s:S} \mathrm{blockEmb}_{K,s}(F_s).
$$

The parameter `F` is explicit; `K` is explicit in the statement, while `S,k,n` are implicit.

Proof: unfold the definition of `ldtensor_psi`, apply the universal property of the tensor product to the pure tensor `tprod K F`, and simplify using the evaluation formula for the multilinear map built from `blockEmb`.

---

## D8. `Formalism.GradedWeylDivisibility.ldtensor_psi_injective`

With `K,S,k,n` as in D6, the map

$$
\Psi :
\bigotimes_{s:S} \mathrm{MvPolynomial}(\mathrm{Fin}\,k \times \mathrm{Fin}\,n, K)
\to
\mathrm{MvPolynomial}(S \times (\mathrm{Fin}\,k \times \mathrm{Fin}\,n), K)
$$

is injective. There are no explicit term arguments; `K` is explicit in the statement, while `S,k,n` are implicit.

Proof: take the basis of the tensor product obtained as the tensor product of the monomial bases of each factor. For a family of exponent vectors `α`, the corresponding basis vector is

$$
\mathrm{tprod}_K\bigl(s \mapsto \mathrm{monomial}(\alpha_s,1)\bigr).
$$

By D7 and D5, its image under `Ψ` is

$$
\mathrm{monomial}\left(
\sum_{t:S} (\alpha_t)\text{ mapped by } v \mapsto (t,v),
\,1
\right).
$$

By D4, the glue map `α ↦ ∑_t (α_t)` is injective. Since the monomials in the full polynomial ring form a basis and are therefore linearly independent, the image of this tensor-product basis under `Ψ` is linearly independent. A linear map whose image on a basis is linearly independent has trivial kernel, hence `Ψ` is injective.

---

## D9. `Formalism.GradedWeylDivisibility.ldtensor_tprod_linInd`

Let `K` be a field, `S` a finite type with decidable equality, `k,n` natural numbers, and `ι : S → Type`. For each `s : S`, let

$$
b_s : \iota_s \to \mathrm{MvPolynomial}(\mathrm{Fin}\,k \times \mathrm{Fin}\,n, K).
$$

Assume that for every `s : S`, the family `b_s` is linearly independent over `K`. Then the family

$$
i \in \prod_{s:S}\iota_s
\longmapsto
\mathrm{tprod}_K\bigl(s \mapsto b_s(i_s)\bigr)
$$

is linearly independent over `K` in the tensor product of the `S`-indexed family of polynomial rings. The parameters `b` and the hypothesis `hb` are explicit; `K` is explicit in the statement, while `S,k,n,ι` are implicit.

Proof: for each `s`, extend the linearly independent family `b_s` to a `K`-basis `E_s` of the polynomial ring. Define a map `p` from a dependent choice `i : ∏_s ι_s` to the dependent choice of basis elements `⟨b_s(i_s), …⟩` in the extended bases. This map `p` is injective because each `b_s` is injective, which follows from linear independence. The standard basis of the tensor product formed from the bases `E_s` is linearly independent; restricting it along the injective map `p` gives a linearly independent family of pure tensors. That family is exactly the displayed family of pure tensors.

---

## D10. `Formalism.GradedWeylDivisibility.ldtensor_prod_linInd_field`

Let `K` be a field, `S` a finite type with decidable equality, `k,n` natural numbers, and `ι : S → Type`. For each `s : S`, let

$$
b_s : \iota_s \to \mathrm{MvPolynomial}(\mathrm{Fin}\,k \times \mathrm{Fin}\,n, K).
$$

Assume that for every `s : S`, the family `b_s` is linearly independent over `K`. Then the family

$$
i \in \prod_{s:S}\iota_s
\longmapsto
\prod_{s:S} \mathrm{blockEmb}_{K,s}(b_s(i_s))
$$

is linearly independent over `K` in the polynomial ring in variables `S × (Fin k × Fin n)`. The parameters `b` and the hypothesis `hb` are explicit; `K` is explicit in the statement, while `S,k,n,ι` are implicit.

Proof: by D9, the family of pure tensors

$$
i \mapsto \mathrm{tprod}_K(s \mapsto b_s(i_s))
$$

is linearly independent. By D8, `ldtensor_psi` is injective, so its kernel is zero. A linear map with zero kernel sends linearly independent families to linearly independent families. Applying `ldtensor_psi` to the linearly independent family above and using D7 identifies the image with

$$
i \mapsto \prod_{s:S} \mathrm{blockEmb}_{K,s}(b_s(i_s)).
$$

Hence this family is linearly independent.

---

## D11. `Formalism.GradedWeylDivisibility.tensor_power_basis`

The theorem has no explicit term arguments. It proves the proposition `Formalism.GradedWeylDivisibility.TensorBasis` from the reference material. Unpacked, it asserts the following.

Let `R` be a commutative ring and a domain, let `K` be a field with an `R`-algebra structure, and assume that `K` is a fraction ring of `R`. Let `S` be a finite type with decidable equality, let `k,n` be natural numbers, and let `ι : S → Type`. For each `s : S`, let

$$
M_s \subseteq \mathrm{MvPolynomial}(\mathrm{Fin}\,k \times \mathrm{Fin}\,n, K)
$$

be an `R`-submodule, and let

$$
b_s : \iota_s \to \mathrm{MvPolynomial}(\mathrm{Fin}\,k \times \mathrm{Fin}\,n, K).
$$

Assume that for every `s : S`, the family `b_s` is linearly independent over `R`, and that

$$
\operatorname{span}_R(\operatorname{range} b_s) = M_s.
$$

Then:

1. The family

$$
i \in \prod_{s:S}\iota_s
\longmapsto
\prod_{s:S} \mathrm{blockEmb}_{K,s}(b_s(i_s))
$$

is linearly independent over `R`.

2. Its `R`-span is equal to the tensor product submodule

$$
\operatorname{tensorLat}(R,K,M),
$$

i.e. the `R`-submodule of the polynomial ring in variables `S × (Fin k × Fin n)` spanned by all products

$$
\prod_{s:S} \mathrm{blockEmb}_{K,s}(F_s)
$$

with `F_s ∈ M_s` for every `s`.

Proof: first, since `K` is a fraction ring of the domain `R`, `R`-linear independence of each `b_s` is equivalent to `K`-linear independence of `b_s`. Apply D10 to obtain `K`-linear independence of the product family. Convert this back to `R`-linear independence using the same fraction-ring equivalence. This proves the first conjunct.

For the span equality, prove the two inclusions. To show that the span of the product family is contained in `tensorLat`, note that every generator

$$
\prod_{s:S} \mathrm{blockEmb}_{K,s}(b_s(i_s))
$$

is one of the defining generators of `tensorLat`, because each `b_s(i_s)` lies in `M_s`; indeed `M_s` is the span of the range of `b_s`, so each `b_s(i_s)` belongs to `M_s`. Thus the span is contained in `tensorLat`.

Conversely, take a defining generator of `tensorLat`, namely

$$
\prod_{s:S} \mathrm{blockEmb}_{K,s}(F_s)
$$

with `F_s ∈ M_s`. Since `M_s = span_R(range b_s)`, each `F_s` lies in the `R`-span of the range of `b_s`. Apply D2 to conclude that the product lies in the `R`-span of the displayed product family. Hence `tensorLat` is contained in that span. Combining the two inclusions gives equality.
