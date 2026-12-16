---
module: "src/Lib/DiscreteSeries/CuspKernel.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "befa1287ee10d1def2994ff3c1467a92ea29b7bd101bdb6cd78637b5b6444fd6", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 14, "undecided": 1, "verified": 1, "wrong": 12}
---

# Setting

The module has two parts. All declarations of the first part lie in the namespace `New.DiscreteSeries`, with `MeasureTheory`, `Complex` and `BoundedContinuousFunction` opened. The second part opens `Matrix`, `Submodule`, `New`, `New.U` and `Norms.L2Operator`. Its two declarations are given their full names `New.DiscreteSeries.…` explicitly.

Nothing is noncomputable and no notation is introduced. Every declaration is a theorem, though many are written as lemmas.

- **Group variables.** In the first part, $G$ is a group in an arbitrary universe (`Type*`). Its topological structure (`TopologicalSpace`, `IsTopologicalGroup`, `SecondCountableTopology`, `LocallyCompactSpace`), `MeasureSpace` structure (measure `volume`) and `BorelSpace` structure are assumed only where stated in each declaration.
- **Bounded continuous functions.** $G\to_b\mathbb C$ denotes the space of bounded continuous complex functions on $G$ with the sup norm. It requires $G$ to be a topological space.
- **Integrals.** "Integrable" and $\int\,dg$ refer to `volume` on $G$.
- **L¹ class.** For an integrable $k$, $\|hk.\mathrm{toL1}\|$ denotes the $L^1$ norm of its class, i.e. $\int\|k\|$.
- **Matrix types.** In the second part, the index types $n,m$ (and $l$ in D13) lie in `Type`, not in an arbitrary universe.
- **The group $U(J)$.** For a complex matrix $J$ it is the subgroup of $GL_n(\mathbb C)$ with $g^\ast Jg=J$. It is written `U J`, and its elements are coerced to matrices.
- **Dilation group.** `New.dilationGroup A` is a subgroup of $U(J)\times\mathbb C^\times$, with $J$ read off from the ambient type.
- **Matrix norm.** The distance of matrices in D14 is the one induced by the $L^2$ operator norm (`Norms.L2Operator`).

---

## Section KernelVanishing

### D1. `New.DiscreteSeries.eq_zero_of_anticommute`

**Statement.** Let $A$ be a normed ring that is also a normed $\mathbb C$-algebra, and let $U,X\in A$. Assume $\|1-U\|\le 1/2$ and $UX=-(XU)$. Then $X=0$.

**Proof.**
1. Since $UX+XU=0$, we have $2X=(1-U)X+X(1-U)$.
2. Taking norms with the triangle inequality and submultiplicativity gives $2\|X\|\le \tfrac12\|X\|+\|X\|\tfrac12=\|X\|$.
3. Hence $\|X\|\le 0$, so $X=0$.

### D2. `New.DiscreteSeries.integrable_mul_translate`

**Statement.** Let $G$ be a topological group, second countable, with a measure space structure and Borel $\sigma$-algebra. Let $k:G\to\mathbb C$ be integrable, let $\varphi\in G\to_b\mathbb C$ and let $y\in G$. Then $g\mapsto k(g)\,\varphi(yg)$ is integrable.

**Proof.** Use `Integrable.mul_bdd` with the bound $\|\varphi\|$. The function $g\mapsto\varphi(yg)$ is measurable because it is continuous, and $|\varphi(yg)|\le\|\varphi\|$.

### D3. `New.DiscreteSeries.norm_integral_mul_translate_le`

**Statement.** Let $G$ be a group with a topology and a measure space structure, and let $k:G\to\mathbb C$ be integrable (hypothesis `hk`). Let $\varphi\in G\to_b\mathbb C$ and $y\in G$. Then
$$\Big\|\int k(g)\varphi(yg)\,dg\Big\|\le \|hk.\mathrm{toL1}\|\cdot\|\varphi\|.$$

**Proof.** Rewrite $\|hk.\mathrm{toL1}\|$ as $\int\|k\|$ and pull out the constant $\|\varphi\|$. Then apply `norm_integral_le_of_norm_le` with the pointwise bound $\|k(g)\varphi(yg)\|\le\|k(g)\|\,\|\varphi\|$.

### D4. `New.DiscreteSeries.norm_integral_mul_translate_sub_le`

**Statement.** Let $G$ be as in D2, with `volume` left-invariant. Let $e$ be integrable, $\varphi\in G\to_b\mathbb C$, and $y,b\in G$. Then
$$\Big\|\int e(g)\varphi(yg)\,dg-\int e(g)\varphi(ybg)\,dg\Big\|\le\big\|\big(e-e(b^{-1}\,\cdot)\big).\mathrm{toL1}\big\|\cdot\|\varphi\|.$$
Here the integrability of $e-e(b^{-1}\cdot)$ comes from `he.sub (he.comp_mul_left b⁻¹)`.

**Proof.**
1. By left invariance, $\int e(g)\varphi(ybg)\,dg=\int e(b^{-1}g)\varphi(yg)\,dg$.
2. Combine the two integrals using D2, which gives integrability of both integrands, to get $\int (e(g)-e(b^{-1}g))\varphi(yg)\,dg$.
3. Apply D3 to the integrable function $e-e(b^{-1}\cdot)$.

### D5. `New.DiscreteSeries.norm_integral_mul_phase_sub_le`

**Statement.** Let $G$ be a group with a topology and a measure space structure. Let $e:G\to\mathbb C$ and $H,\ell:G\to\mathbb R$. Assume:
- $g\mapsto\|e(g)\|\ell(g)$ is integrable;
- $|H(yg)-H(y)|\le\ell(g)$ for all $y,g$.

Let $\theta\in\mathbb R$, $\varphi\in G\to_b\mathbb C$ and $y\in G$. Write $c(t)=$ `circleMap 0 1 t`, i.e. $e^{it}$. Then
$$\Big\|\int e(g)\big(c(H(yg)\theta)-c(H(y)\theta)\big)\varphi(yg)\,dg\Big\|\le|\theta|\Big(\int\|e(g)\|\ell(g)\,dg\Big)\|\varphi\|.$$

**Proof.**
1. Pull the constants into the integral and apply `norm_integral_le_of_norm_le` with the integrable majorant $|\theta|\,\|e\|\ell\,\|\varphi\|$.
2. For the pointwise bound, `circleMap` is 1-Lipschitz, so $\|c(H(yg)\theta)-c(H(y)\theta)\|\le|\theta|\,|H(yg)-H(y)|\le|\theta|\ell(g)$.
3. Also $|\varphi(yg)|\le\|\varphi\|$.

### D6. `New.DiscreteSeries.exists_kernel_operator`

**Statement.** Let $G$ be a topological group, second countable, with a measure space structure and Borel $\sigma$-algebra. Let $e:G\to\mathbb C$ be integrable. Then there is a continuous $\mathbb C$-linear operator $T:(G\to_b\mathbb C)\to(G\to_b\mathbb C)$ with $T\varphi(y)=\int e(g)\varphi(yg)\,dg$ for all $\varphi$ and $y$.

**Proof.**
1. For fixed $\varphi$, the function $y\mapsto\int e(g)\varphi(yg)\,dg$ is continuous, by dominated convergence with dominating function $\|e\|\,\|\varphi\|$.
2. By D3 it is bounded by $\|e.\mathrm{toL1}\|\,\|\varphi\|$, so it defines an element of $G\to_b\mathbb C$.
3. Linearity in $\varphi$ follows from D2 and linearity of the integral.
4. The resulting linear map satisfies $\|T\varphi\|\le\|e.\mathrm{toL1}\|\|\varphi\|$, so it is made continuous via `mkContinuous` with constant $\|e.\mathrm{toL1}\|$.

### D7. `New.DiscreteSeries.kernel_operator_idempotent`

**Statement.** Let $G$ be a topological group, second countable and locally compact, with a measure space structure, Borel $\sigma$-algebra, and `volume` a Haar measure. Let `h_ker` say that $e$ is an idempotent kernel (`New.IsIdempotentKernel e`). Let $T$ be a continuous linear operator on $G\to_b\mathbb C$ with $T\varphi(y)=\int e(g)\varphi(yg)\,dg$ (hypothesis `hT`), and let $\varphi\in G\to_b\mathbb C$. Then $T(T\varphi)=T\varphi$.

**Proof.** Fix $y$.
1. By `hT` and associativity, $T(T\varphi)(y)=\int e(x)\int e(g)\varphi(y(xg))\,dg\,dx$.
2. The function $g\mapsto\varphi(yg)$ is bounded measurable (`IsBoundedMeasurable.of_continuous`). Apply `New.integral_smul_integral_eq_integral_conv_smul` with $j=\mathrm{id}$ and $k=\alpha=e$ integrable. This gives $\int\big(\int e(x)e(x^{-1}g)\,dx\big)\varphi(yg)\,dg$.
3. By `New.IsIdempotentKernel.convolution_self`, the inner integral equals $e(g)$. The result is $\int e(g)\varphi(yg)\,dg=T\varphi(y)$.

### D8. `New.DiscreteSeries.exists_left_translation_operator`

**Statement.** Let $G$ be a topological group with a measure space structure. Let $e:G\to\mathbb C$ and let $T$ be a continuous linear operator on $G\to_b\mathbb C$ with $T\varphi(y)=\int e(g)\varphi(yg)\,dg$. Let $D\le G\times\mathbb C^\times$ be a subgroup and $V$ a $\mathbb C$-submodule of $G\to_b\mathbb C$ such that
$$\varphi\in V\iff T\varphi=\varphi\ \wedge\ \forall r,\ (r,1)\in D\Rightarrow\forall g,\ \varphi(rg)=\varphi(g).$$
Let $(a,z)\in D$. Then there is a continuous linear $U:V\to V$ with $(U\varphi)(y)=\varphi(ay)$ for all $\varphi\in V$ and $y\in G$.

**Proof.** Take $U$ to be left translation $\varphi\mapsto\varphi(a\,\cdot)$, which is continuous on $G\to_b\mathbb C$, restricted to $V$. It remains to show it maps $V$ into $V$. Let $\varphi\in V$, so $T\varphi=\varphi$ and $\varphi$ is $r$-invariant for all $(r,1)\in D$.
- **Fixed by $T$.** $T(\varphi(a\cdot))(y)=\int e(g)\varphi(ayg)\,dg=T\varphi(ay)=\varphi(ay)$.
- **Invariance.** For $(r,1)\in D$, we have $(ara^{-1},1)=(a,z)(r,1)(a,z)^{-1}\in D$. Hence $\varphi(a r g)=\varphi\big((ara^{-1})\,ag\big)=\varphi(ag)$.

### D9. `New.DiscreteSeries.norm_one_sub_left_translation_le`

**Statement.** Let $G$ be a topological group, second countable, with a measure space structure and Borel $\sigma$-algebra, and `volume` left-invariant. Let $e$ be integrable (`he`). Let $T$, `hT`, $D$, $V$, `hV` be as in D8, and let $(a,z)\in D$. Let $b:G\to G$ satisfy:
- `hb`: $(y\,b(y)\,y^{-1},z)\in D$ for all $y$;
- `hb_dist`: $\|(e-e(b(y)^{-1}\cdot)).\mathrm{toL1}\|<1/2$ for all $y$.

Let $U:V\to V$ be continuous linear with $(U\varphi)(y)=\varphi(ay)$. Then $\|1-U\|\le 1/2$ in the operator norm.

**Proof.** It suffices to show $\|\varphi-U\varphi\|\le\frac12\|\varphi\|$ for $\varphi\in V$, i.e. to bound the value at each $y$. Write $T\varphi=\varphi$ and let $h_{inv}$ be the invariance property of $\varphi$.
1. Since $(yb(y)y^{-1},z)(a,z)^{-1}=(yb(y)y^{-1}a^{-1},1)\in D$, invariance applied at $ag=ay$ gives $\varphi(yb(y))=\varphi(ay)$.
2. Therefore $((1-U)\varphi)(y)=\varphi(y)-\varphi(ay)=T\varphi(y)-T\varphi(y\,b(y))$.
3. By `hT` and D4 this has norm at most $\|(e-e(b(y)^{-1}\cdot)).\mathrm{toL1}\|\,\|\varphi\|\le\frac12\|\varphi\|$.

### D10. `New.DiscreteSeries.eq_zero_of_map_phase_mul_eq_zero`

**Statement.** Let $G$ be a group with a topology and a measure space structure. Let $e$, $T$ (continuous linear on $G\to_b\mathbb C$) and `hT` be as above. Let $H,\ell:G\to\mathbb R$ with:
- `hℓ`: $\|e\|\ell$ integrable;
- `hH_lip`: $|H(yg)-H(y)|\le\ell(g)$ for all $y,g$;
- $\theta\in\mathbb R$ with $|\theta|\int\|e(g)\|\ell(g)\,dg<1$.

Let $\chi,\varphi\in G\to_b\mathbb C$ with $\chi(g)=e^{iH(g)\theta}$ (as `circleMap 0 1 (H g * θ)`), $T\varphi=\varphi$ and $T(\chi\varphi)=0$. Then $\varphi=0$.

**Proof.**
1. For each $y$: since $T(\chi\varphi)=0$ and $T\varphi=\varphi$, we have $T(\chi\varphi-\chi(y)\varphi)(y)=-\chi(y)\varphi(y)$, and hence $\|\varphi(y)\|=\|T(\chi\varphi-\chi(y)\varphi)(y)\|$ because $|\chi(y)|=1$.
2. By `hT`, $T(\chi\varphi-\chi(y)\varphi)(y)=\int e(g)(\chi(yg)-\chi(y))\varphi(yg)\,dg$.
3. By D5 its norm is at most $|\theta|\big(\int\|e\|\ell\big)\|\varphi\|$.
4. Thus $\|\varphi\|\le\kappa\|\varphi\|$ with $\kappa<1$. If $\varphi\ne0$ then $\|\varphi\|>0$, which contradicts $\kappa\|\varphi\|<\|\varphi\|$.

### D11. `New.DiscreteSeries.eq_zero_of_mem_fixed_invariant`

**Statement.** Let $G$ be a topological group, second countable, with a measure space structure and Borel $\sigma$-algebra, and `volume` left-invariant. Hypotheses, in order:
- $e$ integrable (`he`).
- $H,\ell:G\to\mathbb R$ with $\|e\|\ell$ integrable (`hℓ`), $H$ continuous (`hH`), and $|H(yg)-H(y)|\le\ell(g)$ (`hH_lip`).
- A subgroup $D\le G\times\mathbb C^\times$ with `hD_shift`: for all $w\in D$ and $g$, $H(w_1g)=-\log\|w_2\|+H(g)$.
- A continuous linear $T$ on $G\to_b\mathbb C$ with $T\varphi(y)=\int e(g)\varphi(yg)\,dg$ (`hT`).
- A submodule $V$ with `hV`: $\varphi\in V\iff T\varphi=\varphi\wedge\forall r,(r,1)\in D\Rightarrow\varphi(r\,\cdot)=\varphi$.
- `hTV`: every $\varphi$ invariant under all $r$ with $(r,1)\in D$ satisfies $T\varphi\in V$.
- $(a,z)\in D$ with $\log\|z\|\ne0$.
- $b:G\to G$ with `hb`: $(y\,b(y)\,y^{-1},z)\in D$ for all $y$, and `hb_dist`: $\|(e-e(b(y)^{-1}\cdot)).\mathrm{toL1}\|<1/2$ for all $y$.

Then every $\psi\in V$ is $0$.

**Proof.**
1. Put $\tau=\log\|z\|\neq0$ and $c=\frac{|\pi|}{|\tau|}\int\|e\|\ell$. Choose a natural $n>0$ with $c<n$. Obtain $U:V\to V$ from D8, left translation by $a$.
2. Put $\theta=\pi/(-\tau)/n$ and let $\chi\in G\to_b\mathbb C$ be $\chi(g)=e^{iH(g)\theta}$. It is continuous and bounded by 1.
3. Define $S:V\to V$ by $S\varphi=T(\chi\varphi)$. This is well defined by `hTV`: for $(r,1)\in D$, `hD_shift` gives $H(rg)=H(g)$, so $\chi$ is $r$-invariant, as is $\varphi$.
4. By `hD_shift` at $(a,z)$, $H(ag)\theta=H(g)\theta+\pi/n$. Hence $\chi(ag)=\zeta\chi(g)$ with $\zeta=e^{i\pi/n}$.
5. Computing with `hU`, `hS` and `hT` gives the semiconjugacy $US=\zeta SU$. Hence $US^n=\zeta^nS^nU=-S^nU$, since $\zeta^n=-1$.
6. By D9 (using `he`, `hT`, `hV`, `ha`, `hb`, `hb_dist`, `hU`) we have $\|1-U\|\le\frac12$. By D1, $S^n=0$.
7. $S$ is injective. If $S\varphi=0$ then $T(\chi\varphi)=0$ and $T\varphi=\varphi$ (since $\varphi\in V$). Also $|\theta|\int\|e\|\ell=c/n<1$. So D10 gives $\varphi=0$.
8. Hence $S^n$ is injective and kills $\psi$, so $\psi=0$.

### D12. `New.DiscreteSeries.integral_idempotentKernel_mul_eq_zero`

**Statement.** Let $G$ be a topological group, second countable and locally compact, with a measure space structure, Borel $\sigma$-algebra, and `volume` a Haar measure. Let $e:G\to\mathbb C$. Explicit arguments, in order:
- $H,\ell:G\to\mathbb R$ and a subgroup $D\le G\times\mathbb C^\times$.
- `h_ker`: $e$ is an idempotent kernel.
- `hℓ`: $\|e\|\ell$ is integrable.
- `hH`: $H$ is continuous.
- `hH_lip`: $|H(xg)-H(x)|\le\ell(g)$ for all $x,g$.
- `hD_shift`: for $z\in D$ and all $g$, $H(z_1g)=-\log\|z_2\|+H(g)$.
- `hD_near`: for every neighbourhood $W$ of $1$ in $G$ there is $c\in\mathbb C^\times$ with $\log\|c\|\ne0$ such that for every $x$ some $b\in W$ has $(xbx^{-1},c)\in D$.
- $f\in G\to_b\mathbb C$ with `hf`: $f(rg)=f(g)$ whenever $(r,1)\in D$.
- $x\in G$.

Conclusion: $\int e(g)f(xg)\,dg=0$.

**Proof.**
1. $e$ is integrable by `h_ker.integrable`. Take $T$ from D6.
2. Let $V$ be the submodule of $\varphi$ with $T\varphi=\varphi$ that are invariant under left translation by every $r$ with $(r,1)\in D$. This satisfies the characterization `hV`, by unfolding the definition.
3. `hTV` holds: for $\varphi$ invariant under these $r$, $T\varphi$ is fixed by $T$ by D7, and is invariant since $T\varphi(ry)=\int e(g)\varphi(ryg)\,dg=T\varphi(y)$.
4. The map $g\mapsto$ (the $L^1$ class of $e$ translated by $g^{-1}$) is continuous at $1$. So the preimage of the ball of radius $1/2$ around $e.\mathrm{toL1}$ is a neighbourhood of $1$.
5. Apply `hD_near` to this neighbourhood to get $z$ with $\log\|z\|\ne0$. Choose $b(y)$ in the neighbourhood with $(yb(y)y^{-1},z)\in D$. This gives `hb` and, via the distance to the center of the ball, `hb_dist`.
6. D11 applies with $a=1\cdot b(1)\cdot1^{-1}$, i.e. $(b(1),z)\in D$ from `hb 1`. It gives that every element of $V$ is $0$.
7. By `hf` and `hTV`, $Tf\in V$, so $Tf=0$. Evaluating at $x$ and using `hT` gives the claim.

---

## Section Dilations

### D13. `New.DiscreteSeries.exists_isStarProjection_mul_eq_zero_iff`

**Statement.** Let $n,m$ be types in `Type`, with $n$ finite (`Fintype n`), and let $B$ be an $m\times n$ complex matrix. Then there exists an $n\times n$ complex matrix $p$ such that $p$ is a star-projection (self-adjoint idempotent, `IsStarProjection p`), and for every type $l$ in `Type` (implicit) and every $n\times l$ complex matrix $v$,
$$pv=0\iff Bv=0.$$

**Proof.**
1. Identify $n\times n$ matrices with operators on Euclidean space $\mathbb C^n$ via `toEuclideanCLM`. Let $p$ correspond to the orthogonal projection onto $(\ker B)^\perp$, where $B$ is regarded as a linear map on Euclidean space. It is a star-projection because it is the image of one under the star-algebra equivalence.
2. For a vector $u$, $pu=0$ iff $u\in\ker B$, because the projection onto $K^\perp$ kills $u$ iff $u\in K$.
3. For matrices $v$, apply this to each column of $v$, using that a matrix vanishes iff all its columns do.

### D14. `New.DiscreteSeries.exists_conj_mem_dilationGroup`

**Statement.** Let $n,m$ be types in `Type` with `Fintype n` and `DecidableEq n`. Let $J$ be an $n\times n$ complex matrix that is a hermitian involution ($J^\ast=J$, $J^2=1$; instance `hJ`). Let $A$ be an $n\times m$ complex matrix with $A^\ast JA=0$ (`hA`). Let $x\in U(J)$ and let $c>0$ be real. Then there is $y\in U(J)$ with
- $\mathrm{dist}(y,1)\le c$ (as matrices, in the $L^2$ operator norm), and
- $(xyx^{-1},\,1+c)\in\texttt{New.dilationGroup }A$, where $1+c$ is regarded as a unit of $\mathbb C$.

**Proof.** Let $X$ be the matrix of $x$ and $B=A^\ast JXJ$.
1. By D13 take a star-projection $p$ with $pv=0\iff Bv=0$ for all $v$. Put $q=JpJ$, which is again a star-projection.
2. **Facts about $p$ and $q$.** From $X^\ast J=JX^{-1}$ (`New.U.form_mul_inv_eq`) and $J^2=1$ one gets:
   - (fix) $p(X^{-1}A)=X^{-1}A$;
   - (kill) if $A^\ast Jv=0$ then $pJX^{-1}v=0$;
   - (kill adjoint) if $A^\ast Jw=0$ then $w^\ast JXpz=0$ for all $z$;
   - isotropy: $pJpz=0$ for all $z$, hence $pJp=0$.
3. Define $y=1+c\big(p-(1+c)^{-1}q\big)$. Using $J^2=1$, idempotence of $p$, and isotropy, one expands
$$y^\ast Jy=J+\big(c-\tfrac{c}{1+c}-\tfrac{c^2}{1+c}\big)(pJ+Jp).$$
The coefficient is $0$, so $y^\ast Jy=J$. Hence $y$ defines an element of $U(J)$ via `New.U.of` and `hJ.isUnit`.
4. **Distance.** $p$ and $q$ are orthogonal projections with $pq=0$, by isotropy. So $\|p-(1+c)^{-1}q\|\le\max(\|p\|,\|(1+c)^{-1}q\|)\le1$, using the norm formula for a difference of self-adjoint elements. Therefore $\|y-1\|=c\|p-(1+c)^{-1}q\|\le c$.
5. **Dilation membership.**
   - *Scaling.* $(xyx^{-1})A=(1+c)A$. Indeed $yX^{-1}A=X^{-1}A+c\,pX^{-1}A-\frac{c}{1+c}\,JpJX^{-1}A=(1+c)X^{-1}A$, using (fix) and (kill) applied to $A$ with `hA`.
   - *Form condition.* For $v,w$ with $A^\ast Jv=0$ and $A^\ast Jw=0$, expand $w^\ast JXyX^{-1}v$. By (kill) for $v$ and (kill adjoint) for $w$, the correction terms vanish, so it equals $w^\ast Jv$.
