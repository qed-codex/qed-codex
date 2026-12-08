---
module: "src/Lib/Adelic/AutomorphicForms/Basic.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a517d752ec26ef1102147415ca2f596672beebc18451e6eb5ee1e634ee171de5", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 40, "undecided": 29, "verified": 8, "wrong": 3}
---

# Setting

* The whole module sits inside a `noncomputable section`, inside the namespace `New`. Declarations about spaces live in `New.Space`.
* Measure-theory and submodule namespaces are open. `Matrix.Norms.L2Operator` is open in the growth section; it plays no role in any statement.
* Ambient variables, throughout:
  * `E n : Type`, so both lie in `Type` and not in an arbitrary universe;
  * `E` is a field with `[CMType E]`, i.e. a CM number field with a chosen complex embedding at each infinite place;
  * `n` is a finite type with decidable equality;
  * `s : n → ℤˣ` is a vector of signs;
  * `V : Space E n s` is a hermitian space with a point;
  * `e : GInf E s → ℂ`;
  * `F F' : G E s → ℂ`.
* In the first part, `V`, `e`, `F`, `F'` are explicit when they are used. After `D8`, `V e F F'` become implicit; `V` and `e` are made explicit again just before `D16`, and implicit again (`V e`) before `D21`/`D22`/`D23`, as described below.
* In the growth section the variables are `{V : Space E n s}`, `{F M : G E s → ℂ}`, `{B : ℕ}`, `{K : Set (G E s)}`, all implicit. The final section has `{V}` and `{F}` implicit.
* Notation:
  * `G E s = GInf E s × Gf E n` is the adelic unitary group.
  * `GInf E s = InfinitePlace E → USign s` is the archimedean part.
  * `V.Γ` is the subgroup of rational points of `G E s`.
  * `V.quotMeasure` is the measure computing integrals over $V.\Gamma\backslash G$.
  * `V.height g ≥` the inverse first minimum of `V.move g`.
  * `HasLevel F K` means $F(g\cdot(1,k)) = F(g)$ for all $k\in K$ and all $g$.
  * `V.Γ.FixesLeft F` means $F(\gamma g)=F(g)$ for all $\gamma\in V.\Gamma$ and all $g$.
  * Integrals over `GInf E s` use its `volume`, the product of the Haar measures on the compact unitary groups.

---

## D1. `New.typeKernel` (abbrev)

Parameters:
* `l : InfinitePlace E → n → ℤ`, explicit;
* `s : n → ℤˣ`, explicit (this rebinds the section variable `s`);
* `x : GInf E s`, explicit.

`E` and `n` are implicit. The value lies in ℂ:
$$\text{typeKernel}(l,s,x)=\prod_{w\in\text{InfinitePlace}(E)} \text{dsKernel}(l_w)(x_w).$$
Here `l w : n → ℤ` is used as a parameter for `New.HCParam.dsKernel` at signs `s`, and `x w` is an element of the unitary group `USign s`.

## D2. `New.realConv` (def)

Parameters, all explicit:
* `k : GInf E s → ℂ`;
* `F : G E s → ℂ`;
* `g : G E s`.

The value is the complex number
$$\text{realConv}(k,F)(g)=\int_{x\in \text{GInf}(E,s)} k(x)\,F\bigl(g\cdot(x,1)\bigr)\,dx,$$
with respect to `volume` on `GInf E s`. This is a Bochner integral, so it is $0$ if the integrand is not integrable.

## D3. `New.finRightRep` (abbrev)

Here `E` and `s` are explicit; `n` is implicit. It is a representation of `Gf E n` over ℂ on the space of functions `G E s → ℂ`. It is the right regular representation of `G E s` on ℂ-valued functions, composed with the inclusion $a\mapsto(1,a)$ of `Gf E n` into `G E s` (`MonoidHom.inr`). Thus $(a\cdot F)(g)=F(g\cdot(1,a))$.

## D4. `New.ThetaKernel` (structure)

Parameters:
* implicit: `n' : Type` with `[Fintype n']`, `[DecidableEq n']`, and `t : n' → ℤˣ`;
* explicit: `X : Type*` with `[NormedAddCommGroup X]` and `[NormedSpace ℂ X]`;
* explicit: `S : Space E n s` and `T : Space E n' t`.

Fields, in order:
1. `ω : G E s × G E t →* (X →L[ℂ] X)`, a monoid homomorphism into the continuous ℂ-linear endomorphisms of `X`.
2. `θ : X →L[ℂ] ℂ`, a continuous linear functional.
3. `continuous`: the map $((g,k),\varphi)\mapsto \omega(g,k)\varphi$ from $(G E s\times G E t)\times X$ to $X$ is jointly continuous.
4. `rat_mul`: for $\gamma\in G E s$ and $\gamma'\in G E t$ with $\gamma\in S.\Gamma$ and $\gamma'\in T.\Gamma$, and for all $g,k,\varphi$:
$$\theta(\omega(\gamma g,\gamma' k)\varphi)=\theta(\omega(g,k)\varphi).$$

The attribute `fun_prop` is attached to `ThetaKernel.continuous`.

## D5. `New.Space.IsAutomorphic` (structure)

Parameters: `V : Space E n s` and `F : G E s → ℂ`, both explicit. It is a `Prop`. Fields:
1. `continuous`: `F` is continuous.
2. `rat_mul`: `V.Γ.FixesLeft F`.
3. `exists_level`: there is an open subgroup `K` of `Gf E n` with `HasLevel F K`.

## D6. `New.Space.isAutomorphic_const` (theorem)

For `V` and `c : ℂ` (both explicit), the constant function $g\mapsto c$ is automorphic. Proof: continuity is `continuous_const`. Left invariance holds by reflexivity. The level is the open subgroup $\top=\text{Gf}(E,n)$, on which invariance is trivial.

## D7. `New.Space.petersson` (def)

Parameters `V`, `F`, `F'`, explicit. The value is
$$\int_{G E s}\overline{F(g)}\,F'(g)\;d(V.\text{quotMeasure})(g)\in\mathbb C,$$
conjugate-linear in the first slot.

## D8. `New.Space.IsForm` (structure)

Parameters, explicit and in this order: `V`, `e : GInf E s → ℂ`, `F`. It is a `Prop` and extends `V.IsAutomorphic F` (field `toIsAutomorphic`). Additional fields:
* `bounded`: there is $C\in\mathbb R$ with $\|F(g)\|\le C$ for all $g$.
* `realConv_eq`: if `e` is integrable on `GInf E s`, then `realConv e F = F`.

## D9. `New.Space.IsAutomorphic.map₂` (theorem)

Here `V F F'` are implicit. Hypotheses, in order:
* `hF : V.IsAutomorphic F`;
* `hF' : V.IsAutomorphic F'`;
* `f : ℂ → ℂ → ℂ`;
* `hf`: the uncurried $f:\mathbb C\times\mathbb C\to\mathbb C$ is continuous (default by `fun_prop`).

Conclusion: $g\mapsto f(F g,F' g)$ is automorphic.

Proof: destructure both hypotheses into continuity, invariance and levels `K` and `L`.
* Continuity follows by `fun_prop`.
* Invariance follows by rewriting both $F(\gamma g)$ and $F'(\gamma g)$.
* The level is $K\sqcap L$.

## D10. `New.Space.IsAutomorphic.conj` (theorem)

If `F` is automorphic then so is `star F`, the pointwise complex conjugate. Proof: apply `map₂` to `hF` and `hF` with $f(z,w)=\overline w$.

## D11. `New.Space.IsAutomorphic.comp_mul_right` (theorem)

If `F` is automorphic and $a\in G E s$, then $g\mapsto F(ga)$ is automorphic.

Proof: continuity by `fun_prop`; invariance by reassociating $\gamma g a$ and using invariance of `F`. For the level, take the open subgroup $\{k : a_2^{-1}k a_2\in K\}$, the comap of `K` along the continuous conjugation by $a_2$, the finite component of $a$. The identity $(g(1,k)a)=(ga)(1,a_2^{-1}ka_2)$ and the level property of `K` then give $F(g(1,k)a)=F(ga)$.

## D12. `New.Space.IsAutomorphic.eq_zero_of_petersson_self` (theorem)

Hypotheses:
* `h : V.IsAutomorphic F`;
* `hF : MemLp F 2 V.quotMeasure`;
* `h_pet : V.petersson F F = 0`.

Conclusion: $F=0$.

Proof:
1. From `h_pet`, using $\bar z z=\|z\|^2$ and compatibility of the integral with real coercion, $\int\|F\|^2\,d(V.\text{quotMeasure})=0$.
2. Since $\|F\|^2$ is nonnegative and integrable (`integral_eq_zero_iff_of_nonneg`), $F=0$ almost everywhere for the quotient measure.
3. The set $\{g: F g=0\}$ is stable under left translation by `V.Γ`, by invariance. By `dense_of_ae_orbitMeasure`, it is therefore dense.
4. A continuous function vanishing on a dense set is zero (`continuous.ext_on`).

## D13. `New.Space.IsForm.isBoundedMeasurable` (theorem)

If `hF : V.IsForm e F` then `IsBoundedMeasurable F`. Proof: `IsBoundedMeasurable.of_continuous` applied to the bound and the continuity from `hF`.

## D14. `New.Space.IsForm.memLp` (theorem)

If `hF : V.IsForm e F` then `F` lies in $L^2$ for `V.quotMeasure`. Proof: bounded measurability gives `MemLp F ⊤` (`memLp_top`). Then `mono_exponent` lowers the exponent from $\infty$ to $2$, using that the measure is finite.

## D15. `New.Space.IsForm.comp_mul_right` (theorem)

If `hF : V.IsForm e F` and $a\in \text{Gf}(E,n)$, then $g\mapsto F(g\cdot(1,a))$ is a form for the same `V` and `e`.

Proof:
* The automorphy comes from D11 with the element $(1,a)$.
* The same bound $C$ works.
* For `realConv_eq`, assume `e` is integrable. The elements $(x,1)$ and $(1,a)$ commute, so $g(x,1)(1,a)=g(1,a)(x,1)$. Rewriting `realConv` with this and applying the fixed-point property of `F` at the point $g(1,a)$ gives the claim.

## D16. `New.Space.isForm_zero` (theorem)

For explicit `V` and `e`, the zero function is a form. Automorphy comes from D6 with $c=0$. The bound is $0$. The `realConv` condition holds since the integral of $e(x)\cdot 0$ is $0$.

## D17. `New.Space.IsForm.smul_add_smul` (theorem)

Explicit `V` and `e`; hypotheses `hF : V.IsForm e F`, `hF' : V.IsForm e F'`, and $a,b\in\mathbb C$. Conclusion: `a • F + b • F'` is a form.

Proof:
* Automorphy by `map₂` with $f(z,w)=az+bw$.
* Bound $\|a\|C+\|b\|C'$ via the triangle inequality.
* For `realConv_eq`, the integrand $e(x)\,(aF+bF')(g(x,1))$ is rewritten as $a\cdot(e(x)F(g(x,1)))+b\cdot(e(x)F'(g(x,1)))$.
* Each summand is integrable, by `integrable_mul_comp` for bounded measurable functions and integrable `e`.
* Linearity of the integral and `realConv_eq` for `F` and `F'` finish the argument.

## D18. `New.Space.formSubmodule` (def)

`V` and `e` are explicit. It is the ℂ-submodule of `G E s → ℂ` whose carrier is $\{F : V.\text{IsForm}\ e\ F\}$. It is built by `ofLinearComb` from D16 (zero lies in it) and D17 (closure under linear combinations).

## D19. `New.Space.Form` (def)

`V` and `e` explicit; the type lies in `Type`. It is `V.formSubmodule e` regarded as a type, with `AddCommGroup` and `Module ℂ` instances derived from the submodule structure.

## D20. `New.Space.instCoeFunFormForallGComplex` (instance)

Coercion of `F : V.Form e` to a function `G E s → ℂ`, by taking its underlying value.

## D21. `New.Space.Form.isForm` (theorem)

`V e` implicit. For `F : V.Form e`, `V.IsForm e F` holds (by the membership proof of the submodule).

## D22. `New.Space.Form.toL2` (def)

`V` and `e` explicit. It is a ℂ-linear map $V.\text{Form}\ e\to L^2(\mathbb C,V.\text{quotMeasure})$ sending $F$ to the $L^2$ class of `F`. Membership in $L^2$ comes from D14, and additivity and homogeneity from `toLp_add` and `toLp_const_smul`.

## D23. `New.Space.Form.petersson_eq_inner_toL2` (theorem)

For `F F' : V.Form e`, `V.petersson F F'` equals the ℂ-inner product of `toL2 V e F` and `toL2 V e F'` in $L^2$.

Proof: each $L^2$ class equals the function almost everywhere (`coeFn_toLp`). Unfold the $L^2$ inner product as an integral, and use `integral_congr_ae` together with the identity of the scalar inner product in ℂ, $\langle a,b\rangle=\bar a b$.

## D24. `New.Space.peterssonCore` (instance)

An `InnerProductSpace.Core ℂ (V.Form e)` with inner product `V.petersson F F'`. Its axioms are obtained from D23 and the corresponding $L^2$ facts:
* conjugate symmetry: `inner_conj_symm`;
* nonnegativity of the real part of $\langle F,F\rangle$: `inner_self_nonneg`;
* additivity and homogeneity in the first slot: via linearity of `toL2`;
* definiteness: if $\langle F,F\rangle=0$ then $F=0$, by D12 applied with D21 and D14.

## D25. `New.Space.instNormedAddCommGroupForm` (instance)

`NormedAddCommGroup (V.Form e)`, obtained from the core `peterssonCore`.

## D26. `New.Space.instInnerProductSpaceComplexForm` (instance)

`InnerProductSpace ℂ (V.Form e)`, built with `InnerProductSpace.ofCore` from the core.

## D27. `New.Space.formRep` (def)

`V` and `e` explicit. A representation of `Gf E n` over ℂ on `V.Form e`. It is the subrepresentation of `finRightRep E s` on the submodule `V.formSubmodule e`. Stability under the action is D15.

---

## D28. `New.Space.one_le_height` (theorem)

For `g : G E s`: $1\le V.\text{height}(g)$. Since the height is the inverse of `(V.move g).firstMinimum`, this follows from `one_le_inv₀`, using positivity (`firstMinimum_pos`) and the bound $\le 1$ (`firstMinimum_le_one`).

## D29. `New.Space.height_pos` (theorem, simp)

For `g`: $0<V.\text{height}(g)$, since $1\le$ height.

## D30. `New.Space.exists_height_le_mul` (theorem)

Hypothesis: `hK : IsCompact K`. Conclusion: there is $C\ge 1$ such that for all $\gamma\in U(V.J)$ and all $g,k\in G E s$,
$$g^{-1}\cdot\text{ratEmbed}(\gamma)\cdot k\in K\ \Longrightarrow\ V.\text{height}(k)\le C\,V.\text{height}(g).$$

Proof:
1. Apply `exists_smul_mulVec_mem_latticeBall` to the compact image of $K$ under the second projection. This gives a nonzero natural number $c$.
2. Get a bound $R$ for the entries of the archimedean components of elements of $K$, by continuity on a compact set.
3. Take $C=\max(1,cR)$.
4. For any nonzero $y$ in the base lattice of `V.move k`, the vector $c\cdot\gamma y$ is a nonzero element of the lattice ball of `V.move g` of radius $cR\|\text{archCoords}\ y\|$. Hence $(V.\text{move}\ g).\text{firstMinimum}\le C\|\text{archCoords}_{V.\text{move}\ k}\ y\|$.
5. By `le_firstMinimum_iff` this gives $(C\cdot\text{height}\,g)^{-1}\le(V.\text{move}\ k).\text{firstMinimum}$. Inverting yields the claim.

## D31. `New.Space.exists_mul_height_pow_le` (theorem)

Hypotheses: `hK : IsCompact K` and `C : ℝ`; $B\in\mathbb N$ is implicit. Conclusion: there is $D$ such that for all $g$ and all $\gamma\in V.\Gamma$ with $\gamma g\in K$,
$$C\cdot V.\text{height}(g)^B\le D.$$

Proof: take $C'$ from D30 and $D=|C|\,(C'\,V.\text{height}(1))^B$. Write $\gamma=\text{ratEmbed}(\gamma_0)$. Apply D30 with $g:=1$ and $k:=g$ to get $\text{height}(g)\le C'\,\text{height}(1)$. Use $C\le|C|$ and nonnegativity of the height, and raise to the $B$-th power.

## D32. `New.Space.IsRapid.bounded` (theorem)

If `V.IsRapid F` then there is $C$ with $\|F(g)\|\le C$ for all $g$. Proof: instantiate rapid decay at exponent $B=0$.

## D33. `New.Space.IsRapid.mul` (theorem)

If `hF : V.IsRapid F` and `hM : V.IsModerate M`, then `M * F` (the pointwise product) is rapidly decaying.

Proof: given $B$, take $C,b$ from moderate growth ($\|M g\|\le C\,\text{ht}(g)^b$) and $D$ from rapidity of `F` at exponent $b+B$. The constant is $|C|D$. Indeed
$$\|M g F g\|\,\text{ht}^B\le|C|\,\text{ht}^b\,\|F g\|\,\text{ht}^B=|C|\,\|F g\|\,\text{ht}^{b+B}\le|C|D.$$

## D34. `New.Space.IsRapid.comp_mul_right` (theorem)

Here $x\in G E s$ is implicit. If `F` is rapidly decaying then so is $g\mapsto F(gx)$.

Proof: take $D$ from rapidity of `F` at exponent $B$ and $C\ge 1$ from D30 for the compact set $\{x^{-1}\}$. Apply D30 with $\gamma=1$, giving $\text{ht}(g)\le C\,\text{ht}(gx)$. Then
$$\|F(gx)\|\,\text{ht}(g)^B\le C^B\,\|F(gx)\|\,\text{ht}(gx)^B\le C^B D.$$

## D35. `New.Space.IsRapid.integrable` (theorem)

Hypotheses: `hF : V.IsRapid F` and `h_cont : Continuous F`. Conclusion: `F` is integrable for `V.quotMeasure`. Proof: `F` is bounded (D32) and continuous, hence bounded measurable. So it lies in $L^\infty$, and on the finite measure `V.quotMeasure` it is integrable.

## D36. `New.Space.IsRapid.smul_add_smul` (theorem)

For `F'` implicit, with `hF : V.IsRapid F`, `hF' : V.IsRapid F'` and $a,b\in\mathbb C$: `a • F + b • F'` is rapidly decaying. Proof: given $B$, take constants $C,C'$ for `F`, `F'`. The constant is $\|a\|C+\|b\|C'$, by the triangle inequality and homogeneity of the norm.

## D37. `New.Space.rapidFunctions` (def, noncomputable)

It depends on the space `V` (a section variable). It is stated, and used, as `V.rapidFunctions`.

It is a subrepresentation of `finRightRep E s`, that is, a submodule of `G E s → ℂ` stable under the right action of `Gf E n`.
* The submodule has carrier $\{F : V.\text{IsAutomorphic}\ F\wedge V.\text{IsRapid}\ F\}$. Zero lies in it, by D6 with $c=0$ and trivial rapidity of $0$. Closure under linear combinations comes from D9 and D36.
* Stability: for $a\in\text{Gf}(E,n)$, the function $g\mapsto F(g(1,a))$ is automorphic by D11 and rapid by D34.

## D38. `New.Space.star_mem_rapidFunctions` (theorem)

If $F\in V.\text{rapidFunctions}$ then $\overline F=\text{star}\ F\in V.\text{rapidFunctions}$. Proof: automorphy by D10. Rapidity because $\|\overline{F g}\|=\|F g\|$, so the same constants work.

## D39. `New.Space.isRapid_of_isCocompact` (theorem)

Hypotheses:
* `hF : Continuous F`;
* `h_inv : V.Γ.FixesLeft F`;
* `h_cocompact : V.Γ.IsCocompact`.

Conclusion: `V.IsRapid F`.

Proof: for $B$, unfold cocompactness to get a compact $K$ such that every $g$ has some $\gamma\in V.\Gamma$ with $\gamma g\in K$. Let $C$ bound $\|F\|$ on $K$ (continuity on a compact set). Let $D$ come from D31, so $C\,\text{ht}(g)^B\le D$ whenever $\gamma\in V.\Gamma$ and $\gamma g\in K$. For any $g$ choose such a $\gamma$. Then
$$\|F g\|\,\text{ht}^B=\|F(\gamma g)\|\,\text{ht}^B\le C\,\text{ht}^B\le D.$$
The middle step uses $\text{ht}^B\ge0$ (D29).

## D40. `New.Space.IsAutomorphic.mem_rapidFunctions` (theorem)

Hypotheses: `hF : V.IsAutomorphic F` and `h_definite : ∀ i j, s i = s j`. Conclusion: $F\in V.\text{rapidFunctions}$.

Proof: the membership predicate is the pair (automorphic, rapid). Automorphy is `hF`. Rapidity follows from D39, using `hF.continuous`, `hF.rat_mul`, and cocompactness of `V.Γ` from `V.isCocompact_of_definite h_definite`.
