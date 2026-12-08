---
module: "src/Lib/ClassField/HeckeL/IdelicThetaSum.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1edb9be926a2b2be04cdef83f673bbd99fa9a707b6b60843141cf758863f4b76", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 13, "verified": 2, "wrong": 8}
---

# Setting

- The module is one noncomputable section. D1 lies in the root namespace. D2–D23 lie in the namespace `New.ZetaIntegral`.
- The namespaces `NumberField`, `MeasureTheory`, `Measure`, `Metric`, `mixedEmbedding`, `Set`, `ENNReal`, `Module`, `Algebra`, `AddSubgroup`, `ContinuousLinearMap`, `Units` and `Continuous`, as well as `Real`, are open.
- Some declarations open classical decidability or pointwise notation for translates of sets. This changes no statement.
- After D2, the following ambient variables are in force. A declaration includes one only if its statement mentions it.
  - $K$ is a field with `NumberField K`. It is implicit and lives in an arbitrary universe (`Type*`, not forced into `Type`).
  - $r\in\mathbb R$ is explicit.
  - $d\in(\mathbb A_fK)^\times$ is explicit.
  - $a\in(\mathrm{mixedSpace}\,K)^\times\times(\mathbb A_fK)^\times$ is explicit.
- Notation and conventions:
  - $\mathbb A_fK$ is `New.𝔸f K`, the finite adeles. $\hat O$ is `New.Ô K`, the subring of integral finite adeles.
  - $\mathrm{mixedSpace}\,K$ is the mixed space of $K$. It is a real normed algebra whose real dimension is $[K:\mathbb Q]$. The map $\iota$ is `mixedEmbedding K`, the embedding $K\to\mathrm{mixedSpace}\,K$.
  - The product $\mathrm{mixedSpace}\,K\times\mathbb A_fK$ is a ring. `volume` on it is the product of the volume on the mixed space and the Haar measure on $\mathbb A_fK$.
  - For a pair $b$ of units, "$b.\mathrm{map\ val\ val}$" is the pair of underlying ring elements. It lies in $\mathrm{mixedSpace}\,K\times\mathbb A_fK$.
  - $j$ is the additive homomorphism $K\to\mathrm{mixedSpace}\,K\times\mathbb A_fK$, $x\mapsto(\iota x,\ x)$. Its range $j.\mathrm{range}$ is an additive subgroup. It acts on the product space by translation.
- Two private helper declarations are not listed.
  - `principalIdelesToRange` sends $b\in\mathrm{principalIdeles}\,K$ to $b.\mathrm{map\ val\ val}$, viewed as an element of $j.\mathrm{range}$. D16 supplies the membership.
  - `principalIdelesToRange_injective` says this map is injective, because `Units.val` is injective.
- The module also records a Polish-space structure on $\mathrm{mixedSpace}\,K$. This is an instance, not listed.

## D1. `abs_max_sub_max_le_mul_max`

Theorem. For real $r,\varepsilon,D,D'$ (all implicit) with $0<r$, $0<\varepsilon$ and $|D'-D|\le\varepsilon r/3$:
$$\Bigl|\max\bigl(\tfrac{r-\varepsilon r}{3}-D',0\bigr)-\max\bigl(\tfrac r3-D,0\bigr)\Bigr|\le\varepsilon\max(r-D,0).$$

Proof. Split on whether $r/3\le D$.
- Case $r/3\le D$. Then $D'\ge D-\varepsilon r/3\ge(r-\varepsilon r)/3$. So both maxima are $0$. The left side is $0$ and the right side is nonnegative.
- Case $D<r/3$. Then $\max(r/3-D,0)=r/3-D$ and $\max(r-D,0)=r-D$. Also $\varepsilon\cdot 2r/3\le\varepsilon(r-D)$.
  - The first maximum is at most $r/3-D$. This gives the upper bound, since the difference is then $\le0\le\varepsilon(r-D)$.
  - The first maximum is at least $\frac{r-\varepsilon r}3-D'\ge \frac r3-D-\frac{2\varepsilon r}3$. This gives the lower bound $-\varepsilon(r-D)$.

## D2. `New.ZetaIntegral.principalIdeles`

Definition. The argument $K$ is explicit, a field with `NumberField K`. It is a subgroup of $(\mathrm{mixedSpace}\,K)^\times\times(\mathbb A_fK)^\times$. It is the range of the homomorphism $K^\times\to(\mathrm{mixedSpace}\,K)^\times\times(\mathbb A_fK)^\times$ whose two components are the following:
- the map induced on units by $\iota$;
- `New.principalIdele`, the diagonal map $K^\times\to(\mathbb A_fK)^\times$.

## D3. `New.ZetaIntegral.ideleModule`

Definition. $K$ is implicit. It is a monoid homomorphism $(\mathrm{mixedSpace}\,K)^\times\times(\mathbb A_fK)^\times\to\mathbb R$. It is the `coprod` of two homomorphisms:
- $u\mapsto|N_{\mathrm{mixedSpace}K/\mathbb R}(u)|$, namely the absolute value composed with `Algebra.norm ℝ` and the coercion from units to elements;
- `New.finIdeleAbs`.

Thus $\mathrm{ideleModule}(u,v)=|N_{\mathbb R}(u)|\cdot\mathrm{finIdeleAbs}(v)$, by definition.

## D4. `New.ZetaIntegral.adelicTent`

Definition, simp lemma, with classical decidability. The explicit arguments are $r\in\mathbb R$, $d\in(\mathbb A_fK)^\times$ and $x\in\mathrm{mixedSpace}\,K\times\mathbb A_fK$. The value in $\mathbb R$ is
$$\mathrm{adelicTent}\ r\ d\ x=\begin{cases}\max\bigl(r-\mathrm{dist}(x_1,1),0\bigr)&\text{if }d\,(x_2-1)\in\hat O,\\0&\text{otherwise.}\end{cases}$$

## D5. `New.ZetaIntegral.ideleModule_pos`

Simp lemma. For explicit $a$, $0<\mathrm{ideleModule}\ a$.

Proof. $\mathrm{ideleModule}\ a=|N_{\mathbb R}(a_1)|\cdot\mathrm{finIdeleAbs}(a_2)$.
- The first factor is positive. $N_{\mathbb R}(a_1)$ is the image of a unit, hence nonzero.
- The second factor is positive by `New.ideleAbs_pos`.
- Apply `mul_pos`.

## D6. `New.ZetaIntegral.continuous_ideleModule`

Lemma, tagged `fun_prop`. The function `ideleModule` (with $K$ implicit) is continuous.

Proof.
- The infinite factor $u\mapsto|N_{\mathbb R}(u.\mathrm{val})|$ is continuous. It is the absolute value of a determinant, composed with the continuous multiplication map and `Units.val`.
- The finite factor is `ideleAbs` composed with the continuous map on units induced by $y\mapsto(1,y)$. It is continuous by `New.continuous_ideleAbs`.
- The product of the two, taken through the two projections, is continuous.

## D7. `New.ZetaIntegral.continuous_adelicTent`

Lemma, tagged `fun_prop`. For explicit $r,d$, the function `adelicTent r d` is continuous.

Proof.
- The set $\{x\mid d(x_2-1)\in\hat O\}$ is clopen. It is the preimage under a continuous map of $\hat O$. $\hat O$ is closed because it is compact (`New.isCompact_Ô`) and open (`New.isOpen_Ô`).
- The function is $\max(r-\mathrm{dist}(x_1,1),0)$ on this clopen set and $0$ off it. A continuous function times the indicator of a clopen set is continuous (`IsClopen.continuous_indicator`).

## D8. `New.ZetaIntegral.measurePreserving_idele_mul`

Theorem, with $a$ explicit (classical decidability). Multiplication $x\mapsto(a.\mathrm{map\ val\ val})\cdot x$ on $\mathrm{mixedSpace}\,K\times\mathbb A_fK$ is measure preserving from `volume` to $\mathrm{ofReal}\bigl((\mathrm{ideleModule}\ a)^{-1}\bigr)\cdot\mathrm{volume}$.

Proof.
- Infinite part. Multiplication by $a_1$ is measurable and linear. Its norm $N_{\mathbb R}(a_1)$ is nonzero. By `map_linearMap_addHaar_eq_smul_addHaar`, it carries `volume` to $\mathrm{ofReal}|N_{\mathbb R}(a_1)^{-1}|\cdot\mathrm{volume}$.
- Finite part. Rewrite $(\mathrm{finIdeleAbs}\ a_2)^{-1}$ using `New.genIndex_eq_inv_finIdeleAbs` and `New.genIndex_eq_inv_distribHaarChar`. Then apply `New.map_smul_eq_inv_distribHaarChar_smul` on $\mathbb A_fK$. Multiplication by $a_2$ carries `volume` to $\mathrm{ofReal}(\mathrm{finIdeleAbs}\ a_2)^{-1}\cdot\mathrm{volume}$.
- The target measure equals the product of the two scaled measures. Use the following facts: `prod_smul_left`, `prod_smul_right`, `smul_smul`, the product description of volume, `ENNReal.ofReal_mul`, the formula $\mathrm{ideleModule}\ a=|N a_1|\cdot\mathrm{finIdeleAbs}\ a_2$ (true by definition), $(xy)^{-1}=x^{-1}y^{-1}$ and `abs_inv`.
- Conclude with `MeasurePreserving.prod`.

## D9. `New.ZetaIntegral.ideleModule_principal_eq_one`

Simp lemma. For every $\gamma\in\mathrm{principalIdeles}\,K$, $\mathrm{ideleModule}(\gamma.\mathrm{val})=1$.

Proof.
- First, for $x\in K$, $N_{\mathbb R}(\iota x)=N_{\mathbb Q}(x)$. Write both norms as determinants of matrices (`norm_eq_matrix_det` for `latticeBasis K` and `integralBasis K`). Compare them using `leftMulMatrix_eq_repr_mul` and `latticeBasis_repr_apply`.
- Unfold the definitions. By `New.finIdeleAbs_principalIdele`, the finite factor is $|N_{\mathbb Q}x|^{-1}$.
- The product is $|N_{\mathbb Q}x|\cdot|N_{\mathbb Q}x|^{-1}=1$ (the `field` tactic).

## D10. `New.ZetaIntegral.dist_le_and_mem_of_adelicTent_ne_zero`

Theorem, with classical decidability. The explicit arguments are $r$ and $d$. The implicit argument is $x\in\mathrm{mixedSpace}\,K\times\mathbb A_fK$. The hypothesis is $\mathrm{adelicTent}\ r\ d\ x\ne0$. The conclusion is $\mathrm{dist}(x_1,1)\le r$ and $d(x_2-1)\in\hat O$.

Proof. Unfold `adelicTent`. If the membership fails, the value is $0$. If it holds, a nonzero maximum forces $r-\mathrm{dist}(x_1,1)>0$. This is done by `grind`.

## D11. `New.ZetaIntegral.hasCompactSupport_adelicTent_mul`

Theorem, with $r,d,a$ explicit. The function $x\mapsto\mathrm{adelicTent}\ r\ d\ ((a.\mathrm{map\ val\ val})\cdot x)$ on $\mathrm{mixedSpace}\,K\times\mathbb A_fK$ has compact support.

Proof. Take the product $K_\infty\times K_f$ of two sets.
- $K_\infty=\{x_1\mid a_1x_1\in\bar B(1,r)\}$. It is compact, as the preimage of a compact closed ball under the action of a unit.
- $K_f=\{x_2\mid a_2x_2\in\{y+1\mid dy\in\hat O\}\}$. It is compact for these reasons:
  - $\hat O$ is compact;
  - its preimage under multiplication by $d$ is compact;
  - translation by $1$ is continuous;
  - the preimage under the action of the unit $a_2$ is compact.

Now suppose the function is nonzero at $x$. By D10, $\mathrm{dist}(a_1x_1,1)\le r$ and $d(a_2x_2-1)\in\hat O$. Then $a_2x_2=(a_2x_2-1)+1$ lies in the image set. So $x\in K_\infty\times K_f$. Hence the function vanishes off this compact set (`HasCompactSupport.intro`).

## D12. `New.ZetaIntegral.abs_adelicTent_add_sub_le`

Theorem, with classical decidability. The explicit arguments are $r,d$. The implicit argument is $\varepsilon\in\mathbb R$. The hypotheses, in order, are:
- $0<r$;
- $0<\varepsilon$;
- explicit $x,w\in\mathrm{mixedSpace}\,K\times\mathbb A_fK$;
- $\|w_1\|\le\varepsilon r/3$;
- $d\,w_2\in\hat O$.

Conclusion:
$$\Bigl|\mathrm{adelicTent}\ \tfrac{r-\varepsilon r}{3}\ d\ (x+w)-\mathrm{adelicTent}\ \tfrac r3\ d\ x\Bigr|\le\varepsilon\cdot\mathrm{adelicTent}\ r\ d\ x.$$

Proof.
- $|\mathrm{dist}(x_1+w_1,1)-\mathrm{dist}(x_1,1)|\le\|w_1\|\le\varepsilon r/3$. This uses `abs_dist_sub_le` and `dist_self_add_left`.
- $d(x_2+w_2-1)\in\hat O\iff d(x_2-1)\in\hat O$, because $dw_2\in\hat O$.
- Unfold `adelicTent` and split on the membership.
  - If it holds, apply D1 with $D=\mathrm{dist}(x_1,1)$, $D'=\mathrm{dist}(x_1+w_1,1)$.
  - If it fails, all terms are $0$.

## D13. `New.ZetaIntegral.adelicBox`

Definition, with classical decidability. The explicit arguments are $d\in(\mathbb A_fK)^\times$ and $\rho\in\mathbb R$. It is the subset of $\mathrm{mixedSpace}\,K\times\mathbb A_fK$ given by the product of the open ball $B(0,\rho)$ with $\{y\in\mathbb A_fK\mid d\,y\in\hat O\}$.

## D14. `New.ZetaIntegral.isOpen_adelicBox`

Theorem. For explicit $d$ and $\rho$, `adelicBox d ρ` is open.

Proof. The ball is open. The set $\{y\mid dy\in\hat O\}$ is the preimage of the open set $\hat O$ (`New.isOpen_Ô`) under the continuous map $y\mapsto dy$. The product of open sets is open.

## D15. `New.ZetaIntegral.exists_principal_mul_mem_box`

Theorem, with classical decidability. The explicit arguments are $d$ and $a$. The implicit arguments are a set $F\subseteq\mathrm{mixedSpace}\,K\times\mathbb A_fK$ and $\rho\in\mathbb R$. The hypotheses are:
- `hF`: $F$ is an additive fundamental domain (`IsAddFundamentalDomain`) for the translation action of $j.\mathrm{range}$;
- `h_vol`: $\mathrm{volume}(F)<\mathrm{volume}\bigl(\{x\mid a.\mathrm{map\ val\ val}\cdot x\in B(0,\rho)\times\{y\mid dy\in\hat O\}\}\bigr)$.

Conclusion: there is $\gamma\in\mathrm{principalIdeles}\,K$ with $\|((a\gamma).\mathrm{map\ val\ val})_1\|<2\rho$ and $d\cdot((a\gamma).\mathrm{map\ val\ val})_2\in\hat O$.

Proof. This is a Blichfeldt-type argument.
- `volume` on the product is an additive Haar measure. $j.\mathrm{range}$ is countable.
- Let $S=\{x\mid a.\mathrm{map\ val\ val}\cdot x\in\mathrm{adelicBox}\ d\ \rho\}$. It is measurable by D8 and D14.
- `IsAddFundamentalDomain.exists_ne_zero_vadd_eq` gives $x,x'\in S$ and a nonzero $z\in j.\mathrm{range}$ with $z+x=x'$.
- Write $z=j(y)$. Then $y\ne0$. Let $\gamma$ be the image of the unit $y$.
- Infinite part: $\|a_1\iota(y)\|=\mathrm{dist}(a_1(\iota y+x_1),a_1x_1)<\rho+\rho=2\rho$.
- Finite part: $d\,a_2\,y$ is the difference of $d\,a_2(y+x_2)$ and $d\,a_2x_2$. Both lie in $\hat O$, so the difference does too.

## D16. `New.ZetaIntegral.map_val_val_mem_range_of_mem_principalIdeles`

Theorem. Let $b\in(\mathrm{mixedSpace}\,K)^\times\times(\mathbb A_fK)^\times$ be implicit, with $b\in\mathrm{principalIdeles}\,K$. Then $b.\mathrm{map\ val\ val}\in j.\mathrm{range}$.

Proof. Write $b$ as the image of some $x\in K^\times$. Then $x$ itself witnesses membership in the range.

## D17. `New.ZetaIntegral.discreteTopology_principalIdeles`

Theorem. The hypothesis is `h_disc`: $j.\mathrm{range}$ has the discrete topology. The conclusion is that `principalIdeles K` has the discrete topology.

Proof. The private map `principalIdelesToRange` into $j.\mathrm{range}$ is continuous. It is induced on subtypes by the product of the two continuous maps `Units.val`. It is also injective. A space with a continuous injection into a discrete space is discrete (`DiscreteTopology.of_continuous_injective`).

## D18. `New.ZetaIntegral.hasSum_adelicTent_mul_range`

Theorem. The explicit argument $d$ comes first. The hypotheses and arguments follow in order:
- `h_disc`: $j.\mathrm{range}$ is discrete;
- implicit $\rho$ with $\rho\le1$;
- explicit $b\in(\mathrm{mixedSpace}\,K)^\times\times(\mathbb A_fK)^\times$;
- explicit $\gamma\in\mathrm{principalIdeles}\,K$.

Conclusion: the family $y\mapsto\mathrm{adelicTent}\ \rho\ d\ \bigl((b\gamma.\mathrm{val}).\mathrm{map\ val\ val}\cdot y\bigr)$, indexed by $y\in j.\mathrm{range}$, has a `HasSum` with value
$$\sum'_{\gamma'\in\mathrm{principalIdeles}\,K}\mathrm{adelicTent}\ \rho\ d\ \bigl((\gamma'.\mathrm{val}\cdot b).\mathrm{map\ val\ val}\bigr).$$

Proof. Let $f(x)=\mathrm{adelicTent}\ \rho\ d\ ((b\gamma).\mathrm{map\ val\ val}\cdot x)$.
- The support of $f$ restricted to $j.\mathrm{range}$ lies in the range of $g$, where $g$ is `principalIdelesToRange`.
  - Since $\rho\le1$, $f(0)=0$. So a support point is $j(y)$ with $y\ne0$.
  - It is then the image of the unit $y$.
- $f$ has compact support (D11) and $j.\mathrm{range}$ is discrete. So the cofinite filter on the range tends to the cocompact filter (`tendsto_coe_cofinite_of_isDiscrete`). Hence $f$ restricted to the range has finite support, is summable, and the `HasSum` holds with value the `tsum`.
- Because $g$ is injective (`principalIdelesToRange_injective`) and the support lies in its range, the `tsum` over $j.\mathrm{range}$ equals $\sum'_{\gamma'}f(g\gamma')$.
- Now $f(g\gamma')=\mathrm{adelicTent}\ \rho\ d\ ((b\gamma\gamma').\mathrm{map\ val\ val})$. By commutativity of the unit group, this equals the expression with $(\gamma\gamma').\mathrm{val}\cdot b$.
- Reindex by the bijection $\gamma'\mapsto\gamma\gamma'$ (`Equiv.mulLeft`).

## D19. `New.ZetaIntegral.volume_preimage_idele_mul_adelicBox`

Theorem, with classical decidability. The explicit argument is $d$. The implicit arguments are $t,\rho\in\mathbb R$. The hypothesis is $0<t$. The explicit argument is $b\in(\mathrm{mixedSpace}\,K)^\times\times(\mathbb A_fK)^\times$. Then
$$\mathrm{volume}\bigl(\{x\mid b.\mathrm{map\ val\ val}\cdot x\in\mathrm{adelicBox}\ d\ (t\rho)\}\bigr)=\mathrm{ofReal}\bigl((\mathrm{ideleModule}\ b)^{-1}t^{\mathrm{finrank}_{\mathbb Q}K}\bigr)\cdot\mathrm{volume}(\mathrm{adelicBox}\ d\ \rho).$$

Proof.
- By D8, `measure_preimage` applies to the open set from D14, hence null-measurable. With `smul_apply` and `ENNReal.ofReal_mul`, the left side becomes $\mathrm{ofReal}(\mathrm{module}^{-1})\cdot\mathrm{volume}(\mathrm{adelicBox}\ d\ (t\rho))$. Here the inverse module is nonnegative.
- Unfold the box. The volume on the product is the product measure, and `prod_prod` applies.
- `addHaar_ball_mul_of_pos` gives $\mathrm{volume}(B(0,t\rho))=t^{\mathrm{finrank}_{\mathbb R}}\,\mathrm{volume}(B(0,\rho))$.
- The real dimension of the mixed space is $[K:\mathbb Q]$ (`mixedEmbedding.finrank`).
- Reassociate the product.

## D20. `New.ZetaIntegral.norm_setIntegral_vadd_sub_adelicTent_le`

Theorem, with pointwise notation. The explicit arguments are $r,d$. The implicit arguments are $R,t\in\mathbb R$. The hypotheses, in order, are:
- $0<R$, $0<t$, $0<r$;
- an implicit set $F$ with $F\subseteq\bar B(0,R)\times\hat O$;
- $F$ measurable, and $\mathrm{volume}(F)=1$;
- an implicit pair of units $c$ with $\|(c.\mathrm{map\ val\ val})_1\|<tr/3$;
- $d\,(c.\mathrm{map\ val\ val})_2\in\hat O$;
- an explicit $y\in j.\mathrm{range}$.

Conclusion, writing $c$ for $c.\mathrm{map\ val\ val}$:
$$\Bigl\|\int_{y+F}\mathrm{adelicTent}\ \tfrac{r-Rtr}{3}\ d\ (c\cdot x)\,dx-\mathrm{adelicTent}\ \tfrac r3\ d\ (c\cdot y)\Bigr\|\le Rt\cdot\mathrm{adelicTent}\ r\ d\ (c\cdot y).$$

Proof.
- `volume` on the product is Haar. Translation preserves it, so the restriction of `volume` to $y+F$ is a probability measure.
- The integrand has compact support, hence is integrable (D11).
- The integral is an average over a probability space. It lies in the closed ball (a convex set) with center $\mathrm{adelicTent}\ \frac r3\ d\ (cy)$ and radius $Rt\,\mathrm{adelicTent}\ r\ d\ (cy)$. This holds provided the integrand lies in that ball almost everywhere (`Convex.integral_mem`).
- Take $x=y+z$ with $z\in F$. Then $\|z_1\|\le R$ and $z_2\in\hat O$.
  - By `norm_mul_le_of_le`, $\|(cz)_1\|\le R\cdot tr/3$.
  - $d(cz)_2\in\hat O$, because $dc_2\in\hat O$ and $z_2\in\hat O$.
  - D12 with $\varepsilon=Rt$, base point $cy$ and increment $cz$ gives the required bound.

## D21. `New.ZetaIntegral.thetaSum`

Definition. The explicit arguments are $d\in(\mathbb A_fK)^\times$, $\rho\in\mathbb R$ and $b\in(\mathrm{mixedSpace}\,K)^\times\times(\mathbb A_fK)^\times$. The value in $\mathbb R$ is
$$\mathrm{thetaSum}\ d\ \rho\ b=\sum'_{\gamma\in\mathrm{principalIdeles}\,K}\mathrm{adelicTent}\ \rho\ d\ \bigl((\gamma.\mathrm{val}\cdot b).\mathrm{map\ val\ val}\bigr).$$
This is the unconditional `tsum`. It is $0$ when the family is not summable.

## D22. `New.ZetaIntegral.exists_abs_sub_thetaSum_le_mul_rpow`

Theorem, with pointwise notation. The explicit arguments are $r,d$. The hypotheses are $0<r$ and $r<1$. Conclusion: there exist $\delta>0$ and $C>0$ such that, for every $l>0$, there is $i\in\mathbb R$ with the following property. For every $b$ with $\mathrm{ideleModule}\ b=l$,
$$|i-\mathrm{thetaSum}\ d\ (r/3)\ b|\le C\,l^{\delta}\,\mathrm{thetaSum}\ d\ r\ b.$$
Here $l^\delta$ is a real power.

Proof.
- Setup.
  - `volume` on the product is Haar, and $j.\mathrm{range}$ is countable.
  - By `New.exists_hasFundDomain`, with the identity linear equivalence and the identity measure-preserving map, get $R>0$ with `HasFundDomain` for $j$ and the set $\bar B(0,R)\times\hat O$.
  - By `New.HasFundDomain.isCovolOneLattice`, $j.\mathrm{range}$ is discrete.
  - Unpack the definition to get a set $F\subseteq\bar B(0,R)\times\hat O$. It is measurable, with $\mathrm{volume}(F)=1$, and every point has a unique translate in $F$. This makes $F$ an additive fundamental domain for $j.\mathrm{range}$.
- Choice of $n$.
  - The open set $\mathrm{adelicBox}\ d\ (r/6)$ contains $0$, so its volume is nonzero.
  - Choose a natural number $n>0$ with $1<n\cdot\mathrm{volume}(\mathrm{adelicBox}\ d\ (r/6))$ (`exists_nat_pos_mul_gt`).
- Constants. Take $\delta=(\mathrm{finrank}_{\mathbb Q}K)^{-1}$ and $C=R\,n^{\delta}$. For $l>0$ put $t=(nl)^{\delta}>0$. Let $i$ be the integral of $\mathrm{adelicTent}\ \frac{r-Rtr}{3}\ d$ against the measure $\mathrm{ofReal}(l^{-1})\cdot\mathrm{volume}$.
- Fix $b$ with $\mathrm{ideleModule}\ b=l$.
  - Then $(\mathrm{ideleModule}\ b)^{-1}t^{\mathrm{finrank}}=n$.
  - By D19, $\mathrm{volume}(F)=1<\mathrm{volume}\{x\mid b\cdot x\in\mathrm{adelicBox}\ d\ (t\cdot r/6)\}$.
  - D15 gives $\gamma$ with $\|((b\gamma)\mathrm{map})_1\|<2\cdot tr/6=tr/3$ and $d((b\gamma)\mathrm{map})_2\in\hat O$.
  - Let $f_\rho(x)=\mathrm{adelicTent}\ \rho\ d\ ((b\gamma).\mathrm{map\ val\ val}\cdot x)$. D18 gives $\sum_{y\in j.\mathrm{range}}f_\rho(y)=\mathrm{thetaSum}\ d\ \rho\ b$ for $\rho=r$ and $\rho=r/3$.
  - Each $f_\rho$ is integrable (D11). Decomposing the integral over the translates $y+F$ (`hasSum_integral_measure`) gives $\sum_y\int_{y+F}f_\rho=\int f_\rho$.
  - Compare the two series termwise. D20 with $c=b\gamma$ gives $\bigl\|\int_{y+F}f_{(r-Rtr)/3}-f_{r/3}(y)\bigr\|\le Rt\,f_r(y)$. By `HasSum.norm_le_of_bounded`, $\bigl\|\int f_{(r-Rtr)/3}-\mathrm{thetaSum}\ d\ (r/3)\ b\bigr\|\le Rt\ \mathrm{thetaSum}\ d\ r\ b$.
  - D9 gives $\mathrm{ideleModule}(b\gamma)=l$. D8 for $b\gamma$ (via `integral_comp`) gives $i=\int f_{(r-Rtr)/3}$.
  - Finally $Rt=R\,n^\delta\,l^\delta$ by `Real.mul_rpow`. This gives the claimed bound.

## D23. `New.ZetaIntegral.exists_abs_sub_thetaSum_le`

Theorem, with pointwise notation. The explicit arguments are $r,d$. The hypotheses are $0<r$ and $r<1$. Inside the statement, a local function is introduced: $\Theta(\rho,b)=\sum'_{\gamma\in\mathrm{principalIdeles}\,K}\mathrm{adelicTent}\ \rho\ d\ ((\gamma.\mathrm{val}\cdot b).\mathrm{map\ val\ val})$. This is the same as `thetaSum d`.

Conclusion, a conjunction:
- `principalIdeles K` has the discrete topology;
- there exist $\delta>0$ and a real $C$ such that, for every $l>0$, there is $i\in\mathbb R$ with the following property. For every $b$ with $\mathrm{ideleModule}\ b=l$,
$$|i-\Theta(r/3,b)|\le C\,l^\delta\,|\Theta(r,b)|.$$

Proof.
- As in D22, use `New.exists_hasFundDomain` to get a fundamental-domain datum. Its lattice property (`New.HasFundDomain.isCovolOneLattice`) gives discreteness of $j.\mathrm{range}$. D17 then gives discreteness of `principalIdeles K`.
- Take $\delta$ and $C>0$ from D22, and for each $l>0$ its $i$.
- Here $\Theta(\cdot,b)=\mathrm{thetaSum}\ d\ \cdot\ b$. Replace $\mathrm{thetaSum}\ d\ r\ b$ on the right by its absolute value. This uses $x\le|x|$ and $C\,l^\delta\ge0$.
