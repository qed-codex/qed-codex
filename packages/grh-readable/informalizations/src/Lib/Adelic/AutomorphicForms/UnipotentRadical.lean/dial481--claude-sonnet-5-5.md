---
module: "src/Lib/Adelic/AutomorphicForms/UnipotentRadical.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "d9712aad524c0459c3b1a820b2c81a3121cf79b642ef81c4360e7512cd9016e4", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 26, "undecided": 17, "verified": 1, "wrong": 8}
---

# Setting

The module has two parts. The first is a section "Cuspidal" inside namespace `New`, containing D1–D14. The second is a section "UnipotentReduction" inside namespace `New.Reduction`, containing D15–D26.

**Opened namespaces.**
- First part: `Subgroup`, `MeasureTheory`, `Matrix`, `Real`, `Set`, `Norms.L2Operator`, `Metric`, `NumberField`.
- Second part: `RightActions`, `RingHom`, `Matrix`, `Norms.L2Operator`, `Subgroup`.

**Notation.**
- The scoped notation of `Norms.L2Operator` makes the norm of a complex matrix the operator ($\ell^2$) norm.
- $M^{\mathsf H}$ is the conjugate transpose.
- $\log$ is the real logarithm.
- $\mathrm{Dil}(A)$ abbreviates `dilationGroup A`. It is a subgroup of $U(J)\times R^\times$ for the unitary group $U(J)$ of the ambient form $J$, which is read off from the type of the unitary group involved.

**Universes.**
- D1–D6 and the whole `Reduction` part use `Type*`, i.e. arbitrary universes.
- In the "Height" section, in D10 and in namespace `Space` (D11–D14), the index types $E$ and $n$ lie in `Type` (not an arbitrary universe).

**Variables.**
- D1 has its own binders. D2 and D3 carry their own binders as well.
- Section "Radical", from D4 on: $E,n$ types in `Type*`, $s:n\to\mathbb Z^\times$, $E$ a field with a `CMType E` structure, $n$ a finite type with decidable equality, and an implicit matrix $a\in M_n(\mathbb A_E)$.
- Section "Height" (D7–D9): $n$ a finite type in `Type` with decidable equality, $s:n\to\mathbb Z^\times$, and an implicit $A\in M_n(\mathbb C)$.
- Namespace `Space` (D11–D14): $E,n$ in `Type`, `CMType E`, $n$ finite with decidable equality, and `Nonempty n`.
  - The `Nonempty n` assumption is omitted for D12 and D13.
  - An explicit space $W$ of type `Space E n s`.
  - Implicit $F:G(E,s)\to\mathbb C$, $B\in\mathbb N$, $e:\mathrm{GInf}(E,s)\to\mathbb C$, $a\in M_n(\mathbb A_E)$, $g\in G(E,s)$, $C\in\mathbb R$.
- Namespace `New.Reduction`: $n,R$ in `Type*`, $n$ finite with decidable equality, $R$ a commutative ring with a star-ring structure, and implicit matrices $J,a,y,e\in M_n(R)$.
  - Later in `Reduction`: $E$ a field in `Type*` with `CMType E`, then implicit $r,t\in\mathbb R$ and $a,b\in M_n(\mathbb A_E)$ (rebinding $a$).

**Other conventions.**
- `unipotentRadical` and `radicalElem` are noncomputable definitions. `IsIntBounded` is a `Prop`-valued definition.
- `radicalElem` is registered as a scoped simp lemma, so it unfolds under simp in `New.Reduction`.
- "haar" denotes the Haar measure on a locally compact group, used here for closed subgroups of $G(E,s)$.
- `quotMeasure` is `Subgroup.quotMeasure`.

---

## D1. `New.mk_one_mem_dilationGroup_iff`

**Statement.** Let $n,m,R$ be types, with $n$ finite with decidable equality and $R$ a commutative star ring. Let $J\in M_n(R)$, $A\in M_{n\times m}(R)$ and $x\in U(J)$, all implicit. Write $x$ also for its matrix. Then $(x,1)\in\mathrm{Dil}(A)$ if and only if both of the following hold.
- $xA=A$.
- For all $v,w\in M_n(R)$: if $A^{\mathsf H}Jv=0$ and $A^{\mathsf H}Jw=0$, then $w^{\mathsf H}J(xv)=w^{\mathsf H}Jv$.

**Proof.** Unfold membership in the dilation group. The first defining condition for the pair $(x,1)$ is $xA=1\cdot A$, where $1\in R^\times$ acts as a scalar. The scalar action of $1$ is trivial, so this is $xA=A$. The second condition is literally the stated one. The two conditions are combined by rewriting the left conjunct only.

---

## D2. `New.unipotentRadical`

**Definition (noncomputable).** Parameters: types $E,n$ in `Type*`, $E$ a field with `CMType E`, $n$ finite with decidable equality. Explicit arguments are $s:n\to\mathbb Z^\times$ and $a\in M_n(\mathbb A_E)$. The value is a subgroup of $G(E,s)$.

It is the preimage of $\mathrm{Dil}(a)$ (with $m=n$, a subgroup of $U(\mathrm{stdForm}_{E,s})\times\mathbb A_E^\times$) under the monoid homomorphism
$$G(E,s)\to U(\mathrm{stdForm}_{E,s})\times\mathbb A_E^\times,\qquad g\mapsto(\,G.\mathrm{toUnitary}(g),\,1\,).$$

---

## D3. `New.conjTranspose_map_evalInf_mul_signMatrix_mul`

**Statement.** Types $E,n$ in `Type*`, $s:n\to\mathbb Z^\times$, $E$ a field with `CMType E`, $n$ finite with decidable equality. For an infinite place $w$ and $x,y\in M_n(\mathbb A_E)$:
$$\big(\mathrm{ev}_w(x)\big)^{\mathsf H}\big(\mathrm{signMatrix}(s)\cdot \mathrm{ev}_w(y)\big)=\mathrm{ev}_w\big(x^{\mathsf H}(\mathrm{stdForm}_{E,s}\,y)\big),$$
where $\mathrm{ev}_w$ means applying `evalInf w` entrywise.

**Proof.**
1. Entrywise evaluation of $\mathrm{stdForm}_{E,s}$ at $w$ gives $\mathrm{signMatrix}(s)$. This is a direct simp computation from the two definitions.
2. $\mathrm{ev}_w(x^{\mathsf H})=(\mathrm{ev}_w x)^{\mathsf H}$. This holds by definition, because evaluation is a ring homomorphism compatible with star.
3. Rewrite both products using multiplicativity of entrywise ring-homomorphism maps (`Matrix.map_mul`), then insert the two facts.

---

## D4. `New.mem_unipotentRadical_iff`

**Statement.** With the Radical-section variables, for $g\in G(E,s)$: $g\in\mathrm{unipotentRadical}\,s\,a$ if and only if both of the following hold.
- $g.\mathrm{adeleMatrix}\cdot a=a$.
- For all $v,u\in M_n(\mathbb A_E)$: if $a^{\mathsf H}(\mathrm{stdForm}_{E,s}v)=0$ and $a^{\mathsf H}(\mathrm{stdForm}_{E,s}u)=0$, then $u^{\mathsf H}\,\mathrm{stdForm}_{E,s}\,(g.\mathrm{adeleMatrix}\cdot v)=u^{\mathsf H}\,\mathrm{stdForm}_{E,s}\,v$.

**Proof.** Apply D1 with $x:=G.\mathrm{toUnitary}(g)$. Membership in the preimage is by definition membership of $(g.\mathrm{toUnitary},1)$ in the dilation group, and the matrix of $g.\mathrm{toUnitary}$ is $g.\mathrm{adeleMatrix}$.

---

## D5. `New.isClosed_unipotentRadical` (instance)

**Statement.** For every explicit $a\in M_n(\mathbb A_E)$, the underlying set of $\mathrm{unipotentRadical}\,s\,a$ is closed in $G(E,s)$.

**Proof.**
1. By D4 the set is the intersection of $\{g: g.\mathrm{adeleMatrix}\cdot a=a\}$ with the sets $\{g: u^{\mathsf H}\mathrm{stdForm}(g.\mathrm{adeleMatrix}\,v)=u^{\mathsf H}\mathrm{stdForm}\,v\}$.
   - The second family is indexed by all $v,u$.
   - Each member is also indexed over the two orthogonality hypotheses, which are treated as index types.
2. Each set is the locus where a continuous map equals a constant. The maps are continuous because $G.\mathrm{adeleMatrix}$ is continuous (`New.G.continuous_adeleMatrix`) and matrix multiplication is continuous.
3. Conclude with closedness of equalizers, of binary intersections and of arbitrary intersections of closed sets.

---

## D6. `New.mk_one_mem_unipotentRadical`

**Statement.** Let $r\in \mathrm{GInf}(E,s)$, i.e. a family $(r_w)$ of elements of $U(\mathrm{diag}\,s)$ indexed by infinite places. Assume that for every infinite place $w$, the pair $(r_w,1)$ lies in $\mathrm{Dil}(\mathrm{ev}_w a)$, where $\mathrm{ev}_w a$ is $a$ with `evalInf w` applied entrywise (so $m=n$). Then the element $(r,1)\in G(E,s)$ lies in $\mathrm{unipotentRadical}\,s\,a$.

**Proof.** Two computations are made first.
- (infinite parts) For every $w$ and every $v\in M_n(\mathbb A_E)$, $\mathrm{ev}_w\big(\mathrm{adeleMatrix}(r,1)\cdot v\big)=r_w\cdot\mathrm{ev}_w(v)$.
- (finite part) For every $v$, the finite part of $\mathrm{adeleMatrix}(r,1)\cdot v$ equals that of $v$, since the finite component of $(r,1)$ is $1$.

By D1, the hypothesis at each $w$ yields two facts: $r_w\,\mathrm{ev}_w a=\mathrm{ev}_w a$, and the orthogonality-preservation property for $r_w$ with form $\mathrm{signMatrix}(s)$. Apply D4. Each required equality of adelic matrices is proved with `New.matrix_ext_𝔸`, which reduces to equalities at every infinite place and on the finite part.
- *First equality, $\mathrm{adeleMatrix}(r,1)\,a=a$.* At infinite places use the infinite computation and the fixing property. On the finite part use the finite computation.
- *Second equality.* Fix $v,u$ with the two orthogonality hypotheses.
  - At an infinite place $w$, rewrite both sides with D3. Apply the preservation property of $r_w$ to the matrices $\mathrm{ev}_w v$ and $\mathrm{ev}_w u$. Their orthogonality hypotheses come from the hypotheses on $v,u$ transported through D3.
  - On the finite part, use multiplicativity of maps and the finite computation.

---

## D7. `New.coe_uSign_mul_ne_zero`

**Statement.** In the Height section: if $A\ne0$ and $z\in\mathrm{USign}(s)$ (viewed as a complex matrix), then $zA\ne0$.

**Proof.** $z$ is an invertible matrix, so $zA=0$ would force $A=0$ (via `Matrix`'s left-cancellation for units, `mul_right_eq_zero`).

---

## D8. `New.abs_log_norm_inv_mul_sub_le`

**Statement.** If $A\ne0$ and $x,y\in\mathrm{USign}(s)$, then
$$\Big|\log\big\|(xy)^{-1}A\big\|-\log\big\|x^{-1}A\big\|\Big|\le\|y\|.$$
Norms are operator norms of complex matrices.

**Proof.**
1. Put $N(z)=\|z^{-1}A\|$. By D7 applied to $z^{-1}$, together with positivity of norms of nonzero elements, $N(z)>0$.
2. *Step.* For all $x,y$, $\log N(xy)-\log N(x)\le\|y^{-1}\|$.
   - The difference equals $\log\big(N(xy)/N(x)\big)$.
   - Since $\log t\le t$ for $t>0$, this is at most $N(xy)/N(x)$.
   - Since $(xy)^{-1}A=y^{-1}(x^{-1}A)$, submultiplicativity gives $N(xy)\le\|y^{-1}\|N(x)$. Hence $N(xy)/N(x)\le\|y^{-1}\|$.
3. By `New.U.norm_inv`, $\|y^{-1}\|=\|y\|$. This gives one inequality of the absolute value.
4. For the other, apply the step to the pair $(xy,\,y^{-1})$. Cancelling gives $\log N(x)-\log N(xy)\le\|(y^{-1})^{-1}\|=\|y\|$.
5. The two bounds together give the absolute-value bound.

---

## D9. `New.log_norm_inv_mul_of_mem_dilationGroup`

**Statement.** Let $A\ne0$, $r\in\mathrm{USign}(s)$ and $c\in\mathbb C^\times$ with $(r,c)\in\mathrm{Dil}(A)$ (with $m=n$). Then for every $x\in\mathrm{USign}(s)$,
$$\log\big\|(rx)^{-1}A\big\|=-\log\|c\|+\log\big\|x^{-1}A\big\|.$$

**Proof.**
1. $\mathrm{Dil}(A)$ is a subgroup, so $(r^{-1},c^{-1})\in\mathrm{Dil}(A)$. Its first defining condition gives $r^{-1}A=c^{-1}A$.
2. Hence $(rx)^{-1}A=x^{-1}r^{-1}A=c^{-1}\cdot(x^{-1}A)$.
3. Take norms: $\|c^{-1}\cdot M\|=\|c\|^{-1}\|M\|$. Then take logs, using $\log(ab)=\log a+\log b$ for nonzero factors. The factor $\|x^{-1}A\|$ is nonzero by D7. Finally use $\log(t^{-1})=-\log t$.

---

## D10. `New.IsCuspKernel.integral_mul_eq_zero`

**Statement.** Let $E,n$ be in `Type`, $s:n\to\mathbb Z^\times$, with `CMType E`, $n$ finite with decidable equality and nonempty. Let $B\in\mathbb N$ and $e:\mathrm{GInf}(E,s)\to\mathbb C$. Hypotheses, in order:
- `he`: $e$ is a cusp kernel of order $B$.
- Implicit family $A=(A_w)_w$ of complex $n\times n$ matrices indexed by infinite places.
- `hA_iso`: for every $w$, $A_w^{\mathsf H}\,\mathrm{signMatrix}(s)\,A_w=0$.
- `hA_ne`: for every $w$, $A_w\ne0$.
- A bounded continuous function $\Psi:\mathrm{GInf}(E,s)\to\mathbb C$.
- `hΨ`: for every $r\in\mathrm{GInf}(E,s)$ such that $(r_w,1)\in\mathrm{Dil}(A_w)$ for all $w$, one has $\Psi(rx)=\Psi(x)$ for all $x$.
- A point $y\in\mathrm{GInf}(E,s)$.

Conclusion: $\displaystyle\int_{\mathrm{GInf}(E,s)}e(x)\,\Psi(yx)\,dx=0$.

**Proof.**
1. Let $P$ be the subgroup of $\mathrm{GInf}(E,s)\times\mathbb C^\times$ that is the intersection over $w$ of the preimages of $\mathrm{Dil}(A_w)$ under $(r,c)\mapsto(r_w,c)$. So $(r,c)\in P$ iff $(r_w,c)\in\mathrm{Dil}(A_w)$ for all $w$.
2. Fix an infinite place $w_0$. The type of infinite places is nonempty, by instance.
3. Define $H(x)=\log\|x_{w_0}^{-1}A_{w_0}\|$ and $\mathrm{size}(x)=\prod_w\|x_w\|$.
4. $H$ is continuous, as a log of a continuous nowhere-vanishing function. The nonvanishing is D7.
5. Lipschitz-type estimate: $|H(xz)-H(x)|\le\mathrm{size}(z)^{B+1}$. Three inequalities give it.
   - D8 gives $|H(xz)-H(x)|\le\|z_{w_0}\|$.
   - `New.le_prod_opNorm` gives $\|z_{w_0}\|\le\mathrm{size}(z)$.
   - The same lemma gives $1\le\mathrm{size}(z)$, hence $\mathrm{size}(z)\le\mathrm{size}(z)^{B+1}$.
6. Apply `New.DiscreteSeries.integral_idempotentKernel_mul_eq_zero` with the following data.
   - $H$ and $\ell(x)=\mathrm{size}(x)^{B+1}$.
   - The subgroup $P$.
   - The idempotent kernel underlying $e$.
   - The integrability of $\|e\|\ell$, which is the moment field of the cusp kernel.
   - Continuity of $H$ and the estimate of step 5.
   - The function $\Psi$, whose invariance under $\{r:(r,1)\in P\}$ is `hΨ`.
   - The point $y$.

   Two hypotheses of that theorem remain.
   - *Shift.* For $(r,c)\in P$ and every $x$, $H(rx)=-\log\|c\|+H(x)$. This is D9 at the place $w_0$.
   - *Approximation.* For every neighbourhood $W$ of $1$ in $\mathrm{GInf}(E,s)$ there is $c\in\mathbb C^\times$ with $\log\|c\|\ne0$ such that for each $x$ some $b\in W$ satisfies $(xbx^{-1},c)\in P$.
     - Pick $\delta>0$ with the closed $\delta$-ball about $1$ inside $W$. Let $c=1+\delta$ (a unit). Then $\|c\|>1$, so $\log\|c\|>0$.
     - For each $x$ and each $w$, `New.DiscreteSeries.exists_conj_mem_dilationGroup` (with `hA_iso`, the element $x_w$, and $\delta>0$) gives $z_w\in\mathrm{USign}(s)$ with $\mathrm{dist}(z_w,1)\le\delta$ and $(x_wz_wx_w^{-1},c)\in\mathrm{Dil}(A_w)$.
     - Take $b=(z_w)_w$. It lies in $W$ because the product metric is a sup metric, and $(xbx^{-1},c)\in P$.

---

## D11. `New.Space.integral_unipotentRadical_eq_zero`

**Statement.** Write $N=\mathrm{unipotentRadical}\,s\,a$ and $\nu=(W.\Gamma.\mathrm{subgroupOf}\,N).\mathrm{quotMeasure}(\mathrm{haar})$, a measure on $N$. Hypotheses, in order:
- `he`: $e$ is a cusp kernel of order $B$.
- `ha_iso`: $a^{\mathsf H}(\mathrm{stdForm}_{E,s}\,a)=0$.
- `ha_ne`: for all $w$, $\mathrm{ev}_w a\ne0$.
- `h_fin`: $\nu$ is a finite measure.
- `h_cont`: $F$ is continuous.
- `hC`: $\|F(x)\|\le C$ for all $x$.
- `h_fix`: $\mathrm{realConv}(e,F)=F$.
- `h_inv`: the function $x\mapsto F(gx)$ is invariant under left multiplication by $W.\Gamma\cap N$.
- A point $y\in\mathrm{GInf}(E,s)$.

Conclusion: $\displaystyle\int_N F\big(g\cdot(v\cdot(y,1))\big)\,d\nu(v)=0$.

**Proof.**
1. By `New.isMulRightInvariant_of_finite_covolume` and `h_fin`, haar on $N$ is right invariant.
2. The map $x\mapsto\int_NF(g\,v\,(x,1))\,d\nu(v)$ is continuous, by dominated convergence. The constant $C$ dominates and is integrable because $\nu$ is finite.
3. Let $\Psi$ be this function, packaged as a bounded continuous function with bound $C\cdot\nu(N)$.
4. *Fixed-point identity:* $\Psi(y)=\int e(x)\Psi(yx)\,dx$. This is a chain of three equalities.
   - $\Psi(y)=\int_N\mathrm{realConv}(e,F)(g\,v\,(y,1))\,d\nu(v)$, by `h_fix`.
   - Apply `New.integral_mul_realConv` with $c\equiv1$, which is integrable because $\nu$ is finite, $j(v)=g\,v\,(y,1)$, and $F$ bounded measurable (`New.IsBoundedMeasurable.of_continuous`). This gives $\int e(x)\int_NF(g\,v\,(y,1)(x,1))\,d\nu\,dx$.
   - Use $(y,1)(x,1)=(yx,1)$ in the group to recognise $\Psi(yx)$.
5. Rewrite the goal as $\Psi(y)$, then as $\int e(x)\Psi(yx)\,dx$. Apply D10 with $A_w=\mathrm{ev}_wa$. Its hypotheses are checked as follows.
   - Isotropy of $A_w$: by D3 and `ha_iso`.
   - Nonvanishing: `ha_ne`.
   - Invariance of $\Psi$. Let $r$ satisfy $(r_w,1)\in\mathrm{Dil}(\mathrm{ev}_wa)$ for all $w$.
     - By D6, $u=(r,1)$ lies in $N$.
     - For $\gamma\in W.\Gamma.\mathrm{subgroupOf}\,N$, `h_inv` gives $F(g(\gamma v)(x,1))=F(g\,v\,(x,1))$.
     - Then $\Psi(rx)=\int_NF(g\,(vu)\,(x,1))\,d\nu(v)$.
     - This equals $\Psi(x)$ by `New.identDistrib_orbitMeasure_mul_right`, applied to $u$ and the $\Gamma$-invariant function $v\mapsto F(g\,v\,(x,1))$ on $N$, via equality of integrals of identically distributed functions.

---

## D12. `New.Space.isFiniteMeasure_quotMeasure_of_isCompact`

**Statement.** (Without `Nonempty n`.) Let $K\subseteq G(E,s)$ be compact. Assume `h_cover`: for every $u\in N=\mathrm{unipotentRadical}\,s\,a$ there is $\gamma\in W.\Gamma\cap N$ with $\gamma u\in K$. Then $(W.\Gamma.\mathrm{subgroupOf}\,N).\mathrm{quotMeasure}(\mathrm{haar})$ is a finite measure on $N$.

**Proof.** Apply `New.isFiniteMeasure_quotMeasure_of_cocompact` to the group $N$ with the compact set $\mathrm{Subtype.val}^{-1}(K)\subseteq N$.
- This set is compact by `IsCompact.preimage_val`, since $N$ is closed (D5).
- For $u\in N$, `h_cover` gives $\gamma\in W.\Gamma\cap N$ with $\gamma u\in K$. This $\gamma$, viewed in $N$, lies in $W.\Gamma.\mathrm{subgroupOf}\,N$ and carries $u$ into the compact set.

---

## D13. `New.Space.norm_le_of_integral_eq_zero`

**Statement.** (Without `Nonempty n`.) Let $K$ be compact and assume `h_cover` as in D12. Let $f:G(E,s)\to\mathbb C$ be continuous and left invariant under $W.\Gamma\cap N$. Let $\nu$ be as in D11 and assume $\int_Nf\,d\nu=0$. Let $c\in\mathbb C$ and $D\in\mathbb R$ with $\mathrm{dist}(f(x),c)\le D$ for all $x\in K$. Then $\|c\|\le D$.

**Proof.**
1. $\nu$ is finite, by D12.
2. Every $v\in N$ has $f(v)$ in the closed ball $\bar B(c,D)$. Choose $\gamma$ with $\gamma v\in K$ by `h_cover`. Invariance gives $f(v)=f(\gamma v)$, and the distance hypothesis applies to $\gamma v$.
3. The average $⨍_N f\,d\nu$ lies in $\bar B(c,D)$. Use `Convex.average_mem`: the ball is convex and closed, $f$ takes values in it, and $f$ is integrable because it is continuous and bounded by $\|c\|+D$.
4. By the definition of the average and the vanishing integral, the average is $0$. Hence $0\in\bar B(c,D)$, i.e. $\|c\|\le D$.

---

## D14. `New.Space.norm_le_of_dist_le`

**Statement.** Hypotheses, in order:
- `he`: cusp kernel of order $B$.
- `ha_iso` and `ha_ne` as in D11.
- A compact set $K\subseteq G(E,s)$.
- `h_cover` as in D12.
- `h_cont`: $F$ is continuous.
- `hC`: $\|F\|\le C$ everywhere.
- `h_fix`: $\mathrm{realConv}(e,F)=F$.
- `h_inv`: $x\mapsto F(gx)$ is invariant under left multiplication by $W.\Gamma\cap N$.
- A point $y\in\mathrm{GInf}(E,s)$.
- A real $D$ with $\mathrm{dist}\big(F(g\,x\,(y,1)),F(g\,(y,1))\big)\le D$ for all $x\in K$.

Conclusion: $\|F(g\,(y,1))\|\le D$.

**Proof.** Apply D13 with $f(x)=F(g\,x\,(y,1))$ and $c=F(g\,(y,1))$.
- Continuity of $f$ is clear.
- Left invariance of $f$ under $W.\Gamma\cap N$ comes from `h_inv` evaluated at $x(y,1)$, after reassociating.
- The vanishing integral is D11. Its finiteness hypothesis is supplied by D12.
- The distance bound is the hypothesis on $D$.

---

## D15. `New.Reduction.radicalElem`

**Definition (noncomputable).** For explicit $J,T\in M_n(R)$,
$$\mathrm{radicalElem}(J,T)=1+2\,\big((T-T^{\mathsf H}-T^{\mathsf H}JT)\,J\big).$$
It is registered as a scoped simp lemma.

---

## D16. `New.Reduction.form_mul_eq_zero`

**Statement.** Assume $J^{\mathsf H}=J$ and $w\in M_n(R)$ (implicit) with $a^{\mathsf H}(Jw)=0$. Then for every $z\in M_n(R)$:
$$a^{\mathsf H}J(wz)=0\quad\text{and}\quad w^{\mathsf H}J(az)=0.$$

**Proof.** Taking conjugate transposes of the hypothesis and using $J^{\mathsf H}=J$ gives $w^{\mathsf H}(Ja)=0$. Both conclusions follow after reassociating to $(a^{\mathsf H}Jw)z$ and $(w^{\mathsf H}Ja)z$.

---

## D17. `New.Reduction.gram_radicalElem`

**Statement.** Assume $J^{\mathsf H}=J$, $a^{\mathsf H}(Ja)=0$, and $w$ with $a^{\mathsf H}(Jw)=0$. Then
$$\mathrm{radicalElem}(J,wa^{\mathsf H})^{\mathsf H}\,J\,\mathrm{radicalElem}(J,wa^{\mathsf H})=J.$$

**Proof.** Unfold the definition and expand all products by simp. Use $J^{\mathsf H}=J$ and D16 with the two vanishing hypotheses, and distributivity. The remaining identity holds in the additive abelian group and is closed by an abelian-group normalisation.

---

## D18. `New.Reduction.mem_dilationGroup_of_eq_radicalElem`

**Statement.** Assume $J^{\mathsf H}=J$, $a^{\mathsf H}(Ja)=0$, $w$ with $a^{\mathsf H}(Jw)=0$, and $x\in U(J)$ whose matrix equals $\mathrm{radicalElem}(J,wa^{\mathsf H})$. Then $(x,1)\in\mathrm{Dil}(a)$.

**Proof.**
1. $w^{\mathsf H}(Ja)=0$ follows from D16 with $z=1$.
2. Use D1.
   - The fixing condition $xa=a$ follows by expanding the formula for $x$ and using $a^{\mathsf H}Ja=0$ and $w^{\mathsf H}Ja=0$.
   - For the second condition, take $v,v'$ with $a^{\mathsf H}Jv=0=a^{\mathsf H}Jv'$. Expanding $v'^{\mathsf H}J(xv)$ with the formula for $x$, the hypothesis on $v$ and D16 applied to $v'$ gives $v'^{\mathsf H}J(xv)=v'^{\mathsf H}Jv$.

---

## D19. `New.Reduction.radicalElem_mul`

**Statement.** Assume $J^{\mathsf H}=J$, $a^{\mathsf H}(Ja)=0$, and $w,z$ with $a^{\mathsf H}(Jw)=0$, $a^{\mathsf H}(Jz)=0$. Then
$$\mathrm{radicalElem}(J,wa^{\mathsf H})\cdot\mathrm{radicalElem}(J,za^{\mathsf H})=\mathrm{radicalElem}\big(J,\,(w+z-a\,(w^{\mathsf H}Jz))\,a^{\mathsf H}\big).$$

**Proof.** Unfold the definition and expand with simp, using $J^{\mathsf H}=J$, D16 for $a$, $w$, $z$, and distributivity. Close the remaining identity by abelian-group normalisation.

---

## D20. `New.Reduction.eq_radicalElem_of_mem_dilationGroup`

**Statement.** Let $u\in U(J)$ with $(u,1)\in\mathrm{Dil}(a)$, $J^{\mathsf H}=J$, $J$ a unit, $b\in M_n(R)$, $a^{\mathsf H}(Ja)=0$, $a^{\mathsf H}(Jy)=0$, and $ye+2\,b\,a^{\mathsf H}J=1$. Then, as matrices,
$$u=\mathrm{radicalElem}\big(J,\ y\,(e\,(u-1-a\,b^{\mathsf H}J\,u)\,b)\,a^{\mathsf H}\big).$$

**Proof.**
1. D1 gives $ua=a$ and the property: if $a^{\mathsf H}Jv=0=a^{\mathsf H}Jw$ then $w^{\mathsf H}J(uv)=w^{\mathsf H}Jv$.
2. From the splitting identity, for all $z$: $y(ez)=z-2\,b\,(a^{\mathsf H}(Jz))$ and $e^{\mathsf H}(y^{\mathsf H}z)=z-2\,J\,(a\,(b^{\mathsf H}z))$.
3. Membership in $U(J)$ gives $u^{\mathsf H}J(uz)=Jz$ for all $z$.
4. Two consequences: $u^{\mathsf H}J(az)=J(az)$, and $a^{\mathsf H}J(uz)=a^{\mathsf H}Jz$.
5. Put $c=e\,(u-1-a\,b^{\mathsf H}J\,u)\,b$.
6. A direct computation, by simp using the facts above, followed by abelian-group normalisation, gives
$$JuJ-J\,\mathrm{radicalElem}(J,\,y\,c\,a^{\mathsf H})\,J=(e-2c\,a^{\mathsf H}J)^{\mathsf H}\big(y^{\mathsf H}J((u-1)y)\big)\,e\,J.$$
7. By step 1 applied to $v=w=y$, $y^{\mathsf H}J((u-1)y)=0$. So the right side is $0$.
8. Cancelling $J$ on both sides, using that $J$ is a unit, gives the claim.

---

## D21. `New.Reduction.exists_radicalElem_mul_eq`

**Statement.** Let $u\in U(J)$ with $(u,1)\in\mathrm{Dil}(a)$, $J^{\mathsf H}=J$, $J$ a unit, matrices $b,s$, a function $r:M_n(R)\to M_n(R)$, $a^{\mathsf H}(Ja)=0$, $a^{\mathsf H}(Jy)=0$, and $ye+2\,b\,s\,a^{\mathsf H}J=1$. Then there exist matrices $c,d$ and $x\in U(J)$ such that:
1. $x=\mathrm{radicalElem}\big(J,\,(a\,r(d)-y\,r(c))\,s\,a^{\mathsf H}\big)$ as matrices.
2. $(x,1)\in\mathrm{Dil}(a)$.
3. $x\,u=\mathrm{radicalElem}\big(J,\,(y\,(c-r(c))-a\,(d-r(d)))\,s\,a^{\mathsf H}\big)$ as matrices.

**Proof.**
1. Define $c=e\,(u-1-a\,(bs)^{\mathsf H}J\,u)\,b$, $d=-(y\,r(c)\,s)^{\mathsf H}J\,y\,c$ and $w=(a\,r(d)-y\,r(c))\,s$.
2. By D20 with $b$ replaced by $bs$ (the splitting hypothesis is reassociated), $u=\mathrm{radicalElem}(J,\,y\,c\,s\,a^{\mathsf H})$.
3. $a^{\mathsf H}Jw=0$, by $a^{\mathsf H}Ja=0$, $a^{\mathsf H}Jy=0$ and distributivity.
4. $a^{\mathsf H}J(y\,c\,s)=0$, by D16 applied to $y$.
5. $w^{\mathsf H}J(y\,c\,s)=d\,s$, by simp with D16.
6. $w+y\,c\,s-a\,(d\,s)=(y(c-r(c))-a(d-r(d)))\,s$, by a noncommutative ring normalisation.
7. Take $x$ to be the element of $U(J)$ with matrix $\mathrm{radicalElem}(J,wa^{\mathsf H})$, built with `New.U.of` from D17 (and $J$ a unit). This gives (1).
8. D18 gives (2).
9. For (3), rewrite $xu$ as $\mathrm{radicalElem}(J,wa^{\mathsf H})\cdot\mathrm{radicalElem}(J,\,y\,c\,s\,a^{\mathsf H})$. Apply D19 with the pair $w$, $y\,c\,s$, then the identities of steps 5 and 6.

---

## D22. `New.Reduction.IsIntBounded`

**Definition (a `Prop`).** Variables: $n$ finite with decidable equality; $E$ a field with `CMType E`. Explicit arguments: $r\in\mathbb R$ and $a\in M_n(\mathbb A_E)$. `IsIntBounded r a` means that both of the following hold.
- The matrix obtained by applying the second projection $\mathbb A_E\to\mathbb A_{E,f}$ entrywise to $a$ lies in the matrices over $\hat O_E$, i.e. every entry of the finite part is integral at every finite place.
- For every infinite place $w$, the operator norm of the complex matrix obtained by applying `evalInf w` entrywise to $a$ is at most $r$.

---

## D23. `New.Reduction.IsIntBounded.star`

**Statement.** If `IsIntBounded r a` then `IsIntBounded r aᴴ`.

**Proof.**
- Integrality: the $(i,j)$ entry of the finite part of $a^{\mathsf H}$ is the star of the $(j,i)$ entry of the finite part of $a$. This entry is in $\hat O_E$, and `New.star_mem_Ô` shows that its star is too.
- Norm: the evaluated matrix of $a^{\mathsf H}$ at $w$ is the conjugate transpose of that of $a$. By `norm_star` its norm equals that of the latter, which is at most $r$.

---

## D24. `New.Reduction.IsIntBounded.nsmul`

**Statement.** If `IsIntBounded r a` and $M\in\mathbb N$, then `IsIntBounded (M * r) (M • a)`.

**Proof.**
- Integrality: the finite part of $M\cdot a$ is $M$ times the finite part of $a$, since ring homomorphisms commute with natural multiples. Matrices over $\hat O_E$ are closed under natural multiples.
- Norm: the evaluated matrix is $M$ times that of $a$. Then $\|M\cdot x\|\le M\|x\|\le M\,r$.

---

## D25. `New.Reduction.IsIntBounded.mul`

**Statement.** If `IsIntBounded r a` and `IsIntBounded t b`, then `IsIntBounded (r * t) (a * b)`.

**Proof.**
- Integrality: the finite part of $ab$ is the product of the finite parts (ring homomorphisms commute with matrix products). Matrices over $\hat O_E$ are closed under products.
- Norm: the evaluated matrix of $ab$ is the product of the evaluated matrices. Combine the two bounds with the product estimate for operator norms.

---

## D26. `New.Reduction.IsIntBounded.sub`

**Statement.** If `IsIntBounded r a` and `IsIntBounded t b`, then `IsIntBounded (r + t) (a - b)`.

**Proof.**
- Integrality: the finite part of $a-b$ is the difference of the finite parts. Matrices over $\hat O_E$ are closed under subtraction.
- Norm: the evaluated matrix is the difference of the evaluated matrices. Combine the two bounds with the triangle inequality in the form $\|x-y\|\le r+t$ when $\|x\|\le r$ and $\|y\|\le t$.
