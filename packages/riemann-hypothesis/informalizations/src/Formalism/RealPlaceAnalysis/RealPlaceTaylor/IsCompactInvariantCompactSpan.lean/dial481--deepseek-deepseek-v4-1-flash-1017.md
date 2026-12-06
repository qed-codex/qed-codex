---
module: "src/Formalism/RealPlaceAnalysis/RealPlaceTaylor/IsCompactInvariantCompactSpan.lean"
declarations: ["Formalism.REAL.mem_compactSpan", "Formalism.REAL.compactSpan_le", "Formalism.REAL.isCompactInvariant_compactSpan", "Formalism.REAL.isWeightVector_apply", "Formalism.REAL.eigenvalue_real", "Formalism.REAL.kHiUniq_of", "Formalism.REAL.kIrr_of", "Formalism.REAL.weighted_sum_rootVector_shift", "Formalism.REAL.highestWeightExists_holds"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "506cbff822d4615f40dfbf7dde1725811b4d36267a1ba5096ed475023651a2db", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 9, "undecided": 0, "verified": 9, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.REAL`, inside a `noncomputable section`. It opens `Finset` and the scoped `InnerProductSpace` notation, so finite sums and complex inner-product notation are available. The module introduces no new definitions, structures, classes, or instances; the nine declarations are all theorems.

For D1–D4, the ambient data are: a universe-polymorphic type `V` (Lean `Type*`, not restricted to `Type`), with an additive commutative group structure and a complex module structure; a natural number `n`; a function `ε : Fin n → Bool`; and a family of complex linear endomorphisms `F : Fin n → Fin n → Module.End ℂ V`. These are implicit section variables.

For D5–D9, when an inner product is used, `V` is a universe-polymorphic type with a normed additive commutative group structure and a complex inner-product-space structure. Again `n`, `ε`, and `F` are as above. No ambient type is forced to lie specifically in `Type` rather than a universe.

## D1. `Formalism.REAL.mem_compactSpan`

Let `V` be a complex vector space, let `n` be a natural number, let `ε : Fin n → Bool`, let `F` be a family of complex linear endomorphisms of `V`, and let `x : V` be explicit. Then

$$
x \in \operatorname{kSpan}(\varepsilon,F,x).
$$

Here `kSpan` is the reference submodule defined as the infimum of all submodules containing `x` and stable under all `F a b` with `ε a = ε b`.

Proof: by the definition of `kSpan` as an infimum of submodules, it suffices to show that every submodule in the defining family contains `x`. That is immediate from the first component of membership in the family. The proof uses `Submodule.mem_sInf`.

## D2. `Formalism.REAL.compactSpan_le`

Let `V`, `n`, `ε`, `F` be as above. Let `x : V` and let `S` be a complex submodule of `V` (both implicit). Suppose explicitly that `x ∈ S` and that `S` is `KStable ε F S`. Then

$$
\operatorname{kSpan}(\varepsilon,F,x) \le S.
$$

Proof: `kSpan` is the infimum of all stable submodules containing `x`; the pair consisting of `x ∈ S` and the stability hypothesis is one member of the defining family, so the infimum is below `S` by `sInf_le`.

## D3. `Formalism.REAL.isCompactInvariant_compactSpan`

Let `V`, `n`, `ε`, `F` be as above, and let `x : V` be explicit. Then

$$
\operatorname{KStable}\ \varepsilon\ F\ \bigl(\operatorname{kSpan}(\varepsilon,F,x)\bigr).
$$

Equivalently, for all `a b : Fin n`, if `ε a = ε b`, then every element of `kSpan ε F x` is sent by `F a b` into `kSpan ε F x`.

Proof: take `a b` with `ε a = ε b` and `y ∈ kSpan ε F x`. To prove `F a b y ∈ kSpan ε F x`, unfold membership in the infimum. For every submodule `S` containing `x` and stable under `ε`-matching `F`-operators, the hypothesis `y ∈ kSpan ε F x` gives `y ∈ S`; stability of `S` then gives `F a b y ∈ S`. Hence `F a b y` belongs to every member of the defining family, so it belongs to their infimum. The proof uses `Submodule.mem_sInf`.

## D4. `Formalism.REAL.isWeightVector_apply`

Let `V`, `n`, `ε`, `F` be as above. Suppose explicitly that `KRel ε F`. Let `ν : Fin n → ℝ` and `v : V` be implicit, suppose explicitly that `v` is a weight vector with weight `ν`, i.e. `IsWeight F ν v`, and let `a b : Fin n` be explicit with `ε a = ε b`. Then

$$
\operatorname{IsWeight}\ F\ \bigl(\nu + \operatorname{root} a b\bigr)\ \bigl(F a b\, v\bigr).
$$

Thus applying an `ε`-matching root operator to a weight vector shifts its weight by the root vector `root a b`.

Proof: one must show, for every `c : Fin n`,

$$
F c c (F a b v) = \bigl((\nu + \operatorname{root} a b)_c : \mathbb{C}\bigr) \cdot F a b v.
$$

Apply the `KRel ε F` commutator identity with indices `c,c,a,b`, using the reflexivity equality `ε c = ε c` and the hypothesis `ε a = ε b`. Applying the resulting operator identity to `v` and using the weight-vector equation `F c c v = (\nu c) \cdot v` gives

$$
F c c(F a b v)
=
\nu c \cdot F a b v
+
[\text{indicator that } c=a]\,F a b v
-
[\text{indicator that } c=b]\,F a b v.
$$

The scalar in parentheses is exactly the `c`-coordinate of `ν + root a b`. The proof uses the coordinate definition of `root` and a ring simplification.

## D5. `Formalism.REAL.eigenvalue_real`

Let `V` be a complex inner-product space, let `n` be a natural number, let `ε : Fin n → Bool`, and let `F` be a family of complex linear endomorphisms of `V`. Suppose explicitly that `KUnit ε F`. Let `v : V` be implicit, suppose explicitly that `v ≠ 0`, let `a : Fin n` be explicit, let `c : ℂ` be implicit, and suppose explicitly that

$$
F a a\, v = c \cdot v.
$$

Then

$$
((c.\mathrm{re} : \mathbb{R}) : \mathbb{C}) = c.
$$

So any eigenvalue of a diagonal operator `F a a` at a nonzero vector is a real number, identified with its real part.

Proof: apply `KUnit` to the pair `a,a` with `ε a = ε a` and to `v,v`:

$$
\langle F a a v, v\rangle = \langle v, F a a v\rangle.
$$

Substitute the eigenvalue equation on both sides and use the scalar multiplication rules for the inner product. Cancelling the nonzero scalar `⟨v,v⟩` gives that `c` is fixed by complex conjugation. The theorem `Complex.conj_eq_iff_re` then gives `((c.re : ℝ) : ℂ) = c`. The proof uses `inner_self_ne_zero` to know `⟨v,v⟩ ≠ 0`.

## D6. `Formalism.REAL.kHiUniq_of`

Assume the three propositions `KLow`, `KWtOrth`, and `KOrth`. Then `KHiUniq` holds. The second hypothesis `KWtOrth` is not used in the proof.

Unpacked, `KHiUniq` says: for every complex inner-product space `V`, every `n`, `ε`, `F`, every weights `μ ν : Fin n → ℝ`, and every `x y : V`, if `KRel ε F`, `KUnit ε F`, `KHighest ε F μ x`, `y ∈ kSpan ε F x`, and `KHighest ε F ν y`, then

$$
y = 0 \quad\text{or}\quad \bigl(\nu = \mu \text{ and there exists } c : \mathbb{C} \text{ with } y = c \cdot x\bigr).
$$

Proof: fix the data and hypotheses. If `ν = μ`, use `KLow` with weight `μ` and vector `x`. It gives that `kSpan ε F x = lowSpan ε F x` and that every weight vector in `lowSpan ε F x` with weight `μ` is a scalar multiple of `x`. Since `y ∈ kSpan ε F x`, it lies in `lowSpan ε F x`; since its weight is `ν = μ`, it is a scalar multiple of `x`. This gives the second alternative.

If `ν ≠ μ`, use `KOrth` with the two highest-weight vectors `x` and `y`. It says every inner product between `kSpan ε F x` and `kSpan ε F y` vanishes. Taking the first vector to be `y` (which lies in `kSpan ε F x` by hypothesis) and the second vector to be `y` (which lies in `kSpan ε F y` by `mem_compactSpan`) gives `⟨y,y⟩ = 0`. Nondegeneracy of the inner product gives `y = 0`, the first alternative.

## D7. `Formalism.REAL.kIrr_of`

Assume `KHiExist` and `KHiUniq`. Then `KIrr` holds.

Unpacked, `KIrr` says: for every complex inner-product space `V`, every `n`, `ε`, `F`, every weight `μ : Fin n → ℝ`, and every `x : V`, if `kSpan ε F x` is finite-dimensional, `KRel ε F`, `KUnit ε F`, and `KHighest ε F μ x`, then every submodule `S` of `V` with `S ≤ kSpan ε F x` and `KStable ε F S` satisfies

$$
S = \bot \quad\text{or}\quad S = \operatorname{kSpan}(\varepsilon,F,x).
$$

Proof: fix the data and let `S ≤ kSpan ε F x` be stable. If `S = ⊥`, the first alternative holds. Otherwise, since `S ≤ kSpan ε F x` and `kSpan ε F x` is finite-dimensional, `S` is finite-dimensional. Apply `KHiExist` to `S`, using `KRel`, `KUnit`, stability, finite-dimensionality, and `S ≠ ⊥`. This produces a nonzero `y ∈ S` and a weight `ν` such that `KHighest ε F ν y`.

Because `S ≤ kSpan ε F x`, we have `y ∈ kSpan ε F x`. Apply `KHiUniq` to `μ,ν,x,y`. It gives either `y = 0` or `ν = μ` together with `y = c • x` for some `c : ℂ`. The first case is impossible since `y ≠ 0`. Hence `y = c • x`. If `c = 0`, then `y = 0`, again impossible; so `c ≠ 0`. Then

$$
x = c^{-1} \cdot y \in S
$$

because `S` is a submodule and `y ∈ S`. Therefore `kSpan ε F x ≤ S` by `compactSpan_le`, using `x ∈ S` and stability of `S`. Together with `S ≤ kSpan ε F x`, this gives `S = kSpan ε F x`, the second alternative.

## D8. `Formalism.REAL.weighted_sum_rootVector_shift`

Let `n` be a natural number, let `ν : Fin n → ℝ` be explicit, and let `a b : Fin n` be explicit. Then

$$
\sum_{i \in \mathrm{Fin}\,n} -\bigl((i : \mathbb{N}) : \mathbb{R}\bigr)\,(\nu + \operatorname{root} a b)_i
=
\sum_{i \in \mathrm{Fin}\,n} -\bigl((i : \mathbb{N}) : \mathbb{R}\bigr)\,\nu_i
+
\bigl(((b : \mathbb{N}) : \mathbb{R}) - ((a : \mathbb{N}) : \mathbb{R})\bigr).
$$

Here the natural-number value of `i` is coerced to a real number. This is a pure finite-sum identity; no vector-space or inner-product hypotheses are involved.

Proof: expand `root a b` coordinatewise, distribute multiplication over addition and subtraction, split the finite sum into sums over the `ν`-part and the two single-coordinate parts, and simplify the sums involving the indicator functions at `a` and `b`. The final arithmetic identity is obtained by `ring`. The proof uses `Finset.sum_add_distrib`, `Finset.sum_sub_distrib`, and `Finset.sum_ite_eq'`.

## D9. `Formalism.REAL.highestWeightExists_holds`

The proposition `KHiExist` holds. Unpacked, this says: for every complex inner-product space `V`, every `n`, every `ε : Fin n → Bool`, every `F : Fin n → Fin n → Module.End ℂ V`, and every complex submodule `S` of `V`, if `S` is finite-dimensional over `ℂ`, `KRel ε F`, `KUnit ε F`, `KStable ε F S`, and `S ≠ ⊥`, then there exist `x ∈ S`, `x ≠ 0`, and `μ : Fin n → ℝ` such that `KHighest ε F μ x`.

Proof outline:

1. The diagonal operators `F a a` commute pairwise. Indeed, applying `KRel ε F` to the indices `a,a,b,b` with reflexivity equalities gives
   

$$
F a a\,F b b - F b b\,F a a
   =
   (\text{if }a=b\text{ then }F a b\text{ else }0)
   -
   (\text{if }b=a\text{ then }F b a\text{ else }0).
$$

   If `a ≠ b`, both indicator terms vanish; if `a = b`, commutation is trivial.

2. One proves by induction on a finite set `s ⊆ Fin n` that there is a nonzero submodule `W ≤ S`, invariant under every diagonal operator `F a a`, and a complex-valued function `λ` on `s` such that for every `a ∈ s` and every `w ∈ W`,
   

$$
F a a\,w = \lambda a \cdot w.
$$

   For the empty set, take `W = S` and `λ = 0`. For the induction step, given `W` and `λ` for `s`, choose an eigenvalue `c` of the restriction of `F a a` to `W`. This is possible because `W` is finite-dimensional and nonzero over `ℂ`. Choose a nonzero eigenvector `v ∈ W`. Replace `W` by
   

$$
W \cap \ker(F a a - c \cdot 1),
$$

   which is nonzero because it contains `v`, is contained in `S`, and is invariant under every `F b b` by the commutation proved in step 1. Update `λ` at `a` to `c`.

3. Apply the induction result to `s = Fin n`. Obtain a nonzero submodule `W ≤ S`, invariant under all diagonal operators, and a complex function `λ : Fin n → ℂ` such that `F a a w = λ a • w` for all `a` and all `w ∈ W`. Choose nonzero `v0 ∈ W`. By D5, using `KUnit` and `v0 ≠ 0`, each complex eigenvalue `λ a` equals its real part embedded in `ℂ`. Hence `v0` is a weight vector for the real weight
   

$$
a \mapsto (\lambda a).\mathrm{re}.
$$

4. The set of real weights realized by nonzero vectors in `S` is finite. Indeed, if `ν` is such a weight with vector `v ∈ S`, then for each `a`, `ν a` is a real eigenvalue of the restriction of `F a a` to `S`; the complex eigenvalues of a finite-dimensional endomorphism are finite, and taking real parts is injective on real numbers. Thus the set of realized weights is contained in a finite product of finite sets. It is nonempty by step 3.

5. Choose a realized weight `ν` maximizing the linear functional
   

$$
\nu \mapsto \sum_{i \in \mathrm{Fin}\,n} -\bigl((i : \mathbb{N}) : \mathbb{R}\bigr)\,\nu_i.
$$

   Let `v ∈ S`, `v ≠ 0`, be a weight vector for this maximizing weight `ν`.

6. Show that `v` satisfies the highest-weight condition. Suppose, toward a contradiction, that for some `a b : Fin n` with `a < b` and `ε a = ε b`, one has `F a b v ≠ 0`. By D4, `F a b v` is a weight vector with weight `ν + root a b`. It lies in `S` because `S` is stable and `ε a = ε b`. It is nonzero by assumption. Hence `ν + root a b` is another realized weight. By D8,
   

$$
\sum_i -((i : \mathbb{N}) : \mathbb{R})(\nu + \operatorname{root} a b)_i
   =
   \sum_i -((i : \mathbb{N}) : \mathbb{R})\nu_i
   +
   ((b : \mathbb{N}) : \mathbb{R}) - ((a : \mathbb{N}) : \mathbb{R}).
$$

   Since `a < b` as elements of `Fin n`, we have `(a : ℕ) < (b : ℕ)`, so the added term is positive. This contradicts maximality of `ν`. Therefore `F a b v = 0` for every such pair `a,b`.

Thus `v ∈ S`, `v ≠ 0`, and `KHighest ε F ν v`, proving `KHiExist`.
