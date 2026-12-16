---
module: "src/Lib/DiscreteSeries/Character/OpenOrbitIntegral.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ce0e84aee381ad3d29f1dc72c5687cd78e4cb7130b5357554f55999a32723206", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 21, "undecided": 11, "verified": 9, "wrong": 1}
---

# Setting

The module has two sections.

**Section SectorBound** (namespace `New`).
- Opened: `Matrix`, `Finset`, `Complex`, and `ComplexOrder` (the partial order on ℂ).
- Ambient variables: an index type $n$ in an arbitrary universe, with `Fintype` and `DecidableEq`, an explicit invertible complex matrix $u\in GL_n(\mathbb C)$, and an explicit exponent vector $f:n\to\mathbb Z$. A declaration uses only the variables it mentions. A binder of the same name inside a statement shadows the ambient one.
- $A^H$ is the conjugate transpose. For $u\in GL_n(\mathbb C)$, "$u^H$" and "$u^{-1}$" mean the underlying matrix and its inverse.
- "$p_t$" abbreviates the predicate $k\mapsto (t\le l(k))$.

**Section OrbitalOpenOrbit** (namespace `New.Orbital`).
- Opened: `Matrix`, `MeasureTheory`, `Finset`, `Complex`, `DiscreteSeries`, `ComplexOrder`, `Norms.L2Operator`, `Filter`, `AddMonoidAlgebra`.
- Ambient variables: $n$ is a type in `Type` (not an arbitrary universe) with `Fintype` and `DecidableEq`. Implicit variables are $\varepsilon:n\to\mathbb Z^\times$, $l\in\mathrm{HCParam}\,\varepsilon$ (an integer vector $n\to\mathbb Z$) and $h\in\mathbb N$.
- $\mathbb C[n\to\mathbb Z]$ is the Laurent polynomial algebra `AddMonoidAlgebra ℂ (n → ℤ)`. For $R$ in it, $R_\gamma$ is its coefficient at $\gamma$, and $\operatorname{supp}R$ is the support of the coefficient function.
- $a\cdot b$ is the dot product of integer vectors.
- A local `fun_prop` attribute is added for `AnalyticAt.fun_zpow`. The lemma `exists_norm_offOrbitIntegral_le` is preceded by a technical `seal Finset.sum in` directive with no mathematical content.
- Only `offOrbitIntegral` is a new definition, and it is noncomputable.
- Measures: on `USign ε` and `USign 1` the measure is `volume`, the Haar measure `haarU`. On `USign 1` it has total mass one. $\mathrm{haarK}\,\varepsilon$ is the probability Haar measure on $\mathrm{maxCompactU}\,\varepsilon$.
- Abbreviations used below:
  - $J_\varepsilon=\mathrm{signMatrix}\,\varepsilon$.
  - $T_x=\mathrm{diagTorus}\,\varepsilon\,x$ for $x:n\to\mathrm{Circle}$.
  - $\Lambda_c=l.\mathrm{compactForm}.\mathrm{lowestKType}$.
  - $\Lambda=l.\mathrm{lowestKType}$.
  - $\mu=\mathrm{paramAddRho}\,l$.
- **Hypothesis (Orb)** for $P,Q\in\mathbb C[n\to\mathbb Z]$: for every $x:n\to\mathrm{Circle}$ with $J_\varepsilon T_x$ accretive, $\mathrm{torusEval}\,x\,P=\mathrm{torusEval}\,x\,Q\cdot\mathrm{offOrbitIntegral}\,l\,(J_\varepsilon T_x)$.

---

## D1. `New.twoPowDiagConj` (abbrev, noncomputable, simp)

Explicit parameters: $u\in GL_n(\mathbb C)$ and $f:n\to\mathbb Z$. It is the complex matrix
$$u^H\,\operatorname{diag}\big(2^{f(k)}\big)_{k\in n}\,u,$$
with integer powers of $2$ in ℂ.

## D2. `New.posSemidef_twoPowDiagConj`

For all $u,f$, the matrix $\mathrm{twoPowDiagConj}\,u\,f$ is positive semidefinite.

*Proof.* The diagonal entries $2^{f(k)}$ are nonnegative (`zpow_nonneg`). Apply `PosSemidef.conjTranspose_mul_mul_same`.

## D3. `New.norm_principalMinor_twoPowDiagConj_mono`

Parameters: $u$ explicit; $f,g:n\to\mathbb Z$ implicit with $f\le g$ pointwise; a predicate $p$ on $n$ with decidable instance.

Conclusion: $\|\mathrm{principalMinor}(\mathrm{twoPowDiagConj}\,u\,f)\,p\|\le\|\mathrm{principalMinor}(\mathrm{twoPowDiagConj}\,u\,g)\,p\|$.

*Proof.*
1. The difference $\mathrm{twoPowDiagConj}\,u\,g-\mathrm{twoPowDiagConj}\,u\,f$ equals $u^H\operatorname{diag}(2^{g}-2^{f})u$. It is positive semidefinite, because $2^{g(k)}-2^{f(k)}\ge0$.
2. A principal minor is the determinant of a square submatrix.
3. Apply `norm_det_le_norm_det_of_posSemidef` to the submatrix of the $f$-matrix (positive semidefinite by D2) and to the submatrix of the difference.

## D4. `New.det_twoPowDiagConj`

Hypothesis: $u^H=u^{-1}$.

Conclusion: $\det(\mathrm{twoPowDiagConj}\,u\,f)=\det(\mathrm{twoPowDiagConj}\,1\,f)$.

*Proof.* Substitute $u^H=u^{-1}$ and use conjugation invariance of the determinant (`det_conj'`).

## D5. `New.inv_twoPowDiagConj`

Hypothesis: $u^H=u^{-1}$.

Conclusion: $(\mathrm{twoPowDiagConj}\,u\,f)^{-1}=\mathrm{twoPowDiagConj}\,u\,(-f)$.

*Proof.* By `inv_eq_left_inv`, show that $\mathrm{twoPowDiagConj}\,u\,(-f)\cdot\mathrm{twoPowDiagConj}\,u\,f=1$. Reassociate and cancel $u u^H$ using the hypothesis. Then cancel $2^{-f(k)}2^{f(k)}=1$.

## D6. `New.det_twoPowDiagConj_ne_zero`

For all $u,f$: $\det(\mathrm{twoPowDiagConj}\,u\,f)\neq0$.

*Proof.* The determinant is $\det u^H\cdot\prod_k2^{f(k)}\cdot\det u$. Each factor is nonzero (`GeneralLinearGroup.det_ne_zero`, `zpow_ne_zero`, `prod_eq_zero_iff`).

## D7. `New.norm_principalMinor_mul_gain_le`

Explicit parameters, in order: $h\in\mathbb N$, $u\in GL_n(\mathbb C)$, $l,f:n\to\mathbb Z$, $i,j\in n$, $m\in\mathbb Z$. The integer $t$ is implicit. Hypotheses, in order:
1. $u^H=u^{-1}$.
2. For all $a,c$: if $l(c)<l(a)$ then $f(a)+|m|\le f(c)$.
3. $h\le|l(i)-l(j)|$.
4. $l(j)\le l(i)$.
5. There is $a$ with $l(a)<t$.

Conclusion: let $\Gamma=\|u_{ij}\|^2\,2^m$ if $t\in(l(i)-h,\,l(i)]$, and $\Gamma=1$ otherwise. Then
$$\|\mathrm{principalMinor}(\mathrm{twoPowDiagConj}\,1\,f)\,p_t\|\cdot\Gamma\le\|\mathrm{principalMinor}(\mathrm{twoPowDiagConj}\,u\,f)\,p_t\|.$$

*Proof.*
1. Choose $c$ minimising $f$ over the finite set $\{k:l(k)<t\}$. Put $g=\min(f,\ \text{const}\ f(c))$.
2. Let $q(k)$ be "$t\in(l(i)-h,l(i)]$ and $k=j$". Let $p(k)$ be "$l(k)<t$ and not $q(k)$".
3. **Gain:** $\Gamma\le\prod_k(2^{f(c)}\text{ if }q(k)\text{ else }1)\cdot\|\mathrm{principalMinor}\,(\mathrm{twoPowDiagConj}\,u\,g)^{-1}\,q\|$.
   - Use D5 to write the inverse as $\mathrm{twoPowDiagConj}\,u\,(-g)$.
   - If $t$ is in the interval, the $1\times1$ minor at $j$ is $\sum_k\|u_{kj}\|^22^{-g(k)}$. This is at least its $k=i$ term.
   - The exponent inequality $m\le f(c)-g(i)$ follows from hypothesis 2 and the choice of $c$.
   - Otherwise the minor is over the empty set and equals 1.
4. **Jacobi:** $\|\mathrm{principalMinor}\,(\mathrm{twoPowDiagConj}\,u\,g)^{-1}\,q\|\le\dfrac{\|\mathrm{principalMinor}(\mathrm{twoPowDiagConj}\,u\,(\text{const }f(c)))\,p\|\cdot\|\mathrm{principalMinor}(\mathrm{twoPowDiagConj}\,u\,f)\,p_t\|}{\|\det\mathrm{twoPowDiagConj}\,1\,g\|}$.
   - Use `jacobi_complementary_minor`, valid by D6, to express the minor of the inverse through the complementary minor over $\det$.
   - Apply `fischer_inequality` to the disjoint predicates $p$ and $p_t$ (whose union is the complement of $q$).
   - Apply D3 twice, with $g\le\text{const}$ and $g\le f$.
   - Replace the determinant for $u$ by that for $1$ using D4.
5. **Cancellation:** $\|\mathrm{principalMinor}(\mathrm{twoPowDiagConj}\,1\,f)\,p_t\|\cdot\prod_k(\ldots)\cdot\|\mathrm{principalMinor}(\mathrm{twoPowDiagConj}\,u\,(\text{const}))\,p\|/\|\det\mathrm{twoPowDiagConj}\,1\,g\|=1$.
   - Express each principal minor as a determinant (`principalMinor_eq_det`) and use $u^H=u^{-1}$ to remove $u$.
   - Everything becomes $\prod_k$ of $2^{f(k)}$ (for $t\le l(k)$), times $2^{f(c)}$ (for $q$), times $2^{f(c)}$ (for $p$), divided by $2^{g(k)}$.
   - Each factor equals 1, because the three predicates $p_t$, $q$, $p$ partition $n$ appropriately and $g=\min(f,f(c))$.
6. Chain the gain and Jacobi estimates and finish with a linear combination using the identity of step 5.

## D8. `New.le_norm_weightMinors_twoPowDiagConj`

Explicit parameters: $h\in\mathbb N$, $u\in GL_n(\mathbb C)$, $l,f:n\to\mathbb Z$, $i,j\in n$, $m\in\mathbb Z$. Hypotheses: $u^H=u^{-1}$; for all $a,c$, $l(c)<l(a)\Rightarrow f(a)+|m|\le f(c)$; $h\le|l(i)-l(j)|$.

Conclusion:
$$\|\mathrm{weightMinors}\,l\,(\mathrm{twoPowDiagConj}\,1\,f)\|\cdot\big(\|u_{ij}\|^22^m\big)^h\le\|\mathrm{weightMinors}\,l\,(\mathrm{twoPowDiagConj}\,u\,f)\|.$$

*Proof.*
1. **Reduce to $l(j)\le l(i)$.** Otherwise apply the case already proved to $(-l,-f)$. For any $v$ with $v^H=v^{-1}$ we have $\mathrm{weightMinors}(-l)(\mathrm{twoPowDiagConj}\,v\,(-f))=\mathrm{weightMinors}\,l\,(\mathrm{twoPowDiagConj}\,v\,f)$. This follows from `weightMinors_neg` (with D6) and D5. The three hypotheses carry over to the negated data.
2. Let $a$ minimise $l$ and let $b$ bound $l$ from above. The set $(l(a),b]\cap(l(i)-h,l(i)]$ has exactly $h$ elements.
3. For any $v$ with $v^H=v^{-1}$, `weightMinors_eq_det_zpow_mul_prod` and D4 give
$$\|\mathrm{weightMinors}\,l\,(\mathrm{twoPowDiagConj}\,v\,f)\|=\|\det(\mathrm{twoPowDiagConj}\,1\,f)^{l(a)}\|\cdot\prod_{t\in(l(a),b]}\|\mathrm{principalMinor}(\mathrm{twoPowDiagConj}\,v\,f)\,p_t\|.$$
4. Write $(\|u_{ij}\|^22^m)^h$ as the product over $t\in(l(a),b]$ of the factor $\Gamma_t$ of D7. Compare the two products factor by factor with D7. Its last hypothesis holds because $l(a)<t$.

---

## D9. `New.Orbital.offOrbitIntegral` (def, noncomputable)

Parameters: $l\in\mathrm{HCParam}\,\varepsilon$ and $A\in M_n(\mathbb C)$, both explicit. Let $S$ be the set of $k\in\mathrm{USign}\,1$ whose matrix lies in $\mathrm{openOrbit}\,\varepsilon\,l$. Then
$$\mathrm{offOrbitIntegral}\,l\,A=\int_{k\in S^c}\frac{\mathrm{weightMinors}(-\Lambda_c)(k^HJ_\varepsilon k)}{\mathrm{weightMinors}(-\mu)(k^HAk)}\,dk.$$
This is the integral of a complex-valued function over the complement of $S$ in the compact group $\mathrm{USign}\,1$, for `volume`.

## D10. `New.Orbital.isKDominant_neg_compactForm_lowestKType`

The `DecidableEq n` assumption is omitted here. Hypothesis: $l$ has gap $h$.

Conclusion: $-\Lambda_c$ is K-dominant for the signs $1$ and the order $l$.

*Proof.* The gap hypothesis passes to the compact form (`HasGap.signs_one`). `lowestKType_neg` identifies $-\Lambda_c$ with the lowest K-type of $-l.\mathrm{compactForm}$. Then `HasGap.neg` and `isKDominant_lowestKType` give the claim.

## D11. `New.Orbital.sign_mul_orbital_eq_integral_weightMinors_div`

Hypotheses, in order:
- $l$ has gap $h$.
- $x:n\to\mathrm{Circle}$.
- $J_\varepsilon T_x$ is accretive.
- The function $g\mapsto\dfrac{\mathrm{weightMinors}(-\Lambda_c)(g^HJ_\varepsilon g)}{\mathrm{weightMinors}(-\mu)(g^H(J_\varepsilon T_x)g)}$ on $\mathrm{USign}\,\varepsilon$ is integrable for `volume`.

Conclusion:
$$\mathrm{weightMinors}(-\Lambda_c-\Lambda)(J_\varepsilon)\cdot\int_{\mathrm{USign}\,\varepsilon}l.\mathrm{dsCoeff}(g^{-1}T_xg)\,dg=\int_{\mathrm{USign}\,\varepsilon}\frac{\mathrm{weightMinors}(-\Lambda_c)(g^HJ_\varepsilon g)}{\mathrm{weightMinors}(-\mu)(g^HJ_\varepsilon T_xg)}\,dg.$$

*Proof.*
1. Let $F(y)$ be the above integrand as a function of a matrix $y$. Let $w(k)=\|\mathrm{weightMinors}\,\Lambda\,k\|^2/\mathrm{kTypeNormSq}\,\Lambda$ (cast to ℂ) on $K=\mathrm{maxCompactU}\,\varepsilon$.
2. **Expansion.** For each $g\in\mathrm{USign}\,\varepsilon$, the left-hand integrand $\mathrm{weightMinors}(-\Lambda_c-\Lambda)(J_\varepsilon)\,l.\mathrm{dsCoeff}(g^{-1}T_xg)$ equals $\int_Kw(k)F(gk)\,d\mathrm{haarK}$.
   - First, $J_\varepsilon^{-1}\,g^{-1}T_xg$ is accretive. This follows from `IsAccretive.conjTranspose_mul_mul` and `U.inv_coe_eq_mul_conjTranspose_mul`, applied to the accretive matrix $J_\varepsilon T_x$.
   - Next, `dsCoeff_eq_flenstedJensen` applies with $a=J_\varepsilon$, which is block diagonal (`mem_blockDiagAlg_iff_commute`). Unfolding `flenstedJensen` gives an integral over $K$.
   - Compare integrands pointwise using `mem_U`, `mul_conj'` and zpow identities, so that the weights combine into the stated constant.
3. Integrate over $g$ and swap the two integrals with `integral_integral_skew_product`, with $T(k,g)=gk$ and integrand $w(k)F(g)$.
   - Each map $g\mapsto gk$ preserves `volume`, by right invariance of Haar measure.
   - The integrand is integrable. Indeed $w$ is continuous on a compact space, and the hypothesis gives integrability of $F$.
4. Since $\int_Kw=1$ (using `kTypeNormSq_pos`), the double integral equals $\int F$.

## D12. `New.Orbital.integral_weightMinors_inv_mul_mul_weightMinors`

Hypotheses: $l$ has gap $h$; $a\in M_n(\mathbb C)$ with $\det a\ne0$.

Conclusion:
$$\int_{u\in\mathrm{maxCompactU}\,1}\mathrm{weightMinors}\,\Lambda_c(u^{-1}a)\cdot\mathrm{weightMinors}\,\Lambda_c(u)\,d\mathrm{haarK}\,1=\mathrm{kTypeNormSq}(\Lambda_c)\cdot\mathrm{weightMinors}\,\Lambda_c\,a.$$

*Proof.*
1. D10 shows that $-\Lambda_c$ is K-dominant for signs $1$ and order $l$.
2. The function $g\mapsto\prod_{\tau\in\mathrm{Unit}}\mathrm{weightMinors}(-\Lambda_c)(a^{-1}g_\tau)$ is holomorphic of the constant weight $-\Lambda_c$ (signs $1$, order $l$). This is `isHolOfWeight_weightMinors` for the matrix $a^{-1}$, using injectivity of $l$ and step 1.
3. Apply `IsHolOfWeight.integral_mul_conj_weightMinors`, with continuity from `IsHolOfWeight.continuous`.
4. Simplify with `weightMinors_unitary_inv`, `weightMinors_neg`, `Matrix.mul_inv_rev`, the definition of `kTypeNormSq`, and $\det a\ne0$.

## D13. `New.Orbital.kTypeNormSq_mul_kTypeChar_eq_integral`

Hypotheses: $l$ has gap $h$; $x:n\to\mathrm{Circle}$; $J_\varepsilon T_x$ accretive.

Conclusion (the real number $\mathrm{kTypeNormSq}$ cast to ℂ):
$$\mathrm{kTypeNormSq}(\Lambda_c)\cdot\Lambda_c.\mathrm{kTypeChar}(\mathrm{diagTorusK}\,x)=\int_{k\in\mathrm{maxCompactU}\,1}\frac{\mathrm{weightMinors}(-\Lambda_c)(k^HJ_\varepsilon k)}{\mathrm{weightMinors}(-\mu)(k^HJ_\varepsilon T_xk)}\,d\mathrm{haarK}\,1.$$

*Proof.* Let $K=\mathrm{maxCompactU}\,1$ and $A=J_\varepsilon T_x$.
1. Define on $K\times K$
$$\Phi(z_1,z_2)=\frac{\mathrm{weightMinors}\,\Lambda_c(z_1^{-1}J_\varepsilon^{-1}z_1z_2)\ \overline{\mathrm{weightMinors}\,\Lambda_c(z_2)}}{\mathrm{weightMinors}(-\mu)(z_2^H(z_1^{-1}Az_1)z_2)}.$$
   It is continuous on a compact space, hence integrable for the product Haar measure.
2. **Expansion.** For $y\in K$, $\mathrm{weightMinors}\,\Lambda_c(y^{-1}\mathrm{diagTorusK}(x)\,y)=\dfrac{\int_K\Phi(y,k)\,dk}{\mathrm{kTypeNormSq}\,\Lambda_c}$.
   - Use `dsCoeff_of_mem_maxCompactU` and `dsCoeff_eq_flenstedJensen`, with $a=y^{-1}J_\varepsilon^{-1}y$.
   - Then $a^{-1}\cdot(y^{-1}T_xy)=y^{-1}Ay$, which is accretive by `IsAccretive.conjTranspose_mul_mul`.
   - Unfold `flenstedJensen`.
3. **Inner integral.** For $v\in K$, $\int_u\Phi(vu,u^{-1})\,du=\mathrm{kTypeNormSq}\,\Lambda_c\cdot\dfrac{\mathrm{weightMinors}(-\Lambda_c)(v^HJ_\varepsilon v)}{\mathrm{weightMinors}(-\mu)(v^HAv)}$.
   - The integrand rewrites as $\mathrm{weightMinors}\,\Lambda_c(u^{-1}a)\,\mathrm{weightMinors}\,\Lambda_c(u)/\mathrm{weightMinors}(-\mu)(v^HAv)$ with $a=v^{-1}J_\varepsilon^{-1}v$.
   - Apply D12 and `weightMinors_neg`.
4. **Swap.** $\int_y\int_k\Phi(y,k)=\int_v\int_u\Phi(vu,u^{-1})$. This uses `integral_integral`, then `fubini` for the measure-preserving map $(v,u)\mapsto(vu,u^{-1})$ (`measurePreserving_mul_prod_inv` composed with the swap).
5. Unfold `kTypeChar`, substitute steps 2–4, and cancel the nonzero constant $\mathrm{kTypeNormSq}\,\Lambda_c$ (`kTypeNormSq_pos`).

## D14. `New.Orbital.weightMinors_conjTranspose_mul_mul_borel`

Hypotheses: $l$ injective; $w:n\to\mathbb Z$ with $w$ K-dominant for signs $1$ and order $l$; $y\in GL_n(\mathbb C)$; matrices $b,M$ with $b$ a Borel matrix for $l$ and $\det M\ne0$.

Conclusion: $\mathrm{weightMinors}\,w\,((yb)^HM(yb))=\|\mathrm{diagChar}\,w\,b\|^2\cdot\mathrm{weightMinors}\,w\,(y^HMy)$.

*Proof.*
1. $b^H$ is a Borel matrix for the order $-l$.
2. $\mathrm{diagChar}\,w\,b^H\cdot\mathrm{diagChar}\,w\,b=\|\mathrm{diagChar}\,w\,b\|^2$, since $\bar zz=\|z\|^2$.
3. $\mathrm{weightMinors}\,w(b^H(y^HMy)b)=\mathrm{diagChar}\,w\,b^H\cdot\big(\mathrm{weightMinors}\,w(y^HMy)\cdot\mathrm{diagChar}\,w\,b\big)$.
   - Use `IsKDominant.weightMinors_oppBorel_mul` for the left factor and `IsKDominant.weightMinors_mul_borel` for the right factor, both with signs $1$.
   - The determinants involved are nonzero by the hypotheses.
4. Conclude with step 2.

## D15. `New.Orbital.diagChar_div_diagChar_eq_twoRho`

Hypotheses: $l$ injective; $b$ a Borel matrix for $l$.

Conclusion: $\dfrac{\mathrm{diagChar}(-\Lambda_c)\,b}{\mathrm{diagChar}(-\mu)\,b}=\mathrm{diagChar}(\mathrm{twoRho}\,l\,\top)\,b$.

*Proof.* Combine the quotient of products into $\prod_ib_{ii}^{(-\Lambda_c)_i+\mu_i\ldots}$, using `zpow_sub₀` and the nonvanishing of the diagonal entries (`IsBorelMatrix.diag_ne_zero`). Then check the exponent identity $\mu_i-\Lambda_{c,i}=\mathrm{twoRho}\,l\,\top\,i$ by unfolding `lowestKType`, `twoRho` and `paramAddRho`. The compact form has all signs equal, so its compact roots are all roots.

## D16. `New.Orbital.orbital_eq_char_sub_offOrbitIntegral`

Hypothesis: $l$ has gap $h$.

Conclusion: there is $\sigma\in\mathbb C$ with $\|\sigma\|=1$ such that for every $x:n\to\mathrm{Circle}$ with $J_\varepsilon T_x$ accretive,
$$\sigma\int_{\mathrm{USign}\,\varepsilon}l.\mathrm{dsCoeff}(g^{-1}T_xg)\,dg=\mathrm{kTypeNormSq}(\Lambda_c)\cdot\Lambda_c.\mathrm{kTypeChar}(\mathrm{diagTorusK}\,x)-\mathrm{offOrbitIntegral}\,l\,(J_\varepsilon T_x).$$

*Proof.*
1. Take $\sigma=\mathrm{weightMinors}(-\Lambda_c-\Lambda)(J_\varepsilon)$. Its norm is 1 because the diagonal entries of $J_\varepsilon$ are $\pm1$.
2. Given $x$, let $F(y)$ be the integrand of D11 as a function of the matrix $y$.
3. **Flag density.** For $y\in GL_n(\mathbb C)$ and $b$ Borel for $l$, $F(yb)=\|\mathrm{diagChar}(\mathrm{twoRho}\,l\,\top)\,b\|^2F(y)$.
   - Apply D14 to the numerator, with $w=-\Lambda_c$ (dominant by D10) and $M=J_\varepsilon$, which has nonzero determinant.
   - Apply D14 to the denominator, with $w=-\mu$ (dominant by `HasGap.isKDominant_neg_paramAddRho`) and $M=J_\varepsilon T_x$, whose determinant is nonzero by accretivity.
   - Turn the ratio of the two $\mathrm{diagChar}$ factors into the $\mathrm{twoRho}$ factor using D15.
4. $F$ is continuous on $GL_n(\mathbb C)$ (`fun_prop`, with the determinants nonzero).
5. By `integral_eq_sub_setIntegral_compl_openOrbit` (with injectivity of $l$), $F$ is integrable on $\mathrm{USign}\,\varepsilon$ and $\int_{\mathrm{USign}\,\varepsilon}F=\int_{\mathrm{USign}\,1}F-\mathrm{offOrbitIntegral}\,l\,(J_\varepsilon T_x)$.
6. The inclusion $\mathrm{maxCompactU}\,1\to\mathrm{USign}\,1$ is a measure-preserving map from $\mathrm{haarK}\,1$ to `volume`. Hence $\int_{\mathrm{maxCompactU}\,1}F\,d\mathrm{haarK}\,1=\int_{\mathrm{USign}\,1}F$.
7. Combine D11 (with the integrability from step 5), D13, step 5 and step 6.

## D17. `New.Orbital.analyticAt_offOrbitIntegral`

Hypothesis: $A\in M_n(\mathbb C)$ implicit, accretive.

Conclusion: $\mathrm{offOrbitIntegral}\,l$ is complex-analytic at $A$.

*Proof.* Apply `IsAnalyticFamily.analyticAt_integral` to the family given by `isAnalyticFamily_of_differentiable`. It suffices to show that for all $z$ near $A$ (the accretive matrices form a neighbourhood of $A$, `IsAccretive.setOf_mem_nhds`) and for every $k$, the integrand is jointly continuous at $(z,k)$ and complex-differentiable in $z$. This is done by `fun_prop`. Nonvanishing of the determinants comes from accretivity (`IsAccretive.det_ne_zero`), from `GeneralLinearGroup.det_ne_zero` and from `IsHermitianInvolution.det_ne_zero`.

## D18. `New.Orbital.eq_mul_offOrbitIntegral_of_pos`

Parameters: $P,Q\in\mathbb C[n\to\mathbb Z]$ implicit; hypothesis (Orb) for $(P,Q)$; an explicit vector $f:n\to\mathbb Z$; a complex number $z$ with $0<z$.

Conclusion:
$$\sum_{\gamma\in\operatorname{supp}P}P_\gamma\,\mathrm{weightMinors}\,\gamma\,(J_\varepsilon)\,z^{f\cdot\gamma}=\Big(\sum_{\gamma\in\operatorname{supp}Q}Q_\gamma\,\mathrm{weightMinors}\,\gamma\,(J_\varepsilon)\,z^{f\cdot\gamma}\Big)\cdot\mathrm{offOrbitIntegral}\,l\,\big(\operatorname{diag}(z^{f_i})_i\big).$$

*Proof.*
1. For a polynomial $R$ let $T_R(z)$ denote the sum $\sum_{\gamma\in\operatorname{supp}R}R_\gamma\,\mathrm{weightMinors}\,\gamma\,(J_\varepsilon)\,z^{f\cdot\gamma}$. Let $D(z)=\operatorname{diag}(z^{f_i})$.
2. For real $z>0$, $D(z)$ is positive definite, hence accretive.
3. **On the circle.** Suppose $D(e^{i\theta})$ is accretive. Set $x_i=\varepsilon_ie^{i\theta f_i}\in\mathrm{Circle}$.
   - Then $J_\varepsilon T_x=D(e^{i\theta})$.
   - Also $\mathrm{torusEval}\,x\,R=T_R(e^{i\theta})$ for every $R$. This follows by unfolding the evaluation as a finite sum (`torusEval`, `Finsupp.sum`) and using the power-sum identity `zpow_sum_of_ne_zero`.
   - Hence (Orb) gives $T_P(e^{i\theta})=T_Q(e^{i\theta})\cdot\mathrm{offOrbitIntegral}\,l\,(D(e^{i\theta}))$.
4. The map $\theta\mapsto D(e^{i\theta})$ is continuous at $0$, and $D(1)$ is accretive. So $D(e^{i\theta})$ is accretive for all $\theta\ne0$ near $0$. Since $\theta\mapsto e^{i\theta}$ has nonzero derivative at 0, the identity of step 3 holds at points $e^{i\theta}$ arbitrarily close to, but different from, $1$ in ℂ ("frequently" in the punctured neighbourhood).
5. $T_R$ is analytic on $\{z>0\}$ for each $R$, and $D$ is analytic there. So $z\mapsto T_Q(z)\,\mathrm{offOrbitIntegral}\,l\,(D(z))$ is analytic on $\{z>0\}$. This uses D17, composed with $D$, because $D(z)$ is accretive.
6. Apply the identity theorem (`eqOn_of_preconnected_of_frequently_eq`) on the convex, hence preconnected, set $\{z>0\}$, with accumulation point $1$. The two sides agree at the given $z$.

## D19. `New.Orbital.exists_entry_large_outside_orbit`

Explicit parameters: $l\in\mathrm{HCParam}\,\varepsilon$ and $h\in\mathbb N$.

Conclusion: there is a real $r>0$ such that for every $k\in\mathrm{USign}\,1$ whose matrix is not in $\mathrm{openOrbit}\,\varepsilon\,l$, there are $i,j$ with $\varepsilon_i\ne\varepsilon_j$ and
$$r\cdot\|\mathrm{weightMinors}(-\Lambda_c)(k^HJ_\varepsilon k)\|<\|k_{ij}\|^{2h}.$$

*Proof.*
1. The set $C$ of $k$ not in the open orbit is closed in the compact group $\mathrm{USign}\,1$ (`isOpen_openOrbit` and continuity of the coercion), hence compact.
2. For every $k\in C$ there are $i,j$ with $\varepsilon_i\ne\varepsilon_j$ and $k_{ij}\ne0$. Otherwise $k$ would be block diagonal for $\varepsilon$ (`mem_blockDiagAlg`) and would commute with $J_\varepsilon$ (`mem_blockDiagAlg_iff_commute`). Being unitary, it would then lie in $\mathrm{USign}\,\varepsilon$. So $k=k\cdot1$ with $1$ a Borel matrix (`blockTriangular_one`), and $k$ would lie in the open orbit, a contradiction.
3. For such $k,i,j$, the strict inequality holds with $r=0$, since the right side is positive. By continuity in $k$ (`ContinuousAt.eventually_lt`), it holds for $k'$ near $k$ and small $r$.
4. Compactness (`eventually_forall_of_forall_eventually`) turns this into a uniform statement for all small $r$. Pick such an $r>0$ (`exists_gt`).

## D20. `New.Orbital.exists_norm_offOrbitIntegral_le`

Hypotheses: $l$ has gap $h$; $o:n\to\mathbb Z$ implicit with $o(i)<o(j)$ whenever $l(j)<l(i)$; $e:n\to\mathbb Z$.

Conclusion: there is a real $c$ such that, for all sufficiently large natural numbers $s$,
$$\Big\|\mathrm{offOrbitIntegral}\,l\,\big(\operatorname{diag}\big((2^{-1})^{(s\,o+e)_i}\big)_i\big)\Big\|\le c\,(2^{-1})^{\,s\,(o\cdot\mu+h)}.$$

*Proof.*
1. Take $r$ from D19. Take an integer $C$ with $2|e_i|\le C$ for all $i$. Set $c=2^{Ch-e\cdot\mu}/r$.
2. For $s>C^+$ (the natural number $\max(C,0)$), write $A=\operatorname{diag}((2^{-1})^{(so+e)_i})$.
3. It suffices to bound the integrand pointwise on the complement of the orbit by $c\,2^{-s(o\cdot\mu+h)}$. The set integral is then at most that constant times the real measure of the set, which is at most 1 (`norm_setIntegral_le_of_norm_le_const`, `measureReal_le_one`).
4. Fix such $k$ and the indices $i,j$ from D19.
5. Verify the hypotheses of D8 for the data $l:=-\mu$, $f:=-(so+e)$, $m:=s-C$.
   - *Step condition:* if $(-\mu)_c<(-\mu)_a$, then $\mu_a<\mu_c$, so $l_a<l_c$ by `HasGap.paramAddRho_lt_iff`, and hence $o_c+1\le o_a$ (as $o$ reverses the order of $l$). Thus $s(o_c+1)\le so_a$, which gives $(-(so+e))_a+|s-C|\le(-(so+e))_c$.
   - *Gap condition:* $h\le|(-\mu)_i-(-\mu)_j|$ follows from `HasGap.gap` and the definition of `paramAddRho`.
6. The diagonal value is $\|\mathrm{weightMinors}(-\mu)(\mathrm{twoPowDiagConj}\,1\,(-(so+e)))\|=2^{s(o\cdot\mu)+e\cdot\mu}$, by a direct computation with zpow and product identities.
7. D8 applies with $u:=k$. The inverse condition $k^H=k^{-1}$ comes from `U.inv_coe_eq_mul_conjTranspose_mul`. It yields the denominator bound
$$2^{s(o\cdot\mu)+e\cdot\mu}\big(\|k_{ij}\|^22^{s-C}\big)^h\le\|\mathrm{weightMinors}(-\mu)(k^HAk)\|.$$
8. By D19 the numerator satisfies $\|\mathrm{weightMinors}(-\Lambda_c)(k^HJ_\varepsilon k)\|\le\|k_{ij}\|^{2h}/r$.
9. Algebra (`div_le_of_le_mul₀`) shows that $\|k_{ij}\|^{2h}/r$ equals $c\,2^{-s(o\cdot\mu+h)}$ times the denominator lower bound of step 7. Since the denominator lower bound is at most the true denominator, `gcongr` finishes.

## D21. `New.Orbital.coeff_eq_zero_of_low_level`

Hypotheses, in order:
- $l$ has gap $h$.
- $P,Q\in\mathbb C[n\to\mathbb Z]$ implicit.
- (Orb) for $(P,Q)$.
- $o:n\to\mathbb Z$ implicit with $o(i)<o(j)$ whenever $l(j)<l(i)$.
- $\gamma:n\to\mathbb Z$.
- For every $\beta$ with $Q_\beta\ne0$: $o\cdot\gamma<o\cdot\mu+o\cdot\beta+h$.

Conclusion: $P_\gamma=0$.

*Proof.* By contradiction, suppose $P_\gamma\ne0$.
1. Choose $\beta\in\operatorname{supp}P$ minimising $o\cdot\beta$ over the support. Put $L=o\cdot\mu+h$.
2. For $e:n\to\mathbb Z$, a polynomial $R$, an integer $m$ and a complex $t$, define
$$S_e(R,m,t)=\sum_{\gamma'\in\operatorname{supp}R}R_{\gamma'}\,\mathrm{weightMinors}\,\gamma'(J_\varepsilon)\,t^{\,o\cdot\gamma'-(o\cdot\beta-m)}\,(2^{-1})^{e\cdot\gamma'}.$$
3. **Claim:** $S_e(P,0,0)=0$ for every $e$.
   - Take $c$ from D20 for this $e$.
   - For $t=2^{-s}$, factor $S_e(R,m,2^{-s})=2^{-s(m-o\cdot\beta)}\sum_{\gamma'}R_{\gamma'}\,\mathrm{weightMinors}\,\gamma'(J_\varepsilon)\,(2^{-1})^{(so+e)\cdot\gamma'}$.
   - Apply D18 with $f=so+e$ and $z=2^{-1}$. This gives $S_e(P,0,2^{-s})=\dfrac{S_e(Q,L,2^{-s})}{2^{-sL}}\cdot\mathrm{offOrbitIntegral}\,l\,(\operatorname{diag}(2^{-(so+e)_i}))$.
   - By D20, for large $s$, $\|S_e(P,0,2^{-s})\|\le\|S_e(Q,L,2^{-s})\|\cdot c$.
   - The set of real $t$ with $\|S_e(P,0,t)\|\le\|S_e(Q,L,t)\|\,c$ is closed. Since $2^{-s}\to0$, the inequality holds at $t=0$.
   - $S_e(Q,L,0)=0$. For $\beta'\in\operatorname{supp}Q$, minimality of $\beta$ and the last hypothesis give $o\cdot\beta<o\cdot\beta'+L$. So every exponent of $t$ is positive, and $0^{\text{positive}}=0$.
   - Hence $\|S_e(P,0,0)\|\le0$.
4. For $\gamma'\in\mathbb Z^n$, let $\chi_{\gamma'}$ be the character of the multiplicative group $\mathbb Z^n$ into ℂ sending $e$ to $(2^{-1})^{e\cdot\gamma'}$. The assignment $\gamma'\mapsto\chi_{\gamma'}$ is injective (evaluate on the standard basis vectors and take norms). So by `linearIndependent_monoidHom` the characters $\chi_{\gamma'}$ are linearly independent.
5. By step 3, $\sum_{\gamma'\in\operatorname{supp}P}\big(P_{\gamma'}\,\mathrm{weightMinors}\,\gamma'(J_\varepsilon)\,0^{\,o\cdot\gamma'-o\cdot\beta}\big)\chi_{\gamma'}=0$ as a function of $e$. Linear independence gives $P_\beta\,\mathrm{weightMinors}\,\beta(J_\varepsilon)=0$.
6. This contradicts $P_\beta\ne0$ (as $\beta\in\operatorname{supp}P$) and $\mathrm{weightMinors}\,\beta(J_\varepsilon)\ne0$. The latter is a product of nonzero powers of $\pm1$.
