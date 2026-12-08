---
module: "src/Lib/Adelic/AutomorphicForms/RealConvolution.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "112c9511533c446c7070a4b92487348dbd71854011f0e050517e4c07c7d0da28", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 33, "undecided": 26, "verified": 5, "wrong": 2}
---

# Setting

All declarations lie in the namespace `New`. D7 to D31 are in `New.Space`, except that D17 to D20 are stated in `New` with names `New.Space.…` where listed. D32 and D33 are stated with the names `New.Space.…`.

**Opened namespaces.**
- Part 1 (D1–D20): measure theory, finite sets, the L2-operator norm on complex matrices, compactly supported functions, and asymptotics. The norm of a matrix $x_w$ below is the operator norm.
- Part 2 (D21–D31): measure theory, complex conjugation (written $\overline{\,\cdot\,}$), and the inner product $\langle\cdot,\cdot\rangle_{\mathbb C}$.
- Part 3 (D32, D33): measure theory, extended nonnegative reals, and `New`.

**Variables.**
- Part 1: $E$ and $n$ lie in an arbitrary universe. $E$ is a field with `CMType E`, and $n$ is a finite type with decidable equality. Further variables are $s:n\to\mathbb Z^\times$, $V$ a `Space E n s`, $F:G\to\mathbb C$ and $\alpha:G_\infty\to\mathbb C$. Declarations involving `quotMeasure` or `petersson` need $E,n$ in `Type`.
- Part 2: $E,n$ lie in `Type`, not an arbitrary universe. The other data are as above, with $e:G_\infty\to\mathbb C$, $F,F'$ as before, and $B\in\mathbb N$.
- Part 3: $E,n\in$ `Type`, with $V$ and $e:G_\infty\to\mathbb C$.

Only `New.bumpProduct` is declared `noncomputable`.

**Notation.**
- $G_\infty=G_\infty(E,s)=\prod_{w}\mathrm{USign}(s)$, over the infinite places $w$ of $E$.
- $G=G_\infty\times G_f$.
- Integrals over $G_\infty$ use `volume`.
- $\mathrm{realConv}(k,F)(g)=\int_{G_\infty}k(x)F(g\cdot(x,1))\,dx$.
- "$F$ has level $K$" means $F(g(1,k))=F(g)$ for all $k\in K$ and $g\in G$.
- "$F$ is left $\Gamma$-invariant" means $F(\gamma g)=F(g)$ for $\gamma\in V.\Gamma$.

---

## D1. `New.bumpProduct`

**Input.** An explicit family $\alpha=(\alpha_w)_w$. Each $\alpha_w$ is a smooth compactly supported function on $\mathrm{USign}(s)$, an element of `DiscreteSeries.Bumps s`.

**Output.** A compactly supported continuous function $G_\infty\to\mathbb C$, namely
$$x\mapsto\prod_w \alpha_w(x_w^{-1}).$$

- Continuity holds because the product is finite and each factor is continuous.
- The support lies in the product over $w$ of the sets $(\operatorname{supp}\alpha_w)^{-1}$. That product is compact. Outside it some factor vanishes.

---

## D2. `New.le_prod_opNorm`

**Hypotheses.** $n$ is nonempty, and $g\in G_\infty$.

**Conclusion.** Two statements:
- $1\le\prod_w\|g_w\|$;
- for each place $w$, $\|g_w\|\le\prod_v\|g_v\|$.

**Proof.**
1. Each $\|g_v\|\ge1$, by `U.one_le_norm`.
2. A finite product of numbers $\ge1$ is $\ge1$.
3. For the second claim, factor the product as $\|g_w\|$ times the product over the other places. The latter is $\ge1$.

---

## D3. `New.IsCuspKernel` (a `Prop` structure)

**Parameters (explicit).** $B\in\mathbb N$ and $e:G_\infty\to\mathbb C$.

**It extends** `IsIdempotentKernel e`: $e$ is continuous and integrable, $e(g^{-1})=\overline{e(g)}$, $e(1)\ne0$, and $\int e(z)\,e((zx)^{-1}y)\,dz=\frac{e(x^{-1})}{e(1)}e(y)$.

**Further fields, in order.**
1. `integrable_moment`: $x\mapsto\|e(x)\|\,\big(\prod_w\|x_w\|\big)^{B+1}$ is integrable.
2. `exists_bump`: there is a compactly supported continuous $\alpha:G_\infty\to\mathbb C$ such that $\int\alpha(x)\,e(x^{-1}y)\,dx=e(y)$ for all $y$.
3. `decay`: there is a real $C$ with $\|e(x)\|\big(\prod_w\|x_w\|\big)^{B}\le C$ for all $x$.

---

## D4. `New.IsCuspKernel.star`

**Statement.** If $e$ is a cusp kernel of exponent $B$, then so is its pointwise conjugate $\bar e$.

**Proof.** The fields are checked one by one.
- Continuity and integrability are preserved by conjugation. Integrability uses that conjugation is a real-linear isometry.
- The inversion rule and $\bar e(1)\ne0$ follow directly from those for $e$.
- The convolution identity is the conjugate of the one for $e$, with conjugation moved inside the integral.
- The moment and decay conditions are unchanged, since $\|\bar e\|=\|e\|$.
- For the bump, use the conjugate $\bar\alpha$ of the bump $\alpha$ for $e$, and conjugate the bump identity.

---

## D5. `New.isIdempotentKernel_typeKernel`

**Hypotheses.**
- $n$ is nonempty.
- $l:\{\text{infinite places}\}\to n\to\mathbb Z$.
- $B\in\mathbb N$ (implicit).
- For every $w$, the parameter $l_w$, viewed for the signs $s$, has a large gap $B$.

**Conclusion.** The function $x\mapsto\prod_w \mathrm{dsKernel}_{l_w}(x_w)$ (`typeKernel l s`) is an idempotent kernel on $G_\infty$.

**Proof.** For each $w$, `HasLargeGap.isIdempotentKernel_dsKernel` says $\mathrm{dsKernel}_{l_w}$ is an idempotent kernel on $\mathrm{USign}(s)$.
- Continuity: a finite product of continuous maps.
- Integrability: a finite product of integrable functions on a product space.
- Inversion rule: componentwise, since conjugation commutes with finite products.
- Nonvanishing at 1: a finite product of nonzero numbers.
- Convolution identity: the integral over the product space factors as a product of integrals (`integral_fintype_prod_volume_eq_prod`). Then use the componentwise identity and combine the products of products and quotients.

---

## D6. `New.isCuspKernel_typeKernel`

**Hypotheses.** Same as D5.

**Conclusion.** `typeKernel l s` is a cusp kernel of exponent $B$.

**Proof.** Write $e_w=\mathrm{dsKernel}_{l_w}$.
- **Idempotent part.** D5.
- **Moment.**
  1. Each $g\mapsto e_w(g)\|g\|^{B+1}$ is integrable, by `HasLargeGap.integrable_dsKernel_mul_norm_pow` with exponent $B+1$.
  2. Their finite product over $w$ is integrable.
  3. Take norms to get the moment condition.
- **Bump.**
  1. For each $w$, `HasLargeGap.exists_bump_conv_dsKernel` gives a bump $\alpha_w$ with $\int\alpha_w(x^{-1})e_w(x^{-1}g)\,dx=e_w(g)$.
  2. Use `bumpProduct` (D1) of the family. Splitting the integrand as a product over places and applying the product formula for integrals gives the bump identity for the product kernel.
- **Decay.**
  1. For each place and each $g$, $\|\mathrm{dsCoeff}(g)\|\,\|g\|^B\le2^B$. This uses `DiscreteSeries.norm_dsCoeff_le_pow` with $c=B$, which is allowed since $B$ is at most the gap threshold, and $\|g\|\ge1$ (`U.one_le_norm`).
  2. Hence $\|e_w(g)\|\,\|g\|^B\le|\mathrm{formalDegree}|\,2^B$.
  3. Multiply over places. This gives the decay bound with constant $\prod_w|\mathrm{formalDegree}(l_w)|\,2^B$.

---

## D7. `New.Space.formRep_apply` (simp lemma)

For $k\in G_f$, a form $y\in V.\mathrm{Form}(\alpha)$ and $g\in G$: the form $\mathrm{formRep}(k)\,y$ evaluated at $g$ equals $y(g\cdot(1,k))$. The proof is by definition, since `formRep` is right translation by $(1,k)$.

---

## D8. `New.Space.mem_levelSpace_formRep_iff`

**Hypotheses.** $J$ is a subgroup of $G_f$, and $y$ is a form in $V.\mathrm{Form}(\alpha)$.

**Statement.** $y$ lies in the level space of `formRep` for $J$ (trivial character) if and only if $y$ has level $J$.

**Proof.** For each $k$, $\mathrm{formRep}(k)y=y$ holds iff $y(g(1,k))=y(g)$ for all $g$. This is subtype extensionality plus function extensionality. The statement follows.

---

## D9. `New.hasLevel_realConv`

**Hypotheses.** $K$ is an open subgroup of $G_f$, and $F$ has level $K$.

**Conclusion.** $\mathrm{realConv}(\alpha,F)$ has level $K$.

**Proof.**
1. For $k\in K$, the elements $(1,k)$ and $(x,1)$ commute in $G$.
2. So $F(g(1,k)(x,1))=F(g(x,1)(1,k))=F(g(x,1))$.
3. Insert this in the integral defining `realConv`.

---

## D10. `New.norm_realConv_mul_sub_le`

**Hypotheses, in order.**
- $F$ is bounded measurable.
- $\alpha$ is integrable.
- $g\in G$ and $u\in G_\infty$.
- $C\ge0$.
- For every $x$ with $\alpha(u^{-1}x)\ne\alpha(x)$, $\|F(g(x,1))\|\le C$.

**Conclusion.**
$$\big\|\mathrm{realConv}(\alpha,F)(g(u,1))-\mathrm{realConv}(\alpha,F)(g)\big\|\le\Big(\int\|\alpha(u^{-1}x)-\alpha(x)\|\,dx\Big)\,C.$$

**Proof.**
1. For integrable $\beta$, the function $x\mapsto\beta(x)F(g(x,1))$ is integrable, by `IsBoundedMeasurable.integrable_mul_comp`.
2. Left invariance of Haar measure shows that $\mathrm{realConv}(\alpha,F)(g(u,1))=\int\alpha(u^{-1}x)F(g(x,1))\,dx$.
3. So the difference equals $\int(\alpha(u^{-1}x)-\alpha(x))F(g(x,1))\,dx$.
4. Pointwise, the integrand has norm at most $\|\alpha(u^{-1}x)-\alpha(x)\|\,C$. It is zero if the two values of $\alpha$ agree, and otherwise the hypothesis applies.
5. Conclude with the norm-of-integral estimate.

---

## D11. `New.tendsto_integral_norm_translate_sub`

**Hypothesis.** $\alpha$ is integrable.

**Conclusion.** As $u\to1$ in $G_\infty$, $\int\|\alpha(u^{-1}x)-\alpha(x)\|\,dx\to0$.

**Proof.**
1. Haar measure on $G_\infty$ is left invariant.
2. The map $u\mapsto T(u)$, sending $u$ to the translate of the $L^1$-class of $\alpha$ by $u^{-1}$ (via the domain-multiplicative action), is continuous. This is continuity of that action on $L^p$.
3. $\|T(u)-T(1)\|$ equals the integral in question.
4. Continuity of $T$ at $1$ gives the limit.

---

## D12. `New.eventually_norm_realConv_sub_le`

**Hypotheses.** $K$ is an open subgroup of $G_f$, $\alpha$ is integrable, and $\varepsilon>0$.

**Conclusion.** For $z$ in a neighbourhood of $1$ in $G$, the following holds for every function $F$ on $G$ and every real $C$. Suppose $F$ is bounded measurable and has level $K$. Suppose also that for every $g$ and every $x$ with $\alpha(z_1^{-1}x)\ne\alpha(x)$ we have $\|F(g(x,1))\|\le C$. Then for every $g$,
$$\|\mathrm{realConv}(\alpha,F)(gz)-\mathrm{realConv}(\alpha,F)(g)\|\le\varepsilon\|C\|.$$

**Proof.**
1. By D11, $\int\|\alpha(u^{-1}x)-\alpha(x)\|<\varepsilon$ for $u$ near $1$. Also $K$ is a neighbourhood of $1$, so $z_2\in K$ for $z$ near $1$.
2. For $z=(u,a)$, write $g(u,a)=g(u,1)(1,a)$.
3. By D9, the factor $(1,a)$ can be dropped.
4. Apply D10 with constant $\|C\|$, using $C\le\|C\|$.
5. The integral factor is less than $\varepsilon$.

---

## D13. `New.integral_mul_realConv`

**Hypotheses, in order.**
- $F$ is bounded measurable, $\alpha$ is integrable.
- $Z$ is a measurable space with an s-finite measure $\nu$.
- $c:Z\to\mathbb C$ is $\nu$-integrable.
- $j:Z\to G$ is measurable (default discharged by `fun_prop`).

**Conclusion.**
$$\int_Z c(z)\,\mathrm{realConv}(\alpha,F)(j(z))\,d\nu=\int_{G_\infty}\alpha(x)\int_Z c(z)\,F(j(z)(x,1))\,d\nu\,dx.$$

**Proof.**
1. Unfold `realConv` and move constants into the integrals.
2. Swap the order of integration, using integrability on the product of $Z$ with $G_\infty$.
3. That integrability comes from `IsBoundedMeasurable.integrable_mul_comp`, applied to the integrable function $(z,x)\mapsto c(z)\alpha(x)$.

---

## D14. `New.realConv_realConv`

**Hypotheses.** $F$ bounded measurable, $\alpha$ integrable, $p:G_\infty\to\mathbb C$ integrable, $a\in G_\infty$.

**Conclusion.** An equality of functions on $G$:
$$\mathrm{realConv}\Big(\alpha,\ g\mapsto\mathrm{realConv}(p,F)(g(a,1))\Big)=\mathrm{realConv}\Big(y\mapsto\int\alpha(x)\,p((xa)^{-1}y)\,dx,\ F\Big).$$

**Proof.**
1. Evaluate at an arbitrary point $(g,k)$.
2. Apply `integral_smul_integral_eq_integral_conv_smul` with $j(x)=xa$ and the function $y\mapsto F(gy,k)$. This function is bounded measurable, as the composite of $F$ with a measurable map.
3. Simplify using the product structure of $G$.

---

## D15. `New.IsCuspKernel.exists_realConv_realConv_eq`

**Hypothesis.** $e$ is a cusp kernel of exponent $B$.

**Conclusion.** There is a compactly supported continuous $\alpha$ such that
- $\int\alpha(x)\,e(x^{-1}y)\,dx=e(y)$ for all $y$;
- for every bounded measurable $F$, $\mathrm{realConv}(\alpha,\mathrm{realConv}(e,F))=\mathrm{realConv}(e,F)$.

**Proof.**
1. Take $\alpha$ from the `exists_bump` field.
2. For the second property, apply D14 with $p=e$ and $a=1$. Here $\alpha$ is integrable, being compactly supported and continuous.
3. The inner integral collapses to $e$ by the bump identity.

---

## D16. `New.IsIdempotentKernel.realConv_translate_realConv`

**Hypotheses.** $\alpha$ is an idempotent kernel, $F$ is bounded measurable, $x\in G_\infty$, $g\in G$.

**Conclusion.**
$$\mathrm{realConv}\Big(\alpha,\ g'\mapsto\mathrm{realConv}(\alpha,F)(g'(x,1))\Big)(g)=\frac{\overline{\alpha(x)}}{\alpha(1)}\,\mathrm{realConv}(\alpha,F)(g).$$

**Proof.**
1. Apply D14 with $p=\alpha$ and $a=x$.
2. The convolution identity turns the inner integral into $\frac{\alpha(x^{-1})}{\alpha(1)}\alpha(y)$.
3. Pull the constant out of `realConv`.
4. Replace $\alpha(x^{-1})$ by $\overline{\alpha(x)}$.

---

## D17. `New.Space.petersson_realConv_right`

**Hypotheses.** $F$ bounded measurable, $\alpha$ integrable, $F'$ bounded measurable.

**Conclusion.**
$$\langle F',\mathrm{realConv}(\alpha,F)\rangle_V=\int\alpha(x)\,\big\langle F',\ g\mapsto F(g(x,1))\big\rangle_V\,dx,$$
where $\langle\cdot,\cdot\rangle_V$ is `V.petersson`.

**Proof.**
1. $\overline{F'}$ is integrable for `V.quotMeasure`, because it is bounded and that measure is finite.
2. Apply D13 with $Z=G$, $\nu=$ `V.quotMeasure`, $c=\overline{F'}$ and $j=\mathrm{id}$.

---

## D18. `New.continuous_realConv`

**Hypotheses.** $K$ an open subgroup of $G_f$, $F$ bounded measurable of level $K$, $\alpha$ integrable.

**Conclusion.** $\mathrm{realConv}(\alpha,F)$ is continuous.

**Proof.**
1. Let $C$ bound $\|F\|$, and fix $g$.
2. By D12, $z\mapsto\mathrm{realConv}(\alpha,F)(gz)-\mathrm{realConv}(\alpha,F)(g)$ is $o(1)$ as $z\to1$. For each $\varepsilon$, D12 applies because $\|F(g(x,1))\|\le C$ everywhere.
3. Transport by left translation by $g$, which carries neighbourhoods of $1$ to neighbourhoods of $g$. This gives continuity at $g$.

---

## D19. `New.Space.isAutomorphic_realConv`

**Hypotheses.** $K$ an open subgroup of $G_f$, $F$ bounded measurable, left $\Gamma$-invariant, of level $K$, and $\alpha$ integrable.

**Conclusion.** $\mathrm{realConv}(\alpha,F)$ is automorphic for $V$ and bounded measurable.

**Proof.**
1. **Bound.** $\|\mathrm{realConv}(\alpha,F)(g)\|\le\int\|\alpha(x)\|\,C\,dx$.
2. **Left $\Gamma$-invariance.** For $\gamma\in\Gamma$, write $\gamma g(x,1)=\gamma(g(x,1))$ and use invariance of $F$.
3. **Continuity.** D18.
4. **Level.** D9, with level $K$.
5. **Bounded measurable.** A bounded continuous function is bounded measurable (`IsBoundedMeasurable.of_continuous`).

---

## D20. `New.Space.exists_form_eq_realConv`

**Hypotheses.** $K$ an open subgroup of $G_f$, $F$ bounded measurable, left $\Gamma$-invariant, of level $K$, and $\alpha$ an idempotent kernel.

**Conclusion.** There is an element $y$ of the level space of `V.formRep α` for $K$ whose underlying function is $\mathrm{realConv}(\alpha,F)$.

**Proof.**
1. D19, with integrability of $\alpha$, gives automorphy and boundedness of $\mathrm{realConv}(\alpha,F)$.
2. Show $\mathrm{realConv}(\alpha,\mathrm{realConv}(\alpha,F))=\mathrm{realConv}(\alpha,F)$. Apply D14 with $p=\alpha$ and $a=1$, then use `IsIdempotentKernel.convolution_self` to collapse the inner integral.
3. These three facts give that $\mathrm{realConv}(\alpha,F)$ is a form of type $\alpha$.
4. Membership in the level space follows from D8 and D9.

---

## D21. `New.Space.integral_comp_mul_right`

**Hypotheses.** $x\in G$, $F$ left $\Gamma$-invariant, and $F$ continuous (autoparam `fun_prop`).

**Conclusion.** With respect to `V.quotMeasure`:
- $\int F(gx)\,dg=\int F(g)\,dg$;
- $g\mapsto F(gx)$ is integrable iff $F$ is.

**Proof.** By `identDistrib_orbitMeasure_mul_right`, the functions $g\mapsto F(gx)$ and $F$ are identically distributed under `V.quotMeasure`, using $\Gamma$-invariance of $F$. Equality of integrals and the integrability equivalence follow.

---

## D22. `New.Space.inner_eq_petersson`

For $y,y'\in V.\mathrm{Form}(e)$, $\langle y,y'\rangle_{\mathbb C}$ equals `V.petersson y y'`. This holds by definition.

---

## D23. `New.Space.IsAutomorphic.petersson_comp_mul_right`

**Hypotheses.** $F,F'$ automorphic, $x\in G$.

**Conclusion.** $\langle F(\cdot\,x),F'\rangle_V=\langle F,F'(\cdot\,x^{-1})\rangle_V$.

**Proof.**
1. $H(g)=\overline{F(g)}F'(gx^{-1})$ is left $\Gamma$-invariant, since both $F$ and $F'$ are.
2. $H$ is continuous.
3. $H(gx)=\overline{F(gx)}F'(g)$.
4. D21 applied to $H$ and $x$ gives the equality.

---

## D24. `New.Space.inner_formRep`

**Statement.** For $k\in G_f$ and forms $y,y'$ of type $e$, $\langle\mathrm{formRep}(k)y,\mathrm{formRep}(k)y'\rangle=\langle y,y'\rangle$.

**Proof.**
1. Unfold both sides as Petersson products of right translates by $(1,k)$.
2. Apply D23 to $y$ and to the translate of $y'$ by $(1,k)$. The latter is again automorphic, by `IsForm.comp_mul_right`, and the shift is $(1,k)$.
3. The translate by $(1,k)^{-1}$ cancels the translate by $(1,k)$.

---

## D25. `New.Space.conj_petersson` (simp lemma)

$\overline{\langle F,F'\rangle_V}=\langle F',F\rangle_V$. The proof unfolds the definition, commutes the product, and moves conjugation inside the integral.

---

## D26. `New.Space.petersson_realConv_comm`

**Hypotheses.** $e$ an idempotent kernel, $F$ and $F'$ both automorphic and bounded measurable.

**Conclusion.** $\langle F,\mathrm{realConv}(e,F')\rangle_V=\langle\mathrm{realConv}(e,F),F'\rangle_V$.

**Proof.** A chain of equalities.
1. By D17, the left side is $\int e(y)\,\langle F,F'(\cdot(y,1))\rangle\,dy$.
2. Move the translate to the other argument by D23, replacing $y$ by $y^{-1}$.
3. Write this as the conjugate of $\int e(y^{-1})\langle F',F(\cdot(y^{-1},1))\rangle\,dy$. This uses $e(y^{-1})=\overline{e(y)}$, moving conjugation through the integral, and D25.
4. Change variables $y\mapsto y^{-1}$, which preserves Haar measure.
5. Recognise the result, via D17 and D25, as $\langle\mathrm{realConv}(e,F),F'\rangle_V$.

---

## D27. `New.Space.IsForm.petersson_realConv`

**Hypotheses.** $e$ an idempotent kernel, $F$ a form of type $e$, and $T$ automorphic and bounded measurable.

**Conclusion.** $\langle F,\mathrm{realConv}(e,T)\rangle_V=\langle F,T\rangle_V$.

**Proof.**
1. Apply D26. $F$ is automorphic and bounded measurable, the latter by `IsForm.isBoundedMeasurable`.
2. Replace $\mathrm{realConv}(e,F)$ by $F$, using the form's fixed-point property and integrability of $e$.

---

## D28. `New.Space.IsForm.conj`

**Statement.** If $F$ is a form of type $e$, then $\bar F$ is a form of type $\bar e$.

**Proof.**
- Automorphy: `IsAutomorphic.conj`.
- Boundedness: norms are unchanged by conjugation.
- Fixed-point property:
  1. If $\bar e$ is integrable, so is $e$.
  2. Then $\mathrm{realConv}(e,F)=F$.
  3. Conjugating pointwise, with conjugation moved inside the integral, gives $\mathrm{realConv}(\bar e,\bar F)=\bar F$.

---

## D29. `New.Space.IsForm.realConv_translate`

**Hypotheses.** $e$ a cusp kernel of exponent $B$, $F$ a form of type $e$, $x\in G_\infty$, $g\in G$.

**Conclusion.**
$$\int e(z)\,F(g(z,1)(x,1))\,dz=\frac{\overline{e(x)}}{e(1)}F(g).$$

**Proof.**
1. $\mathrm{realConv}(e,F)=F$, since $e$ is integrable.
2. So the left side is $\mathrm{realConv}\big(e,\ g'\mapsto\mathrm{realConv}(e,F)(g'(x,1))\big)(g)$.
3. D16, applied to the idempotent kernel underlying $e$ and to $F$, turns this into $\frac{\overline{e(x)}}{e(1)}\mathrm{realConv}(e,F)(g)$.
4. Use $\mathrm{realConv}(e,F)=F$ again.

---

## D30. `New.Space.IsForm.petersson_real_translate`

**Hypotheses.** $e$ a cusp kernel, $F,F'$ forms of type $e$, $x\in G_\infty$.

**Conclusion.**
$$\langle F,\,F'(\cdot\,(x,1))\rangle_V=\frac{\overline{e(x)}}{e(1)}\langle F,F'\rangle_V.$$

**Proof.**
1. By D29, $\mathrm{realConv}\big(e,F'(\cdot(x,1))\big)=\frac{\overline{e(x)}}{e(1)}F'$.
2. The translate of $F'$ is automorphic and bounded measurable.
3. By D27 applied to $F$ with $T$ equal to this translate, the left side equals $\langle F,\mathrm{realConv}(e,T)\rangle_V$.
4. Substitute step 1.
5. Pull the constant out of the integral.

---

## D31. `New.Space.IsForm.petersson_realConv_realConv`

**Hypotheses.** $e$ a cusp kernel, $F,F'$ forms of type $e$, and $\alpha,\beta$ integrable.

**Conclusion.**
$$\langle\mathrm{realConv}(\alpha,F),\mathrm{realConv}(\beta,F')\rangle_V=\Big(\iint\overline{\alpha(x)}\,\beta(y)\,\frac{\overline{e(x^{-1}y)}}{e(1)}\,dy\,dx\Big)\langle F,F'\rangle_V.$$

**Proof.**
1. Choose a level $K$ for $F'$ (from `exists_level`). By D19, $\mathrm{realConv}(\beta,F')$ is bounded measurable.
2. **Translates.** For all $x,y$, $\langle F(\cdot(x,1)),F'(\cdot(y,1))\rangle_V=\frac{\overline{e(x^{-1}y)}}{e(1)}\langle F,F'\rangle_V$. This follows by moving one translate across with D23 and then applying D30.
3. **Inner integral.** By D17 and step 2, $\langle F(\cdot(x,1)),\mathrm{realConv}(\beta,F')\rangle_V=\int\beta(y)\,\frac{\overline{e(x^{-1}y)}}{e(1)}\langle F,F'\rangle_V\,dy$.
4. **Outer step.**
   - By D25, the left side is the conjugate of $\langle\mathrm{realConv}(\beta,F'),\mathrm{realConv}(\alpha,F)\rangle_V$.
   - By D17, this is the conjugate of an integral over $x$.
   - Move the conjugation inside the integral.
5. Insert step 3 and pull the constants out of the integrals.

---

## D32. `New.Space.exists_form_eq_tsum_of_fixesLeft`

**Hypotheses, in order.**
- $e$ is an idempotent kernel.
- $K$ is an open subgroup of $G_f$.
- $\iota$ is a countable index type, in any universe.
- $(W_i)_{i\in\iota}$ are functions $G\to\mathbb C$, each measurable.
- The sum $\sum_i W_i$ (a pointwise `tsum`) is left $\Gamma$-invariant.
- $\sum_iW_i$ has level $K$.
- $M\in[0,\infty]$ with $M\ne\infty$.
- For every $g$, $\sum_i\|W_i(g)\|_e\le M$ (extended norms).

**Conclusion.** There is an element $y$ of the level space of `V.formRep e` for $K$ whose underlying function is $g\mapsto\sum_i\mathrm{realConv}(e,W_i)(g)$.

**Proof.**
1. **Bound.** $\|\sum_iW_i(g)\|\le M.\mathrm{toReal}$, since the norm of a sum is at most the sum of the norms.
2. **Termwise convolution.** Show $\sum_i\mathrm{realConv}(e,W_i)(g)=\mathrm{realConv}\big(e,\sum_iW_i\big)(g)$.
   - Unfold `realConv` and move the factor $e(x)$ inside the sum.
   - Apply `hasSum_integral_of_lintegral_tsum_lt_top`. Its finiteness hypothesis holds because the relevant lintegral is at most $\int\|e(x)\|_e\,M$. That is finite, since $e$ is integrable and $M\ne\infty$.
3. **Conclusion.** Apply D20 to the function $\sum_iW_i$. It is measurable by `hW_meas`, bounded by step 1, left $\Gamma$-invariant and of level $K$.

---

## D33. `New.Space.exists_form_eq_tsum`

**Hypotheses, in order.**
- $e$ is an idempotent kernel.
- $K$ is an open subgroup of $G_f$.
- $\iota$ is countable, and $(W_i)$ are measurable functions $G\to\mathbb C$.
- $c:G\to\mathbb C$ has level $K$.
- For every $g$, $\sum_{\gamma\in V.\Gamma}c(\gamma g)=\sum_iW_i(g)$.
- $M\ne\infty$.
- For every $g$, $\sum_i\|W_i(g)\|_e\le M$.

**Conclusion.** The same as D32.

**Proof.**
1. **Left invariance.**
   - For $\gamma\in\Gamma$, rewrite $\sum_iW_i(\gamma g)$ through the hypothesis on $c$ and associativity.
   - Reindex the sum over $V.\Gamma$ by the bijection $\delta\mapsto\delta\gamma$ (right multiplication).
   - This gives that $\sum_iW_i$ is left $\Gamma$-invariant.
2. **Level.** Using the hypothesis on $c$ and associativity, level $K$ of $c$ gives that $\sum_iW_i$ has level $K$.
3. Apply D32.
