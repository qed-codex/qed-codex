---
module: "src/Development/AbelianVarietyTheory/Definitions/Divisors/T2SpaceGeneralLinearGroup.lean"
declarations: ["GlobalTheory.SplitFlip.mem_KO_iff", "GlobalTheory.SplitFlip.isEmbedding_val_GL", "GlobalTheory.SplitFlip.t2Space_general_linear_group", "GlobalTheory.SplitFlip.secondCountable_GL", "GlobalTheory.SplitFlip.locallyCompact_GL", "GlobalTheory.SplitFlip.isOpen_KO", "GlobalTheory.SplitFlip.isCompact_KO", "GlobalTheory.SplitFlip.diagGL", "GlobalTheory.SplitFlip.diagGL_val", "GlobalTheory.SplitFlip.det_diagGL", "GlobalTheory.SplitFlip.diagHom", "GlobalTheory.SplitFlip.hom_eq_one_of_center"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "7d4fbc433cc041c2cefac94d14d1f2be841e9dfc71bb8cd8b5dfe101e924eea3", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 22, "undecided": 10, "verified": 12, "wrong": 0}
---

# Setting

The module is in a noncomputable section and inside the namespace `GlobalTheory.SplitFlip`. It opens the namespaces `MeasureTheory`, `ValuativeRel`, `Matrix`, and `Topology`, and uses scoped notation for `NNReal`, `ENNReal`, and `Pointwise`.

Throughout, `k` is a universe-polymorphic type with the structure of a field, a valuative relation, a topology, and the property of being a nonarchimedean local field. The notation `𝒪[k]` denotes the valuation ring of `k`; it is used both as a type and as a subset of `k`. Also, `GL n k` denotes the general linear group of invertible `n × n` matrices over `k`, with its subspace topology from the matrix space. The subgroup `KO k n` is the subgroup of `GL n k` imported from `GlobalTheory.SplitWeil.KO`.

The type `n` is universe-polymorphic and is assumed finite and decidable for equality. From D15 onward, there are additional ambient assumptions that `k` has a measurable space and a Borel-space structure compatible with its topology. All type variables are universe-polymorphic; none is forced to lie in `Type` rather than in an arbitrary universe.

All definitions in the module are noncomputable.

---

### D1. `GlobalTheory.SplitFlip.mem_KO_iff`

Let `g` be an element of `GL n k`. Then `g` belongs to `KO k n` if and only if both of the following hold:

1. every entry of the underlying matrix `g.val` lies in `𝒪[k]`;
2. every entry of the underlying matrix of `g⁻¹` lies in `𝒪[k]`.

The proof is by the two directions of the subgroup membership. If `g` is the image of an element of `GL n 𝒪[k]`, then its entries and the entries of its inverse are the images of integral entries. Conversely, if the entries of `g` and `g⁻¹` are integral, form matrices `A` and `B` over `𝒪[k]` with those entries. The map from matrices over `𝒪[k]` to matrices over `k` is injective, and since `g` and `g⁻¹` are mutually inverse over `k`, the matrices `A` and `B` are mutually inverse over `𝒪[k]`. Hence `A` is a unit in `GL n 𝒪[k]`, and its image is `g`.

---

### D2. `GlobalTheory.SplitFlip.isEmbedding_val_GL`

The map

$$
GL n k \longrightarrow \operatorname{Mat}_{n\times n}(k),\qquad g\mapsto g.val
$$

is a topological embedding.

The proof uses that `k` is second countable and Hausdorff, and applies the criterion for the underlying-value map of units. The inverse operation on invertible matrices is continuous at every invertible matrix: at a unit matrix `A`, the inverse is given by the inverse matrix, and continuity follows from continuity of matrix inversion at matrices with nonzero determinant.

---

### D3. `GlobalTheory.SplitFlip.t2Space_general_linear_group`

Under the ambient assumptions, `GL n k` is a Hausdorff topological space. This is an instance. The proof uses that `k` is Hausdorff, hence finite matrix spaces over `k` are Hausdorff, and `GL n k` is a subspace of the unit group of the matrix ring.

---

### D4. `GlobalTheory.SplitFlip.secondCountable_GL`

Under the ambient assumptions, `GL n k` is second countable. This is an instance. The proof uses that `k` is second countable, hence the finite product matrix space `Mat_{n\times n}(k)` is second countable. Since D2 says that `GL n k` embeds topologically into this matrix space, `GL n k` is second countable.

---

### D5. `GlobalTheory.SplitFlip.locallyCompact_GL`

Under the ambient assumptions, `GL n k` is locally compact. This is an instance. The proof uses that finite matrix spaces over `k` are locally compact and that `GL n k` is a closed subspace of a product of two matrix spaces via the map sending a unit to its underlying matrix and the opposite of its inverse.

---

### D6. `GlobalTheory.SplitFlip.isOpen_intMatrix`

Let `m` be a finite type. The set

$$
\{\, A\in \operatorname{Mat}_{m\times n}(k) \mid \text{for all } i,j,\ A_{ij}\in \mathcal O[k] \,\}
$$

is open in the product topology on `Mat_{m×n}(k)`.

The assumption that `n` has decidable equality is omitted for this theorem, but `n` remains finite. The proof rewrites the set as a finite intersection of preimages of the open subset `𝒪[k] ⊆ k` under the coordinate projections. Each coordinate projection is continuous, and `𝒪[k]` is open in `k`.

---

### D7. `GlobalTheory.SplitFlip.isCompact_intMatrix`

For arbitrary types `m` and `n` — with no finiteness or decidable-equality assumptions on either — the set

$$
\{\, A\in \operatorname{Mat}_{m\times n}(k) \mid \text{for all } i,j,\ A_{ij}\in \mathcal O[k] \,\}
$$

is compact in the product topology on `Mat_{m×n}(k)`.

The proof identifies this set with the product over `i : m` and `j : n` of the compact set `𝒪[k]`. Since `𝒪[k]` is compact in `k`, Tychonoff’s theorem gives compactness of the product.

---

### D8. `GlobalTheory.SplitFlip.isOpen_KO`

The subset `KO k n` of `GL n k` is open.

The proof uses D1 to identify `KO k n` with the intersection of two preimages of the open set of integral matrices from D6: one under `g ↦ g.val` and one under `g ↦ (g⁻¹).val`. Both maps are continuous on `GL n k`, so both preimages are open, and hence their intersection is open.

---

### D9. `GlobalTheory.SplitFlip.isCompact_KO`

The subset `KO k n` of `GL n k` is compact.

The proof uses D7 to know that the set of integral `n × n` matrices is compact. The closed embedding of `GL n k` into a product of two matrix spaces, sending a unit to its underlying matrix and the opposite of its inverse, lets one view `KO k n` as the preimage of a product of compact sets. A closed embedding pulls compact sets back to compact sets, so `KO k n` is compact.

---

### D10. `GlobalTheory.SplitFlip.diagGL`

Assume only that `k` is a field and that `n` is finite with decidable equality. The valuation, topology, and local-field assumptions are omitted for this definition.

For an explicit function `c : n → kˣ`, the definition produces an element `diagGL c` of `GL n k` whose underlying matrix is the diagonal matrix with diagonal entries `(c i : k)`. Its inverse matrix is the diagonal matrix with diagonal entries `((c i)⁻¹ : k)`. The proof that these two matrices are inverse to each other is the usual multiplication rule for diagonal matrices.

---

### D11. `GlobalTheory.SplitFlip.diagGL_val`

Under the same reduced assumptions as D10, for every `c : n → kˣ`, the underlying matrix of `diagGL c` is exactly the diagonal matrix

$$
\operatorname{diag}(c_i)_{i\in n}.
$$

This is true by definition.

---

### D12. `GlobalTheory.SplitFlip.det_diagGL`

Under the same reduced assumptions as D10, for every `c : n → kˣ`, the determinant of `diagGL c`, regarded as an element of `kˣ`, is

$$
\prod_{i\in n} c_i.
$$

The proof coerces the equality from `kˣ` to `k` and uses the standard fact that the determinant of a diagonal matrix is the product of its diagonal entries.

---

### D13. `GlobalTheory.SplitFlip.diagHom`

Under the same reduced assumptions as D10, there is a monoid homomorphism

$$
(n\to k^\times) \longrightarrow GL n k
$$

whose value at `c` is `diagGL c`. The domain has the pointwise group structure. Preservation of the identity and of multiplication follows from the diagonal multiplication rule: the identity diagonal matrix is the identity, and the diagonal matrix of a pointwise product is the product of the corresponding diagonal matrices.

---

### D14. `GlobalTheory.SplitFlip.hom_eq_one_of_center`

Under the same reduced assumptions as D10, let

$$
\Delta : GL n k \to \mathbb R_{\ge 0}
$$

be a monoid homomorphism to the multiplicative monoid of nonnegative real numbers. Suppose that every central element of `GL n k` is sent to `1`:

$$
\forall g,\quad \bigl(\forall h,\ gh=hg\bigr) \Longrightarrow \Delta(g)=1.
$$

Then every element is sent to `1`:

$$
\Delta(g)=1
$$

for all `g : GL n k`.

The proof first observes a conjugation-invariance property: if `p x = y p`, then applying `Δ` and cancelling the nonzero value `Δ(p)` gives `Δ(x)=Δ(y)`. Next, for every `c : n → kˣ`, one proves `Δ(diagGL c)=1`. Conjugating `diagGL c` by permutation matrices changes `c` to `c ∘ σ` for a permutation `σ`, so `Δ(diagGL c)` is unchanged under such permutations. Taking the product over all permutations `σ` of `c ∘ σ`, the resulting diagonal element is central; by hypothesis its `Δ`-value is `1`. Since `Δ` is multiplicative, this gives

$$
\Delta(\operatorname{diag}(c))^{|S_n|}=1.
$$

The nonnegative number `Δ(diag(c))` therefore equals `1`.

Finally, one uses the diagonal-transvection induction for invertible matrices: every invertible matrix is a product of diagonal invertible matrices and transvections. The diagonal case has just been handled. For a transvection `g`, conjugating by a suitable diagonal sign matrix shows `Δ(g)=Δ(g⁻¹)`, hence `Δ(g)^2=1`, and nonnegativity gives `Δ(g)=1`. The property is closed under multiplication because `Δ` is a homomorphism. Hence `Δ(g)=1` for every `g`.

---

### D15. `GlobalTheory.SplitFlip.borel_GL`

Assume additionally that `k` has a measurable space and a Borel-space structure. Then `GL n k` has a Borel-space structure. This is an instance.

The proof uses that the matrix space `Mat_{n\times n}(k)` has a Borel-space structure as a finite product. The map `g ↦ g.val` is a measurable embedding by the reference result `GlobalTheory.SplitWeil.Model.measurableEmbedding_val`, and by D2 it is an inducing embedding. Hence the Borel structure is transported from the matrix space to `GL n k`.

---

### D16. `GlobalTheory.SplitFlip.isMulRightInvariant_of_haar`

Assume additionally that `k` has a measurable space and a Borel-space structure. Let `μ` be a measure on `GL n k` which is a Haar measure. Then `μ` is right-invariant. This is an instance.

The proof considers the modular character `Measure.modularCharacter`, a monoid homomorphism from `GL n k` to `ℝ≥0`. For a central element `z`, right multiplication by `z` equals left multiplication by `z`. Since `μ` is left-invariant, one obtains `μ = c • μ` where `c` is the modular-character value at `z`. Evaluating both sides at `KO k n`, which is open by D8 and compact by D9, gives `c=1`. Thus the modular character is trivial on the center. By D14, the modular character is trivial everywhere. The standard formula for pushforward under right multiplication by `g` says that right multiplication by `g` scales `μ` by the modular-character value at `g`. Since that value is `1`, right multiplication preserves `μ`.

---

### D17. `GlobalTheory.SplitFlip.haarVol`

Assume additionally that `k` has a measurable space and a Borel-space structure. For an explicit subgroup `J` of `GL n k`, define a measure `haarVol J` on `GL n k` by

$$
\operatorname{haarVol}(J)
=
\bigl(\operatorname{haar}(J)\bigr)^{-1}\cdot \operatorname{haar},
$$

where `haar` is the chosen Haar measure on `GL n k` and the scalar is an extended nonnegative real. This definition is noncomputable.

---

### D18. `GlobalTheory.SplitFlip.haar_ne_zero_ne_top`

Let `μ` be a Haar measure on `GL n k`. Let `J` be a subgroup of `GL n k` which is open as a subset and which is contained in `KO k n`. Then

$$
\mu(J)\ne 0
\quad\text{and}\quad
\mu(J)\ne \infty.
$$

The lower bound follows because `J` is open and contains the identity, so a Haar measure gives it positive measure. The upper bound follows because `J ⊆ KO k n` and `KO k n` is compact by D9, so a Haar measure gives it finite measure.

---

### D19. `GlobalTheory.SplitFlip.isHaarMeasure_haarVol`

Let `J` be an open subgroup of `GL n k` contained in `KO k n`. Then the measure `haarVol J` is a Haar measure on `GL n k`.

The proof applies D18 to the chosen Haar measure `Measure.haar`. Thus `Measure.haar(J)` is nonzero and not infinite, so its inverse scalar is nonzero and finite. Scaling a Haar measure by a nonzero finite scalar again gives a Haar measure.

---

### D20. `GlobalTheory.SplitFlip.haarVol_self`

Let `J` be an open subgroup of `GL n k` contained in `KO k n`. Then

$$
\operatorname{haarVol}(J)(J)=1.
$$

The proof applies D18 to the chosen Haar measure `Measure.haar`, so `Measure.haar(J)` is neither zero nor infinite. Therefore

$$
\operatorname{haarVol}(J)(J)
=
\bigl(\operatorname{haar}(J)\bigr)^{-1}\cdot \operatorname{haar}(J)
=
1.
$$

---

### D21. `GlobalTheory.SplitFlip.eq_haarVol`

Let `μ` be a Haar measure on `GL n k`. Let `J` be an open subgroup of `GL n k` contained in `KO k n`, and suppose `μ(J)=1`. Then

$$
\mu = \operatorname{haarVol}(J).
$$

The proof uses D19 to know that `haarVol J` is a Haar measure. Any two left Haar measures on the same group differ by a scalar multiple, so `μ = c • haarVol J` for some scalar `c`. Evaluating both sides at `J` gives

$$
1 = c \cdot \operatorname{haarVol}(J)(J).
$$

By D20, `haarVol(J)(J)=1`, hence `c=1`. Therefore `μ = haarVol J`.

---

### D22. `GlobalTheory.SplitFlip.isHaarMeasure_haarVol_KO`

The measure `haarVol (KO k n)` is a Haar measure on `GL n k`. This is an instance.

The proof applies D19 with `J = KO k n`. The subgroup `KO k n` is open by D8, and the containment `KO k n ≤ KO k n` is reflexive.
