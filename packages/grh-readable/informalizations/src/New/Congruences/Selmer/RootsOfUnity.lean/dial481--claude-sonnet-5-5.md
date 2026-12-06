---
module: "src/New/Congruences/Selmer/RootsOfUnity.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ab3a9d03bdf269b37a6dcfcd75cb85004becfbd285959df88481f695105b0577", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 28, "undecided": 3, "verified": 12, "wrong": 13}
---

# Setting

- The module is a `noncomputable section` inside the namespace `New.Selmer`. It opens `Finset`, `Polynomial` and `Filter`, and uses the scoped notations `ℝ≥0` (`NNReal`), `ℝ≥0∞` (`ENNReal`) and `ℚ≥0` (`NNRat`).
- Throughout, $\ell:\mathbb N$ is an implicit variable with the class assumption `ThePrime ℓ`, so $\ell$ is prime.
- `intQpBar ℓ` is the valuation ring $\bar{\mathbb Z}_\ell$ of $\bar{\mathbb Q}_\ell$. `(intQpBar ℓ)[X]` is the polynomial ring over it.
- For $x\in\bar{\mathbb Z}_\ell$, I write $\operatorname{ell}(x)\in[0,\infty]$ for `ellVal` of the underlying element of $\bar{\mathbb Q}_\ell$. It is the additive valuation with $\operatorname{ell}(\ell)=1$ and $\operatorname{ell}(0)=\infty$.
- Elements of $\mathbb Q_{\ge0}$ are coerced to $\mathbb R_{\ge0}$ and then to $[0,\infty]$ whenever they are compared with valuations. I write $r$ for the coerced value.
- From the earlier part of the development, `gaussVal ρ g` is $\inf_i(\operatorname{ell}(g_i)+\rho i)$, the Gauss valuation of radius $\rho$.
- From the declaration D24 onward there are variables $\sigma,\iota$ of arbitrary universe (`Type*`). Their finiteness and decidable-equality hypotheses are given lemma by lemma.
- In the final theorem D28 the types $\sigma,\iota$ are quantified inside the statement and lie in `Type` (universe 0).
- A number of statements use `Classical` decidability for filtering multisets and finsets by equalities of valuations. This is invisible in the mathematics.

---

## D1. `New.Selmer.rootRadius`

Definition. The prime $\ell$ is an explicit argument (with `ThePrime ℓ` in scope), and $h:\mathbb N$ is explicit. It returns an element of $\mathbb Q_{\ge0}$:
$$\text{rootRadius}_\ell(h)=\varphi(\ell^h)^{-1},$$
the inverse of Euler's totient of $\ell^h$, cast to $\mathbb Q_{\ge0}$.

## D2. `New.Selmer.totient_pow_pos`

For $h:\mathbb N$ (explicit), $0<\varphi(\ell^h)$.

Proof: use `Nat.totient_pos`, which reduces the claim to $0<\ell^h$. That follows from $\ell>0$ (primality) by `pow_pos`.

## D3. `New.Selmer.coe_rootRadius`

For $h:\mathbb N$, $\big(\text{rootRadius}_\ell(h):\mathbb R_{\ge0}\big)$, viewed in $[0,\infty]$, equals $(\varphi(\ell^h):[0,\infty])^{-1}$.

Proof: unfold the definition. Push the cast through the inverse and the natural-number cast, using `ENNReal.coe_inv` with the nonvanishing of $\varphi(\ell^h)$ from D2. Then use `ENNReal.coe_natCast`.

## D4. `New.Selmer.ellVal_sub_one_eq_rootRadius`

Hypotheses: $h:\mathbb N$ (implicit) with $1\le h$, and $\zeta\in\bar{\mathbb Z}_\ell$ (implicit) a primitive $\ell^h$-th root of unity.
Conclusion: $\operatorname{ell}(\zeta-1)=\text{rootRadius}_\ell(h)$, as an element of $[0,\infty]$.

Proof: write $h=k+1$. Apply `ellVal_sub_one_of_isPrimitiveRoot`, which gives $\varphi(\ell^{k+1})^{-1}$. Then rewrite with D3.

## D5. `New.Selmer.strictMono_totient_pow_succ`

The map $k\mapsto\varphi(\ell^{k+1})$ from $\mathbb N$ to $\mathbb N$ is strictly increasing.

Proof: by `Nat.totient_prime_pow_succ`, $\varphi(\ell^{k+1})=\ell^k(\ell-1)$. This is strictly monotone in $k$ because $k\mapsto \ell^k$ is strictly monotone (as $1<\ell$) and $\ell-1>0$, so multiplication by $\ell-1$ preserves strict order.

## D6. `New.Selmer.rootRadius_injOn`

The function $h\mapsto\text{rootRadius}_\ell(h)$ is injective on $\{h: 1\le h\}$ (`Set.Ici 1`).

Proof: given $h,h'\ge1$ with equal radii, write $h=k+1$, $h'=k'+1$. The equality of inverses gives equality of the totients, and injectivity of the strictly monotone map of D5 gives $k=k'$.

## D7. `New.Selmer.eventually_rootRadius_le`

Hypothesis: $\rho:\mathbb Q_{\ge0}$ (implicit) with $0<\rho$.
Conclusion: eventually, as $h\to\infty$ in $\mathbb N$, $\text{rootRadius}_\ell(h)\le\rho$.

Proof: consider $h\ge\lceil\rho^{-1}\rceil+1$ and write $h=k+1$. Then $\lceil\rho^{-1}\rceil\le k\le\varphi(\ell^{k+1})$, using that the strictly monotone map of D5 satisfies $k\le f(k)$. Hence $\rho^{-1}\le\varphi(\ell^{k+1})$, and inverting (`inv_le_of_inv_le₀`, using $\rho>0$) gives the claim.

## D8. `New.Selmer.radiusExponents`

Definition, with $\ell$ explicit. Arguments are $\rho:\mathbb Q_{\ge0}$ and $h_0:\mathbb N$. The result is a `Finset ℕ`:
$$\{h\in[1,h_0]:\ \text{rootRadius}_\ell(h)\le\rho\}.$$

## D9. `New.Selmer.mem_radiusExponents`

This is stated without assuming `ThePrime ℓ`. For implicit $\rho,h,h_0$:
$$h\in\text{radiusExponents}_\ell(\rho,h_0)\iff 1\le h\wedge h\le h_0\wedge \text{rootRadius}_\ell(h)\le\rho.$$

Proof: unfold, then use `mem_filter`, `mem_Icc` and associativity of $\wedge$.

## D10. `New.Selmer.exists_lt_mul_sum_radiusExponents`

Hypotheses, in order: $\rho:\mathbb Q_{\ge0}$ and $\delta:\mathbb R_{\ge0}$ (implicit), $0<\rho$, $B:\mathbb R_{\ge0}$ (explicit), $0<\delta$.
Conclusion: there is $h_0:\mathbb N$ with
$$B<\delta\sum_{h\in\text{radiusExponents}_\ell(\rho,h_0)}\frac1{h+1}\quad\text{(in }\mathbb R_{\ge0}).$$

Proof:
1. By D7, together with the fact that eventually $h\ge1$, pick $N$ such that every $h\ge N$ satisfies $1\le h$ and $\text{rootRadius}_\ell(h)\le\rho$.
2. The harmonic partial sums $\sum_{h<n}\frac1{h+1}$ tend to $\infty$ (`Real.tendsto_sum_range_one_div_nat_succ_atTop`). So eventually they exceed $B/\delta+\sum_{h<N}\frac1{h+1}$.
3. Choose $h_0\ge N$ in that eventual range.
4. Splitting $\sum_{h<h_0}=\sum_{h<N}+\sum_{h\in[N,h_0)}$ shows that the tail satisfies $B/\delta<\sum_{h\in[N,h_0)}\frac1{h+1}$. This is transferred from $\mathbb R$ to $\mathbb R_{\ge0}$.
5. By step 1 and D9, $[N,h_0)\subseteq\text{radiusExponents}_\ell(\rho,h_0)$. So the full sum is at least the tail sum.
6. Multiply through by $\delta$ using `div_lt_iff₀'`.

## D11. `New.Selmer.rootsOfValuation`

Definition. Arguments: $g\in\bar{\mathbb Z}_\ell[X]$ and $r:\mathbb Q_{\ge0}$. The result is the multiset of those $\alpha$ in `g.roots` (with multiplicity) such that $\operatorname{ell}(\alpha)=r$.

## D12. `New.Selmer.ellVal_of_mem_rootsOfValuation`

If $\alpha\in\text{rootsOfValuation}(g,r)$, then $\operatorname{ell}(\alpha)=r$. This is the filter-membership property.

## D13. `New.Selmer.card_rootsOfValuation_mul`

For $g$, $r$ and $c\in[0,\infty]$:
$$|\text{rootsOfValuation}(g,r)|\cdot c=\sum_{\alpha\in g.\text{roots}}\big(c\text{ if }\operatorname{ell}(\alpha)=r\text{ else }0\big),$$
where the sum is over the multiset.

Proof: unfold the filter and induct on the multiset `g.roots`. For each cons step, split on whether $\operatorname{ell}(\alpha)=r$ and use distributivity.

## D14. `New.Selmer.ellVal_eval_add_card_mul`

Hypotheses: $g\in\bar{\mathbb Z}_\ell[X]$, $r:\mathbb Q_{\ge0}$, and $y\in\bar{\mathbb Z}_\ell$ with $\operatorname{ell}(y)=r$. Put $R=\text{rootsOfValuation}(g,r)$.
Conclusion:
$$\operatorname{ell}(g(y))+|R|\cdot r=\text{gaussVal}(r,g)+\sum_{\alpha\in R}\operatorname{ell}(y-\alpha).$$

Proof:
1. Split `g.roots` as $R+R'$, where $R'$ consists of the roots with $\operatorname{ell}\ne r$.
2. For $\alpha\in R'$, $\operatorname{ell}(y-\alpha)=\min(\operatorname{ell}(\alpha),r)$. This uses `ellVal_sub_eq_min_of_ne`, valid since $\operatorname{ell}(y)=r\ne\operatorname{ell}(\alpha)$.
3. For $\alpha\in R$, $\min(\operatorname{ell}(\alpha),r)=r$.
4. Rewrite the left side with `ellVal_eval_eq_add_sum_roots` and `gaussVal_eq_add_sum_roots` (at radius $r$).
5. Split the sums over $R+R'$, substitute steps 2 and 3, and use that a sum of constants over $R$ is $|R|\cdot r$. The identity then follows by ring arithmetic.

## D15. `New.Selmer.sum_rootRadius_filter_le_min`

Hypotheses: $\rho:\mathbb Q_{\ge0}$ and $h_0:\mathbb N$ (implicit), and $\alpha\in\bar{\mathbb Z}_\ell$ (explicit).
Conclusion:
$$\sum_{h\in\text{radiusExponents}_\ell(\rho,h_0),\ \operatorname{ell}(\alpha)=\text{rootRadius}_\ell(h)}\text{rootRadius}_\ell(h)\ \le\ \min(\operatorname{ell}(\alpha),\rho)\quad\text{in }[0,\infty].$$

Proof: either the filtered set is empty, and the sum is $0$, or it contains some $k$.
- In the second case, by D6 the set is a singleton. Any other member $h$ would have the same radius as $k$, and both are $\ge1$, so $h=k$.
- The sum therefore equals $\text{rootRadius}_\ell(k)$. This equals $\operatorname{ell}(\alpha)$ by membership in the filter, and is $\le\rho$ because $k\in\text{radiusExponents}$.
- Hence the sum is $\le\min(\operatorname{ell}(\alpha),\rho)$.

## D16. `New.Selmer.sum_card_rootsOfValuation_mul_le`

Hypotheses: $\rho$, $h_0$ implicit, and $g\in\bar{\mathbb Z}_\ell[X]$.
Conclusion:
$$\sum_{h\in\text{radiusExponents}_\ell(\rho,h_0)}|\text{rootsOfValuation}(g,\text{rootRadius}_\ell(h))|\cdot\text{rootRadius}_\ell(h)\le\text{gaussVal}(\rho,g).$$

Proof: a chain of three steps.
1. By D13 and exchanging the order of summation, the left side equals $\sum_{\alpha\in g.\text{roots}}\ \sum_{h:\ \operatorname{ell}(\alpha)=\text{rootRadius}(h)}\text{rootRadius}(h)$.
2. By D15, this is at most $\sum_{\alpha\in g.\text{roots}}\min(\operatorname{ell}(\alpha),\rho)$.
3. That is at most $\text{gaussVal}(\rho,g)$ by `gaussVal_eq_add_sum_roots` and `le_add_self`.

## D17. `New.Selmer.exists_card_rootsOfValuation_mul_le`

Hypotheses: $\rho:\mathbb Q_{\ge0}$, $h_0:\mathbb N$, $B,\delta:\mathbb R_{\ge0}$ (implicit); `h_harmonic`: $B<\delta\sum_{h\in\text{radiusExponents}_\ell(\rho,h_0)}\frac1{h+1}$; $g$ (implicit); `hg`: $\text{gaussVal}(\rho,g)\le B$.
Conclusion: there is $h\in\text{radiusExponents}_\ell(\rho,h_0)$ with
$$|\text{rootsOfValuation}(g,\text{rootRadius}_\ell(h))|\cdot\text{rootRadius}_\ell(h)\le\delta/(h+1)\quad\text{in }\mathbb R_{\ge0}.$$

Proof: by contradiction, suppose that for all such $h$ the product is strictly greater than $\delta/(h+1)$.
- By D16 and `hg`, the sum of the products is $\le B$.
- Summing the strict inequalities gives that the sum of the products is at least $\delta\sum\frac1{h+1}>B$. This contradicts the previous point.

## D18. `New.Selmer.sum_min_ellVal_sub_le`

Hypotheses: $\alpha\in\bar{\mathbb Z}_\ell$ (implicit) with $1+\alpha$ a unit; $h:\mathbb N$ (explicit).
Conclusion:
$$\sum_{\zeta\in\text{primitiveRoots}(\ell^h,\bar{\mathbb Z}_\ell)}\min(\operatorname{ell}(\zeta-1-\alpha),1)\le h+1.$$

Proof: let $f=(X+C(1+\alpha))^{\ell^h}-1$.
1. The coefficient of $X$ in $f$ is $(1+\alpha)^{\ell^h-1}\ell^h$. Since $1+\alpha$ is a unit, its valuation is $h$, using `ellVal_val_mul`, `ellVal_pow` and `ellVal_ell`. In particular $f\ne0$.
2. The map $\zeta\mapsto\zeta-1-\alpha$ is injective. Each image of a primitive $\ell^h$-th root is a root of $f$, because $f(\zeta-1-\alpha)=\zeta^{\ell^h}-1=0$.
3. So the multiset of these images is $\le f.\text{roots}$.
4. Hence the sum is at most $\sum_{y\in f.\text{roots}}\min(\operatorname{ell}(y),1)$.
5. That is at most $\text{gaussVal}(1,f)$, by `gaussVal_eq_add_sum_roots`.
6. Finally $\text{gaussVal}(1,f)\le\operatorname{ell}(f_1)+1\cdot1=h+1$ by `gaussVal_le_coeff`.

## D19. `New.Selmer.exists_isPrimitiveRoot_pow`

For $h:\mathbb N$ (explicit), there is $\zeta\in\bar{\mathbb Z}_\ell$ that is a primitive $\ell^h$-th root of unity.

Proof: $\ell^h\ne0$. The field $\bar{\mathbb Q}_\ell$ has enough roots of unity (`HasEnoughRootsOfUnity.exists_isPrimitiveRoot`), so it has a primitive $\ell^h$-th root $\zeta$. Roots of unity have norm $1$, so $\zeta$ lies in the valuation ring. Primitivity transfers to the subtype.

## D20. `New.Selmer.exists_sum_min_ellVal_sub_le`

Hypotheses: $h:\mathbb N$ (explicit); a multiset $R$ of elements of $\bar{\mathbb Z}_\ell$ (implicit); `hR`: $1+\alpha$ is a unit for all $\alpha\in R$.
Conclusion: there is a primitive $\ell^h$-th root of unity $\zeta\in\bar{\mathbb Z}_\ell$ with
$$\sum_{\alpha\in R}\min(\operatorname{ell}(\zeta-1-\alpha),1)\le|R|\cdot\text{rootRadius}_\ell(h)\cdot(h+1).$$

Proof: this is an averaging argument.
1. Let $\mu$ be the finset of primitive $\ell^h$-th roots. It is nonempty by D19, and it has $\varphi(\ell^h)$ elements. With $c=\text{rootRadius}_\ell(h)$ in $[0,\infty]$, this gives $|\mu|\,c=1$ (using D3 and D2).
2. Exchange the two sums, then apply D18 to each $\alpha\in R$. This gives $\sum_{\zeta\in\mu}\sum_{\alpha\in R}\min(\cdot)\le|R|(h+1)=\sum_{\zeta\in\mu}|R|\,c\,(h+1)$.
3. By `ENNReal.exists_le_of_sum_le`, some $\zeta\in\mu$ satisfies the pointwise bound.

## D21. `New.Selmer.isUnit_one_add_of_ellVal_pos`

Hypothesis: $\alpha\in\bar{\mathbb Z}_\ell$ (implicit) with $0<\operatorname{ell}(\alpha)$.
Conclusion: $1+\alpha$ is a unit.

Proof: $\operatorname{ell}(1)=0$ since $1$ is a unit. By `ellVal_eq_zero_iff_isUnit`, it suffices to show $\operatorname{ell}(1+\alpha)=0$. The valuations of $1$ and $\alpha$ differ, so `ellVal_add_eq_min_of_ne` gives $\operatorname{ell}(1+\alpha)=\min(0,\operatorname{ell}(\alpha))=0$.

## D22. `New.Selmer.exists_rootOfUnity_eval_le_gaussVal_add`

Hypotheses: $\rho:\mathbb Q_{\ge0}$, $h_0:\mathbb N$, $B,\delta:\mathbb R_{\ge0}$ (implicit); `hδ`: $\delta<1$; `h_harmonic`: $B<\delta\sum_{h\in\text{radiusExponents}_\ell(\rho,h_0)}\frac1{h+1}$; $g$ (implicit); `hg`: $\text{gaussVal}(\rho,g)\le B$.
Conclusion: there are $h\in\text{radiusExponents}_\ell(\rho,h_0)$ and a primitive $\ell^h$-th root of unity $\zeta\in\bar{\mathbb Z}_\ell$ with
$$\operatorname{ell}(g(\zeta-1))\le\text{gaussVal}(\text{rootRadius}_\ell(h),g)+\delta.$$

Proof:
1. D17 gives $h$ in the exponent set with $|R|\cdot\text{rootRadius}_\ell(h)\le\delta/(h+1)$, where $R=\text{rootsOfValuation}(g,\text{rootRadius}_\ell(h))$. Also $h\ge1$ by D9.
2. Every $\alpha\in R$ has $\operatorname{ell}(\alpha)=\text{rootRadius}_\ell(h)>0$ (D12, D3). So $1+\alpha$ is a unit by D21.
3. D20 gives a primitive root $\zeta$ with $\sum_{\alpha\in R}\min(\operatorname{ell}(\zeta-1-\alpha),1)\le|R|\,\text{rootRadius}\,(h+1)\le\delta$.
4. Each summand is $\le\delta<1$, so the minimum with $1$ is attained at the first argument. Thus $\operatorname{ell}(\zeta-1-\alpha)=\min(\cdot,1)$ for $\alpha\in R$.
5. By D4, $\operatorname{ell}(\zeta-1)=\text{rootRadius}_\ell(h)$. Apply D14 with $y=\zeta-1$:
$$\operatorname{ell}(g(\zeta-1))\le\operatorname{ell}(g(\zeta-1))+|R|\,\text{rootRadius}=\text{gaussVal}(\text{rootRadius},g)+\sum_{R}\operatorname{ell}(\zeta-1-\alpha).$$
6. Replace the last sum by the sum of minima (step 4), which is $\le\delta$.

## D23. `New.Selmer.le_add_of_sum_le_sum_add`

Hypotheses: a finite index type $\iota$ (`Fintype ι`); $a,b:\iota\to[0,\infty]$ and $c\in[0,\infty]$ (implicit); `hba`: $b_i\le a_i$ for all $i$; `hb`: $\sum b_i\ne\infty$; `h_sum`: $\sum a_i\le\sum b_i+c$; and an index $i$ (explicit).
Conclusion: $a_i\le b_i+c$.

Proof: cancel the finite quantity $\sum_{k\ne i}b_k$ (`ENNReal.le_of_add_le_add_right`; finite because it is bounded by $\sum b$). Then
$$a_i+\sum_{k\ne i}b_k\le a_i+\sum_{k\ne i}a_k=\sum a_k\le\sum b_k+c=b_i+c+\sum_{k\ne i}b_k.$$

## D24. `New.Selmer.freeCoordinate`

Definition. `DecidableEq σ` is assumed. The explicit arguments are $x:\sigma\to\bar{\mathbb Z}_\ell$, $j:\sigma$ and $P\in\bar{\mathbb Z}_\ell[(X_k)_{k\in\sigma}]$ (an `MvPolynomial σ (intQpBar ℓ)`). It returns a polynomial in $\bar{\mathbb Z}_\ell[X]$.

The value is obtained by substituting into $P$ the constant $C(x_k)$ for each variable $X_k$ with $k\ne j$, and the indeterminate $X$ for $X_j$. This is `aeval` of the function `update (k ↦ C (x k)) j X`.

## D25. `New.Selmer.eval_freeCoordinate`

Assuming `DecidableEq σ`: for $x,j,P$ as in D24 and $y\in\bar{\mathbb Z}_\ell$,
$$(\text{freeCoordinate}(x,j,P))(y)=P\big(\text{update}(x,j,y)\big),$$
where $\text{update}(x,j,y)$ is $x$ with the $j$-th coordinate replaced by $y$.

Proof: unfold to `aeval`, which is `eval₂` along the algebra map. Use `MvPolynomial.polynomial_eval_eval₂` to commute evaluation at $y$ past it. Evaluating the substituted tuple at $y$ gives $\text{update}(x,j,y)$ (checked pointwise by cases $k=j$ or not). Evaluating after the algebra map is the identity on constants. Conclude with `eval₂_id`.

## D26. `New.Selmer.exists_ellVal_eval_update_le_add`

Hypotheses: `DecidableEq σ`, `Fintype ι`. Implicit $\rho:\mathbb Q_{\ge0}$, $h_0:\mathbb N$, $B,\delta:\mathbb R_{\ge0}$. Then:
- `hδ`: $\delta<1$.
- `h_harmonic`: $B<\delta\sum_{h\in\text{radiusExponents}_\ell(\rho,h_0)}\frac1{h+1}$.
- $P:\iota\to\bar{\mathbb Z}_\ell[X_\sigma]$ (explicit).
- $x:\iota\to\sigma\to\bar{\mathbb Z}_\ell$ and $j:\sigma$ (implicit).
- `hx`: $\rho\le\operatorname{ell}(x_{i,j})$ for all $i$.
- `hP`: $\sum_i\operatorname{ell}(P_i(x_i))\le B$.

Conclusion: there is $\zeta\in\bar{\mathbb Z}_\ell$ such that all four of the following hold. Write $x_i[j\mapsto\zeta-1]$ for the point $x_i$ with coordinate $j$ replaced by $\zeta-1$.
1. $\zeta^{\ell^{h_0}}=1$.
2. $\operatorname{ell}(\zeta-1)\le\rho$.
3. For every $i$, $\operatorname{ell}\big(P_i(x_i[j\mapsto\zeta-1])\big)\le\operatorname{ell}(P_i(x_i))+\delta$.
4. $\sum_i\operatorname{ell}\big(P_i(x_i[j\mapsto\zeta-1])\big)\le\sum_i\operatorname{ell}(P_i(x_i))+\delta$.

Proof: let $g_i=\text{freeCoordinate}(x_i,j,P_i)$. By D25, $g_i(y)=P_i(x_i[j\mapsto y])$.
1. Since $\rho\le\operatorname{ell}(x_{i,j})$, `gaussVal_le_eval` gives $\text{gaussVal}(\rho,g_i)\le\operatorname{ell}(P_i(x_i))$.
2. By `gaussVal_prod`, $\text{gaussVal}(\rho,\prod_ig_i)=\sum_i\text{gaussVal}(\rho,g_i)\le B$ (using `hP`).
3. Apply D22 to $\prod_ig_i$. This gives $h\in\text{radiusExponents}$ and a primitive $\ell^h$-th root $\zeta$ with $\operatorname{ell}\big((\prod g_i)(\zeta-1)\big)\le\text{gaussVal}(\text{rootRadius}(h),\prod g_i)+\delta$.
4. By D9, $1\le h\le h_0$ and $\text{rootRadius}_\ell(h)\le\rho$. By D4, $\operatorname{ell}(\zeta-1)=\text{rootRadius}(h)\le\rho$ (giving item 2).
5. Monotonicity of the Gauss valuation in the radius (`gaussVal_mono`) gives $\text{gaussVal}(\text{rootRadius}(h),g_i)\le\operatorname{ell}(P_i(x_i))$, hence the sums satisfy the same bound.
6. Rewriting step 3 with `gaussVal_prod`, `eval_prod` and `ellVal_prod` gives $\sum_i\operatorname{ell}(g_i(\zeta-1))\le\sum_i\text{gaussVal}(\text{rootRadius}(h),g_i)+\delta$.
7. Apply D23 with $a_i=\operatorname{ell}(g_i(\zeta-1))$ and $b_i=\text{gaussVal}(\text{rootRadius}(h),g_i)$. The lower bound $b_i\le a_i$ is `gaussVal_le_eval`, and $\sum b\ne\infty$ because it is bounded by the finite $B$. This yields the per-index bound $a_i\le b_i+\delta$.
8. Combining steps 5–7 gives items 3 and 4.
9. Item 1 follows because $\ell^h\mid\ell^{h_0}$ and $\zeta$ has order $\ell^h$.

## D27. `New.Selmer.exists_ellVal_eval_piecewise_le_add`

Hypotheses: `DecidableEq σ`, `Fintype σ`, `Fintype ι`. Implicit $\rho:\mathbb Q_{\ge0}$, $h_0:\mathbb N$, $\delta,\beta:\mathbb R_{\ge0}$. Then:
- `hδ`: $\delta<1$.
- `h_harmonic`: $\beta+1<\delta\sum_{h\in\text{radiusExponents}_\ell(\rho,h_0)}\frac1{h+1}$.
- `hσ_card`: $|\sigma|\cdot\delta\le1$.
- $P:\iota\to\bar{\mathbb Z}_\ell[X_\sigma]$ (explicit).
- $x:\iota\to\sigma\to\bar{\mathbb Z}_\ell$ (implicit).
- `hx`: $\rho\le\operatorname{ell}(x_{i,j})$ for all $i,j$.
- `hP`: $\sum_i\operatorname{ell}(P_i(x_i))\le\beta$.
- $t$: a finset of $\sigma$ (explicit).

Conclusion: there is $\zeta:\sigma\to\bar{\mathbb Z}_\ell$ with:
1. $\zeta_j^{\ell^{h_0}}=1$ for all $j\in t$.
2. $\operatorname{ell}(\zeta_j-1)\le\rho$ for all $j\in t$.
3. For all $i$, $\operatorname{ell}\big(P_i(\text{pw}_i)\big)\le\operatorname{ell}(P_i(x_i))+|t|\delta$.
4. $\sum_i\operatorname{ell}(P_i(\text{pw}_i))\le\beta+|t|\delta$.

Here $\text{pw}_i$ is the point equal to $\zeta_j-1$ at coordinates $j\in t$ and to $x_{i,j}$ elsewhere (`Finset.piecewise`).

Proof: induction on $t$.
- Empty $t$: take $\zeta\equiv1$. All four items are trivial, since the piecewise point is $x_i$ and item 4 is `hP`.
- Insertion of $j\notin t$: take $\zeta$ from the induction hypothesis for $t$, and let $y_i$ be its piecewise point.
  1. Since $|t|\le|\sigma|$, we have $|t|\delta\le1$. So item 4 for $t$ gives $\sum_i\operatorname{ell}(P_i(y_i))\le\beta+1$.
  2. Also $\rho\le\operatorname{ell}(y_{i,j})$, because $j\notin t$ means $y_{i,j}=x_{i,j}$.
  3. Apply D26 with bound $B=\beta+1$ at coordinate $j$ and the points $y_i$. This gives $\xi$ with $\xi^{\ell^{h_0}}=1$, $\operatorname{ell}(\xi-1)\le\rho$, and the per-$i$ and summed increments of $\delta$.
  4. Define the new $\zeta'=\text{update}(\zeta,j,\xi)$. It agrees with $\zeta$ on $t$.
  5. The piecewise point for $\text{insert}(j,t)$ equals $\text{update}(y_i,j,\xi-1)$.
  6. Since $|\text{insert}(j,t)|\delta=|t|\delta+\delta$, adding the increments gives items 3 and 4.
  7. Items 1 and 2 hold on $t$ by the induction hypothesis and at $j$ by the properties of $\xi$.

## D28. `New.Selmer.exists_rootsOfUnity_ellVal_eval_le_add`

Hypotheses: $s_0:\mathbb N$ (explicit); $\rho:\mathbb Q_{\ge0}$ (implicit) with $0<\rho$; $\beta:\mathbb R_{\ge0}$ (explicit); $\varepsilon:\mathbb R_{\ge0}$ (implicit) with $0<\varepsilon$.

Conclusion: there is $h_0:\mathbb N$ such that the following holds for all types $\sigma,\iota$ in `Type` with `Fintype` structures, all $P:\iota\to\bar{\mathbb Z}_\ell[X_\sigma]$ and all $x:\iota\to\sigma\to\bar{\mathbb Z}_\ell$. If
- $|\sigma|\le s_0$,
- $\rho\le\operatorname{ell}(x_{i,j})$ for all $i,j$,
- $\sum_i\operatorname{ell}(P_i(x_i))\le\beta$,

then there exists $\zeta:\sigma\to\bar{\mathbb Z}_\ell$ with:
1. $\zeta_j^{\ell^{h_0}}=1$ for all $j$.
2. $\operatorname{ell}(\zeta_j-1)\le\rho$ for all $j$.
3. For all $i$, $\operatorname{ell}\big(P_i(\zeta-1)\big)\le\operatorname{ell}(P_i(x_i))+\varepsilon$, where $\zeta-1$ is the point $j\mapsto\zeta_j-1$.

Proof:
1. Set $\delta=\min(\varepsilon,1)/(s_0+2)$. Then $0<\delta<1$.
2. D10 with $B=\beta+1$ gives $h_0$ with $\beta+1<\delta\sum_{h\in\text{radiusExponents}_\ell(\rho,h_0)}\frac1{h+1}$.
3. For given $\sigma,\iota,P,x$, we have $|\sigma|\delta\le(s_0+2)\delta=\min(\varepsilon,1)$. Hence $|\sigma|\delta\le\varepsilon$ and $|\sigma|\delta\le1$.
4. Apply D27 with $t=$ all of $\sigma$. Items 1 and 2 follow directly.
5. For item 3, the piecewise point for $t=\sigma$ is $\zeta-1$ itself (`piecewise_univ`). So $\operatorname{ell}(P_i(\zeta-1))\le\operatorname{ell}(P_i(x_i))+|\sigma|\delta\le\operatorname{ell}(P_i(x_i))+\varepsilon$.
