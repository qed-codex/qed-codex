---
module: "src/Lib/Adelic/TraceFormula/KernelBound.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "3dddb9688a7b02bb96bcd6827e218a6c01b00e5762725e8c7aa55c623a5c9567", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 16, "undecided": 11, "verified": 2, "wrong": 3}
---

# Setting

- Everything lives in namespace `New`. The module opens `NumberField`, `MeasureTheory`, `Matrix`, `Fintype`, `Norms.L2Operator` and `ENNReal`.
  - The notation $\mathbb R_{\ge 0}^{\infty}$ denotes `ℝ≥0∞`.
  - Norms of complex matrices are the $L^2$ operator norms.
  - For $z\in \mathrm{USign}\,s$ (the group $U(\mathrm{diag}\, s)\subset \mathrm{GL}_n(\mathbb C)$), $\|z\|$ and $\|z-1\|$ are the operator norms of $z$ and $z-1$ as complex matrices.
- The whole module is inside a `noncomputable section`.
- D1 is stated first, with its own universe-polymorphic types $G,I$ (`Type*`).
- D2 is stated next, with its own binders: $E,n\in\mathrm{Type}$ (not an arbitrary universe), $E$ a field with `NumberField` and `IsCMField`, and $n$ with `Fintype` and `DecidableEq`.
- After D2 the following ambient variables are in force:
  - $E,n\in\mathrm{Type}$, not an arbitrary universe.
  - $E$ is a field with `[CMType E]`, so a CM number field with a chosen complex embedding for each infinite place.
  - `[Fintype n]`, `[DecidableEq n]`, `[Nonempty n]`.
  - $s:n\to\mathbb Z^\times$ is implicit.
- `Nonempty n` is omitted for D5, D6, D7, D9, D10, D11 and D13, and is present for the others after D2 (D3, D4, D8, D12, D14, D15 and D16).
- $G\,E\,s=\mathrm{GInf}\,E\,s\times G_f$, where $\mathrm{GInf}\,E\,s$ has one copy of $\mathrm{USign}\,s$ for each infinite place and $G_f=\mathrm{Gf}\,E\,n$. Its `volume` is the product measure.
- Inside `namespace Space` there is a variable $V:\mathrm{Space}\,E\,n\,s$.
- $N:=$ `Core.numInfPlaces E`, the number of infinite places of $E$. Write $|n|$ for the cardinality of $n$.
- Write $\iota=V.\mathrm{ratEmbed}:U(V.J)\to G\,E\,s$, and $\mathrm{ht}=V.\mathrm{height}$.

## D1. `New.tsum_mul_measure_le_lintegral`

**Hypotheses, in order.**
- $G$ is a group with a measurable space structure and `MeasurableMul`. $I$ is a type, and it is countable.
- $\mu$ is a left-invariant measure on $G$.
- $y:I\to G$ and $B\subseteq G$ (implicit).
- $B$ is measurable.
- Disjointness: if $i,j\in I$, $z,z'\in B$ and $y_iz=y_jz'$, then $i=j$.
- $f:G\to\mathbb R_{\ge0}^\infty$ and $c\in\mathbb R^\infty_{\ge 0}$ (implicit).
- $c\ne\infty$.
- Comparison: $f(x)\le c\,f(xz)$ for all $x\in G$ and $z\in B$.

**Conclusion.**
$$\Bigl(\sum_{i\in I}{}' f(y_i)\Bigr)\mu(B)\le c\int^- f\,d\mu .$$

**Proof.**
1. Let $S_i=y_iB=\{x: y_i^{-1}x\in B\}$. Each $S_i$ is measurable, as the preimage of $B$ under a left multiplication. The $S_i$ are pairwise disjoint by the disjointness hypothesis.
2. Left invariance gives $\mu(S_i)=\mu(B)$, so $f(y_i)\mu(B)=\int_{S_i}f(y_i)\,d\mu$.
3. For $x\in S_i$ put $z=y_i^{-1}x\in B$. The comparison hypothesis gives $f(y_i)\le c f(y_iz)=c f(x)$. So $f(y_i)\mu(B)\le\int_{S_i}cf\,d\mu$.
4. Sum over $i$, pulling the constant $\mu(B)$ out of the sum.
5. Disjointness turns $\sum_i\int_{S_i}$ into $\int_{\bigcup_i S_i}$. This is at most $\int_G cf\,d\mu$, which equals $c\int f\,d\mu$ since $c\neq\infty$.

## D2. `New.TestFunction.exists_isLevel_invariant`

**Hypotheses.** A test function $\varphi\in\mathrm{TestFunction}(G_f)$.

**Conclusion.** There is a subgroup $J\le G_f$ such that:
- $J$ is a level (`IsLevel J`): it is open and contained in the standard level $K_0$;
- $\varphi(u^{-1}y)=\varphi(y)$ for all $u\in J$ and $y\in G_f$;
- $\varphi(yu)=\varphi(y)$ for all $u\in J$ and $y\in G_f$.

**Proof.**
1. The two-sided translation representation on test functions is smooth (`IsSmoothRep.eventually_fixed`). So the set of $p\in G_f\times G_f$ with $\mathrm{translate}(p)\varphi=\varphi$ is a neighbourhood of $(1,1)$.
2. Pull this back along the continuous maps $u\mapsto(u,1)$ and $u\mapsto(1,u)$. For $u$ near $1$, both $\mathrm{translate}(u,1)\varphi=\varphi$ and $\mathrm{translate}(1,u)\varphi=\varphi$ hold.
3. `exists_principalLevel_subset` gives a natural number $M\neq0$ with $\mathrm{principalLevel}\,n\,M$ contained in the set of $u$ satisfying both. Take $J=\mathrm{principalLevel}\,n\,M$.
4. `principalLevel_le_stdLevel` and `isOpen_principalLevel` give that $J$ is a level.
5. By `translate_apply`, $\mathrm{translate}(u,1)\varphi$ is $x\mapsto\varphi(u^{-1}x)$, and $\mathrm{translate}(1,u)\varphi$ is $x\mapsto\varphi(xu)$. The two invariance statements follow.

## D3. `New.norm_le_two_of_norm_sub_one_le`

**Statement.** For $z\in\mathrm{USign}\,s$ with $\|z-1\|\le1$, we have $\|z\|\le2$.

**Proof.** By the triangle inequality, $\|z\|\le\|1\|+\|z-1\|\le1+1=2$, using $\|1\|=1$.

## D4. `New.norm_mul_inv_sub_one_le`

**Statement.** Let $z,z'\in\mathrm{USign}\,s$ and $\delta\in\mathbb R$ with $\delta\le1$, $\|z-1\|\le\delta$ and $\|z'-1\|\le\delta$. Then $\|z'z^{-1}-1\|\le4\delta$.

**Proof.**
1. $z'z^{-1}-1=\bigl((z'-1)-(z-1)\bigr)z^{-1}$.
2. `U.norm_inv` gives $\|z^{-1}\|=\|z\|$. D3 applies since $\delta\le1$, so $\|z^{-1}\|\le2$.
3. Submultiplicativity gives $\|z'z^{-1}-1\|\le(\delta+\delta)\cdot2=4\delta$.

## D5. `New.levelBox`

**Definition.** `Nonempty n` is omitted. The explicit parameters are $E$, $s$, a real $\delta$ and a subgroup $J\le G_f$. It is the subset of $G\,E\,s$
$$\mathrm{levelBox}\,E\,s\,\delta\,J=\Bigl(\prod_{w\ \text{infinite place}}\{z\in \mathrm{USign}\,s:\ \|z-1\|\le\delta\}\Bigr)\times J ,$$
where $J$ is regarded as a subset of $G_f$.

## D6. `New.mem_levelBox`

**Statement.** `Nonempty n` is omitted. For real $\delta$, a subgroup $J$ and $z\in G\,E\,s$, with $z_w$ the component of $z$ at the infinite place $w$:
$$z\in\mathrm{levelBox}\,E\,s\,\delta\,J\iff \bigl(\forall w,\ \|z_w-1\|\le\delta\bigr)\ \wedge\ z_{f}\in J.$$

**Proof.** Unfold the definition, using membership in a product and in an indexed product.

## D7. `New.measurableSet_levelBox`

**Hypotheses.** `Nonempty n` is omitted. A real $\delta$ (explicit), a subgroup $J$ (implicit), and $J$ is open as a subset of $G_f$.

**Conclusion.** $\mathrm{levelBox}\,E\,s\,\delta\,J$ is measurable.

**Proof.** It is a product of measurable sets. Each place-factor is a sublevel set of a continuous function, hence closed, hence measurable. The finite product over places is measurable, and the open set $J$ is measurable.

## D8. `New.exists_le_mul_volume_levelBox`

**Hypotheses.** $s$ is explicit; $J$ is an open subgroup of $G_f$ (the openness hypothesis is explicit).

**Conclusion.** There is $v\in\mathbb R^\infty_{\ge0}$, $v\ne0$, such that for every real $D\ge1$:
$$v\le \mathrm{ofReal}\bigl((12D)^{2|n|^2N}\bigr)\cdot\mathrm{vol}\bigl(\mathrm{levelBox}\,E\,s\,D^{-1}\,J\bigr).$$

**Proof.**
1. Let $\mathrm{bigVol}=\mathrm{vol}\{z\in\mathrm{USign}\,s:\|z\|\le2\}$. It is nonzero by `measure_sublevel_ne_zero`, because $\|1\|<2$.
2. Set $v=\mathrm{bigVol}^{N}\cdot\mathrm{vol}(J)$. It is nonzero since $\mathrm{vol}(J)\neq0$: $J$ is open and contains $1$.
3. Fix $D\ge1$. Let $\mathrm{smallVol}=\mathrm{vol}\{z:\|z-1\|\le D^{-1}\}$ and $\mathrm{count}=\mathrm{ofReal}((12D)^{2|n|^2})$.
4. Apply `DiscreteSeries.measure_ball_le_covering` to the identity homomorphism of $\mathrm{USign}\,s$, with $y=1$, $R=2$ and $K=12D$. The requirement $3D\cdot 2^2\le12D$ holds. This gives $\mathrm{bigVol}\le\mathrm{count}\cdot\mathrm{smallVol}$.
5. By the product-measure formula, $\mathrm{vol}(\mathrm{levelBox})=\mathrm{smallVol}^{N}\cdot\mathrm{vol}(J)$.
6. Then
$$v\le(\mathrm{count}\cdot\mathrm{smallVol})^N\mathrm{vol}(J)=\mathrm{ofReal}\bigl((12D)^{2|n|^2N}\bigr)\mathrm{vol}(\mathrm{levelBox}).$$

## D9. `New.Space.instCountableGeneralLinearGroup`

**Statement.** `Nonempty n` is omitted (and $s$, $V$ do not appear). An instance: $\mathrm{GL}_n(E)$ is countable.

**Proof.** The map sending a unit to its underlying matrix is injective. The matrix type $\mathrm{Mat}_n(E)$ is countable, because $n$ is finite and $E$ is countable.

## D10. `New.Space.mulVec_eq_self_of_norm_sub_one_le`

**Hypotheses.** $V$ is the section variable; `Nonempty n` is omitted. In order:
- $x\in G\,E\,s$, $\gamma\in U(V.J)$ and $b\in\mathbb N$, all implicit.
- Put $t=x^{-1}\iota(\gamma)x$. Then $t_f\in\mathrm{stdLevel}\,E\,n$.
- For every infinite place $w$, $\|t_w-1\|\le\bigl((b+1)\,\mathrm{ht}(x)^2\bigr)^{-1}$.
- $y\in(V.\mathrm{move}\,x).\mathrm{latticeBall}(b\cdot\mathrm{ht}(x))$, i.e. $y$ lies in the base lattice of the moved space and its archimedean length is at most $b\,\mathrm{ht}(x)$.

**Conclusion.** $\gamma y=y$, where $\gamma$ acts on $y\in E^n$ by matrix–vector multiplication.

**Proof.**
1. Write $t$ as above and consider the adelic matrix $t.\mathrm{adeleMatrix}-1$. At each infinite place, the operator norm of its $w$-component is the norm in the hypothesis, hence at most $((b+1)\mathrm{ht}^2)^{-1}$.
2. Its finite-adele entries are integral, i.e. in $\hat O$. The entries of $t_f$ are in $\hat O$ by `mem_stdLevel`, and the entries of $1$ are $0$ or $1$.
3. `vecAtPoint_move_mulVec` gives $(V.\mathrm{move}\,x).\mathrm{vecAtPoint}(\gamma y-y)=1\cdot(t.\mathrm{adeleMatrix}-1)\,(V.\mathrm{move}\,x).\mathrm{vecAtPoint}(y)$.
4. `mem_and_norm_le_of_vecAtPoint` is applied with $W=V.\mathrm{move}\,x$ and scalar $N=1$. It gives that $\gamma y-y$ lies in the base lattice of $V.\mathrm{move}\,x$ and that $\|\mathrm{archCoords}(\gamma y-y)\|\le((b+1)\mathrm{ht}^2)^{-1}\cdot b\,\mathrm{ht}$.
5. Suppose $\gamma y\neq y$. Then `firstMinimum_le` bounds the first minimum of $V.\mathrm{move}\,x$ above by this archimedean length.
6. Since $\mathrm{ht}(x)>0$ (`height_pos`), $((b+1)\mathrm{ht}^2)^{-1}b\,\mathrm{ht}<\mathrm{ht}^{-1}$. By the definition of height, $\mathrm{ht}(x)^{-1}$ is exactly the first minimum of $V.\mathrm{move}\,x$. So the first minimum would be strictly smaller than itself, a contradiction.

## D11. `New.Space.exists_eq_one_of_norm_sub_one_le`

**Hypotheses.** $V$; `Nonempty n` is omitted.

**Conclusion.** There is a real $c\ge1$ such that for all $x\in G\,E\,s$ and $\gamma\in U(V.J)$, the following implies $\gamma=1$. Put $t=x^{-1}\iota(\gamma)x$. Then $t_f\in\mathrm{stdLevel}\,E\,n$, and $\|t_w-1\|\le(c\,\mathrm{ht}(x)^2)^{-1}$ for every infinite place $w$.

**Proof.**
1. `exists_short_basis_matrix` gives $b\in\mathbb N$ such that for every $x$ there is an invertible matrix $Y\in\mathrm{GL}_n(E)$ all of whose columns lie in $(V.\mathrm{move}\,x).\mathrm{latticeBall}(b\,\mathrm{ht}(x))$.
2. Take $c=b+1\ge1$.
3. D10 applies to each column of $Y$, so $\gamma$ fixes every column. Thus $\gamma Y=Y$.
4. Since $Y$ is invertible, cancelling gives $\gamma=1$.

## D12. `New.Space.exists_levelBox_disjoint`

**Hypotheses.** $V$ (with `Nonempty n`); a subgroup $J\le G_f$ (implicit); $J\le\mathrm{stdLevel}\,E\,n$.

**Conclusion.** There is a real $c\ge1$ such that the following holds for all $g,x\in G\,E\,s$, all $\gamma,\gamma'\in U(V.J)$, and all $z,z'$ in $\mathrm{levelBox}\,E\,s\,(c\,\mathrm{ht}(x)^2)^{-1}\,J$. If $g^{-1}\iota(\gamma)\,x\,z=g^{-1}\iota(\gamma')\,x\,z'$, then $\gamma=\gamma'$.

**Proof.**
1. Take $c_0$ from D11 and set $c=4c_0\ge1$.
2. From the assumed equality, $x^{-1}\iota(\gamma'^{-1}\gamma)\,x=z'z^{-1}$.
3. The radius $\delta=(4c_0\mathrm{ht}(x)^2)^{-1}$ is at most $1$, because $\mathrm{ht}\ge1$ (`one_le_height`).
4. The finite part of $z'z^{-1}$ lies in $J\subseteq\mathrm{stdLevel}$, since $J$ is a subgroup.
5. At each infinite place, D4 gives $\|(z'z^{-1})_w-1\|\le4\delta=(c_0\mathrm{ht}^2)^{-1}$.
6. D11, applied to $\gamma'^{-1}\gamma$, gives $\gamma'^{-1}\gamma=1$, so $\gamma=\gamma'$.

## D13. `New.Space.majorant`

**Definition.** `Nonempty n` is omitted (and $V$ does not appear). The explicit arguments are $\varphi:G_f\to\mathbb C$, $A\in\mathbb N$ and $y\in G\,E\,s$. The value is the real number
$$\mathrm{majorant}\,\varphi\,A\,y=\|\varphi(y_f)\|\cdot\Bigl(\bigl(\textstyle\prod_{w}\|y_w\|\bigr)^{A}\Bigr)^{-1},$$
where $y_w$ is the component of $y$ at the infinite place $w$, $y_f$ is the $G_f$-component, and $\|y_w\|$ is the operator norm.

## D14. `New.Space.majorant_le_mul_majorant_mul`

**Hypotheses, in order.**
- A function $\varphi:G_f\to\mathbb C$ and a subgroup $J\le G_f$ (implicit).
- Right invariance: $\varphi(yu)=\varphi(y)$ for all $u\in J$ and $y\in G_f$.
- $A\in\mathbb N$.
- A real $\delta\le1$ (implicit).
- $y\in G\,E\,s$.
- $z\in\mathrm{levelBox}\,E\,s\,\delta\,J$ (implicit).

**Conclusion.**
$$\mathrm{majorant}\,\varphi\,A\,y\le(2^{N})^{A}\,\mathrm{majorant}\,\varphi\,A\,(yz).$$

**Proof.**
1. Let $p=\prod_w\|y_w\|$ and $q=\prod_w\|(yz)_w\|$.
2. At each place $\|z_w-1\|\le\delta\le1$, so D3 gives $\|z_w\|\le2$. Hence $\|(yz)_w\|\le2\|y_w\|$, and $q\le2^Np$.
3. `le_prod_opNorm` gives $p\ge1$ and $q\ge1$, so both are positive.
4. Therefore $(p^A)^{-1}\le(2^N)^A(q^A)^{-1}$.
5. $(yz)_f=y_fz_f$ with $z_f\in J$, so the invariance hypothesis gives $\varphi((yz)_f)=\varphi(y_f)$.
6. Multiply the inequality of step 4 by $\|\varphi(y_f)\|$ and rewrite using step 5.

## D15. `New.Space.integrable_majorant`

**Hypotheses.** $\varphi$ is a test function on $G_f$ (its underlying function is used); $A\in\mathbb N$ (implicit); $8|n|^2<A$.

**Conclusion.** The function $y\mapsto\mathrm{majorant}\,\varphi\,A\,y$ is integrable on $G\,E\,s$ with respect to `volume`.

**Proof.**
1. On $\mathrm{USign}\,s$, `DiscreteSeries.integral_decay_le` is applied to the identity homomorphism with $y=1$ and exponent $A$. It shows $z\mapsto(2/\|z\|)^A$ is integrable. Multiplying by $(2^A)^{-1}$ shows $z\mapsto(\|z\|^A)^{-1}$ is integrable.
2. By `Integrable.fintype_prod`, the product over places, $z\mapsto\prod_w(\|z_w\|^A)^{-1}$, is integrable on $\mathrm{GInf}\,E\,s$.
3. A test function is locally constant, hence continuous, with compact support. So it is integrable on $G_f$, and so is its norm.
4. The product of an integrable function on the first factor and one on the second is integrable on $G\,E\,s$.
5. This product equals $\mathrm{majorant}\,\varphi\,A$, because $\prod_w(\|y_w\|^A)^{-1}=((\prod_w\|y_w\|)^A)^{-1}$.

## D16. `New.Space.exists_tsum_majorant_le`

**Hypotheses.** $V$ (with `Nonempty n`); a test function $\varphi$ on $G_f$.

**Conclusion.** There is $C\ge0$ such that for all $g,x\in G\,E\,s$, with $A=8|n|^2+1$,
$$\sum_{\gamma\in U(V.J)}{}'\ \mathrm{ofReal}\bigl(\mathrm{majorant}\,\varphi\,A\,(g^{-1}\iota(\gamma)x)\bigr)\le\mathrm{ofReal}\bigl(C\cdot \mathrm{ht}(x)^{4N|n|^2}\bigr).$$

**Proof.**
1. D2 gives a level $J$ for which $\varphi$ is right invariant. The left-invariance part is not used.
2. D12, applied with $J\le\mathrm{stdLevel}$ (from `IsLevel`), gives $c\ge1$.
3. D8 gives $v\ne0$.
4. Put $d=2|n|^2N$, $\mathrm{factor}=(2^N)^A$, and $\mathrm{bound}=\mathrm{ofReal}(\mathrm{factor})\cdot\int^-\mathrm{ofReal}(\mathrm{majorant}\,\varphi\,A)$. This is finite by D15, since $8|n|^2<A$.
5. Take $C=(12c)^d\,(\mathrm{bound}/v).\mathrm{toReal}\ge0$.
6. Fix $g,x$. Put $D=c\,\mathrm{ht}(x)^2\ge1$, using $\mathrm{ht}\ge1$. Let $B=\mathrm{levelBox}\,E\,s\,D^{-1}\,J$, and let $S$ be the left-hand sum.
7. Apply D1 to `volume` on $G\,E\,s$, with the family $\gamma\mapsto g^{-1}\iota(\gamma)x$, the set $B$, $f=\mathrm{ofReal}\circ\mathrm{majorant}\,\varphi\,A$, and constant $\mathrm{ofReal}(\mathrm{factor})$.
   - The index type $U(V.J)$ is countable, being a subtype of the countable group $\mathrm{GL}_n(E)$ (D9).
   - $B$ is measurable by D7.
   - The disjointness hypothesis is D12.
   - The comparison hypothesis is D14, using $D^{-1}\le1$.
   - This gives $S\cdot\mathrm{vol}(B)\le\mathrm{bound}$.
8. Let $\mathrm{cover}=(12D)^d$. D8 gives $v\le\mathrm{ofReal}(\mathrm{cover})\,\mathrm{vol}(B)$. Hence $S\,v\le\mathrm{ofReal}(\mathrm{cover})\,S\,\mathrm{vol}(B)\le\mathrm{ofReal}(\mathrm{cover})\cdot\mathrm{bound}$.
9. Divide by $v$. This is legitimate since $v\neq 0$ and $\mathrm{ofReal}(\mathrm{cover})\cdot\mathrm{bound}$ is finite. It gives $S\le\mathrm{ofReal}(\mathrm{cover})\,\mathrm{bound}/v=\mathrm{ofReal}\bigl(\mathrm{cover}\cdot(\mathrm{bound}/v).\mathrm{toReal}\bigr)$. The last equality uses that $\mathrm{bound}/v$ is finite.
10. Finally $\mathrm{cover}=(12c)^d\,\mathrm{ht}(x)^{2d}$ and $2d=4N|n|^2$. So $\mathrm{cover}\cdot(\mathrm{bound}/v).\mathrm{toReal}=C\,\mathrm{ht}(x)^{4N|n|^2}$, which is the claimed bound.
