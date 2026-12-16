---
module: "src/Lib/DiscreteSeries/Character/MultiplicityOrbitalIntegral.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "aa5f16617190fe0df42102680f30c1fdf98ef4dc8365de20a7b6d782d2861241", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 35, "undecided": 10, "verified": 4, "wrong": 21}
---

# Account of the module

## Setting

The module has two parts.

**Part 1** (D1–D6) lies in the namespace `New.Orbital`.

- Opened namespaces: `Matrix`, `MeasureTheory`, `Finset`, `ComplexConjugate`, `DiscreteSeries`, `InnerProductSpace`, `GlModule`, `Norms.L2Operator`, `HCParam`.
- Ambient variables:
  - $n$ is a type that must lie in `Type`, not an arbitrary universe, with `Fintype` and `DecidableEq` instances.
  - $\varepsilon:n\to\mathbb Z^\times$ is implicit.
  - $A\in\mathbb N$ is implicit.
  - $l,\nu$ are implicit elements of `HCParam ε`, which is by definition $n\to\mathbb Z$.
- Notation:
  - Write $\overline{z}$ for complex conjugation.
  - Write $\langle\cdot,\cdot\rangle$ for the complex inner product, conjugate-linear in the first slot.
  - $K=$ `maxCompactU ε` is the compact group $U(\operatorname{diag}\varepsilon)\cap U(n)$, a subgroup of $G=$ `USign ε`.
  - $dk$ is the Haar probability measure `haarK ε` on $K$.
  - "volume" on $G$ is `New.haarU`.
  - Elements of $K$ are silently coerced to $G$, and elements of $G$ to matrices.
  - $\chi_\nu=$ `ν.kTypeChar` and $N_\nu=$ `ν.kTypeNormSq` are as in the reference material.
  - $m_\nu=$ `weightMinors ν`.
  - $c_\lambda=$ `l.dsCoeff`.
  - $R=$ `rightRegularL2`.
  - "$\nu$ is K‑dominant" means `IsKDominant ε (-l) ν`.
  - "$l$ has a large gap $A$" means `HasGap` with threshold $500|n|^3+A$.
  - $\Lambda=$ `l.lowestKType`.
  - $\kappa_K(\mu)=$ `l.casimirKValue μ`.

**Part 2** (D7–D35) is a section `OrbitalLaurent`.

- All its declarations are named `New.Orbital.…`.
- Opened namespaces: `Matrix`, `MeasureTheory`, `Finset`, `AddMonoidAlgebra`, `Equiv`, `ConjAct`, `InnerProductSpace`, `ContinuousMap`, `CStarRing`, `Norms.L2Operator`, `Fintype`, `Metric`, `Int`.
- Variables:
  - $n:$ `Type` with `Fintype` and `DecidableEq`.
  - $\varepsilon$ is implicit.
  - $l:$ `HCParam ε` is **explicit**. It is a parameter of exactly those declarations whose statement uses it.
- $\mathbb C[n\to\mathbb Z]$ is the Laurent algebra over $\mathbb C$, and $\mathbb Z[n\to\mathbb Z]$ the one over $\mathbb Z$.
- $|n|$ is the cardinality of $n$.
- $\#$ is the cardinality of a finset.
- Write $\mathrm{rp}_=(l)$ for the product over the relation "equal signs" and $\mathrm{rp}_{\ne}(l)$ for the one over "different signs" (the reference's `rootProd`).
- Write $\delta_l$ for `l.lowerCount Eq`.
- Write $\tau(x)$ for `diagTorusK x`, the diagonal torus element of $K$.
- $W=\{w\in\mathrm{Perm}(n):\varepsilon\circ w=\varepsilon\}$.
- Matrix norms are $\ell^2$ operator norms.

Only D23 is declared `noncomputable`.

---

## D1. `New.Orbital.integral_mul_conj_kTypeChar`

**Hypotheses.** $f:K\to\mathbb C$ continuous (implicit, with an automatic continuity proof); $\nu$ arbitrary.

**Conclusion.**
$$\int_K f(k)\overline{\chi_\nu(k)}\,dk=\int_K\frac1{N_\nu}\Big(\int_K\overline{m_\nu(k)}\,f(yky^{-1})\,dk\Big)dy.$$

**Proof.**
1. Put $F(y,k)=f(yky^{-1})\overline{m_\nu(k)}$.
2. Apply `New.integral_skew_product` with the maps $k\mapsto y^{-1}ky$. Each preserves Haar measure, being a left translation composed with a right translation. Integrability of $F$ on $K\times K$ follows from compactness, continuity and nonvanishing of determinants. This gives $\int_k\int_yF(y,y^{-1}ky)=\int_y\int_kF(y,k)$.
3. Unfold `kTypeChar` as $N_\nu^{-1}\int_y m_\nu(y^{-1}ky)\,dy$. Pull conjugation inside the integral to get $f(k)\overline{\chi_\nu(k)}=N_\nu^{-1}\int_yF(y,y^{-1}ky)\,dy$.
4. Integrate in $k$, move the constant out, and use the skew identity.

## D2. `New.Orbital.integral_conj_kTypeChar`

**Conclusion.** $\int_K1\cdot\overline{\chi_\nu(k)}\,dk$ equals $1$ if $\nu=0$ and $0$ otherwise.

**Proof.** Rewrite by D1 with $f=1$.
- **Case $\nu=0$.** Here $m_0=1$ and $N_0=1$, since determinants are nonzero, so the value is $1$.
- **Case $\nu\ne0$.**
  1. Let $I=\int_Km_\nu$. It suffices to show $I=0$.
  2. Suppose $I\ne0$.
  3. For each torus point $t$, left invariance of Haar measure under $\operatorname{diag}(t)$ gives $\mathrm{torusEval}\ t\,(I\cdot\mathrm{single}\ \nu)=\mathrm{torusEval}\ t\,(I\cdot\mathrm{single}\ 0)$.
  4. By `eq_of_torusEval_eq`, the two monomials coincide.
  5. Injectivity of $\mathrm{single}$ in the exponent, for nonzero coefficient, gives $\nu=0$, a contradiction.

## D3. `New.Orbital.mean_coefficient_lowering`

**Hypotheses, in order.**
- $n$ nonempty; $l$ has a large gap $A$ (named instance `hg`).
- $\nu$ is K‑dominant.
- $x\in G$ and a continuous linear functional $\varphi:L^2(G,\mathrm{vol})\to\mathbb C$.
- `hφ`: for every $w\in L^2$,
$$\varphi(w)=\int_K\overline{m_\nu(k)}\,\big\langle \mathrm{toL2}(c^{\rm gen}),R(x)R(k)w\big\rangle dk,$$
where $c^{\rm gen}=$ `l.dsGenerator` and toL2 is `hg.toL2`.
- $y\in$ `l.DsModule`; indices $a,c$ with $\varepsilon_a=\varepsilon_c$ and $l_c\le l_a$.

**Conclusion.** $\varphi(\mathrm{toL2}(E_{ca}y))=[c=a]\,\nu_c\cdot\varphi(\mathrm{toL2}\,y)$. Here $E_{ca}$ is the operator by which `l.dsAction` lets the elementary matrix $e_{ca}$ act.

**Proof.**
1. $e_{ca}$ lies in `blockDiagAlg ε`, because $\varepsilon_a=\varepsilon_c$.
2. Define $\Phi(g)=\int_Km_\nu(gk^{-1})\,y(xk)\,dk$ on matrices.
3. $\Phi$ is analytic at $1$. Use `IsAnalyticFamily.analyticAt_integral` and `IsAnalyticFamily.of_analyticAt`, applied to the analytic function $(g,p,q)\mapsto m_\nu(gp)q$.
4. For $j\in K$, $\varphi(R(j)\,\mathrm{toL2}\,y)=\Phi(j)$. This uses right invariance of Haar measure, `weightMinors_unitary_inv`, `inner_toL2_dsGenerator_rightRegularL2` and `rep_apply_apply`.
5. By `fderiv_eq_on_blockDiagAlg` and the derived-action property `isDerivedAction_toL2` (differentiated through $\varphi$), $D\Phi(1)(e_{ca})=\varphi(\mathrm{toL2}(E_{ca}y))$.
6. Near $1$, for block diagonal $b$ that is Borel for $-(-l)$, `weightMinors_oppBorel_mul` gives $\Phi(b)=\mathrm{diagChar}\ \nu\ b\cdot\Phi(1)$.
7. `fderiv_eq_of_borel_equivariant` with the identity chart and $o=-l$ gives $D\Phi(1)(e_{ca})=[c=a]\nu_c\,\Phi(1)$.
8. Also $\varphi(\mathrm{toL2}\,y)=\Phi(1)$. Combining the steps gives the claim.

## D4. `New.Orbital.exists_isKHighest_inner_eq_mean_coefficient`

**Hypotheses.** Nonempty $n$; large gap $A$; $\nu$ K‑dominant; $s\in\mathbb N$ with $\kappa_K(\nu)-\kappa_K(\Lambda)\le s$ (as reals); $x$, $\varphi$ and `hφ` exactly as in D3.

**Conclusion.** There is $v$ in the level‑$s$ step of the filtration of `l.dsAction` generated by `l.dsGenerator` such that:
- $v$ is K‑highest of weight $\nu$ for `l.dsAction`; and
- for every $t$ and every $y$ in the level‑$t$ step, $\varphi(\mathrm{toL2}\,y)=\langle v,y\rangle$.

**Proof.**
1. Let $W_t$ be the filtration steps. They are finite dimensional, by `finite_filtration` applied to `isKHighest_dsGenerator` together with `isUnitaryCasimirGe`.
2. Let $z_t\in W_t$ represent, by Riesz, the functional $\varphi\circ\mathrm{toL2}|_{W_t}$ (an adjoint applied to $1$). For $y\in W_t$ and $t\le t'$, $\langle z_{t'},y\rangle=\varphi(\mathrm{toL2}\,y)$.
3. Each $z_t$ is K‑highest of weight $\nu$, by `IsKHighest.of_E_eq_smul`. To compute $E_{ac}z_t$, test against $y\in W_t$. Use the adjoint relation `inner_E_left`, stability of the filtration under compact $E$, and D3.
4. Take $v=z_s$.
5. For any $t$, $z_{\max(s,t)}-z_s$ is a $\kappa_K(\nu)$‑eigenvector of the compact Casimir operator (`casimirK_eq_smul`). It is orthogonal to $W_s$, since both $z$'s represent $\varphi$ there.
6. As $\kappa_K(\nu)\le\kappa_K(\Lambda)+s$, `mem_orthogonal_filtration_of_casimirK` shows it is orthogonal to $W_t$. Hence $\langle z_s,y\rangle=\varphi(\mathrm{toL2}\,y)$ for $y\in W_t$.

## D5. `New.Orbital.mean_coefficient_eq_sum_norm_sq`

**Hypotheses.**
- Nonempty $n$; large gap $A$; $\nu$ K‑dominant; $s$ as in D4.
- A complex submodule $V\subseteq$ `l.DsModule` such that $v\in V$ iff $v$ is K‑highest of weight $\nu$ and $v$ lies in the level‑$s$ filtration step.
- A finite index type $I$ (any universe) and an orthonormal basis $(b_i)_{i\in I}$ of $V$.
- $x\in G$.

**Conclusion.**
$$N_\nu^{-1}\int_K\overline{m_\nu(k)}\,c_\lambda(xkx^{-1})\,dk=\sum_{i\in I}b_i(x)\overline{b_i(x)},$$
where $b_i(x)$ is the value at $x$ of the function underlying $b_i$.

**Proof.**
1. Let $T$ be the functional $w\mapsto\langle\mathrm{toL2}\,c^{\rm gen},R(x)w\rangle$. Let $\varphi$ be the strong integral over $K$ of $k\mapsto\overline{m_\nu(k)}\,T\circ R(k)$. Then `hφ` holds, by `strongIntegral_apply` and integrability on the compact group.
2. D4 gives a K‑highest $v$ representing $\varphi\circ\mathrm{toL2}$ on the filtration steps.
3. The functional $\varphi-\langle\mathrm{toL2}\,v,\cdot\rangle$ kills $R(x^{-1})\mathrm{toL2}\,c^{\rm gen}$. This follows from `IsKHighest.coeffMap_eq_zero`, applied to the coefficient map from `IsDerivedAction.isCoeffMap`, with the bound $\|R(g)\mathrm{toL2}\,y\|=\|y\|$.
4. $\varphi(R(x^{-1})\mathrm{toL2}\,c^{\rm gen})$ is exactly the integral on the left.
5. For each $i$, $\langle v,b_i\rangle=N_\nu b_i(x)$. This uses `IsKHighest.integral_conj_weightMinors_mul` and the representation property.
6. Also $\langle\mathrm{toL2}\,b_i,R(x^{-1})\mathrm{toL2}\,c^{\rm gen}\rangle=\overline{b_i(x)}$, by `form_apply_eq_form_inv_apply`.
7. Expand $\mathrm{toL2}\,v=\sum_i\langle b_i,v\rangle\mathrm{toL2}\,b_i$ and combine. Cancel the nonzero $N_\nu$.

## D6. `New.Orbital.exists_kType_multiplicity`

**Hypotheses.** Nonempty $n$; large gap $A$; $\nu$ K‑dominant.

**Conclusion.** Put $\rho(g)=\int_Kc_\lambda(g^{-1}kg)\overline{\chi_\nu(k)}\,dk$ for $g\in G$. Then $\rho$ is integrable, and there is $m\in\mathbb N$ with:
- $\deg_\lambda\int_G\rho=m$, where $\deg_\lambda=$ `l.formalDegree`;
- $\nu=\Lambda\Rightarrow m=1$;
- $m\ne0\Rightarrow\nu-\Lambda\in$ `l.rootCone`.

**Proof.**
1. Choose $s\ge\kappa_K(\nu)-\kappa_K(\Lambda)$.
2. Let $V$ be the space of K‑highest weight‑$\nu$ vectors in the level‑$s$ step. It is finite dimensional. Take a standard orthonormal basis $b$ and set $S(g)=\sum_ib_i(g)\overline{b_i(g)}$.
3. D5 says $N_\nu^{-1}\int_K\overline{m_\nu}\,c_\lambda(xkx^{-1})=S(x)$.
4. Each $b_i\overline{b_i}$ is integrable, being a product of two $L^2$ functions. Moreover $\deg_\lambda\int b_i\overline{b_i}=1$, by `inner_toL2_rightRegularL2` and $\|\mathrm{toL2}\,b_i\|=1$. Hence $\dim V=\deg_\lambda\int S$.
5. By D1, $\rho(g)=\int_KS(g^{-1}y)\,dy$. Integrability of $\rho$ and $\int\rho=\int S$ follow from `integral_skew_product`, using right and inversion invariance. So $m=\dim V$.
6. If $\nu=\Lambda$:
   - $S(x)=c_\lambda(x)\overline{c_\lambda(x)}$, by `integral_conj_weightMinors_lowestKType_mul_dsCoeff` and `dsCoeff_inv`.
   - `dsCoeff_schur_orthogonality` then gives $\dim V=1$.
7. If $m\ne0$ but $\nu-\Lambda\notin$ rootCone:
   - `integral_conj_weightMinors_mul_dsCoeff_eq_zero` gives $S\equiv0$.
   - Hence $\dim V=0$, a contradiction.

---

## D7. `New.Orbital.IsConeSeriesMultiple` (def, a `Prop`)

**Parameters.** $l$ (explicit), $a:n\to\mathbb Z$, and $D,P\in\mathbb C[n\to\mathbb Z]$.

**Definition.** There exists $t:(n\to\mathbb Z)\to\mathbb C$ such that:
1. for every $\gamma$, $P_\gamma=\sum_{\beta}D_\beta\,t(-\beta+\gamma)$, the sum running over the support of $D$ and $P_\gamma$, $D_\beta$ being Laurent coefficients;
2. $t(a)=1$;
3. for every $\gamma$ with $t(\gamma)\ne0$ there is $\mu$ with $(\mathrm{alternant}\ \varepsilon\ \mu)_\gamma\ne0$ and $\mu-a\in$ `l.rootCone`.

## D8. `New.Orbital.sq_norm_mul_norm_prod_sub_le`

**Hypotheses.** Nonempty $n$; $u\in G$; $t:n\to$ `Circle`.

**Conclusion.** Let $\mathrm{Opp}=$ `oppositePairs ε`. Then
$$\Big(\tfrac{\|u\|}{2}\Big)^2\Big\|\prod_{p\in\mathrm{Opp}}(t_{p_1}-t_{p_2})\Big\|\le\big(2\|u^{-1}\operatorname{diag}(t)u\|\big)^{\#\mathrm{Opp}}.$$

**Proof.**
1. Let $g=u^{-1}\operatorname{diag}(t)u$. Let $\phi$ be the algebra map $v\mapsto u^{-1}\operatorname{diag}(v)u$, so $\phi(t)=g$.
2. By induction on a finset $s$ of indices, $\|\phi(\prod_{i\in s}(t-t_i))\|\le(2\|g\|)^{\#s}$. This uses $\|g\|\ge1$.
3. By `sq_le_norm_det_blockDiagPart` and `norm_det_blockDiagPart` (sign $+1$), the left side is at most the norm of the principal minor, on the $+1$ indices, of $\phi(\prod_{i:\varepsilon_i\ne1}(t-t_i))$.
4. Factor this minor with two uses of `principalMinor_mul` and with `principalMinor_coe_inv`. This produces exactly the product over opposite pairs.
5. Bound by `norm_principalMinor_le_pow` and the induction estimate.

## D9. `New.Orbital.integrable_mul_dsCoeff_conj`

**Hypotheses, in order.**
- $l$ explicit; nonempty $n$; $l$ has a large gap with $A=10|n|^5$.
- $d\in C(K,\mathbb C)$ such that for all $y\in K$ and $x$, $d(y\tau(x)y^{-1})=\mathrm{torusEval}\ x\big(\mathrm{rp}_{\ne}(-l)^{N}\big)$, with $N=4|n|^2+1$.
- $\psi\in C(G,C(K,\mathbb C))$ with $\psi(g)(k)=c_\lambda(g^{-1}kg)$.

**Conclusion.** $g\mapsto d\cdot\psi(g)$, with values in the Banach space $C(K,\mathbb C)$ and pointwise product, is integrable on $G$ for volume.

**Proof.**
1. Dominate $\|d\,\psi(g)\|_\infty$ by $2^{2N\#\mathrm{Opp}}(2/\|g\|)^{2N}$. This is integrable by `DiscreteSeries.integral_decay_le` with the identity homomorphism and $c=2N>8|n|^2$. Measurability follows from continuity. The pointwise bound is shown next.
2. Each $k\in K$ is $y\tau(t)y^{-1}$ (`exists_conj_diagTorusK`). Put $u=y^{-1}g$ and $g'=u^{-1}\operatorname{diag}(t)u$.
3. The gap requirement $\#\mathrm{Opp}\cdot N\le500|n|^3+10|n|^5$ is a polynomial inequality in $|n|$.
4. By D8, $\|\prod_{\rm Opp}(t_{p_1}-t_{p_2})\|\le(2\|g'\|)^{\#\mathrm{Opp}}/(\|u\|/2)^2$.
5. $\|u\|=\|g\|$ because $y$ is unitary, and $g'$ is the conjugate $g^{-1}(y\operatorname{diag}(t)y^{-1})g$.
6. By `torusEval_rootProd_noncompact`, the evaluation of the root product is, up to sign, the product over opposite pairs.
7. `norm_dsCoeff_le_pow` gives $\|c_\lambda(g')\|\le(2/\|g'\|)^{\#\mathrm{Opp}N}$.
8. Multiply the two bounds. The product is the claimed dominating function.

## D10. `New.Orbital.finite_support_inner_of_int`

**Hypotheses.** Types $\iota$, $H$ (any universe), with $H$ a complex inner product space; an orthonormal family $v:\iota\to H$; $x\in H$; and for each $i$ an integer $z$ with $\langle v_i,x\rangle=z$.

**Conclusion.** The support of $i\mapsto\langle v_i,x\rangle$ is finite.

**Proof.**
1. By Bessel's inequality, $i\mapsto\|\langle v_i,x\rangle\|^2$ is summable. So it tends to $0$ along the cofinite filter, and $\{i:\|\langle v_i,x\rangle\|^2\ge1\}$ is finite.
2. A nonzero integer has absolute value at least $1$, so the support lies in this finite set.

## D11. `New.Orbital.kTypeChar_mul_mul_inv`

**Hypotheses.** $\nu:n\to\mathbb Z$ (read as an `HCParam ε`), $y,k\in K$.

**Conclusion.** $\chi_\nu(yky^{-1})=\chi_\nu(k)$.

**Proof.** The denominators are identical. In the numerators, use left invariance of Haar measure under $y$, then associativity.

## D12. `New.Orbital.exists_alternant_eq_rootProd_mul`

**Parameters and hypotheses.** $l$ explicit; $\gamma,\nu:n\to\mathbb Z$; $s\in\mathbb Z$; $l$ injective; $\nu$ K‑dominant; and for every Weyl‑antisymmetric $t$ (for $\varepsilon$), $t(\gamma)=s\,t(\nu+\delta_l)$.

**Conclusion.** There is $P\in\mathbb C[n\to\mathbb Z]$ with:
- for all $y\in K$ and $x$, $s\,\chi_\nu(y\tau(x)y^{-1})=\mathrm{torusEval}\ x\,P$; and
- $\mathrm{alternant}\ \varepsilon\ \gamma=\mathrm{rp}_=(l)\cdot P$.

**Proof.**
1. `weyl_character_kTypeChar` gives $P_0$ with $\chi_\nu\circ\tau=\mathrm{torusEval}(\cdot)P_0$. It also gives the Weyl formula $\mathrm{torusEval}(\mathrm{rp}_=)\cdot\chi_\nu\circ\tau=\mathrm{torusEval}(\mathrm{alternant}(\nu+\delta_l))$.
2. Take $P=sP_0$. The first claim follows with D11.
3. For the second, use `eq_of_torusEval_eq`. For fixed $x$, $\gamma\mapsto\mathrm{torusEval}\ x(\mathrm{alternant}\ \varepsilon\ \gamma)$ is Weyl‑antisymmetric, being a determinant (`torusEval_alternant`) with permuted columns. So the hypothesis applies, and the Weyl formula finishes.

## D13. `New.Orbital.mem_closure_of_conj_eq`

**Hypotheses.**
- $h\in C(K,\mathbb C)$ and a set $S\subseteq C(K,\mathbb C)$.
- $h(y\tau(x)y^{-1})=h(\tau(x))$ for all $y,x$.
- For every $p\in\mathbb C[n\to\mathbb Z]$ some $f\in S$ satisfies $f(y\tau(x)y^{-1})=\frac1{|W|}\sum_{w\in W}\mathrm{torusEval}(x\circ w)\,p$.

**Conclusion.** $h$ lies in the closure of $S$ (sup‑norm topology).

**Proof.**
1. Fix $r>0$. By `denseRange_torusEval`, choose $p$ with $\sup_x|h(\tau(x))-\mathrm{torusEval}\ x\,p|<r$.
2. Take $f\in S$ for this $p$.
3. For $k=y\tau(x)y^{-1}$, $f(k)$ is an average over $W$ of the numbers $\mathrm{torusEval}(x\circ w)p$.
4. Each lies within $r$ of $h(\tau(x))=h(k)$. This uses `apply_comp_perm_of_conj_invariant`, which says $h\circ\tau$ is $W$‑invariant.
5. Balls are convex, so $f(k)$ is within $r$ of $h(k)$.

## D14. `New.Orbital.IsWeylFamily` (structure, `Prop`)

**Parameters.** $l$ (explicit), $X:(n\to\mathbb Z)\to C(K,\mathbb C)$, $Y:(n\to\mathbb Z)\to\mathbb C[n\to\mathbb Z]$.

**Fields, in order.**
- `apply_conj`: for all $\gamma,y,x$, $X_\gamma(y\tau(x)y^{-1})=\mathrm{torusEval}\ x\,(Y_\gamma)$.
- `alternant_eq`: for all $\gamma$, $\mathrm{alternant}\ \varepsilon\ \gamma=\mathrm{rp}_=(l)\cdot Y_\gamma$.

D15–D21 live in the namespace `New.Orbital.IsWeylFamily`. There $l,X,Y$ are implicit and `hXY` is the first explicit hypothesis. $\sum_\gamma p_\gamma Y_\gamma$ denotes the linear combination of the family with coefficients the Laurent coefficients of $p$.

## D15. `New.Orbital.IsWeylFamily.torusEval_rootProd_mul`

**Hypotheses.** `hXY`; $p\in\mathbb C[n\to\mathbb Z]$; $x$.

**Conclusion.**
$$\mathrm{torusEval}\ x\Big(\mathrm{rp}_=(l)\sum_\gamma p_\gamma Y_\gamma\Big)=\sum_{w\in W}\mathrm{sgn}(w)\,\mathrm{torusEval}(x\circ w)\,p.$$

**Proof.**
1. $\mathrm{torusEval}\ x(\mathrm{alternant}\ \varepsilon\ \gamma)=\sum_{w\in W}\mathrm{sgn}(w)\prod_ix_{w(i)}^{\gamma_i}$. This comes from `torusEval_alternant` and the Leibniz determinant formula.
2. Expand the combination and use `alternant_eq`. The left side becomes $\sum_\gamma p_\gamma\,\mathrm{torusEval}\ x(\mathrm{alternant}\ \varepsilon\ \gamma)$.
3. Insert step 1, swap sums, and recognise $\mathrm{torusEval}(x\circ w)p$.

## D16. `New.Orbital.IsWeylFamily.linearCombination_apply_conj`

**Hypotheses.** `hXY`; $l$ injective; $p,q$; for all $x$, $\sum_{w\in W}\mathrm{sgn}(w)\,\mathrm{torusEval}(x\circ w)\,p=\mathrm{torusEval}\ x(\mathrm{rp}_=(l)\,q)$; $y\in K$; $x$.

**Conclusion.** $\big(\sum_\gamma p_\gamma X_\gamma\big)(y\tau(x)y^{-1})=\mathrm{torusEval}\ x\,q$.

**Proof.**
1. $\mathrm{rp}_=(l)\neq0$. Otherwise `alternant_eq` would make $\mathrm{alternant}\ \varepsilon\ \delta_l$ vanish. But `alternant_coeff_of_isKDominant` with $\nu=\nu'=0$ (zero is K‑dominant) gives that its coefficient at $\delta_l$ is $1$.
2. By D15 and the hypothesis, $\mathrm{rp}_=\cdot\sum p_\gamma Y_\gamma$ and $\mathrm{rp}_=\cdot q$ have equal evaluations. So `eq_of_torusEval_eq` and cancellation give $\sum p_\gamma Y_\gamma=q$.
3. Evaluate the combination with `apply_conj`.

## D17. `New.Orbital.IsWeylFamily.linearCombination_rootProd_mul_apply_conj`

**Hypotheses.** `hXY`, $l$ injective, $p$, $y$, $x$.

**Conclusion.** The combination of $X$ with coefficients those of $\mathrm{rp}_=(l)\cdot p$, evaluated at $y\tau(x)y^{-1}$, equals $\sum_{w\in W}\mathrm{torusEval}(x\circ w)\,p$.

**Proof.**
1. Rewrite the right side with `torusEval_comp_perm` as the evaluation of one polynomial, the sum of the permuted copies of $p$.
2. Apply D16 with $q$ equal to that polynomial. Its hypothesis follows from `weyl_denominator`, which says $\mathrm{rp}_==\mathrm{alternant}(\delta_l)$. It also uses antisymmetry of that alternant under $W$ (`torusEval_comp_eq_mul_iff`, `isWeylAntisymm_alternant`).

## D18. `New.Orbital.IsWeylFamily.exists_apply_conj_eq`

**Hypotheses.** `hXY`, $l$ injective, $D\in\mathbb C[n\to\mathbb Z]$, and for all $w\in W$ and all $x$, $\mathrm{torusEval}(x\circ w)D=\mathrm{torusEval}\ x\,D$.

**Conclusion.** There is $d\in C(K,\mathbb C)$ with $d(y\tau(x)y^{-1})=\mathrm{torusEval}\ x\,D$ for all $y,x$.

**Proof.** Take $d$ to be the combination of $X$ with the coefficients of $\mathrm{rp}_=(l)\cdot|W|^{-1}D$. By D17 and Weyl invariance of $D$, the sum over $W$ is $|W|$ equal terms.

## D19. `New.Orbital.IsWeylFamily.inner_toLp_mul`

Write $\mathrm{toLp}$ for the embedding of $C(K,\mathbb C)$ into $L^2(dk)$.

**Hypotheses.** `hXY`; $l$ injective; $d\in C(K,\mathbb C)$; $D$; $d(y\tau(x)y^{-1})=\mathrm{torusEval}\ x\,D$; $\gamma$; $f\in C(K,\mathbb C)$.

**Conclusion.**
$$\langle\mathrm{toLp}\,X_\gamma,\mathrm{toLp}(d f)\rangle=\sum_\beta D_\beta\langle\mathrm{toLp}\,X_{-\beta+\gamma},\mathrm{toLp}\,f\rangle.$$

**Proof.**
1. Let $S=\sum_\beta\overline{D_\beta}\,\mathrm{single}(-\beta)$. Then $\mathrm{torusEval}\ x\,S=\overline{\mathrm{torusEval}\ x\,D}$.
2. Apply D16 to the combination of $X$ with the coefficients of $S\cdot\mathrm{single}\ \gamma\ 1$. Its value at $y\tau(x)y^{-1}$ is $\mathrm{torusEval}\ x(S\,Y_\gamma)$. The hypothesis of D16 uses D15 for $p=\mathrm{single}\ \gamma\ 1$ and Weyl invariance of $d$.
3. Every $k\in K$ is conjugate to a torus element. At such points the pointwise product $\overline{d}\,X_\gamma$ agrees with that combination, since $\overline d$ corresponds to $S$.
4. Hence $\langle X_\gamma,df\rangle=\langle\sum_\beta\overline{D_\beta}X_{-\beta+\gamma},f\rangle$.
5. Expand by sesquilinearity. Conjugate‑linearity in the first slot turns $\overline{D_\beta}$ into $D_\beta$.

## D20. `New.Orbital.IsWeylFamily.eq_linearCombination`

**Hypotheses.**
- `hXY`; $l$ injective.
- An index type $\iota$ (any universe) and $e:\iota\to C(K,\mathbb C)$ such that $\mathrm{toLp}\circ e$ is orthonormal.
- Each $X_\gamma$ lies in the complex span of the range of $e$.
- $h\in C(K,\mathbb C)$ with $h(y\tau(x)y^{-1})=h(\tau(x))$.
- A finitely supported $a:\iota\to\mathbb C$ with $a_i=\langle\mathrm{toLp}\,e_i,\mathrm{toLp}\,h\rangle$.

**Conclusion.** $h=\sum_ia_ie_i$.

**Proof.**
1. Let $r=h-\sum a_ie_i$ and let $A$ be the conjugate‑linear functional $f\mapsto\langle\mathrm{toLp}\,r,\mathrm{toLp}\,f\rangle$.
2. $A(e_i)=0$ for all $i$, by orthonormality and the formula for $a_i$. So each $X_\gamma\in\ker A$ by the span hypothesis.
3. $h\in\ker A$. The kernel is closed. By D13, $h$ lies in the closure of the set of combinations of $X$ with coefficients those of $\mathrm{rp}_=\cdot|W|^{-1}p$. D17 supplies D13's averaging hypothesis. These combinations lie in $\ker A$.
4. So $A(r)=0$, i.e. $\|\mathrm{toLp}\,r\|^2=0$. Injectivity of $\mathrm{toLp}$ on continuous functions gives $r=0$.

## D21. `New.Orbital.IsWeylFamily.torusEval_linearCombination_alternant`

**Hypotheses.** `hXY`; an index type $\iota$; $\mu:\iota\to(n\to\mathbb Z)$; finitely supported $a:\iota\to\mathbb C$; $y\in K$; $x$.

**Conclusion.**
$$\mathrm{torusEval}\ x\Big(\sum_ia_i\,\mathrm{alternant}\ \varepsilon\ \mu_i\Big)=\mathrm{torusEval}\ x(\mathrm{rp}_=(l))\cdot\Big(\sum_ia_iX_{\mu_i}\Big)(y\tau(x)y^{-1}).$$

**Proof.** Expand both combinations. Rewrite each alternant with `alternant_eq`, and each $X_{\mu_i}$ at the conjugate with `apply_conj`. Pull out the common factor.

---

## D22. `New.Orbital.IsStraightening` (structure, `Prop`)

**Parameters.** $l$ (explicit), $s:(n\to\mathbb Z)\to\mathbb Z$, $\nu:(n\to\mathbb Z)\to(n\to\mathbb Z)$.

**Fields, in order.**
- `isKDominant`: for every $\gamma$, $\nu(\gamma)$ is K‑dominant (for $-l$).
- `apply_eq`: for every $\gamma$ and every Weyl‑antisymmetric $t:(n\to\mathbb Z)\to\mathbb C$, $t(\gamma)=s(\gamma)\,t(\nu(\gamma)+\delta_l)$.

## D23. `New.Orbital.virtualChar` (noncomputable def)

**Parameters (all explicit).** $\varepsilon$, $s$, $\nu$ as above, and $\gamma:n\to\mathbb Z$.

**Value.** The element $s(\gamma)\cdot\chi_{\nu(\gamma)}$ of $C(K,\mathbb C)$, with $\nu(\gamma)$ read as an `HCParam ε` and the integer $s(\gamma)$ cast to $\mathbb C$.

D24–D29 live in `New.Orbital.IsStraightening`, with $l,s,\nu$ implicit and `hs` a straightening.

## D24. `New.Orbital.IsStraightening.coeff_alternant`

**Hypotheses.** `hs`; $l$ injective; $\mu$ K‑dominant; $\gamma$.

**Conclusion.** $(\mathrm{alternant}\ \varepsilon\ (\mu+\delta_l))_\gamma=s(\gamma)\cdot[\nu(\gamma)=\mu]$.

**Proof.** The coefficient function of an alternant is Weyl‑antisymmetric (`isWeylAntisymm_alternant`). So `apply_eq` rewrites its value at $\gamma$ as $s(\gamma)$ times its value at $\nu(\gamma)+\delta_l$. Then `alternant_coeff_of_isKDominant`, applied to the K‑dominant weights $\mu$ and $\nu(\gamma)$, evaluates that value.

## D25. `New.Orbital.IsStraightening.apply_add_lowerCount`

**Hypotheses.** `hs`; $l$ injective; $\mu$ K‑dominant.

**Conclusion.** $\nu(\mu+\delta_l)=\mu$ and $s(\mu+\delta_l)=1$.

**Proof.** D24 at $\gamma=\mu+\delta_l$ expresses the coefficient as $s(\gamma)[\nu(\gamma)=\mu]$. By `alternant_coeff_of_isKDominant` with $\mu$ twice, it also equals $1$. A product of an integer and an indicator equal to $1$ forces both conclusions.

## D26. `New.Orbital.IsStraightening.exists_isWeylFamily`

**Hypotheses.** `hs`; $l$ injective.

**Conclusion.** There is $Y$ such that $(\mathrm{virtualChar}\ \varepsilon\ s\ \nu,Y)$ is a Weyl family for $l$.

**Proof.** For each $\gamma$, apply D12 with $\nu(\gamma)$ and $s(\gamma)$, using the two fields of `hs`. Choose the resulting $Y_\gamma$. Its two properties are the two conclusions of D12, after unfolding the definition of virtualChar.

## D27. `New.Orbital.IsStraightening.inner_virtualChar`

**Hypotheses.** `hs`; $l$ injective; $\gamma,\mu$.

**Conclusion.** $\langle\mathrm{toLp}(\mathrm{virtualChar}\,\gamma),\mathrm{toLp}(\mathrm{virtualChar}\,\mu)\rangle=(\mathrm{alternant}\ \varepsilon\ \mu)_\gamma$.

**Proof.**
1. First, $\langle\mathrm{toLp}(\mathrm{virtualChar}\,\beta),\mathrm{toLp}\,1\rangle=(\mathrm{alternant}(\delta_l))_\beta$. This uses D24 with $\mu=0$ and D2.
2. Take $Y$ from D26.
3. Write $\mathrm{virtualChar}\,\mu$ as its product with $1$. Apply D19 with $d=\mathrm{virtualChar}\,\mu$ and $D=Y_\mu$. The result is $\sum_\beta(Y_\mu)_\beta(\mathrm{alternant}(\delta_l))_{-\beta+\gamma}$.
4. Since $\mathrm{alternant}\,\mu=\mathrm{rp}_=\cdot Y_\mu$ and $\mathrm{rp}_==\mathrm{alternant}(\delta_l)$ (`weyl_denominator`), this sum is the coefficient at $\gamma$ of that product (`coeff_mul_apply_left`), namely $(\mathrm{alternant}\,\mu)_\gamma$.

## D28. `New.Orbital.IsStraightening.orthonormal_virtualChar`

**Hypotheses.** `hs`; $l$ injective.

**Conclusion.** The family $\mu\mapsto\mathrm{toLp}\big(\mathrm{virtualChar}\ \varepsilon\ s\ \nu\ (\mu+\delta_l)\big)$, indexed by the subtype of K‑dominant $\mu$, is orthonormal in $L^2(dk)$.

**Proof.** Use `orthonormal_iff_ite`. Compute inner products by D27. Evaluate the alternant coefficients with D25 and D24. They give $1$ for equal indices and $0$ otherwise.

## D29. `New.Orbital.IsStraightening.virtualChar_mem_span`

**Hypotheses.** `hs`; $l$ injective; $\gamma$.

**Conclusion.** $\mathrm{virtualChar}\,\gamma$ lies in the complex span of $\{\mathrm{virtualChar}(\mu+\delta_l):\mu\text{ K‑dominant}\}$.

**Proof.** By D25 at the K‑dominant weight $\nu(\gamma)$, $\mathrm{virtualChar}\,\gamma=s(\gamma)\,\mathrm{virtualChar}(\nu(\gamma)+\delta_l)$. This is a scalar multiple of a generator.

---

## D30. `New.Orbital.integral_mul_dsCoeff_apply_conj`

**Hypotheses.** $l$ explicit; $d$, $D$ with $d(y\tau(x)y^{-1})=\mathrm{torusEval}\ x\,D$; $\psi$ with $\psi(g)(k)=c_\lambda(g^{-1}kg)$; $g\mapsto d\,\psi(g)$ integrable on $G$; $y\in K$; $x$.

**Conclusion.**
$$\Big(\int_Gd\,\psi(g)\,dg\Big)(y\tau(x)y^{-1})=\mathrm{torusEval}\ x\,D\cdot\int_Gc_\lambda\big(g^{-1}\,\mathrm{diagTorus}_\varepsilon(x)\,g\big)\,dg.$$

**Proof.**
1. Evaluation at a point commutes with the Bochner integral, by integrability.
2. The integrand becomes $d(y\tau(x)y^{-1})\cdot c_\lambda(g^{-1}y\tau(x)y^{-1}g)$. Pull out the constant factor $\mathrm{torusEval}\ x\,D$.
3. Left‑translate $g$ by $y$ using invariance of volume, then simplify by associativity.

## D31. `New.Orbital.inner_virtualChar_formalDegree_smul_integral`

**Hypotheses, in order.**
- $l$ explicit; $l$ injective; $s,\nu,Y$.
- `hXY`: $(\mathrm{virtualChar}\ \varepsilon\ s\ \nu,Y)$ is a Weyl family.
- $d,D$ with the conjugation property of D30.
- $\psi$ as in D9.
- Integrability of $g\mapsto d\,\psi(g)$.
- $m:(n\to\mathbb Z)\to\mathbb N$.
- `int_m`: for each $\gamma$, $g\mapsto\int_Kc_\lambda(g^{-1}kg)\overline{\chi_{\nu(\gamma)}(k)}\,dk$ is integrable on $G$.
- `hm`: for each $\gamma$, $\deg_\lambda\int_G\int_Kc_\lambda(g^{-1}kg)\overline{\chi_{\nu(\gamma)}(k)}\,dk\,dg=m(\gamma)$.
- $\gamma$.

**Conclusion.**
$$\Big\langle\mathrm{toLp}(\mathrm{virtualChar}\,\gamma),\ \mathrm{toLp}\big(\deg_\lambda\textstyle\int_Gd\,\psi(g)\,dg\big)\Big\rangle=\sum_\beta D_\beta\,s(-\beta+\gamma)\,m(-\beta+\gamma).$$
Here the scalar $\deg_\lambda$ is real.

**Proof.**
1. Let $L=\mathrm{toLp}$. For each $\beta$ and $g$, $\langle L(\mathrm{virtualChar}\,\beta),L(\psi(g))\rangle=s(\beta)\int_Kc_\lambda(g^{-1}kg)\overline{\chi_{\nu(\beta)}(k)}\,dk$. This uses `inner_toLp`.
2. The continuous functional $\langle L(\mathrm{virtualChar}\,\gamma),L(\cdot)\rangle$ commutes with the Bochner integral (`integral_comp_comm`). So the inner product with the integral is the integral of inner products.
3. Rewrite each integrand by D19 as a finite sum over $\beta$. Swap the finite sum with the integral using `int_m`.
4. Identify each term with `hm`.

## D32. `New.Orbital.exists_int_rootProd_pow`

**Parameters.** $l$ explicit; a decidable relation $r$ on $\mathbb Z^\times$; $N\in\mathbb N$.

**Conclusion.** There is $Z\in\mathbb Z[n\to\mathbb Z]$ whose image under the ring map induced by $\mathbb Z\to\mathbb C$ is $\mathrm{rp}_r(l)^N$.

**Proof.** Let $Z$ be the $N$‑th power of the same product of factors $\mathrm{single}(e_a)\,1-\mathrm{single}(e_b)\,1$ over the pairs with $r(\varepsilon_a,\varepsilon_b)$ and $l_b<l_a$, computed over $\mathbb Z$. The ring map preserves products and powers, and the image of the product is the definition of `rootProd`.

## D33. `New.Orbital.IsOrbitalLaurent` (structure, `Prop`)

**Parameters.** $l$ explicit; $D,P\in\mathbb C[n\to\mathbb Z]$.

**Fields, in order.**
- `antisymm`: the coefficient function of $P$ is Weyl‑antisymmetric for $\varepsilon$.
- `torusEval_eq`: for all $x$,
$$\mathrm{torusEval}\ x\,P=\mathrm{torusEval}\ x(\mathrm{rp}_=(l)\,D)\cdot\Big(\deg_\lambda\int_Gc_\lambda\big(g^{-1}\mathrm{diagTorus}_\varepsilon(x)g\big)\,dg\Big),$$
with $\deg_\lambda$ cast to $\mathbb C$.
- `isConeSeriesMultiple`: $(D,P)$ satisfy D7 with $a=\Lambda+\delta_l$.

## D34. `New.Orbital.exists_classFun_orbital_integral`

**Hypotheses.** $l$ explicit; nonempty $n$; $l$ has a large gap with $A=10|n|^5$; $(s,\nu)$ a straightening; $Y$ with $(\mathrm{virtualChar}\ \varepsilon\ s\ \nu,Y)$ a Weyl family.

**Conclusion.** Let $D=\mathrm{rp}_{\ne}(-l)^{4|n|^2+1}$. There exist $h\in C(K,\mathbb C)$ and $m:(n\to\mathbb Z)\to\mathbb N$ with:
1. $h(y\tau(x)y^{-1})=\mathrm{torusEval}\ x\,D\cdot\big(\deg_\lambda\int_Gc_\lambda(g^{-1}\mathrm{diagTorus}_\varepsilon(x)g)\,dg\big)$ for all $y,x$;
2. for all $\gamma$, $\langle\mathrm{toLp}(\mathrm{virtualChar}\,\gamma),\mathrm{toLp}\,h\rangle=\sum_\beta D_\beta\,s(-\beta+\gamma)\,m(-\beta+\gamma)$;
3. for all $\gamma$, $\nu(\gamma)=\Lambda\Rightarrow m(\gamma)=1$;
4. for all $\gamma$, $m(\gamma)\ne0\Rightarrow\nu(\gamma)-\Lambda\in$ `l.rootCone`.

**Proof.**
1. Let $\psi(g)(k)=c_\lambda(g^{-1}kg)$, the continuous curried map built from the smooth representative `dsCoeffSmooth`.
2. $D$ is $W$‑invariant, by `torusEval_rootProd_noncompact_comp` for the injective $-l$. So D18 yields $d$ with $d(y\tau(x)y^{-1})=\mathrm{torusEval}\ x\,D$.
3. D9 shows $g\mapsto d\psi(g)$ is integrable.
4. For each $\gamma$, D6 at the K‑dominant weight $\nu(\gamma)$ supplies integrability, a number $m(\gamma)$ with the integral identity, and the two implications of claims 3 and 4.
5. Take $h=\deg_\lambda\int_Gd\,\psi(g)\,dg$. Claim 1 follows from D30 after rearranging factors. Claim 2 follows from D31. Claims 3 and 4 come from step 4.

## D35. `New.Orbital.exists_laurent_orbital_integral`

**Hypotheses.** $l$ explicit; nonempty $n$; $l$ has a large gap with $A=10|n|^5$.

**Conclusion.** There is $P\in\mathbb C[n\to\mathbb Z]$ such that $(D,P)$ satisfies `IsOrbitalLaurent` for $l$, where $D=\mathrm{rp}_{\ne}(-l)^{4|n|^2+1}$.

**Proof.** Put $\delta=\delta_l$.
1. By `exists_sign_isKDominant`, choose $s,\nu$ with each $\nu(\gamma)$ K‑dominant and $t(\gamma)=s(\gamma)\,t(\nu(\gamma)+\delta)$ for Weyl‑antisymmetric $t$. This is a straightening.
2. Let $X=\mathrm{virtualChar}\ \varepsilon\ s\ \nu$. Take $Y$ from D26.
3. Let $e(\mu)=X(\mu+\delta)$, indexed by K‑dominant $\mu$. It is orthonormal in $L^2$ by D28.
4. D34 gives $h$ and $m$. Put $t(\gamma)=s(\gamma)m(\gamma)$. Then $\langle X_\gamma,h\rangle=\sum_\beta D_\beta\,t(-\beta+\gamma)$.
5. $h$ is invariant under conjugation. Compare claim 1 of D34 at $y$ and at $y=1$.
6. By D32, $D$ is the image of an integral Laurent polynomial $Z$. So each $\langle e_i,h\rangle$ is the integer $\sum_\beta Z_\beta\,s(-\beta+i+\delta)\,m(-\beta+i+\delta)$.
7. By D10, $i\mapsto\langle e_i,h\rangle$ has finite support. Let $a$ be the resulting finitely supported function.
8. By D20 (with D29 for the span hypothesis), $h=\sum_ia_ie_i$.
9. Define $P=\sum_ia_i\,\mathrm{alternant}\ \varepsilon\ (i+\delta)$. The three fields hold as follows.
   - **`antisymm`.** Each alternant has Weyl‑antisymmetric coefficients (`isWeylAntisymm_alternant`), and linear combinations preserve this.
   - **`torusEval_eq`.**
     - D21 with $y=1$ gives $\mathrm{torusEval}\ x\,P=\mathrm{torusEval}\ x(\mathrm{rp}_=)\cdot h(\tau(x))$.
     - Claim 1 of D34 and multiplicativity of $\mathrm{torusEval}$ then give the stated form.
   - **`isConeSeriesMultiple`.** The witness is $t$.
     - The convolution identity follows from $h=\sum a_ie_i$, the Gram formula D27, and the formula for $\langle X_\gamma,h\rangle$ from step 4.
     - $t(\Lambda+\delta)=1$ follows from D25, since $\Lambda$ is K‑dominant (`isKDominant_lowestKType`), together with $m(\Lambda+\delta)=1$ from D34 claim 3.
     - For the support condition, if $t(\gamma)\ne0$ then $s(\gamma)\ne0$ and $m(\gamma)\ne0$. Take $\mu=\nu(\gamma)+\delta$. Its alternant coefficient at $\gamma$ is nonzero by D24, and $\mu-(\Lambda+\delta)=\nu(\gamma)-\Lambda\in$ rootCone by D34 claim 4.
