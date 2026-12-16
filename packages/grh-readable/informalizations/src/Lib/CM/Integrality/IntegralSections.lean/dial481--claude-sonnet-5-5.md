---
module: "src/Lib/CM/Integrality/IntegralSections.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b85ced665225d4ab598ea1811c3314bd98af6f61d9045f5982762458ce9c05af", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 37, "undecided": 8, "verified": 21, "wrong": 8}
---

# Setting

Everything lies in `namespace New`, with `PowerSeries` opened. Inside `namespace CMLattice` the following variables are in force.

- $d\in\mathbb N$ is implicit, and $C$ is an explicit `CMLattice d`.
- $p$ is a prime number, with `Fact p.Prime` and `PadicPlace p` as instance arguments. This provides a ring homomorphism $\iota_p:\mathbb C\to\mathbb C_p$.
- $f:\mathbb C\to\mathbb C$ and $m\in\mathbb N$ are implicit.
- A variable is a parameter of a declaration only if the statement uses it.
- From D22 onward the module adds the instance assumption `PrimeSevenModEight d` ($d$ is a prime with $d\bmod 8=7$). It is present in D23–D25, D27–D33, and D35–D37. It is explicitly removed for D26, omitted from the structure D34 (whose fields do not use it), and D22 does not mention $d$. D1–D21 do not carry it.
- D1 lies outside `CMLattice`. It has its own prime $p$ (instance `Fact p.Prime`) and no lattice.
- All types involved are in `Type`: `CMLattice d : Type`, and $\mathbb C_p$ is the $p$-adic complex field. No universe parameters occur.
- The only definition is D16, `halvingPoint`, which is noncomputable. D34 is a `Prop`-valued structure.

Notation:

- $x=$ `C.translatedX`, $y=$ `C.translatedY`, $\Lambda=$ `C.Λ`, $t=$ `C.t`, $\sigma=$ `C.σ`, $\theta=$ `C.θ`, $G=$ `C.translatedYThetaCube`.
- $\mathcal M(a,b,c)=\theta^a(\sigma^2)^bG^c$ is `monomialSection`, of degree $a+2b+3c$ (`monomialDeg`).
- `spanningExponents m` is the set of triples $(a,b,c)$ with $c\le1$ and degree $m$.
- $R_p=\{a\in\mathbb C:\|\iota_p a\|\le1\}$, the pullback of `valRingCp p`. "Span over $R_p$" means the $R_p$-submodule of $\mathbb C\to\mathbb C$ spanned by the given set.
- $T(g)=$ `taylorVia ιₚ g`, the Taylor series of $g$ at $0$ with $\iota_p$ applied to the coefficients.
- For $P\in\mathbb C[X]$, $\bar P$ is $P$ with $\iota_p$ applied to its coefficients. $\bar P(S)$ is its evaluation at a power series $S$.
- $h_k=$ `halvingPoint k`.

---

## D1. `New.norm_coeff_le_one_of_norm_eval_le_one`

**Statement.** Let $p$ be prime, $(x_i)_{i\in\mathbb N}$ a sequence in $\mathbb C_p$, and $P\in\mathbb C_p[X]$. Assume the following.

1. $\|x_i\|\le1$ for all $i$.
2. $\|x_i-x_j\|=1$ for all $i\ne j$.
3. $\|P(x_i)\|\le1$ for all $i$.

Then every coefficient of $P$ has norm $\le1$.

**Proof.** Let $S$ be the subring of $\mathbb C_p[X]$ of polynomials lifting to the valuation ring. It contains $X$ and all constants of norm $\le1$.

The sequence is injective, since equal terms would have difference of norm $0\neq 1$. Because $\deg P<\deg P+1$, Lagrange interpolation at $x_0,\dots,x_{\deg P}$ gives
$$P=\sum_i P(x_i)\prod_{j\ne i}\frac{X-x_j}{x_i-x_j}.$$
Here $\|P(x_i)\|\le1$, and $\|(x_i-x_j)^{-1}\|=1$. Each factor $X-x_j$ lies in $S$. So every summand lies in $S$, and hence so does $P$.

Thus $P$ is the image of a polynomial over the valuation ring, and each coefficient of $P$ has norm $\le1$.

---

## D2. `New.CMLattice.translatedY_sub_translatedY_neg`

**Statement.** For all $z\in\mathbb C$, $y(z)-y(-z)=x'(z)$.

**Proof.**

1. Replace $x'(z)$ by $2y(z)+a_1x(z)$ (`deriv_translatedX`) and unfold $y$.
2. Use that $x$ is even.
3. Write $-z+t=-(z+t)+(t+t)$, where $t+t\in\Lambda$ (`two_t_mem`).
4. Then $\wp'$ is $\Lambda$-periodic and odd.
5. The remaining identity is a ring computation.

---

## D3. `New.CMLattice.exists_eq_theta_pow_mul_eval`

**Statement.** Let $f\in$ `C.sections m`. Then there exist $P_0,P_1\in\mathbb C[X]$ such that:

- if the $i$-th coefficient of $P_0$ is nonzero then $2i\le m$;
- if the $i$-th coefficient of $P_1$ is nonzero then $2i+3\le m$;
- for every $z$ with $z+t\notin\Lambda$,
$$f(z)=\theta(z)^m\big(P_0(x(z))+y(z)\,P_1(x(z))\big).$$

**Proof.** By `sections_le_span_monomialSection`, $f$ lies in the $\mathbb C$-span of $\mathcal M(e)$ over $e\in$ `spanningExponents m`. Use closure induction on this span.

- Zero: take $P_0=P_1=0$.
- Sum: add the corresponding polynomials. The degree bounds persist, and the formula adds.
- Scalar multiple $c\,\mathcal M(j,k,e)$ with $e\le1$ and degree $m$. Off $t+\Lambda$ the monomial equals $\theta^m x^k y^e$ (`monomialSection_eq`).
  - If $e=0$, take $P_0=cX^k$ and $P_1=0$.
  - If $e=1$, take $P_0=0$ and $P_1=cX^k$.

---

## D4. `New.CMLattice.exists_translatedX_eq`

**Statement.** For every $c\in\mathbb C$ there is $z$ with $z+t\notin\Lambda$ and $x(z)=c$.

**Proof.**

1. Put $a=c+\wp(t)$.
2. Since $\mathbb C$ is separably closed, choose $b$ with $b^2=4a^3-g_2a-g_3$.
3. By `PeriodPair.exists_weierstrassP_eq_of_cubic` there is $w\notin\Lambda$ with $\wp(w)=a$.
4. Take $z=w-t$. Then $z+t=w\notin\Lambda$, and $x(z)=\wp(w)-\wp(t)=c$.

---

## D5. `New.CMLattice.eq_zero_of_even_of_eq_theta_pow_mul_eval`

**Statement.** Let $P_0,P_1\in\mathbb C[X]$. Assume $f$ is even, and that for all $z$ with $z+t\notin\Lambda$,
$$f(z)=\theta(z)^m\big(P_0(x(z))+y(z)P_1(x(z))\big).$$
Then $P_1=0$.

**Proof.**

1. If $z+t\notin\Lambda$ then also $-z+t\notin\Lambda$ (by evenness of $\theta$ and `theta_eq_zero_iff`). Apply the hypothesis at $-z$, and use evenness of $f$, $\theta$, $x$. This gives
$$f(z)=\theta(z)^m\big(P_0(x(z))+y(-z)P_1(x(z))\big).$$
2. Subtract this from the original expression, cancel $\theta(z)^m\neq0$, and apply D2. This gives $x'(z)\,P_1(x(z))=0$.
3. Let $Q=4X^2+a_1^2X+4$. It is nonzero since $Q(0)=4$.
4. For any $c\in\mathbb C$, choose $z$ by D4 with $x(z)=c$. By `deriv_translatedX_sq`, $(XQP_1)(c)=x'(z)^2P_1(c)=0$.
5. So the polynomial $XQP_1$ vanishes identically. Since $XQ\ne0$, $P_1=0$.

---

## D6. `New.CMLattice.exists_eq_theta_pow_mul_eval_of_even`

**Statement.** Let $f\in$ `C.sections m` be even. Then there is $P\in\mathbb C[X]$ such that:

- a nonzero $i$-th coefficient forces $2i\le m$;
- for all $z$ with $z+t\notin\Lambda$, $f(z)=\theta(z)^m P(x(z))$.

**Proof.** Take $P_0,P_1$ from D3, and get $P_1=0$ from D5. Then take $P=P_0$.

---

## D7. `New.CMLattice.monomialDeg_sub_sub`

**Statement.** For $i,e\in\mathbb N$ (with $m$ implicit) and $2i+3e\le m$, the degree of the triple $(m-2i-3e,\,i,\,e)$ is $m$. This is a direct arithmetic check.

---

## D8. `New.CMLattice.eq_of_mem_sections_of_eq_off_translate`

**Statement.** Let $f\in$ `C.sections m`, let $g:\mathbb C\to\mathbb C$ be differentiable, and suppose $f(z)=g(z)$ whenever $z+t\notin\Lambda$. Then $f=g$.

**Proof.** Apply `PeriodPair.eq_of_eq_off_lattice` with the point $t$ at every $z$. Differentiability of $f$ is part of membership in the sections.

---

## D9. `New.CMLattice.theta_pow_mul_eval_eq_sum`

**Statement.** Let $P\in\mathbb C[X]$ and $e\in\mathbb N$. Suppose a nonzero $i$-th coefficient of $P$ forces $2i+3e\le m$. Let $z+t\notin\Lambda$. Then
$$\theta(z)^m\big(y(z)^e\,P(x(z))\big)=\sum_{i\in\operatorname{supp}P}P_i\;\mathcal M(m-2i-3e,\,i,\,e)(z),$$
where $P_i$ denotes the $i$-th coefficient.

**Proof.** Write the evaluation as a sum over the support and distribute the multiplication. In each term, rewrite the monomial by `monomialSection_eq`. Its degree is $m$ by D7. Finish by a ring computation.

---

## D10. `New.CMLattice.theta_pow_mul_eval_eq_sum_range`

**Statement.** Let $P\in\mathbb C[X]$ with $2\deg P\le m$, and $z+t\notin\Lambda$. Then
$$\theta(z)^mP(x(z))=\sum_{i=0}^{\lfloor m/2\rfloor}P_i\;\mathcal M(m-2i,\,i,\,0)(z).$$

**Proof.** The degree of $P$ is less than $\lfloor m/2\rfloor+1$, so $P(x(z))$ can be written as a sum over $i<\lfloor m/2\rfloor+1$. Multiply by $\theta^m$. Rewrite each monomial by `monomialSection_eq`, with degree $m$ as in D7, and finish by a ring computation.

---

## D11. `New.CMLattice.exists_mem_span_monomialSection_eq_theta_pow_mul_eval`

**Statement.** Let $P\in\mathbb C[X]$ and $e\le1$. Assume:

- a nonzero $i$-th coefficient forces $2i+3e\le m$;
- $\|\iota_pP_i\|\le1$ for all $i$.

Then there is a differentiable $g$ in the span over $R_p$ of $\{\mathcal M(\epsilon):\epsilon\in\text{spanningExponents }m\}$ such that, for all $z$ with $z+t\notin\Lambda$,
$$g(z)=\theta(z)^m\big(y(z)^eP(x(z))\big).$$

**Proof.** Take $g=\sum_{i\in\operatorname{supp}P}P_i\,\mathcal M(m-2i-3e,i,e)$.

- Each summand lies in the span: $P_i\in R_p$ by integrality, and the triple lies in `spanningExponents m` by $e\le1$ and D7.
- $g$ is differentiable, since each monomial is (`differentiable_monomialSection`).
- The pointwise identity is D9.

---

## D12. `New.CMLattice.taylorVia_eq_of_eq_theta_pow_mul_eval`

**Statement.** Let $P\in\mathbb C[X]$. Suppose $f(z)=\theta(z)^mP(x(z))$ whenever $z+t\notin\Lambda$. Then
$$T(f)=T(\theta)^m\cdot\bar P\big(T(x)\big).$$

**Proof.**

1. Applying $\iota_p$ to coefficients commutes with evaluating $P$ at the Taylor series of $x$. This is `Polynomial.map_aeval_eq_aeval_map`.
2. By `taylorAtZero_congr`, the Taylor series of $f$ equals that of $\theta^m\cdot P(x)$.
3. Since the functions involved are analytic at $0$, the Taylor series of a product, a power, and a polynomial evaluation is the product, power, and polynomial evaluation of the Taylor series (`taylorAtZero_mul`, `taylorAtZero_pow`, `taylorAtZero_eval`).
4. Push $\iota_p$ through the ring operations.

---

## D13. `New.CMLattice.torsionValue_theta_neg`

**Statement.** For $u\in\mathbb C$, `C.torsionValue 1 θ (-u)` equals `C.torsionValue 1 θ u`.

**Proof.** By `torsionValue_eq`, the value is $\theta(u)\exp(-\pi\|u\|^2/(2\,\text{area}))$. Now use $\theta(-u)=\theta(u)$ and $\|-u\|=\|u\|$.

---

## D14. `New.CMLattice.HasIntegralValues.norm_le_one_of_eq_theta_pow_mul`

**Statement.** Here $C$ is implicit. Assume:

- $C$ has integral values of degree $m$ for $f$;
- $u,c\in\mathbb C$, $u$ is torsion, and $\|\iota_p(\theta[u])\|=1$, where $\theta[u]$ is `torsionValue 1 θ u`;
- $f(u)=\theta(u)^m\,c$.

Then $\|\iota_pc\|\le1$.

**Proof.** By `torsionValue_eq_mul_theta_pow`, the degree-$m$ torsion value of $f$ at $u$ equals $\theta[u]^m\,c$. Integrality at $u$ bounds the norm of its image by $1$. Since $\|\iota_p\theta[u]\|=1$, this norm equals $\|\iota_pc\|$.

---

## D15. `New.CMLattice.squarePair_snd`

**Statement.** If $u+t\notin\Lambda$, then the second component of `C.squarePair u` equals its first component times $\iota_p(x(u))$.

**Proof.**

1. By `sigma_sq_eq_translatedX_mul_theta_sq`, $\sigma^2(u)=\theta(u)^{2\cdot1}x(u)$.
2. The pair is $(\iota_p(\theta[u])^2,\ \iota_p(\sigma[u])^2)$.
3. Rewrite $\sigma[u]^2$ as the torsion value of $\sigma^2$ (`torsionValue_pow`).
4. Apply `torsionValue_eq_mul_theta_pow` with $c=x(u)$.

---

## D16. `New.CMLattice.halvingPoint`

A noncomputable definition. Given $C$ (explicit) and $i\in\mathbb N$ (explicit), $h_i=t/2^i\in\mathbb C$.

## D17. `New.CMLattice.two_pow_mul_halvingPoint`

$2^i h_i=t$. This holds because $2^i\ne0$.

## D18. `New.CMLattice.two_mul_halvingPoint_succ`

$2h_{i+1}=h_i$. This follows by unfolding the definition, and then `pow_succ` and field simplification.

## D19. `New.CMLattice.two_pow_mul_two_t_mem`

$2^i(t+t)\in\Lambda$. This is closure of $\Lambda$ under natural multiples, applied to `two_t_mem`.

## D20. `New.CMLattice.two_pow_mul_halvingPoint_mem`

If $i<j$ then $2^jh_i\in\Lambda$.

*Proof.* Write $j=i+k+1$. By D17, $2^{i+k+1}h_i=2^k(t+t)$, and this lies in $\Lambda$ by D19.

## D21. `New.CMLattice.isTorsion_halvingPoint`

$h_i$ is torsion. The witness is $n=2^{i+1}\ne0$, and $2^{i+1}h_i\in\Lambda$ by D20.

---

## D22. `New.CMLattice.eq_one_of_sq_mul_eq_one`

**Statement.** Let $a,b$ be real, $0\le a\le1$, $b\le1$, and $a^2b=1$. Then $a=1$.

**Proof.** From $b\le1$ we get $a^2b\le a^2$, so $1\le a^2\le1$. With $0\le a\le1$ this forces $a=1$ (done by `nlinarith`).

---

## D23. `New.CMLattice.norm_det_squarePair_halvingPoint`

**Statement.** Let $j\in\mathbb N$ and $v\in\mathbb C$ with $2^jv\in\Lambda$. Put $w=$ `squarePair` of $h_j$ and $w'=$ `squarePair` of $v$. Then
$$\|w_1w'_2-w_2w'_1\|=1.$$

**Proof.** Let $D$ be `doublingForms` with parameter $\iota_p(a_1)$.

1. By `squarePair_two_pow_mul`, $D^{\circ j}$ of the pair at $u$ is the pair at $2^ju$.
2. $\|D^{\circ j}w\|=1$. Indeed, by `norm_squarePair_two_pow_mul` and `norm_squarePair`, the norm is $\|\text{pair}(h_j)\|^{4^j}=1$. This uses that $h_j$ is torsion (D21).
3. $(D^{\circ j}w)_1=0$. It equals the first component of the pair at $t$. This vanishes by `squarePair_fst_eq_zero_iff`, since $t+t\in\Lambda$.
4. $(D^{\circ j}w')_2=0$, by `squarePair_snd_eq_zero_iff`, since $2^jv\in\Lambda$.
5. $v$ is torsion (witness $2^j$), so $\|w'\|=1$. Also $\|w\|=1$.
6. Apply `norm_det_eq_one_of_iterate_doublingForms`, with $\|\iota_pa_1\|\le1$ from `norm_a₁_le_one`.

---

## D24. `New.CMLattice.norm_torsionValue_theta_halvingPoint`

**Statement.** For all $i$, $\|\iota_p(\theta[h_{i+1}])\|=1$.

**Proof.**

1. The first component of the pair at $h_0=t$ is $0$, since $t+t\in\Lambda$.
2. Apply D23 with $j=i+1$ and $v=h_0$. The hypothesis is D20 with $0<i+1$. Since $w'_1=0$, we get
$$\|\text{pair}(h_{i+1})_1\|\cdot\|\text{pair}(h_0)_2\|=1.$$
3. $\|\iota_p\theta[h_{i+1}]\|\le1$, by `hasIntegralValues_theta`.
4. $\|\text{pair}(h_0)_2\|\le\|\text{pair}(h_0)\|=1$.
5. The first component of the pair at $h_{i+1}$ is the square of $\iota_p\theta[h_{i+1}]$, so its norm is the square of the norm.
6. Conclude with D22.

---

## D25. `New.CMLattice.norm_torsionValue_sigma_halvingPoint`

**Statement.** For all $i$, $\|\iota_p(\sigma[h_i])\|=1$.

**Proof.**

1. The second component of the pair at $t+t$ is $0$ (`squarePair_snd_eq_zero_iff`).
2. D23 with $j=i$ and $v=t+t$, using D19, gives
$$\|\text{pair}(h_i)_2\|\cdot\|\text{pair}(t+t)_1\|=1.$$
3. $\|\iota_p\sigma[h_i]\|\le1$, by `hasIntegralValues_sigma`.
4. $\|\text{pair}(t+t)_1\|\le1$, since $t+t$ is torsion.
5. Conclude with D22.

---

## D26. `New.CMLattice.add_t_notMem_of_norm_eq_one`

This is stated without the `PrimeSevenModEight` assumption.

**Statement.** If $\|\iota_p(\theta[u])\|=1$ then $u+t\notin\Lambda$.

**Proof.** If $u+t\in\Lambda$, then $\theta(u)=0$ (`theta_eq_zero_iff`). Then $\theta[u]=0$ by `torsionValue_eq`, contradicting norm $1$.

---

## D27. `New.CMLattice.norm_translatedX_le_one`

**Statement.** If $u$ is torsion and $\|\iota_p\theta[u]\|=1$, then $\|\iota_px(u)\|\le1$.

**Proof.** The function $\sigma^2$ has integral values of degree $2\cdot1$ (`hasIntegralValues_sigma.pow`). Apply D14 with $c=x(u)$. The identity $\sigma^2(u)=\theta(u)^2x(u)$ is `sigma_sq_eq_translatedX_mul_theta_sq`, applicable by D26.

---

## D28. `New.CMLattice.norm_translatedY_le_one`

**Statement.** Under the same hypotheses as D27, $\|\iota_py(u)\|\le1$.

**Proof.** $G$ has integral values of degree $3$ (`hasIntegralValues_translatedYThetaCube`). Apply D14 with $c=y(u)$. The identity $G(u)=\theta(u)^3y(u)$ is `translatedYThetaCube_eq_translatedY_mul_theta_cube`, applicable by D26.

---

## D29. `New.CMLattice.norm_translatedX_halvingPoint_sub`

**Statement.** For $i\ne j$, $\|\iota_px(h_{i+1})-\iota_px(h_{j+1})\|=1$.

**Proof.** By symmetry (`norm_sub_rev`), assume $i<j$. Let $w_k$ be the pair at $h_{k+1}$ and $x_k=\iota_px(h_{k+1})$.

- $\|(w_k)_1\|=1$, by D24.
- $(w_k)_2=(w_k)_1x_k$, by D15. This applies because $h_{k+1}+t\notin\Lambda$ by D26 and D24.

Then
$$\|x_i-x_j\|=\|(w_j)_1(w_i)_1(x_i-x_j)\|=\|(w_j)_1(w_i)_2-(w_j)_2(w_i)_1\|.$$
This equals $1$ by D23 with $j+1$ and $v=h_{i+1}$. The hypothesis $2^{j+1}h_{i+1}\in\Lambda$ is D20, since $i+1<j+1$.

---

## D30. `New.CMLattice.norm_deriv_translatedX_halvingPoint`

**Statement.** For all $i$, $\|\iota_p(x'(h_{i+1}))\|=1$.

**Proof.**

1. $\|\iota_p\theta[h_{i+1}]\|=1$ by D24.
2. Claim: $\sigma[h_i]=\theta[h_{i+1}]^4\,x'(h_{i+1})$. To prove it:
   - Write $h_i=2h_{i+1}$ (D18). By `torsionValue_two_mul`, $\sigma[h_i]$ is the degree-4 torsion value of $z\mapsto\sigma(2z)$ at $h_{i+1}$.
   - Apply `torsionValue_eq_mul_theta_pow` using $\sigma(2z)=x'(z)\theta(z)^4$. This is `sigma_two_mul_eq`, applicable by D26.
3. By D25, $\|\iota_p\sigma[h_i]\|=1$. Since $\|\iota_p\theta[h_{i+1}]\|=1$ too, the derivative has norm $1$.

---

## D31. `New.CMLattice.norm_coeff_le_one_of_norm_eval_halvingPoint_le_one`

**Statement.** Let $P\in\mathbb C[X]$ with $\|\iota_pP(x(h_{i+1}))\|\le1$ for all $i$. Then $\|\iota_pP_n\|\le1$ for all $n$.

**Proof.** Apply D1 to $\bar P$ and the points $\iota_px(h_{i+1})$.

- The points have norm $\le1$, by D27, using D21 and D24.
- Distinct points differ by norm exactly $1$, by D29.
- The evaluation hypothesis follows by pushing $\iota_p$ through the evaluation.

---

## D32. `New.CMLattice.norm_coeff_le_one_of_hasIntegralValues`

**Statement.** Let $P_0,P_1\in\mathbb C[X]$. Assume:

- for $z+t\notin\Lambda$, $f(z)=\theta(z)^m\big(P_0(x(z))+y(z)P_1(x(z))\big)$;
- $C$ has integral values of degree $m$ for $f$.

Then $\|\iota_p(P_0)_n\|\le1$ and $\|\iota_p(P_1)_n\|\le1$ for all $n$.

**Proof.** Let $v_i=h_{i+1}$ and $F(u)=P_0(x(u))+y(u)P_1(x(u))$.

1. For torsion $u$ with $\|\iota_p\theta[u]\|=1$, $\iota_pF(u)$ is integral. This is D14 with $c=F(u)$, using D26 to apply the hypothesis.
2. $\|\iota_pP_1(x(v_i))\|\le1$:
   - By D2 and evenness of $x$, $x'(v_i)P_1(x(v_i))=F(v_i)-F(-v_i)$.
   - Both terms are integral. For $-v_i$, it is torsion, and its $\theta$-value has the same norm by D13.
   - Since $\|\iota_px'(v_i)\|=1$ (D30), the claim follows.
3. $\|\iota_pP_0(x(v_i))\|\le1$: the sum $\iota_pP_0(x(v_i))+\iota_py(v_i)\,\iota_pP_1(x(v_i))$ is integral. The second summand is integral by D28 and step 2, so the first is too.
4. Apply D31 to $P_0$ and $P_1$.

---

## D33. `New.CMLattice.mem_span_monomialSection`

**Statement.** Let $f\in$ `C.sections m` with integral values of degree $m$. Then $f$ lies in the span over $R_p$ of $\{\mathcal M(\epsilon):\epsilon\in\text{spanningExponents }m\}$.

**Proof.**

1. D3 gives $P_0,P_1$ with the degree bounds and the off-$(t+\Lambda)$ formula.
2. D32 shows their coefficients are $\iota_p$-integral.
3. D11 with $e=0$ and $P_0$ gives $g_0$. D11 with $e=1$ and $P_1$ gives $g_1$.
4. Off $t+\Lambda$, $f=g_0+g_1$ pointwise, by a ring computation.
5. $g_0+g_1$ is differentiable, so D8 gives $f=g_0+g_1$ everywhere.
6. The span is closed under addition.

---

## D34. `New.CMLattice.IsIntegralEvenExpansion`

A structure valued in `Prop`. Its parameters are:

- $C$ (explicit);
- $m:\mathbb N$ (explicit);
- $f:\mathbb C\to\mathbb C$ (explicit);
- $R\in\mathbb C[X]$ (explicit);

with the ambient prime $p$ and place $\iota_p$ in scope (`PrimeSevenModEight d` is omitted). Its fields, in order, are as follows.

1. `norm_coeff_le_one`: $\|\iota_pR_i\|\le1$ for every $i$.
2. `two_mul_natDegree_le`: $2\deg R\le m$.
3. `eq_sum`: for every $z\in\mathbb C$, with no exclusion of $t+\Lambda$,
$$f(z)=\sum_{i=0}^{\lfloor m/2\rfloor}R_i\,\mathcal M(m-2i,\,i,\,0)(z).$$
4. `taylorVia_eq`: $T(f)=T(\theta)^m\cdot\bar R\big(T(x)\big)$.

---

## D35. `New.CMLattice.exists_polynomial_of_even`

**Statement.** Let $f\in$ `C.sections m` with integral values of degree $m$, and $f$ even. Then there is $R\in\mathbb C[X]$ such that `C.IsIntegralEvenExpansion m f R` holds.

**Proof.**

1. D6 gives $R$ with the degree condition and $f=\theta^mR(x)$ off $t+\Lambda$.
2. D32 with $P_1=0$ gives integrality of the coefficients of $R$.
3. For $2\deg R\le m$: if $R=0$ this is trivial. Otherwise apply the degree condition at the leading coefficient.
4. Off $t+\Lambda$, $f(z)$ equals the sum in `eq_sum`, by D10.
5. The sum is differentiable, so D8 upgrades the equality to all $z$.
6. The Taylor identity is D12.

---

## D36. `New.CMLattice.exists_taylorVia_eq_theta_pow_mul_of_mem_span`

**Statement.** Let $s$ be a set of triples, all of degree $m$. Suppose $f$ lies in the span over $R_p$ of $\{\mathcal M(\epsilon):\epsilon\in s\}$. Then $f$ is analytic at $0$, and there is $u$ in `C.integralSeriesRing` with $T(f)=T(\theta)^m\,u$.

**Proof.** Span induction.

- Generator $\mathcal M(a,b,c)$ with $(a,b,c)\in s$:
  - It is analytic.
  - By `taylorAtZero_monomialSection_eq` and the degree being $m$, its Taylor series is $T(\theta)^m\,T(x)^bT(y)^c$ (after applying $\iota_p$).
  - Take $u=T(x)^bT(y)^c$. It lies in the ring: $T(x)$ by `taylorVia_translatedX_mem_integralSeriesRing`, and $T(y)$ by `isSeriesGenerator_translatedY` and `generator_mem`. The ring is closed under products and powers.
- Zero: $u=0$.
- Sum: the functions are analytic, so the Taylor series add (`taylorAtZero_add`). Take $u_1+u_2$.
- Scalar $a\in R_p$ times $g$: the constant is analytic, so use `taylorAtZero_mul` and `taylorAtZero_const`. Take $u'=\iota_p(a)\cdot u$. It lies in the ring by `IsSeriesGenerator.smul_mem`, since $\|\iota_pa\|\le1$.

---

## D37. `New.CMLattice.exists_taylorVia_eq_theta_pow_mul`

**Statement.** Let $f\in$ `C.sections m` with integral values of degree $m$. Then there is $u\in$ `C.integralSeriesRing` with $T(f)=T(\theta)^m\,u$.

**Proof.** Apply D36 with $s=$ `spanningExponents m`.

- The degree hypothesis holds by `mk_mem_spanningExponents`.
- The span hypothesis is D33.
- Take the second component of the conclusion.
