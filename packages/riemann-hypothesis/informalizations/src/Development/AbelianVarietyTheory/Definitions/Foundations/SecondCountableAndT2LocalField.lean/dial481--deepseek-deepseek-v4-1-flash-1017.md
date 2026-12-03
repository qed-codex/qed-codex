---
module: "src/Development/AbelianVarietyTheory/Definitions/Foundations/SecondCountableAndT2LocalField.lean"
declarations: ["GlobalTheory.SplitWeil.Model.padic_lt", "GlobalTheory.SplitWeil.Model.padic_valTop", "GlobalTheory.SplitWeil.Model.padic_localField", "GlobalTheory.SplitWeil.Model.secondCountable_and_t2_local_field", "GlobalTheory.SplitWeil.Model.nabs_pos", "GlobalTheory.SplitWeil.Model.nabs_mul", "GlobalTheory.SplitWeil.Model.nabs_one", "GlobalTheory.SplitWeil.Model.om_one", "GlobalTheory.SplitWeil.Model.om_mul", "GlobalTheory.SplitWeil.Model.not_hasConductor_one", "GlobalTheory.SplitWeil.Model.exists_hasConductor", "GlobalTheory.SplitWeil.Model.KOne_le_KO", "GlobalTheory.SplitWeil.Model.isOpen_int", "GlobalTheory.SplitWeil.Model.isCompact_int", "GlobalTheory.SplitWeil.Model.exists_isUnitVol", "GlobalTheory.SplitWeil.Model.nabs_vol", "GlobalTheory.SplitWeil.Model.nabs_le_one", "GlobalTheory.SplitWeil.Model.volM_int", "GlobalTheory.SplitWeil.Model.measurableEmbedding_val", "GlobalTheory.SplitWeil.Model.indicator_mem_SB", "GlobalTheory.SplitWeil.Model.noncompact", "GlobalTheory.SplitWeil.Model.not_isSelfDual_one", "GlobalTheory.SplitWeil.Model.om_mem_SB"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a87d8b33bf5e22fe0a353ba43c4f42de1b470679b29468802d234aa0571d7783", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 3, "verified": 23, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `GlobalTheory.SplitWeil.Model`. It opens `MeasureTheory`, `ValuativeRel`, and `Matrix`, and uses scoped notation for `NNReal`, `ENNReal`, and `Pointwise`. All declarations below have the full names listed; the namespace is omitted only in the prose.

For `D1`–`D3`, the prime `p` is an explicit natural number with an implicit typeclass assumption `Fact p.Prime`, and the field is the field `ℚ_[p]` of `p`-adic rationals.

From `D4` onward, `k` is an arbitrary universe-polymorphic type with the following ambient assumptions, in this order: `Field k`, `ValuativeRel k`, `TopologicalSpace k`, and `IsNonarchimedeanLocalField k`. Thus `k` is a nonarchimedean local field with its valuation and topology. `𝒪[k]` denotes its ring of integers, and `kˣ` its unit group.

From `D18` through `D22`, and again for `D25`, there are the additional ambient assumptions `[MeasurableSpace k]` and `[BorelSpace k]`. The declarations `D23`, `D24`, and `D26` explicitly omit these two measurable-space assumptions.

No type appearing in the statements is forced to lie specifically in `Type`; the arbitrary index types are universe-polymorphic. The only concrete fields occurring are the `p`-adic fields `ℚ_[p]`.

## D1. `GlobalTheory.SplitWeil.Model.padic_lt`

For a prime `p` and for `x, y ∈ ℚ_[p]`, the strict inequality of valuations is equivalent to the strict inequality of norms:

$$
\operatorname{valuation}_{\mathbb Q_p}(x) < \operatorname{valuation}_{\mathbb Q_p}(y)
\iff
\|x\| < \|y\|.
$$

The proof first replaces the given valuation by `Padic.mulValuation` using the equivalence of valuations. It splits into the cases where `x` or `y` is zero. In the nonzero case, it rewrites both norms using `Padic.norm_eq_zpow_neg_valuation` and uses the fact that the base `p` satisfies `1 < p` (from primality) to compare powers. After simplifying `Padic.mulValuation`, the comparison reduces to the corresponding comparison of inverse valuations.

## D2. `GlobalTheory.SplitWeil.Model.padic_valTop`

For a prime `p`, the topology on `ℚ_[p]` is a valuative topology:

$$
\operatorname{IsValuativeTopology}(\mathbb Q_p).
$$

The proof uses the criterion for a valuative topology at zero. For the first direction, starting from a metric neighborhood of zero of radius `ε`, one chooses `y` with `0 < ‖y‖ < ε`; setting `γ = valuation(y)`, D1 shows that every `z` with `valuation(z) < γ` satisfies `‖z‖ < ε`. For the converse, given a value `γ`, surjectivity of the valuation gives `y` with `valuation(y)=γ` and `y≠0`; taking the metric radius `‖y‖`, D1 again gives the required implication.

## D3. `GlobalTheory.SplitWeil.Model.padic_localField`

For a prime `p`, the `p`-adic field is a nonarchimedean local field:

$$
\operatorname{IsNonarchimedeanLocalField}(\mathbb Q_p).
$$

The proof installs the instance by combining the already known structure with the valuative-topology result `padic_valTop p` from D2.

## D4. `GlobalTheory.SplitWeil.Model.secondCountable_and_t2_local_field`

Under the ambient assumptions on `k`, the topology on `k` is second-countable and Hausdorff:

$$
\operatorname{SecondCountableTopology}(k) \land \operatorname{T2Space}(k).
$$

The proof uses the right uniform structure coming from the topological additive group. It installs a rank-one instance for the valuation `Valued.v` by choosing a rank-one embedding and composing it with the embedding of the value group, preserving strict monotonicity. This gives a proper space structure on `k` via the nontrivially normed weakly locally compact field result. Finally, properness gives second countability, and the Hausdorff instance is inferred.

## D5. `GlobalTheory.SplitWeil.Model.nabs_pos`

For every unit `x ∈ kˣ`,

$$
0 < \operatorname{nabs}_k(x).
$$

The proof unfolds `nabs` and uses positivity of the distributive Haar character.

## D6. `GlobalTheory.SplitWeil.Model.nabs_mul`

For every `x, y ∈ kˣ`,

$$
\operatorname{nabs}_k(xy)
=
\operatorname{nabs}_k(x)\operatorname{nabs}_k(y).
$$

The proof is a direct simplification using the multiplicativity of the distributive Haar character.

## D7. `GlobalTheory.SplitWeil.Model.nabs_one`

One has

$$
\operatorname{nabs}_k(1)=1.
$$

The proof is by simplification from the definition of `nabs`.

## D8. `GlobalTheory.SplitWeil.Model.om_one`

Let `a` and `b` be implicit finite index types with decidable equality. Let `μ : kˣ →* ℂˣ` be a multiplicative character, and let `Φ` be a complex-valued function on matrices of shape `b × a` over `k`. Then

$$
\operatorname{om}_\mu(1_{GL_a(k)},1_{GL_b(k)})(\Phi)=\Phi.
$$

The proof uses function extensionality on a matrix variable and simplifies the definition of `om`: the determinants of the identity matrices are `1`, `μ(1)=1`, D7 gives `nabs_k(1)=1`, and the matrix transformation by the identity is the identity.

## D9. `GlobalTheory.SplitWeil.Model.om_mul`

Let `a` and `b` be implicit finite index types with decidable equality. For a multiplicative character `μ : kˣ →* ℂˣ`, matrices `g,g' ∈ GL_a(k)` and `h,h' ∈ GL_b(k)`, and a complex-valued function `Φ` on `b × a` matrices,

$$
\operatorname{om}_\mu(g g', h h')(\Phi)
=
\operatorname{om}_\mu(g,h)\bigl(\operatorname{om}_\mu(g',h')(\Phi)\bigr).
$$

The proof applies function extensionality. It simplifies `om` using multiplicativity of determinants, the product formula `map_mul` for `μ`, D6 for `nabs`, and D5 for positivity needed to combine real powers. It also rewrites the inverse of a product and uses associativity of matrix multiplication. The remaining scalar identity is closed by ring arithmetic.

## D10. `GlobalTheory.SplitWeil.Model.not_hasConductor_one`

For every unit `c ∈ kˣ`, the trivial additive character

$$
1 : k \to \mathbb T
$$

does not have conductor `c`:

$$
\neg \operatorname{HasConductor}(1,c).
$$

The proof assumes that `c` is a conductor. Since the valuation is nontrivial, choose `r` with positive valuation and `valuation(r) < 1`. Applying the conductor condition to `x = c/r`, the left-hand side is automatic because the character is trivial, so one obtains

$$
\operatorname{valuation}(c/r) \le \operatorname{valuation}(c).
$$

Rewriting this and multiplying by the positive value `valuation(r)` gives

$$
\operatorname{valuation}(c) \le \operatorname{valuation}(c)\operatorname{valuation}(r).
$$

But `valuation(r)<1` and `valuation(c)>0` imply

$$
\operatorname{valuation}(c)\operatorname{valuation}(r)
<
\operatorname{valuation}(c),
$$

a contradiction.

## D11. `GlobalTheory.SplitWeil.Model.ratCircle`

This is the additive homomorphism

$$
\operatorname{ratCircle} :
\operatorname{AddCircle}(1:\mathbb Q)
\longrightarrow
\operatorname{AddCircle}(1:\mathbb R),
$$

where `AddCircle (1 : ℚ)` is `ℚ/ℤ` and `AddCircle (1 : ℝ)` is `ℝ/ℤ`. It is the map induced by the cast of rationals into the reals. Concretely, it sends the class modulo `ℤ` of a rational number `q` to the class modulo `ℤ` of the real number `q`. It is a well-defined additive monoid homomorphism because the image of the integer subgroup is contained in the integer subgroup.

## D12. `GlobalTheory.SplitWeil.Model.ratCircle_eq_zero`

For every `x ∈ AddCircle(1:ℚ)`, if

$$
\operatorname{ratCircle}(x)=0
$$

in `AddCircle(1:ℝ)`, then

$$
x=0
$$

in `AddCircle(1:ℚ)`.

The proof inducts on a quotient representative `q : ℚ`. The hypothesis says that the class of the real number `q` in `ℝ/ℤ` is zero, so there is an integer `n` with `q = n` in `ℝ`. Rational cast injectivity then gives `q = n` in `ℚ`, and hence the original class of `q` in `ℚ/ℤ` is zero.

## D13. `GlobalTheory.SplitWeil.Model.exists_hasConductor`

There exists an additive character `ψ : k → Circle` whose conductor is the unit `1`:

$$
\exists \psi,\ \operatorname{HasConductor}(\psi,1).
$$

The proof chooses `t` with valuation equal to the inverse of a uniformizer, so that `valuation(t) > 1`. Let `O = 𝒪[k]` be viewed as an additive subgroup of `k`. Then the class of `t` in `k/O` is nonzero. By the standard existence of characters on a quotient, choose a character of `k/O` to `ℚ/ℤ` that is nonzero at the class of `t`. Composing the quotient map, this character, `ratCircle`, and the identification of `ℝ/ℤ` with the unit circle gives an additive character `ψ`.

To prove `HasConductor(ψ,1)`, one must show for every `x` that `ψ` annihilates all `y` with `valuation(y) ≤ valuation(x)` exactly when `valuation(x) ≤ 1`. In the forward direction, if `valuation(x) > 1`, then the chosen `t` lies in the relevant valuation range, so `ψ(t)=1`; but the character on the quotient was chosen nonzero at `t`, and D12 shows this nonzero quotient value remains nonzero in `ℝ/ℤ`, a contradiction. In the backward direction, if `valuation(x) ≤ 1`, then every `y` with `valuation(y) ≤ valuation(x)` lies in `O`, so its image in `k/O` is zero and hence `ψ(y)=1`.

## D14. `GlobalTheory.SplitWeil.Model.KOne_le_KO`

For an explicit finite index type `n` with decidable equality, the subgroup `KOne k n` of `GL_n(k)` is contained in `KO k n`:

$$
\operatorname{KOne}(k,n) \le \operatorname{KO}(k,n).
$$

The proof uses the general fact that the image of a kernel under a group map is contained in the range of that same map. Here `KOne` is the image under `GL_n(𝒪[k]) → GL_n(k)` of the kernel of reduction modulo the maximal ideal, while `KO` is the range of the same map.

## D15. `GlobalTheory.SplitWeil.Model.IsUnram.isTame`

Let `μ : kˣ →* ℂˣ` be an implicit multiplicative character. If `μ` is unramified,

$$
\operatorname{IsUnram}(\mu),
$$

then `μ` is tame,

$$
\operatorname{IsTame}(\mu).
$$

The proof takes `x ∈ kˣ` with `valuation(x-1)<1`. Since `x = 1 + (x-1)`, the standard property of the valuation gives `valuation(x)=1`. Applying the hypothesis that `μ` is unramified at this unit `x` gives `μ(x)=1`, which is precisely tameness.

## D16. `GlobalTheory.SplitWeil.Model.isOpen_int`

The ring of integers is open in `k`:

$$
\operatorname{IsOpen}(\mathcal O_k).
$$

The proof is the standard result `Valuation.isOpen_integer`.

## D17. `GlobalTheory.SplitWeil.Model.isCompact_int`

The ring of integers is compact:

$$
\operatorname{IsCompact}(\mathcal O_k).
$$

The proof uses the standard result that the closed unit ball in a nonarchimedean local field is compact.

## D18. `GlobalTheory.SplitWeil.Model.exists_isUnitVol`

With the additional measurable-space and Borel-space assumptions on `k`, there exists a measure `ν` on `k` such that `ν` is an additive Haar measure and

$$
\nu(\mathcal O_k)=1.
$$

Equivalently,

$$
\exists \nu,\ \operatorname{IsUnitVol}(\nu).
$$

The proof forms the positive compact set whose underlying compact set is `𝒪[k]`, using D17 for compactness. D16 shows that `𝒪[k]` is open, so its interior is itself, and it contains `0`, giving nonempty interior. Taking the additive Haar measure associated to this positive compact set gives an additive Haar measure. The standard self-normalization property of that Haar measure gives measure `1` on the chosen compact set, hence on `𝒪[k]`.

## D19. `GlobalTheory.SplitWeil.Model.nabs_vol`

With the additional measurable-space and Borel-space assumptions on `k`, let `ν` be a measure on `k` satisfying `IsUnitVol(ν)`, and let `x ∈ kˣ`. Then

$$
\nu(x\cdot \mathcal O_k)
=
\operatorname{ENNReal.ofReal}(\operatorname{nabs}_k(x)).
$$

The proof uses that `ν` is an additive Haar measure from the hypothesis `IsUnitVol(ν)`. It obtains second countability and Hausdorffness from D4. The scaling law for an additive Haar measure under multiplication by the unit `x` expresses the measure of `x·𝒪[k]` as the distributive Haar character times the measure of `𝒪[k]`. The normalization `ν(𝒪[k])=1` from `IsUnitVol` then gives the formula, and the definition of `nabs` identifies the factor with `ENNReal.ofReal (nabs k x)`.

## D20. `GlobalTheory.SplitWeil.Model.nabs_le_one`

With the additional measurable-space and Borel-space assumptions on `k`, let `x ∈ kˣ` satisfy

$$
\operatorname{valuation}(x) \le 1.
$$

Then

$$
\operatorname{nabs}_k(x) \le 1.
$$

The proof first obtains a unit-volume Haar measure `ν` from D18. Since `valuation(x) ≤ 1`, multiplication by `x` sends `𝒪[k]` into `𝒪[k]`, so

$$
x\cdot \mathcal O_k \subseteq \mathcal O_k.
$$

By monotonicity of measure,

$$
\nu(x\cdot \mathcal O_k) \le \nu(\mathcal O_k).
$$

Using D19 for the left side and `ν(𝒪[k])=1` for the right side gives

$$
\operatorname{ENNReal.ofReal}(\operatorname{nabs}_k(x)) \le 1.
$$

The extended-nonnegative-real inequality is then converted to the real inequality `nabs_k(x) ≤ 1`.

## D21. `GlobalTheory.SplitWeil.Model.volM_int`

With the additional measurable-space and Borel-space assumptions on `k`, let `ν` satisfy `IsUnitVol(ν)`. For explicit finite index types `m` and `n`, the product measure `volM ν m n` of the set of matrices all of whose entries lie in `𝒪[k]` equals `1`:

$$
\operatorname{volM}(\nu,m,n)
\bigl(\{X : \operatorname{Matrix}_{m\times n}(k)
\mid \forall i,j,\ X_{ij}\in \mathcal O_k\}\bigr)
=1.
$$

The proof uses that `ν` is an additive Haar measure and obtains second countability and Hausdorffness from D4. It identifies the set of matrices with all entries in `𝒪[k]` with the product set

$$
\prod_{i\in m}\prod_{j\in n}\mathcal O_k.
$$

Applying the product-measure formula twice reduces the measure to a finite product of factors `ν(𝒪[k])`. Each factor equals `1` by the unit-volume hypothesis, so the total product is `1`.

## D22. `GlobalTheory.SplitWeil.Model.measurableEmbedding_val`

With the additional measurable-space and Borel-space assumptions on `k`, for an explicit finite index type `n` with decidable equality, the coercion map

$$
GL_n(k)\to \operatorname{Matrix}_{n\times n}(k),\qquad g\mapsto g_{\mathrm{val}}
$$

is a measurable embedding.

The proof obtains second countability and Hausdorffness from D4. It uses the characterization of measurable embeddings by injectivity and comap equality. The coercion is injective because it is the underlying map of the subtype `GL_n(k)`. The range of the coercion is exactly the set of matrices with nonzero determinant:

$$
\{X : \operatorname{Matrix}_{n\times n}(k) \mid \det X \ne 0\}.
$$

The determinant is continuous, and the set of matrices with nonzero determinant is open, hence Borel. The Borel structure on matrices is the product Borel structure, so the range is measurable and the required measurable-embedding condition follows.

## D23. `GlobalTheory.SplitWeil.Model.indicator_mem_SB`

With the measurable-space and Borel-space assumptions omitted, the indicator function of `𝒪[k]` taking the value `1` on `𝒪[k]` and `0` outside belongs to the Schwartz–Bruhat space:

$$
\mathbf 1_{\mathcal O_k} \in \operatorname{SB}(k).
$$

The proof uses D4 to obtain the Hausdorff property, and D16 and D17 to show that `𝒪[k]` is clopen: it is open by D16 and closed because it is compact by D17 in a Hausdorff space. The indicator of a clopen set with constant value `1` is locally constant. Its support is contained in the compact set `𝒪[k]`, so it has compact support. Hence it lies in `SB(k)`.

## D24. `GlobalTheory.SplitWeil.Model.noncompact`

With the measurable-space and Borel-space assumptions omitted, the space `k` is noncompact:

$$
\operatorname{NoncompactSpace}(k).
$$

The proof repeats the rank-one setup for the valuation used in D4: it installs the right uniform structure, the uniform additive group structure, and a rank-one instance for `Valued.v` by composing a chosen rank-one embedding with the value-group embedding. It then applies the standard fact that a nontrivially normed vector space over itself, here `k` as a normed space over `k`, is noncompact.

## D25. `GlobalTheory.SplitWeil.Model.not_isSelfDual_one`

With the additional measurable-space and Borel-space assumptions on `k`, for every measure `ν` on `k`, the trivial additive character

$$
1 : k \to \mathbb T
$$

is not self-dual with respect to `ν`:

$$
\neg \operatorname{IsSelfDual}(1,\nu).
$$

The proof assumes self-duality. Then `ν` is an additive Haar measure and Fourier inversion holds for every function in `SB(k)`. D4 supplies second countability and Hausdorffness, and D24 gives noncompactness. The proof applies the inversion identity to the indicator function of `𝒪[k]`, which lies in `SB(k)` by D23. Since the character is trivial and `0 ∈ 𝒪[k]`, the right side is `1`. On the left side, the inner integral is a constant over the whole noncompact additive group; using the standard fact that a left-invariant Haar measure has zero real total mass on a noncompact group, the iterated integral simplifies to `0`. Thus the identity would force `0=1`, a contradiction.

## D26. `GlobalTheory.SplitWeil.Model.om_mem_SB`

With the measurable-space and Borel-space assumptions omitted, let `a` and `b` be implicit finite index types with decidable equality. Let `μ : kˣ →* ℂˣ`, let `g ∈ GL_a(k)`, let `h ∈ GL_b(k)`, let `Φ` be an implicit complex-valued function on `b × a` matrices over `k`, and assume

$$
\Phi \in \operatorname{SB}(\operatorname{Matrix}_{b\times a}(k)).
$$

Then

$$
\operatorname{om}_\mu(g,h)(\Phi)
\in
\operatorname{SB}(\operatorname{Matrix}_{b\times a}(k)).
$$

The proof defines a homeomorphism of the matrix space by

$$
X \mapsto h^{-1} X g.
$$

Its inverse is

$$
X \mapsto h X g^{-1},
$$

and the inverse identities follow from associativity of matrix multiplication and the unit inverse laws. The map is continuous because multiplication by fixed matrices is continuous. Since `Φ` is locally constant with compact support, the composition `Φ ∘ e` is also locally constant with compact support: local constancy is preserved by composition with a continuous map, and compact support is transported along a homeomorphism. The function `om μ g h Φ` is a constant complex scalar multiple of `Φ ∘ e`; since `SB` is a complex submodule, this scalar multiple again belongs to `SB`.
