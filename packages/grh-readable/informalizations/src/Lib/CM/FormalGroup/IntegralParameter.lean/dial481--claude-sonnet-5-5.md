---
module: "src/Lib/CM/FormalGroup/IntegralParameter.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "8e56a606b5ca7a834e07c448e3054948b482f3de59adc1f0747c61286cfa37c6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 51, "undecided": 16, "verified": 22, "wrong": 13}
---

# Setting

- All declarations lie in the namespace `New`. The module has two sections. The first, "IntegralParameter", opens `PowerSeries` and `WithPiTopology`. The second, "SeriesParts", opens `PowerSeries` and `Finset`.
- Throughout, $p$ is a natural number with `Fact p.Prime`, and $p$ is an implicit argument. $\mathbb C_p$ is the completion of an algebraic closure of $\mathbb Q_p$. Write $\mathcal O=$ `valRingCp p`, the subring of $\mathbb C_p$ of elements of norm $\le1$. Write $\mathbb C_p[[X]]$ and $\mathcal O[[X]]$ for the one-variable power series rings. $\frac{d}{dX}$ is `PowerSeries.derivative`.
- `seriesToCp` is the ring homomorphism $\mathcal O[[X]]\to\mathbb C_p[[X]]$ that applies the inclusion $\mathcal O\hookrightarrow\mathbb C_p$ to every coefficient. It is the one-variable case of the multivariable `New.seriesToCp`. Because of the `WithPiTopology` opening, $\mathbb C_p[[X]]$ carries the product topology (coefficientwise), and in this topology `Continuous` in D12 is meant.
- `subst T f` is formal substitution of $T$ into $f$. `HasSubst T` is the condition for this to be defined. It holds when $\mathrm{constantCoeff}\,T=0$, and this is how it is always established below. `rescale a f` is $\sum a^nf_nX^n$.
- In the first section, $B$ (a subring of $\mathbb C_p[[X]]$) and $T$ (a power series) are implicit variables inside `namespace IsSeriesGenerator`. Inside `namespace CMLattice` there are $d:\mathbb N$ and an explicit $C:$ `CMLattice d`, together with `[PadicPlace p]`, so that `ιₚ : ℂ →+* ℂ_[p]` is available. Later, `[PrimeSevenModEight d]` is added.
- In the second section the implicit variables are $m,r,n:\mathbb N$ and $f,T\in\mathbb C_p[[X]]$.
- `integralSeriesRing` and `congruencePart` are noncomputable definitions. `integralBelow` is an ordinary definition. No type is required to lie in `Type` beyond the ones already fixed by the reference declarations. The rings $R$ in D45–D51 are arbitrary `Type*`.

## D1. `New.seriesToCp_eq_map`

For $g\in\mathcal O[[X]]$, `seriesToCp g` $=$ `PowerSeries.map` (the subtype inclusion $\mathcal O\to\mathbb C_p$) $g$. The proof is by definitional unfolding (`rfl`).

## D2. `New.coeff_seriesToCp`

For $n\in\mathbb N$ and $g\in\mathcal O[[X]]$, $\mathrm{coeff}_n(\mathrm{seriesToCp}\,g)$ is the coefficient $\mathrm{coeff}_n\,g\in\mathcal O$ viewed in $\mathbb C_p$. The proof is `rfl`.

## D3. `New.constantCoeff_seriesToCp`

For $g\in\mathcal O[[X]]$, $\mathrm{constantCoeff}(\mathrm{seriesToCp}\,g)$ is the constant coefficient of $g$ viewed in $\mathbb C_p$. The proof is `rfl`.

## D4. `New.derivative_seriesToCp`

For $g\in\mathcal O[[X]]$, $\frac{d}{dX}(\mathrm{seriesToCp}\,g)=\mathrm{seriesToCp}(\frac{d}{dX}g)$. The proof is the symmetric form of `New.map_pderiv` for the inclusion $\mathcal O\to\mathbb C_p$, with the single index of the one-variable case.

## D5. `New.IsSeriesGenerator` (structure, a `Prop`)

Parameters, both explicit: a subring $A\subseteq\mathbb C_p[[X]]$ and a series $T\in\mathbb C_p[[X]]$. The fields, in order, are:

1. `constantCoeff_eq_zero`: $\mathrm{constantCoeff}\,T=0$.
2. `coeff_one`: $\mathrm{coeff}_1T=1$.
3. `mem_iff`: for every $f\in\mathbb C_p[[X]]$, $f\in A\iff\exists g\in\mathcal O[[X]],\ f=\mathrm{subst}\,T\,(\mathrm{seriesToCp}\,g)$.

## D6. `New.constantCoeff_rescale` (simp)

For $a\in\mathbb C_p$ and $f\in\mathbb C_p[[X]]$ (both implicit), $\mathrm{constantCoeff}(\mathrm{rescale}\,a\,f)=\mathrm{constantCoeff}\,f$. The proof is `simp` after unfolding `rescale`.

## D7. `New.rescale_smul` (simp)

For $a,c\in\mathbb C_p$ and $f\in\mathbb C_p[[X]]$, $\mathrm{rescale}\,a\,(c\cdot f)=c\cdot\mathrm{rescale}\,a\,f$. The proof compares coefficients, using commutativity of multiplication.

## D8. `New.constantCoeff_subst_eq` (simp)

Given $T\in\mathbb C_p[[X]]$ with $\mathrm{constantCoeff}\,T=0$, for every $f\in\mathbb C_p[[X]]$ we have $\mathrm{constantCoeff}(f.\mathrm{subst}\,T)=\mathrm{constantCoeff}\,f$. This is `New.constantCoeff_subst_of_constantCoeff_eq_zero` applied to $T$.

## D9. `New.coeff_one_subst`

Given $T$ with $\mathrm{constantCoeff}\,T=0$, for every $f$ we have $\mathrm{coeff}_1(f.\mathrm{subst}\,T)=\mathrm{coeff}_1f\cdot\mathrm{coeff}_1T$.

Proof. First, $\mathrm{coeff}_1(T^n)=0$ for $n\ne1$. For $n=0$ this holds because $T^0=1$. For $n\ge2$ it holds because $T$ has no constant term. Then expand $\mathrm{coeff}_1(\mathrm{subst}\,T\,f)$ as the finsum $\sum_n f_n\,\mathrm{coeff}_1(T^n)$, using `coeff_subst'`. The sum collapses to the $n=1$ term.

## D10. `New.rescale_subst`

Given $a\in\mathbb C_p$ and $T$ with $\mathrm{constantCoeff}\,T=0$, for every $f$ we have $\mathrm{rescale}\,a\,(f.\mathrm{subst}\,T)=f.\mathrm{subst}\,(\mathrm{rescale}\,a\,T)$.

Proof. Write rescaling as substitution of $aX$. Then use associativity of substitution `subst_comp_subst_apply`. Both substitutions are admissible because $T$ and $aX$ have zero constant term.

## D11. `New.subst_seriesToCp_subst`

Hypotheses: $T\in\mathbb C_p[[X]]$ with constant coefficient $0$; $F\in\mathcal O[[X]]$ with constant coefficient $0$; $G\in\mathcal O[[X]]$. Conclusion:
$$\mathrm{subst}\,T\,(\mathrm{seriesToCp}(\mathrm{subst}\,F\,G))=\mathrm{subst}\,(\mathrm{subst}\,T\,(\mathrm{seriesToCp}\,F))\,(\mathrm{seriesToCp}\,G).$$

Proof. Push the coefficient map through the substitution (`map_subst`, using that $F$ has zero constant term, and D1). Then apply associativity of substitution. The side condition is that $\mathrm{seriesToCp}\,F$ has zero constant term, by D3, and that $T$ has zero constant term.

## D12. `New.continuous_subst` (fun_prop)

Given `HasSubst T`, the map $f\mapsto\mathrm{subst}\,T\,f$ on $\mathbb C_p[[X]]$ is continuous.

Proof. Continuity into a product reduces to each coefficient $\alpha$. For fixed $\alpha$, only finitely many $n$ have $\mathrm{coeff}_\alpha(T^n)\neq0$, by `coeff_subst_finite`. Hence $\mathrm{coeff}_\alpha(\mathrm{subst}\,T\,f)$ is a finite sum $\sum_n f_n\,\mathrm{coeff}_\alpha(T^n)$. This is a finite combination of coordinate functions of $f$, so it is continuous.

## D13. `New.IsSeriesGenerator.exists_subst_inverse`

Hypothesis: `hB : IsSeriesGenerator B T`. Conclusion: there is $Z\in\mathbb C_p[[X]]$ with

- $\mathrm{constantCoeff}\,Z=0$,
- $\mathrm{subst}\,Z\,T=X$,
- $\mathrm{subst}\,T\,Z=X$,
- for every $f$, $f\in B\iff\mathrm{subst}\,Z\,f\in\mathrm{range}(\mathrm{seriesToCp})$.

Proof. $\mathrm{coeff}_1T=1$ is a unit and $\mathrm{constantCoeff}\,T=0$. So $T$ has a compositional inverse $Z$ (`substInvOfIsUnit`), with the two left and right inverse identities and with zero constant term. For the last clause, use `mem_iff` and show, for each $g$, that $f=\mathrm{subst}\,T(\mathrm{seriesToCp}\,g)$ iff $\mathrm{seriesToCp}\,g=\mathrm{subst}\,Z\,f$. Each direction is obtained by substituting $Z$ (resp. $T$) and using associativity, the inverse identities and `X_subst`.

## D14. `New.IsSeriesGenerator.generator_mem`

If `IsSeriesGenerator B T`, then $T\in B$. Proof: apply `mem_iff` with $g=X$. Then $\mathrm{subst}\,T\,(\mathrm{seriesToCp}\,X)=T$, using `subst_X` and the zero constant term of $T$.

## D15. `New.IsSeriesGenerator.smul_mem`

Hypotheses: `hB : IsSeriesGenerator B T`, $c\in\mathbb C_p$ with $\|c\|\le1$, $f\in B$. Conclusion: $c\cdot f\in B$.

Proof. Take $Z$ from D13. By D13 and `New.mem_range_seriesToCp`, membership in $B$ is equivalent to all coefficients of $\mathrm{subst}\,Z\,f$ having norm $\le1$. Since $\mathrm{subst}\,Z(c f)=c\,\mathrm{subst}\,Z\,f$, each coefficient is multiplied by $c$, and its norm stays $\le1$.

## D16. `New.IsSeriesGenerator.norm_constantCoeff_le_one`

If `IsSeriesGenerator B T` and $f\in B$, then $\|\mathrm{constantCoeff}\,f\|\le1$.

Proof. Write $f=\mathrm{subst}\,T(\mathrm{seriesToCp}\,g)$. Its constant coefficient equals that of $\mathrm{seriesToCp}\,g$, because $T$ has zero constant term. Then use `mem_range_seriesToCp` at index 0.

## D17. `New.IsSeriesGenerator.norm_coeff_one_le_one`

If `IsSeriesGenerator B T` and $f\in B$, then $\|\mathrm{coeff}_1f\|\le1$.

Proof. Write $f=\mathrm{subst}\,T(\mathrm{seriesToCp}\,g)$. By D9 and $\mathrm{coeff}_1T=1$, $\mathrm{coeff}_1f=\mathrm{coeff}_1(\mathrm{seriesToCp}\,g)$. Then use `mem_range_seriesToCp` at index 1.

## D18. `New.IsSeriesGenerator.norm_constantCoeff_le_one_and_norm_coeff_one_le_one`

The conjunction of D16 and D17: for $f\in B$, $\|\mathrm{constantCoeff}\,f\|\le1\wedge\|\mathrm{coeff}_1f\|\le1$. The proof pairs the two lemmas.

## D19. `New.IsSeriesGenerator.of_mem`

Hypotheses: `hB : IsSeriesGenerator B T`, $f\in B$, $\mathrm{constantCoeff}\,f=0$, $\mathrm{coeff}_1f=1$. Conclusion: `IsSeriesGenerator B f`.

Proof.
1. Write $f=\mathrm{subst}\,T(\mathrm{seriesToCp}\,F)$ with $F\in\mathcal O[[X]]$.
2. From the hypotheses on $f$, and using D3, D9 and D2, deduce $\mathrm{constantCoeff}\,F=0$ and $\mathrm{coeff}_1F=1$.
3. Then $G\mapsto\mathrm{subst}\,F\,G$ is surjective on $\mathcal O[[X]]$: the preimage of $G$ is $\mathrm{subst}$ (the compositional inverse of $F$) $G$.
4. The first two fields of the structure are the hypotheses. For `mem_iff`, rewrite with `hB.mem_iff` and the surjectivity. Then apply D11 to identify $\mathrm{subst}\,T(\mathrm{seriesToCp}(\mathrm{subst}\,F\,G))$ with $\mathrm{subst}\,f\,(\mathrm{seriesToCp}\,G)$.

## D20. `New.IsSeriesGenerator.exists_mul_eq_one`

Hypotheses: `hB : IsSeriesGenerator B T`, $f\in B$, $\|\mathrm{constantCoeff}\,f\|=1$. Conclusion: $\exists v\in B$ with $f\cdot v=1$.

Proof. Write $f=\mathrm{subst}\,T(\mathrm{seriesToCp}\,g)$. The constant coefficient of $g$ is a unit of $\mathcal O$, since it has norm $1$. So $g$ has a power series inverse $v$ in $\mathcal O[[X]]$. Take $\mathrm{subst}\,T(\mathrm{seriesToCp}\,v)$. It lies in $B$ by `mem_iff`. The product is $\mathrm{subst}\,T(\mathrm{seriesToCp}(gv))=1$, because substitution is a ring homomorphism.

## D21. `New.IsSeriesGenerator.rescale_mem`

Hypotheses: `hB : IsSeriesGenerator B T`, $a\in\mathbb C_p$, $\mathrm{rescale}\,a\,T\in B$, $f\in B$. Conclusion: $\mathrm{rescale}\,a\,f\in B$.

Proof. Write $\mathrm{rescale}\,a\,T=\mathrm{subst}\,T(\mathrm{seriesToCp}\,u)$ and $f=\mathrm{subst}\,T(\mathrm{seriesToCp}\,g)$. The series $u$ has zero constant term, read off from the constant coefficients using D3. Then
$$\mathrm{rescale}\,a\,f=\mathrm{subst}\,(\mathrm{rescale}\,a\,T)(\mathrm{seriesToCp}\,g)$$
by D10, and
$$\mathrm{subst}\,(\mathrm{subst}\,T(\mathrm{seriesToCp}\,u))(\mathrm{seriesToCp}\,g)=\mathrm{subst}\,T(\mathrm{seriesToCp}(\mathrm{subst}\,u\,g))$$
by D11. So $\mathrm{subst}\,u\,g$ is the required witness for `mem_iff`.

## D22. `New.CMLattice.integralSeriesRing` (noncomputable def)

Parameters: $d:\mathbb N$ and $C$ : `CMLattice d` (explicit), $p$ implicit with `Fact p.Prime`, and `[PadicPlace p]`. The result is a subring of $\mathbb C_p[[X]]$. It is the range of the ring homomorphism $\mathcal O[[X]]\to\mathbb C_p[[X]]$ obtained by composing `seriesToCp` with the substitution algebra homomorphism $\mathrm{subst}\,y$. Here $y$ is the Taylor series `taylorVia ιₚ C.translatedY`, the coefficientwise image under `ιₚ` of the Taylor series at $0$ of `C.translatedY`. Admissibility of the substitution comes from $y$ having zero constant term.

## D23. `New.CMLattice.mem_integralSeriesRing`

For $f\in\mathbb C_p[[X]]$, $f\in C.\mathrm{integralSeriesRing}\iff\exists g\in\mathcal O[[X]],\ f=\mathrm{subst}\,(\mathrm{taylorVia}\ \iota_p\ C.\mathrm{translatedY})\,(\mathrm{seriesToCp}\,g)$. The proof is `simp` unfolding the definition of the range and `coe_substAlgHom`.

## D24. `New.CMLattice.isSeriesGenerator_translatedY`

`IsSeriesGenerator C.integralSeriesRing (taylorVia ιₚ C.translatedY)` holds.

Proof. The constant coefficient is $\iota_p(\mathrm{translatedY}\ 0)=0$, using `New.CMLattice.constantCoeff_taylorVia` and `New.CMLattice.translatedY_zero`. The coefficient of $X$ is $\iota_p(\mathrm{deriv}\ \mathrm{translatedY}\ 0)=\iota_p(1)=1$, using `New.CMLattice.deriv_translatedY_zero` and the Taylor coefficient formulas. The `mem_iff` field is D23.

## D25. `New.exists_isRoot_cubic_constantCoeff_eq_zero`

This is stated in the root namespace `New`. The instance `[PadicPlace p]` is omitted; $d$ and `PrimeSevenModEight d` do not occur. For $a\in\mathcal O=$ `valRingCp p` there is $y\in\mathcal O[[X]]$ such that $y$ is a root of the polynomial $T^3+(1-aX)\,T-X^2$, and $\mathrm{constantCoeff}\,y=0$. Here the cubic over $\mathcal O[[X]]$ has coefficients $(1,0,1-C(a)X,-X\cdot X)$ for $(T^3,T^2,T^1,T^0)$.

Proof. Use the Henselian property of $\mathcal O[[X]]$ with respect to the ideal $(X)$. The cubic is monic. Its value at $0$ is $-X^2\in(X)$. Its derivative at $0$ is $1-C(a)X$, which is a unit modulo $(X)$. Hensel gives a root $y$ with $y-0\in(X)$. Divisibility by $X$ gives zero constant coefficient.

## D26. `New.CMLattice.taylorVia_translatedX_mem_integralSeriesRing`

With $C$, `[PadicPlace p]` and `[PrimeSevenModEight d]`: $\mathrm{taylorVia}\ \iota_p\ C.\mathrm{translatedX}\in C.\mathrm{integralSeriesRing}$.

Proof.
1. Let $a_1\in\mathcal O$ be $\iota_p(C.a_1)$, which has norm $\le1$ by `New.CMLattice.norm_a₁_le_one`. Let $F$ be the cubic of D25 for $a_1$, and let $r$ be a root with zero constant term.
2. Put $y=\mathrm{taylorVia}\ \iota_p\ C.\mathrm{translatedY}$ and $x=\mathrm{taylorVia}\ \iota_p\ C.\mathrm{translatedX}$. Let $\Phi:\mathcal O[[X]]\to\mathbb C_p[[X]]$ be $g\mapsto\mathrm{subst}\,y(\mathrm{seriesToCp}\,g)$. Then $\Phi(X)=y$ and $\Phi(C a_1)=C(\iota_p C.a_1)$. Hence mapping $F$ by $\Phi$ gives the polynomial $T^3+(1-C(\iota_pa_1)y)T-y^2$.
3. The curve relation `New.CMLattice.taylorVia_curve_eq`, $y^2+C(\iota_pa_1)xy=x^3+x$, shows that $x$ is a root of this polynomial.
4. $\Phi(r)$ is also a root, and $\Phi(r)-x$ is a non-unit because both have constant coefficient $0$ (the constant coefficient of $x$ is $\iota_p(\mathrm{translatedX}\ 0)=0$). The derivative of the polynomial at $\Phi(r)$ has constant coefficient $1$ and is therefore a unit.
5. By `IsLocalRing.eq_of_eval_eq_zero_of_not_isUnit_sub`, $\Phi(r)=x$. By D23, $x\in C.\mathrm{integralSeriesRing}$.

## D27. `New.CMLattice.derivative_mem_integralSeriesRing`

If $f\in C.\mathrm{integralSeriesRing}$, then $\frac{d}{dX}f\in C.\mathrm{integralSeriesRing}$. The hypotheses are `[PadicPlace p]` and `[PrimeSevenModEight d]`.

Proof.
1. Write $f=\mathrm{subst}\,y(\mathrm{seriesToCp}\,g)$.
2. By the chain rule `derivative_subst`, D4 and `New.CMLattice.derivative_taylorVia_translatedY`, $\frac{d}{dX}f=\mathrm{subst}\,y(\mathrm{seriesToCp}(\frac{d}{dX}g))\cdot(1+3x^2-C(\iota_pa_1)\,y)$.
3. The first factor lies in the ring by D23.
4. For the second factor, $1$, $3$ and $x^2$ lie in the ring, the last by D26. The term $C(\iota_pa_1)\,y$ is the scalar multiple $\iota_p(a_1)\cdot y$. It lies in the ring by `smul_mem` (D15), using $\|\iota_pa_1\|\le1$ and $y\in$ ring from `generator_mem` (D14) applied to D24. Rings are closed under products and differences.

## D28. `New.seriesToCp_injective`

`seriesToCp` is injective on $\mathcal O[[X]]$. The proof is `map_injective` for the subtype inclusion, which is injective.

## D29. `New.congruencePart` (noncomputable def)

Parameters: $m,r\in\mathbb N$ and $f\in\mathbb C_p[[X]]$, all explicit. It is the power series whose $n$-th coefficient is $\mathrm{coeff}_nf$ if $n\equiv r\pmod m$ and $0$ otherwise.

## D30. `New.coeff_congruencePart`

For $f$, $\mathrm{coeff}_n(\mathrm{congruencePart}\,m\,r\,f)=$ (if $n\equiv r\ [\mathrm{MOD}\ m]$ then $\mathrm{coeff}_nf$ else $0$). This is the defining coefficient formula.

## D31. `New.congruencePart_congruencePart`

$\mathrm{congruencePart}\,m\,r(\mathrm{congruencePart}\,m\,r\,f)=\mathrm{congruencePart}\,m\,r\,f$. The proof compares coefficients using D30.

## D32. `New.congruencePart_rescale`

For $a\in\mathbb C_p$ and $f\in\mathbb C_p[[X]]$, $\mathrm{congruencePart}\,m\,r(\mathrm{rescale}\,a\,f)=\mathrm{rescale}\,a(\mathrm{congruencePart}\,m\,r\,f)$. The proof compares coefficients using D30 and `coeff_rescale`.

## D33. `New.rescale_congruencePart_of_pow_eq_one`

Hypothesis: $\zeta\in\mathbb C_p$ with $\zeta^m=1$. Then for $r$ and $f$ we have $\mathrm{rescale}\,\zeta(\mathrm{congruencePart}\,m\,r\,f)=\zeta^r\cdot\mathrm{congruencePart}\,m\,r\,f$.

Proof. Compare coefficients. When $n\equiv r\pmod m$ we have $\zeta^n=\zeta^r$ (`pow_eq_pow_of_modEq`). Otherwise both sides are $0$.

## D34. `New.congruencePart_eq_sum`

Hypotheses: $m\neq0$ (as `NeZero m`) and $\zeta\in\mathbb C_p$ a primitive $m$-th root of unity. Then for $r$ and $f$:
$$\mathrm{congruencePart}\,m\,r\,f=(m)^{-1}\cdot\sum_{i<m}\big((\zeta^i)^{-1}\big)^{r}\cdot\mathrm{rescale}\,(\zeta^i)\,f.$$

Proof. Compare the $n$-th coefficients. Put $\xi=\zeta^{-r}\zeta^n$.
1. $\xi=1\iff n\equiv r\pmod m$, because $\zeta$ has order $m$.
2. $\xi^m=1$.
3. The average $m^{-1}\sum_{i<m}\xi^i$ equals $1$ if $n\equiv r\pmod m$, and otherwise $0$ by the geometric sum formula with $\xi\ne1$ and $\xi^m=1$.
4. Both sides therefore equal this average times $\mathrm{coeff}_nf$.

## D35. `New.congruencePart_subst`

Hypotheses: $m\neq0$ (as `NeZero m`), $T$ with $\mathrm{constantCoeff}\,T=0$, and $\mathrm{congruencePart}\,m\,1\,T=T$. Conclusion: for every $r$ and $g$, $\mathrm{congruencePart}\,m\,r(\mathrm{subst}\,T\,g)=\mathrm{subst}\,T(\mathrm{congruencePart}\,m\,r\,g)$.

Proof.
1. $\mathbb C_p$ has a primitive $m$-th root of unity $\zeta$ (`HasEnoughRootsOfUnity`).
2. By D33 applied with $r=1$ and the hypothesis on $T$, $\mathrm{rescale}\,\zeta^i\,T=\zeta^i\cdot T$ for every $i$.
3. By D10 and `New.subst_rescale_eq_subst_smul`, $\mathrm{rescale}\,\zeta^i(\mathrm{subst}\,T\,g)=\mathrm{subst}\,T(\mathrm{rescale}\,\zeta^i\,g)$.
4. Expand both sides with D34. Then use that substitution is an algebra homomorphism (`coe_substAlgHom`), so it commutes with scalars and finite sums.

## D36. `New.IsSeriesGenerator.subst_injective`

If `IsSeriesGenerator B T`, then $f\mapsto\mathrm{subst}\,T\,f$ is injective on $\mathbb C_p[[X]]$.

Proof. Take $Z$ from D13. Then $\mathrm{subst}\,Z$ is a left inverse, since $\mathrm{subst}\,Z(\mathrm{subst}\,T\,f)=\mathrm{subst}(\mathrm{subst}\,Z\,T)f=\mathrm{subst}\,X\,f=f$.

## D37. `New.integralBelow`

Parameters: $p$ (explicit here, with `Fact p.Prime`) and $n\in\mathbb N$. The result is the subring of $\mathbb C_p[[X]]$ with carrier $\{f\mid\forall k<n,\ \mathrm{coeff}_kf\in\mathcal O\}$. The closure proofs are as follows.

- $0$ and $1$ are in it by direct computation.
- Sums and negatives are in it by closure of $\mathcal O$.
- Products use the formula $\mathrm{coeff}_k(fg)=\sum_{i+j=k}f_ig_j$, with $i,j\le k<n$.

## D38. `New.mem_integralBelow`

$f\in\mathrm{integralBelow}\ p\ n\iff\forall k<n,\ \|\mathrm{coeff}_kf\|\le1$. This holds by definition, using that membership in $\mathcal O$ is $\|\cdot\|\le1$.

## D39. `New.X_mul_mem_integralBelow`

$X\cdot f\in\mathrm{integralBelow}\ p\ (n+1)\iff f\in\mathrm{integralBelow}\ p\ n$. The proof splits off index $0$, where the coefficient of $Xf$ is $0$. It then uses $\mathrm{coeff}_{k+1}(Xf)=\mathrm{coeff}_kf$.

## D40. `New.subst_seriesToCp_mem_integralBelow`

Hypotheses: $T$ with $\mathrm{constantCoeff}\,T=0$, $T\in\mathrm{integralBelow}\ p\ n$, and $g\in\mathcal O[[X]]$. Conclusion: $\mathrm{subst}\,T(\mathrm{seriesToCp}\,g)\in\mathrm{integralBelow}\ p\ n$.

Proof. For $k<n$, $\mathrm{coeff}_k(\mathrm{subst}\,T\,\mathrm{seriesToCp}\,g)=\sum^{\text{fin}}_i g_i\,\mathrm{coeff}_k(T^i)$. Each term lies in $\mathcal O$, since $g_i\in\mathcal O$ and $T^i\in\mathrm{integralBelow}\ p\ n$ (closure under powers). The finsum lies in $\mathcal O$ by closure under addition.

## D41. `New.integralBelow_anti`

If $k\le n$, then $\mathrm{integralBelow}\ p\ n\le\mathrm{integralBelow}\ p\ k$. This is immediate, since the condition on $k'<k$ is implied by the one on $k'<n$.

## D42. `New.norm_pow_sub_one_eq_one`

For $\pi\in\mathbb C_p$ with $\|\pi\|<1$ and $n\neq0$: $\|\pi^n-1\|=1$.

Proof. $\|\pi^n\|<1=\|-1\|$. In an ultrametric space, if two norms differ then the norm of the sum is their maximum. Hence $\|\pi^n+(-1)\|=\max(\|\pi^n\|,1)=1$.

## D43. `New.mem_range_seriesToCp_of_rescale_eq`

Hypotheses, in order:
- $\pi\in\mathbb C_p$ with $\pi\ne0$ and $\|\pi\|<1$;
- $Y\in\mathbb C_p[[X]]$ with $\mathrm{constantCoeff}\,Y=0$ and $\mathrm{coeff}_1Y=1$;
- $G\in\mathcal O[[X]]$ with $X^2\mid G-X$;
- $\mathrm{rescale}\,\pi\,Y=\pi\cdot\mathrm{subst}\,Y(\mathrm{seriesToCp}\,G)$.

Conclusion: $Y\in\mathrm{range}(\mathrm{seriesToCp})$.

Proof.
1. Write $G-X=X^2H$ and $Y=XY_1$ (possible because the constant coefficient of $Y$ is $0$). Put $R=X\cdot X\cdot Y_1^2\cdot\mathrm{subst}\,Y(\mathrm{seriesToCp}\,H)$. Then $\mathrm{subst}\,Y(\mathrm{seriesToCp}\,G)=Y+R$. This follows from $\mathrm{seriesToCp}\,G=X+X^2\,\mathrm{seriesToCp}\,H$ and substitution being a ring homomorphism.
2. By `mem_range_seriesToCp`, it suffices to show $Y\in\mathrm{integralBelow}\ p\ (n+2)$ for all $n$. This is done by induction.
3. For $n=0$, the coefficients at $0$ and $1$ are $0$ and $1$.
4. For the step, $R\in\mathrm{integralBelow}\ p\ (n+3)$. Indeed $Y_1\in\mathrm{integralBelow}\ p\ (n+1)$ by D39, and $\mathrm{subst}\,Y(\mathrm{seriesToCp}\,H)\in\mathrm{integralBelow}\ p\ (n+2)$ by D40 with the induction hypothesis. Combine with D39 twice, closure under products, and D41.
5. Comparing the coefficients of index $n+2$ in the rescale equation gives $\pi^{n+2}y_{n+2}=\pi(y_{n+2}+r_{n+2})$. Cancelling $\pi\neq0$ gives $(\pi^{n+1}-1)\,y_{n+2}=r_{n+2}$. By D42 the factor $\pi^{n+1}-1$ has norm $1$, so $\|y_{n+2}\|=\|r_{n+2}\|\le1$. This extends the bound to index $n+2$.

## D44. `New.exists_rescale_eq_smul_X_sub_X_pow`

Hypotheses, in order:
- $m\neq0$;
- $\pi\in\mathcal O$ with $\pi\ne0$;
- $g\in\mathcal O[[X]]$ with: whenever $\mathrm{coeff}_ng\ne0$, $n=1+im$ for some $i\in\mathbb N$;
- $\mathrm{coeff}_1g=\pi$;
- a unit $b_1\in\mathcal O^\times$ with $\mathrm{coeff}_{1+m}g=b_1$;
- $\varpi\in\mathbb C_p$ with $\varpi^m=\pi\cdot(-b_1^{-1})$, read in $\mathbb C_p$.

Conclusion: there is $E\in\mathcal O[[X]]$ with $X^2\mid E$ and
$$\mathrm{rescale}\,\varpi(\mathrm{seriesToCp}\,g)=(\varpi\pi)\cdot\mathrm{seriesToCp}\big(X-X^{1+m}+C(\pi)\,E\big).$$

Proof. Define $E$ coefficientwise: $\mathrm{coeff}_nE=\mathrm{coeff}_ng\cdot(-b_1^{-1})^{(n-1)/m}\cdot\pi^{(n-1)/m-2}$ if $n>1+m$, and $0$ otherwise. It is divisible by $X^2$ because it vanishes at indices $\le 1+m$. For the identity, compare coefficients at $n$: one must show
$$\varpi^n\,g_n=\varpi\pi\,\big([n=1]-[n=1+m]+\pi E_n\big).$$

- If $g_n=0$, then $n\neq1$ (since $\pi\ne0$) and $n\ne1+m$ (since $b_1\ne0$), so both sides are $0$.
- Otherwise $n=1+im$. Using $\varpi^m=-\pi b_1^{-1}$:
  - for $i=0$, both sides equal $\varpi\pi$ from $g_1=\pi$;
  - for $i=1$, both sides equal $-\varpi\pi$ from $g_{1+m}=b_1$ and $b_1^{-1}b_1=1$;
  - for $i\ge2$, one has $n>1+m$ and the identity is the defining formula of $E_n$, checked by ring computation.

## D45. `New.C_dvd_sub_X_of_rescale_eq`

Hypotheses: $R$ a commutative ring that is a domain, $\pi\in R$ with $\pi\neq0$, and $Y,W\in R[[X]]$ with $\mathrm{constantCoeff}\,Y=0$ and $\mathrm{coeff}_1Y=1$. Also $\mathrm{rescale}\,\pi\,Y=\pi\cdot W$. Conclusion: $C(\pi)\mid W-X$.

Proof. The quotient is the series $Q$ with $Q_n=\pi^{n-2}Y_n$ for $n\ge2$ and $0$ otherwise. For each $n$, $\pi^nY_n=\pi W_n$ by the rescale hypothesis. Multiply the identity $(W-X)_n=\pi Q_n$ by $\pi$ and cancel (a domain). The cases $n=0,1,\ge2$ use $Y_0=0$ and $Y_1=1$.

## D46. `New.C_dvd_sub_pow_sub_X_of_rescale_eq`

Hypotheses: $R$ a commutative domain, $\pi\ne0$, $q\in\mathbb N$, $E,S\in R[[X]]$ with $\mathrm{constantCoeff}\,S=0$, $\mathrm{coeff}_1S=1$, and $\mathrm{rescale}\,\pi\,S=\pi\cdot\mathrm{subst}\,S(X-X^q+C(\pi)E)$. Conclusion: $C(\pi)\mid S-S^q-X$.

Proof. Expanding the substitution gives $\mathrm{subst}\,S(X-X^q+C(\pi)E)=S-S^q+C(\pi)\,\mathrm{subst}\,S\,E$. Apply D45 with $W$ this series. This gives $C(\pi)\mid S-S^q-X+C(\pi)\,\mathrm{subst}\,S\,E$. Since $C(\pi)$ divides $C(\pi)\,\mathrm{subst}\,S\,E$, it divides $S-S^q-X$.

## D47. `New.mem_range_seriesToCp_of_rescale_eq_X_sub_X_pow`

Hypotheses, in order:
- $\pi\in\mathcal O$ with $\pi\ne0$ and $\|\pi\|<1$;
- $q$ with $1<q$;
- $E\in\mathcal O[[X]]$ with $X^2\mid E$;
- $Y\in\mathbb C_p[[X]]$ with $\mathrm{constantCoeff}\,Y=0$ and $\mathrm{coeff}_1Y=1$;
- $\mathrm{rescale}\,\pi\,Y=\pi\cdot\mathrm{subst}\,Y(\mathrm{seriesToCp}(X-X^q+C(\pi)E))$, with $\pi$ read in $\mathbb C_p$.

Conclusion: $Y\in\mathrm{range}(\mathrm{seriesToCp})$.

Proof. Apply D43 with $G=X-X^q+C(\pi)E$. The needed divisibility $X^2\mid G-X=C(\pi)E-X^q$ follows from $X^2\mid E$ and $X^2\mid X^q$ (as $q\ge2$).

## D48. `New.exists_seriesToCp_eq_of_rescale_eq`

Same hypotheses as D47. Conclusion: there exists $S\in\mathcal O[[X]]$ with $\mathrm{seriesToCp}\,S=Y$ and $C(\pi)\mid S-S^q-X$.

Proof.
1. D47 gives $S$ with $\mathrm{seriesToCp}\,S=Y$.
2. $\mathrm{constantCoeff}\,S=0$ and $\mathrm{coeff}_1S=1$, by D3 and D2.
3. The rescale equation holds over $\mathcal O$. This uses injectivity of `seriesToCp` (D28), `New.seriesToCp_smul`, the compatibility of `seriesToCp` with substitution, and the compatibility of rescale with coefficient maps.
4. D46 applies over the domain $\mathcal O$.

## D49. `New.eq_sum_pow_of_sub_pow_eq`

Hypotheses: $R$ a commutative ring with `CharP R p`, $x,s\in R$, $e\in\mathbb N$, $s-s^{p^e}=x$, and $B\in\mathbb N$. Conclusion: $s=\sum_{l<B}x^{p^{el}}+s^{p^{eB}}$.

Proof. Raising to the $p^{el}$-th power is additive in characteristic $p$. So $x^{p^{el}}=s^{p^{el}}-s^{p^{e(l+1)}}$. The sum telescopes (`sum_range_sub'`), leaving $s-s^{p^{eB}}$.

## D50. `New.coeff_eq_of_sub_pow_eq_X`

Hypotheses: $R$ a commutative ring with `CharP R p`, $S\in R[[X]]$, $e\ne0$, $\mathrm{constantCoeff}\,S=0$, $S-S^{p^e}=X$, and $n\in\mathbb N$. Classical decidability is in force. Conclusion: $\mathrm{coeff}_nS=1$ if $\exists j,\ n=(p^e)^j$, and $0$ otherwise.

Proof.
1. $R[[X]]$ also has characteristic $p$, and $p^e>1$.
2. Apply D49 with $x=X$, $B=n$. The tail $S^{(p^e)^n}$ has order $\ge(p^e)^n>n$, since $S$ has zero constant term. So its $n$-th coefficient vanishes.
3. Hence $\mathrm{coeff}_nS=\sum_{l<n}[n=(p^e)^l]$, using $\mathrm{coeff}_n(X^{(p^e)^l})$.
4. If $n=(p^e)^j$, then $j<n$ and exactly one term contributes, by injectivity of $j\mapsto(p^e)^j$. Otherwise all terms vanish.

## D51. `New.dvd_coeff_sub_of_C_dvd_sub_pow_sub_X`

Hypotheses: $R$ a commutative ring (no characteristic assumption) and $\pi\in R$ not a unit. Also $\pi\mid p$ (the cast of $p$ in $R$), $S\in R[[X]]$, $e\ne0$, $\mathrm{constantCoeff}\,S=0$, and $C(\pi)\mid S-S^{p^e}-X$. The index $n\in\mathbb N$ is explicit, and classical decidability is in force. Conclusion: $\pi\mid\mathrm{coeff}_nS-[\exists j,\ n=(p^e)^j]$, where the bracket is $1$ if true and $0$ otherwise.

Proof. Let $\varphi:R\to R/(\pi)$ be the quotient. The quotient is nontrivial because $\pi$ is not a unit. It has characteristic $p$ because $p\mapsto0$ (as $\pi\mid p$) and $p$ is prime. Applying $\varphi$ coefficientwise to the divisibility gives $S'-S'^{p^e}=X$ for $S'=\mathrm{map}\ \varphi\ S$, which has zero constant term. D50 over $R/(\pi)$ gives $\mathrm{coeff}_nS'$ equal to the indicator. Hence $\varphi(\mathrm{coeff}_nS-\text{indicator})=0$, i.e. $\pi$ divides it.
