---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/ConjTransposeEqOfPosDef.lean"
declarations: ["Formalism.DivisionValues.R0.gramMat_conjTranspose", "Formalism.DivisionValues.gram_determinant_quotient_metric"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "975b9fa700c233040426415e549bb0d3b198458aa59574720bbdd5d9b8c728ba", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 3, "verified": 2, "wrong": 0}
---

# Setting

The module is inside a noncomputable section. It uses the namespaces `Formalism.DivisionValues` and, for the first four declarations, `Formalism.DivisionValues.R0`. It opens `Module`, `NumberField`, and `IsDedekindDomain`, and opens the scoped namespaces `Matrix` and `ComplexOrder`.

Inside `Formalism.DivisionValues.R0`, the ambient variable is a type `K` in `Type` (universe 0) equipped with field and star-ring structures. The first four declarations use this ambient `K`, with additional assumptions stated locally. The first declaration also introduces a field `F` in `Type` (universe 0) and an index type `ι` in `Type` (universe 0) with finite type and decidable equality. The second declaration introduces arbitrary index types `m` and `n` in `Type` (universe 0). The third adds a number-field assumption on `K`. The fourth uses natural numbers `D` and `m`.

The fifth declaration lies outside `R0`, still in `Formalism.DivisionValues`; it has no ambient parameters of its own and proves a named proposition whose universal quantifiers include a number field `K` in `Type` (universe 0).

Notation used in the statements includes: `A⁻¹` for the matrix nonsingular inverse, `Aᴴ` for the conjugate transpose, `A.map f` for the entrywise application of a ring homomorphism to a matrix, `star` for the star operation, `⬝ᵥ` for the dot product of vectors, and `v0.embedding` for the complex embedding attached to an infinite place. The names `IsConjAt`, `quotGram`, `gramR`, `gram`, and `GramDeterminantQuotientMetric` are used as defined in the reference material.

## D1. `Formalism.DivisionValues.R0.map_inv_field`

Let `K` and `F` be fields, both in `Type` (universe 0). Let `f : K →+* F` be a ring homomorphism. Let `ι` be a type in `Type` (universe 0) with a finite-type instance and decidable equality, and let `A` be a square matrix over `K` indexed by `ι`. The theorem states

$$
A^{-1}\text{ mapped entrywise by }f \;=\; (A\text{ mapped entrywise by }f)^{-1}.
$$

Here the inverse on the left is the nonsingular inverse over `K`, and the inverse on the right is the nonsingular inverse over `F`.

Proof: The proof first records that the determinant of the entrywise-mapped matrix is the image under `f` of the determinant of `A`, using `RingHom.map_det`. It then splits on whether the determinant of `A` is a unit. If it is a unit, it proves the required equality by showing that the mapped inverse is an inverse of the mapped matrix: it uses multiplicativity of entrywise matrix mapping, the identity that the nonsingular inverse times the matrix is the identity, and preservation of the identity matrix by the ring homomorphism. If the determinant is not a unit, the mapped determinant is also not a unit. The proof then uses the formula for the nonsingular inverse when the determinant is not a unit on both sides, reducing both inverses to the zero matrix, and uses preservation of zero by the ring homomorphism.

## D2. `Formalism.DivisionValues.R0.conjTranspose_map`

Let `K` be a field with a star-ring structure. Let `σ : K →+* ℂ` be a ring homomorphism such that for every `a : K`,

$$
\sigma(\operatorname{star} a) = \overline{\sigma(a)}.
$$

Let `m` and `n` be arbitrary types in `Type` (universe 0), and let `A` be an `m × n` matrix over `K`. The theorem states

$$
(A^H)\text{ mapped entrywise by }\sigma
=
\bigl(A\text{ mapped entrywise by }\sigma\bigr)^H.
$$

Here the first conjugate transpose uses the star structure on `K`, while the second uses complex conjugation on `ℂ`.

Proof: The proof is entrywise. It unfolds the definitions of entrywise matrix map and conjugate transpose on both sides, applies the hypothesis `σ(star a) = conjugate(σ a)`, and then checks that the two sides are definitionally the same.

## D3. `Formalism.DivisionValues.R0.conjTranspose_eq_of_posDef`

Let `K` be a number field with a star-ring structure. Let `v0` be an infinite place of `K`, and assume `hv0 : IsConjAt v0`, meaning that for every `a : K`,

$$
v0.\mathrm{embedding}(\operatorname{star} a)
=
\overline{v0.\mathrm{embedding}(a)}.
$$

Let `n` be a natural number, let `H` be an `n × n` matrix over `K`, and assume that the entrywise embedding of `H` under `v0.embedding` is positive definite:

$$
(H\text{ mapped by }v0.\mathrm{embedding}) \text{ is positive definite}.
$$

The theorem concludes

$$
H^H = H.
$$

Thus `H` is Hermitian over `K` with respect to its star structure.

Proof: The proof applies D2, `conjTranspose_map`, to the matrix `H` with `σ = v0.embedding` and hypothesis `hv0`, obtaining

$$
H^H\text{ mapped by }v0.\mathrm{embedding}
=
(H\text{ mapped by }v0.\mathrm{embedding})^H.
$$

Since the embedded matrix is positive definite, it is Hermitian, so

$$
(H\text{ mapped by }v0.\mathrm{embedding})^H
=
H\text{ mapped by }v0.\mathrm{embedding}.
$$

Combining these gives that the two matrices `H^H` and `H` have the same image under `v0.embedding`. The proof finishes by applying the embedding injectivity entrywise.

## D4. `Formalism.DivisionValues.R0.gramMat_conjTranspose`

Let `K` be a field with a star-ring structure. Let `D` and `m` be natural numbers. Let `Γ` be a `D × D` matrix over `K` and assume

$$
\Gamma^H = \Gamma,
$$

so `Γ` is Hermitian. Let `e : Fin m → Fin D → K` be a family of `m` vectors in `K^D`. Define the `m × m` matrix `M` by

$$
M_{a b}
=
\operatorname{star}(e_a) \cdot \bigl(\Gamma \cdot e_b\bigr),
$$

where `star(e_a)` is taken entrywise and `·` is the dot product. The theorem states

$$
M^H = M.
$$

So the Gram-type matrix formed from `e` and the Hermitian matrix `Γ` is again Hermitian.

Proof: The proof checks the matrix equality entrywise. For fixed indices `i` and `j`, it must show that the `(i,j)` entry of `M^H`, namely the star of the `(j,i)` entry of `M`, equals the `(i,j)` entry of `M`. Expanding the dot product and matrix-vector product, the star of

$$
\operatorname{star}(e_j) \cdot (\Gamma \cdot e_i)
$$

is rewritten as

$$
\operatorname{star}(e_i) \cdot (\Gamma^H \cdot e_j),
$$

using the identities for star of a finite sum, star of a product, and double star, together with interchange of finite sums. The hypothesis `Γ^H = Γ` then replaces `Γ^H` by `Γ`, giving the required entry equality. Hence `M^H = M`.

## D5. `Formalism.DivisionValues.gram_determinant_quotient_metric`

The theorem has no explicit parameters. Its conclusion is exactly the proposition

$$
\texttt{Formalism.DivisionValues.GramDeterminantQuotientMetric}
$$

from the reference material. Thus the theorem asserts that the named quotient-metric Gram determinant statement holds.

Proof: The proof begins by introducing the data universally quantified in `GramDeterminantQuotientMetric`: a number field `K` with field, star-ring, and totally-complex structures; a subfield `K0`; the hypothesis `IsCMSub K0`; an infinite place `v0`; the hypothesis `IsConjAt v0`; natural numbers `n` and `D`; an `n × n` matrix `H` over `K`; the assumption that every entry of `H` lies in `K0`; the assumption that every embedded matrix `H.map v.embedding` is positive definite; a `D × n` matrix `P` over `K` whose `mulVec` map is surjective; a family `XQ` of `D × D` complex matrices; the hypothesis `IsQuotMetric P H XQ`; and a family `e : Fin D → Fin D → K`. The target is the conjunction of the two statements

$$
\operatorname{star}(\mathrm{gramR}(\mathrm{quotGram}(P,H),e))
=
\mathrm{gramR}(\mathrm{quotGram}(P,H),e)
$$

and

$$
v0.\mathrm{embedding}(\mathrm{gramR}(\mathrm{quotGram}(P,H),e))
=
(\mathrm{gram}(XQ,v0,e))_{\det}.
$$

The proof uses the following steps.

First, applying D3 to `v0`, `hv0`, `H`, and the positivity hypothesis at `v0` gives

$$
H^H = H.
$$

Let

$$
\Gamma = \mathrm{quotGram}(P,H).
$$

Using the definition of `quotGram` and the standard rules for conjugate transpose of products and inverses, together with `H^H = H`, the proof shows

$$
\Gamma^H = \Gamma.
$$

Thus `Γ` is Hermitian.

Next, the proof uses the second component of the hypothesis `IsQuotMetric P H XQ` at `v0`, together with D1, `map_inv_field`, applied to the outer inverse and to the inverse of `H`, and D2, `conjTranspose_map`, applied to `P` with `σ = v0.embedding` and hypothesis `hv0`. This yields

$$
\Gamma \text{ mapped by }v0.\mathrm{embedding}
=
((XQ(v0))^{-1})^H \cdot (XQ(v0))^{-1}.
$$

For the first conjunct, the proof applies D4, `gramMat_conjTranspose`, to `Γ`, the already-established Hermiticity `Γ^H = Γ`, and the family `e`. This shows that the matrix whose determinant defines `gramR(Γ,e)` is Hermitian. Therefore its determinant equals the determinant of its conjugate transpose, which is the star of its determinant. Hence

$$
\operatorname{star}(\mathrm{gramR}(\Gamma,e))
=
\mathrm{gramR}(\Gamma,e).
$$

For the second conjunct, the proof unfolds `gramR`, `gram`, and the underlying `gramPl`, `majAt`, `fcoord`, and `vecAt` definitions. It reduces the desired equality of determinants to an entrywise equality after applying `RingHom.map_det` to move `v0.embedding` inside the determinant. The key auxiliary identity used is that for any complex matrix `Y` and complex vectors `x` and `y`,

$$
\sum_i \operatorname{star}((Yx)_i)\,(Yy)_i
=
\sum_i \operatorname{star}(x_i)\,((Y^H Y)y)_i.
$$

This identity is proved by identifying both sides with dot products and using the standard identities for `star_mulVec`, `dotProduct_mulVec`, and `mulVec_mulVec`. The proof applies this identity with `Y = (XQ(v0))^{-1}`, `x = v0.embedding(e_a)`, and `y = v0.embedding(e_b)`. It then replaces

$$
((XQ(v0))^{-1})^H \cdot (XQ(v0))^{-1}
$$

by the embedded matrix `Γ.map v0.embedding`, using the equality established above. Finally, it expands the embedded dot product, uses the hypothesis `hv0` to commute the embedding with the star operation, and checks the resulting entries agree with those of `gram(XQ,v0,e)`. This gives

$$
v0.\mathrm{embedding}(\mathrm{gramR}(\Gamma,e))
=
(\mathrm{gram}(XQ,v0,e))_{\det}.
$$

Together these two conclusions prove `GramDeterminantQuotientMetric`. In the proof, the assumptions `IsCMSub K0`, the membership of all entries of `H` in `K0`, the surjectivity of `P.mulVec`, and the unit-determinant component of `IsQuotMetric` are introduced but are not used; the positivity hypothesis is used only at `v0`.
