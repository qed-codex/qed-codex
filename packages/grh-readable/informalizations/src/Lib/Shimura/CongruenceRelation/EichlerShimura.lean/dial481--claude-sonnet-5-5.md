---
module: "src/Lib/Shimura/CongruenceRelation/EichlerShimura.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "44359cbe031341654c316776e22225aa6a2cace2b02eaa2107dd83b4733e1d4c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 4, "verified": 1, "wrong": 0}
---

# Setting

All declarations lie in the namespace `New.Variety.ellAdicCohom`. The namespaces `CategoryTheory`, `AlgebraicGeometry`, `CommRingCat`, `ellAdicPull` and `Comparison` are open. No definition is marked noncomputable. $\Omega$ is `New.Ω`, the algebraic closure of $\mathbb Q$.

Section variables (a declaration uses only those it mentions, plus those forced by an `include`):

- $\ell:\mathbb N$ with the instance `ThePrime ℓ`.
- $R$ : `CommRingCat` with an algebra structure $R\to\Omega$.
- $\Gamma$ : a group in an arbitrary universe, with a `MulSemiringAction` on $\Omega$ and `SMulCommClass Γ R Ω`.
- $A$ : `ClosurePlace`, i.e. a valuation subring of $\Omega$. It comes with the hypotheses
  - $hR:\forall r\in R,\ \mathrm{algebraMap}(r)\in A$, and
  - $h\ell:$ $\ell$ is a unit in $A$.
- $W,Y$ : objects of `Over (Spec R)`, with instances `IsCharted Y R` and `IsProper Y.hom`.
- $n,p,f:\mathbb N$, with $p$ prime (an instance `Fact p.Prime`), and $hp: A.\mathrm{valuation}(p)<1$.
- $U$ : `PointFunctor`, i.e. a functor $\mathrm{CommRingCat}\to\mathrm{Type}\,1$.
- $hU\_char:\forall B,\ U(B)\to (p:B)=0$.
- $j:\mathbb N$.

The declarations `congruence_relation` and `galoisAction_eq_one_of_inertia` carry `include hR hℓ hp`. They therefore take $hR$, $h\ell$, $hp$, and everything these depend on, as hypotheses.

## D1. `New.Variety.ellAdicCohom.frobEnd`

**Data.** Implicit: $p$ with `Fact p.Prime`, and $U$ : `PointFunctor`. Explicit: $hU\_char:\forall B,\ U(B)\to (p:B)=0$ and $j:\mathbb N$. The result is a morphism $U\to U$ of functors.

**Definition.** For a ring $B$ and $x\in U(B)$, the hypothesis gives $p=0$ in $B$. Hence `frobPow` provides the ring endomorphism $\mathrm{Fr}:b\mapsto b^{p^j}$ of $B$. The component at $B$ sends $x\mapsto U(\mathrm{Fr})(x)$.

**Naturality.** It follows from functoriality of $U$ (`U.map_comp`) and the fact that the power maps commute with ring homomorphisms.

## D2. `New.Variety.ellAdicCohom.frobEnd_app`

**Statement.** Implicit: $p$, `Fact p.Prime`, $U$. Explicit: $hU\_char$, $j$, a ring $B$, and $x\in U(B)$. Then
$$(\mathrm{frobEnd}\ hU\_char\ j).\mathrm{app}\,B\,(x)=U\big(\mathrm{frobPow}(hU\_char\,B\,x)\,j\big)(x).$$

**Proof.** It holds by definition (`rfl`).

## D3. `New.Variety.ellAdicCohom.ellAdicPull_frobEnd`

**Statement.** Implicit: $\ell$ with `ThePrime ℓ`, $p$ with `Fact p.Prime`, $U$, and $n$. Explicit: $hU\_char$ and $j$. Let $V=H^n(\mathbb Z[U|_{\rm tests}],\ell\text{-adic coefficients})$, i.e. the group `H (freeAb.obj (testIncl ⋙ U)) ellAdicCoeff n`. Then the $\mathbb Q_\ell$-linear map
$$\mathrm{ellAdicPull}\ n\ \big(\mathrm{freeAb.map}(\mathrm{mapOnTests}(\mathrm{frobEnd}\ hU\_char\ j))\big)$$
on $\mathbb Q_\ell\otimes_{\mathbb Z_\ell}V$ equals the identity.

**Proof.**

1. By extensionality, take $x\in V$. Since the map is $1\otimes(\text{pullback of }x)$, it suffices to show the pullback of $x$ equals $x$.
2. Let $\mathrm{el}$ be the category of elements of $\mathrm{testIncl}\circ U$, with projection $\mathrm{elementsProj}$. Define an endomorphism $\eta$ of $\mathrm{elementsProj}$ whose component at the element $(A,a)$ is the Frobenius power $\mathrm{frobPow}$ of $A$. Its naturality is $\mathrm{map\_pow}$.
3. Claim `h_coef`: $\mathrm{whiskerRight}\ \eta\ \mathrm{ellAdicCoeff}\ \circ\ 1=1$. Here $\mathrm{ellAdicCoeff}$ is the $\ell$-adic coefficient functor (Witt vectors of locally constant $\mathbb F_\ell$-valued functions on $\mathrm{Spec}$). This holds because $\mathrm{Spec}$ of the power map is the identity on prime spectra: $q$ is prime, so $a^{p^k}\in q\iff a\in q$.
4. Use the comparison $c=\mathrm{Comparison.restrict}(\mathrm{elementsProj})$ for $\mathrm{ellAdicCoeff}$. The map `hasUniversalPoints_elements.isBijective n`, built from $c$ and the tautological section, is injective. It therefore suffices to compare the two sides after applying this map.
5. The square `h_square` commutes by `rfl`. By `map_pull_eq_pull_map` and `H.map_id`, the image of the pulled-back class equals $c.\mathrm{pull}(\mathrm{freeAbMap}(\mathrm{tautologicalSection})\ \circ\ \mathrm{whiskerRight}\ \eta)\,n\,x$.
6. By `pull_whiskerRight`, this equals the pull for the comparison with coefficient map $\mathrm{whiskerRight}\ \eta\ \mathrm{ellAdicCoeff}\circ 1$, applied to the tautological section.
7. By `h_coef`, this coefficient map is the identity. The result is then the image of $x$ itself.

## D4. `New.Variety.ellAdicCohom.congruence_relation`

**Hypotheses, in order.**

- Section data: $\ell$, $R$, $\Gamma$, $A$, $hR$, $h\ell$, $Y$ (charted, with $Y\to\mathrm{Spec}R$ proper), $n$, $p$, $f$, and $hp$ as in the Setting.
- $W$ with `IsProper W.hom` (explicit instance).
- $g\in\Gamma$ with $hg$: `IsFrob A (p^f) g`.
- A finite index type $I:\mathrm{Type}$.
- $u:I\to(W\to Y)$ (morphisms over $\mathrm{Spec}R$), $e:I\to\mathbb N$, $m:I\to\mathbb Z$.
- $h\_cong$: `CongruenceRelation m 𝔭 p (fun i => e i * f) u`, where $\mathfrak p=\{r\in R:\mathrm{algebraMap}(r)\in A.\mathrm{nonunits}\}$.
- $x\in(\mathrm{ellAdicCohom}\ R\ \Omega\ n)(Y)$.

**Conclusion.** In $(\mathrm{ellAdicCohom}\ R\ \Omega\ n)(W)$,
$$\sum_{i\in I} m_i\cdot(\mathrm{ellAdicCohom}\ R\ \Omega\ n).\mathrm{map}(u_i)\Big(\rho_Y(g^{-1\,e_i})\,x\Big)=0,$$
where $\rho_Y=\mathrm{galoisAction}\ R\ \Omega\ \Gamma\ Y\ n$.

**Proof.**

1. Make $A$ an $R$-algebra via $hR$. By `isTestCohomEquiv_baseChangeTransition` (using $hp$, $h\ell$ and $Y$ charted), `bijective_ellAdicPull` shows that pullback along the base change from $R$ to $A$ is surjective. So $x$ is the pullback of some $y$ in the cohomology of $\mathrm{geomPoints}\ R\ A\ Y$.
2. For each $i$, let $\sigma_i$ be the ring endomorphism of $A$ given by the action of $(g^{-1})^{e_i}$. It restricts to $A$ because the decomposition group stabilises $A$ (`mem_decompGroup_iff`, `inv_mem`, `pow_mem`), and it is an $R$-algebra map (`smul_algebraMap`). Define
   $$\mu_i=(\mathrm{geomPoints}\ R\ A).\mathrm{map}(u_i)\ \circ\ \mathrm{baseChangeTransition}(\sigma_i):\ \mathrm{geomPoints}\ R\ A\ W\to\mathrm{geomPoints}\ R\ A\ Y.$$
3. Reduction: it suffices to show $\sum_i m_i\cdot\mathrm{ellAdicPull}\,n(\mathrm{freeAb.map}(\mathrm{mapOnTests}\ \mu_i))\,y=0$. One rewrites the original sum using `ellAdicPull.comp`, `freeAb.map_comp`, and the map `toA` induced by the inclusion $A\subseteq\Omega$, and then applies this vanishing together with additivity.
4. Let $s_0$ be the projection $\mathrm{geomPoints}\ R\ A\ W\to h_A$, and $U_0=\mathrm{zeroPoints}\ s_0$ of $\{a\in A:v_A(a)<1\}$, the maximal ideal of $A$. By $hp$, $p=0$ on every $U_0$-point (`h_char`).
5. The inclusion of $U_0$ is a cohomological equivalence for $\mathbb Z/\ell$ coefficients. This follows from `isProperOver_pointsToBase`, `IsProperOver.baseChange` and `proper_base_change` (using $h\ell$), together with the identification of the maximal ideal with $\{v_A<1\}$. Hence `bijective_ellAdicPull` makes the pullback along this inclusion injective.
6. Put $F_i=\mathrm{frobEnd}(e_i f)\circ\iota_{U_0}\circ\mu_i:U_0\to\mathrm{geomPoints}\ R\ A\ Y$. By `ellAdicPull_frobEnd` (D3), pulling back along the Frobenius part is the identity, so $\sum_i m_i\,\mathrm{ellAdicPull}(F_i)\,y$ agrees after restriction to $U_0$ with the target sum. It remains to show it vanishes.
7. It suffices that the `relationLocus` of $(m,\ \mathrm{mapOnTests}\,F_i)$ is cohomologically dense for $\mathbb Z/\ell$ coefficients. Then `IsCohomDense.isCohomEquiv`, `bijective_ellAdicPull` and `relationLocus_sum_eq_zero` give the vanishing.
8. Density comes from `IsProperOver.isCohomDense_of_coincidences`. Fix an algebraically closed field $k$, a point $z\in U_0(k)$, a test ring $B$ and $x$, and suppose the $F_i$ agree at $x$ whenever they agree at $z$.
   - Let $\omega=\mathrm{baseRingMap}\ s_0\ z:A\to k$.
   - From `IsFrob.pow` one gets $v_A(a-\sigma_i(a)^{(p^f)^{e_i}})<1$. Since $z$ lies in $U_0$, applying $\omega$ gives $\omega(a)=\omega(\sigma_i a)^{p^{e_i f}}$ (`h_frob`).
   - $k$ has characteristic $p$.
   - From $h\_cong$ applied to $k$ and the point of $W$ underlying $z$, one gets `Cancels` for the family $\mathrm{Spec}(\mathrm{iterateFrobenius}\ k\ p\ (e_if))\circ z\circ u_i$.
   - By `Cancels.mono`, it suffices that $F_i(z)=F_{i'}(z)$ implies $F_i(x)=F_{i'}(x)$. By `baseChangeOf.ext`, this reduces to $\omega(\sigma_i a)^{p^{e_if}}=\omega(\sigma_{i'}a)^{p^{e_{i'}f}}$, which holds by `h_frob` for $i$ and $i'$.

## D5. `New.Variety.ellAdicCohom.galoisAction_eq_one_of_inertia`

**Hypotheses.** The section data $\ell$, $R$, $\Gamma$, $A$, $hR$, $h\ell$, $Y$ (charted and proper), $n$, $p$, $hp$ (here $f$ and $W$ do not occur), and $g\in\Gamma$ with $g\in\mathrm{inertiaGroup}\ \Gamma\ A$.

**Conclusion.** $\mathrm{galoisAction}\ R\ \Omega\ \Gamma\ Y\ n\ g=1$, the identity representation operator.

**Proof.**

1. By extensionality, take $x$.
2. Apply `congruence_relation` with $f=0$, with $g^{-1}$ in place of $g$, and with
   - $I=\mathrm{Fin}\,2$,
   - $u=(\mathbb 1_Y,\mathbb 1_Y)$,
   - $e=\mathrm{Fin.val}$ (so $e=(0,1)$),
   - $m=(-1,1)$.

   The hypothesis on $g^{-1}$ holds because inertia is a subgroup (`inv_mem`) and membership in `inertiaGroup` is `IsFrob A 1`, which equals `IsFrob A (p^0)`.
3. The congruence hypothesis for these data holds by `simp`: with $f=0$ the sum is $-[\,\cdot\,]+[\,\cdot\,]=0$.
4. The conclusion of `congruence_relation` becomes $-x+\rho_Y(g)\,x=0$. Here $\rho_Y(g^{-1\,-1\,0})=1$, $\rho_Y(g)$ comes from exponent $1$, and the map induced by $\mathbb 1_Y$ is the identity. Hence $\rho_Y(g)\,x=x$.
