---
module: "src/Lib/Adelic/Adeles/IdeleModulus.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "23a4954bffdce48ae10f825df0bb5e7b142f7154a62ac9e3a80bc2f0a6b5e203", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 46, "undecided": 22, "verified": 18, "wrong": 6}
---

# Account of the module: adelic absolute value, adelic modulus, and adele norm

## Setting

All declarations are in the namespace `New`, except D29 and D30, which are stated with the full names `New.genIndex_algebraMap` and `New.genIndex_natCast`. Nothing in the module is required to lie in `Type`; every type variable is universe-polymorphic (`Type*`).

**Conventions for the objects involved.**
- $\mathbb A_f(E)$ is written `𝔸f E`, the finite adeles of the number field $E$. It is a restricted product of the completions $E_w$ (`LocField w`) over the finite places $w$.
- $\mathbb A(E) = (\text{InfinitePlace}\,E \to \mathbb C)\times \mathbb A_f(E)$ is written `𝔸 E`.
- `FinPlace E` is `HeightOneSpectrum (𝓞 E)`.
- `Valued.v` is the normalized valuation on $E_w$, with values in `WithZero (Multiplicative ℤ)`. It is abbreviated `v` inside the module. The uniformizer $\pi_w$ has $v = \exp(-1)$.
- The norm $\|\cdot\|$ on $E_w$ is the one with $\|x\| = q_w^{\log v(x)}$ for $x \neq 0$ (D13), where $q_w$ is the absolute norm of the prime $w$.
- $\|\cdot\|$ on $\mathbb C$ is the usual absolute value.
- `genIndex` is the multiplicative character $R\to\mathbb R$ attached to a locally compact ring. It is $0$ on non-units and, on a unit $a$, equals the inverse of the distributive Haar character of $a$.
- `idem S` is the finite adele with component 1 on $S$ and 0 elsewhere.
- `idelesUnitOff S` is the subgroup of finite ideles with unit components outside $S$.
- `principalIdele`, `locIdele`, `finIdeleIncl`, `ideleAt` and `reduceAt` are as in the reference material.

**Sections and ambient variables.**
- Section AdelicAbs: variables $E$ a field with `NumberField E`, and an implicit $x\in(\mathbb A(E))^\times$. It opens `NumberField FinitePlace MonoidHom Valued`. Later it adds `[IsCMField E]`.
- Section AdelicModulus: variables $E$, $n$ types, $E$ a number field, `Fintype n`, `DecidableEq n`, and an implicit finite place $w$ of $E$.
- Section IndexOfRationals: $E$ a number field.
- Section AdeleNorm: explicit variables $K,L$ number fields with `Algebra K L`. Later `IsCMField K` and `IsCMField L` are added.
- Section NormAbsValue: implicit $K, L$ number fields with `Algebra K L`, and an implicit finite place $w$ of $L$.

Definitions are noncomputable where marked below.

---

## D1. `New.ideleAbs`

A noncomputable monoid homomorphism $\mathrm{ideleAbs}:(\mathbb A(E))^\times\to\mathbb R$ (the target is a monoid under multiplication). Its value at $x=((x_w)_{w\mid\infty},(x_w)_{w \text{ finite}})$ is
$$\prod_{w\in \mathrm{InfinitePlace}\,E}\|x_w\|^2\;\cdot\;\prod^{\text{fin}}_{w\in \mathrm{HeightOneSpectrum}(\mathcal O_E)}\|x_w\|.$$
The finite product is a `finprod`, equal to the ordinary product over the support.

- `map_one'` holds by simplification.
- `map_mul'`:
  - For every idele $z$ the set of finite places where $\|z_w\|\neq1$ is finite. This follows from `finite_setOf_valued_val_ne_one` applied to the finite part of $z$, together with $v=1\Rightarrow\|\cdot\|=1$.
  - Then `finprod_mul_distrib` and `Finset.prod_mul_distrib` give multiplicativity.

## D2. `New.ideleAbs_apply`

For $x\in(\mathbb A(E))^\times$: $\mathrm{ideleAbs}(x)=\prod_{w\mid\infty}\|x_w\|^2\cdot\prod^{\text{fin}}_{w:\mathrm{FinPlace}\,E}\|x_{2,w}\|$. This holds by `rfl`, being the definition.

## D3. `New.ideleAbs_nonneg_and_ne_zero` (simp)

For $x\in(\mathbb A(E))^\times$ (implicit): $0\le \mathrm{ideleAbs}(x)\ \wedge\ \mathrm{ideleAbs}(x)\ne0$.

Proof:
- Nonnegativity: the infinite factor is a product of squares, nonnegative by positivity. The finite factor is nonnegative by `finprod_nonneg` with `norm_nonneg`.
- Nonvanishing: $\mathrm{ideleAbs}(x)$ is the underlying real of a unit of $\mathbb R$ (its image under `toHomUnits`), hence nonzero.

## D4. `New.ideleAbs_pos` (simp)

For $x\in(\mathbb A(E))^\times$: $0<\mathrm{ideleAbs}(x)$. It follows from D3 by combining $\ge0$ and $\neq0$.

## D5. `New.ideleAbs_eq_prod_of_v_eq_one`

Hypothesis: $x\in(\mathbb A(E))^\times$ and $\forall w:\mathrm{FinPlace}\,E,\ v(x_{2,w})=1$.
Conclusion: $\mathrm{ideleAbs}(x)=\prod_{w\mid\infty}\|x_{1,w}\|^2$.

Proof: unfold D2, rewrite the norms with `norm_def` and the hypothesis. Every finite factor becomes 1, so the `finprod` is 1.

## D6. `New.ideleAbs_finIdeleIncl_eq_one`

Hypothesis: $y\in(\mathbb A_f(E))^\times$ with $y\in\mathrm{idelesUnitOff}(\emptyset)$.
Conclusion: $\mathrm{ideleAbs}(\mathrm{finIdeleIncl}(y))=1$.

Proof: apply D5 to `finIdeleIncl y`. Its finite components are those of $y$, which have $v=1$ because $y\in\mathrm{idelesUnitOff}(\emptyset)$. Its infinite components are all 1, so the infinite product is 1.

## D7. `New.continuous_ideleAbs` (fun_prop)

$\mathrm{ideleAbs}:(\mathbb A(E))^\times\to\mathbb R$ is continuous.

Proof:
- A homomorphism of topological groups is continuous if it is continuous at 1 (`continuous_of_continuousAt_one`).
- The set of $x$ whose finite part lies in the open subgroup $\mathrm{idelesUnitOff}(\emptyset)$ is open, being a preimage under the continuous map $(\mathbb A(E))^\times\to(\mathbb A_f(E))^\times$ (from `isOpen_idelesUnitOff`). It contains 1, so it is a neighbourhood of 1.
- On it, by D5, $\mathrm{ideleAbs}$ equals $x\mapsto\prod_{w\mid\infty}\|x_{1,w}\|^2$, which is continuous. Continuity at 1 follows by `ContinuousAt.congr`.

## D8. `New.finprod_norm_algebraMap_apply`

For $x\in E$: $\prod^{\text{fin}}_{w:\mathrm{FinPlace}\,E}\|(\mathrm{algebraMap}\,E\,\mathbb A_f(E)\,x)_w\|=\prod^{\text{fin}}_{w:\mathrm{FinitePlace}\,E}w(x)$.

Proof: reindex the left `finprod` along the bijection `equivHeightOneSpectrum.symm` (`finprod_comp_equiv`). Then compare termwise using `equivHeightOneSpectrum_symm_apply`.

## D9. `New.ideleAbs_toAdele`

Hypotheses: `[IsTotallyComplex E]`, `[PlaceEmbedding E]`, $x\in E^\times$.
Conclusion: $\mathrm{ideleAbs}(\mathrm{Units.map}(\mathrm{toAdele})\,x)=1$.

Proof, by a calculation:
1. By D2, unfolding the definition of `toAdele` and `InfinitePlace.apply`, $\mathrm{ideleAbs}$ of the image equals $\prod_{w\mid\infty}w(x)^{w.\mathrm{mult}}\cdot\prod^{\text{fin}}_w\|(\mathrm{algebraMap}\,x)_w\|$.
2. By D8 and the product formula `prod_abs_eq_one` (for $x\neq0$), this equals 1.

## D10. `New.ideleAbs_star` (simp)

Hypothesis: `[IsCMField E]`, $x\in(\mathbb A(E))^\times$.
Conclusion: $\mathrm{ideleAbs}(\mathrm{star}\,x)=\mathrm{ideleAbs}(x)$.

Proof:
- The infinite products agree by simplification, since conjugation preserves absolute values.
- For the finite products, use `finprod_eq_of_bijective` with the bijection $w\mapsto\mathrm{star}\,w$ on `FinPlace E` (it is an involution). Termwise, $\|(\mathrm{star}\,x)_{2,w}\|=\|x_{2,\mathrm{star}\,w}\|$ by `norm_def` and the valuation compatibility with star.
- Then rewrite with D2.

## D11. `New.ideleAbs_eq_one_of_mem_unitary`

Hypothesis: `[IsCMField E]`, $x\in(\mathbb A(E))^\times$ with $(x:\mathbb A(E))\in\mathrm{unitary}(\mathbb A(E))$.
Conclusion: $\mathrm{ideleAbs}(x)=1$.

Proof:
- From unitarity, $\mathrm{star}\,x\cdot x=1$ in the units.
- Apply $\mathrm{ideleAbs}$. By multiplicativity and D10, $\mathrm{ideleAbs}(x)^2=1$.
- Since $\mathrm{ideleAbs}(x)\ge0$ (D4), it equals 1 (`pow_eq_one_iff_of_nonneg`).

---

## D12. `New.v_uniformizer_inv_mul_le_one_iff`

For $y$ in the completion $E_w$ (implicit): $v(\pi_w^{-1}\,y)\le 1\iff v(y)<1$, where $\pi_w$ is the chosen uniformizer, taking the inverse of the underlying element of the unit `uniformizer w`.

Proof: simplification using `lt_mul_exp_iff_le` (and $v(\pi_w)=\exp(-1)$).

## D13. `New.norm_locField_eq_q_zpow`

For $x\in E_w$ with $x\ne0$: $\|x\|=q_w^{\,\log v(x)}$, an integer power of the natural number $q_w$ (`w.q`) viewed as a real number. Here $\log v(x)\in\mathbb Z$.

Proof: simplification unfolding `FinitePlace.norm_def` and the definition of `WithZeroMulInt.toNNReal`.

## D14. `New.eq_norm_inv_of_uniformizer`

Hypotheses:
- $\chi:(E_w)^\times\to^*\mathbb R$ a monoid homomorphism.
- $h\chi$: for every unit $x$ of $E_w$ (implicit), $v(x)=\exp(-1)\Rightarrow\chi(x)=q_w$.
- $x$ a unit of $E_w$ (implicit).

Conclusion: $\chi(x)=\|x\|^{-1}$.

Proof:
- Let $m=\log v(x)$. The element $x\,\pi_w^{m}\,\pi_w$ has valuation $\exp(-1)$, so by $h\chi$, $\chi(x\pi_w^m\pi_w)=q_w$.
- Since $v(\pi_w)=\exp(-1)$, $\chi(\pi_w)=q_w$ also by $h\chi$. Hence $\chi(x)\,q_w^{m}=1$.
- Combined with D13 ($\|x\|=q_w^m$), $\chi(x)=\|x\|^{-1}$.

## D15. `New.isValuationPair_Ô`

$\hat O_E$ (`Ô E`) is a valuation pair in $\mathbb A_f(E)$ in the sense of `IsValuationPair`. That is, for all $a,b\in\mathbb A_f(E)$ there is an idempotent $e\in \hat O_E$ with $\hat O_E a+\hat O_E b\subseteq \hat O_E\,(a-e(a-b))$.

Proof:
- Let $S=\{w: v(a_w)\le v(b_w)\}$ and $e=\mathrm{idem}\,S$, which lies in $\hat O_E$ and is idempotent (checked pointwise).
- At each place $w$, $v(a_w)\le v((a-e(a-b))_w)$ and $v(b_w)\le v((a-e(a-b))_w)$. If $w\in S$ the component is $b_w$; otherwise it is $a_w$ and $v(b_w)<v(a_w)$. This is a case split on $v(a_w)\le v(b_w)$.
- Conclude with `exists_eq_mul_iff_v_le`, which characterizes divisibility in $\hat O_E$ by valuation inequalities at all places.

## D16. `New.instIsStarStable𝔸fÔ` (instance)

For `[IsCMField E]`, the subring $\hat O_E\subseteq\mathbb A_f(E)$ is `IsStarStable`: if $a\in\hat O_E$ then $\mathrm{star}\,a\in\hat O_E$. The field `star_mem` is given by `star_mem_Ô`.

## D17. `New.finIdeleAbs`

Noncomputable monoid homomorphism $(\mathbb A_f(E))^\times\to\mathbb R$, defined as $\mathrm{ideleAbs}\circ\mathrm{finIdeleIncl}$.

## D18. `New.finIdeleAbs_apply`

For $x\in(\mathbb A_f(E))^\times$: $\mathrm{finIdeleAbs}(x)=\prod^{\text{fin}}_{w:\mathrm{FinPlace}\,E}\|x_w\|$.

Proof: simplify the definition with D2. The infinite components of `finIdeleIncl x` are 1, so the infinite product is 1.

## D19. `New.finIdeleAbs_principalIdele` (simp)

For $x\in E^\times$: $\mathrm{finIdeleAbs}(\mathrm{principalIdele}\,x)=|N_{E/\mathbb Q}(x)|^{-1}$.

Proof: rewrite $|N_{E/\mathbb Q}(x)|^{-1}$ as $\prod^{\text{fin}}_{w:\mathrm{FinitePlace}}w(x)$ (`prod_eq_inv_abs_norm`, for $x\ne0$). Then use D8 backwards and D18; the remaining goal closes by `rfl`.

## D20. `New.finIdeleAbs_locIdele` (simp)

For $x\in(E_w)^\times$: $\mathrm{finIdeleAbs}(\mathrm{locIdele}_w\,x)=\|x\|$.

Proof: by D18 the `finprod` has a single possibly non-1 factor at $w$ (`finprod_eq_single`). All other components of $\mathrm{locIdele}_w\,x$ are 1, with norm 1.

## D21. `New.reduceAt_surjective`

For a finite place $w$, the reduction homomorphism $\hat O_E\to\mathrm{ResField}\,w$ is surjective.

Proof: any $y$ in the residue field is the image of some $a\in\mathcal O_E$ (`algebraMap_ResField_surjective`). The image of $a$ in $\hat O_E$ reduces to $y$ by `reduceAt_algebraMap`.

## D22. `New.genIndex_locIdele_of_v_eq_exp_neg_one`

Hypothesis: $x\in(E_w)^\times$ with $v(x)=\exp(-1)$.
Conclusion: $\mathrm{genIndex}\bigl((\mathrm{locIdele}_w\,x)\bigr)=q_w$, where genIndex is evaluated on the underlying element of $\mathbb A_f(E)$.

Proof:
- The adele $\mathrm{locIdele}_w\,x$ lies in $\hat O_E$: its components are 1 away from $w$ and has valuation $\exp(-1)\le1$ at $w$.
- The principal ideal it generates in $\hat O_E$ equals the kernel of `reduceAt w`. Indeed, an element $y\in\hat O_E$ is a multiple of it iff $v(y_w)<1$, by `exists_eq_mul_iff_v_le` and the valuation computation with `lt_mul_exp_iff_le`.
- By `genIndex_eq_card` (with $\hat O_E$ open and compact, and the element a unit of $\mathbb A_f(E)$), genIndex equals the cardinality of $\hat O_E/\mathrm{span}\{x\}$. This is $\hat O_E/\ker(\mathrm{reduceAt}\,w)$.
- By surjectivity (D21) and the first isomorphism theorem, this has the cardinality of the residue field, which is $q_w$ (`card_ResField`).

## D23. `New.genIndex_eq_inv_finIdeleAbs`

For $a\in(\mathbb A_f(E))^\times$: $\mathrm{genIndex}(a)=(\mathrm{finIdeleAbs}\,a)^{-1}$.

Proof: let $\chi=\mathrm{genIndex}\circ(\text{coercion units}\to\text{ring})$, a homomorphism $(\mathbb A_f(E))^\times\to\mathbb R$. Let $H$ be the subgroup where $\chi$ agrees with $(\mathrm{finIdeleAbs})^{-1}$, an equalizer subgroup.
1. $\mathrm{idelesUnitOff}(\emptyset)\le H$. For $u$ with all $v(u_w)=1$, `genIndex_eq_card` gives genIndex $=1$: the quotient $\hat O_E/\mathrm{span}\{u\}$ is trivial since $u$ is a unit of $\hat O_E$ (`Nat.card_unique`). Also $\mathrm{finIdeleAbs}(u)=1$ by D6.
2. $\mathrm{locIdele}_w\,x\in H$ for every $w$ and $x\in(E_w)^\times$. By D14 applied to $\chi\circ\mathrm{locIdele}_w$, with its hypothesis supplied by D22, $\chi(\mathrm{locIdele}_w\,x)=\|x\|^{-1}$. This equals $(\mathrm{finIdeleAbs}(\mathrm{locIdele}_w\,x))^{-1}$ by D20.
3. $H$ is closed, because it contains the open subgroup $\mathrm{idelesUnitOff}(\emptyset)$ (`isClosed_of_isOpen`, `isOpen_mono`, `isOpen_idelesUnitOff`).
4. Apply `mem_of_locIdele_mem`, which needs $H$ closed and containing all $\mathrm{locIdele}_v(\mathrm{ideleAt}_v\,a)$.

## D24. `New.genIndex_eq_inv_norm`

For $a\in(E_w)^\times$: $\mathrm{genIndex}(a)=\|a\|^{-1}$, where genIndex is that of the locally compact ring $E_w$.

Proof: apply D14 to $\chi=\mathrm{genIndex}\circ\text{coe}$. It remains to show: if $v(x)=\exp(-1)$ then $\mathrm{genIndex}(x)=q_w$.
- $x$ lies in `LocInt w`, and generates its maximal ideal, since $x$ is a uniformizer (`is_generator`, using `IsUniformizer.iff`).
- By `genIndex_eq_card` (`LocInt w` is open, being a valuation subring, and compact by `isCompact_LocInt`; $x$ is a unit of $E_w$), genIndex$(x)$ equals $|\mathrm{LocInt}\,w/(x)|$. This equals the cardinality of the quotient by the maximal ideal, i.e. of the residue field, $=q_w$ (`card_ResField`).

## D25. `New.map_mulVec_haar_finAdele`

Hypotheses: $\mu$ a measure on $(n\to\mathbb A_f(E))$ that is an additive Haar measure (`IsAddHaarMeasure`, instance), and $a\in\mathrm{GL}_n(\mathbb A_f(E))$.
Conclusion: the pushforward of $\mu$ under $x\mapsto a\cdot x$ (matrix–vector product) equals $\mathrm{ENNReal.ofReal}\bigl((\mathrm{finIdeleAbs}(\det a))^{-1}\bigr)\cdot\mu$. Here $\det a$ is a unit of $\mathbb A_f(E)$.

Proof, a calculation:
1. By `map_smul_eq_inv_distribHaarChar_smul`, the pushforward is $\mathrm{ofReal}(\mathrm{distribHaarChar}(a)^{-1})\cdot\mu$.
2. By `inv_distribHaarChar_GL_eq_genIndex_det` (with $\hat O_E$ open, compact, and a valuation pair by D15), $\mathrm{distribHaarChar}(a)^{-1}=\mathrm{genIndex}(\det a)$.
3. By D23 this equals $(\mathrm{finIdeleAbs}\,\det a)^{-1}$.

## D26. `New.volume_map_mulVec_adele`

For $a\in\mathrm{GL}_n(\mathbb A(E))$: the pushforward of `volume` on $n\to\mathbb A(E)$ under $x\mapsto a\cdot x$ is $\mathrm{ofReal}\bigl((\mathrm{ideleAbs}(\det a))^{-1}\bigr)\cdot\mathrm{volume}$.

Proof:
- Split $a$ into its infinite part $a_\infty\in\mathrm{GL}_n(\text{InfinitePlace}\,E\to\mathbb C)$ and its finite part $a_f\in\mathrm{GL}_n(\mathbb A_f(E))$. Let $r_\infty=\prod_w\|(\det a)_{1,w}\|^2$ and $r_f=\prod^{\text{fin}}_w\|(\det a)_{2,w}\|$.
- Let $L$ be the multiplication by $a_\infty$ as an $\mathbb R$-linear equivalence of $n\to(\text{InfinitePlace}\,E\to\mathbb C)$.
- The $\mathbb R$-algebra norm of $z\in(\text{InfinitePlace}\,E\to\mathbb C)$ is $\prod_w\|z_w\|^2$. This is shown by writing the multiplication as a `LinearMap.pi` and using `det_pi` and `Complex.sq_norm`.
- Hence $\det_{\mathbb R}L=r_\infty$ (via `det_restrictScalars`, `det_toLin'`, and `RingHom.map_det`).
- By `map_linearMap_addHaar_eq_smul_addHaar`, the real Haar measure is scaled by $\mathrm{ofReal}(r_\infty^{-1})$ under $L$.
- By D25 (with `volume`), the finite part scales `volume` by $\mathrm{ofReal}(r_f^{-1})$ (`finIdeleAbs` is defined through `ideleAbs`).
- The product map $L\times(a_f\cdot)$ is measure preserving from the product of the Haar measures to the product of the scaled measures.
- Transport this via the additive homeomorphism `split`: $(n\to\mathbb A(E))\simeq(n\to\text{InfinitePlace}\,E\to\mathbb C)\times(n\to\mathbb A_f(E))$. Semiconjugacy holds componentwise, and `map_addHaar_eq_smul_of_semiconj` applies.
- The scalar $r_\infty^{-1}r_f^{-1}=(\mathrm{ideleAbs}\det a)^{-1}$ follows by definition, using `prod_smul_left`, `prod_smul_right` and nonnegativity of the `finprod`.

## D27. `New.det_star` (simp)

For `[IsCMField E]` and $a\in\mathrm{GL}_n(\mathbb A(E))$: $\det(\mathrm{star}\,a)=\mathrm{star}(\det a)$, an equality in the units of $\mathbb A(E)$. Proof: extensionality of units and `det_conjTranspose`.

## D28. `New.volume_map_mul_mul_adele`

For $a\in\mathrm{GL}_n(\mathbb A(E))$ and $b\in\mathrm{GL}_{\mathrm{Unit}}(\mathbb A(E))$ (i.e. $1\times1$): the pushforward of `volume` on $\mathrm{Matrix}\,n\,\mathrm{Unit}\,(\mathbb A(E))$ under $x\mapsto a\,x\,b$ equals $\mathrm{ofReal}\bigl((\mathrm{ideleAbs}(\det(b)^{\mathrm{card}\,n}\cdot\det a))^{-1}\bigr)\cdot\mathrm{volume}$.

Proof:
- Let `vecEquiv` be the additive homeomorphism (`vec`) from $\mathrm{Matrix}\,n\,\mathrm{Unit}$ to $(\mathrm{Unit}\times n\to\mathbb A(E))$.
- Let $c=\mathrm{kroneckerGL}(\mathrm{transposeGL}\,b,\ a)\in\mathrm{GL}_{\mathrm{Unit}\times n}$.
- Then $\det c=\det(b)^{\mathrm{card}\,n}\det a$ (`det_kronecker`).
- Semiconjugacy: $\mathrm{vec}(a\,x\,b)=c\cdot\mathrm{vec}(x)$ (`kronecker_mulVec_vec`).
- Rewrite the scalar using $\det c$. Apply `map_addHaar_eq_smul_of_semiconj` to `vecEquiv` and the result D26 for $c$.

---

## D29. `New.genIndex_algebraMap` (simp)

For $x\in E$ (number field $E$), with $x$ viewed in $\mathbb A_f(E)$ by `algebraMap`: $\mathrm{genIndex}(x)=|N_{E/\mathbb Q}(x)|$, the norm cast to $\mathbb R$.

Proof:
- If $x=0$, both sides are 0 (genIndex vanishes on non-units, `genIndex.map_nonunit`, and $N(0)=0$).
- Otherwise apply D23 to the principal idele of $x$ (`Units.mk0`). With D19, $\mathrm{genIndex}(x)=(|N x|^{-1})^{-1}$.

## D30. `New.genIndex_natCast`

Hypothesis: `[IsCMField E]`, $k\in\mathbb N$.
Conclusion: $\mathrm{genIndex}(k:\mathbb A_f(E))=(k^{\,\mathrm{numInfPlaces}\,E})^2$, as a real number.

Proof: apply D29 to $(k:E)$. Then use $N_{E/\mathbb Q}(k)=k^{[E:\mathbb Q]}$ (`Algebra.norm_natCast`), $[E:\mathbb Q]=2\cdot\mathrm{numInfPlaces}$ (`finrank_eq_two_mul_card_infinitePlace`, valid because $E$ is totally complex), and `pow_mul'`.

---

## D31. `New.instFree𝔸f` (instance)

For number fields $K,L$ with `Algebra K L` (explicit variables $K$, $L$), `Free (𝔸f K) (𝔸f L)`, where $\mathbb A_f(L)$ is an algebra over $\mathbb A_f(K)$ via `adeleAlgebra`. Proof: `Free.of_basis`, applied to the basis `adeleBasis (finBasis K L)`, the basis of $\mathbb A_f(L)$ over $\mathbb A_f(K)$ induced by a finite basis of $L/K$.

## D32. `New.instFinite𝔸f` (instance)

`Module.Finite (𝔸f K) (𝔸f L)`, by `Module.Finite.of_basis` applied to the same basis.

## D33. `New.adeleNorm` (abbrev, noncomputable)

$\mathrm{adeleNorm}(K,L):\mathbb A_f(L)\to^*\mathbb A_f(K)$ is the algebra norm of the finite free algebra $\mathbb A_f(L)$ over $\mathbb A_f(K)$, i.e. `Algebra.norm (𝔸f K)` with $S=\mathbb A_f(L)$. Both $K$ and $L$ are explicit arguments.

## D34. `New.continuous_adeleNorm` (fun_prop)

$\mathrm{adeleNorm}(K,L)$ is continuous.

Proof: `isHomeomorph_adeleCombination` for the basis `finBasis K L` makes the combination map a quotient map. So continuity of the norm is equivalent to continuity of its composite with that map. Unfolding the linear combination, express the norm as a determinant of the left-multiplication matrix (`norm_eq_matrix_det` for a chosen basis of the free module, plus `map_sum`, `map_smul`). The result is continuous by `fun_prop`.

## D35. `New.adeleNorm_algebraMap` (simp)

For $x\in L$: $\mathrm{adeleNorm}(K,L)(x)=N_{L/K}(x)$, where $x$ and $N_{L/K}(x)$ are viewed in $\mathbb A_f(L)$ and $\mathbb A_f(K)$ by the algebra maps.

Proof:
- Let $b$ be `finBasis K L`.
- The coordinates of $x$ with respect to `adeleBasis b` are the images of its coordinates in $b$ (`adeleCombination_repr`).
- Hence the left multiplication matrix of $x$ in `adeleBasis b` is the image under $\mathrm{algebraMap}\,K\,\mathbb A_f(K)$ of the matrix of $x$ in $b$.
- Using `norm_eq_matrix_det` on both bases and `RingHom.map_det`, the claim follows.

## D36. `New.adeleNorm_finAdeleIncl`

For $a\in\mathbb A_f(K)$: $\mathrm{adeleNorm}(K,L)(\mathrm{finAdeleIncl}\,K\,L\,a)=a^{[L:K]}$.

Proof: both sides are continuous in $a$ (D34 and continuity of the inclusion). They agree on the dense image of $K$ in $\mathbb A_f(K)$ (`denseRange_algebraMap_finAdele`), by D35 and $N_{L/K}(x)=x^{[L:K]}$ for $x\in K$. Apply `DenseRange.eq`.

## D37. `New.finAdeleIncl_adeleNorm`

Hypothesis: `[IsGalois K L]`.
Conclusion: for all $y\in\mathbb A_f(L)$, $\mathrm{finAdeleIncl}\,K\,L\,(\mathrm{adeleNorm}(K,L)\,y)=\prod_{\sigma\in\mathrm{Gal}(L/K)}\mathrm{adeleMap}(\sigma)\,y$.

Proof: `DenseRange.eq` for the dense image of $L$. On $L$ the identity is `norm_eq_prod_automorphisms`, combined with the simp lemmas for `adeleMap` and `finAdeleIncl` on `algebraMap`. Continuity of both sides is automatic.

## D38. `New.localNorm`

Noncomputable definition. The arguments are: $K$ explicit; $L$ implicit with the number-field and algebra hypotheses; $w:\mathrm{FinPlace}\,L$ explicit. It is the monoid homomorphism
$$\mathrm{localNorm}_K(w):(L_w)^\times\to(K_{w\cap K})^\times,$$
where $w\cap K$ is `FinPlace.below K w`. It is defined as the composite
$$(L_w)^\times\xrightarrow{\ \mathrm{locIdele}_w\ }(\mathbb A_f(L))^\times\xrightarrow{\ \mathrm{Units.map}(\mathrm{adeleNorm}(K,L))\ }(\mathbb A_f(K))^\times\xrightarrow{\ \mathrm{ideleAt}_{w\cap K}\ }(K_{w\cap K})^\times.$$

After this declaration $K,L$ are made implicit.

## D39. `New.adeleNorm_mem_Ô`

For $y\in\hat O_L$: $\mathrm{adeleNorm}(K,L)(y)\in\hat O_K$.

Proof:
- $\hat O_L$ is contained in the closure of the image of $\mathcal O_L$, since that image is dense in $\hat O_L$ (`denseRange_algebraMap_Ô`).
- The norm is continuous (D34) and $\hat O_K$ is closed (it is compact, `isCompact_Ô`).
- The norm maps the image of $\mathcal O_L$ into $\hat O_K$, because by D35 it is the norm of an algebraic integer, which is integral (`isIntegral_norm`).
- Combine via `Set.MapsTo.closure_left`.

## D40. `New.adeleNorm_locIdele`

For $w:\mathrm{FinPlace}\,L$ and $y\in(L_w)^\times$:
$$\mathrm{Units.map}(\mathrm{adeleNorm}(K,L))(\mathrm{locIdele}_w\,y)=\mathrm{locIdele}_{w\cap K}(\mathrm{localNorm}_K(w)\,y).$$

Proof: compare components at each finite place $v$ of $K$.
- If $v=w\cap K$, the equality is by simplification of the definitions of `localNorm` and `ideleAt`.
- Otherwise let $e=\mathrm{finAdeleIncl}(\mathrm{idem}\{v\})$. Then $e\cdot\mathrm{locIdele}_w\,y=e$: the component of $e$ at a place $u$ of $L$ lying over $v$ is 1, and $u\ne w$, while at $w$ the component of $e$ is 0. Apply $\mathrm{adeleNorm}$ and evaluate at $v$. Using D36 and $v\ne w\cap K$, the component of the norm of $\mathrm{locIdele}_w\,y$ at $v$ is 1, as required.

## D41. `New.v_adeleNorm_eq_one`

Hypotheses: $y\in(\mathbb A_f(L))^\times$ with $y\in\mathrm{idelesUnitOff}(\emptyset)$, and $v$ a finite place of $K$.
Conclusion: $\mathrm{Valued.v}\bigl((\mathrm{adeleNorm}(K,L)\,y)_v\bigr)=1$.

Proof:
- `idelesUnitOff ∅` equals the units of $\hat O$ (`idelesUnitOff_empty`). So $y$ and its inverse are in $\hat O_L$.
- By D39 applied to both, the image of $y$ under the norm lies in the units of $\hat O_K$, hence in $\mathrm{idelesUnitOff}(\emptyset)$.
- `mem_idelesUnitOff` then gives valuation 1 at $v$.

## D42. `New.adeleNorm_star` (simp)

Hypotheses: `[IsCMField K]`, `[IsCMField L]`, $z\in\mathbb A_f(L)$.
Conclusion: $\mathrm{adeleNorm}(K,L)(\mathrm{star}\,z)=\mathrm{star}(\mathrm{adeleNorm}(K,L)\,z)$.

Proof: use `norm_eq_of_equiv_equiv` with the star ring automorphisms of $\mathbb A_f(L)$ and $\mathbb A_f(K)$. The compatibility of the inclusion with them is given by `adeleMap_star`. The remaining simplification uses `RingEquiv.symm_apply_eq`.

## D43. `New.units_map_adeleNorm_star`

For $w\in(\mathbb A_f(L))^\times$ (CM fields $K,L$): $\mathrm{Units.map}(\mathrm{adeleNorm}(K,L))(\mathrm{star}\,w)=\mathrm{star}(\mathrm{Units.map}(\mathrm{adeleNorm}(K,L))\,w)$. Proof: extensionality of units and D42 applied to the underlying element.

---

## D44. `New.finIdeleAbs_adeleNorm`

For $y\in(\mathbb A_f(L))^\times$: $\mathrm{finIdeleAbs}(\mathrm{Units.map}(\mathrm{adeleNorm}(K,L))\,y)=\mathrm{finIdeleAbs}(y)$.

Proof:
- Let $h=$ `classNumber L`. By `pow_classNumber_mem_principal_sup`, there are $x\in L^\times$ and $u\in\mathrm{idelesUnitOff}(\emptyset)$ with $\mathrm{principalIdele}(x)\cdot u=y^h$.
- The norm of a principal idele is principal: $\mathrm{Units.map}(\mathrm{adeleNorm})(\mathrm{principalIdele}\,x)=\mathrm{principalIdele}(N_{L/K}x)$, by D35.
- $\mathrm{finIdeleAbs}(u)=1$ by D6.
- $\mathrm{finIdeleAbs}(\mathrm{Units.map}(\mathrm{adeleNorm})\,u)=1$, from D18, `norm_def` and D41.
- Since $\mathrm{finIdeleAbs}\ge0$ and $h\ne0$, it suffices to compare $h$-th powers (`pow_left_inj₀`). Then compute $\mathrm{finIdeleAbs}(\mathrm{Units.map}\,\mathrm{adeleNorm}\,y)^h=\mathrm{finIdeleAbs}(\mathrm{principalIdele}(N_{L/K}x))$. This is $|N_{K/\mathbb Q}N_{L/K}x|^{-1}=|N_{L/\mathbb Q}x|^{-1}$ by D19 and `Algebra.norm_norm`. It equals $\mathrm{finIdeleAbs}(\mathrm{principalIdele}\,x\cdot u)=\mathrm{finIdeleAbs}(y)^h$.

## D45. `New.norm_localNorm` (simp)

For $y\in(L_w)^\times$ (implicit $K$, $L$, $w$): $\|(\mathrm{localNorm}_K(w)\,y)\|=\|y\|$.

Proof: by D20, $\|y\|=\mathrm{finIdeleAbs}(\mathrm{locIdele}_w\,y)$, which equals $\mathrm{finIdeleAbs}$ of its norm by D44. By D40 that norm is $\mathrm{locIdele}_{w\cap K}(\mathrm{localNorm}\,y)$, whose finIdeleAbs is $\|\mathrm{localNorm}\,y\|$ by D20.

## D46. `New.v_localNorm`

Hypotheses: $f\in\mathbb N$ with $(q_{w\cap K})^f=q_w$, and $y\in(L_w)^\times$.
Conclusion: $v(\mathrm{localNorm}_K(w)\,y)=v(y)^f$.

Proof: `toNNReal` is strictly monotone on `WithZero (Multiplicative ℤ)` for the base $q_{w\cap K}>1$ (`one_lt_absNorm_nnreal`), hence injective. So it suffices to compare images in $\mathbb R_{\ge0}$. Using `norm_def`, `toNNReal_neg_apply`, `hf` and zpow identities (`zpow_natCast`, `zpow_comm`), this reduces to D45.
