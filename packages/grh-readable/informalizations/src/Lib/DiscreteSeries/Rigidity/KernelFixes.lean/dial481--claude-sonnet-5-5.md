---
module: "src/Lib/DiscreteSeries/Rigidity/KernelFixes.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "aea7d25a2dd328bc4c05a8f17dc539fdd7e0b754cdfcb2a557ad1354c5d15700", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 8, "verified": 3, "wrong": 7}
---

# Account of the module (namespace `New`)

## Setting

All declarations lie in the namespace `New`. Several namespaces are open, including `Matrix`, `MeasureTheory`, `ComplexConjugate`, `Complex`, `DiscreteSeries`, `GlModule`, `HCParam` and the complex order. In particular $\overline{z}$ denotes complex conjugation, and $0<z$ for complex $z$ means that $z$ is a positive real number. Only `integratedRep` is declared noncomputable.

**Ambient variables.**
- $n$ is a finite index type with decidable equality. It lies in `Type`, not in an arbitrary universe.
- $\varepsilon : n\to\mathbb Z^\times$ is a sign vector. Write $G=\mathrm{USign}(\varepsilon)$ for the unitary group of $\operatorname{diag}\varepsilon$, a subgroup of $GL_n(\mathbb C)$.
- $A\in\mathbb N$.
- $X$ is a complex normed space. It may lie in any universe.
- $l$ is an element of `HCParam ε`, that is, an integer vector indexed by $n$, with $n$ implicit.
- $\pi : G\to (X\to_L X)$ is a monoid homomorphism into the bounded ℂ-linear operators, and $f:G\to\mathbb C$ is a function. Both are explicit up to the definition of `integratedRep`, and implicit afterwards.

**Variables added after D3.**
- $[\mathrm{Nonempty}\ n]$.
- Types $M,Y,W$ (any universe). $M$ is a complex vector space.
- A bounded form $B : X\to_{L^\star} X\to_L\mathbb C$, conjugate-linear in the first slot.
- A linear map $\iota:M\to X$, a vector $v\in M$, and a real $c$.
- A $\mathfrak{gl}_n$-module structure $\rho$ on $M$.
- A hypothesis `hu : IsUnitaryRep A π B`.
- A measurable space $W$ with a measure $\nu$.
- A complete complex normed space $Y$.
- A hypothesis `hf` that $g\mapsto f(g)\,\|g\|^{A}$ is integrable on $G$. Here $\|g\|$ is the $\ell^2$ operator norm of the matrix of $g$, and the power is regarded as a complex number.

After D6 the instance $[\mathrm{CompleteSpace}\ X]$ is added.

Instance variables enter a theorem when the objects they mention occur in it. Thus $[\mathrm{Nonempty}\ n]$ is present in every theorem from D4 on that involves $n$, except where D5, D12, D15, D16 explicitly omit it. $[\mathrm{CompleteSpace}\ X]$ is present from D7 on, except in D12, D16 and D17. `hu` and `hf` appear only where listed as binders, or where D7 includes them.

**Measures.** `volume` on $G$ is the Haar measure $\mathrm{haarU}$. $K=\mathrm{maxCompactU}(\varepsilon)=G\cap U(n)$ is compact, with the probability Haar measure $\mathrm{haarK}(\varepsilon)$. Elements of $K$ are silently regarded as elements of $G$ or as matrices. The attribute `fun_prop` is made available for `IsUnitaryRep.continuous`: orbit maps $g\mapsto\pi(g)x$ are continuous.

---

## D1. `New.continuous_dsKernel`

**Statement.** For any $l$, the function $\mathrm{dsKernel}_l : G\to\mathbb C$ is continuous. There is no gap hypothesis. The theorem is registered for `fun_prop`.

**Proof.** By definition $\mathrm{dsKernel}_l(g)=\deg_l\cdot\overline{c_l(g)}$, where $c_l$ is `dsCoeff`. Continuity of $g\mapsto c_l(g)$ follows from `continuous_dsCoeff` applied to the identity map. Conjugation and multiplication by a constant are continuous. Everything is discharged by `fun_prop`.

## D2. `New.conj_dsKernel_neg`

**Statement.** Let $h\in\mathbb N$ and assume `l.HasGap h`. For every $x\in G$,
$$\overline{(\mathrm{dsKernel}_{-l})(x)}=\mathrm{dsKernel}_l(x).$$

**Proof.** Unfold `formalDegree` and `dsKernel`, and use that conjugation is a ring homomorphism. The simp set, which includes `dsCoeff_neg` and `dsCoeff_inv`, rewrites $c_{-l}$ as the conjugate of $c_l$. The formal degrees of $l$ and $-l$ agree because $|c_{-l}|=|c_l|$. A single `simp` finishes.

## D3. `New.integratedRep`

**Definition (noncomputable).** The explicit arguments are $\pi:G\to(X\to_L X)$ and $f:G\to\mathbb C$. The value is a bounded operator on $X$:
$$\mathrm{integratedRep}(\pi,f)\;=\;\text{the strong integral over }G\text{ with respect to }\mathrm{volume}\text{ of the operator family }g\mapsto f(g)\,\pi(g).$$
Here the strong integral is `strongIntegral`, which is a genuine operator whenever the pointwise integrals exist and the spaces are complete.

## D4. `New.re_integral_pos`

**Statement.** Let $W$ be a measurable space and $\nu$ a measure on $W$ with `NeZero ν`. Let $f:W\to\mathbb C$ be integrable with respect to $\nu$ and satisfy $\operatorname{Re} f(w)>0$ for every $w$. Then $\operatorname{Re}\int f\,d\nu>0$.

**Proof.**
1. `integral_re` identifies $\operatorname{Re}\int f$ with $\int\operatorname{Re}f$.
2. For a nonnegative integrable function, `integral_pos_iff_support_of_nonneg` says the integral is positive iff the support has positive measure. Here $\operatorname{Re} f$ is nonnegative, and integrable because $f$ is.
3. The support of $\operatorname{Re}f$ is all of $W$ by pointwise positivity. The measure of $W$ is nonzero because $\nu\neq0$.

## D5. `New.HCParam.IsKHighest.integral_conj_weightMinors_mul`

This theorem omits `[Nonempty n]`.

**Statement.** Assume `hu : IsUnitaryRep A π B` and `hd : IsDerivedAction π ι ρ`. Let $h\in\mathbb N$ and $\nu:\mathrm{HCParam}\ \varepsilon$. Assume `hv_highest : l.IsKHighest ρ ν v`, the instance `l.HasGap h`, and `hν : IsKDominant ε (-l) ν`. Let $\varphi:X\to_L\mathbb C$. Then
$$\int_{K}\overline{m_\nu(k)}\;\varphi\big(\pi(k)\iota v\big)\,d\mathrm{haarK}(\varepsilon)(k)\;=\;\|\nu\|_K^2\,\varphi(\iota v),$$
where $m_\nu=\mathrm{weightMinors}\ \nu$ and $\|\nu\|_K^2=\nu.\mathrm{kTypeNormSq}$ is regarded as a complex number.

**Proof.**
1. For each $y\in M$, the map $g\mapsto\varphi(\pi(g)\iota y)$ is continuous (continuity of orbits).
2. Apply `isHolOfWeight_coeffMap` with:
   - $\varepsilon'=\varepsilon$ and $o=-l$, which is injective by the gap hypothesis (`h_gap.neg.1`);
   - the highest-vector hypothesis, after the identification $-(-l)=l$;
   - the coefficient map `hd.isCoeffMap φ`;
   - the multilinear map $\prod:\mathbb C^{\text{Unit}}\to\mathbb C$.

   This shows that $F(k)=\varphi(\pi(k_\ast)\iota v)$ on $G^{\text{Unit}}$ is holomorphic of weight $\nu$.
3. Apply `IsHolOfWeight.integral_mul_conj_weightMinors` with $\nu$ dominant and $F$ continuous. It gives $\int_K F\cdot\overline{m_\nu}=\|\nu\|_K^2\,F(1)$. Since $F(1)=\varphi(\iota v)$, commuting factors yields the claim.

## D6. `New.integrable_smul_rep`

**Statement.** Assume `hu` and `hf`, and let $x\in X$. Then $g\mapsto f(g)\,\pi(g)x$ is integrable on $G$.

**Proof.**
1. The growth field of `hu` gives a constant $c$ with $\|\pi(g)\|\le c\|g\|^A$ for all $g$.
2. Hence $\|\,\|g\|^{-A}\pi(g)x\,\|\le c\|x\|$. This uses `norm_smul`, the operator-norm bound and a field simplification.
3. Write $f(g)\pi(g)x=\big(f(g)\|g\|^A\big)\cdot\big(\|g\|^{-A}\pi(g)x\big)$. The first factor is integrable by `hf`. The second is continuous, hence strongly measurable, and bounded. Apply `Integrable.smul_bdd`.

## D7. `New.map_integratedRep`

**Hypotheses.** `hu` and `hf` are included (via `include`). Also included are $[\mathrm{CompleteSpace}\ X]$, $[\mathrm{Nonempty}\ n]$ and the complete normed space $Y$. Let $T:X\to_L Y$ and $x\in X$.

**Conclusion.**
$$T\big(\mathrm{integratedRep}(\pi,f)\,x\big)=\int_G f(g)\,T(\pi(g)x)\,dg.$$

**Proof.** By D6 the integrand $g\mapsto f(g)\pi(g)x$ is integrable, so `strongIntegral_apply` (which uses completeness) identifies $\mathrm{integratedRep}(\pi,f)\,x$ with $\int f(g)\pi(g)x\,dg$. A continuous linear map commutes with the Bochner integral (`T.integral_comp_comm`), and $T$ is ℂ-linear.

## D8. `New.HCParam.HasLargeGap.isIdempotentKernel_dsKernel`

**Statement.** Assume `hg : l.HasLargeGap A`. Then `IsIdempotentKernel (l.dsKernel)` holds. That is, the kernel is continuous and integrable, satisfies $e(g^{-1})=\overline{e(g)}$ and $e(1)\ne0$, and
$$\int e(z)\,e\big((zx)^{-1}y\big)\,dz=\frac{e(x^{-1})}{e(1)}\,e(y).$$

**Proof by field.**
- **continuous.** This is D1, by `fun_prop`.
- **integrable.** Apply `hg.integrable_dsKernel_mul_norm_pow` with exponent $0$. The factor $\|g\|^0$ equals $1$.
- **apply_inv.** Use `dsCoeff_inv` and multiplicativity of conjugation. The formal degree is real.
- **apply_one_ne_zero.** $\mathrm{dsKernel}(1)=\deg_l\cdot c_l(1)=\deg_l$ by `dsCoeff_one`. This is nonzero because $\deg_l>0$ (`formalDegree_pos`).
- **convolution_eq** (for $x,y\in G$).
  1. Schur orthogonality (`dsCoeff_schur_orthogonality`), applied to the pair $(y^{-1},x)$, gives $\deg_l\int c_l(y^{-1}zx)\overline{c_l(z)}\,dz=c_l(y^{-1})\,c_l(x)$.
  2. Using `dsCoeff_inv`, the integrand $e(z)e((zx)^{-1}y)$ equals $\deg_l\cdot\deg_l\,c_l(y^{-1}zx)\overline{c_l(z)}$.
  3. The right side $\dfrac{e(x^{-1})}{e(1)}e(y)$ equals $\deg_l\,c_l(y^{-1})c_l(x)$.
  4. Pull the constant $\deg_l$ out of the integral and substitute the Schur identity.

## D9. `New.HCParam.HasLargeGap.exists_bump_conv_dsKernel`

**Statement.** Assume `hg : l.HasLargeGap A`. There exists a smooth compactly supported function $\alpha\in\mathrm{Bumps}(\varepsilon)$ on $G$ such that, for every $g\in G$,
$$\int_G\alpha(x^{-1})\,\mathrm{dsKernel}_l(x^{-1}g)\,dx=\mathrm{dsKernel}_l(g).$$

**Proof.**
1. `exists_smear_dsCoeffSmooth_eq`, applied to the generator `l.dsGenerator` of $\mathrm{DsModule}$, gives $\alpha$ with $\mathrm{smear}(c_l)(\alpha)=c_l$ as functions on $G$.
2. Evaluate at $g^{-1}$ and use the formula for `smear`. This gives $\int\alpha(y^{-1})\,c_l(g^{-1}y)\,dy=c_l(g^{-1})$.
3. By `dsCoeff_inv`, $\mathrm{dsKernel}(x^{-1}g)=\deg_l\,c_l(g^{-1}x)$ and $\mathrm{dsKernel}(g)=\deg_l\,c_l(g^{-1})$. Pull $\deg_l$ out of the integral.

## D10. `New.exists_integration_by_parts`

**Statement.** Assume `hg : l.HasLargeGap A`, `hu`, `hd`. There is a ℂ-linear map $P:(-l).\mathrm{DsModule}\to(X\to_L X)$ such that:
1. $\mathrm{integratedRep}(\pi,\mathrm{dsKernel}_l)=P\big((-l).\mathrm{dsGenerator}\big)$;
2. for all $Y\in M_n(\mathbb C)$, all $f\in(-l).\mathrm{DsModule}$ and all $v\in M$,
$$P(f)\big(\iota(\rho(Y)v)\big)=-\,P\big((-l).\mathrm{dsAction}(Y)f\big)(\iota v).$$

**Proof.**
1. **Integrability.** For $f\in(-l).\mathrm{DsModule}$ and $x\in X$, $g\mapsto f(g)\pi(g)x$ is integrable. This is D6 combined with `HasLargeGap.integrable_mul_norm_pow` for $-l$ (`hg.neg`), with exponent $A\le A+1$.
2. **Linear map $P_0$.** Put $P_0(f)=\mathrm{integratedRep}(\pi,f)$. It is additive and homogeneous, by `strongIntegral_apply` and linearity of the integral.
3. **Key step.** Let $Y\in\mathrm{Lie}\,U(\operatorname{diag}\varepsilon)$. Then
$$\int f(g)\,\pi(g)\,\iota(\rho(Y)v)\,dg=-\int \big((-l).\mathrm{dsAction}(Y)f\big)(g)\,\pi(g)\,\iota v\,dg.$$
   - Set $F(g)=f(g)\pi(g)\iota v$ and $F'(g)=f(g)\pi(g)\iota(\rho(Y)v)+(\mathrm{dsAction}(Y)f)(g)\,\pi(g)\iota v$. Both are integrable.
   - By `hasDerivAt_rightDeriv_expU` and `hd.isCoeffMap` (product rule), $s\mapsto F(g\exp(sY))$ has derivative $F'(g\exp(tY))$ at $t$. This derivative is continuous in $t$.
   - The fundamental theorem of calculus gives $\int_0^1F'(g\exp tY)\,dt=F(g\exp Y)-F(g)$.
   - Integrate over $g$ using the skew-product Fubini theorem `integral_skew_product`. This is valid because right translation by $\exp(tY)$ preserves `volume`. It yields $\int F'=\int\big(F(g\exp Y)-F(g)\big)=0$, by right invariance again.
4. **Choice of $P$.** Take $P=\deg_l\cdot P_0$.
   - Part 1: as functions, $\mathrm{dsKernel}_l=\deg_l\cdot c_{-l}$, using $c_{-l}=\overline{c_l}$. Then use linearity of $P_0$.
   - Part 2: write $Y=Y_1+iY_2$ with $Y_1,Y_2$ in the real Lie algebra (`eq_unitaryLiePart_add_I_smul`). Both sides are ℂ-linear in $Y$, so the key step applies to each part. Finish with `simp` and `abel`.

## D11. `New.integratedRep_dsKernel_casimir`

**Statement.** Assume `hg : l.HasLargeGap A`, `hu`, `hd`. Then
$$\mathrm{integratedRep}(\pi,\mathrm{dsKernel}_l)\big(\iota(\Omega_K v)\big)=\kappa_l\cdot\mathrm{integratedRep}(\pi,\mathrm{dsKernel}_l)(\iota v).$$
Here $\Omega_K=\rho.\mathrm{casimirK}\ 1$ is the full Casimir operator and $\kappa_l=l.\mathrm{casimirValue}$, regarded as a complex number.

**Proof.**
1. Take $P$ from D10, with identities `hP_eq` and `hP_ibp`.
2. `hg.neg` gives that $-l$ also has a large gap. By `casimirK_generatedModule` and `casimir_dsCoeffSmooth`, the Casimir operator of $(-l).\mathrm{dsAction}$ acts on $(-l).\mathrm{dsGenerator}$ as multiplication by $\kappa_{-l}$.
3. Unfold the Casimir as $\sum_{a,b}E_{ab}E_{ba}$. Integrating by parts twice with `hP_ibp` produces two signs. This moves $E_{ab}E_{ba}$ from the vector to the function, with the two factors in swapped order. Exchanging the two finite sums (`Finset.sum_comm`) gives $P(\Omega_K\,(-l).\mathrm{dsGenerator})(\iota v)$.
4. Substitute the scalar action. Finally $\kappa_{-l}=\kappa_l$, via `twoRho_neg`, since the formula for $\kappa$ involves only squares.

## D12. `New.HCParam.IsKHighest.isKDominant_of_isUnitaryRep`

This theorem omits `[CompleteSpace X]` and `[Nonempty n]`.

**Statement.** Assume `hu`, `hd`, a vector $\nu:n\to\mathbb Z$, `hv : l.IsKHighest ρ ν v`, and $\iota v\neq0$. Then $\nu$ is K-dominant for $-l$: whenever $\varepsilon_a=\varepsilon_b$ and $(-l)_a<(-l)_b$ (that is, $l_b<l_a$), we have $\nu_b\le\nu_a$.

**Proof.**
1. Take $a,b$ with $\varepsilon_a=\varepsilon_b$ and $l_b<l_a$. By `hu.exists_innerProductSpace`, $B(x,x)=\langle jx,jx\rangle$, so $0\le\operatorname{Re}B(\iota E_{ba}v,\iota E_{ba}v)$.
2. `hd.form_E_eq_sign_mul` rewrites this as $\varepsilon_b\varepsilon_a\cdot B(\iota v,\iota E_{ab}E_{ba}v)$, and the sign is $1$.
3. Since $\varepsilon_a=\varepsilon_b$ and $l_b<l_a$, the highest-vector condition gives $E_{ab}v=0$. The commutation formula `apply_apply_eq_swap_add_bracket` then gives $E_{ab}E_{ba}v=(\nu_a-\nu_b)v$.
4. So $0\le(\nu_a-\nu_b)\operatorname{Re}B(\iota v,\iota v)$. By `hu.pos`, $\operatorname{Re}B(\iota v,\iota v)>0$, hence $\nu_b\le\nu_a$.

## D13. `New.integratedRep_eq_zero_of_notMem_rootCone`

**Statement.** Assume `hg : l.HasLargeGap A`, `hu`, `hd`, a vector $\nu$ with `hv : l.IsKHighest ρ ν v`, and the condition that $\nu-l.\mathrm{lowestKType}$ is not in `l.rootCone`. Then for every $y\in G$,
$$\mathrm{integratedRep}(\pi,\mathrm{dsKernel}_l)\big(\pi(y)\iota v\big)=0.$$

**Proof.** Argue by contradiction, assuming the vector $w_0:=\mathrm{integratedRep}(\pi,\mathrm{dsKernel}_l)(\pi(y)\iota v)$ is nonzero.
1. Then $\iota v\ne0$. Obtain a Hilbert space $H$ and a map $j$ from `hu.exists_innerProductSpace`. By D12, $\nu$ is K-dominant for $-l$. Let $T=\|\nu\|_K^2>0$ (`kTypeNormSq_pos`).
2. **Step A.** For every $w\in X$, $\int_K\overline{m_\nu(k)}\,B(\pi(k^{-1})w,\iota v)\,dk=T\cdot B(w,\iota v)$. This is D5 with $\varphi=B(w,\cdot)$, together with `form_apply_eq_form_inv_apply`.
3. **Step B.** For every $g$, $\int_K\overline{m_\nu(k)}\,c_l(y k g)\,dk=0$. This is `integral_conj_weightMinors_mul_dsCoeff_eq_zero`, which uses `hg`, K-dominance and the cone hypothesis.
4. **Step C.** For every $w$, $\int_G c_l(g)\,B(\pi(y^{-1})\pi(g)w,\iota v)\,dg=0$.
   - Apply `integral_conv` with:
     - $j(k)=(yk)^{-1}$;
     - the integrable function $\overline{m_\nu}$ on $K$;
     - $\alpha=c_l$, integrable by `hg.integrable` applied to the generator;
     - the function $g\mapsto B(w,\pi(g^{-1})\iota v)$, which is continuous and bounded by $\|jw\|\,\|j\iota v\|$.
   - This equates $\int c_l(g)\big(\int_K\overline{m_\nu(k)}\,B(w,\pi(((yk)^{-1}g)^{-1})\iota v)\,dk\big)dg$ with $\int\big(\int_K\overline{m_\nu(k)}\,c_l(ykg)\,dk\big)B(w,\pi(g^{-1})\iota v)\,dg$.
   - By Step A the inner integral on the left is $T\,B(\pi(y^{-1})\pi(g)w,\iota v)$. By Step B the right side is $0$.
   - Hence $T$ times the desired integral is $0$, and $T\ne0$.
5. **Conclusion.** For each $g$, the integrand $\mathrm{dsKernel}(g^{-1})\,B(w_0,\pi(g^{-1})\pi(y)\iota v)$ equals $\deg_l\,c_l(g)\,B(\pi(y^{-1})\pi(g)w_0,\iota v)$ (by `dsCoeff_inv` and the invariance of $B$). Using D7 together with integrability of $\mathrm{dsKernel}\cdot\|\cdot\|^A$, and inversion invariance of the integral, $B(w_0,w_0)$ becomes an integral of these terms. Step C with $w=w_0$ gives $B(w_0,w_0)=0$. This contradicts positivity (`hu.pos`).

## D14. `New.re_integratedRep_dsKernel_pos`

**Statement.** Assume `hg : l.HasLargeGap A`, `hu`, `hd`, and `hv : l.IsKHighest ρ l.lowestKType v`. Assume that for every $z\in G$ whose matrix is positive definite, $0<B(\iota v,\pi(z)\iota v)$ in the complex order. Then
$$0<\operatorname{Re}B\big(\iota v,\ \mathrm{integratedRep}(\pi,\mathrm{dsKernel}_l)(\iota v)\big).$$

**Proof.** Put $\Lambda=l.\mathrm{lowestKType}$ and $x=\iota v$.
1. **Two averaging identities.**
   - (R) For $w\in X$ and $g\in G$: $\int_K m_\Lambda(k^{\mathsf H})\,B(w,\pi(gk)x)\,dk=\|\Lambda\|_K^2\,B(w,\pi(g)x)$. This is D5 with $\varphi=B(w,\cdot)\circ\pi(g)$ and K-dominance `hg.isKDominant_lowestKType`.
   - (L) For $w\in X$: $\int_K m_\Lambda(k)\,B(x,\pi(k^{-1})w)\,dk=\|\Lambda\|_K^2\,B(x,w)$. This comes from conjugating (R) at $g=1$.
2. **Averaging the kernel.** Let $\mu=\mathrm{haarK}\times\mathrm{haarK}$ and $\Phi(g)=B\big(x,\mathrm{dsKernel}(g)\,\pi(g)x\big)$.
   - $\Phi$ is integrable, by D6 and continuity of $B(x,\cdot)$.
   - For $k=(k_1,k_2)$ the map $g\mapsto k_1^{-1}gk_2$ preserves `volume`.
   - `integral_skew_product` then shows $g\mapsto\int\Phi(k_1^{-1}gk_2)\,d\mu$ is integrable, and gives equality of the iterated integrals.
   - With D7 this yields $B(x,\mathrm{integratedRep}\,x)=\int_G\int\Phi(k_1^{-1}gk_2)\,d\mu\,dg$.
3. **Reduction.** By D4 (the measure on $G$ is nonzero) it suffices to show, for each $g$, that $\operatorname{Re}\int\Phi(k_1^{-1}gk_2)\,d\mu>0$.
4. **Polar decomposition.** By `exists_polar`, write $g=\kappa z$ with $\kappa\in K$ and $z$ positive definite. For $u\in K$ the matrix $u^{\mathsf H}zu$ is positive definite.
5. **The kernel $\Psi$.** Define $\Psi(k,u)$ as the product of the following three factors:
   - $\deg_l$;
   - the quotient $\dfrac{m_\Lambda(u^{\mathsf H}\kappa^{\mathsf H}k_1)\;m_\Lambda(k_2^{\mathsf H}u)}{m_{-\mathrm{paramAddRho}\,l}(u^{\mathsf H}zu)\;\|\Lambda\|_K^2}$;
   - $B(x,\pi(k_1^{-1}\kappa zk_2)x)$.

   Then:
   - $\int_K\Psi(k,u)\,du=\Phi(k_1^{-1}\kappa zk_2)$. This uses the integral formula for $c_l(pzq^{-1})$ (`dsCoeff_polar`), conjugated.
   - $\Psi$ is integrable on the product space. It is continuous on compact spaces, with nonvanishing denominators (`weightMinors_pos`).
6. **Inner integral.** For each $u\in K$,
$$\int\Psi(k,u)\,d\mu(k)=\|\Lambda\|_K^2\,\deg_l\,\frac{B\big(x,\pi(u^{-1}zu)x\big)}{m_{-\mathrm{paramAddRho}\,l}(u^{\mathsf H}zu)}.$$
   To see this, translate $(k_1,k_2)$ by $(\kappa u,u)$ using invariance of Haar measure. Then apply `integral_prod_symm`, followed by (L) and (R).
7. **Positivity.** Each inner integral is positive. Apply the positivity hypothesis to $u^{-1}zu$, and use `weightMinors_pos` and $\deg_l>0$.
8. **Conclusion.** Swap the order of integration over $(k,u)$ using integrability of $\Psi$. Then apply D4 on $K$ to the positive function $u\mapsto\int\Psi(k,u)\,d\mu(k)$.

## D15. `New.IsUnitaryCasimirGe.exists_prodL2`

This theorem omits `[Nonempty n]`.

**Statement.** Let $H_1,H_2$ be complex inner product spaces with $\mathfrak{gl}_n$-module structures $\rho_1,\rho_2$. Assume both satisfy `IsUnitaryCasimirGe l` for the same $l$. Then there is a $\mathfrak{gl}_n$-module structure $P$ on the $L^2$ direct sum $H_1\oplus_2H_2$ such that:
- $P(Y)(w)=\big(\rho_1(Y)w_1,\ \rho_2(Y)w_2\big)$ for all $Y$ and $w=(w_1,w_2)$;
- $P$ satisfies `IsUnitaryCasimirGe l`.

**Proof.**
1. Define $P$ as the product action $Y\mapsto\rho_1(Y)\times\rho_2(Y)$, transported to the $L^2$ product. The bracket property follows componentwise.
2. The adjoint relation $\langle E_{ab}v,w\rangle=\varepsilon_a\varepsilon_b\langle v,E_{ba}w\rangle$ follows from the two hypotheses, since the inner product on the $L^2$ sum is the sum of the two inner products.
3. For the Casimir bound:
   - $P.\mathrm{casimirK}\ 1$ acts componentwise.
   - $\|y\|^2=\|y_1\|^2+\|y_2\|^2$.
   - $\operatorname{Re}\langle y,\Omega y\rangle$ is the sum of the two real parts.
   - Add the two assumed bounds $\kappa_l\|y_i\|^2\le\operatorname{Re}\langle y_i,\Omega_i y_i\rangle$.

## D16. `New.exists_isUnitaryCasimirGe_generatedModule`

This theorem omits `[CompleteSpace X]` and `[Nonempty n]`.

**Statement.** Assume `hu`, `hd`. Let $H$ be a complex inner product space and $j:X\simeq_{\mathbb C}H$ a linear equivalence with $\langle jx,jy\rangle=B(x,y)$ for all $x,y$. Assume $\iota(\Omega_Kv)=c\cdot\iota v$ and $\kappa_l\le c$. Then there is a $\mathfrak{gl}_n$-module structure $\sigma$ on the range $R$ of $j\circ\iota$ (a subspace of $H$) such that:
- $\sigma(Y)(\bar w)=\overline{\rho(Y)w}$ for all $Y,w$, where the bar is the restriction of $j\iota$ to its range;
- the module generated by $\bar v$ under $\sigma$ satisfies `IsUnitaryCasimirGe l`.

**Proof.**
1. The skew relation $B(\iota E_{ab}u,\iota w)=\varepsilon_a\varepsilon_bB(\iota u,\iota E_{ba}w)$ comes from `hd.form_E_eq_sign_mul`.
2. The kernel of $j\iota$ is stable under $\rho(Y)$.
   - If $j\iota w=0$, write $\rho(Y)=\sum Y_{ab}E_{ab}$ (`apply_eq_sum`) and use the skew relation to show $\langle j\iota\rho(Y)w,\,j\iota\rho(Y)w\rangle=0$.
   - Then `exists_action_on_range` yields $\sigma$ with the stated compatibility.
3. The adjoint relation on the generated module follows by passing to representatives $\bar u,\bar w$ and using the compatibility, $\langle jx,jy\rangle=B(x,y)$ and the skew relation.
4. Casimir bound:
   - From the eigenvalue hypothesis, $\sigma.\mathrm{casimirK}\ 1$ sends $\bar v$ to $c\,\bar v$.
   - By `casimirK_generatedModule`, the Casimir operator of the generated module is multiplication by $c$.
   - Then $\operatorname{Re}\langle y,cy\rangle=c\|y\|^2\ge\kappa_l\|y\|^2$.

## D17. `New.coeff_eq_dsCoeff_of_isKHighest`

This theorem omits `[CompleteSpace X]`.

**Statement.** Assume `hg : l.HasLargeGap A`, `hu`, `hd`, `hv : l.IsKHighest ρ l.lowestKType v`, $\iota(\Omega_Kv)=c\cdot\iota v$ and $\kappa_l\le c$. Then for all $g\in G$,
$$B(\iota v,\pi(g)\iota v)=B(\iota v,\iota v)\cdot c_l(g).$$

**Proof.**
1. Take $H,j$ from `hu.exists_innerProductSpace`. Let $j\iota=j\circ\iota$ and $x=\overline v$ in its range. D16 gives $\sigma$ with `IsUnitaryCasimirGe l` for the module generated by $x$.
2. D15, applied to this module and to `dsAction` on $l.\mathrm{DsModule}$ (`hg.isUnitaryCasimirGe`), gives a module $P$ on the $L^2$ sum $\mathcal F\oplus_2 l.\mathrm{DsModule}$, where $\mathcal F$ is the degree-zero filtration step.
3. Put $d(t)=(x,\ t\cdot\mathrm{dsGenerator})$.
   - Then $d(t)$ is K-highest of weight $l.\mathrm{lowestKType}$ for $P$.
   - The first component is highest by compatibility. The generator is highest by `isKHighest_dsGenerator`.
4. **Orthogonality.** $d(-\langle x,x\rangle)$ is orthogonal to the filtration step $P.\mathrm{filtration}\ \varepsilon\ (d\,1)\ 0$.
   - Use `filtration_le_of_word_mem` with $T$ the kernel of pairing against $d(-\langle x,x\rangle)$. Its stability follows from the adjoint relation and the highest-vector properties.
   - The vector $d(1)$ lies in $T$ because $\|\mathrm{dsGenerator}\|=1$.
   - $d(-\langle x,x\rangle)$ is a Casimir eigenvector. Hence `mem_orthogonal_filtration_of_casimirK` upgrades this to orthogonality to every filtration step $s$.
5. **Coefficient functional.** Define a ℂ-linear form on the sum by $\mathrm{coef}_g(w)=B(\iota v,\pi(g)j^{-1}w_1)-\langle x,x\rangle\,w_2(g)$.
   - It is a coefficient map for $P$. The first term comes from `hd.isCoeffMap (B (ι v))` and the second from `hasDerivAt_rightDeriv_expU`.
   - It is bounded by $(\|j\iota v\|+|\langle x,x\rangle|)\,\|w\|$. This uses Cauchy–Schwarz, norm invariance from `hu`, and `norm_apply_le_norm`.
   - At $g=1$, $\mathrm{coef}_1(w)=\langle d(-\langle x,x\rangle),w\rangle$. This uses $\langle jx,jy\rangle=B(x,y)$ and $\langle\mathrm{dsGenerator},y\rangle=y(1)$, from `isDerivedAction_toL2_and_inner_toL2`. By orthogonality, $\mathrm{coef}_1$ vanishes on each filtration step.
6. By `IsKHighest.coeffMap_eq_zero`, $\mathrm{coef}_g(d(1))=0$. Unfolding gives $B(\iota v,\pi(g)\iota v)=\langle x,x\rangle\,c_l(g)$, with $\langle x,x\rangle=B(\iota v,\iota v)$.

## D18. `New.integratedRep_fix_of_isKHighest`

**Statement.** Assume `hg : l.HasLargeGap A`, `hu`, `hd`, the integrability `hf` of $g\mapsto f(g)\|g\|^A$, `hv : l.IsKHighest ρ l.lowestKType v`, $\iota(\Omega_Kv)=c\,\iota v$, $\kappa_l\le c$, and
$$\int_G f(y)\,\mathrm{dsKernel}_l(y^{-1}g)\,dy=\mathrm{dsKernel}_l(g)\quad\text{for all }g.$$
Then $\mathrm{integratedRep}(\pi,f)(\iota v)=\iota v$.

**Proof.** Argue by contradiction, assuming the two vectors differ.
1. **Reformulation.** For all $g$, $\int f(y)\,c_l(gy)\,dy=c_l(g)$. This is the hypothesis at $g^{-1}$, rewritten using `dsCoeff_inv` and the definition of `dsKernel`.
2. Let $d=\mathrm{integratedRep}(\pi,f)(\iota v)-\iota v$, which is nonzero.
3. **Orthogonality.** For every $g\in G$, $B(d,\pi(g)\iota v)=0$.
   - Use hermitian symmetry and additivity.
   - By D7, move $B$ inside the integral.
   - Use invariance of $B$ and $\pi(g)\pi(h)=\pi(gh)$.
   - By D17, $B(\iota v,\pi(g')\iota v)=B(\iota v,\iota v)\,c_l(g')$.
   - The integral then becomes $B(\iota v,\iota v)\int f(y)c_l(\cdot\,y)\,dy$. By step 1 this equals the value subtracted from the term coming from $\iota v$, giving $0$.
4. **$B(d,d)=0$.** Write $d=\mathrm{integratedRep}(\pi,f)(\iota v)-\pi(1)\iota v$.
   - By D7, $B(d,\mathrm{integratedRep}(\pi,f)\iota v)=\int f(g)\,B(d,\pi(g)\iota v)\,dg$, which is $0$ by step 3.
   - Also $B(d,\pi(1)\iota v)=0$ by step 3.
5. This contradicts positive definiteness (`hu.pos`) applied to $d\neq0$.
