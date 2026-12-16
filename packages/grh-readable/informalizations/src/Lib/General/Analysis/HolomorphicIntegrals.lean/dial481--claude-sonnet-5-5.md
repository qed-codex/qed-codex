---
module: "src/Lib/General/Analysis/HolomorphicIntegrals.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6a1a7789dd0554265b25f1e96e660b9a11de44dfcbc4e84e55e94da62b13b6cd", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 32, "undecided": 15, "verified": 5, "wrong": 12}
---

# Account of the module

## Setting

The module has four parts. Each part opens its own namespaces and variables.

**Part 1 (section `OperatorIntegral`).** It opens `MeasureTheory` and `Function`.
- Variables: types `Y`, `X`, `Z`, each in an arbitrary universe, so not restricted to `Type`.
- `Y` is a measurable space.
- `X` and `Z` are normed additive commutative groups with a normed ℂ-space structure.
- `μ`, a measure on `Y`, and `F`, a map from `Y` to the continuous ℂ-linear maps `X →L[ℂ] Z`, are explicit variables. They are included in each declaration that mentions them.

**Part 2 (namespace `New`).** It opens `MeasureTheory`, `Metric`, `ContinuousMap`, `Module`, `Real`, `Finset` and `AbstractMeasure`.
- Variables: types `E`, `F`, `K`, each in an arbitrary universe.
  - `E` and `F` are normed ℂ-vector spaces, and `E` is finite-dimensional over ℂ.
  - `p : E` is implicit.
  - `K` is a compact topological space.
  - `f : E → K → ℂ` is implicit.
- Compactness of `K` is included in the declarations of this part that mention `K`. Finite-dimensionality of `E` is included in D12–D15, whereas D8 does not require it and D9 explicitly omits it.
- Inside the namespace, `New.strongIntegral` is written `strongIntegral`.

**Part 3 (section `HolomorphicIntegral`).** It opens `Complex`, `MeasureTheory`, `Metric`, `Module` and `Set`.
- Variables: `E`, `F`, `X` in arbitrary universes.
  - `E` and `F` are normed ℂ-spaces.
  - `X` is a measurable space.
  - `μ` is an implicit measure on `X`.
- Its declarations are named in the `New` namespace.

**Between Parts 3 and 4:** one noncomputable instance (D22), outside any namespace.

**Part 4 (section `HuaIntegral`).** It opens `ComplexOrder`, `Fintype`, `Function`, `Matrix`, `MatrixOrder`, `MeasureTheory` and `Real`.
- The index types `ι`, `κ` live in `Type` (not an arbitrary universe).
- `card` is `Fintype.card`.
- `of` is `Matrix.of`, identifying a function `ι → κ → ℂ` with a matrix.
- `Mᴴ` is the conjugate transpose.
- `v ᵥ* S` is the row-vector–matrix product, and `S *ᵥ y` the matrix–column-vector product.
- `vecMulVec(u,v)` is the rank-one matrix with entries `u_i v_j`.
- `∫⋯∫⁻_s g` is the lower-integral marginal (`lmarginal`). It is the function of `x` obtained by integrating `g` over the coordinates in the finite set `s` with respect to volume, keeping the other coordinates as in `x`.
- `Γ` is `Real.Gamma`.
- Measures on function spaces and matrix spaces are the product volume measures.
- Powers written as inverse norm to a natural number are natural-number powers of the real number `‖·‖⁻¹`.

Only `New.strongIntegral` and the instance D22 are noncomputable.

---

## D1. `New.strongIntegral`

**Definition (noncomputable).** The explicit arguments are `μ : Measure Y` and `F : Y → (X →L[ℂ] Z)`. The value is an element of `X →L[ℂ] Z`.

It is the generalized inverse (`Function.invFun`) of the coercion map from `X →L[ℂ] Z` to functions `X → Z`, evaluated at the function $x\mapsto\int F(y)x\,d\mu(y)$.

- If some continuous linear map has this underlying function, the result is such a map.
- Otherwise the result is an arbitrary, choice-determined element.

## D2. `New.rep_apply_apply`

**Statement.** Let `G : Type*` be a monoid, `ρ : G →* (X →L[ℂ] X)` a monoid homomorphism, `g h : G`, `v : X`. Then $\rho(g)(\rho(h)v)=\rho(gh)v$.

**Proof.** `simp`: `ρ` is multiplicative, and multiplication of operators is composition.

## D3. `HasDerivAt.map_clm`

**Statement.** Let `f : ℝ → X`, `f' : X`, `t : ℝ`, with `HasDerivAt f f' t`, and let `L : X →L[ℂ] Z`. Then $s\mapsto L(f(s))$ has derivative $L f'$ at $t$.

**Proof.** Restrict scalars of `L` to ℝ. This real continuous linear map has a Fréchet derivative at every point. Combine it with the hypothesis by the chain rule `HasFDerivAt.comp_hasDerivAt`.

## D4. `New.strongIntegral_apply_of_exists`

**Statement.** Suppose some `A : X →L[ℂ] Z` satisfies $Ax=\int F(y)x\,d\mu$ for all `x`. Then for each `x`, $\mathrm{strongIntegral}\,\mu\,F\,x=\int F(y)x\,d\mu(y)$.

**Proof.** Take such an `A`. Its underlying function equals $x\mapsto\int F(y)x\,d\mu$ by function extensionality. `invFun_eq` then says the underlying function of `strongIntegral μ F` is this function. Evaluate at `x`.

## D5. `New.exists_continuousLinearMap_apply_eq_integral`

**Statement.** Assume `X` and `Z` are complete spaces, and that for every `x` the map $y\mapsto F(y)x$ is `μ`-integrable. Then there is `A : X →L[ℂ] Z` with $Ax=\int F(y)x\,d\mu$ for all `x`.

**Proof.**
1. Define the ℂ-linear map $T:X\to L^1(Z,\mu)$ sending `x` to the `L¹` class of $F(\cdot)x$. Additivity and homogeneity come from `Integrable.toL1_add` and `Integrable.toL1_smul`.
2. Sequential closed-graph property: suppose $u_n\to x$ in `X` and $T u_n\to g$ in $L^1$. Then $g=Tx$.
   - `L¹` convergence gives convergence in measure of $F(\cdot)u_n$ to `g`. Each $F(\cdot)u_n$ represents $Tu_n$ (`coeFn_toL1`).
   - Choose a subsequence $\varphi$ converging almost everywhere.
   - Each $F(y)$ is continuous, so $F(y)u_{\varphi(n)}\to F(y)x$. By uniqueness of limits, $F(\cdot)x=g$ a.e.
   - Hence $g=Tx$, by `Lp.ext` and `coeFn_toL1`.
3. Since `X` and `L¹(Z)` are complete, `ContinuousLinearMap.ofSeqClosedGraph` gives a continuous linear map from `T`. Compose it with the integration functional `L1.integralCLM'` to get `A`.
4. For `v`, $Av$ is the `L¹` integral of the class of $F(\cdot)v$. It equals the Bochner integral by `integral_eq` and `L1.integral_eq'`.

## D6. `New.strongIntegral_apply`

**Statement.** Assume `X` and `Z` are complete and that each $F(\cdot)x$ is integrable. Then $\mathrm{strongIntegral}\,\mu\,F\,x=\int F(y)x\,d\mu$ for all `x`.

**Proof.** Apply D4, with the existence hypothesis supplied by D5.

## D7. `New.strongIntegral_eval`

**Statement.** Let `K` be a compact space with a measurable space structure `mK`, a Borel-space structure and `R1Space`. Let `μ` be a finite measure on `K`, and `f : C(K,ℂ)`. Take `Y = K`, `X = C(K,ℂ)`, `Z = ℂ` and `F` the evaluation map `evalCLM ℂ`, so `F(k)` evaluates a continuous function at `k`. Then
$$\mathrm{strongIntegral}\,\mu\,(\mathrm{evalCLM}\,\mathbb C)\,f=\int_K f(k)\,d\mu(k).$$

**Proof.** Apply D6. Integrability holds because a continuous function on a compact space is in `L¹` for a finite measure (via `memLp` and `le_rfl`). Completeness of `C(K,ℂ)` is by instance.

## D8. `New.DiscreteSeries.IsAnalyticFamily`

**Definition** of a `Prop`, with explicit arguments `f : E → K → ℂ` and `a : E`. The types `E` (a normed ℂ-space, with no finite-dimensionality assumption) and `K` (a compact topological space) are implicit.

`IsAnalyticFamily f a` holds iff there is `g : E → C(K,ℂ)` such that:
- `g` is analytic at `a` over ℂ, with values in the normed space `C(K,ℂ)`; and
- for all `x` in a neighbourhood of `a`, `g x` equals the function `f x` on `K`.

## D9. `New.DiscreteSeries.IsAnalyticFamily.analyticAt_integral`

(Finite-dimensionality of `E` is omitted.)

**Statement.** Let `K` carry a measurable space `mK`, be Borel and `R1Space`. Let `μ` be a finite measure on `K`, and suppose `IsAnalyticFamily f p`. Then $x\mapsto\int_K f(x,k)\,d\mu(k)$ is analytic at `p` over ℂ.

**Proof.**
1. Take `g` analytic at `p` with `g = f` near `p`.
2. The continuous linear map `strongIntegral μ (evalCLM ℂ)` is analytic at `g p`. Compose it with `g` to get an analytic function of `x`.
3. This composite agrees near `p` with the integral of `f x`. For `x` near `p` where `g x = f x`, the composite value is $\int g(x)(k)\,d\mu=\int f(x,k)\,d\mu$, by D7. Conclude with `AnalyticAt.congr`.

## D10. `New.integral_cauchyKernel_circleMap`

**Statement.** Let `g : ℂ → ℂ`, `c w : ℂ`, `r : ℝ`, with `w` in the open ball `ball c r`, and `g` differentiable on the closed ball. Write $\gamma(\theta)=c+re^{i\theta}$ (`circleMap c r θ`). Then
$$\int_{[0,2\pi]}\frac{1}{\gamma(\theta)-w}\cdot\frac{(\gamma(\theta)-c)\,g(\gamma(\theta))}{\pi\cdot 2}\,d\theta=g(w).$$

**Proof.**
1. The Cauchy integral formula (`DifferentiableOn.circleIntegral_sub_inv_smul`) gives $\oint_{C(c,r)}\frac{g(\zeta)}{\zeta-w}\,d\zeta=2\pi i\,g(w)$.
2. Pointwise, $\gamma'(\theta)\,g(\gamma)/(\gamma-w)=2\pi i\cdot\frac{1}{\gamma-w}\cdot\frac{(\gamma-c)g(\gamma)}{\pi\cdot2}$. This uses `deriv_circleMap`, i.e. $\gamma'=i(\gamma-c)$, and a field computation.
3. Unfold the circle integral as an integral over `Icc 0 (2π)` and pull the constant out.
4. Cancel $2\pi i\neq0$.

## D11. `New.ringInverse_apply_of_isUnit`

**Statement.** Let `X` be a topological space, `g : C(X,ℂ)` a unit of the ring, and `x : X`. Then the ring inverse of `g`, evaluated at `x`, is $(g(x))^{-1}$.

**Proof.** By `eq_inv_of_mul_eq_one_left`, it suffices to show that (inverse of `g`)(x)·g(x) = 1. This is the value at `x` of the product (inverse of `g`)·`g`, which is the constant `1` by `Ring.inverse_mul_cancel`.

## D12. `New.isAnalyticFamily_of_continuousAt_of_differentiableAt`

**Statement.** Let `K` be compact and `R1Space`, `E` finite-dimensional, and `f : E → K → ℂ`, `p : E` implicit. Assume:
- (continuity) for `x` in a neighbourhood of `p`, and every `k`, the uncurried function $(x,k)\mapsto f(x,k)$ is continuous at $(x,k)$;
- (differentiability) for `x` in a neighbourhood of `p`, and every `k`, the function $z\mapsto f(z,k)$ is complex-differentiable at `x`.

Then `IsAnalyticFamily f p`.

**Proof.** Induction on `finrank ℂ E`, generalizing over `E` and `K`.

*Dimension 0.*
- `E` is a subsingleton.
- The function `f p` is continuous on `K`: continuity at `k` follows from the continuity hypothesis at `p`, composed with $k\mapsto(p,k)$.
- Take `g` to be the constant map with value `f p`. It is analytic, and `g x = f x` for all `x`, since `x = p`.

*Dimension n+1.*
1. Choose a continuous linear equivalence $e:E\simeq\mathbb C\times(\mathrm{ULift}(\mathrm{Fin}\,n)\to\mathbb C)$. Transport both hypotheses to the product with `e.symm_map_nhds_eq`.
2. Obtain $r>0$ such that, for every point $y$ of the closed ball of radius `r` about `e p` (product sup metric), both hypotheses hold at `e.symm y` for all `k`.
3. For $w\in\mathbb C$, let $u_w\in C(K\times S,\mathbb C)$, with $S$ the sphere of radius `r` about $(ep)_1$. It is the function $q\mapsto q_2-w$. If $|w-(ep)_1|<r$ it is a unit, being nowhere zero on the sphere.
4. For $x\in\mathrm{ULift}(\mathrm{Fin}\,n)\to\mathbb C$ and $q\in K\times S$, define
   $$G(x,q)=u_{(ep)_1}(q)\cdot f(e^{-1}(q_2,x),q_1)/\pi/2.$$
   - For `x` in the closed ball of radius `r` about $(ep)_2$, the uncurried `G` is continuous at $(x,q)$ and $z\mapsto G(z,q)$ is differentiable at `x`, for all `q`.
   - Apply the induction hypothesis to `G`, on the space $\mathrm{ULift}(\mathrm{Fin}\,n)\to\mathbb C$ with compact `R1` index space $K\times S$. This gives $H$ analytic at $(ep)_2$ with $H=G$ near $(ep)_2$.
5. The map $w\mapsto(u_w)^{-1}$ (ring inverse) is analytic at $(ep)_1$. This uses `analyticOnNhd_inverse` at the unit $u_{(ep)_1}$ and analyticity of $w\mapsto u_w$. Hence $y\mapsto(u_{(ey)_1})^{-1}\cdot H((ey)_2)$ is analytic at `p`, by composition with the analytic maps `e`, `fst`, `snd`.
6. Let $\mathrm{param}(\theta)$ be the point $\gamma(\theta)$ of the sphere, and `ν` the push-forward under `param` of Lebesgue measure restricted to $[0,2\pi]$. Let `avg` be the continuous linear map $C(K\times S,\mathbb C)\to C(K,\mathbb C)$ given by `contractSndCLM` of `strongIntegral ν (evalCLM ℂ)`. It integrates out the sphere variable against `ν`.
7. Witness: $g(y)=\mathrm{avg}\big((u_{(ey)_1})^{-1}\cdot H((ey)_2)\big)$. It is analytic at `p`, being a continuous linear map applied to an analytic function.
8. Agreement with `f` near `p`.
   - Consider `y` with $(ey)_1$ in the open ball about $(ep)_1$ of radius `r`, with $H((ey)_2)=G((ey)_2)$, and with $(ey)_2$ in the closed ball about $(ep)_2$.
   - By D7, `integral_map` and D11, $g(y)(k)$ is the integral over $\theta\in[0,2\pi]$ of $\frac{1}{\gamma(\theta)-w}\cdot\frac{(\gamma(\theta)-c)\,f(e^{-1}(\gamma(\theta),(ey)_2),k)}{\pi\cdot2}$, with $w=(ey)_1$ and $c=(ep)_1$.
   - Apply D10 to $z\mapsto f(e^{-1}(z,(ey)_2),k)$, which is differentiable on the closed ball. The result is $f(e^{-1}(ey),k)=f(y,k)$.

## D13. `New.isAnalyticFamily_of_differentiable`

**Statement.** Let `K` be `R1Space`. Suppose that for `x` near `p`, and every `k`, $f$ uncurried is continuous at $(x,k)$ and $z\mapsto f(z,k)$ is differentiable at `x`. Then `IsAnalyticFamily f p`.

**Proof.** Apply D12, taking its two hypotheses from the two components of the combined hypothesis.

## D14. `New.DiscreteSeries.IsAnalyticFamily.of_analyticAt`

**Statement.** Let `K` be `R1Space`, `ι : K → F` continuous, `Θ : E × F → ℂ`, and suppose `Θ` is analytic at $(p,\iota(k))$ for each `k`. Then `IsAnalyticFamily` holds at `p` for the family $(x,k)\mapsto\Theta(x,\iota(k))$.

**Proof.**
1. Claim: for `x` near `p`, `Θ` is analytic at $(x,\iota(k))$ for all `k`.
   - Apply `IsCompact.eventually_forall_mem` to the compact set of all of `K`, the continuous map $(x,k)\mapsto(x,\iota k)$, and the set of points where `Θ` is analytic.
   - Its hypothesis is that analyticity at a point persists in a neighbourhood (`eventually_analyticAt`).
2. Apply D12.
   - For `x` as in the claim, continuity of the uncurried family at $(x,k)$ follows from analyticity of `Θ` there.
   - Differentiability in `x` is differentiability of `Θ` at $(x,\iota k)$ composed with $x\mapsto(x,\iota k)$.

## D15. `New.analyticAt_of_eventually_differentiableAt`

**Statement.** Assume `F` is also finite-dimensional. Let `f : E → F` be complex-differentiable at every point near `p`. Then `f` is analytic at `p` over ℂ.

**Proof.**
1. Let $e:F\simeq(\mathrm{Fin}(\mathrm{finrank}\,F)\to\mathbb C)$ be the continuous linear equivalence from `finBasis`.
2. Each coordinate $y\mapsto(e f(y))_i$ is analytic at `p`.
   - The family indexed by `Unit` is an analytic family by D12. Continuity comes from differentiability of `f` (hence continuity) at nearby points, and differentiability from that of `f`.
   - Apply D9 with the Dirac measure on `Unit`.
3. Then $f=e^{-1}\circ(\text{coordinates})$ is analytic at `p`, by `AnalyticAt.pi` and composition with $e^{-1}$.

## D16. `New.hasFDerivAt_mvPolynomial_eval` (tagged `fun_prop`)

**Statement.** Let `ι : Type*` be a finite type, `P : MvPolynomial ι ℂ`, `x : ι → ℂ`. Then the map $y\mapsto P(y)$ has, over ℂ, Fréchet derivative at `x`
$$\sum_{i}(\partial_iP)(x)\cdot\pi_i,$$
where $\pi_i$ is the $i$-th coordinate functional and $\partial_iP$ is the formal partial derivative (`pderiv`).

**Proof.** Classical decidability, then induction on `P` by `MvPolynomial.induction_on`.
- Constant: `hasFDerivAt_const`.
- Sum: `HasFDerivAt.fun_add`, with `add_smul` and `sum_add_distrib`.
- Multiplication by a variable $X_i$: the product rule `HasFDerivAt.fun_mul`, with the derivative of the coordinate function. Simplify with `Pi.single_apply`, `mul_smul` and `smul_sum`.

## D17. `New.eq_fderiv_of_double`

**Statement.** Let `P : E → F` be complex-differentiable at `0` and satisfy $P(w+w)=P(w)+P(w)$ for all `w`. Then $P(w)=(\mathrm{fderiv}_{\mathbb C}P\,0)(w)$ for all `w`.

**Proof.**
1. Doubling at `0` gives $P(0)=0$.
2. Doubling at $x/2$ gives $2\,P(x/2)=P(x)$.
3. By induction on `n`, $2^n\,(P(2^{-n}w)-P(0))=P(w)$.
4. $\|2^n\|\to\infty$. Differentiability at `0` gives (`HasFDerivAt.lim`) that $2^n(P(2^{-n}w)-P(0))\to(\mathrm{fderiv}\,P\,0)w$.
5. This sequence is constantly $P(w)$. By uniqueness of limits, $P(w)=(\mathrm{fderiv}\,P\,0)w$.

## D18. `New.norm_sub_le_of_holomorphic_bdd`

**Statement.** Let `f : E → F` be differentiable on the open ball `ball c r`, with $\|f(w)\|\le B$ for all `w` in the ball, and let `z` be in the ball. Then $\|f(z)-f(c)\|\le\frac{2B}{r}\,\|z-c\|$.

**Proof.**
1. `c` lies in the ball, since `r > 0` follows from `z` being in the ball.
2. `f` maps the ball into the closed ball of radius `2B` about `f c`, since $\|f(w)-f(c)\|\le\|f(w)\|+\|f(c)\|\le2B$.
3. `dist_le_div_mul_dist_of_mapsTo_ball` (a Schwarz-lemma estimate) gives $d(f z,f c)\le\frac{2B}{r}d(z,c)$. Rewrite distances as norms.

## D19. `New.aestronglyMeasurable_clm_of_apply`

**Statement.** Assume `E` is finite-dimensional. Let `A : X → (E →L[ℂ] F)` be such that, for every `y ∈ E`, $x\mapsto A_xy$ is a.e. strongly measurable. Then `A` is a.e. strongly measurable for `μ`.

**Proof.**
1. Fix a basis $b_i$ of `E`, indexed by `Fin (finrank ℂ E)` (`finBasis`).
2. Let $R_i:F\to(E\to_L F)$ be the continuous linear map $w\mapsto(v\mapsto b^*_i(v)\,w)$, where $b^*_i$ is the $i$-th coordinate functional (`smulRightL`).
3. For every `x`, $A_x=\sum_iR_i(A_xb_i)$, by checking on the basis.
4. Each summand is a continuous map applied to the a.e. strongly measurable $x\mapsto A_xb_i$. A finite sum of such functions is a.e. strongly measurable. Transfer via the pointwise identity.

## D20. `New.eventually_differentiableAt_integral`

**Statement.** Assume `E` is finite-dimensional. Let `f : E → X → F`, `z : E`, `g : X → ℝ`, with:
- `g` integrable;
- for each `w`, $f(w,\cdot)$ a.e. strongly measurable;
- for `w` near `z`, and every `x`, $f(\cdot,x)$ differentiable at `w` and $\|f(w,x)\|\le g(x)$.

Then for `w` near `z`, the function $u\mapsto\int f(u,x)\,d\mu(x)$ is complex-differentiable at `w`.

**Proof.**
1. For `w` near `z`, the domination and differentiability hold in a whole neighbourhood of `w`, since the set of such `w` is a neighbourhood. Take a ball $B(w,r)$ on which they hold at every point.
2. For each `x`, $f(\cdot,x)$ has Fréchet derivative $D_x:=\mathrm{fderiv}\,f(\cdot,x)(w)$ at `w`.
3. For each direction `y`, $x\mapsto D_xy$ is a.e. strongly measurable. It is an a.e. limit of difference quotients, which are measurable by hypothesis.
4. By D19, $x\mapsto D_x$ is a.e. strongly measurable.
5. $f(w,\cdot)$ is integrable, being dominated by `g`.
6. By D18 applied to $v\mapsto f(v,x)$ on the ball, with bound $g(x)$, we have $\|f(u,x)-f(w,x)\|\le\frac{2g(x)}{r}\|u-w\|$ for `u` in the ball.
7. `hasFDerivAt_integral_of_dominated_loc_of_lip'` shows $u\mapsto\int f(u,x)\,d\mu$ has Fréchet derivative $\int D_x\,d\mu$ at `w`. In particular it is differentiable at `w`.

## D21. `New.analyticOnNhd_integral_mul_rpow`

**Statement.** Let `T : X → ℂ`, `N : X → ℝ`, `s t : ℝ`. Assume:
- `N` is everywhere positive and measurable;
- $a\mapsto T(a)\,N(a)^s$ (the real power, cast to ℂ) has finite integral;
- $a\mapsto T(a)\,N(a)^t$ is integrable.

Write $\Phi(z)=\int T(a)\,N(a)^z\,d\mu(a)$ for real `z`. Then:
1. for every $z\in[s,t]$, $a\mapsto T(a)N(a)^z$ is integrable;
2. `Φ` is continuous on $[s,t]$;
3. `Φ` is analytic over ℝ at every point of the open interval $(s,t)$ (`AnalyticOnNhd`).

**Proof.**
1. Convert real powers to complex powers: $N(a)^z=N(a)^{(z:\mathbb C)}$.
2. For complex `z`, $T\,N^z=T\,N^t\,N^{z-t}$. So $a\mapsto T(a)N(a)^z$ is a.e. strongly measurable, using the hypothesis at `t` and measurability of $N^{z-t}$. In particular, finite integral at `s` upgrades to integrability.
3. Set $\mathrm{bound}(a)=\|T(a)N(a)^s\|+\|T(a)N(a)^t\|$. It is integrable.
4. For complex `z` with $\mathrm{Re}\,z\in[s,t]$, the map $w\mapsto T(a)N(a)^w$ is differentiable at `z`, and $\|T(a)N(a)^z\|\le\mathrm{bound}(a)$. Indeed, $\|T\|N^{\mathrm{Re}\,z}\le\|T\|N^s+\|T\|N^t$. If $N\ge1$, use $N^{\mathrm{Re}z}\le N^t$. If $N\le1$, use $N^{\mathrm{Re}z}\le N^s$.
5. Part 1 follows from the bound.
6. Part 2 follows from `continuousOn_of_dominated`, each integrand being continuous in `z`.
7. Part 3. Fix $z\in(s,t)$.
   - The set $\{w:\mathrm{Re}\,w\in[s,t]\}$ is a neighbourhood of `z`.
   - By D20 (with $g=\mathrm{bound}$) the complex-variable integral is differentiable near `z`.
   - By D15 it is analytic at `z` over ℂ.
   - Restrict scalars to ℝ and compose with the real inclusion $\mathbb R\to\mathbb C$ (`ofRealCLM`).

## D22. `instNormedSpaceComplexSubtypeMemSubmodule_lib`

**Noncomputable instance**, outside any namespace. Let `E` be a normed additive commutative group with a normed ℂ-space structure, and `V` a ℂ-submodule of `E`. The instance supplies `NormedSpace ℂ V`, with respect to the seminormed group structure derived from the normed group structure of `V`. It is given by the library's `Submodule.normedSpace`.

## D23. `New.eq_zero_of_submersion`

**Statement.** Let `E`, `F` be complete normed ℂ-spaces. Let `G : F → ℂ`, `f : E → F`, `f' : E →L[ℂ] F`, `a : E`. Assume:
- `G` is analytic on all of `F` (`AnalyticOnNhd` on the whole space);
- `f` has strict Fréchet derivative `f'` at `a`;
- the range of `f'` is the whole of `F`;
- for `x` near `a`, $G(f(x))=0$.

Then $G(y)=0$ for all $y\in F$.

**Proof.**
1. Since `f'` is surjective and `f` is strictly differentiable at `a`, the image filter of $\mathcal N(a)$ under `f` is $\mathcal N(f(a))$ (`HasStrictFDerivAt.map_nhds_eq_of_surj`). So `G` vanishes near $f(a)$.
2. `G` and the constant `0` are analytic on all of `F`, and agree near $f(a)$. By the identity theorem (`AnalyticOnNhd.eq_of_eventuallyEq`), $G=0$ everywhere.

## D24. `New.lintegral_norm_add_rpow`

**Statement.** For `z : ℂ` with $\mathrm{Im}\,z>0$ and real $s>1/2$,
$$\int^-_{\mathbb R}\mathrm{ofReal}\big(\|z+t\|^{-2s}\big)\,dt=\mathrm{ofReal}\Big(\sqrt\pi\,\frac{\Gamma(s-\frac12)}{\Gamma(s)}\,(\mathrm{Im}\,z)^{-(2s-1)}\Big).$$

**Proof.**
1. Translate the variable by $\mathrm{Re}\,z$ (`lintegral_sub_right_eq_self`).
2. For real `t`, $\|z+(t-\mathrm{Re}\,z)\|^{-2s}=\big((\mathrm{Im}\,z)^2+t^2\big)^{-s}$. Use `Complex.norm_eq_sqrt_sq_add_sq` and the rules for real powers.
3. Apply `New.lintegral_inv_add_rpow` with $V=\mathbb R$, $q(x)=x^2$, $a=1/2$ (the Gaussian instance on ℝ), $c=(\mathrm{Im}\,z)^2$.
4. Rewrite $(1/(\mathrm{Im}\,z)^2)^{s-1/2}=(\mathrm{Im}\,z)^{-(2s-1)}$ and $\pi^{1/2}=\sqrt\pi$. Finish with `ring_nf`.

## D25. `New.norm_det_star_mul_self_add_vecMulVec`

**Statement.** Let `κ : Type` be finite with decidable equality, `C : Matrix κ κ ℂ` with $\det C\ne0$ (this hypothesis is unused), and `y : κ → ℂ`. Then
$$\big\|\det\big(C^*C+\mathrm{vecMulVec}(\overline{yC},\,yC)\big)\big\|=\|\det C\|^2\Big(1+\sum_j\|y_j\|^2\Big),$$
where $yC$ is `y ᵥ* C` and the first factor is its entrywise conjugate (`star`).

**Proof.**
1. Factor the matrix: $C^*C+\mathrm{vecMulVec}(\overline{yC},yC)=C^*\,(1+\mathrm{vecMulVec}(\bar y,y))\,C$.
2. By the rank-one determinant formula (`det_one_add_replicateCol_mul_replicateRow`), $\det(1+\mathrm{vecMulVec}(\bar y,y))=1+\sum_j\|y_j\|^2$.
3. Use multiplicativity of `det`, $\det C^{*}=\overline{\det C}$, multiplicativity of the norm and invariance of the norm under `star`. The nonnegative real $1+\sum\|y_j\|^2$, cast to ℂ, has norm equal to itself.

## D26. `New.lintegral_one_add_sum_norm_sq_inv_pow`

**Statement.** For `κ : Type` a finite type,
$$\int^-_{y:\kappa\to\mathbb C}\mathrm{ofReal}\Big(\big(1+\textstyle\sum_j\|y_j\|^2\big)^{-(\mathrm{card}\,\kappa+1)}\Big)=\mathrm{ofReal}\Big(\frac{\pi^{\mathrm{card}\kappa}}{(\mathrm{card}\kappa)!}\Big).$$
The exponent is a natural number, applied to the inverse.

**Proof.**
1. Turn the natural power into a real power.
2. Apply `New.lintegral_inv_add_rpow` with $c=1$, $s=\mathrm{card}\,\kappa+1$, $q(y)=\sum\|y_j\|^2$ and $a=\mathrm{card}\,\kappa$. The Gaussian data come from the instance for ℂ (exponent 1) and `HasGaussianIntegral.pi`, which give exponent $1\cdot\mathrm{card}\,\kappa$.
3. Gamma at naturals gives factorials (`Gamma_nat_eq_factorial`), and the remaining factors simplify.

## D27. `New.lintegral_norm_det_add_vecMulVec_inv_pow_le`

**Statement.** Let `κ : Type` be finite with decidable equality, `M S : Matrix κ κ ℂ`, `M` positive definite, $\det S\neq0$, `a : κ → ℂ`, and `r : ℕ` with $\mathrm{card}\,\kappa\le r$. Then
$$\int^-_{v:\kappa\to\mathbb C}\mathrm{ofReal}\Big(\big\|\det\big(M+\mathrm{vecMulVec}(\overline{vS+a},\,vS+a)\big)\big\|^{-(r+1)}\Big)\le\mathrm{ofReal}\Big(\frac{\pi^{\mathrm{card}\kappa}}{(\mathrm{card}\kappa)!\,\|\det S\|^2}\,\|\det M\|^{-r}\Big).$$
Here $vS+a$ abbreviates `v ᵥ* S + a`.

**Proof.**
1. A positive definite matrix is strictly positive, so $M=C^*C$ with `C` invertible. Thus $\det C\neq0$.
2. For every `y`, $\big((CS^{-1})^{\mathsf T}y+(-a)S^{-1}\big)S+a=yC$. This uses `mulVec_transpose` and `add_vecMul`.
3. Put $B=\|\det(C^*C)\|^{-r}/\|\det S\|^2$. For real `u`, a Jacobian identity holds: $\|\det(CS^{-1})^{\mathsf T}\|^2\,(\|\det C\|^2u)^{-(r+1)}=B\,u^{-(r+1)}$.
4. The integral equals
   $$\int^-_y\mathrm{ofReal}\big(\|\det(CS^{-1})^{\mathsf T}\|^2\big)\cdot\mathrm{ofReal}\big((\|\det C\|^2(1+\textstyle\sum\|y_j\|^2))^{-(r+1)}\big).$$
   - Translate by $-aS^{-1}$ (`lintegral_add_right_eq_self`).
   - Change variables by the invertible matrix $(CS^{-1})^{\mathsf T}$ (`lintegral_eq_norm_det_sq_mul_lintegral_mulVec`).
   - Use the substitution identity of step 2 and D25.
5. By the Jacobian identity, this equals $\int^-\mathrm{ofReal}(B)\,\mathrm{ofReal}\big((1+\sum\|y_j\|^2)^{-(r+1)}\big)$.
6. Since $1+\sum\|y_j\|^2\ge1$, its inverse is at most 1. As $r+1\ge\mathrm{card}\,\kappa+1$, the integrand is bounded by $\mathrm{ofReal}(B)\,\mathrm{ofReal}\big((1+\sum\|y_j\|^2)^{-(\mathrm{card}\kappa+1)}\big)$ (`lintegral_mono`, `pow_le_pow_of_le_one`).
7. Pull out the constant and apply D26. The result is $\mathrm{ofReal}\big(\pi^{\mathrm{card}\kappa}/(\mathrm{card}\kappa)!/\|\det S\|^2\cdot\|\det(C^*C)\|^{-r}\big)$, which is the right side. Finish with `ring_nf`.

## D28. `New.hua_integral_le`

**Statement.** Let `ι κ : Type`, with `ι` having decidable equality, and `κ` finite with decidable equality. The implicit arguments are `M : Matrix κ κ ℂ`, `c : ℝ` and `r : ℕ`. The explicit arguments, in order, are:
- `S : Matrix κ κ ℂ`, with $\det S\neq0$;
- `a : ι → κ → ℂ`;
- `M` positive definite;
- $0\le c$;
- `s : Finset ι`;
- $\mathrm{card}\,\kappa\le r$;
- `x : ι → κ → ℂ`.

Let $K=\pi^{\mathrm{card}\kappa}/(\mathrm{card}\kappa)!/\|\det S\|^2$. Then
$$\Big(\int\!\!\cdots\!\!\int^-_{s}\ y\mapsto\mathrm{ofReal}\Big(c\,\Big\|\det\Big(M+\sum_{i\in s}\mathrm{vecMulVec}(\overline{y_iS+a_i},\,y_iS+a_i)\Big)\Big\|^{-(|s|+r)}\Big)\Big)(x)\le\mathrm{ofReal}\Big(c\,\big(K^{|s|}\,\|\det M\|^{-r}\big)\Big).$$
Here `y : ι → κ → ℂ`, and $y_iS+a_i$ is `y i ᵥ* S + a i`.

**Proof.** Induction on `s`, generalizing over `M`, `r`, `x`.

*Empty `s`.* The marginal over no variables is evaluation, and the claim holds by `simp`.

*Insert `i ∉ s`.*
1. By `lmarginal_insert`, the marginal over `insert i s` at `x` is $\int^-_v$ (over the `i`-th coordinate `v`) of the `s`-marginal at `x` with the `i`-th coordinate replaced by `v`.
2. Put $M'_v=M+\mathrm{vecMulVec}(\overline{vS+a_i},\,vS+a_i)$. It is positive definite, as the sum of a positive definite and a positive semidefinite matrix.
3. The sum over `insert i s` splits off the `i`-term. Also $|{\rm insert}\ i\ s|+r=|s|+(r+1)$. So the inner marginal equals the one for $(M'_v,s,r+1)$.
4. The induction hypothesis (with $\mathrm{card}\,\kappa\le r+1$) bounds it by $\mathrm{ofReal}\big(c\,K^{|s|}\,\|\det M'_v\|^{-(r+1)}\big)$.
5. Pull out the constant $c\,K^{|s|}$. Then D27 gives $\int^-\mathrm{ofReal}\big(\|\det M'_v\|^{-(r+1)}\big)\,dv\le\mathrm{ofReal}\big(K\,\|\det M\|^{-r}\big)$.
6. Combine with `card_insert_of_notMem`: $c\,K^{|s|}\cdot K\,\|\det M\|^{-r}=c\,K^{|s|+1}\|\det M\|^{-r}$.

## D29. `New.pi_pow_div_factorial_le_one`

**Statement.** For `k : ℕ` with $7\le k$, $\pi^k/k!\le1$.

**Proof.** Since $k!>0$, rewrite as $\pi^k\le k!$. Induct from $k=7$ with `Nat.le_induction`.
- *Base case:* use $\pi<3.15$ (`pi_lt_d2`) and a numerical evaluation of $7!$.
- *Step:* since $\pi\le4\le k+1$, we get $\pi^{k+1}=\pi\cdot\pi^k\le(k+1)\,k!=(k+1)!$.

## D30. `New.lintegral_comp_mul_add`

**Statement.** Let `ι κ : Type` be finite types, with `ι` having decidable equality. Let `S : Matrix ι ι ℂ` with $\det S\neq0$, `c : Matrix ι κ ℂ`, and `g : (ι → κ → ℂ) → ENNReal` measurable (implicit). Then
$$\int^-_{A}g(S\cdot\mathrm{of}A+c)=\mathrm{ofReal}\big(\|\det S\|^{-2\,\mathrm{card}\,\kappa}\big)\int^-_Ag(A),$$
where the factor is the natural power $2\,\mathrm{card}\,\kappa$ of $\|\det S\|^{-1}$. The matrix $S\cdot\mathrm{of}A+c$ is viewed as an element of `ι → κ → ℂ`.

**Proof.**
1. Let `e` be the curry linear equivalence $(\iota\times\kappa\to\mathbb C)\simeq(\iota\to\kappa\to\mathbb C)$. Let `f` be the conjugate by `e` of the linear map of the Kronecker product $S\otimes1_\kappa$. Then $f(A)=S\cdot\mathrm{of}A$.
2. Viewed as a real-linear map, `f` has determinant $\|\det S\|^{2\,\mathrm{card}\,\kappa}$. This uses `LinearMap.det_restrictScalars` (the complex determinant becomes norm squared), `LinearMap.det_conj` and `det_kronecker`, which gives $(\det S)^{\mathrm{card}\,\kappa}$.
3. This quantity is positive since $\det S\ne0$.
4. Write the integral as $\int g(A+c)\,d(f_*\mathrm{vol})$ (`lintegral_map`, using measurability of $g(\cdot+c)$ and continuity of `f`). By `Measure.map_linearMap_addHaar_eq_smul_addHaar`, $f_*\mathrm{vol}=|\det|^{-1}\mathrm{vol}$. Finish with `lintegral_smul_measure`, translation invariance (`lintegral_add_right_eq_self`) and the determinant computation.

## D31. `New.measurable_det_add_conjTranspose_mul`

**Statement.** Let `ι κ : Type` be finite, `κ` with decidable equality, `S : Matrix ι ι ℂ`, `c : Matrix ι κ ℂ`, `G : Matrix κ κ ℂ`. Then the map $A\mapsto\det\big(G+(S\cdot\mathrm{of}A+c)^{\mathsf H}(S\cdot\mathrm{of}A+c)\big)$, from `ι → κ → ℂ` to ℂ, is measurable.

**Proof.** The map is continuous (`fun_prop`), hence measurable.

## D32. `New.lintegral_norm_det_add_inv_pow_le`

**Statement.** Let `ι κ : Type` be finite with decidable equality. Let `S : Matrix ι ι ℂ` with $\det S\ne0$, `c : Matrix ι κ ℂ`, `G : Matrix κ κ ℂ` positive definite, `C : ℝ` with $0\le C$, and $7\le\mathrm{card}\,\kappa$. Then
$$\int^-_A\mathrm{ofReal}\Big(C\,\big\|\det\big(G+(S\,\mathrm{of}A+c)^{\mathsf H}(S\,\mathrm{of}A+c)\big)\big\|^{-(\mathrm{card}\kappa+\mathrm{card}\iota)}\Big)\le\mathrm{ofReal}\Big(C\,\big(\|\det S\|^{-2\,\mathrm{card}\kappa}\,\|\det G\|^{-\mathrm{card}\kappa}\big)\Big).$$
The exponents are natural powers of the inverse norms.

**Proof.**
1. Let $g(v)=\mathrm{ofReal}\big(C\,\|\det(G+(\mathrm{of}v)^{\mathsf H}\mathrm{of}v)\|^{-(\mathrm{card}\kappa+\mathrm{card}\iota)}\big)$. It is measurable by D31 with $S=1$, $c=0$.
2. $(\mathrm{of}v)^{\mathsf H}\mathrm{of}v=\sum_i\mathrm{vecMulVec}(\overline{v_i},v_i)$.
3. Claim: $\int^- g\le\mathrm{ofReal}\big(C\,\|\det G\|^{-\mathrm{card}\kappa}\big)$.
   - $\int^- g$ is the full marginal over all coordinates, evaluated at $0$ (`lintegral_eq_lmarginal_univ`).
   - Apply D28 with $S=1$, $a=0$, $s$ the full index set, $r=\mathrm{card}\,\kappa$, $x=0$. It bounds this by $\mathrm{ofReal}\big(C\,((\pi^{\mathrm{card}\kappa}/(\mathrm{card}\kappa)!)^{\mathrm{card}\iota}\,\|\det G\|^{-\mathrm{card}\kappa})\big)$. The exponent of the inverse norm is rearranged by commutativity of addition.
   - By D29 (using $7\le\mathrm{card}\,\kappa$), $\pi^{\mathrm{card}\kappa}/(\mathrm{card}\kappa)!\le1$, so its $\mathrm{card}\,\iota$-th power is at most 1.
4. By D30, the original integral equals $\mathrm{ofReal}(\|\det S\|^{-2\mathrm{card}\kappa})\cdot\int^- g$.
5. Apply the claim, then combine the constants using `ENNReal.ofReal_mul` and commutativity of multiplication.
