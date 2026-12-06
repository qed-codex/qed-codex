---
module: "src/Formalism/GradedWeylDivisibility/FockSpaceTableaux/LBidetMinor.lean"
declarations: ["Formalism.GradedWeylDivisibility.initW", "Formalism.GradedWeylDivisibility.sum_single_castLE", "Formalism.GradedWeylDivisibility.initMinor_isWeightedHomogeneous", "Formalism.GradedWeylDivisibility.algHom_det_of", "Formalism.GradedWeylDivisibility.colAddGen_X", "Formalism.GradedWeylDivisibility.initMinor_invariant", "Formalism.GradedWeylDivisibility.initMinor_mem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "de29e4fa68a05bb2bd376948e621dfe264116e6fdee034ee94bf340a5ed8cb39", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 7, "undecided": 0, "verified": 7, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.GradedWeylDivisibility`, opens `MvPolynomial`, and is enclosed in a `noncomputable section`; all declarations below are therefore made in noncomputable mode. Polynomial rings are multivariate polynomial rings over a commutative ring, with variables indexed by the indicated type. The symbol `X` denotes a polynomial variable. `Fin n` denotes the type of natural numbers less than `n`, ordered by natural value. `Option E` is the type obtained by adding one new index `none` to `E`, with old indices embedded as `some`. The map `rename some` is the algebra homomorphism induced by the embedding `E → Option E`.

Whenever a declaration has `R : Type*` or `A, B : Type*`, the type is universe-polymorphic and is not restricted to lie in `Type`. A hypothesis written as `[CommRing R]` means that `R` is a commutative ring. The same convention applies to `A` and `B` in D4.

## D1. `Formalism.GradedWeylDivisibility.initW`

Definition. For natural numbers `n` and `s`, `initW n s` is the function from `Fin n` to `ℕ` sending an element `t` to `1` if `t.val < s`, and to `0` otherwise. Both parameters `n` and `s` are explicit. There are no additional assumptions and no ring parameter.

## D2. `Formalism.GradedWeylDivisibility.sum_single_castLE`

Theorem. Let `n` and `s` be natural numbers, with an explicit hypothesis `hs : s ≤ n`. For each `q : Fin s`, let `e_q` be the function `Fin n → ℕ` that is `1` at the element `Fin.castLE hs q` of `Fin n` (the element with the same natural value as `q`) and is `0` at every other element. Then

$$
\sum_{q:\mathrm{Fin}\,s} e_q = \mathrm{initW}\, n\, s
$$

as functions `Fin n → ℕ`. Equivalently, for every `t : Fin n`, the sum is `1` if `t.val < s`, and `0` otherwise. The parameters `n` and `s` are implicit; `hs` is explicit.

Proof. Extensionality reduces the equality to pointwise evaluation at `t : Fin n`. One rewrites the sum of functions as the sum of their values and unfolds `initW`. If `t.val < s`, the sum has a unique nonzero term, indexed by the element of `Fin s` with value `t.val`; its index casts to `t`, and the corresponding single-function value is `1`. All other terms vanish because their index is different. If instead `t.val ≥ s`, no element of `Fin s` can cast to `t`, so every summand vanishes. The proof uses the standard sum-evaluation lemmas for sums over `Finset.univ`, the evaluation rule for `Pi.single`, and injectivity/discreteness of `Fin` indices.

## D3. `Formalism.GradedWeylDivisibility.initMinor_isWeightedHomogeneous`

Theorem. Let `R` be a commutative ring in an arbitrary universe, let `r`, `n`, and `s` be natural numbers, let `I : Fin s → Fin r`, and let `hs : s ≤ n`. Then the initial minor `initMinor R I hs` is weighted homogeneous with respect to the column weight `colW r n` and the degree vector `initW n s`:

$$
\mathrm{IsWeightedHomogeneous}\,(\mathrm{colW}\, r\, n)\,(\mathrm{initMinor}\,R\,I\,hs)\,(\mathrm{initW}\,n\,s).
$$

The parameters `R`, `r`, `n`, `s` are implicit; `I` and `hs` are explicit. No injectivity assumption on `I` is required.

Proof. The goal is first converted to membership in the weighted homogeneous submodule. Then `initMinor` is unfolded as the determinant of the `s × s` matrix whose `(p,q)`-entry is the variable indexed by `(I p, Fin.castLE hs q)`. Using the permutation expansion of the determinant, the determinant becomes a sum over permutations `σ` of `Fin s` of the sign of `σ` times the product over `q` of the variables indexed by `(I (σ q), Fin.castLE hs q)`. The weighted homogeneous submodule is closed under sums, unit scalar multiples, and integer multiples, so it suffices to show each such product is weighted homogeneous. Each individual variable is weighted homogeneous by `isWeightedHomogeneous_X`, and products of weighted homogeneous elements are weighted homogeneous by `IsWeightedHomogeneous.prod`. The degree of the product is the sum over `q` of the single-column weight at column `Fin.castLE hs q`. By D2, `sum_single_castLE hs`, this sum is exactly `initW n s`. Hence the determinant is weighted homogeneous with the claimed degree.

## D4. `Formalism.GradedWeylDivisibility.algHom_det_of`

Theorem. Let `R`, `A`, and `B` be commutative rings in arbitrary universes, with `A` and `B` equipped with `R`-algebra structures. Let `φ : A →ₐ[R] B` be an `R`-algebra homomorphism. For every natural number `s` and every function `M : Fin s → Fin s → A`, one has

$$
φ\bigl((\mathrm{Matrix.of}\,M).\det\bigr)
=
(\mathrm{Matrix.of}\,(p,q \mapsto φ(M_{p,q}))).\det .
$$

In words: applying `φ` to the determinant of the `s × s` matrix with entries `M p q` equals the determinant of the entrywise `φ`-image matrix. The parameters `R`, `A`, `B` are implicit, as are the ring and algebra structures; `φ` is explicit, `s` is implicit, and `M` is explicit.

Proof. The proof rewrites the left side using `AlgHom.map_det`, which says that an algebra homomorphism commutes with determinants. The resulting matrix is exactly the entrywise image matrix, so the equality is immediate by definitional unfolding.

## D5. `Formalism.GradedWeylDivisibility.colAddGen_X`

Theorem. Let `R` be a commutative ring in an arbitrary universe, let `r` and `n` be natural numbers, let `l, j : Fin n`, and let `v : Fin r × Fin n`. Then the algebra homomorphism `colAddGen R l j` sends the polynomial variable `X v` to the polynomial

$$
X_{\mathrm{some}(v)}
+
X_{\mathrm{none}}\cdot X_{\mathrm{some}(v.1,l)}
$$

if the second coordinate of `v` equals `j`, and to

$$
X_{\mathrm{some}(v)}
$$

otherwise. Here the variables on the right lie in the polynomial ring indexed by `Option (Fin r × Fin n)`. The parameter `R` is implicit, as are `r` and `n`; `l`, `j`, and `v` are explicit.

Proof. This is a direct computation from the defining formula of `colAddGen` and the evaluation rule `aeval_X` for algebra homomorphisms defined by sending variables to prescribed polynomials.

## D6. `Formalism.GradedWeylDivisibility.initMinor_invariant`

Theorem. Let `R` be a commutative ring in an arbitrary universe, let `r`, `n`, and `s` be natural numbers, let `I : Fin s → Fin r`, let `hs : s ≤ n`, let `l, j : Fin n`, and let `hlj : l < j`. Then

$$
\mathrm{colAddGen}\,R\,l\,j\,(\mathrm{initMinor}\,R\,I\,hs)
=
\mathrm{rename}\,\mathrm{some}\,(\mathrm{initMinor}\,R\,I\,hs).
$$

Thus the initial minor is invariant under the column-addition operation `colAddGen R l j`, up to the canonical embedding of indices into `Option (Fin r × Fin n)`. The parameters `R`, `r`, `n`, `s` are implicit; `I`, `hs`, `l`, `j`, and `hlj` are explicit.

Proof. The proof unfolds `initMinor` as a determinant and applies D4, `algHom_det_of`, twice: once to move `colAddGen R l j` inside the determinant and once to move `rename some` inside. The entries are then simplified using D5, `colAddGen_X`, and the variable rule for `rename`.

If `j.val < s`, then `j` occurs as a column index of the `s × s` minor, namely the element of `Fin s` with value `j.val`. Since `l < j`, also `l.val < s`, so `l` occurs as another column index. For every entry in column `j`, D5 says that `colAddGen` adds `X_none` times the corresponding entry in column `l` to the renamed entry; all other columns are unchanged. Therefore the resulting matrix is obtained from the renamed matrix by adding `X_none` times column `l` to column `j`. Since the two columns are distinct, the determinant is unchanged by the standard column-addition determinant lemma `Matrix.det_updateCol_add_smul_self`.

If `j.val ≥ s`, then no column index of the minor casts to `j`. Hence D5 leaves every entry unchanged, so the two matrices are equal entrywise, and their determinants are equal. This proves the claimed invariance.

## D7. `Formalism.GradedWeylDivisibility.initMinor_mem`

Theorem. Let `R` be a commutative ring in an arbitrary universe, let `r`, `n`, and `s` be natural numbers, let `I : Fin s → Fin r`, and let `hs : s ≤ n`. Then

$$
\mathrm{initMinor}\,R\,I\,hs
\in
\mathrm{dualWeyl}\,R\,r\,n\,(\mathrm{initW}\,n\,s).
$$

The parameters `R`, `r`, `n`, `s` are implicit; `I` and `hs` are explicit. No additional assumptions are imposed on `I`.

Proof. The proof unfolds `dualWeyl` and splits membership in the intersection into its two defining components. The weighted-homogeneity component is exactly D3, `initMinor_isWeightedHomogeneous`. For the second component, one must show that for every `l, j : Fin n` with `l < j`, the difference between `colAddGen R l j (initMinor R I hs)` and `rename some (initMinor R I hs)` is zero. This is precisely D6, `initMinor_invariant`. Therefore both components hold, and the initial minor belongs to `dualWeyl R r n (initW n s)`.
