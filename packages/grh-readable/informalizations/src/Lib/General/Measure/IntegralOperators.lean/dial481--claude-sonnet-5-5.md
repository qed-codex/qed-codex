---
module: "src/Lib/General/Measure/IntegralOperators.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "55ad3642c04403d3d4850dd27333c99cb34c74eaed155cc661ee0b391c7c41d0", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 16, "verified": 3, "wrong": 4}
---

# Account of the module

## Setting

The module has four sections. All type variables are universe-polymorphic. No type is required to lie in `Type` (universe 0).

**Section ProductMeasure.** The namespaces `MeasureTheory` and `Sigma` are open. The variables are:
- types $Y,\iota,\kappa,\alpha$ and a family of types $n(i)$ for $i\in\iota$;
- finiteness (`Fintype`) on $Y$, $\iota$, $\kappa$ and each $n(i)$;
- a `MeasureSpace` structure on $\alpha$ whose `volume` is σ-finite.

Function spaces such as $Y\to\alpha$ carry the product of the volume measures. D1–D3 are stated in the namespace `New`.

**Section LayerCake.** The namespaces `MeasureTheory`, `Set`, `Real` and `Filter` are open. The variables are:
- a measurable space $S$, a measure $\nu$ on $S$, and a function $u:S\to\mathbb R$;
- reals $K,A,c$, natural numbers $e,d$, and $V\in[0,\infty]$.

Natural numbers are cast to $\mathbb R$ in inequalities such as $ed<A$. The powers $R^e$ and $(\cdot)^d$ are natural-number powers. The power $u(s)^{-A}$ is a real power.

**Section CocompactIntegrable.** `MeasureTheory` is open. The variables are:
- groups $G,H$, each with a topology (no compatibility with the group law is assumed);
- a subgroup $\Gamma\le G$.

`Subgroup.IsCocompact` and `Subgroup.FixesLeft` are taken from the reference material.

**Section IntegralOperators.** The namespaces `MeasureTheory`, `Measure`, `Fin` and `Fintype` are open. All declarations are in namespace `New`. The variables are:
- types $V,Y,X,I,A$;
- a measurable space structure on $Y$ and a measure $\mu$ on $Y$;
- $V$ is a normed additive commutative group with a normed real vector space structure;
- a measurable space structure on $X$;
- $A$ is a monoid.

Each declaration uses only the variables it mentions. The definition `New.unitOrOne` is noncomputable. For $f:X\to Y\to Z$, the symbol $\uparrow f$ means the uncurried function on $X\times Y$.

---

## D1. `New.measurePreserving_sigma`

**Statement.** Let $e:(\Sigma i{:}\iota,\,n(i))\simeq Y$ be an equivalence. The map
$$(Y\to\alpha)\longrightarrow\prod_{i\in\iota}(n(i)\to\alpha),\qquad x\mapsto\big(i\mapsto(j\mapsto x(e\langle i,j\rangle))\big)$$
is measure preserving for the product (volume) measures.

**Proof.**
1. Show that the inverse of `MeasurableEquiv.piCurry` (for the constant family $\alpha$ over $\Sigma n$) is measure preserving. This inverse is the uncurrying map $\prod_i(n(i)\to\alpha)\to(\Sigma n\to\alpha)$.
   - Measurability is by `fun_prop`.
   - The image measure is identified with the product measure through the box characterisation `Measure.pi_eq`.
   - The preimage of a box $\prod_{\sigma}s_\sigma$ under uncurrying is the nested box $\prod_i\prod_j s_{\langle i,j\rangle}$.
   - Its measure is a product of products. This equals the product over $\Sigma n$ by `Fintype.prod_sigma`.
2. Compose the symmetric form of step 1 with the inverse of `volume_measurePreserving_piCongrLeft`, applied to the constant family $\alpha$ and the equivalence $e$. The composite is the stated map.

## D2. `New.measurePreserving_curry`

**Statement.** The measurable equivalence `MeasurableEquiv.curry` from $(\iota\times\kappa\to\alpha)$ to $(\iota\to\kappa\to\alpha)$ is measure preserving for the volume measures.

**Proof.** Apply D1 with $Y=\iota\times\kappa$, the constant family $n(i)=\kappa$, and $e=$ `Equiv.sigmaEquivProd`.

## D3. `New.measurePreserving_flip`

**Statement.** The transposition map $(\iota\to\kappa\to\alpha)\to(\kappa\to\iota\to\alpha)$ is measure preserving for the volume measures.

**Proof.**
1. Apply D1 with the index type $\kappa$, the constant family $n(k)=\iota$, and the equivalence $(\Sigma\_{:}\kappa,\iota)\simeq\iota\times\kappa$ obtained by composing `Equiv.sigmaEquivProd` with `Equiv.prodComm`. This gives the measure-preserving map $(\iota\times\kappa\to\alpha)\to(\kappa\to\iota\to\alpha)$ sending $x$ to $k\mapsto i\mapsto x(i,k)$.
2. Precompose with the inverse of D2, which uncurries. The composite is the transposition.

---

## D4. `New.lintegral_Ioc_rpow_sub_one`

**Statement.** For real $p>0$,
$$\int^-_{(0,1]}\mathrm{ofReal}\big(t^{p-1}\big)\,dt=\mathrm{ofReal}(p^{-1}),$$
with Lebesgue measure and real power.

**Proof.**
1. Since $-1<p-1$, `integral_rpow` together with $0^p=0$ gives $\int_0^1t^{p-1}\,dt=p^{-1}$.
2. Use `ofReal_integral_eq_lintegral_ofReal` to turn the lower integral into $\mathrm{ofReal}$ of the Bochner integral. The inputs are:
   - integrability, from interval integrability of $t^{p-1}$ for $p-1>-1$;
   - a.e. nonnegativity of $t^{p-1}$ on $(0,1]$.
3. Rewrite the integral over $(0,1]$ as the interval integral over $[0,1]$ and insert step 1.

## D5. `New.lintegral_rpow_neg_le_of_measure_sublevel_le`

**Statement.** Hypotheses, in order:
- $u$ is measurable;
- $u(s)\ge1$ for all $s$;
- $0\le K$;
- for every real $R\ge1$, $\nu\{s:u(s)\le R\}\le\mathrm{ofReal}\big((KR^e)^d\big)\cdot V$;
- $ed<A$;
- $A\le c\,(A-ed)$.

Conclusion:
$$\int^-_S\mathrm{ofReal}\big(u(s)^{-A}\big)\,d\nu\le\mathrm{ofReal}(K^dc)\cdot V.$$

**Proof.**
1. Preliminaries.
   - $A>0$, and $c\ge0$ by nonlinear arithmetic.
   - Put $p=A-ed>0$ and $M=\mathrm{ofReal}(K^d)\cdot V$.
   - Let $g(t)=M\cdot\mathrm{ofReal}(t^{p-1})$ for $t\le1$, and $g(t)=0$ for $t>1$.
2. Layer bound. For $t>0$, $\nu\{s:t\le u(s)^{-1}\}\cdot\mathrm{ofReal}(t^{A-1})\le g(t)$.
   - If $t\le1$: since $u\ge1$, the set equals $\{u\le t^{-1}\}$. Use the sublevel hypothesis with $R=t^{-1}\ge1$.
   - The real-power identity $(Kt^{-e})^d\,t^{A-1}=K^dt^{p-1}$ then yields $g(t)$.
   - If $t>1$: the set is empty, because $u^{-1}\le1$.
3. Chain.
   - Write $u^{-A}=(u^{-1})^A$.
   - The layer-cake formula `lintegral_rpow_eq_lintegral_meas_le_mul`, applied to the nonnegative measurable function $u^{-1}$, gives
     $$\int^-\mathrm{ofReal}(u^{-A})\,d\nu=\mathrm{ofReal}(A)\int^-_{t>0}\nu\{t\le u^{-1}\}\,\mathrm{ofReal}(t^{A-1})\,dt.$$
   - Replace $\mathrm{ofReal}(A)$ by the larger $\mathrm{ofReal}(cp)$, by the last hypothesis. Bound the integrand by $g$ using step 2.
   - Since $g$ is supported on $(-\infty,1]$, $\int^-_{t>0}g=M\int^-_{(0,1]}\mathrm{ofReal}(t^{p-1})\,dt$. By D4 this is $M\,\mathrm{ofReal}(p^{-1})$.
   - Finally $\mathrm{ofReal}(cp)\cdot M\cdot\mathrm{ofReal}(p^{-1})=\mathrm{ofReal}(K^dc)\cdot V$, using $p\ne0$ and nonnegativity.

## D6. `New.integrable_rpow_neg_of_measure_sublevel_le`

**Statement.** Hypotheses, in order: $u$ measurable; $u\ge1$; $0\le K$; $V\ne\infty$; the sublevel bound of D5; $ed<A$. Conclusion: $s\mapsto u(s)^{-A}$ is $\nu$-integrable.

**Proof.**
1. Apply D5 with $c=A/(A-ed)$. The hypothesis $A\le c(A-ed)$ then holds with equality, since $A-ed\ne0$. This gives $\int^-\mathrm{ofReal}(u^{-A})\le\mathrm{ofReal}(K^dA/(A-ed))\cdot V$.
2. $u^{-A}$ is a.e. strongly measurable, because $u$ is measurable.
3. By `hasFiniteIntegral_iff_ofReal` and nonnegativity of $u^{-A}$, finite integral reduces to finiteness of the lower integral. That finiteness follows from step 1 and $V\ne\infty$.

## D7. `New.integral_rpow_neg_le_of_measure_sublevel_le`

**Statement.** Hypotheses, in order: $u$ measurable; $u\ge1$; $0\le K$; $V\ne\infty$; the sublevel bound; $ed<A$; $A\le c(A-ed)$. Conclusion:
$$\int_Su(s)^{-A}\,d\nu\le K^d\,c\,V.\mathrm{toReal}.$$

**Proof.**
1. $c\ge0$ follows from the hypotheses.
2. By `integral_eq_lintegral_of_nonneg_ae`, the Bochner integral of the nonnegative a.e. strongly measurable $u^{-A}$ equals the `toReal` of $\int^-\mathrm{ofReal}(u^{-A})$.
3. Apply D5 and monotonicity of `toReal`. The finiteness required comes from $V\ne\infty$. This bounds the integral by $(\mathrm{ofReal}(K^dc)\cdot V).\mathrm{toReal}$.
4. By `ENNReal.toReal_mul` and `ENNReal.toReal_ofReal` (valid since $K^dc\ge0$), this equals $K^dc\,V.\mathrm{toReal}$.

## D8. `New.DiscreteSeries.integral_rpow_neg_le_of_measure_le`

**Statement.** Here $\nu,u,K,A,c,e,d,V$ are bound again as implicit arguments, with the same types as in the Setting. The hypotheses are those of D7, in the same order. The conclusion is a conjunction:
- $s\mapsto u(s)^{-A}$ is $\nu$-integrable;
- $\int u^{-A}\,d\nu\le K^dc\,V.\mathrm{toReal}$.

**Proof.** Pair D6 (which does not use the hypothesis on $c$) with D7.

---

## D9. `New.integrable_of_isCocompact`

**Statement.** Hypotheses, in order:
- $\Gamma$ is cocompact (`Subgroup.IsCocompact`);
- $G$ carries a measurable space structure in which open sets are measurable (`OpensMeasurableSpace`);
- $\mu$ is a finite measure on $G$;
- $F:G\to\mathbb C$ is continuous;
- $F$ is left-$\Gamma$-invariant (`Subgroup.FixesLeft`), i.e. $F(\gamma g)=F(g)$ for $\gamma\in\Gamma$ and $g\in G$.

Conclusion: $F$ is $\mu$-integrable.

**Proof.**
1. Take the compact $C$ from cocompactness. By `IsCompact.exists_bound_of_continuousOn`, there is $M$ with $\|F\|\le M$ on $C$.
2. Apply `Integrable.of_bound`. Measurability comes from continuity. For each $g$, choose $\gamma\in\Gamma$ with $\gamma g\in C$. Invariance gives $F(g)=F(\gamma g)$, so $\|F(g)\|\le M$. Finiteness of $\mu$ completes the argument.

## D10. `New.isCocompact_prod`

**Statement.** Let $\Delta\le H$ be a subgroup. If $\Gamma$ and $\Delta$ are cocompact, then the product subgroup $\Gamma\times\Delta\le G\times H$ (`Subgroup.prod`) is cocompact, with the product topology on $G\times H$.

**Proof.** Take compact sets $C\subseteq G$ and $D\subseteq H$ witnessing cocompactness. Then $C\times D$ is compact. Given $(g,h)$, pick $\gamma\in\Gamma$ with $\gamma g\in C$ and $\delta\in\Delta$ with $\delta h\in D$. Then $(\gamma,\delta)\in\Gamma\times\Delta$ and $(\gamma,\delta)(g,h)\in C\times D$.

---

## D11. `New.lintegral_pi_prod`

**Statement.** Let $\iota$ be a finite type. For each $i$ let $X_i$ be a measurable space with σ-finite measure $\mu_i$, and $f_i:X_i\to[0,\infty]$ measurable. Then
$$\int^-_{\prod_iX_i}\ \prod_if_i(x_i)\ d\Big(\textstyle\bigotimes_i\mu_i\Big)(x)=\prod_i\int^-_{X_i}f_i\,d\mu_i,$$
where $\bigotimes_i\mu_i$ is `Measure.pi`.

**Proof.** Classical logic is used.
1. If $\prod_iX_i$ is empty, some $X_i$ is empty. The left side is an integral over an empty type and equals $0$. The right side contains the factor $\int^-$ over the empty $X_i$, which is $0$, so it is $0$.
2. Otherwise fix a point $x_0$. For a finset $s\subseteq\iota$, show by induction that the iterated marginal integral (`lmarginal`) over the coordinates in $s$ of $x\mapsto\prod_{i\in s}f_i(x_i)$, evaluated at $x_0$, equals $\prod_{i\in s}\int^-f_i\,d\mu_i$.
   - The empty case is trivial.
   - For the inserting step, use `lmarginal_insert'`.
   - Integrating $\prod_{j\in\mathrm{insert}\,i\,s}f_j$ over the $i$-th coordinate, with the other coordinates fixed, gives $(\int^-f_i\,d\mu_i)\cdot\prod_{j\in s}f_j(x_j)$. Indeed, the indices $j\in s$ differ from $i$, so they are unaffected by the update. The constant factor comes out by `lintegral_mul_const`, using measurability of $f_i$.
   - Then apply the induction hypothesis and `lintegral_const_mul`.
3. Take $s=\iota$ and use `lintegral_eq_lmarginal_univ`.

## D12. `New.enorm_toReal_smul_le`

**Statement.** For $x\in[0,\infty]$ and $v\in V$: $\|x.\mathrm{toReal}\cdot v\|_e\le x\cdot\|v\|_e$.

**Proof.** Case split on $x$. If $x=\infty$, then `toReal` is $0$, so the left side vanishes. If $x$ is finite, use `enorm_smul`.

## D13. `New.integrable_toReal_smul`

**Statement.** Let $\varphi:Y\to[0,\infty]$ be measurable and $F:Y\to V$ a.e. strongly measurable for $\mu$. Assume $\int^-\varphi(y)\|F(y)\|_e\,d\mu<\infty$. Then $y\mapsto\varphi(y).\mathrm{toReal}\cdot F(y)$ is $\mu$-integrable.

**Proof.**
- Strong measurability: $\varphi.\mathrm{toReal}$ is measurable, hence a.e. strongly measurable, and it is combined with $F$ by scalar multiplication.
- Finite integral: by `lintegral_mono` and D12, the lower integral of the norm is at most $\int^-\varphi\|F\|_e$, which is finite by hypothesis.

## D14. `New.measurable_integral`

This lemma is tagged `fun_prop`.

**Statement.** Assume $\mu$ is s-finite, and $V$ carries a measurable space structure, is a Borel space, and is second countable. Let $f:X\to Y\to V$ with $\uparrow f$ measurable. Then $x\mapsto\int_Yf(x,y)\,d\mu(y)$ is measurable.

**Proof.** $\uparrow f$ is strongly measurable. By `StronglyMeasurable.integral_prod_right` the parametrised integral is strongly measurable, hence measurable.

---

## D15. `New.IsL2Contraction`

**Definition** (a `Prop`). The index type $I$ is finite (`Fintype I`). The explicit arguments are: a measure $m$ on $X$, measures $\mu$ and $n$ on $Y$, and a family of kernels $k:I\to X\to Y\to\mathbb C$.

The predicate holds iff the following is true. For every measurable $\varphi:Y\to\mathbb C$ and every real $C$ with $\|\varphi(y)\|\le C$ for all $y$,
$$\int^-_X\sum_{i\in I}\Big\|\int_Y\varphi(y)\,k_i(x,y)\,d\mu(y)\Big\|_e^2\,dm(x)\ \le\ \int^-_Y\|\varphi(y)\|_e^2\,dn(y).$$

## D16. `New.IsL2Contraction.prod`

**Statement.** Take extra types $X',Y',I'$, with measurable spaces on $X'$ and $Y'$, and finite $I,I'$. Let $m,n$ be measures as in D15, let $\mu$ be the ambient measure on $Y$, let $m'$ be a measure on $X'$, and let $\mu',n'$ be measures on $Y'$. All of $m,m',\mu,\mu',n,n'$ are s-finite. Let $k:I\to X\to Y\to\mathbb C$ and $k':I'\to X'\to Y'\to\mathbb C$. Hypotheses, in order:
- (`hk`) every $\uparrow(k_i)$ is measurable;
- (`hk'`) every $\uparrow(k'_i)$ is measurable;
- (`hi`) every $k_i(x,\cdot)$ is $\mu$-integrable;
- (`hi'`) every $k'_i(x,\cdot)$ is $\mu'$-integrable;
- (`h`) $(m,\mu,n,k)$ is an L2 contraction in the sense of D15;
- (`h'`) $(m',\mu',n',k')$ is an L2 contraction.

Conclusion: the quadruple consisting of $m\otimes m'$, $\mu\otimes\mu'$, $n\otimes n'$ (`Measure.prod`) and the kernel family indexed by $I\times I'$,
$$(i,i')\mapsto\big((x,x'),(y,y')\big)\mapsto k_i(x,y)\,k'_{i'}(x',y'),$$
is an L2 contraction.

**Proof.** Fix $\varphi$ and $C$ as in D15.
1. Put $\psi_i(x,y')=\int_Y\varphi(y,y')\,k_i(x,y)\,d\mu(y)$. Then $\|\psi_i(x,y')\|\le\int_YC\|k_i(x,y)\|\,d\mu(y)$, by `norm_integral_le_of_norm_le`, integrability of $C\|k_i(x,\cdot)\|$, and $\|\varphi\|\le C$.
2. Fubini step (`integral_prod_symm`). For $x=(x_1,x_2)$,
$$\int\varphi\cdot\big(k_i(x_1,\cdot)\,k'_{i'}(x_2,\cdot)\big)\,d(\mu\otimes\mu')=\int_{Y'}\psi_i(x_1,y')\,k'_{i'}(x_2,y')\,d\mu'(y').$$
   The required integrability is that of the product of the two integrable kernels, multiplied by the bounded measurable $\varphi$. Then use `integral_mul_const`.
3. Rewrite the sum over $I\times I'$ as a double sum, then chain:
   - The integral over $X\times X'$ is at most the iterated integral $\int^-_x\int^-_{x'}$ (`lintegral_prod_le`).
   - Move $\sum_i$ outside the inner integral (`lintegral_finsetSum`).
   - Bound each inner integral by `h'` applied to $\psi_i(x,\cdot)$ with the bound $\int C\|k_i(x,\cdot)\|\,d\mu$. This gives $\int^-_{y'}\|\psi_i(x,y')\|_e^2\,dn'$.
   - Move the sum back inside and swap the order of integration (`lintegral_lintegral_swap`). This yields $\int^-_{y'}\int^-_x\sum_i\|\psi_i(x,y')\|_e^2\,dm\,dn'$.
   - Apply `h` to $y\mapsto\varphi(y,y')$ with bound $C$. This bounds the expression by $\int^-_{y'}\int^-_y\|\varphi(y,y')\|_e^2\,dn\,dn'$.
   - Identify this with $\int^-\|\varphi\|_e^2\,d(n\otimes n')$ by `lintegral_prod_symm`.

   Measurability side conditions are discharged by `fun_prop`.

## D17. `New.IsL2Contraction.of_comp_equiv`

**Statement.** Take $X',Y',I'$ as in D16: measurable spaces on $X'$ and $Y'$, finite $I,I'$. Let $m,m'$ be measures on $X,X'$, let $n$ be a measure on $Y$, and let $\mu',n'$ be measures on $Y'$. Let $k:I\to X\to Y\to\mathbb C$ and $k':I'\to X'\to Y'\to\mathbb C$. The explicit argument is an equivalence $E_I:I'\simeq I$. The implicit arguments are measurable equivalences $E_X:X'\simeq X$ and $E_Y:Y'\simeq Y$. Hypotheses, in order:
- (`hm`) $E_X$ is measure preserving from $m'$ to $m$;
- (`hμ`) $E_Y$ is measure preserving from $\mu'$ to $\mu$;
- (`hn`) $E_Y$ is measure preserving from $n'$ to $n$;
- (`h_kernel`) $k_{E_I(i)}(E_Xx,E_Yy)=k'_i(x,y)$ for all $i,x,y$;
- (`h`) $(m',\mu',n',k')$ is an L2 contraction.

Conclusion: $(m,\mu,n,k)$ is an L2 contraction.

**Proof.**
1. Introduce $\varphi$ and $C$.
2. Express $m,\mu,n$ as image measures of $m',\mu',n'$ (using `map_eq`).
3. Use `lintegral_map_equiv` and `integral_map_equiv`.
4. Reindex the finite sum by $E_I$ (`Equiv.sum_comp`) and rewrite the kernel by `h_kernel`.
5. The goal is then exactly `h` applied to $\varphi\circ E_Y$ with the same bound $C$. Measurability is by `fun_prop`.

## D18. `New.IsL2Contraction.pi_fin`

**Statement.** Let $N\in\mathbb N$. For $j\in\mathrm{Fin}\,N$ let $I_j$ be a finite type, $m_j$ a measure on $X$, and $\mu_j,n_j$ measures on $Y$. All these measures are σ-finite. Let $k_j:I_j\to X\to Y\to\mathbb C$. Hypotheses, in order:
- (`hk`) every $\uparrow(k_j(i))$ is measurable;
- (`hi`) every $k_j(i)(x,\cdot)$ is $\mu_j$-integrable;
- (`h`) for each $j$, $(m_j,\mu_j,n_j,k_j)$ is an L2 contraction.

Conclusion: the quadruple consisting of the product measures $\bigotimes_jm_j$, $\bigotimes_j\mu_j$, $\bigotimes_jn_j$ (`Measure.pi`) and the kernel family indexed by $i\in\prod_jI_j$,
$$(x,y)\mapsto\prod_{j}k_j(i_j)(x_j,y_j)\quad(x:\mathrm{Fin}\,N\to X,\ y:\mathrm{Fin}\,N\to Y),$$
is an L2 contraction.

**Proof.** Induction on $N$.
- $N=0$. Unfold the definition. The product measures over an empty index type are Dirac measures (`pi_of_empty`) and the empty product is $1$. `simp` closes the goal.
- Step $N+1$.
  - Define the tail kernel $k'$ using the indices $j.\mathrm{succ}$.
  - The induction hypothesis, applied to the shifted families, shows the tail is an L2 contraction.
  - The tail kernels are integrable for the tail product measure, since a finite product of integrable functions is integrable (`Integrable.fintype_prod`).
  - Let $E_X$ and $E_Y$ be the inverses of `MeasurableEquiv.piFinSuccAbove` at index $0$. They identify $X\times(\mathrm{Fin}\,N\to X)$ with $(\mathrm{Fin}(N{+}1)\to X)$, and likewise for $Y$.
  - The index equivalence is `consEquiv`, from $I_0\times\prod_jI_{j+1}$ to $\prod_jI_j$.
  - The kernel identity, that the product over $\mathrm{Fin}(N{+}1)$ splits as $k_0(i_1)(x_1,y_1)$ times the tail kernel at $(i_2,x_2,y_2)$, follows from `prod_univ_succ`.
  - Apply D17 with the facts `measurePreserving_piFinSuccAbove` (inverted) for $m$, $\mu$, $n$. The contraction hypothesis for the split form comes from D16 applied to `h 0` and the tail. Its measurability hypothesis comes from `hk 0` and `fun_prop`, and its integrability hypotheses come from `hi 0` and the tail integrability above.

## D19. `New.IsL2Contraction.pi`

**Statement.** This is the same as D18 with $\mathrm{Fin}\,N$ replaced by an arbitrary finite index type $\iota$ with decidable equality. The data are: finite types $I_v$; σ-finite measures $m_v$ on $X$ and $\mu_v,n_v$ on $Y$; and kernels $k_v:I_v\to X\to Y\to\mathbb C$. Hypotheses, in order:
- `hk`: every $\uparrow(k_v(i))$ is measurable;
- `hi`: every $k_v(i)(x,\cdot)$ is $\mu_v$-integrable;
- `h`: each $(m_v,\mu_v,n_v,k_v)$ is an L2 contraction.

Conclusion: the quadruple consisting of the product measures $\bigotimes_vm_v$, $\bigotimes_v\mu_v$, $\bigotimes_vn_v$ and the kernel family indexed by $i\in\prod_vI_v$,
$$(x,y)\mapsto\prod_{v\in\iota}k_v(i_v)(x_v,y_v)\quad(x:\iota\to X,\ y:\iota\to Y),$$
is an L2 contraction.

**Proof.**
1. Let $e:\mathrm{Fin}(\mathrm{card}\,\iota)\simeq\iota$ be the inverse of `equivFin`.
2. Kernel compatibility. Transport via `Equiv.piCongrLeft` for the indices and `MeasurableEquiv.piCongrLeft` for $X$ and $Y$. The product over $v\in\iota$ of the transported kernels then equals $\prod_jk_{e(j)}(i_j)(x_j,y_j)$ over $j\in\mathrm{Fin}(\mathrm{card}\,\iota)$. This follows by reindexing the product with `Equiv.prod_comp`.
3. Apply D17 with $E_I$ the transported index equivalence, and with `measurePreserving_piCongrLeft` for $m$, $\mu$, $n$. Its remaining hypothesis is D18 applied to the reindexed families $j\mapsto k_{e(j)}$ and so on.

---

## D20. `New.padTuple`

**Definition.** The implicit parameters are a type $C$ with a `One` structure and $n\in\mathbb N$. The explicit arguments are $c:\mathrm{Fin}\,n\to C$, $t\in C$ and $a\in\mathbb N$. The value in $C$ is:
- $c(a)$ if $a<n$ (with $a$ read as an element of $\mathrm{Fin}\,n$);
- otherwise $t$, if $a=n$;
- otherwise $1$.

So the tuple $c$ is extended by $t$ at position $n$ and by $1$ at all later positions.

## D21. `New.unitOrOne`

**Definition** (noncomputable; classical decidability of being a unit). For a monoid $A$ and $c\in A$, the value is an element of the unit group $A^\times$. If $c$ is a unit, it is the unit corresponding to $c$ (`IsUnit.unit`). Otherwise it is $1$.

## D22. `New.unitOrOne_val`

This is a simp lemma.

**Statement.** For $c\in A^\times$, applying `unitOrOne` to the underlying element of $c$ gives back $c$.

**Proof.** Unfold the definition and simplify. The underlying element is a unit, and the unit constructed from it is $c$.

## D23. `New.continuousAt_unitOrOne`

**Statement.** Let $c\in A^\times$. Suppose $A$ carries a topology and satisfies `IsOpenUnits`, so that the coercion $A^\times\to A$ is an open embedding. Then `unitOrOne`$:A\to A^\times$ is continuous at the point $c\in A$. The topology on $A^\times$ is the standard one on units.

**Proof.** Since the coercion is an open embedding, `IsOpenEmbedding.continuousAt_iff` reduces the claim to continuity at $c$ of the composite of `unitOrOne` with the coercion. By D22 this composite is the identity of $A^\times$, which is continuous.
