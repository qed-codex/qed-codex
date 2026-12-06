---
module: "src/Lib/General/Algebra/IntegralPowerSeries.lean"
declarations: []
author: "dial481"
writer: "claude-sonnet-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "72fead102f663d5c7a407964a13dc0cf9d977207"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "38dec139241f0049c2af7202afa56eaab459095c184c40abaf1963b138948be8", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 3, "verified": 7, "wrong": 8}
---

# Setting

All declarations live in the namespace `New`. In the source, the first one and the last are stated with the prefix `New.` rather than inside a `namespace` block. The module has several sections, each with its own ambient variables.

* **Section PadicSeriesDefs.** Variables: a natural number `p` (implicit) with the instance `Fact (Nat.Prime p)`, and an index type `σ : Type` (implicit, in `Type` rather than any universe).
* **Section IntegralSeries** (namespace `New`; `MvPowerSeries` and `PowerSeries` are open). Variables: `σ : Type*`, commutative rings `R` and `S` (universe-polymorphic), and `p` with `Fact (Nat.Prime p)`. `ℂ_[p]⟦X⟧` denotes `PowerSeries ℂ_[p]`, which is `MvPowerSeries Unit ℂ_[p]`.
* **Section JetChainRule** (`MvPowerSeries`, `Finset` and `WithPiTopology` are open). `MvPowerSeries σ R` carries the product (pointwise) topology. Variables are given per declaration.
* **Section PadicExp** (namespace `New`; `PowerSeries`, `Nat` and `List` are open). Variables: `p` with `Fact (Nat.Prime p)` (instance named `hp`) and `σ : Type*`.
* **Section JetRename.** Variables are given per declaration.

`New.seriesToCp` and `New.expSubst` are noncomputable abbreviations. Nothing else is a definition.

---

## D1. `New.seriesToCp` (abbrev)

Parameters (all implicit): `p : ℕ` with `Fact (Nat.Prime p)`, and `σ : Type`.

It is the ring homomorphism
$$\mathrm{seriesToCp} : \mathrm{MvPowerSeries}\ \sigma\ (\mathrm{valRingCp}\ p) \to+* \mathrm{MvPowerSeries}\ \sigma\ \mathbb{C}_p.$$
It is defined as `MvPowerSeries.map` applied to the inclusion (subtype) ring homomorphism `(valRingCp p).subtype : valRingCp p →+* ℂ_[p]`. Thus it applies the inclusion to every coefficient.

## D2. `New.seriesToCp_smul` (theorem, simp)

Hypotheses: `k : valRingCp p` and `f : MvPowerSeries σ (valRingCp p)`.

Conclusion: $\mathrm{seriesToCp}(k\cdot f) = (k:\mathbb{C}_p)\cdot \mathrm{seriesToCp}(f)$. The right-hand scalar is the image of `k` in `ℂ_[p]`.

Proof: `rfl`, since the map acts coefficientwise by the inclusion.

## D3. `New.mem_range_seriesToCp` (theorem)

Here `σ` is `Unit`, since `ℂ_[p]⟦X⟧ = MvPowerSeries Unit ℂ_[p]`. Hypothesis: `f : ℂ_[p]⟦X⟧` (implicit).

Conclusion: $f\in \mathrm{range}(\mathrm{seriesToCp}) \iff \forall n\in\mathbb N,\ \|f.\mathrm{coeff}\ n\|\le 1$. The range is the range of the ring homomorphism, a subring.

Proof:
* (⇒) Write $f=\mathrm{seriesToCp}(g)$. The $n$-th coefficient is the image of the coefficient of `g` at `Finsupp.single () n`. That coefficient lies in `valRingCp p`, so its norm is $\le 1$, and `mem_valRingCp` gives the bound.
* (⇐) Assume all coefficient norms are $\le 1$. For each exponent `d : Unit →₀ ℕ`, `d` equals `single () (d ())`, so the coefficient `f d` has norm $\le 1$ and lies in `valRingCp p`. Define `g` with coefficients `⟨f d, _⟩`. Then `seriesToCp g = f` by `rfl`.

## D4. `New.map_pderiv` (theorem)

Hypotheses: a ring homomorphism `Ψ : R →+* S`, an index `i : σ`, and `f : MvPowerSeries σ R`.

Conclusion: $\mathrm{map}\ \Psi(\partial_i f) = \partial_i(\mathrm{map}\ \Psi\ f)$. Here $\partial_i$ is `MvPowerSeries.pderiv i`.

Proof: extensionality on coefficients, then simplification with `coeff_pderiv`.

## D5. `New.isUnit_integer_iff_norm_eq_one` (theorem, simp)

Hypothesis: `c : valRingCp p` (implicit).

Conclusion: `IsUnit c` $\iff \|(c:\mathbb{C}_p)\|=1$.

Proof: this is exactly `Valued.integer.isUnit_iff_norm_eq_one`.

## D6. `New.constantCoeff_linearSeries` (theorem, simp)

Hypotheses: `[Fintype σ]` and `c : σ → R`.

Conclusion: the constant coefficient of `linearSeries c` is $0$.

Proof: unfold `linearSeries` and simplify.

## D7. `New.continuous_pderiv_of_continuousMul` (theorem)

Hypotheses: `σ R : Type*`, `R` a commutative ring with a topology and `ContinuousMul R`, and an index `i : σ`.

Conclusion: $\partial_i$ is a continuous map on `MvPowerSeries σ R` with the product topology. In the statement, `pderiv (R := R) i` is `MvPowerSeries.pderiv i`.

Proof:
* Use `continuous_pi` to reduce to continuity of $F\mapsto \mathrm{coeff}_d(\partial_i F)$ for each exponent `d`.
* By `coeff_pderiv`, this is the coefficient of `F` at the shifted exponent times a constant.
* Continuity then follows from continuity of the coefficient map (`continuous_coeff`) and continuity of multiplication by a constant.

## D8. `New.pderiv_subst` (theorem, simp)

Variables: `ι κ R : Type _` (arbitrary universes), `R` a commutative ring, `[Fintype ι]`.

Hypotheses: `a : ι → MvPowerSeries κ R` (implicit), `ha : HasSubst a`, `k : κ`, `F : MvPowerSeries ι R`.

Conclusion (chain rule):
$$\partial_k(\mathrm{subst}\ a\ F)=\sum_{i:\iota}(\partial_i F).\mathrm{subst}\ a\cdot \partial_k(a_i).$$

Proof:
1. Work classically and give `R` the discrete uniform structure `⊥`. Then `subst a` is continuous (`continuous_subst ha`).
2. Polynomials are dense in power series (`denseRange_toMvPowerSeries`). The two sides are continuous in `F`, using D7 for the left side. So the set where they agree is closed, and it suffices to prove the identity for polynomials `Q` coerced to power series.
3. For polynomials, simplify with `subst_coe` and `pderiv_coe`, then use `MvPolynomial.induction_on`:
   * constants: simp;
   * sums: use the hypotheses, distributivity and `sum_add_distrib`;
   * the step $P\mapsto P\cdot X_i$: use the product rule, sum manipulations and `Pi.single_apply`.

## D9. `New.jet_subst_linearSeries` (theorem)

Variables: `ι κ R : Type`, `R` a commutative ring, `[Fintype ι] [Fintype κ]`.

Hypotheses: `M : Matrix ι κ R` and `P : MvPolynomial κ R`.

Conclusion: for every `F : MvPowerSeries ι R`,
$$\mathrm{jet}_R\,P\,\big(\mathrm{subst}\,(i\mapsto \mathrm{linearSeries}(M_i))\,F\big)=\mathrm{jet}_R\,(\mathrm{linSubst}\,M\,P)\,F.$$
Here row `M i` is regarded as a function `κ → R`.

Proof: classical. The substitution is valid (`HasSubst`) by `hasSubst_of_constantCoeff_zero` and D6. Then induct on `P` with `MvPolynomial.induction_on`, keeping `F` universally quantified.
* **Constant `C c`.** The constant coefficient of the substituted series equals that of `F`. This uses `constantCoeff_subst`, `finsum_eq_single` at exponent 0, and the fact that a nonzero exponent gives a vanishing product term, since each linear series has zero constant term. Then use `jet_eq_sum`.
* **Sum.** Add the two induction hypotheses.
* **Multiplication by `X k`.** Two ingredients:
  * By `pderiv_subst` and `pderiv_X`, $\partial_k(\mathrm{subst}\,F)=\sum_i M_{ik}\cdot\mathrm{subst}(\partial_i F)$.
  * $\mathrm{linSubst}\,M\,(P X_k)=\sum_i M_{ik}\cdot(\mathrm{linSubst}\,M\,P\cdot X_i)$.

  Then use `jet_mul_X` on both sides, linearity of `jet`, and the induction hypothesis applied to each $\partial_i F$.

## D10. `New.expSubst` (abbrev)

Parameters: `p` and `hp : Fact (Nat.Prime p)` (implicit), `σ : Type*` (implicit), and explicit `a : MvPowerSeries σ ℂ_[p]`.

It is the power series `(exp ℂ_[p]).subst a`. That is, it substitutes `a` into the formal exponential series `PowerSeries.exp ℂ_[p]`. The result lies in `MvPowerSeries σ ℂ_[p]`.

## D11. `New.constantCoeff_subst_of_constantCoeff_eq_zero` (theorem, simp)

Hypotheses: `a : MvPowerSeries σ ℂ_[p]`, `ha : a.constantCoeff = 0`, `f : ℂ_[p]⟦X⟧`.

Conclusion: the constant coefficient of `subst a f` equals `constantCoeff f`.

Proof: rewrite with `constantCoeff_subst`, using substitutability from `HasSubst.of_constantCoeff_zero ha`. The `finsum` collapses to the exponent-0 term, because any nonzero exponent contributes zero (using `ha`). Then simplify.

## D12. `New.expSubst_add` (theorem)

Hypotheses: `a` explicit; `b` implicit; `ha : a.constantCoeff = 0`; `hb : b.constantCoeff = 0`.

Conclusion: $\mathrm{expSubst}(a+b)=\mathrm{expSubst}(a)\cdot\mathrm{expSubst}(b)$.

Proof:
1. **Universal identity.** In two variables, `MvPowerSeries (Fin 2) ℂ_[p]`, prove $\mathrm{expSubst}(X_0+X_1)=\mathrm{expSubst}(X_0)\,\mathrm{expSubst}(X_1)$.
   * Compare coefficients.
   * Use the coefficient formulas `coeff_subst_X_zero_add_X_one` and `coeff_subst_X_zero_subst_mul_X_one`.
   * Then simplify with `cast_add_choose` and close with `field` using `factorial_ne_zero`.
2. **Specialise.** Substituting `![a, b]` is valid (`hasSubst_of_constantCoeff_zero`). Substitution commutes with `expSubst` on series of zero constant coefficient, by `subst_comp_subst_apply`. Apply `subst ![a,b]` to the universal identity and simplify with `subst_add`, `subst_mul`, `subst_X` and that commutation.

## D13. `New.expSubst_sum` (theorem)

Hypotheses: `I : Type*`, `t : Finset I` (implicit), `a : I → MvPowerSeries σ ℂ_[p]` (implicit), and `h_const : ∀ i, (a i).constantCoeff = 0`.

Conclusion: $\mathrm{expSubst}\big(\sum_{i\in t}a_i\big)=\prod_{i\in t}\mathrm{expSubst}(a_i)$.

Proof: induction on `t` by `Finset.cons_induction`.
* Empty: the sum is $0$, and `subst_zero_eq_C_constantCoeff` gives $1$ as the substitution of $0$ into `exp`.
* Cons: use D12 with `h_const i` and the constant coefficient of the remaining sum, which is $0$, together with the induction hypothesis.

## D14. `New.norm_natCast_eq_inv_pow_padicValNat` (theorem)

Hypothesis: `n : ℕ` (implicit) with `hn : n ≠ 0`.

Conclusion: $\|(n:\mathbb{C}_p)\|=(p:\mathbb R)^{-1\,\cdot}$, namely $\|(n:\mathbb{C}_p)\| = ((p:\mathbb{R})^{-1})^{\,v_p(n)}$, where $v_p(n)$ is `padicValNat p n`.

Proof: `PadicComplex.norm_extends'` says the norm on $\mathbb{C}_p$ agrees with the $p$-adic norm of `n`. Then rewrite with `Padic.norm_eq_zpow_neg_valuation` and `hn`, and simplify.

## D15. `New.padicValNat_factorial_mem_Icc` (theorem)

Hypotheses: `n K : ℕ` (implicit) and `hn : n < p ^ K`.

Conclusion: the real number $v_p(n!)$ (cast of `padicValNat p n !`) lies in the closed interval $\big[\,n/(p-1)-K,\ n/(p-1)\,\big]$. All quantities are real, with $p-1$ computed as $(p:\mathbb R)-1$.

Proof:
1. Legendre's formula: $(p-1)\,v_p(n!)+s_p(n)=n$, where $s_p(n)$ is the sum of the base-$p$ digits of $n$. It comes from `sub_one_mul_padicValNat_factorial` and `digit_sum_le`.
2. Each digit is $\le p-1$.
3. Since $n<p^K$, there are at most $K$ digits (`digits_length_le_iff`). So $s_p(n)\le K(p-1)$.
4. Hence $n\le (p-1)(v_p(n!)+K)$ and $(p-1)\,v_p(n!)\le n$.
5. Divide by $p-1>0$ in the reals, rewriting with `div_le_iff₀'` and `le_div_iff₀'`, to obtain the two interval bounds.

## D16. `New.rpow_le_norm_factorial` (theorem)

Hypothesis: `n : ℕ` (implicit).

Conclusion: $(p:\mathbb R)^{-(n/(p-1))}\le\|(n!:\mathbb{C}_p)\|$. The power is a real power, with exponent $-(n/(p-1))$ in $\mathbb R$.

Proof:
1. Apply D15 with $K=n$. This is valid since $n<p^n$ (`Nat.lt_pow_self`, using $1<p$). Take the upper bound: $v_p(n!)\le n/(p-1)$.
2. Since $p\ge1$, `Real.rpow_le_rpow_of_exponent_le` gives $p^{-n/(p-1)}\le p^{-v_p(n!)}$.
3. By D14 for $n!$ (nonzero by `factorial_ne_zero`), $p^{-v_p(n!)}=\|(n!:\mathbb{C}_p)\|$.

## D17. `New.subst_rescale_eq_subst_smul` (theorem, simp)

Hypotheses: `c : ℂ_[p]` (implicit), `a : MvPowerSeries σ ℂ_[p]`, `ha : HasSubst a`, `f : ℂ_[p]⟦X⟧`.

Conclusion: $(\mathrm{rescale}\ c\ f).\mathrm{subst}\ a = f.\mathrm{subst}\ (c\cdot a)$. Here `rescale c f` replaces $X$ by $cX$ in `f`.

Proof: rewrite `rescale` as a substitution (`rescale_eq_subst`). Combine the two substitutions with `subst_comp_subst_apply`, using that `c • X` is substitutable (`HasSubst.smul_X'`). Finish with `subst_smul ha` and `subst_X ha`.

## D18. `New.jet_rename` (theorem)

Variables: `σ τ R : Type`, `R` a commutative ring.

Hypotheses: an embedding `e : σ ↪ τ`; `P : MvPolynomial σ R` and `Q : MvPolynomial τ R` (implicit); `h : rename e P = Q`; and `F : MvPowerSeries σ R`.

Conclusion: $\mathrm{jet}_R\,Q\,(F.\mathrm{rename}\ e)=\mathrm{jet}_R\,P\,F$. Here `F.rename e` is the renaming of variables of the power series along `e`.

Proof: substitute `Q := rename e P`, then induct on `P` with `MvPolynomial.induction_on'`.
* **Monomial `d`, coefficient `r`.** Use `rename_monomial`. The renamed monomial has exponent the image of `d` under `Finsupp.mapDomain e`, which equals `embDomain` for an embedding (`embDomain_eq_mapDomain`). The two sides agree by `jet_monomial`, using that the factorial products are the same.
* **Sum.** Use the two induction hypotheses.
