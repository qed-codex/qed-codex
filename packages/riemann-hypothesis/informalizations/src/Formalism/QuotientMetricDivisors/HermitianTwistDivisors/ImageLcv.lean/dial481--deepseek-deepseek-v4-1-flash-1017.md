---
module: "src/Formalism/QuotientMetricDivisors/HermitianTwistDivisors/ImageLcv.lean"
declarations: ["Formalism.DivisionValues.imageLcv_mem_locP", "Formalism.DivisionValues.localization_map'", "Formalism.DivisionValues.imageLcv_len_map", "Formalism.DivisionValues.imageLcv_lidx_map", "Formalism.DivisionValues.idxLcv_lidx_add", "Formalism.DivisionValues.imageLcv_std_eq", "Formalism.DivisionValues.imageLcv_std_li", "Formalism.DivisionValues.imageLcv_std_lat", "Formalism.DivisionValues.imageLcv_gram_ne", "Formalism.DivisionValues.imageLcv_of", "Formalism.DivisionValues.idxLcv_of"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "93661ae3b305889acf6268577a789dc967e13b559957fbbe0eb5350772400ade", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 11, "undecided": 0, "verified": 11, "wrong": 0}
---

# Setting

The module is in the namespace `Formalism.DivisionValues` and lies in a noncomputable section. It opens `Module`, `NumberField`, and `IsDedekindDomain`, and uses the scoped notations for `Matrix` and `ComplexOrder`. There are no new definitions in this module, only theorems.

The module has three ambient variable blocks:

1. In the section `SlopeTestRemainingChoices`, the types $R,W$ are universe-polymorphic, with $R$ a commutative ring, $W$ an additive commutative group, and $W$ an $R$-module. The declarations D1–D4 use these assumptions.
2. In the section `Add`, the types $R,K,V$ are universe-polymorphic, with $R$ a commutative ring and Dedekind domain, $K$ a field, $R$ an algebra over $K$ in the sense that there is an algebra map $R\to K$, $K$ a fraction field of $R$, $V$ an additive commutative group with compatible $K$-module and $R$-module structures satisfying the scalar tower condition. The declaration D5 uses these assumptions.
3. In the section `Main`, $K$ is a type in `Type` (not an arbitrary universe), with $K$ a field, a number field, and a star ring. D6–D8 use these assumptions. D9 additionally assumes $K$ is totally complex.

After the `Main` section, D10 and D11 have no extra ambient variables. They are implications between the propositions `Formalism.DivisionValues.LcvBasis`, `Formalism.DivisionValues.ImageLcv`, and `Formalism.DivisionValues.IdxLcv`.

Notation used below: $\mathcal O_K$ is the ring of integers of $K$; `HeightOneSpectrum (𝓞 K)` is the type of height-one prime ideals of $\mathcal O_K$; `InfinitePlace K` is the set of infinite places of $K$; `p.primeCompl` is the submonoid of elements of $R$ not in a prime ideal $p$; and $e_i$ denotes the standard vector with $1$ in coordinate $i$ and $0$ elsewhere.

---

## D1. `Formalism.DivisionValues.imageLcv_mem_locP`

Let $R$ be a commutative ring, $W$ an $R$-module, $p$ a prime ideal of $R$, $A$ an $R$-submodule of $W$, and $x\in W$. Then

$$
x\in \operatorname{localization}_2(p,A)
\quad\Longleftrightarrow\quad
\exists s\in p.\mathrm{primeCompl},\; s\cdot x\in A.
$$

Here $\operatorname{localization}_2(p,A)$ is `Formalism.HermitianLatticesTheory.localization₂ p A`.

The proof is definitional: the theorem is proved by reflexivity of iff after unfolding the definition of `localization₂`, which is `locS p.primeCompl A`. No earlier theorem is used.

---

## D2. `Formalism.DivisionValues.localization_map'`

Let $R$ be a commutative ring, $W$ an $R$-module, $p$ a prime ideal of $R$, $f:W\simeq W$ an $R$-linear equivalence, and $A$ an $R$-submodule of $W$. Then

$$
\operatorname{localization}_2\bigl(p,\, f(A)\bigr)
=
f\bigl(\operatorname{localization}_2(p,A)\bigr),
$$

where $f(A)$ is the image submodule of $A$ under $f$.

The proof extends the equality of submodules by membership. For $x\in W$, it rewrites $x\in f(\operatorname{localization}_2(p,A))$ using `Submodule.mem_map_equiv`, and rewrites membership in `localization₂` on both sides using D1. Each direction transfers the witness $s\in p.\mathrm{primeCompl}$ along the equivalence $f$, using compatibility of scalar multiplication with the linear equivalence (`map_smul`).

---

## D3. `Formalism.DivisionValues.imageLcv_len_map`

Let $R$ be a commutative ring, $W$ an $R$-module, $f:W\simeq W$ an $R$-linear equivalence, and $X,Y$ be $R$-submodules of $W$. Write $X^f=f(X)$ and $Y^f=f(Y)$. Then the $R$-module length of the quotient of $X^f$ by the preimage of $Y^f$ under the inclusion $X^f\hookrightarrow W$ equals the $R$-module length of the quotient of $X$ by the preimage of $Y$ under the inclusion $X\hookrightarrow W$. Equivalently,

$$
\operatorname{length}_R\!\left(X^f \big/ (X^f\cap Y^f)\right)
=
\operatorname{length}_R\!\left(X \big/ (X\cap Y)\right).
$$

The proof constructs an $R$-linear equivalence between these two quotient modules induced by $f$. It uses `Submodule.Quotient.equiv` with the submodule map `f.submoduleMap X`, checks that the quotient submodule is carried correctly, and then applies `LinearEquiv.length_eq` to conclude equality of module lengths. The verification of the quotient submodule uses `Submodule.mem_comap`, `Submodule.mem_map_of_mem`, `Submodule.mem_map_equiv`, and the inverse equivalence $f^{-1}$.

---

## D4. `Formalism.DivisionValues.imageLcv_lidx_map`

Let $R$ be a commutative ring, $W$ an $R$-module, $p$ a prime ideal of $R$, $f:W\simeq W$ an $R$-linear equivalence, and $A,B$ be $R$-submodules of $W$. Then

$$
\operatorname{lidx}_p\bigl(f(A),f(B)\bigr)
=
\operatorname{lidx}_p(A,B),
$$

where $\operatorname{lidx}$ is `Formalism.HermitianLatticesTheory.lidx`.

The proof first uses injectivity of $f$ to get

$$
f(A)\cap f(B)=f(A\cap B),
$$

via `Submodule.map_inf`. It then unfolds `lidx` and `locLen`. After rewriting the meet, it applies D2 three times to move localization through the equivalence, and applies D3 twice to compare the quotient lengths. This shows the two `locLen` terms defining `lidx` are unchanged, hence the indices are equal.

---

## D5. `Formalism.DivisionValues.idxLcv_lidx_add`

Let $R$ be a Dedekind domain, $K$ a field containing $R$ as a fraction field, and $V$ a $K$-module and $R$-module satisfying the scalar tower condition. Let $p$ be a prime ideal of $R$. Let $A,B,C$ be $R$-submodules of $V$, and assume each of $A,B,C$ is a $K$-lattice, i.e. satisfies `Submodule.IsLattice K`. Then

$$
\operatorname{lidx}_p(A,C)
=
\operatorname{lidx}_p(A,B)+\operatorname{lidx}_p(B,C),
$$

where $\operatorname{lidx}$ is `Formalism.HermitianLatticesTheory.lidx`.

For the proof, let $D=A\cap B\cap C$. The argument first proves a finiteness lemma: if $X$ is finitely generated and the localization of $Y$ at the nonzero divisors of $R$ is the whole space, then the relevant quotient length

$$
\operatorname{length}_R\!\left(
\operatorname{localization}_2(p,X)\big/
\operatorname{comap}\bigl(\operatorname{localization}_2(p,Y)\bigr)
\right)
$$

is not $\top$. This uses `indexBasic_denom` to find a nonzero divisor, and `indexBasic_finLen` together with `Module.length_ne_top_iff` to get finite length.

Next it applies `indexBasic_locS_top` to $A$, $B$, and $C$, using that each is a lattice and hence has span $K$-top. It obtains that the localization at the nonzero divisors of each is the whole space. Using `locBasic_locS_inf`, it also obtains the same for $D=A\cap B\cap C$. The finite-generation hypotheses come from `Submodule.IsLattice.fg`. Then the relevant quotient lengths for the pairs $(A,D)$, $(B,D)$, and $(C,D)$ are finite.

Finally it applies `indexBasic_lidx_via` three times:
- to $A,C,D$,
- to $A,B,D$,
- to $B,C,D$,
with the appropriate inequalities among $D,A,B,C$. This rewrites each `lidx` as a difference of two `locLen` values. The resulting numerical identity is closed by `ring`.

---

## D6. `Formalism.DivisionValues.imageLcv_std_eq`

Let $K$ be a field, a number field, and a star ring, and let $d$ be a natural number. Then the function

$$
i\in \operatorname{Fin}d \longmapsto e_i,
$$

where $e_i$ is the vector in $K^d$ with $1$ in coordinate $i$ and $0$ elsewhere, is exactly the underlying function of the standard basis `Pi.basisFun K (Fin d)`.

The proof is by function extensionality. It applies `Pi.basisFun_apply` to identify the value of the standard basis at each coordinate.

---

## D7. `Formalism.DivisionValues.imageLcv_std_li`

Let $K$ be a field, a number field, and a star ring, and let $d$ be a natural number. Then the standard vectors

$$
e_i\in K^d,\qquad i\in \operatorname{Fin}d,
$$

are linearly independent over $K$.

The proof rewrites the family of standard vectors using D6, identifying it with the standard basis `Pi.basisFun K (Fin d)`. It then invokes the standard fact that a basis is linearly independent.

---

## D8. `Formalism.DivisionValues.imageLcv_std_lat`

Let $K$ be a field, a number field, and a star ring, and let $d$ be a natural number. Let

$$
S_d=\operatorname{span}_{\mathcal O_K}\{e_i : i\in \operatorname{Fin}d\}
$$

be the $\mathcal O_K$-submodule of $K^d$ generated by the standard vectors. Then $S_d$ is a $K$-lattice, i.e. it satisfies `Submodule.IsLattice K`.

The proof verifies the two components of the lattice predicate. Finite generation follows because $S_d$ is the span of the finite range of the standard-vector family, using `Submodule.fg_span` and `Set.finite_range`. The condition that the $K$-span is the whole space is proved by rewriting with `Submodule.span_span_of_tower`, then using D6 to identify the standard vectors with the standard basis, and finally using that the standard basis spans $K^d$.

---

## D9. `Formalism.DivisionValues.imageLcv_gram_ne`

Let $K$ be a totally complex number field with a star-ring structure, let $d$ be a natural number, and let

$$
X:\operatorname{InfinitePlace}K \to M_d(\mathbb C)
$$

be a family of complex $d\times d$ matrices such that for every infinite place $v$, $\det X(v)$ is a unit. Let $e:\operatorname{Fin}d\to \operatorname{Fin}d\to K$ be a family of $d$ vectors in $K^d$ which is linearly independent over $K$. For every infinite place $v$, the real part of the determinant of the Gram matrix `gram X v e` is nonzero:

$$
\operatorname{Re}\bigl(\det(\operatorname{gram}(X,v,e))\bigr)\neq 0.
$$

The proof uses `Formalism.HN.height_gram_determinant` applied to the standard basis of $K^d$, the family $X$, the hypothesis that all determinants are units, the dimension $d$, and the linearly independent family $e$. This gives an identity for the real determinant of the Gram matrix. It then applies `Formalism.HN.place_lattice_structure` to the standard basis, $X$, and the $\mathcal O_K$-span of the range of $e$; finite generation of that span is supplied by `Submodule.fg_span` and `Set.finite_range`. The resulting positivity statement for a product over infinite places is rewritten using the determinant identity. Since the product is nonzero, every factor is nonzero, and evaluating at the chosen place $v$ gives the claimed nonzero real part.

---

## D10. `Formalism.DivisionValues.imageLcv_of`

Let $h$ be a proof of `Formalism.DivisionValues.LcvBasis`. Then `Formalism.DivisionValues.ImageLcv` holds. Equivalently, under the hypothesis `LcvBasis`, for every totally complex number field $K$, every $d$, every two families $X_S,X_T$ of complex $d\times d$ matrices indexed by infinite places with unit determinants everywhere, every matrix $\varphi$ over $K$ with unit determinant, and every $K$-lattice $L\subseteq K^d$, one has

$$
\operatorname{lcv}\bigl(X_T,\operatorname{matLat}(\varphi,L)\bigr)
=
\operatorname{lcv}(X_S,L)
+
\frac{2}{\operatorname{finrank}_{\mathbb Q}K}
\sum_{v\in \operatorname{InfinitePlace}K}
\log\bigl(\operatorname{detRatio}(X_S,X_T,\varphi,v)\bigr).
$$

The proof proceeds as follows. From the unit determinant of $\varphi$, it obtains that $\varphi$ is a unit matrix, hence that multiplication by $\varphi$ is both injective and surjective. It packages the $\mathcal O_K$-linear map given by multiplication by $\varphi$ as a linear equivalence $f$ of $K^d$. For every $\mathcal O_K$-submodule $A$, it shows

$$
\operatorname{matLat}(\varphi,A)=f(A).
$$

It also shows that the images under $\varphi$ of the standard vectors are linearly independent, using D7 and injectivity of multiplication by $\varphi$. It proves that the $\mathcal O_K$-span of these images is exactly $\operatorname{matLat}(\varphi,S_d)$, where $S_d$ is the $\mathcal O_K$-span of the standard vectors. It then checks that $\operatorname{matLat}(\varphi,L)$ is a $K$-lattice: finite generation follows from the finite generation of $L$, and the $K$-span is top because $\varphi$ is surjective.

Now it applies the hypothesis `LcvBasis` twice:
- to $X_T$, the lattice $\operatorname{matLat}(\varphi,L)$, and the $\varphi$-images of the standard vectors;
- to $X_S$, the lattice $L$, and the standard vectors.

These give two formulas for the corresponding `lcv` values as an infinite-place term plus a height-one-prime index sum. For each height-one prime $w$, the indices in the first formula are identified with those in the second formula. This identification uses the equality of spans, the equality $\operatorname{matLat}(\varphi,A)=f(A)$, and D4, which says that `lidx` is invariant under simultaneously applying the linear equivalence $f$ to both arguments.

After this index identification, the two `LcvBasis` formulas are rewritten against each other. To separate the logarithms of `detRatio`, the proof uses D9 to know that the relevant real determinants of Gram matrices are nonzero, so that `Real.log` of a quotient is the difference of logarithms. Subtracting the two formulas and rearranging the finite sums gives the required `ImageLcv` identity.

---

## D11. `Formalism.DivisionValues.idxLcv_of`

Let $h$ be a proof of `Formalism.DivisionValues.LcvBasis`. Then `Formalism.DivisionValues.IdxLcv` holds. Equivalently, under the hypothesis `LcvBasis`, for every totally complex number field $K$, every $d$, every family $X$ of complex $d\times d$ matrices indexed by infinite places with unit determinants everywhere, and every two $K$-lattices $A,B\subseteq K^d$, the support of

$$
w\longmapsto l_w\cdot \operatorname{idx}_w(A,B)
$$

is finite, and

$$
\operatorname{lcv}(X,B)
=
\operatorname{lcv}(X,A)
+
2\sum_{w}^{f} l_w\,\operatorname{idx}_w(A,B),
$$

where the sum is the finite sum over height-one primes $w$ of $K$, and $\operatorname{idx}_w(A,B)$ is `Formalism.DivisionValues.idx w A B`, i.e. the localization index `lidx w.asIdeal A B`.

The proof first fixes the standard lattice

$$
S=\operatorname{span}_{\mathcal O_K}\{e_i : i\in \operatorname{Fin}d\}.
$$

By D7 the standard vectors are linearly independent over $K$, and by D8 their $\mathcal O_K$-span $S$ is a $K$-lattice. The hypothesis `LcvBasis` is then applied twice with this same linearly independent family of standard vectors:
- to the lattice $A$, giving a formula for $\operatorname{lcv}(X,A)$ with index sum against $S$;
- to the lattice $B$, giving a formula for $\operatorname{lcv}(X,B)$ with index sum against $S$.

Both formulas have the same infinite-place term, since the family of vectors used is the same standard family.

For every height-one prime $w$, D5 gives the additivity

$$
\operatorname{idx}_w(S,B)
=
\operatorname{idx}_w(S,A)+\operatorname{idx}_w(A,B),
$$

because $S,A,B$ are all $K$-lattices. Therefore the function

$$
w\longmapsto l_w\,\operatorname{idx}_w(A,B)
$$

is the difference of the two functions

$$
w\longmapsto l_w\,\operatorname{idx}_w(S,B)
\quad\text{and}\quad
w\longmapsto l_w\,\operatorname{idx}_w(S,A).
$$

Each of the latter has finite support by the two applications of `LcvBasis`, so their difference has finite support by `Function.support_sub` and finiteness of the union of the supports.

Finally, the identity

$$
\operatorname{idx}_w(S,B)
=
\operatorname{idx}_w(S,A)+\operatorname{idx}_w(A,B)
$$

is used to split the index sum for $S,B$. Substituting the two `LcvBasis` formulas, cancelling the common infinite-place term, and using finite-sum additivity for the finite supports gives the desired formula

$$
\operatorname{lcv}(X,B)
=
\operatorname{lcv}(X,A)
+
2\sum_w^f l_w\,\operatorname{idx}_w(A,B).
$$
