---
module: "src/Lib/Adelic/QuotientMeasure/IwasawaUnfolding.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "6e5a765bfae0979570115780473fd4b4552fde9a27a88256494c5717e9b20e92", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 23, "undecided": 15, "verified": 8, "wrong": 0}
---

# Account of the module (orbit unfolding and Iwasawa integration)

## Setting

The module has two sections, `OrbitUnfolding` and `IwasawaIntegration`. Every declaration is a theorem, and all of them live in the namespace `New`. No definitions or instances are introduced, so noncomputability plays no role.

All types written `Type*` are universe-polymorphic; no type is required to lie in `Type`. This applies to $\Lambda, G, Y, X, M, D$.

Notation used throughout: $\sum'$ is `tsum`, $\|\cdot\|_e$ is the extended-nonnegative norm `enorm` (valued in $[0,\infty]$), and $\int^-$ is the lower Lebesgue integral. `Γ.quotMeasure μ` is `Subgroup.quotMeasure`: the measure $\mu$ weighted by a chosen cutoff for the action of $\Gamma$, with counting measure, on $G$. `count` is counting measure.

**Section `OrbitUnfolding`.**

- It opens `MeasureTheory`, `Measure`, `MulAction`, `ProbabilityTheory`, `ENNReal` and `Set`.
- Before D1 and before D5, `open scoped Classical` is in force, so the `if … then … else` expressions use classical decidability.
- After D3 the following variables are declared:
  - $\Lambda,G,Y$ types;
  - groups $\Lambda$ and $G$;
  - a topology and a measurable space on $G$;
  - a `MulAction` of $\Lambda$ on $Y$;
  - `Countable Y`;
  - a homomorphism $i:\Lambda\to G$, implicit.
- Each declaration then uses only those variables that its statement mentions, minus those explicitly omitted:
  - D4 omits the group structure and topology on $G$.
  - D5 omits the measurable space on $G$ and `Countable Y`.
  - D11 omits the topology, measurable space, countability and all the topological-group-type hypotheses.
- After D5 the following are added: `IsTopologicalGroup G`, `LocallyCompactSpace G`, `SecondCountableTopology G`, `T2Space G`, `BorelSpace G`. These are in force for D6–D10 and D12–D14.

**Section `IwasawaIntegration`.**

- It opens `MeasureTheory`, `Measure`, `ENNReal`, `NeZero`, `ProbabilityTheory` and `Function`.
- D15–D18 have their own binders.
- After D18 the following variables are declared:
  - $G,M$ types with group structures;
  - $G$ is a topological group, Polish, with the Borel σ-algebra;
  - a function $w:M\to\mathbb R$, explicit;
  - $M$ is a topological group with the Borel σ-algebra;
  - a measure $\mu$ on $G$, explicit, with `IsHaarMeasure μ` and `IsMulRightInvariant μ`;
  - a measure $\nu$ on $M$, explicit, with `IsHaarMeasure ν` and `IsMulRightInvariant ν`;
  - subgroups $N,K,\Gamma$ of $G$, implicit;
  - `CompactSpace K`;
  - a measure $\kappa$ on $K$, explicit, with `IsHaarMeasure κ`;
  - a measure `lam` on $N$, implicit, with `IsHaarMeasure lam`;
  - a homomorphism $i:M\to G$, explicit.
  - $N,K,\Gamma$ carry the subspace topology and measurable structure.
- Instance variables are included in a declaration exactly when the variables they depend on are mentioned.
- After D20, `LocallyCompactSpace G` is added.
- The explicit arguments, in order, are $w,\mu,\nu,\kappa,i$, restricted to those that occur. D19 and D20 have $w,\nu,\kappa,i$. D21 and D23 have $w,\mu,\nu,\kappa,i$. D22 has $w,i$.

---

## D1. `New.tsum_cutoff_smul_mem_eq_one`

**Variables.** $\Lambda,G,Y$ are types, with $\Lambda,G$ groups and a `MulAction` of $\Lambda$ on $Y$.

**Hypotheses, in order.**

- $i:\Lambda\to* G$ is a homomorphism, implicit, and `hi`: $i$ is injective.
- $S\le G$ is a subgroup, and `hS`: $S\le i.\mathrm{range}$.
- $C\subseteq Y$.
- `hC`: for all $\gamma\in\Lambda$ and $y\in C$, $\gamma\cdot y\in C\iff i(\gamma)\in S$.
- $\beta:G\to[0,\infty]$.
- `hβ_one`: for every $x\in G$, $\sum'_{s\in S}\beta(sx)=1$.
- $y\in Y$ and $\gamma_0\in\Lambda$ with `hγ₀`: $\gamma_0\cdot y\in C$.
- $x\in G$.

**Conclusion.** $\sum'_{\gamma\in\Lambda}\big(\text{if }\gamma\cdot y\in C\text{ then }\beta(i(\gamma)x)\text{ else }0\big)=1.$

**Proof.**

1. Reindex the sum by the bijection $\gamma\mapsto\gamma\gamma_0$.
2. Set $b(g)=\beta(g\,(i(\gamma_0)x))$ for $g\in S$ and $b(g)=0$ otherwise. By `hC` applied to $\gamma_0 y\in C$, we have $(\gamma\gamma_0)\cdot y\in C\iff i(\gamma)\in S$. Also $i(\gamma\gamma_0)x=i(\gamma)(i(\gamma_0)x)$. So the terms become $b(i(\gamma))$.
3. Since $i$ is injective and the support of $b$ lies in $S\subseteq i.\mathrm{range}$, $\sum'_\gamma b(i\gamma)=\sum'_{g\in G}b(g)$.
4. This equals $\sum'_{s\in S}\beta(s\,i(\gamma_0)x)$, which is $1$ by `hβ_one` at the point $i(\gamma_0)x$.

---

## D2. `New.integrable_prod_count_of_lintegral_lt_top`

**Variables.** $X,Y$ are measurable spaces; $Y$ has measurable singletons and is countable.

**Hypotheses.**

- $\nu$ is a measure on $X$, implicit.
- $k:Y\to X\to\mathbb C$, with `hk_meas`: each $k_y$ is measurable.
- `h_fin`: $\int^-_x\sum'_{y}\|k_y(x)\|_e\,d\nu<\infty$.

**Conclusion.** $(x,y)\mapsto k_y(x)$ is integrable on $X\times Y$ for $\nu\otimes\mathrm{count}$.

**Proof.**

1. The map is jointly measurable, because $Y$ is countable with measurable singletons.
2. Hence it is a.e. strongly measurable.
3. For finiteness of the integral, rewrite with Tonelli (`lintegral_prod`) and `lintegral_count`. The integral of $\|k\|_e$ becomes the quantity in `h_fin`.

---

## D3. `New.integrable_tsum_of_lintegral_lt_top`

**Variables.** $X$ is a measurable space and $Y$ is a countable type with no measurable structure assumed.

**Hypotheses.**

- $\nu$ is an s-finite measure on $X$.
- $k:Y\to X\to\mathbb C$, with `hk_meas`: each $k_y$ is measurable.
- `h_fin`: $\int^-_x\sum'_y\|k_y(x)\|_e\,d\nu<\infty$.

**Conclusion.** $x\mapsto\sum'_{y}k_y(x)$ is $\nu$-integrable.

**Proof.**

1. Give $Y$ the discrete σ-algebra $\top$.
2. D2 gives integrability of $(x,y)\mapsto k_y(x)$ on $\nu\otimes\mathrm{count}$.
3. Its partial integral over $y$, from `Integrable.integral_prod_left`, is integrable.
4. By `integral_count_eq_tsum`, that partial integral is $x\mapsto\sum'_yk_y(x)$.

---

## D4. `New.hasSum_integral_of_lintegral_tsum_lt_top`

**Variables.** $Y$ is countable and $G$ is only a measurable space; the other context variables are omitted.

**Hypotheses.**

- $k:Y\to G\to\mathbb C$ and $\nu$ a measure on $G$.
- `h_fin`: $\int^-_x\sum'_y\|k_y(x)\|_e\,d\nu<\infty$.
- `h_meas`: each $k_y$ is a.e. strongly measurable for $\nu$. This is an optional argument, filled by `fun_prop` by default.

**Conclusion.** $\mathrm{HasSum}\big(y\mapsto\int k_y\,d\nu,\ \int\sum'_yk_y\,d\nu\big)$.

**Proof.**

1. `lintegral_tsum` turns `h_fin` into $\sum'_y\int^-\|k_y\|_e<\infty$.
2. `integral_tsum` then gives $\int\sum'_yk_y=\sum'_y\int k_y$. So it suffices to prove summability of $y\mapsto\int k_y$.
3. Use $\|\int k_y\|_e\le\int^-\|k_y\|_e$. This gives $\sum'_y\|\int k_y\|_e<\infty$.
4. Conclude by `Summable.of_enorm`.

---

## D5. `New.tsum_cutoff_smul_mem_block`

**Context.** $\Lambda,G,Y$ as in the Setting, with $G$ topological and $i:\Lambda\to* G$. There is no measurable structure on $G$ and no countability of $Y$.

**Hypotheses, in order.**

- `hi`: $i$ is injective.
- $\Gamma,S\le G$ are subgroups, with `DiscreteTopology Γ`.
- `hΓ`: $i.\mathrm{range}=\Gamma$.
- $C,D\subseteq Y$.
- `hS`: $S\le\Gamma$.
- `hC`: for all $\gamma$ and $y\in C$, $\gamma y\in C\iff i\gamma\in S$.
- `hD`: for all $y$, $y\in D\iff\exists\gamma,\ \gamma y\in C$.
- $\beta:G\to[0,\infty]$, with `hβ_one`: $\sum'_{s\in S}\beta(sx)=1$ for all $x$.
- $y\in Y$ and $x\in G$.

**Conclusion.** $\sum'_{\gamma\in\Lambda}\big(\text{if }\gamma y\in C\text{ then }\beta(i(\gamma)x)\text{ else }0\big)=\text{if }y\in D\text{ then }1\text{ else }0.$

**Proof.** Substitute $\Gamma=i.\mathrm{range}$. If $y\in D$, `hD` gives $\gamma_0$ with $\gamma_0y\in C$, and D1 gives the value $1$. If $y\notin D$, no $\gamma$ has $\gamma y\in C$, so every term is $0$.

---

## D6. `New.lintegral_tsum_block`

**Context.** All of the Setting for D6–D10: $G$ locally compact, second countable, T2, topological group, Borel; $Y$ countable.

**Hypotheses, in order.**

- `hi`: $i$ is injective.
- $\Gamma,S$ are subgroups of $G$, with $\Gamma$ discrete, and `hΓ`: $i.\mathrm{range}=\Gamma$.
- $\mu$ is a Haar measure on $G$.
- $C,D\subseteq Y$, with `hS`: $S\le\Gamma$.
- `hC` and `hD` as in D5.
- $g:Y\to G\to[0,\infty]$, with each $g_y$ measurable.
- `hg_inv`: $g(\gamma\cdot y)(i(\gamma)x)=g(y)(x)$ for all $\gamma,y,x$.

**Conclusion.** $\int^-_x\sum'_{y\in D}g_y(x)\,d(\Gamma.\mathrm{quotMeasure}\,\mu)=\int^-_x\sum'_{y\in C}g_y(x)\,d(S.\mathrm{quotMeasure}\,\mu).$

**Proof.**

1. $S$ is discrete, as a subset of $\Gamma$.
2. Let $\beta$ be the chosen cutoff for counting measure on $S$ acting on $G$. It is measurable and a cutoff, so $\sum'_{s\in S}\beta(sx)=1$. Note $S.\mathrm{quotMeasure}\,\mu=\mu.\mathrm{withDensity}\,\beta$ by definition.
3. For each $\gamma\in\Lambda$ and $x$, reindex $y\mapsto\gamma y$ and use `hg_inv`. This gives
 $\beta(i\gamma\,x)\sum'_{y\in C}g_y(i\gamma\,x)=\sum'_{y\in Y}(\text{if }\gamma y\in C\text{ then }\beta(i\gamma\,x)\text{ else }0)\,g_y(x)$.
4. For each $x$, $\sum'_{\delta\in\Gamma}\beta(\delta x)\sum'_{y\in C}g_y(\delta x)=\sum'_{y\in D}g_y(x)$. To see this:
   - Transport the sum over $\Gamma=i.\mathrm{range}$ to a sum over $\Lambda$ via injectivity of $i$.
   - Use step 3 and swap the order of summation.
   - Apply D5 to evaluate the inner sum over $\gamma$.
5. Write $\sum'_{y\in D}g_y(x)$ as $\int^-_{\delta\in\Gamma}\beta(\delta x)\sum'_{y\in C}g_y(\delta x)\,d\mathrm{count}$.
6. Apply `lintegral_orbitMeasure_lintegral` for the action of $\Gamma$ with counting measure. This gives $\int^-_x\beta(x)\sum'_{y\in C}g_y(x)\,d\mu$.
7. That equals $\int^-\sum'_{y\in C}g_y\,d(\mu.\mathrm{withDensity}\,\beta)$ by `lintegral_withDensity_eq_lintegral_mul`.

---

## D7. `New.lintegral_tsum_enorm_block`

**Hypotheses.** Those of D6, except that instead of $g$ it takes $k:Y\to G\to\mathbb C$ with `hk_meas` (each $k_y$ measurable) and `hk`: $k(\gamma y)(i(\gamma)x)=k(y)(x)$.

**Conclusion.** $\int^-_x\sum'_{y\in D}\|k_y(x)\|_e\,d(\Gamma.\mathrm{quotMeasure}\,\mu)=\int^-_x\sum'_{y\in C}\|k_y(x)\|_e\,d(S.\mathrm{quotMeasure}\,\mu)$.

**Proof.** Apply D6 to $g_y(x)=\|k_y(x)\|_e$. This is measurable, and invariant by `hk`.

---

## D8. `New.integral_tsum_eq_integral_tsum_block`

**Hypotheses.** Those of D7, plus `h_fin`: $\int^-_x\sum'_{y\in C}\|k_y(x)\|_e\,d(S.\mathrm{quotMeasure}\,\mu)<\infty$.

**Conclusion.** $\int\sum'_{y\in D}k_y(x)\,d(\Gamma.\mathrm{quotMeasure}\,\mu)=\int\sum'_{y\in C}k_y(x)\,d(S.\mathrm{quotMeasure}\,\mu)$.

**Proof.**

1. Give $Y$ the discrete σ-algebra. Then $(y,x)\mapsto k_y(x)$ is measurable.
2. For every measurable $f:\mathbb C\to[0,\infty]$, D6 applied to $g_y=f\circ k_y$ gives
 $\int^-\sum'_{y\in D}f(k_yx)\,d(\Gamma.\mathrm{quotMeasure}\,\mu)=\int^-\sum'_{y\in C}f(k_yx)\,d(S.\mathrm{quotMeasure}\,\mu)$.
3. Hence $(x,y)\mapsto k_y(x)$ on $G\times D$ with $(\Gamma.\mathrm{quotMeasure}\,\mu)\otimes\mathrm{count}$ is identically distributed with the same map on $G\times C$ with $(S.\mathrm{quotMeasure}\,\mu)\otimes\mathrm{count}$. The two push-forward measures agree because they agree on all lintegrals, using `lintegral_map`, `lintegral_prod` and `lintegral_count`.
4. The $C$-version is integrable by D2 and `h_fin`. Hence the $D$-version is integrable, by `IdentDistrib.integrable_iff`.
5. Express each side as an integral over the product using `integral_prod` and `integral_count_eq_tsum`.
6. Equate the two product integrals by `IdentDistrib.integral_eq`.

---

## D9. `New.tsum_integral_eq_integral_tsum_block`

**Hypotheses.** Those of D8, with the same `h_fin` over $C$.

**Conclusion.** $\sum'_{y\in D}\int k_y\,d(\Gamma.\mathrm{quotMeasure}\,\mu)=\int\sum'_{y\in C}k_y\,d(S.\mathrm{quotMeasure}\,\mu)$.

**Proof.**

1. Rewrite the right side using D8, so that the target is $\sum'_{y\in D}\int k_y=\int\sum'_{y\in D}k_y$ over $\Gamma.\mathrm{quotMeasure}\,\mu$.
2. Rewrite `h_fin` by D7 so that it concerns the sum over $D$ against $\Gamma.\mathrm{quotMeasure}\,\mu$.
3. D4 then gives `HasSum`, and `HasSum.tsum_eq` finishes.

---

## D10. `New.integral_tsum_block`

**Hypotheses.** Those of D7, plus `h_fin`, a disjunction:
$\int^-\sum'_{y\in D}\|k_y\|_e\,d(\Gamma.\mathrm{quotMeasure}\,\mu)<\infty$ or $\int^-\sum'_{y\in C}\|k_y\|_e\,d(S.\mathrm{quotMeasure}\,\mu)<\infty$.

**Conclusion.** A conjunction of three statements.

1. $x\mapsto\sum'_{y\in C}k_y(x)$ is integrable for $S.\mathrm{quotMeasure}\,\mu$.
2. $\int\sum'_{y\in D}k_y\,d(\Gamma.\mathrm{quotMeasure}\,\mu)=\int\sum'_{y\in C}k_y\,d(S.\mathrm{quotMeasure}\,\mu)$.
3. $\sum'_{y\in D}\int k_y\,d(\Gamma.\mathrm{quotMeasure}\,\mu)=\int\sum'_{y\in C}k_y\,d(S.\mathrm{quotMeasure}\,\mu)$.

**Proof.** Rewrite the disjunction using D7, so that both disjuncts coincide and `h_fin` becomes the $C$-finiteness. Then take D3 for part 1, D8 for part 2 and D9 for part 3.

---

## D11. `New.fixesLeft_map_stabilizer`

**Context.** $\Lambda,G,Y$ groups with a $\Lambda$-action on $Y$, and $i:\Lambda\to*G$. No topology or measurable structure is used.

**Hypotheses.**

- $S\le G$ and $k:Y\to G\to\mathbb C$.
- `hk`: $k(\gamma y)(i(\gamma)x)=k(y)(x)$ for all $\gamma,y,x$.
- $y\in Y$, and `h_stab`: $i(\mathrm{Stab}_\Lambda(y))=S$ (the image under `map i`).

**Conclusion.** `S.FixesLeft (k y)`: for all $s\in S$ and $x\in G$, $k_y(sx)=k_y(x)$.

**Proof.** Substitute $S$. Write $s=i(\gamma)$ with $\gamma$ fixing $y$. Then $k_y(i(\gamma)x)=k_{\gamma y}(i(\gamma)x)=k_y(x)$, using `hk` and $\gamma y=y$.

---

## D12. `New.integral_tsum_orbit_eq_integral_stabilizer`

**Context.** The full Setting for D6–D10.

**Hypotheses, in order.**

- `hi`: $i$ is injective.
- `DiscreteTopology i.range`.
- $\mu$ is a Haar measure on $G$.
- $k:Y\to G\to\mathbb C$, with `hk_meas` and `hk` as before.
- $y\in Y$.
- `h_fin`: either $\int^-_x\sum'_{z\in\mathrm{orbit}_\Lambda(y)}\|k_z(x)\|_e\,d(i.\mathrm{range}.\mathrm{quotMeasure}\,\mu)<\infty$, or $k_y$ is integrable for $(i(\mathrm{Stab}_\Lambda y)).\mathrm{quotMeasure}\,\mu$.

**Conclusion.** With $\Gamma=i.\mathrm{range}$ and $S=i(\mathrm{Stab}_\Lambda y)$:

1. $k_y$ is integrable for $S.\mathrm{quotMeasure}\,\mu$.
2. $\int\sum'_{z\in\mathrm{orbit}(y)}k_z\,d\,\Gamma.\mathrm{quotMeasure}\,\mu=\int k_y\,d\,S.\mathrm{quotMeasure}\,\mu$.
3. $\sum'_{z\in\mathrm{orbit}(y)}\int k_z\,d\,\Gamma.\mathrm{quotMeasure}\,\mu=\int k_y\,d\,S.\mathrm{quotMeasure}\,\mu$.

**Proof.** Apply D10 with $\Gamma=i.\mathrm{range}$ (so `hΓ` is reflexivity), $S=i(\mathrm{Stab}\,y)$, $C=\{y\}$ and $D=\mathrm{orbit}(y)$.

- `hS` is `map_le_range`.
- `hC` holds because $\gamma\cdot y=y\iff i\gamma\in i(\mathrm{Stab})$, using injectivity of $i$.
- `hD` holds because $z\in\mathrm{orbit}(y)\iff\exists\gamma,\ \gamma z=y$, using symmetry of the orbit relation.

The hypothesis `h_fin` is converted to the disjunction required by D10: the second disjunct, integrability of $k_y$, gives a finite lintegral of $\|k_y\|_e$, which is the sum over the singleton $C$. The tsums over $\{y\}$ simplify.

---

## D13. `New.integral_tsum_orbit_of_lt_top_or_integrable`

**Hypotheses, in order.**

- `hi`: $i$ is injective.
- $\Gamma,S\le G$, with `DiscreteTopology Γ`, and `hΓ`: $i.\mathrm{range}=\Gamma$.
- $\mu$ is a Haar measure.
- $D\subseteq Y$, and $k$ with `hk_meas` and `hk`.
- $y\in Y$.
- `h_stab`: $i(\mathrm{Stab}_\Lambda y)=S$.
- `h_orbit`: for all $z$, $z\in D\iff y\in\mathrm{orbit}_\Lambda(z)$.
- `h_fin`: either $\int^-_x\sum'_{z\in Y}\|k_z(x)\|_e\,d\,\Gamma.\mathrm{quotMeasure}\,\mu<\infty$, or $k_y$ is integrable for $S.\mathrm{quotMeasure}\,\mu$.

**Conclusion.**

1. $k_y$ is integrable for $S.\mathrm{quotMeasure}\,\mu$.
2. $\int\sum'_{z\in D}k_z\,d\,\Gamma.\mathrm{quotMeasure}\,\mu=\int k_y\,d\,S.\mathrm{quotMeasure}\,\mu$.
3. $\sum'_{z\in D}\int k_z\,d\,\Gamma.\mathrm{quotMeasure}\,\mu=\int k_y\,d\,S.\mathrm{quotMeasure}\,\mu$.

**Proof.**

1. By `h_orbit` and symmetry of orbits, $D=\mathrm{orbit}(y)$. Substitute this, $\Gamma$ and $S$.
2. Apply D12.
3. Its first disjunct is obtained from the present first disjunct. The sum over $\mathrm{orbit}(y)$ of the nonnegative terms is at most the sum over all of $Y$, by `ENNReal.tsum_comp_le_tsum_of_injective` applied to `Subtype.val`. Then use `lintegral_mono`.

---

## D14. `New.integral_tsum_orbit`

**Hypotheses.** Those of D13 without `h_fin`.

**Conclusion.** A conjunction.

1. `S.FixesLeft (k y)`.
2. The implication: if
 $\int^-_x\sum'_{z\in Y}\|k_z\|_e\,d\,\Gamma.\mathrm{quotMeasure}\,\mu<\infty$ or $k_y$ is integrable for $S.\mathrm{quotMeasure}\,\mu$,
 then the three conclusions of D13 hold.

**Proof.** The first component is D11 and the second is D13.

---

## D15. `New.exists_measurable_mul_eq_of_scale`

**Variables.** $X$ is a measurable space.

**Hypotheses.**

- $J:(X\to[0,\infty])\to X\to[0,\infty]$ and $x_0\in X$.
- `hJ`: for every measurable $f$, $J(f)$ is measurable.
- `h_scale`: for every $y\in X$ there is $r\in[0,\infty]$ with $r\ne0$, $r\ne\infty$, and for every measurable $f$, $r\cdot J(f)(y)=J(f)(x_0)$.
- $\beta:X\to[0,\infty]$ is measurable.

**Conclusion.** There is a measurable $g:X\to[0,\infty]$ such that for all $y\in X$ and measurable $f$, $g(y)\cdot J(f)(y)=\beta(y)\cdot J(f)(x_0)$.

**Proof.**

*Case 1:* $J(f)(y)=J(f)(x_0)$ for all $y$ and measurable $f$. Take $g=\beta$.

*Case 2:* otherwise, pick $y_0$ and measurable $f$ with $J(f)(y_0)\ne J(f)(x_0)$, and take $r$ from `h_scale` at $y_0$. If $J(f)(x_0)=0$, or $=\infty$, then $rJ(f)(y_0)=J(f)(x_0)$ forces $J(f)(y_0)$ to equal it, a contradiction. So $J(f)(x_0)$ is nonzero and finite.

Define $g(x)=\beta(x)\cdot J(f)(x_0)/J(f)(x)$, which is measurable.

For a given $x$, take $s$ from `h_scale` at $x$. Then $J(f)(x)$ is nonzero and finite, since otherwise $J(f)(x_0)=sJ(f)(x)$ would be $0$ or $\infty$. Hence $J(f)(x_0)/J(f)(x)=s$. For measurable $\varphi$, $g(x)J(\varphi)(x)=\beta(x)\,s\,J(\varphi)(x)=\beta(x)J(\varphi)(x_0)$.

---

## D16. `New.ae_eq_zero_of_integrable_top_smul`

**Variables.** $X$ is a measurable space and $q$ is a measure on $X$, implicit.

**Hypotheses.** $F:X\to\mathbb C$ is integrable with respect to $\infty\cdot q$.

**Conclusion.** $F=0$ $q$-a.e.

**Proof.**

1. $q\ll\infty\cdot q$, so $F$ is a.e. strongly measurable for $q$.
2. Finite integral for $\infty\cdot q$ says $\infty\cdot\int^-\|F\|_e\,dq<\infty$, hence $\int^-\|F\|_e\,dq=0$.
3. Therefore $\|F\|_e=0$ a.e., so $F=0$ a.e.

---

## D17. `New.exists_integral_eq_mul_of_smul_measure`

**Variables.** $X$ is a measurable space, and $q$ is an explicit measure on $X$.

**Hypotheses.** $c,V\in[0,\infty]$, implicit, with $c\ne0$, $V\ne0$, $V\ne\infty$.

**Conclusion.** There is a real $a\ne0$ such that for all $F:X\to\mathbb C$ and $I\in\mathbb C$: if $F$ is measurable, integrable for $c\cdot q$, and $\int F\,d(c\cdot q)=V.\mathrm{toReal}\cdot I$, then $F$ is integrable for $q$ and $\int F\,dq=a\cdot I$.

**Proof.** First, $V.\mathrm{toReal}\ne0$.

*Case $c=\infty$.* Take $a=1$. By D16, $F=0$ $q$-a.e. The hypothesis then forces $I=0$, since $V.\mathrm{toReal}\neq 0$ and the integral against $\infty\cdot q$ is $0$. $F$ is integrable (it is a.e. zero) and its integral is $0=1\cdot I$.

*Case $c<\infty$.* Then $c.\mathrm{toReal}\ne0$. Take $a=V.\mathrm{toReal}/c.\mathrm{toReal}$. Integrability for $q$ follows from `integrable_smul_measure`. From `integral_smul_measure`, $c.\mathrm{toReal}\cdot\int F\,dq=V.\mathrm{toReal}\cdot I$, hence $\int F\,dq=aI$.

---

## D18. `New.exists_equiv_prod_subgroupOf`

**Variables.** $G,M,D$ are types, with $G,M$ groups. $N,\Gamma\le G$ are subgroups, implicit, and $i:M\to*G$ is a homomorphism, implicit.

**Hypotheses.**

- `h_triv`: for all $a\in M$, $i(a)\in N\Rightarrow a=1$.
- $\delta:D\to M$, with `hδ`: $\delta$ is injective.
- `hδ_mem`: $i(\delta d)\in\Gamma$ for all $d$.
- `hΓ`: for all $g\in\Gamma$ there is $d\in D$ with $g\cdot i(\delta d)\in N$.

**Conclusion.** There is a bijection $e:D\times(\Gamma.\mathrm{subgroupOf}\,N)\simeq\Gamma$ such that for all $d$ and $\gamma$, the underlying element of $G$ satisfies $e(d,\gamma)=i(\delta d)\cdot(\gamma:N)$.

**Proof.** Define $\varphi(d,\gamma)=i(\delta d)\gamma\in\Gamma$. This lies in $\Gamma$ by `hδ_mem` and $\gamma\in\Gamma\cap N$. Show $\varphi$ is bijective, and let $e$ be the resulting equivalence.

*Injectivity.* Suppose $i(\delta d)\gamma=i(\delta d')\gamma'$. Mapping to $G/N$ shows $i((\delta d)^{-1}\delta d')\in N$. By `h_triv`, $(\delta d)^{-1}\delta d'=1$, so $\delta d=\delta d'$, hence $d=d'$ by injectivity of $\delta$. Then $\gamma=\gamma'$.

*Surjectivity.* Given $g\in\Gamma$, apply `hΓ` to $g^{-1}$ to get $d$ with $g^{-1}i(\delta d)\in N$. This element lies in $\Gamma\cap N$; call it $\gamma$. Then $\varphi(d,\gamma^{-1})=g$.

---

## D19. `New.ofReal_mul_lintegral_iwasawa_translate`

**Context.** The Iwasawa variables, with `IsHaarMeasure ν` and `IsHaarMeasure lam` omitted. Added: `IsMulRightInvariant lam`. The explicit arguments are $w,\nu,\kappa,i$.

**Hypotheses, in order.**

- `IsMulRightInvariant lam`.
- `h_conj`: for all $m\in M$ and measurable $f:G\to[0,\infty]$, $\int^-_{n\in N}f(i(m)\,n\,i(m)^{-1})\,d\mathrm{lam}=\mathrm{ofReal}(w(m))\cdot\int^-_{n\in N}f(n)\,d\mathrm{lam}$.
- $f:G\to[0,\infty]$ measurable, and points $n\in N$, $m\in M$, $k\in K$.

**Conclusion.**
$$\mathrm{ofReal}(w m)\cdot\int^-_{l\in K}\int^-_{a\in M}\int^-_{u\in N}f\big(i(a)\,u\,(n\,i(m)\,k)\,l^{-1}\big)\,d\mathrm{lam}\,d\nu\,d\kappa=\int^-_{l\in K}\int^-_{a\in M}\int^-_{u\in N}f\big(i(a)\,u\,l^{-1}\big)\,d\mathrm{lam}\,d\nu\,d\kappa.$$

**Proof.**

1. *Pointwise identity* `h_move`: for $x,z\in G$,
 $\mathrm{ofReal}(w m)\int^-_uf(x\,u\,(n\,i(m)\,k)\,z)=\int^-_uf(x\,i(m)\,u\,(k z))$.
 The steps are:
   - Absorb $n$ by right invariance of `lam`, turning $u\,n\,i(m)\,k\,z$ into $u\,i(m)\,k z$.
   - Apply `h_conj` to $y\mapsto f(x\,y\,i(m)\,(kz))$, which converts $u\,i(m)=i(m)(i(m)^{-1}u\,i(m))$.
   - Simplify.
2. Pull $\mathrm{ofReal}(w m)$ inside the integrals and use `h_move` with $x=i(a)$ and $z=l^{-1}$. This gives $f(i(a)i(m)\,u\,(k l^{-1}))=f(i(am)\,u\,(kl^{-1}))$.
3. Remove $m$ by right invariance of $\nu$, $a\mapsto am$.
4. Remove $k$ by right invariance of $\kappa$ on the compact group $K$.

---

## D20. `New.lintegral_iwasawa_inv_mul_translate`

**Context.** The Iwasawa variables, with `PolishSpace G`, `IsMulRightInvariant ν` and `CompactSpace K` omitted. `IsHaarMeasure ν`, `IsHaarMeasure κ` and `IsHaarMeasure lam` remain; there is no right-invariance assumption on `lam`. The explicit arguments are $w,\nu,\kappa,i$.

**Hypotheses.**

- `h_conj` as in D19.
- $g:G\to[0,\infty]$ measurable.
- $n\in N$, $m\in M$, $k\in K$.

**Conclusion.**
$$\int^-_{l\in K}\int^-_{a\in M}\int^-_{u\in N}g\big((i(a)u)^{-1}(n\,i(m)\,k\,l)\big)=\int^-_{l\in K}\int^-_{a\in M}\int^-_{u\in N}g\big((i(a)u)^{-1}l\big).$$

**Proof.**

1. *Absorption of $n$*: for $a\in M$ and $z\in G$, $\int^-_ug((i(a)u)^{-1}(nz))\,d\mathrm{lam}=\int^-_ug((i(a)u)^{-1}z)\,d\mathrm{lam}$.
   - By `h_conj` applied to $x\mapsto g(i(a)^{-1}(x^{-1}y))$, each side equals $\mathrm{ofReal}(w a)\int^-_ug(i(a)^{-1}(u^{-1}y))$ with the respective $y$.
   - Then use left invariance of `lam` under $u\mapsto n^{-1}u$.
2. Hence the $n$ factor drops from the integrand.
3. Remove $i(m)$ by left invariance of $\nu$, via $a\mapsto m^{-1}a$.
4. Remove $k$ by left invariance of $\kappa$.

---

## D21. `New.lintegral_iwasawa`

**Context.** The Iwasawa variables with `LocallyCompactSpace G` added. The explicit arguments are $w,\mu,\nu,\kappa,i$.

**Hypotheses, in order.**

- `PolishSpace M` and `LocallyCompactSpace M`.
- `hN`: $N$ is closed in $G$.
- `_hw`: $w$ is continuous (unused).
- `hw_pos`: $0<w(m)$ for all $m$.
- `hi`: $i$ is continuous.
- `h_dec`: for all $g\in G$ there exist $n\in N$, $m\in M$, $k\in K$ with $g=n\,i(m)\,k$.
- `h_conj` as in D19.
- `IsMulRightInvariant lam`.

**Conclusion.** There is $d\in[0,\infty]$ such that for every measurable $f:G\to[0,\infty]$:
$$\int^-_{k\in K}\int^-_{m\in M}\int^-_{n\in N}f(i(m)\,n\,k)\,d\mathrm{lam}\,d\nu\,d\kappa=d\cdot\int^-_{g}f\,d\mu.$$

**Proof.**

1. *Cutoff.* Since $\mu$ is right-invariant and $G$ acts on itself by left multiplication, there is a cutoff $\beta$ for $\mu$, via `hasCutoff_of_proper`. It is measurable with $\int^-\beta\,d\mu=1$.
2. *Product measure.* Let $\pi=(\nu\otimes\mathrm{lam})\otimes\kappa$ on $(M\times N)\times K$, and $b(p)=i(p_1)p_2$.
3. *The functional $J$.* Define $J(f)(y)=\int^-f(b(h_1)\,y\,h_2^{-1})\,d\pi$. By Tonelli,
 $J(f)(y)=\int^-_k\int^-_m\int^-_nf(i(m)\,n\,y\,k^{-1})$.
4. *Scale condition.* For $y=n\,i(m)\,k$ from `h_dec`, take $r=\mathrm{ofReal}(w m)$. It is nonzero and finite by `hw_pos`. Then $rJ(f)(y)=J(f)(1)$ for measurable $f$ by D19.
5. *The function $g$.* Apply D15 with $x_0=1$ and $\beta$. This gives a measurable $g$ with $g(y)J(f)(y)=\beta(y)J(f)(1)$.
6. *The constant $d$.* Set $d(x)=\int^-g\big((b h_1)^{-1}(x\,h_2)\big)\,d\pi$. Then $d(x)=d(1)$ for all $x$. Indeed, write $x=n\,i(m)\,k$ via `h_dec` and apply D20 after Tonelli. Take the constant to be $d(1)$.
7. *Computation.* For measurable $f$:
   - $\int^-_k\int^-_m\int^-_nf(i(m)nk)\,d\mathrm{lam}\,d\nu\,d\kappa=J(f)(1)$. This uses inversion invariance of $\kappa$ on $K$.
   - $J(f)(1)=\int^-g(y)J(f)(y)\,d\mu$, since $\int^-\beta=1$ and by step 5.
   - This equals $\int^-_{h}\int^-_yg(y)f(b(h_1)\,y\,h_2^{-1})\,d\mu\,d\pi$ by Tonelli.
   - Using left invariance by $(b h_1)^{-1}$ and right invariance by $h_2$ of $\mu$, this becomes $\int^-_h\int^-_xg\big((bh_1)^{-1}(xh_2)\big)f(x)\,d\mu\,d\pi$.
   - Swap the order of integration to get $\int^-_xd(x)f(x)\,d\mu=d(1)\int^-f\,d\mu$.

---

## D22. `New.ofReal_mul_lintegral_quotMeasure_tsum`

**Context.** The topology, measurable structure and Borel structure on $M$ are omitted, so $M$ is only a group here. $\nu$ is not mentioned. `IsHaarMeasure lam` remains in force; `IsMulRightInvariant μ` and the like are not mentioned. The explicit arguments are $w,i$.

**Hypotheses, in order.**

- `IsMulRightInvariant lam`.
- `hN`: $N$ is closed.
- `h_conj` as in D19.
- `h_triv`: for all $a\in M$, $i(a)\in N\Rightarrow a=1$.
- A countable type $D$, with $\delta:D\to M$ injective (`hδ`).
- `hδ_mem`: $i(\delta d)\in\Gamma$ for all $d$.
- `hΓ`: for all $g\in\Gamma$ there is $d$ with $g\cdot i(\delta d)\in N$.
- `DiscreteTopology Γ`.
- $f:G\to[0,\infty]$ measurable (`hf`).
- $m\in M$ and $k\in G$.

Here the measure on $N$ is $(\Gamma.\mathrm{subgroupOf}\,N).\mathrm{quotMeasure}\,\mathrm{lam}$, formed from the discrete subgroup $\Gamma\cap N$ of $N$.

**Conclusion.**
$$\mathrm{ofReal}(w m)\cdot\int^-_{n\in N}\sum'_{\gamma\in\Gamma}f\big(\gamma\,(n\,(i(m)\,k))\big)\,d\big((\Gamma.\mathrm{subgroupOf}\,N).\mathrm{quotMeasure}\,\mathrm{lam}\big)=\sum'_{d\in D}\int^-_{n\in N}f\big(i(\delta d\cdot m)\,n\,k\big)\,d\mathrm{lam}.$$

**Proof.**

1. Take $e$ from D18, using `h_triv`, `hδ`, `hδ_mem` and `hΓ`.
2. Rewrite the sum over $\Gamma$ via $e$ as a double sum over $D\times(\Gamma.\mathrm{subgroupOf}\,N)$, with $\gamma=i(\delta d)\gamma'$ and `ENNReal.tsum_prod'`.
3. Exchange the integral with the sum over $d$ by `lintegral_tsum`, and move the constant inside.
4. For each $d$, apply `lintegral_orbitMeasure_lintegral` for counting measure on $\Gamma.\mathrm{subgroupOf}\,N$ acting on $N$, to the function $n\mapsto f(i(\delta d)\,n\,i(m)\,k)$. This turns the integral of the orbit sum into $\int^-_nf(i(\delta d)\,n\,i(m)\,k)\,d\mathrm{lam}$, with the constant $\mathrm{ofReal}(w m)$ unchanged.
5. By `h_conj` applied to $y\mapsto f(i(\delta d)\,y\,i(m)\,k)$, this equals $\int^-_nf\big(i(\delta d)\,(i(m)\,n\,i(m)^{-1})\,i(m)\,k\big)\,d\mathrm{lam}$. This simplifies to $\int^-_nf(i(\delta d\cdot m)\,n\,k)\,d\mathrm{lam}$.

---

## D23. `New.integral_quotMeasure_iwasawa`

**Context.** The Iwasawa variables with `LocallyCompactSpace G`. The explicit arguments are $w,\mu,\nu,\kappa,i$. There is no right-invariance assumption on `lam`; it is derived in the proof.

**Hypotheses, in order.**

- `PolishSpace M` and `LocallyCompactSpace M`.
- `hN`: $N$ is closed.
- `hw`: $w$ is continuous.
- `hw_pos`: $0<w(m)$ for all $m$.
- `hi`: $i$ is continuous.
- `h_dec` and `h_conj` as in D21.
- `h_triv` as in D22.
- A type $D$, countable, with $\delta:D\to M$ injective (`hδ`).
- A measure $\alpha$ on $M$, s-finite.
- `hα`: for every measurable $f:M\to[0,\infty]$, $\int^-_mf\,d\nu=\int^-_m\sum'_{d\in D}f(\delta d\cdot m)\,d\alpha$.
- `hδ_mem` and `hΓ` as in D22.
- `DiscreteTopology Γ`.
- `h_cocpt`: $\Gamma.\mathrm{subgroupOf}\,N$ is cocompact in $N$.

**Conclusion.** There is a real $c\ne0$ such that for every measurable $F:G\to\mathbb C$ with $N.\mathrm{FixesLeft}\,F$ and $\Gamma.\mathrm{FixesLeft}\,F$: if $(m,k)\mapsto w(m)\,F(i(m)\,k)$ is integrable on $M\times K$ for $\alpha\otimes\kappa$, then

1. $F$ is integrable for $\Gamma.\mathrm{quotMeasure}\,\mu$, and
2. $\int F\,d(\Gamma.\mathrm{quotMeasure}\,\mu)=c\cdot\int_{M\times K}w(p_1)\,F(i(p_1)\,p_2)\,d(\alpha\otimes\kappa)$.

**Proof.**

1. *Right invariance of `lam`.* Let $\mathrm{lam}'=(\Gamma.\mathrm{subgroupOf}\,N).\mathrm{quotMeasure}\,\mathrm{lam}$. It is a finite measure by `isFiniteMeasure_quotMeasure_of_cocompact`, using `h_cocpt`. So `lam` is right-invariant, by `isMulRightInvariant_of_finite_covolume`.
2. *The constant $r$.* D21 gives $r$ with the Iwasawa identity `h_iwa`. We have $r\ne0$: take $f=1$, then both sides must be positive, because the Haar measures are nonzero.
3. *Auxiliary measures and maps.* Define:
   - $\rho=(\alpha\otimes\kappa).\mathrm{withDensity}\,(\mathrm{ofReal}\circ w\circ\mathrm{fst})$;
   - $\sigma(p)=i(p_1)p_2$ on $M\times K$;
   - $\tau(p)=p_2\,\sigma(p_1)$ on $(M\times K)\times N$.
4. *Unfolding.* Show that $\big((p,\gamma)\mapsto\gamma\cdot\tau(p)\big)$ from $((\rho\otimes\mathrm{lam}')\otimes\mathrm{count})$ on $((M\times K)\times N)\times\Gamma$ to $r\cdot\mu$ is measure-preserving. Measurability is clear. For equality of measures, compare lintegrals of measurable $f$:
   - The lintegral is $\int^-_\rho\int^-_{\mathrm{lam}'}\sum'_\gamma f(\gamma\,n\,i(m)\,k)$.
   - Unfold $\rho$ and apply D22 to get $\int^-_k\int^-_m\sum'_{d}\int^-_nf(i(\delta d\cdot m)\,n\,k)\,d\mathrm{lam}\,d\alpha\,d\kappa$.
   - By `hα`, this equals $\int^-_k\int^-_m\int^-_nf(i(m)\,n\,k)\,d\mathrm{lam}\,d\nu\,d\kappa$.
   - By `h_iwa`, this equals $r\int^-f\,d\mu$.
5. *The constant $c$.* Apply D17 to $q=\Gamma.\mathrm{quotMeasure}\,\mu$, with $c:=r$ and $V:=\mathrm{lam}'(\mathrm{univ})$. This $V$ is nonzero because $\mathrm{lam}'$ is nonzero (a `NeZero` instance), and finite because $\mathrm{lam}'$ is finite. It yields the constant $c\neq0$ of the conclusion.
6. *Equal distributions.* Fix $F$ with the stated properties.
   - $F(\tau p)=F(\sigma p_1)$ by $N$-invariance.
   - Using $\Gamma.\mathrm{quotMeasure}(r\cdot\mu)=r\cdot\Gamma.\mathrm{quotMeasure}\,\mu$, apply `identDistrib_orbitMeasure_of_unfold` with $\sigma=\mathrm{id}$ on $\Gamma$ and $T=\tau$. This gives `IdentDistrib F (F∘τ)` for $r\cdot\Gamma.\mathrm{quotMeasure}\,\mu$ and $\rho\otimes\mathrm{lam}'$.
   - Compose with the identification of $F\circ\tau$ and $F\circ\sigma$ under the projection $\mathrm{fst}$: `map_fst_prod`, `map_map`.
   - The result is `h_law`: $F$ under $r\cdot\Gamma.\mathrm{quotMeasure}\,\mu$ is identically distributed with $p\mapsto F(\sigma p)$ under $\mathrm{lam}'(\mathrm{univ})\cdot\rho$.
7. *Integrability.* Integrability of $F\circ\sigma$ for $\rho$ follows from the hypothesis, because $w>0$ (`integrable_withDensity_iff_integrable_smul'`). By `h_law` and `smul_measure`, $F$ is integrable for $r\cdot\Gamma.\mathrm{quotMeasure}\,\mu$.
8. *Integral equation.* The integral of $F$ over $r\cdot\Gamma.\mathrm{quotMeasure}\,\mu$ equals $\mathrm{lam}'(\mathrm{univ}).\mathrm{toReal}$ times $\int w(p_1)F(i(p_1)p_2)\,d(\alpha\otimes\kappa)$. This uses:
   - `h_law.integral_eq`;
   - `integral_smul_measure`;
   - `integral_withDensity_eq_integral_toReal_smul`;
   - $w>0$.
   Thus D17 applies, with $I$ the weighted integral, and yields both conclusions.
