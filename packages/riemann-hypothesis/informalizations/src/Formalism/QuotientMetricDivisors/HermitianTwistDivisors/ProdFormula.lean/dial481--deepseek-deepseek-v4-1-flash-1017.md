---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/ProdFormula.lean"
declarations: ["Formalism.DivisionValues.sum_log_embeddings_eq", "Formalism.DivisionValues.log_abs_norm_eq_two_sum", "Formalism.DivisionValues.prod_formula'"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3c5baa64c287829b6c8749d9e21e67d7939f3f2cf101fccd518d15e46d08e1ef", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 0, "verified": 3, "wrong": 0}
---

# Setting

This module is a noncomputable section inside the namespace `Formalism.DivisionValues`. It opens `Module`, `NumberField`, and `IsDedekindDomain`. There are no global variables or global typeclass assumptions: each theorem introduces its own data and hypotheses. All declarations are propositions or proofs, and the noncomputable section permits classical/noncomputable arguments.

Throughout, for a number field $K$, $\mathcal O_K$ denotes its ring of integers, `HeightOneSpectrum (𝓞 K)` is the type of height-one prime spectra of $\mathcal O_K$, and `InfinitePlace K` is the type of infinite places. For $v:\text{InfinitePlace }K$, $v.\mathrm{embedding}:K\to\mathbb C$ is the associated embedding. The notation $\|z\|$ is the complex norm, $|x|$ is real absolute value, $\sum$ is a finite sum, and $\sum^{f}$ is a finite sum over a possibly infinite index type with finite support. Also `Real.log` is the natural logarithm, `Algebra.norm ℚ a` is the rational norm of $a$, and `finrank ℚ K` is the degree of $K$ over $\mathbb Q$.

In D1 and D2 the type parameter is explicitly $K:\mathtt{Type}$, i.e. a type in the lowest universe, not a universe-polymorphic $K:\mathtt{Type}\ u$. In D3 the theorem itself has no explicit parameters, but the reference proposition `ProdFormula` that it proves also quantifies $K:\mathtt{Type}$.

## D1. `Formalism.DivisionValues.sum_log_embeddings_eq`

Let $K$ be a type with a field structure and a number-field structure. Let $a:K$ be an explicit element, and let $h_a:a\ne 0$ be an explicit hypothesis. Then

$$
\sum_{\sigma:K\to^{+*}\mathbb C}\operatorname{Real.log}\|\sigma(a)\|
=
\operatorname{Real.log}\left|\left((\operatorname{Algebra.norm}_{\mathbb Q} a:\mathbb Q):\mathbb R\right)\right|.
$$

The sum is over all ring homomorphisms $\sigma:K\to\mathbb C$; it is finite because $K$ is a number field. No total-complexity or star-ring assumption is used.

Proof. The proof begins with the standard identity
`Algebra.norm_eq_prod_embeddings ℚ ℂ a`, expressing the rational norm through the product of all embeddings into $\mathbb C$. It compares this with the complex embedding of the rational norm and identifies ring homomorphisms $K\to\mathbb C$ with rational-algebra homomorphisms via `RingHom.equivRatAlgHom`. Thus the complex cast of the rational norm is the product $\prod_\sigma \sigma(a)$. Taking complex norms gives

$$
\left|\left((\operatorname{Algebra.norm}_{\mathbb Q} a:\mathbb Q):\mathbb R\right)\right|
=
\prod_{\sigma:K\to^{+*}\mathbb C}\|\sigma(a)\|,
$$

using `norm_prod`. Since $a\ne0$, every embedding value $\sigma(a)$ is nonzero, so `Real.log_prod` converts the logarithm of this product into the required sum of logarithms.

## D2. `Formalism.DivisionValues.log_abs_norm_eq_two_sum`

Let $K$ be a type with a field structure, a number-field structure, and a totally-complex structure `IsTotallyComplex K`. Let $a:K$ be explicit and let $h_a:a\ne0$. Then

$$
\operatorname{Real.log}\left|\left((\operatorname{Algebra.norm}_{\mathbb Q} a:\mathbb Q):\mathbb R\right)\right|
=
2\sum_{v:\text{InfinitePlace }K}
\operatorname{Real.log}\|v.\mathrm{embedding}(a)\|.
$$

The sum is over the infinite places of $K$.

Proof. The proof starts from `NumberField.InfinitePlace.prod_eq_abs_norm a`, which expresses the absolute norm as a product over infinite places of the corresponding place values raised to their multiplicities. Under total complexness, every infinite place is complex, so `InfinitePlace.mult` together with `InfinitePlace.not_isReal_iff_isComplex` and `IsTotallyComplex.isComplex` shows that every multiplicity is $2$. The place values are nonzero because $a\ne0$, using `InfinitePlace.norm_embedding_eq`. Taking logarithms of the product and using `Real.log_prod`, then `Real.log_pow`, `InfinitePlace.norm_embedding_eq`, and `Finset.mul_sum`, the multiplicity $2$ factors out of every term. After pushing casts and rearranging, the result is the displayed identity.

## D3. `Formalism.DivisionValues.prod_formula'`

This theorem has no explicit hypotheses. Its conclusion is exactly the closed proposition `Formalism.DivisionValues.ProdFormula` from the reference material. After unfolding that proposition, it quantifies a type $K:\mathtt{Type}$ with field, number-field, star-ring, and totally-complex structures, together with a nonzero element $a:K$, and asserts the two-part finite-support/equality statement recorded in `ProdFormula` involving `lw`, `vw`, the infinite-place sum, and the height-one-spectrum finite sum.

Proof. The proof introduces arbitrary $K$ with the four typeclass assumptions and arbitrary $a\ne0$. It defines the fractional ideal

$$
I=\operatorname{FractionalIdeal.spanSingleton}_{\mathcal O_K}(a).
$$

Using `FractionalIdeal.spanSingleton_eq_zero_iff`, it proves $I\ne0$.

It then uses `FractionalIdeal.finite_factors I` to obtain the finite set of height-one primes $w$ for which the count `FractionalIdeal.count K w I` is nonzero. By definition, `vw w a` is exactly this count. Therefore the support of

$$
w\mapsto \operatorname{lw}(w)\cdot(\operatorname{vw}(w,a):\mathbb R)
$$

is contained in that finite set: if the count is zero, then `vw w a = 0` and the product is zero. This proves the finite-support conjunct of `ProdFormula`.

For the equality conjunct, the proof rewrites the finite sum over the support as an ordinary finite sum over the finite set of relevant primes. It shows that every absolute norm `Ideal.absNorm w.asIdeal` is nonzero as a real number, using `Ideal.absNorm_eq_zero_iff` and $w.ne_bot$.

Next it proves a product formula for the rational absolute norm:

$$
\left|\operatorname{Algebra.norm}_{\mathbb Q}(a)\right|
=
\prod_{w\in S}
\left(\operatorname{Ideal.absNorm}(w.asIdeal):\mathbb Q\right)^{\operatorname{count}(K,w,I)},
$$

where $S$ is the finite set of primes with nonzero count. This uses `FractionalIdeal.absNorm_span_singleton`, the definition of $I$, `FractionalIdeal.finprod_heightOneSpectrum_factorization'`, and `finprod_eq_prod_of_mulSupport_subset` to restrict the infinite product to $S$. Then it applies the absolute-norm map through the product using `map_prod`, `map_zpow₀`, and `FractionalIdeal.coeIdeal_absNorm`.

Taking real logarithms gives

$$
\operatorname{Real.log}\left|\left((\operatorname{Algebra.norm}_{\mathbb Q} a:\mathbb Q):\mathbb R\right)\right|
=
\sum_{w\in S}
\left(\operatorname{count}(K,w,I):\mathbb R\right)
\cdot
\operatorname{Real.log}\left(\operatorname{Ideal.absNorm}(w.asIdeal):\mathbb R\right),
$$

using `Real.log_prod` and `Real.log_zpow`; the nonzero base condition comes from the preceding absolute-norm nonvanishing.

The proof then invokes D2, `log_abs_norm_eq_two_sum K a ha`, which identifies the logarithm of the absolute norm with

$$
2\sum_{v:\text{InfinitePlace }K}\operatorname{Real.log}\|v.\mathrm{embedding}(a)\|.
$$

It also uses `Module.finrank_pos` to know that $\operatorname{finrank}_{\mathbb Q}K$ is positive, hence nonzero in $\mathbb R$. Finally it calculates

$$
\frac{2}{\operatorname{finrank}_{\mathbb Q}K}
\sum_{v:\text{InfinitePlace }K}
\operatorname{Real.log}\|v.\mathrm{embedding}(a)\|
=
\frac{
\operatorname{Real.log}\left|\operatorname{Algebra.norm}_{\mathbb Q}(a)\right|
}{
\operatorname{finrank}_{\mathbb Q}K
}
=
\sum_{w\in S}
\operatorname{lw}(w)\cdot(\operatorname{vw}(w,a):\mathbb R),
$$

using the definition of `lw`, the equality `vw w a = count K w I`, `Finset.sum_div`, and elementary ring rearrangement. This completes the equality conjunct of `ProdFormula`.
