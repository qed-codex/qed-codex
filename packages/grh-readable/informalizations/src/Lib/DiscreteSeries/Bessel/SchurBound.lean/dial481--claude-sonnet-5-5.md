---
module: "src/Lib/DiscreteSeries/Bessel/SchurBound.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ad3ca1260b6b231815567078812c204a842997f4f2607ecf9e46250e77bc1435", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 31, "undecided": 3, "verified": 2, "wrong": 26}
---

# Setting

The module has three parts.

**Part 1** lies in the namespace `New.Filling`, with `Matrix` and `Finset` opened.
- The definition `besselCharMatrix` is made for a commutative ring $A$ in an arbitrary universe, with implicit shape $\mathfrak s$.
- After it, the module fixes $A$ as a type in `Type` (not an arbitrary universe), a shape $\mathfrak s$, a commutative ring structure on $A$, a form $T:\mathfrak s.\mathrm{Form}\,A$, and a star-ring structure on $A$.
- $T.G$ is the unitary group of the Gram matrix $T.\mathrm{splitGram}$. For $u\in T.G$, I write $u$ also for its underlying matrix.
- `besselS` is the subgroup of $T.G$ and `simpleRootSum` is the function defined in the reference material.
- `besselCharMatrix` is noncomputable.

**Part 2** is the section `BesselSchurBound` in namespace `New`. The opened namespaces are `MeasureTheory`, `ContinuousLinearMap`, `InnerProductSpace` and `ENNReal`. The ambient variables are:
- $G$ and $E$, types in arbitrary universes.
- $G$ is a group with a topology, and is a topological group.
- $G$ carries a measure space structure, so there is a canonical measure "volume". $G$ is a Borel space and volume is a Haar measure.
- $E$ is a normed abelian group with a complex inner-product-space structure and is complete, i.e. a complex Hilbert space.
- $F:G\to E$, and $x,z,\psi,c:G\to\mathbb C$, and $d\in\mathbb R$.
- $\nu$ is a measure on $G$ that is s-finite.
- $S\le G$ is a subgroup, and $\rho$ is an s-finite measure on $S$. The action of $S$ on $G$ with measure $\rho$ is assumed to admit a cutoff, and $\rho$ is inversion-invariant.

Lean includes a variable in a declaration only if the statement uses it. For each declaration below I say which assumptions are really in force. Some are removed explicitly.

From the declaration of `convolve_star` onward, the following are added until further notice: volume is right-invariant, $G$ is locally compact, and $G$ is Polish. So volume is a bi-invariant Haar measure.

Conventions:
- The inner product $\langle a,b\rangle$ is conjugate-linear in the first slot and linear in the second. On $\mathbb C$ it gives $\langle a,1\rangle=\overline a$.
- $\|\cdot\|_e$ is the extended norm with values in $[0,\infty]$.
- Unless another measure is named, integrals are against volume on $G$.
- $\mathrm{convolve}(F,x)(y)=\int x(a^{-1})\,F(ya)\,da$, where the scalar $x(a^{-1})$ multiplies the vector $F(ya)$.
- $\mathrm{IsBoundedMeasurable}(F)$ means: $F$ is strongly measurable and $\|F\|$ is bounded by a single constant.
- $\mathrm{IsIdempotentKernel}(\psi)$ means: $\psi$ is continuous and integrable, $\psi(g^{-1})=\overline{\psi(g)}$, $\psi(1)\neq0$, and $\int\psi(z)\psi((zx)^{-1}y)\,dz=\psi(x^{-1})\psi(y)/\psi(1)$.

**Part 3** lies in the namespace `New.IsBesselFunction`, with `MeasureTheory` and `RealPlace` opened. The variables are:
- $\mathfrak s$, a shape.
- $I$, a finite type with decidable equality, in an arbitrary universe.
- $\mathrm{rep}$, a group homomorphism from $U(1)$ (the unitary group of the identity matrix indexed by $\mathfrak s.\kappa$) into the unitary matrices of size $I$ over $\mathbb C$.
- $W:\mathfrak s.G_1\to\mathbb C^I$, with $\mathbb C^I$ the Euclidean space.

---

## D1. `New.Filling.besselCharMatrix`

This is a noncomputable definition with implicit $A$ (in any universe) and implicit $\mathfrak s$, a commutative ring structure on $A$, and an explicit $T:\mathfrak s.\mathrm{Form}\,A$. Its value is a matrix over $A$ indexed by $\mathfrak s.\mathrm{BesselIndex}$ in both directions.

Write $f_b=\mathfrak s.\mathrm{besselFrame}(b)$ for the frame indices. The entry in row $y$ and column $x$ is
$$\sum_{a\in\mathrm{Fin}\,\varrho}\Big(\delta_{x,\mathrm{inl}\,a}\,\delta_{y,f_{a+1}}+\delta_{y,\mathrm{eStar}\,a}\;T.\mathrm{splitGram}(f_{a+1},x)\Big).$$

## D2. `New.Filling.trace_besselCharMatrix_mul`

**Statement.** For every $u\in T.G$,
$$\operatorname{tr}\big(\mathrm{besselCharMatrix}(T)\cdot u\big)=\sigma(u)+\overline{\sigma(u^{-1})},$$
where $\sigma=\mathrm{simpleRootSum}$.

**Proof.**
1. `U.form_mul_inv_eq`, applied to $u^{-1}$, gives $J u=(u^{-1})^{*}J$ with $J=T.\mathrm{splitGram}$.
2. Expand the trace and the matrix product, and exchange the finite sums. The trace becomes
   $$\sum_a\big[u(\mathrm{inl}\,a,f_{a+1})+(Ju)(f_{a+1},\mathrm{eStar}\,a)\big].$$
3. By step 1 and the entry formula for a product, $(Ju)(f_{a+1},\mathrm{eStar}\,a)=\overline{u^{-1}(\mathrm{inl}\,a,f_{a+1})}$.
4. Substituting and splitting the sum gives $\sigma(u)+\overline{\sigma(u^{-1})}$. Here $\mathrm{inl}\,a=f_{\mathrm{castSucc}\,a}$.

## D3. `New.Filling.simpleRootSum_inv`

**Statement.** If $u\in T.G$ and $u\in\mathrm{besselS}$, then $\sigma(u^{-1})=-\sigma(u)$.

**Proof.**
1. Rewrite the goal as $\sigma(u^{-1})+\sigma(u)=0$.
2. Since $u^{-1}$ and $u$ lie in besselS (a subgroup), `simpleRootSum_mul` turns the sum into $\sigma(u^{-1}u)=\sigma(1)$.
3. The identity lies in besselH, so $\sigma(1)=0$ by `simpleRootSum_eq_zero_of_mem_besselH`.

---

## D4. `New.lintegral_enorm_sq`

**Hypotheses in force.** $G$ has a measure space structure and $E$ is a normed group. $\nu$ is any measure on $G$. All group, topology, Haar, inner product, completeness and s-finiteness assumptions are omitted. The hypotheses are that $F$ is $\nu$-integrable and that $F\in L^\infty(\nu)$.

**Conclusion.** $\displaystyle\int^{-}\|F(y)\|_e^2\,d\nu=\mathrm{ofReal}\Big(\int\|F(y)\|^2\,d\nu\Big)$.

**Proof.** The function $\|F\|\cdot\|F\|$ is integrable, being the product of an integrable function and an essentially bounded one. Apply `ofReal_integral_norm_eq_lintegral_enorm` to it, and rewrite squares as products.

## D5. `New.IsIdempotentKernel.integral_inv_mul_translate`

**Hypotheses.** Besides the base assumptions, volume is right-invariant and $G$ is locally compact and Polish. Let $\psi$ be an idempotent kernel and $g,y\in G$.

**Conclusion.** $\displaystyle\int\psi(a^{-1})\,\psi(g\,a\,y)\,da=\frac{\psi(g)}{\psi(1)}\,\psi(y)$.

**Proof.** Substitute $a\mapsto a^{-1}$ (`integral_inv_eq_self`). Then apply the convolution identity of the kernel at the pair $(g^{-1},y)$, after reassociating products.

## D6. `New.convolve_star`

**Hypotheses.** Base assumptions only (no right invariance yet). $\psi$ is an idempotent kernel and $x:G\to\mathbb C$ satisfies $\mathrm{convolve}(\psi,x)=x$.

**Conclusion.** Let $x^\star(y)=\langle x(y^{-1}),1\rangle=\overline{x(y^{-1})}$. Then $\mathrm{convolve}(x^\star,\psi)=x^\star$.

**Proof.**
1. Fix $y$, unfold the convolution, and translate the integration variable by $y^{-1}$ using left invariance.
2. Evaluate the hypothesis at $y^{-1}$ and conjugate under the integral. This gives
   $$\overline{x(y^{-1})}=\int\overline{x(a^{-1})}\;\overline{\psi(y^{-1}a)}\,da.$$
3. Replace $\overline\psi$ via $\psi(g^{-1})=\overline{\psi(g)}$ and commute the factors.

## D7. `New.integrable_convolve`

**Hypotheses.** The full context with right invariance, local compactness and Polishness. $x,z:G\to\mathbb C$ are integrable.

**Conclusion.** $\mathrm{convolve}(x,z)$ is integrable.

**Proof.**
1. For each fixed $k$, right translation preserves volume (`map_mul_right_eq_self`).
2. The function $(k,g)\mapsto z(k^{-1})\,x(g)$ is integrable on the product.
3. `integral_skew_product` then shows that the $k$-integral of this function, composed with the skew map, is integrable in $g$. That integral is the convolution.

## D8. `New.IsBoundedMeasurable.continuous_convolve`

**Hypotheses.** The full context. $F$ is bounded measurable and $x$ is integrable.

**Conclusion.** $\mathrm{convolve}(F,x)$ is continuous.

**Proof.**
1. The map sending $y$ to the $L^1$–$L^\infty$ pairing (for scalar multiplication $\mathbb C\times\mathbb C\to\mathbb C$) of the $y^{-1}$-translate of the $L^1$ class of $x\circ\mathrm{inv}$ with the $L^\infty$ class of $F$ is continuous. This comes from continuity of the translation action.
2. This pairing equals $\mathrm{convolve}(F,x)(y)$:
   - By `lpPairing_eq_integral` and an a.e. identification of representatives, the pairing is $\int x((y^{-1}a)^{-1})F(a)\,da$.
   - Substituting $a\mapsto ya$ by left invariance gives the convolution.
3. Conclude by `Continuous.congr`.

## D9. `New.IsBoundedMeasurable.convolve_right`

**Hypotheses.** The full context. $F$ is bounded measurable and $x$ is integrable.

**Conclusion.** $\mathrm{convolve}(F,x)$ is bounded measurable.

**Proof.**
1. Take a bound $C$ for $\|F\|$.
2. Strong measurability follows from continuity (D8).
3. For every $y$, $\|\mathrm{convolve}(F,x)(y)\|\le\int\|x(a^{-1})\|\,C\,da$. This uses `norm_integral_le_of_norm_le` and the pointwise bound $\|x(a^{-1})F(ya)\|\le\|x(a^{-1})\|\,C$, which uses the norm of a scalar multiple.

## D10. `New.IsBoundedMeasurable.integrable_smul`

**Hypotheses in force.** Right invariance, local compactness, Polishness, the Haar assumption and completeness of $E$ are omitted. $F$ is bounded measurable, $x$ is integrable, and $y\in G$.

**Conclusion.** The function $a\mapsto x(a)\,F(ya)$ is integrable.

**Proof.** The function $a\mapsto F(ya)$ is bounded measurable (`comp` with measurability of left multiplication by $y$), hence in $L^\infty$ (`memLp_top`). Apply `Integrable.smul_of_top_left` to $x$.

## D11. `New.IsBoundedMeasurable.convolve_assoc`

**Hypotheses.** The full context. $F$ is bounded measurable, and $x,z$ are integrable.

**Conclusion.** $\mathrm{convolve}(\mathrm{convolve}(F,x),z)=\mathrm{convolve}(F,\mathrm{convolve}(x,z))$.

**Proof.**
1. Fix $y$. Apply the second assertion of `integral_conv` with $j=\mathrm{id}$, to the functions $z\circ\mathrm{inv}$ and $x\circ\mathrm{inv}$ and the bounded function $a\mapsto F(ya)$. This gives
   $$\int z(b^{-1})\int x(a^{-1})F(yba)\,da\,db=\int\Big(\int z(b^{-1})\,x((b^{-1}a)^{-1})\,db\Big)F(ya)\,da.$$
2. Unfold `convolve` and simplify with associativity so that both sides match.

## D12. `New.IsBoundedMeasurable.identDistrib_norm_translate`

**Hypotheses in force.** The full context, except that completeness of $E$ and s-finiteness of $\nu$ are omitted. In order:
- $\nu=\mathrm{orbitMeasure}(\rho,\mathrm{volume})$.
- $|c(s)|=1$ for all $s\in G$.
- $F$ is bounded measurable.
- $F(sy)=c(s)F(y)$ for all $s\in S$ and $y\in G$.
- $g\in G$.

**Conclusion.** The real functions $y\mapsto\|F(yg)\|$ and $y\mapsto\|F(y)\|$ are identically distributed, with source and target measure both $\nu$ (`IdentDistrib`).

**Proof.**
1. Replace $\nu$ by the orbit measure.
2. Apply `identDistrib_orbitMeasure_mul_right` at $g$ to the function $\|F\|$.
3. Left $S$-invariance of $\|F\|$ follows from the transformation law, the norm of a scalar multiple, $|c|=1$, and $1\cdot r=r$.
4. Measurability of $\|F\|$ comes from strong measurability of $F$.

## D13. `New.IsBoundedMeasurable.integrable_prod_translate`

**Hypotheses in force.** As in D12 except that only completeness of $E$ is omitted. In order: the four hypotheses of D12 (orbit measure, $|c|=1$, bounded measurability, transformation law), then $F$ is $\nu$-integrable and $x$ is integrable.

**Conclusion.** The function $(p_1,p_2)\mapsto x(p_1^{-1})\,F(p_2p_1)$ is integrable for $\mathrm{volume}\times\nu$.

**Proof.**
1. D12 shows that, for each $a$, $\|F(\cdot\,a)\|$ has the same distribution as $\|F\|$ under $\nu$.
2. The function is a.e. strongly measurable, since $x\circ\mathrm{inv}\circ\mathrm{fst}$ is and $(p_1,p_2)\mapsto F(p_2p_1)$ is strongly measurable.
3. Apply `integrable_prod_iff`, which needs two things.
   - For each $a$, the slice $p_2\mapsto x(a^{-1})F(p_2a)$ is $\nu$-integrable. This uses the distribution identity and integrability of $\|F\|$.
   - The function $a\mapsto\int\|x(a^{-1})F(\cdot\,a)\|\,d\nu=\|x(a^{-1})\|\int\|F\|\,d\nu$ is integrable. This uses equality of integrals under identical distribution and integrability of $x\circ\mathrm{inv}$.

## D14. `New.IsBoundedMeasurable.integral_inner_convolve`

**Hypotheses.** The full context. The hypotheses of D13 are in force, together with an implicit bounded measurable $h:G\to E$.

**Conclusion.**
$$\int\langle h(y),\mathrm{convolve}(F,x)(y)\rangle\,d\nu(y)=\int x(a^{-1})\Big(\int\langle h(y),F(ya)\rangle\,d\nu(y)\Big)da.$$

**Proof.**
1. Let $C$ bound $\|h\|$. The function $(a,y)\mapsto\langle h(y),x(a^{-1})F(ya)\rangle$ is integrable on $\mathrm{volume}\times\nu$. It is dominated by $C$ times the norm of the function in D13, and is a.e. strongly measurable.
2. For each $y$, move the inner product inside the $a$-integral. This uses `integral_inner` together with D10.
3. Swap the two integrals with `integral_integral_swap`.
4. Pull out the scalar using `inner_smul_right` and `integral_const_mul`.

## D15. `New.IsBoundedMeasurable.integral_inner_translate`

**Hypotheses.** The full context. In order: the orbit-measure identity, $|c|=1$, $F$ bounded measurable, an implicit real $d$, the transformation law under $S$, $F$ is $\nu$-integrable, $\psi$ is an idempotent kernel, $\psi(1)=d$, $\mathrm{convolve}(F,\psi)=F$, and $a,b\in G$.

**Conclusion.**
$$\int\langle F(ya),F(yb)\rangle\,d\nu(y)=\frac{\psi(a^{-1}b)}{d}\int\|F(y)\|^2\,d\nu(y),$$
where the real integral is cast to $\mathbb C$.

**Proof.** Let $C$ bound $\|F\|$ and set $k(g)=\int\langle F(y),F(yg)\rangle\,d\nu(y)$.
1. **Shift.** $\int\langle F(ys),F(yt)\rangle\,d\nu=k(s^{-1}t)$.
   - The function $y\mapsto\langle F(y),F(ys^{-1}t\,\cdot)\rangle$ is invariant under left translation by $u\in S$. Using the transformation law, the factors $c(u)$ and $\overline{c(u)}$ combine to $|c(u)|^2=1$.
   - Then use the invariance of the integral under right translation by $s$, from `identDistrib_orbitMeasure_mul_right`, together with the orbit-measure hypothesis.
2. **Symmetry.** $k(g^{-1})=\overline{k(g)}$, from the shift identity and conjugate symmetry of the inner product.
3. **Boundedness.** $k$ is strongly measurable (`integral_prod_right`) and bounded by $C\int\|F\|\,d\nu$.
4. **Right identity.** $k(g)=\int\psi(t^{-1})\,k(gt)\,dt$.
   - By the shift and $\mathrm{convolve}(F,\psi)=F$, $k(g)=\int\langle F(yg^{-1}),\mathrm{convolve}(F,\psi)(y)\rangle\,d\nu$.
   - Apply D14 with $h=F(\cdot\,g^{-1})$, then shift again.
5. **Left identity.** $k(g)=\int\psi(t)\,k(t^{-1}g)\,dt$. Apply the right identity to $g^{-1}$, take conjugates, and use symmetry and $\psi(g^{-1})=\overline{\psi(g)}$.
6. **Key step.** $k(g)=\frac{\psi(g)}{d}\,k(1)$.
   - Substitute the right identity into the left to get a double integral.
   - The second part of `integral_conv` (with $j(s)=s^{-1}g$) rewrites it as $\int\big(\int\psi(s)\psi((st)^{-1}g)\,ds\big)k(t)\,dt$.
   - Evaluate the inner integral with the kernel's convolution identity and $\psi(1)=d$.
   - Recognise $\int\psi(t^{-1})k(t)\,dt=k(1)$ from the right identity at $g=1$.
7. Combine the shift and the key step. Finally $k(1)=\int\|F\|^2\,d\nu$, since $\langle v,v\rangle=\|v\|^2$.

## D16. `New.IsBoundedMeasurable.integral_smul_convolve`

**Hypotheses.** The full context. $F$ is bounded measurable, and $x,z$ are integrable.

**Conclusion.** $\displaystyle\int z(g)\,\mathrm{convolve}(F,x)(g)\,dg=\mathrm{convolve}\big(F,\mathrm{convolve}(x,\check z)\big)(1)$, where $\check z(a)=z(a^{-1})$.

**Proof.** Rewrite the right side with D11, applied to $x$ and $\check z$ and used in reverse. Then unfold `convolve`; both sides become the same integral.

## D17. `New.IsBoundedMeasurable.inner_convolve`

**Hypotheses.** The full context. $F$ is bounded measurable, $x$ is integrable, $u\in E$, $g\in G$.

**Conclusion.** $\langle u,\mathrm{convolve}(F,x)(g)\rangle=\int x(a^{-1})\,\langle u,F(ga)\rangle\,da$.

**Proof.** Unfold `convolve`. Move the inner product inside the integral with `integral_inner` (integrability from D10 applied to $x\circ\mathrm{inv}$), then use linearity of the inner product in the second slot.

## D18. `New.continuous_of_inner_eq`

**Hypotheses in force.** Only the group, its topology and the topological-group structure, and the normed space structure on $E$ (with its complex inner product) remain. Everything else is omitted, including the measure space structure and completeness. Let $w:G\to E$ and $k:G\to\mathbb C$ with $k$ continuous, and assume $\langle w(a),w(b)\rangle=k(a^{-1}b)$ for all $a,b$.

**Conclusion.** $w$ is continuous.

**Proof.** Check continuity at each $a$ by showing $\|w(b)-w(a)\|\to0$.
1. Expand the squared norm of the difference. Using the hypothesis and $a^{-1}a=1$, one gets $\|w(b)-w(a)\|=\sqrt{2\,\mathrm{Re}\,k(1)-2\,\mathrm{Re}\,k(b^{-1}a)}$.
2. The right side is continuous in $b$ and vanishes at $b=a$.

## D19. `New.IsIdempotentKernel.integral_mul_conj_translate`

**Hypotheses.** The full context. In order: $x$ integrable, $\psi$ an idempotent kernel, $\psi(1)=d$, $\psi$ bounded measurable, $\mathrm{convolve}(\psi,x)=x$, and $a,b\in G$.

**Conclusion.** $\displaystyle\int x(a^{-1}g)\,\overline{x(b^{-1}g)}\,dg=\frac{\psi(a^{-1}b)}{d}\int\|x(g)\|^2\,dg$, with the real integral cast to $\mathbb C$.

**Proof.**
1. The function $x$ equals $\mathrm{convolve}(\psi,x)$, which is bounded measurable by D9. Fix a bound $C$.
2. The function $y\mapsto\langle x(y^{-1}),1\rangle$ is then bounded measurable.
3. Apply D15 with:
   - $F(y)=\langle x(y^{-1}),1\rangle$.
   - The trivial subgroup (so $\nu=\mathrm{volume}$, by `quotMeasure_bot`).
   - $c=1$.
   - Integrability of $F$ from `hx.comp_inv.inner_const`.
   - The hypothesis $\mathrm{convolve}(F,\psi)=F$ from D6.
4. Change variables $y\mapsto y^{-1}$ with `integral_inv_eq_self`. Simplify inner products of complex conjugates and commute the factors.

## D20. `New.IsIdempotentKernel.isBoundedMeasurable_of_inner_eq`

**Hypotheses in force.** Right invariance, local compactness, the Haar assumption and completeness of $E$ are omitted. Let $\psi$ be an idempotent kernel with $\psi(1)=d$, and let $w:G\to E$ and $q\in\mathbb R$ satisfy
$$\langle w(a),w(b)\rangle=\frac{\psi(a^{-1}b)}{d}\,q\quad\text{for all }a,b.$$

**Conclusion.** $w$ is bounded measurable.

**Proof.**
1. $w$ is continuous by D18, with $k=(\psi/d)\,q$, which is continuous.
2. Taking $a=b$ gives $\|w(a)\|^2=q$. This uses $\psi(1)=d$ and $\psi(1)\ne0$.
3. Hence $\|w(a)\|\le\sqrt q$. Strong measurability follows from continuity.

## D21. `New.IsIdempotentKernel.inner_convolve_eq`

**Hypotheses.** The full context (restoring `[volume.IsHaarMeasure]`, `[volume.IsMulRightInvariant]`, `[LocallyCompactSpace G]`, and `[CompleteSpace E]`, which were omitted only in D20). In order: $x$ integrable, $\psi$ an idempotent kernel, $\psi(1)=d$, $\mathrm{convolve}(\psi,x)=x$, the inner-product hypothesis on $w$ with $q$ from D20, and $a,g\in G$.

**Conclusion.** $\langle w(a),\mathrm{convolve}(w,x)(g)\rangle=\dfrac qd\,x(a^{-1}g)$.

**Proof.**
1. By D17 (with D20 giving boundedness of $w$), the left side is $\int x(t^{-1})\langle w(a),w(gt)\rangle\,dt$.
2. By the hypothesis on $w$, this is $\frac qd\,\mathrm{convolve}(\psi,x)(a^{-1}g)$.
3. This is $\frac qd\,x(a^{-1}g)$ by $\mathrm{convolve}(\psi,x)=x$.

## D22. `New.IsIdempotentKernel.norm_convolve_sq`

**Hypotheses.** The full context, with the same hypotheses as in D21 (without $a,g$).

**Conclusion.** $\|\mathrm{convolve}(w,x)(1)\|^2=\dfrac1d\Big(\int\|x(y)\|^2\,dy\Big)q$.

**Proof.**
1. Pointwise, $x(a^{-1})\langle\mathrm{convolve}(w,x)(1),w(a)\rangle=\frac{\|x(a^{-1})\|^2}{d}\,q$. Use conjugate symmetry, D21 at $g=1$, and $z\bar z=|z|^2$.
2. Prove the identity in $\mathbb C$ and use injectivity of the real-to-complex cast.
3. Write $v=\mathrm{convolve}(w,x)(1)$ and $\|v\|^2=\langle v,v\rangle$. By D17, $\langle v,v\rangle=\int x(a^{-1})\langle v,w(a)\rangle\,da$. By step 1 this is $\int\frac{\|x(a^{-1})\|^2}{d}q\,da$.
4. Finish with `integral_inv_eq_self`.

## D23. `New.IsIdempotentKernel.integrable_inner_convolve`

**Hypotheses.** The full context, with the same hypotheses as in D22, plus an implicit $u\in E$ lying in the complex linear span of the range of $w$.

**Conclusion.** The function $g\mapsto\langle u,\mathrm{convolve}(w,x)(g)\rangle$ is integrable.

**Proof.** Induct on membership in the span.
- **Generator $u=w(a)$.** By D21 the function is $\frac qd\,x(a^{-1}g)$, a left translate of $x$ times a constant (`hx.comp_mul_left`), hence integrable.
- **Zero.** The function is $0$.
- **Sum.** The function splits by additivity of the inner product in the first slot, and each part is integrable.
- **Scalar multiple.** The function is a constant multiple, by conjugate-linearity in the first slot.

## D24. `New.IsIdempotentKernel.integral_inner_convolve_mul`

**Hypotheses.** The full context. In order: $x$ integrable, $\psi$ an idempotent kernel, $\psi(1)=d$, $\psi$ bounded measurable, $\mathrm{convolve}(\psi,x)=x$, the inner-product hypothesis on $w$ with $q$, and $u,u'$ both in the span of the range of $w$.

**Conclusion.**
$$\int\langle u,v(g)\rangle\,\langle v(g),u'\rangle\,dg=\frac{\|v(1)\|^2}{d}\,\langle u,u'\rangle,\qquad v=\mathrm{convolve}(w,x),$$
with the real constant cast to $\mathbb C$.

**Proof.**
1. $v$ is bounded measurable (D20, then D9). Fix a bound $C$.
2. For $u$ in the span and any $u'$, the integrand is integrable. It is the product of an integrable function (D23) and a bounded one.
3. Induct on the spans in both arguments (`span_induction₂`).
   - **Generators $u=w(a)$, $u'=w(b)$.** By D21 and conjugate symmetry the integrand is $(q/d)^2\,x(a^{-1}g)\,\overline{x(b^{-1}g)}$. Integrate using D19, the hypothesis on $w$, and D22. The two sides agree after ring normalisation.
   - **Zero cases.** Both sides vanish.
   - **Additive cases.** Use linearity of the integral, the induction hypotheses and integrability.
   - **Scalar cases.** Pull out the scalar.

## D25. `New.enorm_sq_le_of_forall_mem_inner_sq_le`

**Hypotheses in force.** $E$ is an inner product space (completeness is omitted). Let $H$ be a complex submodule of $E$, $V\in E$, and $B\in[0,\infty]$. Assume $V$ lies in the closure of $H$ and that $\|\langle u,V\rangle\|_e^2\le B\,\|u\|_e^2$ for all $u\in H$.

**Conclusion.** $\|V\|_e^2\le B$.

**Proof.**
1. If $B=\infty$, the claim is trivial.
2. Otherwise the set of $u$ with $\|\langle u,V\rangle\|_e^2\le B\|u\|_e^2$ is closed. This uses continuity of multiplication by the finite constant $B$ and `isClosed_le`. It contains $H$, so it contains $V$ by `closure_minimal`.
3. Since $\|\langle V,V\rangle\|_e=\|V\|_e^2$, this reads $\|V\|_e^4\le B\|V\|_e^2$.
4. If $\|V\|_e^2=0$ the claim is trivial. Otherwise cancel the nonzero finite factor $\|V\|_e^2$ with `ENNReal.mul_le_mul_iff_left`.

## D26. `New.IsIdempotentKernel.enorm_integral_convolve_sq_le`

**Hypotheses.** The full context. In order: $x$ integrable, $\psi$ an idempotent kernel, $\psi(1)=d$, $\psi$ bounded measurable, $\mathrm{convolve}(\psi,x)=x$, the hypothesis $\langle w(a),w(b)\rangle=\frac{\psi(a^{-1}b)}{d}q$, and $z$ integrable.

**Conclusion.**
$$\Big\|\int z(g)\,\mathrm{convolve}(w,x)(g)\,dg\Big\|_e^2\le\mathrm{ofReal}\Big(\frac{\|\mathrm{convolve}(w,x)(1)\|^2}{d}\Big)\int^{-}\|z(y)\|_e^2\,dy.$$

**Proof.** Write $V$ for the vector integral, $B$ for the right-hand side, $H$ for the span of the range of $w$, and $v=\mathrm{convolve}(w,x)$.
1. $w$ is bounded measurable (D20), and so is $v$ (D9).
2. For every $u\in E$, $\langle u,V\rangle=\int z(g)\langle u,v(g)\rangle\,dg$. This uses `integral_inner` with D10 and linearity in the second slot.
3. For $u\in H$, show $\|\langle u,V\rangle\|_e^2\le B\|u\|_e^2$:
   - $\|\langle u,V\rangle\|_e^2\le\big(\int^-\|z(g)\langle u,v(g)\rangle\|_e\big)^2$.
   - Apply `sq_lintegral_le` (Cauchy–Schwarz for lower integrals). This gives a bound by $\int^-\|z\|_e^2$ times $\int^-\|\langle u,v\rangle\|_e^2$.
   - The coefficient function is integrable (D23) and bounded.
   - By D4, $\int^-\|\langle u,v\rangle\|_e^2=\mathrm{ofReal}\int\|\langle u,v\rangle\|^2$.
   - By D24 with $u'=u$, this equals $\mathrm{ofReal}\big(\tfrac{\|v(1)\|^2}{d}\|u\|^2\big)$.
   - Regroup to $B\|u\|_e^2$.
4. $V\in\overline H$.
   - The closure of $H$ is its double orthogonal complement.
   - For $u\perp H$: $\langle u,V\rangle=\int z(g)\langle u,v(g)\rangle\,dg$, and $\langle u,v(g)\rangle=\int x(a^{-1})\langle u,w(ga)\rangle\,da=0$ by D17 and orthogonality to each $w(ga)$.
5. Conclude by D25.

## D27. `New.IsBoundedMeasurable.memLp_two`

**Hypotheses in force.** $G$ has a measure space structure and $E$ is a normed group. All other assumptions are omitted. Let $f:G\to E$ be bounded measurable and $\nu$-integrable.

**Conclusion.** $f\in L^2(\nu)$.

**Proof.** Use `memLp_two_iff_integrable_sq_norm` with strong measurability of $f$. The function $\|f\|^2$ equals $\|f\|\cdot\|f\|$, which is integrable as the product of an integrable function and an essentially bounded one.

## D28. `New.IsIdempotentKernel.apply_one_nonneg`

**Hypotheses in force.** The group, topology and measure space structures remain. The topological-group, right-invariance, local-compactness, Polish, Borel and Haar assumptions are omitted. Let $\psi$ be an idempotent kernel with $\psi(1)=d$.

**Conclusion.** $0\le d$.

**Proof.**
1. `convolution_self` at $y=1$ gives $\psi(1)=\int\psi(z)\psi(z^{-1})\,dz$.
2. By $\psi(z^{-1})=\overline{\psi(z)}$ and $z\bar z=|z|^2$, $(d:\mathbb C)=\int\|\psi(g)\|^2\,dg$ (a real integral cast to $\mathbb C$).
3. By injectivity of the cast, $d$ is the integral of a nonnegative function, hence nonnegative.

## D29. `New.IsBoundedMeasurable.lintegral_sq_convolve_convolve_le`

**Hypotheses.** The full context. In order:
- $\nu=\mathrm{orbitMeasure}(\rho,\mathrm{volume})$.
- $|c(s)|=1$ for all $s$.
- $F$ is bounded measurable.
- An implicit real $d$.
- $F(sy)=c(s)F(y)$ for $s\in S$.
- $F$ is $\nu$-integrable.
- $x$ is integrable.
- $\psi$ is an idempotent kernel.
- $\psi(1)=d$.
- $\mathrm{convolve}(F,\psi)=F$.
- $\psi$ is bounded measurable.
- $\mathrm{convolve}(\psi,x)=x$.
- $z$ is integrable.

**Conclusion.** With $\check z(a)=z(a^{-1})$,
$$\int^-\big\|\mathrm{convolve}(\mathrm{convolve}(F,x),\check z)(y)\big\|_e^2\,d\nu\le\mathrm{ofReal}\Big(\frac1d\int\|x\|^2\Big)\cdot\Big(\mathrm{ofReal}(d^{-1})\int^-\|F\|_e^2\,d\nu\Big)\cdot\int^-\|z\|_e^2 .$$

**Proof.**
1. For each $a$, $y\mapsto F(ya)$ is bounded measurable. It is in $L^2(\nu)$ by D27, with integrability coming from D12.
2. Let $w(a)\in L^2(\nu;E)$ be its class. The $L^2$ inner product is the integral of the pointwise inner products.
3. By D15, $\langle w(a),w(b)\rangle=\frac{\psi(a^{-1}b)}{d}\int\|F\|^2\,d\nu$. So D20, applied with $L^2(\nu;E)$ in place of $E$, shows $w$ is bounded measurable.
4. Put $Z=\mathrm{convolve}(x,\check z)$.
   - $Z$ is integrable (D7).
   - $\mathrm{convolve}(F,Z)$ is bounded measurable (D9) and $\nu$-integrable (D13 and `integral_prod_right`).
   - Let $\Phi$ be its $L^2$ class.
   - Also $d\ge0$ by D28.
5. **Schur-type bound.** Apply D26 to $w$, $x$, $z$.
   - Rewrite the integral as $\mathrm{convolve}(w,Z)(1)$ using D16.
   - Rewrite $\|\mathrm{convolve}(w,x)(1)\|^2$ using D22.
   - This gives $\|\mathrm{convolve}(w,Z)(1)\|_e^2\le\mathrm{ofReal}(\int\|x\|^2/d)\cdot(\mathrm{ofReal}(d^{-1})\,\mathrm{ofReal}\int\|F\|^2d\nu)\cdot\int^-\|z\|_e^2$.
6. **Inner product identity.** $\langle\Phi,\Phi\rangle=\langle\Phi,\mathrm{convolve}(w,Z)(1)\rangle$, by D14 and D17.
7. Hence $\|\Phi\|^2\le\|\Phi\|\,\|\mathrm{convolve}(w,Z)(1)\|$, so $\|\Phi\|\le\|\mathrm{convolve}(w,Z)(1)\|$.
8. Also $\int\|\mathrm{convolve}(F,Z)\|^2\,d\nu=\|\Phi\|^2$.
9. **Final chain.**
   - By D11 the left side equals $\int^-\|\mathrm{convolve}(F,Z)\|_e^2\,d\nu$, which equals $\mathrm{ofReal}(\|\Phi\|^2)$ by D4.
   - This is at most $\|\mathrm{convolve}(w,Z)(1)\|_e^2$.
   - By step 5 this is at most the stated bound, with $\mathrm{ofReal}\int\|F\|^2d\nu$ converted to $\int^-\|F\|_e^2\,d\nu$ by D4, using that $F\in L^\infty$ and is integrable.

## D30. `New.IsBesselFunction.enorm_integral_besselS_mul`

**Hypotheses.** The ambient variables of Part 3. In order:
- $W$ is a Bessel function for $\mathrm{rep}$.
- $s\in\mathfrak s.G_1$ with $s\in\mathrm{besselS}$.
- $\beta:\mathfrak s.G_1\to\mathbb C$.
- $g\in\mathfrak s.G_1$.
- An implicit measure $\mu$ on $\mathfrak s.G_1$.

**Conclusion.**
$$\Big\|\int\beta(y)\,W(sgy)\,d\mu(y)\Big\|_e=\Big\|\int\beta(y)\,W(gy)\,d\mu(y)\Big\|_e.$$

**Proof.**
1. Apply `exists_besselU_mul_toBesselH` to $s\in\mathrm{besselS}$ and the unit $1$ (so $N=1$). This writes $s=u\cdot\mathrm{toBesselH}(h)$ with $u\in\mathrm{besselU}$ and $h\in U(1)$.
2. Let $A$ be the linear isometry of $\mathbb C^I$ induced by the unitary $\mathrm{besselValueRep}(\mathrm{rep})(h)$.
3. For every $y$, $W(u\,\mathrm{toBesselH}(h)\,g\,y)=\mathrm{wave}(\sigma(u))\,A\big(W(gy)\big)$.
   - First use the unipotent transformation law at $u$.
   - Then use the unitary transformation law at $h$ applied to the point $gy$.
   - The embedding of $h$ appearing in that law coincides with $\mathrm{toBesselH}$ at $N=1$.
4. In the integral, $A$ is linear and scalars commute, and `integral_smul` pulls out $\mathrm{wave}(\sigma(u))$. So the left side is $\|\mathrm{wave}(\sigma(u))\cdot\int A(\beta(y)W(gy))\,d\mu\|_e$.
5. Since $|\mathrm{wave}(c)|=1$, the scalar factor does not change the extended norm.
6. Move $A$ outside the integral (`integral_comp_comm`). Then `A.enorm_map` shows that $A$ preserves the extended norm.

## D31. `New.IsBesselFunction.enorm_besselS_mul`

**Hypotheses.** $W$ is a Bessel function for $\mathrm{rep}$, $s\in\mathfrak s.G_1$ with $s\in\mathrm{besselS}$, and $y\in\mathfrak s.G_1$.

**Conclusion.** $\|W(sy)\|_e=\|W(y)\|_e$.

**Proof.** Apply D30 with $\beta\equiv1$, $g=y$, and $\mu$ the Dirac measure at the identity. The integral against a Dirac mass at $1$ evaluates the integrand at $1$, which gives $W(sy)$ on the left and $W(y)$ on the right. Simplifying yields the claim.
