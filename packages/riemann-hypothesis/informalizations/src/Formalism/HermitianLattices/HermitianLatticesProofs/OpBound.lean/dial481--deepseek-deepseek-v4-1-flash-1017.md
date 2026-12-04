---
module: "src/Formalism/HermitianLattices/HermitianLatticesProofs/OpBound.lean"
declarations: ["Formalism.HermitianLatticesTheory.opBound_normSq", "Formalism.HermitianLatticesTheory.opBound"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f08d7aa3441747656d2b161a0adf9d6018d1efbdf0b02aaea38cee342322691f", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 5, "verified": 2, "wrong": 0}
---

# Setting

The module lies in the namespace `Formalism.HermitianLatticesTheory`. It is a noncomputable section and opens the namespaces `NumberField` and `Matrix`. It introduces no new definitions; it contains seven theorems.

The source has an ambient section with universe-polymorphic types `K`, `V`, and `ι`. The ambient assumptions are: `K` is a field, a number field, and a star ring; `V` is an additive commutative group and a `K`-module; `ι` is finite and has decidable equality. A given theorem includes only those ambient assumptions that occur in its final statement; each section below lists the assumptions that actually occur there. The theorems D1–D6 are universe-polymorphic in their type parameters. The theorem D7 is outside that ambient section and has no parameters; the proposition it proves quantifies its types in `Type 0`, not in arbitrary universes.

Notation used below includes: `InfinitePlace K` for the infinite places of `K`; `Matrix ι ι ℂ` for complex square matrices; `cnorm` for the complex-vector norm from the reference material; `fcoord`, `vecAt`, `matAt`, and `realize` for the reference definitions; matrix inverse; matrix–vector multiplication; the identity matrix; complex norm; Euclidean norm; and finite sums.

---

## D1. `Formalism.HermitianLatticesTheory.opBound_cnorm_nonneg` (theorem)

Let `ι` be a type in an arbitrary universe with a finite-type assumption, and let `u` be a function from `ι` to `ℂ`. Then

$$
0 \le \operatorname{cnorm}(u).
$$

The proof is immediate from the definition of `cnorm` as a real square root and the theorem `Real.sqrt_nonneg`, which says every real square root is nonnegative.

---

## D2. `Formalism.HermitianLatticesTheory.opBound_cnorm_sq` (theorem)

Let `ι` be a type in an arbitrary universe with a finite-type assumption, and let `u` be a function from `ι` to `ℂ`. Then

$$
\operatorname{cnorm}(u)^2
=
\sum_{i\in\iota} \|u_i\|^2.
$$

The proof uses `Real.sq_sqrt`. The radicand is the finite sum of the nonnegative terms $\|u_i\|^2$; nonnegativity is obtained from `Finset.sum_nonneg` and positivity of squared norms.

---

## D3. `Formalism.HermitianLatticesTheory.opBound_normSq` (theorem)

Let `K`, `V`, and `ι` be universe-polymorphic types. Assume `K` is a field, a number field, and a star ring; `V` is an additive commutative group and a `K`-module; and `ι` is finite and has decidable equality. Let `b` be a `K`-basis of `V` indexed by `ι`, let `X` assign to each infinite place of `K` a complex `ι`-by-`ι` matrix, and let `z` be an element of `V`. Then

$$
\|\operatorname{realize}(b,X,z)\|^2
=
\sum_{v\in \operatorname{InfinitePlace} K}
\operatorname{cnorm}\bigl(\operatorname{fcoord}(b,X,v,z)\bigr)^2.
$$

The norm on the left is the Euclidean norm on the real Euclidean space indexed by
$\operatorname{InfinitePlace} K \times \iota \times \mathrm{Fin}(2)$.

The proof expands the squared Euclidean norm as a sum of squared coordinates over the product index. The sum is split first over infinite places and then over `ι`. For each infinite place `v` and index `i`, the two coordinates indexed by `Fin 2` are the real and imaginary parts of the `i`-th component of `fcoord(b,X,v,z)`, so their squared norms sum to the squared complex norm of that component. Summing over `i` and applying D2 gives the squared `cnorm` at each `v`; summing over `v` gives the stated equality. The proof uses D2, `EuclideanSpace.norm_sq_eq`, `Fintype.sum_prod_type`, `Fin.sum_univ_two`, and the relation between complex norm squares and real/imaginary parts.

---

## D4. `Formalism.HermitianLatticesTheory.opBound_vecAt_sub` (theorem)

Let `K` be a field; let `V` be an additive commutative group and a `K`-module; let `ι` be any type in an arbitrary universe. Let `b` be a `K`-basis of `V` indexed by `ι`, let `v` be an infinite place of `K`, and let `x` and `y` be elements of `V`. Then

$$
\operatorname{vecAt}(b,v,x-y)
=
\operatorname{vecAt}(b,v,x)-\operatorname{vecAt}(b,v,y).
$$

Both sides are functions from `ι` to `ℂ`; subtraction on the right is pointwise.

The proof applies function extensionality. For each index `i`, it uses additivity of the basis representation and the fact that the embedding associated to `v` respects subtraction.

---

## D5. `Formalism.HermitianLatticesTheory.opBound_vecAt_map` (theorem)

Let `K` be a field; let `V` be an additive commutative group and a `K`-module; let `ι` be finite and have decidable equality. Let `b` be a `K`-basis of `V` indexed by `ι`, let `v` be an infinite place of `K`, let `g` be a `K`-linear endomorphism of `V`, and let `y` be an element of `V`. Then

$$
\operatorname{vecAt}(b,v,g y)
=
\operatorname{matAt}(b,v,g)\cdot \operatorname{vecAt}(b,v,y),
$$

where the dot denotes matrix–vector multiplication.

The proof applies function extensionality. For each index `i`, it uses the matrix representation of `g` in the basis `b` and the fact that applying the embedding associated to `v` to the resulting finite sum commutes with sums and products. The proof uses `LinearMap.toMatrix_mulVec_repr` and `RingHom.map_mulVec`.

---

## D6. `Formalism.HermitianLatticesTheory.opBound_fcoord` (theorem)

Let `K` be a field; let `V` be an additive commutative group and a `K`-module; let `ι` be finite and have decidable equality. Let `b` be a `K`-basis of `V` indexed by `ι`, let `X` assign to each infinite place of `K` a complex `ι`-by-`ι` matrix, let `v` be an infinite place of `K`, let `g` be a `K`-linear endomorphism of `V`, and let `y` be an element of `V`. Then

$$
\operatorname{fcoord}(b,X,v,g y-y)
=
(X_v)^{-1}\cdot \bigl((\operatorname{matAt}(b,v,g)-I)\cdot \operatorname{vecAt}(b,v,y)\bigr),
$$

where $X_v$ denotes $X(v)$, $I$ is the identity matrix, and the dots denote matrix–vector multiplication.

The proof starts from the definition of `fcoord`, applies D4 to rewrite the `vecAt` of $g y-y$, and then applies D5 to rewrite the `vecAt` of $g y$. Matrix–vector multiplication distributes over subtraction, and multiplication by the identity matrix is the identity. This yields the stated formula. The proof uses D4, D5, `Matrix.sub_mulVec`, and `Matrix.one_mulVec`.

---

## D7. `Formalism.HermitianLatticesTheory.opBound` (theorem)

The theorem asserts the proposition `OpBound`. This proposition quantifies types `K`, `V`, and `ι` in `Type 0`. The assumptions are: `K` is a field, a number field, and a star ring; `V` is an additive commutative group and a `K`-module; and `ι` is finite and has decidable equality. For every `K`-basis `b` of `V` indexed by `ι`, every assignment `X` of a complex `ι`-by-`ι` matrix to each infinite place of `K`, every `K`-linear endomorphism `g` of `V`, and every real number `δ`, if

1. $0\le \delta$, and
2. for every infinite place `v` of `K`, the condition `OpBoundAt b X v g δ` holds,

then for every `y` in `V`,

$$
\|\operatorname{realize}(b,X,g y-y)\|
\le
\delta\,\|\operatorname{realize}(b,X,y)\|.
$$

The norm is the Euclidean norm on the real Euclidean space indexed by
$\operatorname{InfinitePlace} K \times \iota \times \mathrm{Fin}(2)$.

The condition `OpBoundAt b X v g δ` means: for every function $u$ from `ι` to `ℂ`,

$$
\operatorname{cnorm}\Bigl((X_v)^{-1}\cdot\bigl((\operatorname{matAt}(b,v,g)-I)\cdot u\bigr)\Bigr)
\le
\delta\,
\operatorname{cnorm}\Bigl((X_v)^{-1}\cdot u\Bigr),
$$

where $X_v$ is $X(v)$, $I$ is the identity matrix, and multiplication is matrix–vector multiplication.

The proof introduces all variables and hypotheses. Let $h_\delta$ be the hypothesis $0\le \delta$, and let $h_O$ be the hypothesis that `OpBoundAt b X v g δ` holds for every infinite place `v`. Fix `y` in `V`. For each infinite place `v`, apply $h_O(v)$ to the vector `vecAt(b,v,y)`. Using D6, the left-hand side of the resulting inequality becomes `cnorm(fcoord(b,X,v,g y-y))`, and the right-hand side becomes $\delta$ times `cnorm(fcoord(b,X,v,y))`. Thus

$$
\operatorname{cnorm}\bigl(\operatorname{fcoord}(b,X,v,g y-y)\bigr)
\le
\delta\,
\operatorname{cnorm}\bigl(\operatorname{fcoord}(b,X,v,y)\bigr)
$$

for every `v`.

Next, square this inequality. Since `cnorm` is nonnegative by D1, squaring preserves the inequality, giving

$$
\operatorname{cnorm}\bigl(\operatorname{fcoord}(b,X,v,g y-y)\bigr)^2
\le
\delta^2\,
\operatorname{cnorm}\bigl(\operatorname{fcoord}(b,X,v,y)\bigr)^2.
$$

Summing over all infinite places and applying D3 to both sides gives

$$
\|\operatorname{realize}(b,X,g y-y)\|^2
\le
\bigl(\delta\,\|\operatorname{realize}(b,X,y)\|\bigr)^2.
$$

Both sides are nonnegative: the left is a norm square, and the right is nonnegative because $\delta\ge 0$ and the norm is nonnegative. The monotonicity of squaring on nonnegative reals then yields the desired unsquared inequality

$$
\|\operatorname{realize}(b,X,g y-y)\|
\le
\delta\,\|\operatorname{realize}(b,X,y)\|.
$$

The proof uses D6 to rewrite `fcoord` of $g y-y$, the `OpBoundAt` hypothesis at each infinite place, D3 to identify squared Euclidean norms with sums of squared `cnorm`s, D1 for nonnegativity, and monotonicity of squaring on nonnegative reals to remove the squares. D2 is used inside D3, and D4 and D5 are used inside D6.
