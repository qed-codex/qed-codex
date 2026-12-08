---
module: "src/Lib/DiscreteSeries/Haar/TotalMass.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5a5e6e00a97e0f647d7d518e2b90dff10c02e47af0f663479878cb8121dc4319", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 22, "undecided": 11, "verified": 9, "wrong": 2}
---

# Account of the module

## Setting

- Everything in the first part lies in `namespace New`. The notations opened are `Matrix`, `MeasureTheory`, `Measure`, `Fintype`, `Real`, `Complex`, `Set` and `ComplexOrder`.
- Ambient variables are $\kappa, n, n'$, each a type in `Type` (not an arbitrary universe).
  - Each of $\kappa,n,n'$ is a `Fintype`.
  - $n$ and $n'$ also have `DecidableEq`. $\kappa$ gets `DecidableEq` only where D1 asks for it.
- Matrix spaces carry the product measure `volume`. Complex vectors $\kappa\to\mathbb C$ carry the product Lebesgue measure.
- $U(J)$ is the unitary group `New.U J` of a complex matrix $J$ (those $g\in GL_n(\mathbb C)$ with $g^*Jg=J$).
  - Its `volume` is `New.haarU J`, via the instance `New.measureSpaceU`.
  - $U(1)$ means $J=1$.
- `New.gramCoords J Y` denotes the real coordinates of the Gram matrix $Y^*JY$. `New.hermOfReal` is the hermitian matrix with given real coordinates.
- Only `New.outerCoords` (D5) is marked noncomputable. D7 is an ordinary definition.
- The module ends `namespace New` after D13. It then opens a second section, "HaarCovering", whose declarations are D14–D22.
  - This section opens `New`, `U`, `MeasureTheory`, `ENNReal`, `Fintype` and `Matrix.Norms.L2Operator`. The last one makes the norm on $n\times n$ complex matrices the $L^2$ operator norm.
  - Its variables are: $n$ a type in `Type` with `Fintype` and `DecidableEq`; $J$ a complex $n\times n$ matrix with `IsHermitianInvolution J` ($J^*=J$, $J^2=1$); $S$ a type in `Type` that is a group with a `MeasurableSpace`.
  - Only the variables a declaration mentions are actually in force for it.
  - D14 explicitly omits the hypothesis on $J$.
  - The topology on $U(J)$ is the subtype topology from $GL_n(\mathbb C)$.
  - D19–D22 are in namespace `New.DiscreteSeries`. D17 and D18 are named `New.…` although they sit in the second section.

---

## D1. `New.exists_unitary_mulVec_eq`

Let $\kappa$ be a finite type with decidable equality. Let $\omega,v:\kappa\to\mathbb C$ with $\bar\omega^{T}\omega=\bar v^{T}v$, written `star ω ⬝ᵥ ω = star v ⬝ᵥ v`. Here $\omega$ is explicit and $v$ implicit, and the equality is hypothesis `h_norm`. Then there exists $u\in U(1)\subset GL_\kappa(\mathbb C)$ (a unitary matrix) with $u\,\omega=v$.

Proof.
- If $\omega=0$, then $\bar v^Tv=0$, so $v=0$. Take $u=1$.
- Otherwise $v\neq0$, since $v=0$ would force $\bar\omega^T\omega=0$.
- Apply `New.witt` over $\mathbb C$ with $z=i$. Then $z-\bar z=2i$ is a unit.
- Take $J=1$, which is hermitian and a unit. Take $X$ and $Y$ to be the one-column matrices `replicateCol Unit ω` and `replicateCol Unit v`.
  - Their left inverses come from `New.HasLeftInv.of_ne_zero`.
  - The Gram equality $X^*X=Y^*Y$ is the $1\times1$ form of `h_norm`.
- This gives $u\in U(1)$ with $u\cdot\mathrm{col}(\omega)=\mathrm{col}(v)$. Convert columns back to vectors using `replicateCol_mulVec` and injectivity of `replicateCol`.

## D2. `New.volume_map_normSq_Iio`

Assume $\kappa$ is nonempty. For $a\in\mathbb R$, the pushforward of Lebesgue measure on $\kappa\to\mathbb C$ under $\omega\mapsto\|\bar\omega^T\omega\|$ (the norm of a complex number) satisfies
$$\mathrm{vol.map}(\ldots)(\,(-\infty,a)\,)=\mathrm{ofReal}(\sqrt a)^{\,2\,|\kappa|}\cdot \mathrm{ofReal}\!\Big(\frac{\pi^{|\kappa|}}{|\kappa|!}\Big).$$

Proof.
- First show the volume of $\{\omega:(\sum_i\|\omega_i\|^2)^{1/2}<\sqrt a\}$ equals the right side. Use `Complex.volume_sum_rpow_lt` with exponent $2$ and radius $\sqrt a$, then $\Gamma(k+1)=k!$ and $1+1=2$.
- Then identify the preimage of $(-\infty,a)$ with that set. Use `Fock.star_dotProduct_self_eq_norm_sq` and the Euclidean norm-squared formula, discharging measurability and positivity side conditions by simp.

## D3. `New.integral_sphereDensity_div_two`

For $k\in\mathbb N$ with $0<k$ and $a\in\mathbb R$:
$$\int_0^a \tfrac12\,\mathrm{sphereDensity}(k,r)\,dr=a^k\,\frac{\pi^k}{k!}.$$
Recall $\mathrm{sphereDensity}(k,r)=2\pi^k r^{k-1}/(k-1)!$.

Proof. Write $k=m+1$, then simplify using $(m+1)!=(m+1)\,m!$ and field arithmetic.

## D4. `New.measurePreserving_normSq_sphereDensity`

Assume $\kappa$ is nonempty. The map $\omega\mapsto\|\bar\omega^T\omega\|$ from $\kappa\to\mathbb C$ is measure-preserving from `volume` to the measure on $\mathbb R$
$$\big(\mathrm{vol}|_{(0,\infty)}\big).\mathrm{withDensity}\big(r\mapsto \mathrm{ofReal}(\mathrm{sphereDensity}(|\kappa|,r)/2)\big).$$

Proof.
- Measurability is by `fun_prop`.
- Equality of the pushforward and the target is by `ext_of_generateFrom_of_iUnion`. Use the π-system of rays $(-\infty,a)$, which generates the Borel σ-algebra, and the exhausting sets $(-\infty,n)$.
- Finiteness on $(-\infty,n)$ follows from D2.
- For a ray $(-\infty,a)$:
  1. Compute the target's value by `withDensity_apply'` and restriction.
  2. Use $(-\infty,a)\cap(0,\infty)=(0,\sqrt a^2)$ and pass to $(0,\sqrt a^{2}]$.
  3. Turn the lintegral of a nonnegative continuous density into `ofReal` of an interval integral.
  4. Evaluate it with D3 (using $|\kappa|>0$).
  5. Rearrange with `ofReal_mul` and `ofReal_pow`, obtaining the expression in D2.

## D5. `New.outerCoords`

Noncomputable definition. For $w:n\to\mathbb C$ (a vector, with $n$ finite with decidable equality),
$$\mathrm{outerCoords}(w)=\mathrm{skewCoords}\big(i\cdot (w\,\bar w^{T})\big)\in M_n(\mathbb R).$$
Here $w\bar w^T$ is `vecMulVec w (star w)`, the matrix $(w_a\overline{w_b})_{a,b}$. The map `New.skewCoords` is the real-linear coordinate map defined in the reference material.

## D6. `New.continuous_outerCoords`

The map $\mathrm{outerCoords}:(n\to\mathbb C)\to M_n(\mathbb R)$ is continuous. It is tagged `fun_prop`.

Proof. It is the composite of the continuous map $w\mapsto i\,w\bar w^T$ (by `fun_prop`) with the linear map `skewCoords`, which is continuous because its domain is finite-dimensional.

## D7. `New.HasGramDensity`

Definition of a `Prop`. The parameters are $W\subseteq M_n(\mathbb R)$ and $c\in[0,\infty]$ (ENNReal), both explicit. It states that for every $G:M_n(\mathbb R)\to[0,\infty]$ that is measurable and whose support is contained in $W$,
$$\int^-_{Y\in M_n(\mathbb C)}G(\mathrm{gramCoords}\,1\,Y)\,dY \;=\; c\int^-_{t\in M_n(\mathbb R)}G(t)\,dt.$$

## D8. `New.HasGramDensity.lintegral_conjTranspose_mulVec`

Hypotheses, in order:
- $W\subseteq M_{n'}(\mathbb R)$ and $c\in[0,\infty]$ (implicit);
- `hW`: `HasGramDensity W c`;
- an equivalence $e:n'\oplus\mathrm{Unit}\simeq n$ (explicit);
- $v:n\to\mathbb C$ and $r\in\mathbb R$ (implicit);
- $0<r$;
- $\bar v^Tv=r$ (as a complex number);
- a measurable $F:M_{n'}(\mathbb R)\times(n'\to\mathbb C)\to[0,\infty]$;
- `h_supp`: for all $p$ in the support of $F$, $p_1-r^{-1}\,\mathrm{outerCoords}(p_2)\in W$.

Conclusion:
$$\mathrm{ofReal}(r^{|n'|})\int^-_{Y\in M_{n\times n'}(\mathbb C)}F(\mathrm{gramCoords}\,1\,Y,\;Y^*v)\,dY=c\int^-_{p}F(p)\,dp.$$

Proof.
1. Put $v_0=\sqrt r\,e_{e(\mathrm{inr})}$. Then $\bar v_0^Tv_0=r$. By D1 there is $u\in U(1)$ with $uv_0=v$.
2. Define $\mathrm{rows}(X,w)=(\mathrm{joinCol}\,e\,(X^*,w))^*$, which is $n\times n'$. The map $p\mapsto u\cdot\mathrm{rows}(p)$ is measure-preserving. It is a composite of `measurePreserving_conjTranspose`, `measurePreserving_joinCol` and `measurePreserving_U_mul`.
3. Gram identity.
   - $\mathrm{rows}(X,w)^*\mathrm{rows}(X,w)=X^*X+w\bar w^T$.
   - By `gramCoords_U_mul`, $\mathrm{gramCoords}\,1(u\,\mathrm{rows}(X,w))=\mathrm{gramCoords}\,1\,X+\mathrm{outerCoords}\,w$.
4. Also $(u\,\mathrm{rows}(X,w))^*v=\sqrt r\,w$. This uses $u^*u=1$ and the definition of $v_0$.
5. Also $r^{-1}\mathrm{outerCoords}(\sqrt r\,w)=\mathrm{outerCoords}(w)$.
6. For fixed $w$, apply `hW` to $t\mapsto F(t+\mathrm{outerCoords}\,w,\sqrt r\,w)$. By step 5 and `h_supp` its support lies in $W$. Together with translation invariance of Lebesgue measure this gives
   $$\int^-_XF(\mathrm{gramCoords}\,X+\mathrm{outerCoords}\,w,\sqrt r\,w)=c\int^-_tF(t,\sqrt r\,w).$$
7. Calculation.
   - Transport the left side via step 2 and steps 3–4, then use Fubini (`volume_eq_prod`, `lintegral_prod_symm'`). The left side becomes $\mathrm{ofReal}(r^{|n'|})\int^-_w\int^-_XF(\ldots)$.
   - Apply step 6.
   - Substitute $w\mapsto\sqrt r\,w$, the real-linear map $T=\sqrt r\cdot\mathrm{id}$ on $n'\to\mathbb C$ with $\det T=r^{|n'|}$. Use `lintegral_eq_abs_det_mul_comp`.
   - Finally apply Fubini once more to get $c\int^-F$.

## D9. `New.HasGramDensity.succ`

Hypotheses, in order:
- $W\subseteq M_{n'}(\mathbb R)$ and $c$ (implicit);
- `hW`: `HasGramDensity W c`;
- $e:n'\oplus\mathrm{Unit}\simeq n$ (explicit);
- a homeomorphism $\varphi:M_n(\mathbb R)\simeq_t M_{n'}(\mathbb R)\times(n'\to\mathbb C)\times\mathbb R$ (implicit);
- `φ_vol`: $\varphi$ is measure-preserving for `volume`;
- `φ_gram`: for all $Y\in M_{n\times n'}(\mathbb C)$ and $v:n\to\mathbb C$,
  $$\varphi(\mathrm{gramCoords}\,1(\mathrm{joinCol}\,e\,(Y,v)))=(\mathrm{gramCoords}\,1\,Y,\;Y^*v,\;\|\bar v^Tv\|).$$

Conclusion:
$$\mathrm{HasGramDensity}\big(\varphi^{-1}\{p\mid 0<p_{2,2}\wedge p_1-p_{2,2}^{-1}\mathrm{outerCoords}(p_{2,1})\in W\}\big)\;\big(\mathrm{ofReal}(\mathrm{sphereDensity}(|n|,1)/2)\cdot c\big).$$

Proof. Fix measurable $G$ supported in that preimage; $n$ is nonempty because it contains $e(\mathrm{inr})$.
- Set $F(r,p)=G(\varphi^{-1}(p_1,p_2,r))$. Its support satisfies $0<r$ and $p_1-r^{-1}\mathrm{outerCoords}\,p_2\in W$.
- Set $H(r)=\mathrm{ofReal}((r^{|n'|})^{-1})\,(c\int^-_pF(r,p))$.
- Column step. For $v\ne0$,
  $$\int^-_YG(\mathrm{gramCoords}\,1(\mathrm{joinCol}\,e(Y,v)))=H(\|\bar v^Tv\|).$$
  This is D8 with $r=\|\bar v^Tv\|$ combined with `φ_gram`.
- Mass identity. For $r>0$, $\mathrm{sphereDensity}(|n|,r)/2\cdot(r^{|n'|})^{-1}=\mathrm{sphereDensity}(|n|,1)/2$. This uses $|n|=|n'|+1$.
- Calculation, equalities in order:
  1. Pass through `measurePreserving_joinCol` and Fubini; the column step holds for almost every $v$, since $v\neq0$ a.e. This turns $\int^-_YG(\mathrm{gramCoords}\,Y)$ into $\int^-_vH(\|\bar v^Tv\|)$.
  2. Use D4 and `lintegral_withDensity_eq_lintegral_mul` to get $\int^-_{r>0}\mathrm{ofReal}(\mathrm{sphereDensity}(|n|,r)/2)\,H(r)$.
  3. Replace the integrand by $\mathrm{ofReal}(\mathrm{sphereDensity}(|n|,1)/2)\,c\int^-_pF(r,p)$ using the mass identity.
  4. Pull out constants. The set $(0,\infty)$ can be dropped because the support of $r\mapsto\int^-_pF(r,p)$ lies in $(0,\infty)$.
  5. Rewrite $\int^-_r\int^-_pF$ as $\int^-_tG(t)$ using `φ_vol`, `volume_preserving_prodAssoc` and Fubini.

## D10. `New.apply_gramCoords_joinCol`

Here $n'$ does not need `Fintype` (that instance is omitted for this lemma). Let $e:n'\oplus\mathrm{Unit}\simeq n$ and let $\varphi:M_n(\mathbb R)\simeq_tM_{n'}(\mathbb R)\times(n'\to\mathbb C)\times\mathbb R$ satisfy `φ_apply`: for all $t$,
$$\varphi(t)=\big(t.\mathrm{submatrix}(e\circ\mathrm{inl})(e\circ\mathrm{inl}),\ a\mapsto\mathrm{hermOfReal}(t)\,(e(\mathrm{inl}\,a))\,(e(\mathrm{inr}\,())),\ t\,(e(\mathrm{inr}))\,(e(\mathrm{inr}))\big).$$
Then for all $Y\in M_{n\times n'}(\mathbb C)$ and $v:n\to\mathbb C$,
$$\varphi(\mathrm{gramCoords}\,1(\mathrm{joinCol}\,e(Y,v)))=(\mathrm{gramCoords}\,1\,Y,\;Y^*v,\;\|\bar v^Tv\|).$$

Proof.
- The corner entry of $(\mathrm{joinCol}\,e(Y,v))^*\mathrm{joinCol}\,e(Y,v)$ is $\|\bar v^Tv\|$. This uses that $\bar v^Tv\ge0$.
- Rewrite with `φ_apply` and `hermOfReal_gramCoords` (valid since $1$ is hermitian). The Gram coordinates become the Gram matrix.
- Prove equality of the three components separately by simp, unfolding `gramCoords`, `skewCoords`, `mul_apply`, `mulVec` and `dotProduct`.

## D11. `New.exists_hasGramDensity`

For $n$ finite with decidable equality, there exists an open set $W\subseteq M_n(\mathbb R)$ such that $\mathrm{gramCoords}\,1\,(1)\in W$ and $\mathrm{HasGramDensity}\ W\ (\mathrm{ofReal}(\mathrm{volU}(|n|)/2^{|n|}))$.

Proof, by induction on $|n|$, generalizing over the type $n$.
- Case $|n|=0$.
  - Take $W=$ univ. All matrix spaces over an empty index are a point, so volume is a Dirac mass (`volume_eq_dirac_of_isEmpty`).
  - Both sides equal $G$ at that point, since $\mathrm{volU}(0)=1$.
- Case $|n|=k+1$.
  1. Choose $k_0\in n$. Let $n'=\{a\ne k_0\}$ and let $e:n'\oplus\mathrm{Unit}\simeq n$ be built from `optionEquivSumPUnit` and `optionSubtypeNe`. Apply the induction hypothesis to $n'$ to get $W$.
  2. Take $\varphi$ from `exists_measurePreserving_hermCorner e`.
  3. Constants: $\mathrm{volU}(k+1)/2^{k+1}=\mathrm{sphereDensity}(|n|,1)/2\cdot(\mathrm{volU}(k)/2^k)$. This follows from the product formula for `volU`, peeling off the last factor (`Finset.prod_range_succ_comm`).
  4. The set $\{p\mid 0<p_{2,2}\wedge p_1-p_{2,2}^{-1}\mathrm{outerCoords}\,p_{2,1}\in W\}$ is open. It is the intersection of the open half-space $\{p_{2,2}>0\}$ with the preimage of $W$ under a map that is continuous at points where $p_{2,2}>0$.
  5. $\varphi(\mathrm{gramCoords}\,1\,1)=(\mathrm{gramCoords}\,1\,1,0,1)$, so the point lies in the set.
  6. The new set is the preimage under $\varphi$ of that open set, hence open. It is the set appearing in D9, which applies with `apply_gramCoords_joinCol` (D10) supplying `φ_gram`, and the constant is rewritten via step 3.

## D12. `New.isProbabilityMeasure_haarU`

Instance. For $n$ finite with decidable equality, `volume` on $U(1)\subset GL_n(\mathbb C)$ (that is, `haarU 1`) is a probability measure.

Proof: show $\mathrm{vol}(U(1))=1$.
- Take $W$ from D11, and $(V,\sigma)$ from `exists_isGramSection 1` with $\mathrm{gramCoords}\,1\,1\in V$.
- Take an open neighbourhood $O$ of $\mathrm{gramCoords}\,1\,1$ of finite volume.
- Let $S=V\cap W\cap O$. It is open, contains $\mathrm{gramCoords}\,1\,1$, has positive measure (open sets that are nonempty have positive measure), and has finite measure.
- Let $c=\mathrm{ofReal}(\mathrm{volU}(|n|)/2^{|n|})\neq0$ (by `volU_pos`). Cancel $c$ and $\mathrm{vol}(S)$, so it suffices to show $c\,(\mathrm{vol}(U(1))\,\mathrm{vol}(S))=c\,(1\cdot\mathrm{vol}(S))$.
- Chain of equalities:
  1. $c\cdot\mathrm{vol}(\mathrm{univ})\,\mathrm{vol}(S)=c\int^-_{t\in S}\int^-_{g}1$.
  2. $\;=\int^-_{Y\in\mathrm{gramCoords}^{-1}S}1$. This is `IsGramSection.lintegral_eq`, applied to $\sigma$ restricted to $S$ via `IsGramSection.mono`.
  3. $\;=\int^-_Y\mathbf 1_S(\mathrm{gramCoords}\,1\,Y)$, by `lintegral_indicator`.
  4. $\;=c\,(1\cdot\mathrm{vol}(S))$, by `HasGramDensity` for $W$ with $G=\mathbf 1_S$. Its support lies in $S\subseteq W$.

## D13. `New.instIsProbabilityMeasureSubtypeGeneralLinearGroupComplexMemSubgroupUSignMatrixOfNatForallUnitsIntVolume`

Instance. For $n$ finite with decidable equality, with $\mathrm{signMatrix}\,1$ the diagonal matrix with sign vector $1:n\to\mathbb Z^\times$, `volume` on $U(\mathrm{signMatrix}\,1)$ is a probability measure.

Proof: rewrite with `signMatrix_one` ($\mathrm{signMatrix}\,1=1$) and use D12.

---

## D14. `IsProperMap.monoidHom_id`

For $J$ a complex $n\times n$ matrix (no hypothesis on $J$ is assumed here), the identity monoid homomorphism `MonoidHom.id (U J)` is a proper map for the subtype topology on $U(J)$. Proof: `simp`.

## D15. `instMetricSpaceSubtypeGeneralLinearGroupComplexMemSubgroupU`

Noncomputable instance. For $J$ with `IsHermitianInvolution J`, $U(J)$ is a metric space. It is obtained by pulling back the metric of $M_n(\mathbb C)$ (with $L^2$ operator norm) along the coercion $g\mapsto g$ into matrices. That coercion is an embedding because it is a closed embedding (`New.isClosedEmbedding_U`), so the pullback metric structure is `IsEmbedding.comapMetricSpace`.

## D16. `instProperSpaceSubtypeGeneralLinearGroupComplexMemSubgroupU`

Instance. For $J$ with `IsHermitianInvolution J`, $U(J)$ is a proper space for the metric of D15.

Proof. For every $x$ and $r$, the closed ball of radius $r$ about $x$ in $U(J)$ is the preimage of the closed ball about the matrix $x$ in $M_n(\mathbb C)$. That ball is compact. The preimage of a compact set under a closed embedding (`isClosedEmbedding_U`) is compact.

## D17. `New.isCompact_U_norm_le`

For $T\in\mathbb R$ and $J$ with `IsHermitianInvolution J`, the set $\{y\in U(J)\mid\|y\|\le T\}$ (operator norm of the matrix) is compact.

Proof. It is the preimage of the closed ball of radius $T$ about $0$ in $M_n(\mathbb C)$, which is compact. The coercion is a closed embedding, so the preimage is compact.

## D18. `New.measure_sublevel_ne_zero`

Let $S$ be a group with a measurable space and a topological space. Let $\nu$ (explicit) be a measure on $S$ with `IsOpenPosMeasure`. Let $f:S\to\mathbb R$ and $r\in\mathbb R$ be implicit. Hypotheses: $f(1)<r$ (default argument: `simp`) and $f$ continuous (default argument: `fun_prop`). Conclusion: $\nu\{s\mid f(s)\le r\}\ne0$.

Proof. By continuity of $f$ at $1$ and $f(1)<r$, the sublevel set $\{f\le r\}$ is a neighbourhood of $1$. Any neighbourhood of a point has positive measure for an open-positive measure (`measure_pos_of_mem_nhds`).

## D19. `New.DiscreteSeries.measure_ball_le_covering`

Hypotheses, in order:
- $\nu$ a measure on $S$ (explicit);
- `MeasurableMul S`, and `ν.IsMulRightInvariant`;
- $j:S\to^*U(J)$ a monoid homomorphism (explicit), with $J$ a hermitian involution;
- $y\in U(J)$ (explicit);
- real $D,R,K$ (implicit) with $1\le D$, $1\le R$ and $3DR^2\le K$.

Conclusion:
$$\nu\{s\mid\|j(s)y\|\le R\}\le \mathrm{ofReal}\big(K^{2|n|^2}\big)\cdot\nu\{s\mid\|j(s)-1\|\le D^{-1}\}.$$

Proof.
- Let $f(s)=j(s)y$ as a matrix, and $B=\{s\mid\|j(s)-1\|\le D^{-1}\}$.
- On the subtype $\{s\mid\|f(s)\|\le R\}$ define $s,t$ "far" when $D^{-1}/R\le\|f(s)-f(t)\|$. Take a maximal chain $M$ for this relation (via `maxChain`). Being a chain means pairwise far, using symmetry of the norm.
- Cardinality bound.
  - Apply `encard_le_of_separated` with separation $m=D^{-1}/R$ and radius $R$. The real dimension of $M_n(\mathbb C)$ is $2|n|^2$.
  - The base is $1+2R/(D^{-1}/R)=1+2DR^2\le3DR^2\le K$. Here $DR^2\ge1$ is used.
  - So $|M|\le\mathrm{ofReal}(K^{2|n|^2})$. In particular $M$ is finite.
- Cover: $\{\|f\|\le R\}\subseteq\bigcup_{k\in M}\{s\mid s\,k^{-1}\in B\}$.
  - Suppose $g$ is in the ball but outside every piece. Then for each $k\in M$, $\|j(gk^{-1})-1\|>D^{-1}$.
  - Moreover $j(gk^{-1})-1=(f(g)-f(k))\,(j(k)y)^{-1}$. Using $\|(j(k)y)^{-1}\|=\|j(k)y\|\le R$ (`U.norm_inv`), this gives $\|f(g)-f(k)\|\ge D^{-1}/R$. So $g$ is far from all of $M$.
  - Then $M\cup\{g\}$ is a chain, so maximality gives $g\in M$. Then $g$ would be far from itself, i.e. $D^{-1}/R\le0$, a contradiction.
- Measure: $\nu\{\|f\|\le R\}\le\sum_{k\in M}\nu(\{s\mid sk^{-1}\in B\})$. By right invariance each term equals $\nu(B)$. The sum is $|M|\,\nu(B)\le\mathrm{ofReal}(K^{2|n|^2})\,\nu(B)$.

## D20. `New.DiscreteSeries.measure_ball_ne_top_of_isProperMap`

Hypotheses: $\nu$ a measure on $S$ (explicit); `MeasurableMul S`; `ν.IsMulRightInvariant`; $j:S\to^*U(J)$ (implicit); a topology on $S$; `IsFiniteMeasureOnCompacts ν`; `hj : IsProperMap j`; $R\in\mathbb R$ (explicit).

Conclusion: $\nu\{s\mid\|j(s)-1\|\le R\}\ne\infty$.

Proof. The set equals $j^{-1}(\bar B(1,R))$ in $U(J)$, because the metric is the norm distance of the matrices. The closed ball is compact in a proper space (D16). Its preimage under the proper map $j$ is compact. A compact set has finite measure.

## D21. `New.DiscreteSeries.integral_decay_le`

Hypotheses, in order: $\nu$ a measure on $S$ (explicit); `MeasurableMul S`; `ν.IsMulRightInvariant`; $j:S\to^*U(J)$ (implicit); a topology on $S$; `IsFiniteMeasureOnCompacts ν`; `BorelSpace S`; `Nonempty n`; `hj : IsProperMap j`; $c\in\mathbb N$ (implicit) with $8|n|^2<c$; $y\in U(J)$ (explicit).

Conclusion (a conjunction):
- $s\mapsto\big(2/\|j(s)y\|\big)^c$ is $\nu$-integrable;
- $\int_S\big(2/\|j(s)y\|\big)^c\,d\nu\le16^c\cdot\nu.\mathrm{real}\{s\mid\|j(s)-1\|\le1\}$.

Proof.
- Let $N(s)=\|j(s)y\|$.
- Layers: for $R\ge1$, apply D19 with $D=1$ and $K=3R^2$ to get $\nu\{N\le R\}\le\mathrm{ofReal}((3\cdot1\cdot R^2)^{2|n|^2})\cdot\nu\{\|j-1\|\le1^{-1}\}$.
- Apply `New.DiscreteSeries.integral_rpow_neg_le_of_measure_le`, with these inputs:
  - $u=N$, which is measurable (continuous) and satisfies $N\ge1$ by `U.one_le_norm`;
  - $K=3$, $e=2$, $d=2|n|^2$, $A=c$, and $V=\nu\{\|j-1\|\le1\}$, which is finite by D20;
  - $e\cdot d=4|n|^2<c$;
  - $c\le3(c-4|n|^2)$, from $c>8|n|^2$.
  
  This gives integrability of $N^{-c}$ and $\int N^{-c}\le(3\cdot1)^{2|n|^2}\cdot3\cdot\nu.\mathrm{real}\{\|j-1\|\le1\}$.
- Rewrite $(2/N)^c=2^cN^{-c}$.
- Constant: $2^c\cdot3^{2|n|^2}\cdot3\le2^c3^c\le16^c$. This uses $2|n|^2+1\le c$ and $6\le16$.
- Integrability follows by multiplying by the constant. The bound follows by pulling the constant out of the integral and applying the estimate.

## D22. `New.DiscreteSeries.lintegral_decay_le`

Same hypotheses as D21 (in particular $8|n|^2<c$ and `hj`). Conclusion:
$$\int^-_S\mathrm{ofReal}\big((2/\|j(s)y\|)^c\big)\,d\nu\le\mathrm{ofReal}(16^c)\cdot\nu\{s\mid\|j(s)-1\|\le1\}.$$

Proof.
- Obtain integrability and the bound from D21.
- The lintegral of the `ofReal` of the (nonnegative) function equals `ofReal` of the integral, by `ofReal_integral_eq_lintegral_ofReal`.
- Apply monotonicity of `ofReal` to the bound from D21.
- Split $\mathrm{ofReal}(16^c\cdot\nu.\mathrm{real}(\cdot))$ into $\mathrm{ofReal}(16^c)\cdot\nu(\cdot)$. This uses `ofReal_mul` and `ofReal_measureReal`, with finiteness of the measure of $\{\|j-1\|\le1\}$ from D20 at $R=1$.
