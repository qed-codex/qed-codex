---
module: "src/Lib/DiscreteSeries/Haar/GramCoordinates.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "0cc981f34cdd0710d825bef2fb6f0b86ef90730faf347421a426430b3de7f523", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 45, "undecided": 37, "verified": 1, "wrong": 7}
---

# Setting

All declarations lie in `namespace New`, inside a `noncomputable section`.

The following namespaces are open: `Matrix`, `MeasureTheory`, `Measure`, `Complex`, `Fintype`, `ENNReal`, `Norms.L2Operator`, `Filter`, `Topology`.

Notation in force:
- $Z^{\mathsf H}$ is the conjugate transpose.
- $I$ is the imaginary unit.
- $\|\cdot\|_e$ is the extended (ℝ≥0∞-valued) norm.
- $\int^-$ is the lower Lebesgue integral.

Ambient variables are $\iota, n, n_1, n_2$, all in `Type` (not an arbitrary universe).

Every auxiliary type named below is also in `Type`: $\kappa$, $R$ (in `toCol` and the declarations using it), $l, m, k$, and $X$ in `Measurable.matrix_mul`. The exceptions are the types $V$ in D25 and D35, which are `Type*`.

Measure structure used throughout:
- A matrix type $\mathrm{Matrix}\ m\ n\ R$ carries the product σ-algebra and the product ("pi") `volume`.
- Products of matrix spaces carry the product measure.
- Matrices over $\mathbb C$ and $\mathbb R$ carry additive Haar measures, with the Gaussian normalisations from the reference material.

From the line `variable [Fintype ι] [DecidableEq n]` through the end of the section `Hermitian` (D22–D44), the assumptions `Fintype ι` and `DecidableEq n` are in force. They are included only in those declarations that use them. After the declaration D41, `[Fintype n]` is also a section variable until the section closes. The theorem D40 explicitly omits `DecidableEq n`.

---

## D1. `New.joinCols`

For an equivalence $e : n_1 \oplus n_2 \simeq n$ (explicit), with $\iota$ implicit, `joinCols e` is an $\mathbb R$-linear equivalence
$$\mathrm{Matrix}\ \iota\ n_1\ \mathbb C \times \mathrm{Matrix}\ \iota\ n_2\ \mathbb C \;\simeq_{\mathbb R}\; \mathrm{Matrix}\ \iota\ n\ \mathbb C.$$

- Forward map: $(P_1,P_2)$ is sent to the block matrix `fromCols P₁ P₂` (columns indexed by $n_1\oplus n_2$) with its columns re-indexed along $e^{-1}$. Column $e(\mathrm{inl}\,a)$ is column $a$ of $P_1$, and column $e(\mathrm{inr}\,b)$ is column $b$ of $P_2$.
- Inverse: $Y \mapsto (Y_{\cdot, e(\mathrm{inl}\,\cdot)},\; Y_{\cdot, e(\mathrm{inr}\,\cdot)})$.

Additivity, real homogeneity and the two inverse laws are checked entrywise, using surjectivity of $e$.

## D2. `New.continuous_joinCols`

Assumptions: `Fintype ι`, `Fintype n₁`, `Fintype n₂`, and $e : n_1\oplus n_2\simeq n$ (explicit).
Conclusion: `joinCols e` is continuous. It is tagged for `fun_prop`.
Proof: it is a linear map between finite-dimensional real spaces, hence continuous.

## D3. `New.measurePreserving_joinCols`

Assumptions: `Fintype ι`, `Fintype n`, `Fintype n₁`, `Fintype n₂`, and $e : n_1 \oplus n_2\simeq n$.
Conclusion: `joinCols e` is measure preserving from the product `volume` on $\mathrm{Matrix}\,\iota\,n_1\,\mathbb C\times\mathrm{Matrix}\,\iota\,n_2\,\mathbb C$ to `volume` on $\mathrm{Matrix}\,\iota\,n\,\mathbb C$.

Proof:
1. Classical decidability is used.
2. The sum of $\|Y_{ab}\|^2$ over $\iota\times n$ for $Y=$ `joinCols e p` equals the corresponding sum for $p.1$ plus that for $p.2$. This uses reindexing the sum along $e$ and additivity of finite sums.
3. The product measure on the domain is an additive Haar measure (`prod.instIsAddHaarMeasure`).
4. `New.HasGaussianIntegral.measurePreserving` is applied to the linear equivalence `joinCols e`, with the norm identity from step 2 as its hypothesis.

## D4. `New.measurePreserving_fromRows`

Assumptions: `Fintype l`, `Fintype m`, `Fintype k`.
Conclusion: $p\mapsto$ `fromRows p.1 p.2` is measure preserving from $\mathrm{Matrix}\,l\,k\,\mathbb C\times\mathrm{Matrix}\,m\,k\,\mathbb C$ to $\mathrm{Matrix}\,(l\oplus m)\,k\,\mathbb C$.
Proof: it is exactly `volume_measurePreserving_sumPiEquivProdPi_symm`, applied to the constant family $k\to\mathbb C$.

## D5. `New.mul_joinCols`

Assumptions: `Fintype ι`; $l$ a type; $e: n_1\oplus n_2\simeq n$; $A:\mathrm{Matrix}\,l\,\iota\,\mathbb C$; $x:\mathrm{Matrix}\,\iota\,n_1\,\mathbb C$; $y:\mathrm{Matrix}\,\iota\,n_2\,\mathbb C$.
Conclusion: $A\cdot \mathrm{joinCols}\,e\,(x,y)=\mathrm{joinCols}\,e\,(A x, A y)$.
Proof: compare entries, using surjectivity of $e$ to reduce to the entries $e(\mathrm{inl}\,a)$ and $e(\mathrm{inr}\,b)$. Then unfold `joinCols` and the matrix product.

## D6. `New.toCol`

Parameters: types $\kappa, R$ (explicit), with `TopologicalSpace R`.
`toCol κ R` is a homeomorphism $(\kappa\to R)\simeq_t \mathrm{Matrix}\,\kappa\,\mathrm{Unit}\,R$. It is the coordinatewise application of the inverse of the canonical homeomorphism $(\mathrm{Unit}\to R)\simeq_t R$. It turns a vector into a one-column matrix.

## D7. `New.toCol_apply` (simp)

For $v:\kappa\to R$, $i:\kappa$, $u:\mathrm{Unit}$: $\mathrm{toCol}\,\kappa\,R\,v\,i\,u=v\,i$. It holds by reflexivity.

## D8. `New.measurePreserving_toCol`

Assumptions: $\kappa,R$ explicit; `Fintype κ`, `TopologicalSpace R`, `MeasureSpace R`, and `volume` on $R$ is σ-finite.
Conclusion: `toCol κ R` is measure preserving.
Proof: `volume_preserving_pi` applied to the coordinatewise maps, each being the inverse of the measure-preserving map `volume_preserving_funUnique Unit R`.

## D9. `New.toCorner`

For a type $\kappa$ (explicit), `toCorner κ` is a homeomorphism
$$((\kappa\to\mathbb C)\times\mathbb R)\simeq_t \mathrm{Matrix}\,\kappa\,\mathrm{Unit}\,\mathbb C\times\mathrm{Matrix}\,\mathrm{Unit}\,\mathrm{Unit}\,\mathbb R.$$
It is the product of `toCol κ ℂ` on the first factor with, on the second, the inverse of $(\mathrm{Unit}\to\mathbb R)\simeq_t\mathbb R$ followed by `toCol Unit ℝ`.

## D10. `New.toCorner_apply`

$\mathrm{toCorner}\,\kappa\,(v,r)=(\mathrm{toCol}\,\kappa\,\mathbb C\,v,\ \mathrm{toCol}\,\mathrm{Unit}\,\mathbb R\,(\lambda\_.\,r))$ for $v:\kappa\to\mathbb C$, $r\in\mathbb R$. It holds by reflexivity.

## D11. `New.measurePreserving_toCorner`

Assumption: `Fintype n` (the ambient $n$).
Conclusion: `toCorner n` is measure preserving.
Proof: the product of `measurePreserving_toCol n ℂ` with the composite of the inverse of `volume_preserving_funUnique Unit ℝ` and `measurePreserving_toCol Unit ℝ`.

## D12. `New.joinCol`

Parameters: $e:n_1\oplus\mathrm{Unit}\simeq n$ and $p:\mathrm{Matrix}\,\iota\,n_1\,\mathbb C\times(\iota\to\mathbb C)$.
Value: the matrix in $\mathrm{Matrix}\,\iota\,n\,\mathbb C$ given by $\mathrm{joinCols}\,e\,(p.1,\ \mathrm{toCol}\,\iota\,\mathbb C\,p.2)$. This is $p.1$ with the vector $p.2$ adjoined as the column at index $e(\mathrm{inr}\ ())$.

## D13. `New.joinCol_inl` (simp)

For $e$, $p$, $i:\iota$, $a:n_1$: $\mathrm{joinCol}\,e\,p\,i\,(e(\mathrm{inl}\,a))=p.1\,i\,a$.
Proof: unfold the definitions and simplify.

## D14. `New.joinCol_inr` (simp)

$\mathrm{joinCol}\,e\,p\,i\,(e(\mathrm{inr}\ ()))=p.2\,i$.
Proof: unfold the definitions and simplify.

## D15. `New.continuous_joinCol`

Assumptions: `Fintype ι`, `Fintype n₁`, $e:n_1\oplus\mathrm{Unit}\simeq n$.
Conclusion: `joinCol e` is continuous. It is tagged `fun_prop`.
Proof: composite of `continuous_joinCols e` with the continuous map $p\mapsto(p.1,\mathrm{toCol}\,p.2)$.

## D16. `New.measurePreserving_joinCol`

Assumptions: `Fintype ι`, `Fintype n`, `Fintype n₁`, $e:n_1\oplus\mathrm{Unit}\simeq n$.
Conclusion: `joinCol e` is measure preserving from the product volume to the volume on $\mathrm{Matrix}\,\iota\,n\,\mathbb C$.
Proof: composite of the product of the identity with `measurePreserving_toCol ι ℂ` and `measurePreserving_joinCols e`.

## D17. `New.mul_toCol`

Assumptions: `Fintype ι`; $l$ a type; $A:\mathrm{Matrix}\,l\,\iota\,\mathbb C$; $v:\iota\to\mathbb C$.
Conclusion: $A\cdot\mathrm{toCol}\,\iota\,\mathbb C\,v=\mathrm{toCol}\,l\,\mathbb C\,(A\,v)$, where $A\,v$ is the matrix–vector product. It holds by reflexivity.

## D18. `New.mul_joinCol`

Assumptions: `Fintype ι`; $e:n_1\oplus\mathrm{Unit}\simeq n$; $A:\mathrm{Matrix}\,l\,\iota\,\mathbb C$; $Y:\mathrm{Matrix}\,\iota\,n_1\,\mathbb C$; $v:\iota\to\mathbb C$.
Conclusion: $A\cdot\mathrm{joinCol}\,e\,(Y,v)=\mathrm{joinCol}\,e\,(AY,\ A v)$.
Proof: unfold `joinCol`, then rewrite with `mul_joinCols` and `mul_toCol`.

## D19. `New.toCorner_symm_apply`

For $B:\mathrm{Matrix}\,\kappa\,\mathrm{Unit}\,\mathbb C$ and $D:\mathrm{Matrix}\,\mathrm{Unit}\,\mathrm{Unit}\,\mathbb R$:
$$(\mathrm{toCorner}\,\kappa)^{-1}(B,D)=\big(a\mapsto B\,a\,(),\ D\,()\,()\big).$$
It holds by reflexivity.

## D20. `New.volume_eq_dirac_of_isEmpty`

Assumptions: `Fintype ι`, `Fintype n`, $R$ a type with `MeasureSpace R` and σ-finite `volume`, `IsEmpty n`, and $Y:\mathrm{Matrix}\,\iota\,n\,R$.
Conclusion: `volume` on $\mathrm{Matrix}\,\iota\,n\,R$ equals the Dirac measure at $Y$.
Proof:
1. Two measures agree if they agree on singletons (`ext_iff_singleton`).
2. Since $n$ is empty, the matrix space is nonempty and a subsingleton, so every singleton $\{Z\}$ is the whole space.
3. The Dirac measure of the whole space is 1.
4. The pi measure of the whole space is a product over $\iota$ of the pi measures of the whole spaces of functions $n\to R$. Each of these is 1, because $n$ is empty. So the total product is 1.

## D21. `New.measurePreserving_conjTranspose`

Assumptions: `Fintype ι`, `Fintype n`, `DecidableEq ι`, `DecidableEq n`.
Conclusion: $b\mapsto b^{\mathsf H}$ is measure preserving from $\mathrm{Matrix}\,\iota\,n\,\mathbb C$ to $\mathrm{Matrix}\,n\,\iota\,\mathbb C$.
Proof:
1. $\sum_{a,i}\|b^{\mathsf H}_{ai}\|^2=\sum_{i,a}\|b_{ia}\|^2$, by exchanging the order of summation.
2. $b\mapsto b^{\mathsf H}$ is made into an ℝ-linear equivalence, using `conjTransposeAddEquiv` and the fact that conjugation is trivial on real scalars.
3. `HasGaussianIntegral.measurePreserving` is applied with the identity from step 1.

---

(Section `Hermitian` begins.)

## D22. `Measurable.matrix_mul` (root namespace; tagged `fun_prop`)

Assumptions: `Fintype ι` (section), `Fintype n`, `DecidableEq n`, a measurable space $X$ (in `Type`), `Fintype n₁`, and maps $A:X\to\mathrm{Matrix}\,\iota\,n_1\,\mathbb C$, $B:X\to\mathrm{Matrix}\,n_1\,n\,\mathbb C$ with $A$ and $B$ measurable.
Conclusion: $x\mapsto A(x)B(x)$ is measurable.
Proof: matrix multiplication on the product of matrix spaces is continuous, hence measurable (the Borel structure agrees with the product one). It is composed with the pairing $x\mapsto(A x, B x)$, which is measurable.

## D23. `New.measurable_matrix_det`

Assumption: `Fintype n`.
Conclusion: $Z\mapsto\det Z$ is measurable on $\mathrm{Matrix}\,n\,n\,\mathbb C$. It is tagged `fun_prop`.
Proof: the determinant is continuous.

## D24. `New.measurable_matrix_inv`

Assumption: `Fintype n`.
Conclusion: $Z\mapsto Z^{-1}$ is measurable on $\mathrm{Matrix}\,n\,n\,\mathbb C$. It is tagged `fun_prop`.
Proof: unfold the inverse as $\mathrm{Ring.inverse}(\det Z)\cdot\operatorname{adj}Z$ and rewrite the ring inverse as the field inverse. The result is then measurable by `fun_prop`.

## D25. `New.lintegral_eq_abs_det_mul_comp`

Assumptions: $V$ is a `Type*` with `NormedAddCommGroup`, `NormedSpace ℝ`, `FiniteDimensional ℝ`, `MeasurableSpace` and `BorelSpace`. The measure $\mu$ (explicit) is an additive Haar measure. $T:V\to_{\mathbb R}V$ is linear with $\det T\neq0$. $K:V\to[0,\infty]$ is measurable.
Conclusion:
$$\int^-K\,d\mu=\mathrm{ofReal}|\det T|\cdot\int^-K(Ty)\,d\mu.$$
Proof:
1. First show $\int^-K(Ty)\,d\mu=\mathrm{ofReal}|\det T^{-1}|\cdot\int^-K\,d\mu$. This uses `lintegral_map` with the continuity of $T$ (hence measurability), the fact that the pushforward of a Haar measure under $T$ is a scalar multiple $|\det T^{-1}|\cdot\mu$ (`map_linearMap_addHaar_eq_smul_addHaar`), and `lintegral_smul_measure`.
2. Substitute this into the goal and combine the two real factors via `ofReal_mul` and `abs_mul`. Their product is $|\det T\cdot(\det T)^{-1}|=1$.

## D26. `New.lintegral_eq_det_mul_comp_mul_mul`

Assumptions: `Fintype n`, `DecidableEq ι` (plus `Fintype ι` from the section), $P:\mathrm{Matrix}\,\iota\,\iota\,\mathbb C$, $Q:\mathrm{Matrix}\,n\,n\,\mathbb C$, with $\det P\neq0$ and $\det Q\neq0$, and $K:\mathrm{Matrix}\,\iota\,n\,\mathbb C\to[0,\infty]$ measurable.
Conclusion:
$$\int^-K(y)\,dy=\|\det P\|_e^{2\,\mathrm{card}\,n}\cdot\|\det Q\|_e^{2\,\mathrm{card}\,\iota}\cdot\int^-K(PyQ)\,dy.$$
Proof:
1. Let $L$ be the real-linear endomorphism $y\mapsto PyQ$, namely right multiplication by $Q$ composed with left multiplication by $P$.
2. By `det_mulLeft_mulRight_real`, $\det L=\|\det P\|^{2\,\mathrm{card}\,n}\|\det Q\|^{2\,\mathrm{card}\,\iota}$. This is nonzero by positivity.
3. Apply D25 with $\mu=$ `volume`.
4. Convert `ofReal` of the powers of norms into extended-norm powers using `ENNReal.ofReal_mul` and `ENNReal.ofReal_pow`.

## D27. `New.hermOfReal`

Parameter: $t:\mathrm{Matrix}\,n\,n\,\mathbb R$ (with `DecidableEq n`).
Value: $-I\cdot\mathrm{skewOfReal}(t)\in\mathrm{Matrix}\,n\,n\,\mathbb C$.

## D28. `New.gramCoords`

Parameters: $J:\mathrm{Matrix}\,\iota\,\iota\,\mathbb C$ and $Y:\mathrm{Matrix}\,\iota\,n\,\mathbb C$ (with `DecidableEq n`).
Value: $\mathrm{skewCoords}\big(I\cdot(Y^{\mathsf H}JY)\big)\in\mathrm{Matrix}\,n\,n\,\mathbb R$.

## D29. `New.conjTranspose_hermOfReal` (simp)

For $t:\mathrm{Matrix}\,n\,n\,\mathbb R$: $(\mathrm{hermOfReal}\,t)^{\mathsf H}=\mathrm{hermOfReal}\,t$.
Proof: unfold and simplify with `conjTranspose_smul`. The conjugate of $-I$ is $I$, and $\mathrm{skewOfReal}\,t$ is skew-hermitian (`New.conjTranspose_skewOfReal`), so the two sign changes cancel.

## D30. `New.skewCoords_I_smul_hermOfReal` (simp)

For $t:\mathrm{Matrix}\,n\,n\,\mathbb R$: $\mathrm{skewCoords}(I\cdot\mathrm{hermOfReal}\,t)=t$.
Proof: unfold, combine the scalars ($I\cdot(-I)=1$) with `smul_smul`, and use `New.skewCoords_skewOfReal`.

## D31. `New.hermOfReal_gramCoords`

Assumptions: $J:\mathrm{Matrix}\,\iota\,\iota\,\mathbb C$ is hermitian ($\mathrm{IsHermitian}$), and $Y:\mathrm{Matrix}\,\iota\,n\,\mathbb C$.
Conclusion: $\mathrm{hermOfReal}(\mathrm{gramCoords}\,J\,Y)=Y^{\mathsf H}JY$.
Proof:
1. Show that $I\cdot(Y^{\mathsf H}JY)$ is skew-hermitian. This uses $J^{\mathsf H}=J$, `conjTranspose_smul`, and associativity of the matrix product.
2. Apply `New.skewOfReal_skewCoords` to this skew-hermitian matrix.
3. Multiply by $-I$, using $-I\cdot I=1$ by `smul_smul`.

## D32. `New.continuous_gramCoords`

Assumption: `Fintype n`. For $J:\mathrm{Matrix}\,\iota\,\iota\,\mathbb C$ (explicit): $\mathrm{gramCoords}\,J:\mathrm{Matrix}\,\iota\,n\,\mathbb C\to\mathrm{Matrix}\,n\,n\,\mathbb R$ is continuous. It is tagged `fun_prop`.
Proof: `skewCoords` is a linear map on a finite-dimensional space, hence continuous. It is composed with the continuous map $Y\mapsto I\cdot Y^{\mathsf H}JY$.

## D33. `New.continuous_hermOfReal`

Assumption: `Fintype n`. The map $\mathrm{hermOfReal}:\mathrm{Matrix}\,n\,n\,\mathbb R\to\mathrm{Matrix}\,n\,n\,\mathbb C$ is continuous. It is tagged `fun_prop`.
Proof: `skewOfReal` is continuous (linear, finite-dimensional), and the continuous constant scalar multiplication by $-I$ is applied.

## D34. `New.lintegral_eq_det_mul_comp_congruence`

Assumptions: `Fintype n`, $C:\mathrm{Matrix}\,n\,n\,\mathbb C$ with $\det C\neq0$, and $G:\mathrm{Matrix}\,n\,n\,\mathbb C\to[0,\infty]$ measurable.
Conclusion:
$$\int^-_{t\in\mathrm{Matrix}\,n\,n\,\mathbb R}G(\mathrm{hermOfReal}\,t)=\|\det C\|_e^{2\,\mathrm{card}\,n}\cdot\int^-_{t}G(C^{\mathsf H}\,\mathrm{hermOfReal}(t)\,C).$$
Proof:
1. Define the real-linear map $L=\mathrm{skewCoords}\circ(X\mapsto C^{\mathsf H}XC)\circ\mathrm{skewOfReal}$ on $\mathrm{Matrix}\,n\,n\,\mathbb R$.
2. By `New.abs_det_skew_congruence` with $e=\mathrm{id}$ and $L=\mathrm{id}$, $|\det L|=\|\det C\|^{2\,\mathrm{card}\,n}$.
3. $\mathrm{hermOfReal}(Lt)=C^{\mathsf H}\,\mathrm{hermOfReal}(t)\,C$, by `skewOfReal_skewCoords` and associativity.
4. $\det L\ne0$.
5. Apply D25 to the measurable function $t\mapsto G(\mathrm{hermOfReal}\,t)$ with $\mu=$ `volume`, and rewrite with steps 2 and 3, `ofReal_pow`.

## D35. `New.hasFDerivAt_gramCoords`

Assumptions: $V$ a `Type*` real normed space; `DecidableEq ι` (and `Fintype ι`); $J:\mathrm{Matrix}\,\iota\,\iota\,\mathbb C$; $\sigma:V\to\mathrm{Matrix}\,\iota\,\iota\,\mathbb C$; $\sigma':V\to_L[\mathbb R]\mathrm{Matrix}\,\iota\,\iota\,\mathbb C$; a point $t\in V$; and $h\sigma:$ `HasFDerivAt σ σ' t`.
Conclusion: there is a continuous real-linear $D:V\to_L[\mathbb R]\mathrm{Matrix}\,\iota\,\iota\,\mathbb R$ such that
- $x\mapsto\mathrm{gramCoords}\,J\,(\sigma x)$ has Fréchet derivative $D$ at $t$; and
- for all $v\in V$, $D v=\mathrm{skewCoords}\big(I\cdot((\sigma t)^{\mathsf H}J\,\sigma'v+(\sigma'v)^{\mathsf H}J\,\sigma t)\big)$.

Proof: take $D$ to be `skewCoords` (as a continuous linear map) composed with the derivative of $x\mapsto I\cdot\sigma(x)^{\mathsf H}J\sigma(x)$. The derivative of the latter is obtained from `hσ` by the star rule, the constant-multiplication rule, the product rule and the constant-scalar rule. The formula for $D v$ holds by unfolding.

## D36. `New.contDiff_gramCoords`

Assumptions: `DecidableEq ι`, `Fintype ι`, $J:\mathrm{Matrix}\,\iota\,\iota\,\mathbb C$.
Conclusion: $\mathrm{gramCoords}\,J:\mathrm{Matrix}\,\iota\,\iota\,\mathbb C\to\mathrm{Matrix}\,\iota\,\iota\,\mathbb R$ is $C^1$ as a real map.
Proof: conjugate transpose is a continuous real-linear map (`starL'`), hence smooth. Products with constants and the identity, a constant scalar multiple by $I$, and the continuous linear map `skewCoords` preserve $C^1$.

## D37. `New.skewAddHerm`

An $\mathbb R$-linear equivalence $\mathrm{Matrix}\,n\,n\,\mathbb R\times\mathrm{Matrix}\,n\,n\,\mathbb R\simeq_{\mathbb R}\mathrm{Matrix}\,n\,n\,\mathbb C$ (with `DecidableEq n`):
- Forward: $(t,s)\mapsto\mathrm{skewOfReal}\,s+\tfrac12\,\mathrm{hermOfReal}\,t$.
- Inverse: $Z\mapsto\big(\mathrm{skewCoords}(I(Z+Z^{\mathsf H})),\ \mathrm{skewCoords}(\tfrac12(Z-Z^{\mathsf H}))\big)$.

Additivity and real homogeneity are by simplification.

The left inverse law uses that $\mathrm{skewOfReal}\,s+\tfrac12\mathrm{hermOfReal}\,t$ has conjugate transpose $-\mathrm{skewOfReal}\,s+\tfrac12\mathrm{hermOfReal}\,t$. It then uses the identities `skewCoords_I_smul_hermOfReal` and `skewCoords_skewOfReal`, closing by linear arithmetic.

The right inverse law uses that $I(Z+Z^{\mathsf H})$ and $\tfrac12(Z-Z^{\mathsf H})$ are skew-hermitian. It applies `skewOfReal_skewCoords` to each, and combines the scalars, using $-I\cdot I=1$ (written `I_mul_I`), to recover $Z$.

## D38. `New.skewAddHerm_apply`

$\mathrm{skewAddHerm}\,(t,s)=\mathrm{skewOfReal}\,s+\tfrac12\,\mathrm{hermOfReal}\,t$ for real matrices $t,s$. It holds by reflexivity.

## D39. `New.skewAddHerm_symm_apply`

$\mathrm{skewAddHerm}^{-1}Z=\big(\mathrm{skewCoords}(I(Z+Z^{\mathsf H})),\ \mathrm{skewCoords}(\tfrac12(Z-Z^{\mathsf H}))\big)$. It holds by reflexivity.

## D40. `New.exists_linearMap_scale_entries`

Assumption: `Fintype n` (with `DecidableEq n` omitted), $c:n\to n\to\mathbb R$.
Conclusion: there exists a real-linear $T:\mathrm{Matrix}\,n\,n\,\mathbb R\to\mathrm{Matrix}\,n\,n\,\mathbb R$ such that $(Ty)_{ab}=c_{ab}\,y_{ab}$ for all $y,a,b$, and $\det T=\prod_a\prod_b c_{ab}$.
Proof:
1. For each row $a$, let $L_a$ be the linear map on $n\to\mathbb R$ scaling coordinate $b$ by $c_{ab}$.
2. Build $T$ as the product over rows $a$ of $L_a\circ\mathrm{proj}_a$. The entry formula holds by reflexivity.
3. Compute the determinant with `LinearMap.det_pi` twice.

## D41. `New.norm_sq_skewAddHerm_of_scale`

Assumptions: real matrices $t,s,t',s'$ over $n$ (with `DecidableEq n`) such that, for all $a,b$:
- $t'_{ab}=\dfrac{2}{d_{ab}}\,t_{ab}$,
- $s'_{ab}=\dfrac{1}{d_{ab}}\,s_{ab}$,

where $d_{ab}=1$ if $a=b$ and $\sqrt2$ otherwise. Also $a,b:n$.
Conclusion:
$$\|\mathrm{skewAddHerm}(t',s')_{ab}\|^2=\frac{(t_{ab}+t_{ba}+s_{ab}-s_{ba})^2+(s_{ab}+s_{ba}+t_{ba}-t_{ab})^2}{4}.$$
Proof: split into the cases $a=b$ and $a\neq b$. Unfold `skewAddHerm_apply`, `hermOfReal` and `skewOfReal`, write the squared norm as $(\mathrm{Re})^2+(\mathrm{Im})^2$ via `Complex.sq_norm` and `normSq_apply`, and substitute the hypotheses. In the off-diagonal case, clear the $\sqrt2$ factors with field simplification. Close each case by `ring`.

---

(From here `[Fintype n]` is a section variable.)

## D42. `New.lintegral_eq_comp_skewAddHerm`

Assumption: $K:\mathrm{Matrix}\,n\,n\,\mathbb C\to[0,\infty]$ is measurable.
Conclusion:
$$\int^-_Z K(Z)\,dZ=(2^{\mathrm{card}\,n})^{-1}\cdot\int^-_{p\in\mathrm{Matrix}\,n\,n\,\mathbb R\times\mathrm{Matrix}\,n\,n\,\mathbb R}K(\mathrm{skewAddHerm}\,p)\,dp.$$
Proof:
1. Let $d_{ab}=1$ if $a=b$, else $\sqrt2$.
2. Use D40 twice, to get entry-scaling maps $T_1$ with scales $2/d_{ab}$ and $T_2$ with scales $1/d_{ab}$.
3. $\det(T_1\times T_2)=\prod\prod\frac{2}{d}\cdot\prod\prod\frac1d=\prod_{a,b}\big(\text{2 if }a=b\text{ else }1\big)=2^{\mathrm{card}\,n}$. This uses `LinearMap.det_prodMap` and the entry identity $\frac2d\cdot\frac1d=2$ or $1$. It is nonzero.
4. The linear equivalence $(T_1\times T_2)$ followed by `skewAddHerm` is measure preserving. This is proved with `HasGaussianIntegral.measurePreserving`, so one must show $\sum_{a,b}\|Z_{ab}\|^2=\sum p_{1,ab}^2+\sum p_{2,ab}^2$ for $Z=\mathrm{skewAddHerm}(T_1p_1,T_2p_2)$. For each pair, D41 gives $\|Z_{ab}\|^2+\|Z_{ba}\|^2=p_{1,ab}^2+p_{2,ab}^2+p_{1,ba}^2+p_{2,ba}^2$. Sum over all pairs, use symmetry of double sums (`Finset.sum_comm`), and finish by linear arithmetic.
5. By measure preservation, $\int^-K=\int^-K(\mathrm{skewAddHerm}(T_1\times T_2)p)\,dp$.
6. Apply D25 to $p\mapsto K(\mathrm{skewAddHerm}\,p)$ (measurable, because the linear equivalence is continuous) with the linear map $T_1\times T_2$ of determinant $2^{\mathrm{card}\,n}$. Use `ofReal_pow` and `ENNReal.inv_mul_cancel` to conclude.

## D43. `New.lintegral_eq_skewOfReal_add_hermOfReal`

Assumption: $K:\mathrm{Matrix}\,n\,n\,\mathbb C\to[0,\infty]$ measurable.
Conclusion:
$$\int^-_ZK(Z)\,dZ=(2^{\mathrm{card}\,n})^{-1}\int^-_{t\in\mathrm{Matrix}\,n\,n\,\mathbb R}\int^-_{s\in\mathrm{Matrix}\,n\,n\,\mathbb R}K\big(\mathrm{skewOfReal}\,s+\tfrac12\,\mathrm{hermOfReal}\,t\big).$$
Proof: rewrite with D42, write the product volume as `volume.prod volume`, and apply `lintegral_prod`. Its AE-measurability side condition follows from measurability of $K\circ\mathrm{skewAddHerm}$. The remaining integrand is rewritten by D38.

## D44. `New.exists_measurePreserving_hermBlocks`

Assumptions: `Fintype n` and `DecidableEq n` (from the section), `Fintype n₁`, `Fintype n₂`, `DecidableEq n₁`, `DecidableEq n₂`, and $e:n_1\oplus n_2\simeq n$.
Conclusion: there exists a homeomorphism
$$\varphi:\mathrm{Matrix}\,n\,n\,\mathbb R\simeq_t\mathrm{Matrix}\,n_1\,n_1\,\mathbb R\times\mathrm{Matrix}\,n_1\,n_2\,\mathbb C\times\mathrm{Matrix}\,n_2\,n_2\,\mathbb R$$
which is measure preserving, and such that for every real matrix $t$,
$$\varphi(t)=\big(t_{[e\circ\mathrm{inl},\,e\circ\mathrm{inl}]},\ (\mathrm{hermOfReal}\,t)_{[e\circ\mathrm{inl},\,e\circ\mathrm{inr}]},\ t_{[e\circ\mathrm{inr},\,e\circ\mathrm{inr}]}\big),$$
where the subscripts denote submatrices.

Proof:
1. Define the real-linear map $f$ from $\mathrm{Matrix}\,n\,n\,\mathbb R$ to the product by the displayed formula. Linearity follows from the behaviour of `hermOfReal` and `submatrix` under addition and scalars.
2. For $a\in n_1$ and $b\in n_2$, $\|(\mathrm{hermOfReal}\,t)_{e(\mathrm{inl}\,a)e(\mathrm{inr}\,b)}\|^2=t_{e(\mathrm{inl}\,a)e(\mathrm{inr}\,b)}^2+t_{e(\mathrm{inr}\,b)e(\mathrm{inl}\,a)}^2$. This is by unfolding `hermOfReal` and `skewOfReal`.
3. Hence the sum of squares of the entries of the three blocks (with complex entries counted by squared norm) equals $\sum_{a,b\in n}t_{ab}^2$. This uses the reindexing of sums along $e$, the splitting of sums over a sum type, and swapping the order of summation for the off-diagonal block.
4. The real dimensions of the two spaces agree, using $\mathrm{card}\,n=\mathrm{card}\,n_1+\mathrm{card}\,n_2$ via $e$ and `Module.finrank_matrix`.
5. The product of the $\mathbb C$-block space and the $\mathbb R$-block space is an additive Haar measure space and a Borel space.
6. Apply `HasGaussianIntegral.exists_measurePreserving_equiv` to $f$, using steps 3 and 4. It yields a linear equivalence $\psi$ from the product space to the matrices, with $\psi$ measure preserving and $\psi^{-1}=f$.
7. Take $\varphi=\psi^{-1}$, as a homeomorphism (a continuous linear equivalence in finite dimensions). Its measure preservation is obtained by inverting the measure-preserving $\psi$, and its formula is $f$.

## D45. `New.exists_measurePreserving_hermCorner`

Assumptions: `Fintype n`, `Fintype n₁`, `DecidableEq n`, `DecidableEq n₁`, and $e:n_1\oplus\mathrm{Unit}\simeq n$.
Conclusion: there is a homeomorphism
$$\varphi:\mathrm{Matrix}\,n\,n\,\mathbb R\simeq_t\mathrm{Matrix}\,n_1\,n_1\,\mathbb R\times(n_1\to\mathbb C)\times\mathbb R$$
which is measure preserving, and for every real matrix $t$,
$$\varphi(t)=\Big(t_{[e\circ\mathrm{inl},\,e\circ\mathrm{inl}]},\ \big(a\mapsto(\mathrm{hermOfReal}\,t)_{e(\mathrm{inl}\,a),\,e(\mathrm{inr}\,())}\big),\ t_{e(\mathrm{inr}\,()),\,e(\mathrm{inr}\,())}\Big).$$

Proof:
1. Apply D44 with $n_2=\mathrm{Unit}$ to get $\varphi_0$ with its measure-preserving property and formula.
2. Compose $\varphi_0$ with the homeomorphism that is the identity on the first factor and $(\mathrm{toCorner}\,n_1)^{-1}$ on the pair (complex column, real $1\times1$ block).
3. Measure preservation is the composite of $\varphi_0$'s measure preservation with the product of the identity and the inverse of `measurePreserving_toCorner`.
4. The formula follows by simplification, using the formula for $\varphi_0$ and D19.
