---
module: "src/Lib/DiscreteSeries/Haar/GramPolar.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "2be728999df52096c11cc249fd7e23f33bca75b3a4e4875e5be6de7c06ed6af9", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 7, "verified": 10, "wrong": 1}
---

# Setting

The whole module lies in a `noncomputable section` inside the namespace `New`. The following namespaces are open: `Matrix`, `MeasureTheory`, `Measure`, `Complex`, `Fintype`, `ENNReal`, `Norms.L2Operator`, `Filter`, `Topology`.

Ambient variables for all declarations:
- `ι n : Type`, both in `Type` and not in an arbitrary universe, with `Fintype` and `DecidableEq` instances on each.
- `J : Matrix ι ι ℂ`, with the class assumption `IsHermitianInvolution J`, i.e. $J^*=J$ and $J^2=1$.
- Inside the namespace `IsGramSection`: `V S : Set (Matrix ι ι ℝ)` and `σ : Matrix ι ι ℝ → Matrix ι ι ℂ`.

`U J` is the group of $g\in GL_\iota(\mathbb C)$ with $g^*Jg=J$. Its measure is `volume = haarU J`. `Matrix a b R` carries the product measure and the product (Borel) structure.

Notation used below:
- $X^*$ is the conjugate transpose.
- $\mathrm{skewOfReal}$ and $\mathrm{skewCoords}$ are the linear maps between real matrices and complex matrices.
- `gramCoords J Y` is the real coordinate matrix of the Gram matrix $Y^*JY$.
- $\mathrm{cayleyDenom}\ J\ y = 1-\tfrac12 J^{-1}\mathrm{skewOfReal}(y)$.
- $\mathrm{cayleyDensity}\ J\ y=(\|\det J\|\cdot\|\det\mathrm{cayleyDenom}\ J\ y\|^2)^{-\mathrm{card}\,\iota}$.
- $N=\operatorname{card}\iota$.

---

## D1. `New.instIsMulRightInvariantSubtypeGeneralLinearGroupComplexMemSubgroupUVolume` (instance)

**Statement.** For a hermitian involution $J$, the measure `volume` on `U J` is right-invariant under multiplication, i.e. it satisfies `IsMulRightInvariant`.

**Proof.** Fix $g\in U J$. Apply `measurePreserving_haarU` with $a=1$, $b=g$, $\varepsilon=1$ and $\varphi=$ right multiplication by $g$. The congruence hypothesis $g^*(1\cdot J)g=J$ follows from `mem_U`, and the formula $\varphi(h)=1\cdot h\cdot g$ is trivial. The resulting statement is that right multiplication by $g$ is measure preserving, and its `map_eq` is the required invariance.

## D2. `New.IsHermitianInvolution.norm_det` (theorem)

**Statement.** For $J$ a hermitian involution, $\|\det J\|=1$.

**Proof.** Since the norm is nonnegative, it suffices to show $\|\det J\|^2=1$. Rewrite $\|\det J\|^2=\|\det(J\cdot J)\|$ using multiplicativity of the determinant and the norm. Then use $J^2=1$, $\det 1=1$ and $\|1\|=1$.

## D3. `New.measurePreserving_U_mul` (theorem)

**Statement.** Let $g\in U J$, with $n$ an arbitrary finite index type. The map $y\mapsto g\,y$ on `Matrix ι n ℂ` is measure preserving for `volume` on both sides.

**Proof.** Measurability is by `fun_prop`. For the equality of measures, use `ext_of_lintegral`: for measurable $K$, rewrite $\int K\,d(\text{map})$ as $\int K(gy)\,dy$ via `lintegral_map`. Then apply `lintegral_eq_det_mul_comp_mul_mul` with $P=g$ and $Q=1$. The hypothesis $\det g\neq0$ comes from the norm being positive (`U.norm_det`), and $\det 1\ne 0$ is clear. This gives
$$\int K=\|\det g\|_e^{2n}\cdot\|\det 1\|_e^{2\operatorname{card}\iota}\cdot\int K(g\,y\,1).$$
Since $\|\det g\|=1$, the constants are $1$, which `ofReal_norm` handles in the simp step.

## D4. `New.gramCoords_U_mul` (theorem)

**Statement.** For $g\in U J$ and $Y:$ `Matrix ι n ℂ`, $\mathrm{gramCoords}\ J\,(gY)=\mathrm{gramCoords}\ J\,Y$. This needs neither `Fintype n` nor the involution hypothesis.

**Proof.** Unfold `gramCoords` on both sides. Then $(gY)^*J(gY)=Y^*JY$ by `U.gram_invariant`.

## D5. `New.ae_isUnit_add_one` (theorem)

**Statement.** For `volume`-almost every $g\in U J$, the matrix $g+1$ is invertible (a unit).

**Proof.**
1. Since `volume` on `U J` is the pushforward of a measure on the subtype $\{y:\det\mathrm{cayleyDenom}\ J\ y\neq0\}$ along the measurable embedding `measurableEmbedding_cayleyChart`, `ae_map_iff` shows that a.e. $g$ equals $\mathrm{cayleyChart}\ J\ y$ for some $y$ with $\det\mathrm{cayleyDenom}\ J\ y\ne0$.
2. For such $g$, $\mathrm{cayleyChart}\ J\ y+1=2\,(\mathrm{cayleyDenom}\ J\ y)^{-1}$. This is `sub_add_cancel`, using the explicit form of the chart's matrix $2(\cdot)^{-1}-1$.
3. This matrix is a unit, because its determinant is nonzero when $\det\mathrm{cayleyDenom}\ J\ y\ne0$.

## D6. `New.IsGramSection` (structure, a `Prop`)

**Parameters.** $J$ is explicit (declared via `variable (J) in`). Then `V : Set (Matrix ι ι ℝ)` and `σ : Matrix ι ι ℝ → Matrix ι ι ℂ` are explicit. The fields do not use the involution hypothesis, so the structure is stated without it. The index type is `ι : Type` with finiteness and decidable equality.

**Fields**, in order:
1. `isOpen`: $V$ is open.
2. `measurable`: $\sigma$ is measurable.
3. `differentiableAt`: for every $t\in V$, $\sigma$ is real-differentiable at $t$.
4. `gramCoords_eq`: for every $t\in V$, $\mathrm{gramCoords}\ J\,(\sigma t)=t$.
5. `isUnit`: for every $t\in V$, $\sigma t$ is a unit.

So $\sigma$ is a section of the Gram map over the open set $V$, with values in invertible matrices.

## D7. `New.exists_isGramSection` (theorem; $J$ explicit)

**Statement.** There exist $V$ and $\sigma$ with `IsGramSection J V σ`, with $\mathrm{gramCoords}\ J\,1\in V$ and $\sigma(\mathrm{gramCoords}\ J\,1)=1$.

**Proof** (inverse function theorem).
1. Let $N:\mathrm{Mat}_\iota(\mathbb R)\to\mathrm{Mat}_\iota(\mathbb C)$ be the continuous real-linear map $x\mapsto J\cdot\tfrac12\,\mathrm{hermOfReal}(x)$. It is built as $\mathrm{mulLeft}\ J$ composed with scaling $\tfrac12\cdot(-i)\cdot\mathrm{skewOfReal}$. Put $\beta(x)=1+N x$. Then $\beta$ is $C^1$ and $\beta(0)=1$.
2. The map $x\mapsto\mathrm{gramCoords}\ J(\beta x)$ is $C^1$, by `contDiff_gramCoords`. By `hasFDerivAt_gramCoords` its derivative at $0$ is $D v=\mathrm{skewCoords}\big(i(\beta(0)^*JNv+(Nv)^*J\beta(0))\big)$.
3. Using $J^2=1$ and $J^*=J$, the sum $\beta(0)^*JNv+(Nv)^*J\beta(0)$ equals $\tfrac12\mathrm{hermOfReal}\,v+\tfrac12\mathrm{hermOfReal}\,v=\mathrm{hermOfReal}\,v$. By `skewCoords_I_smul_hermOfReal`, $D v=v$, so the derivative is the identity.
4. Take the local inverse of $x\mapsto\mathrm{gramCoords}\ J(\beta x)$ at $0$ and set $\sigma=\beta\circ(\text{local inverse})$. Then $\sigma$ is $C^1$ at $\mathrm{gramCoords}\ J\,1$, and $\sigma(\mathrm{gramCoords}\ J\,1)=\beta(0)=1$.
5. Near that point, three facts hold simultaneously: $\sigma$ is differentiable, it is a right inverse ($\mathrm{gramCoords}\ J(\sigma t)=t$), and $\sigma t$ is a unit. The last follows by continuity, since the units are open and $\sigma$ takes the value $1$ at the base point. An open neighbourhood $V$ is extracted from this.
6. Replace $\sigma$ by the function equal to $\sigma$ on $V$ and to $1$ elsewhere. It is measurable because it is continuous on the open set $V$ and constant elsewhere. It agrees with $\sigma$ on $V$, hence is differentiable there (eventual equality). All remaining fields and the base-point statements follow.

## D8. `New.IsGramSection.skewCoords_fderiv_gram` (theorem)

**Hypotheses.** `hσ : IsGramSection J V σ`, $t\in V$, $v$ a real matrix. This does not need the involution hypothesis.

**Conclusion.**
$$\mathrm{skewCoords}\big(i\cdot((\sigma t)^*J\,(d\sigma_t v)+(d\sigma_t v)^*J\,\sigma t)\big)=v,$$
where $d\sigma_t=$ `fderiv ℝ σ t`.

**Proof.** By `hasFDerivAt_gramCoords`, applied to the derivative of $\sigma$ at $t$, the map $x\mapsto\mathrm{gramCoords}\ J(\sigma x)$ has a derivative $T$ at $t$ with $Tv$ equal to the left side. Near $t$ this map equals the identity, since $V$ is a neighbourhood of $t$ and `gramCoords_eq` holds on it. By uniqueness of the Fréchet derivative, $T=\mathrm{id}$.

## D9. `New.IsGramSection.mono` (theorem)

**Statement.** If `IsGramSection J V σ`, $S$ is open and $S\subseteq V$, then `IsGramSection J S σ`.

**Proof.** Each field is inherited from $V$ by restricting to $S\subseteq V$. Openness of $S$ is the hypothesis, and measurability is unchanged.

## D10. `New.IsGramSection.abs_det_skewAddHerm_mulLeft_comp` (theorem)

**Hypotheses.** $P:\mathrm{Mat}_\iota(\mathbb C)$, and $D:(\mathrm{Mat}_\iota(\mathbb R)\times\mathrm{Mat}_\iota(\mathbb R))\to_{\mathbb R}\mathrm{Mat}_\iota(\mathbb C)$ a real-linear map.

**Conclusion.**
$$\big|\det(\mathrm{skewAddHerm}^{-1}\circ(\mathrm{mulLeft}\ P)\circ D)\big|=\|\det P\|^{2N}\cdot\big|\det(\mathrm{skewAddHerm}^{-1}\circ D)\big|.$$
The determinants are of endomorphisms of the product space of real matrices.

**Proof.**
1. Let $L$ be the real-linear map $Z\mapsto PZ\cdot 1$ on complex matrices. It is `mulRightLinearMap` with $Q=1$ composed with `mulLeftLinearMap` of $P$.
2. Factor $\mathrm{skewAddHerm}^{-1}\circ\mathrm{mulLeft}\,P\circ D=(\mathrm{skewAddHerm}^{-1}\circ L\circ\mathrm{skewAddHerm})\cdot(\mathrm{skewAddHerm}^{-1}\circ D)$.
3. The determinant of the conjugated map equals $\det L$ (`LinearMap.det_conj`).
4. Use multiplicativity of the determinant, and `det_mulLeft_mulRight_real` with $Q=1$ to evaluate $\det L$. The remaining factor involving $\det 1$ simplifies to $1$.

## D11. `New.IsGramSection.abs_det_skewAddHerm_symm_comp` (theorem)

**Hypotheses.**
- `hσ : IsGramSection J V σ`.
- $t\in V$ and $y$ with $\det\mathrm{cayleyDenom}\ J\ y\ne0$.
- A real-linear $T:(\mathrm{Mat}_\iota(\mathbb R)\times\mathrm{Mat}_\iota(\mathbb R))\to\mathrm{Mat}_\iota(\mathbb C)$ with, for every $p=(p_1,p_2)$,
$$T p=(\sigma t)^*\,\mathrm{logDerivU}(\mathrm{cayleyChart}\ J)\,y\,(p_2)\,\sigma t+(\sigma t)^*J\,d\sigma_t(p_1).$$

**Conclusion.**
$$|\det(\mathrm{skewAddHerm}^{-1}\circ T)|=\|\det\sigma t\|^{2N}\cdot\mathrm{cayleyDensity}\ J\ y.$$

**Proof.**
1. From `abs_det_logDerivU_cayleyChart` get differentiability of the chart at $y$ and $|\det(\mathrm{skewCoords}\circ\mathrm{logDerivU})|=\mathrm{cayleyDensity}\ J\ y$.
2. Let $W v=(\sigma t)^*\,\mathrm{logDerivU}\ v\,\sigma t$. It is skew-hermitian: $(Wv)^*=-Wv$, by `conjTranspose_logDerivU`.
3. First component. For each $p$, $Tp+(Tp)^*=(\sigma t)^*J\,d\sigma_tp_1+(d\sigma_tp_1)^*J\,\sigma t$. The $W$ parts cancel and $J^*=J$ is used. By `skewAddHerm_symm_apply` and D8, $(\mathrm{skewAddHerm}^{-1}(Tp))_1=p_1$.
4. Second component. $\tfrac12(T(0,v)-T(0,v)^*)=Wv$. Hence $(\mathrm{skewAddHerm}^{-1}T(0,v))_2=\mathrm{skewCoords}(Wv)=Bv$, where
$$B=\mathrm{skewCoords}\circ\mathrm{mulLeftRight}((\sigma t)^*,\sigma t)\circ\mathrm{skewOfReal}\circ\mathrm{skewCoords}\circ\mathrm{logDerivU}.$$
This uses `skewOfReal_skewCoords` on the skew-hermitian values of $\mathrm{logDerivU}$.
5. Apply `Haar.det_eq_mul_of_fst_eq_of_snd_eq` with $A=\mathrm{id}$ and $B$ as above. This gives $\det=\det\mathrm{id}\cdot\det B=\det B$.
6. Finish with `abs_det_skew_congruence` (with $e=\mathrm{refl}$, $C=\sigma t$, $L=\mathrm{skewCoords}\circ\mathrm{logDerivU}$) and the identity from step 1.

## D12. `New.IsGramSection.exists_hasFDerivAt_cayleyChart_mul` (theorem)

**Hypotheses.** `hσ : IsGramSection J V σ`, $t\in V$, $y$ with $\det\mathrm{cayleyDenom}\ J\ y\neq0$.

**Conclusion.** There is a continuous real-linear $D:(\mathrm{Mat}_\iota(\mathbb R)\times\mathrm{Mat}_\iota(\mathbb R))\to\mathrm{Mat}_\iota(\mathbb C)$ such that
- the map $(t',y')\mapsto\mathrm{cayleyChart}\ J\ y'\cdot\sigma t'$ (matrices multiplied) has Fréchet derivative $D$ at $(t,y)$, and
- $|\det(\mathrm{skewAddHerm}^{-1}\circ D)|=\mathrm{cayleyDensity}\ J\ y$.

**Proof.**
1. Let $g=\mathrm{cayleyChart}\ J\ y$. Differentiate the product by composing the derivative of $\sigma$ with `Prod.fst` and the derivative of the chart (from `differentiableAtU_cayleyChart`) with `Prod.snd`, then using the product rule. This gives $Dp=g\,d\sigma_tp_1+d(\mathrm{chart})_y(p_2)\,\sigma t$.
2. Let $P=(g\,\sigma t)^*J$. By `U.gram_invariant` and the definition of `logDerivU`,
$$P\,Dp=(\sigma t)^*\,\mathrm{logDerivU}\ y\ (p_2)\,\sigma t+(\sigma t)^*J\,d\sigma_t p_1.$$
3. D11 applied to $T=P\cdot D$ gives $|\det(\mathrm{skewAddHerm}^{-1}\circ\mathrm{mulLeft}\ P\circ D)|=\|\det\sigma t\|^{2N}\,\mathrm{cayleyDensity}$.
4. D10 rewrites the left side as $\|\det P\|^{2N}\,|\det(\mathrm{skewAddHerm}^{-1}\circ D)|$. Since $\|\det g\|=1$ (`U.norm_det`) and $\|\det J\|=1$ (D2), $\|\det P\|=\|\det\sigma t\|$.
5. Since $\sigma t$ is a unit, $\det\sigma t\neq0$. Cancel $\|\det\sigma t\|^{2N}$.

## D13. `New.IsGramSection.exists_mul_eq` (theorem)

**Hypotheses.** `hσ : IsGramSection J V σ`, $Y$ a complex matrix with $\mathrm{gramCoords}\ J\ Y\in V$.

**Conclusion.** There is $\gamma\in U J$ with $\gamma\cdot\sigma(\mathrm{gramCoords}\ J\ Y)=Y$.

**Proof.**
1. Let $Z=\sigma(\mathrm{gramCoords}\ J\ Y)$, which has unit determinant.
2. $Y^*JY=Z^*JZ$. By `hermOfReal_gramCoords` both sides equal $\mathrm{hermOfReal}(\mathrm{gramCoords}\ J\ Y)$, using that $\mathrm{gramCoords}\ J\ (Z)=\mathrm{gramCoords}\ J\ Y$.
3. Then $(YZ^{-1})^*J(YZ^{-1})=(ZZ^{-1})^*J(ZZ^{-1})=J$.
4. So $YZ^{-1}$ defines an element $\gamma$ of $U J$ via `U.of` (using that $J$ is a unit). The identity $\gamma Z=Y$ is `nonsing_inv_mul_cancel_right`.

## D14. `New.IsGramSection.ae_isUnit_add` (theorem)

**Statement.** Assume `hσ : IsGramSection J V σ`. For Lebesgue-almost every complex matrix $Y$, if $\mathrm{gramCoords}\ J\ Y\in V$ then $Y+\sigma(\mathrm{gramCoords}\ J\ Y)$ is a unit.

**Proof.**
1. Let $B$ be the set of $Y$ satisfying this implication. It is measurable: $\mathrm{gramCoords}\ J$ is continuous, $V$ is open, $\sigma$ is measurable, and the units are open.
2. For fixed $Y$, almost every $g\in U J$ has $gY\in B$.
   - If $\mathrm{gramCoords}\ J\,Y\notin V$, this is trivial, because $\mathrm{gramCoords}\ J\,(gY)=\mathrm{gramCoords}\ J\,Y$ (D4).
   - Otherwise take $\gamma$ from D13. Right translation by $\gamma$ is measure preserving on `volume` (D1), so by D5 a.e. $g$ has $g\gamma+1$ a unit.
   - For such $g$, $gY+\sigma(\mathrm{gramCoords}\ J\,Y)=(g\gamma+1)\,\sigma(\mathrm{gramCoords}\ J\,Y)$, a product of units.
3. The set $\{(Y,g):gY\in B\}$ is measurable in the product. This uses that the coercion $U J\to\mathrm{Mat}$ is a closed embedding (`isClosedEmbedding_U`) and that matrix multiplication is measurable. `ae_ae_comm` then swaps quantifiers: a.e. $g$ satisfies "a.e. $Y$ has $gY\in B$". Pick one such $g$.
4. By D3, $Y\mapsto gY$ is measure preserving, so the pushforward of Lebesgue measure under it is Lebesgue measure. `ae_map_iff` transfers "a.e. $Y$, $gY\in B$" to "a.e. $Y$, $Y\in B$".

## D15. `New.IsGramSection.injOn_cayleyChart_mul` (theorem)

**Statement.** Assume `hσ : IsGramSection J V σ`. The map $(t,y)\mapsto\mathrm{cayleyChart}\ J\ y\cdot\sigma t$ is injective on $V\times\{y:\det\mathrm{cayleyDenom}\ J\ y\ne0\}$.

**Proof.**
1. Suppose two points have equal images. Apply $\mathrm{gramCoords}\ J$. By D4 and `gramCoords_eq`, the left side gives $t$ and the right side $t'$, so $t=t'$.
2. Since $\sigma t$ is a unit, cancel it on the right (`mul_right_cancel`). The two chart matrices are then equal, hence the elements of $U J$ are equal.
3. `cayleyChart_injOn` gives $y=y'$.

## D16. `New.IsGramSection.preimage_gramCoords_ae_eq_image` (theorem)

**Statement.** Assume `hσ : IsGramSection J V σ`. Almost everywhere with respect to Lebesgue measure on complex matrices, the set $\mathrm{gramCoords}\ J^{-1}(V)$ equals the image of $V\times\{y:\det\mathrm{cayleyDenom}\ J\ y\ne0\}$ under $(t,y)\mapsto\mathrm{cayleyChart}\ J\ y\cdot\sigma t$.

**Proof.** Use `eventuallyEqSet_iff` and D14 to assume $Y+\sigma(\mathrm{gramCoords}\ J\ Y)$ is a unit whenever $\mathrm{gramCoords}\ J\ Y\in V$.
- ($\Rightarrow$) Suppose $\mathrm{gramCoords}\ J\,Y\in V$.
  - Take $\gamma$ from D13. Then $(\gamma+1)\,\sigma(\mathrm{gramCoords}\ J\,Y)=Y+\sigma(\mathrm{gramCoords}\ J\,Y)$ is a unit, so $\gamma+1$ is a unit.
  - By `cayleyChart_cayleyChartInv`, with $y=\mathrm{cayleyChartInv}\,\gamma$, we have $\det\mathrm{cayleyDenom}\ J\ y\ne0$ and $\mathrm{cayleyChart}\ J\ y=\gamma$.
  - Hence $Y$ is the image of $(\mathrm{gramCoords}\ J\,Y,\ y)$.
- ($\Leftarrow$) For an image point $\mathrm{cayleyChart}\ J\ y\cdot\sigma t$ with $t\in V$, D4 and `gramCoords_eq` give $\mathrm{gramCoords}\ J=t\in V$.

## D17. `New.IsGramSection.lintegral_eq_cayleyChart_mul` (theorem)

**Hypotheses.** `hσ : IsGramSection J V σ`, and $K:\mathrm{Mat}_\iota(\mathbb C)\to[0,\infty]$ measurable.

**Conclusion.**
$$\int^-_{Y\in\mathrm{gramCoords}\ J^{-1}(V)}K(Y)=(2^N)^{-1}\int^-_{p\in V\times\{y:\det\mathrm{cayleyDenom}\ J\ y\ne0\}}\mathrm{ofReal}(\mathrm{cayleyDensity}\ J\ p_2)\cdot K\big(\mathrm{cayleyChart}\ J\ p_2\cdot\sigma p_1\big).$$

**Proof.** Let $A=V\times\{\det\mathrm{cayleyDenom}\ne0\}$ and $\Phi(p)=\mathrm{cayleyChart}\ J\,p_2\cdot\sigma p_1$.
1. $A$ is measurable, as the product of an open set and the support of a continuous function. $\Phi$ is injective on $A$ (D15). By D12, at each $p\in A$, $\Phi$ has a derivative $D_p$ with $|\det(\mathrm{skewAddHerm}^{-1}\circ D_p)|=\mathrm{cayleyDensity}\ J\ p_2$.
2. Let $e=\mathrm{skewAddHerm}^{-1}$ as a continuous linear equivalence. By D16, the set lintegral over $\mathrm{gramCoords}\ J^{-1}(V)$ equals that over $\Phi(A)$ (`setLIntegral_congr`).
3. $\Phi(A)$ is measurable, being the image of a measurable set under a map that is continuous (continuity within $A$ follows from differentiability at each point) and injective on $A$. Writing the integral with an indicator and applying `lintegral_eq_comp_skewAddHerm`, with indicator rewriting and the image identity $e(\Phi(A))=e^{-1}$-preimage, gives
$$\int_{\Phi(A)}K=(2^N)^{-1}\int_{(e\circ\Phi)(A)}K(e^{-1}p).$$
4. Apply `lintegral_image_eq_lintegral_abs_det_fderiv_mul` (change of variables) to $e\circ\Phi$, injective on $A$ with derivatives $e\circ D_p$. Since $|\det(e\circ D_p)|=\mathrm{cayleyDensity}\ J\ p_2$ and $e^{-1}(e\,\Phi p)=\Phi p$, the integrand becomes $\mathrm{ofReal}(\mathrm{cayleyDensity}\ J\ p_2)\cdot K(\Phi p)$.

## D18. `New.IsGramSection.lintegral_eq` (theorem)

**Hypotheses.** `hσ : IsGramSection J V σ`, and $K:\mathrm{Mat}_\iota(\mathbb C)\to[0,\infty]$ measurable.

**Conclusion.**
$$\int^-_{Y\in\mathrm{gramCoords}\ J^{-1}(V)}K(Y)=\mathrm{ofReal}\!\Big(\frac{\mathrm{volU}(N)}{2^N}\Big)\int^-_{t\in V}\int^-_{g\in UJ}K(g\,\sigma t),$$
where the inner integral is over `volume` on `U J`.

**Proof.**
1. Constant identity: for real $x$, $(2^N)^{-1}\mathrm{ofReal}(x)=\mathrm{ofReal}(\mathrm{volU}(N)/2^N)\cdot\mathrm{ofReal}(x/\mathrm{volU}(N))$. This uses $\mathrm{volU}(N)>0$ (`volU_pos`) and `ofReal` algebra.
2. Inner formula: for each $t$, apply `lintegral_eq_cayleyChart` to the function $g\mapsto K(g\,\sigma t)$ on `U J`. Together with the constant identity, this gives
$$(2^N)^{-1}\int^-_{y:\det\mathrm{cayleyDenom}\ne0}\mathrm{ofReal}(\mathrm{cayleyDensity}\ J\ y)\,K(\mathrm{cayleyChart}\ J\ y\cdot\sigma t)=\mathrm{ofReal}(\mathrm{volU}(N)/2^N)\int^-_{g\in UJ}K(g\,\sigma t).$$
3. Start from D17. Write `volume` on the product as the product measure, and the restriction to $V\times\{\cdot\}$ as the product of restrictions. Apply Tonelli (`lintegral_prod`) to integrate over $y$ first, and pull constants out of the integral. The inner formula then converts the $y$-integral into the $U J$-integral.
