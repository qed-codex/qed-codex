---
module: "src/Formalism/LocalRingCardinality/RankBoundMonotoneInDimension.lean"
declarations: ["Formalism.BasicNotions.Ranks.two_le_m'", "Formalism.BasicNotions.Ranks.k_ge", "Formalism.BasicNotions.Ranks.rS_two", "Formalism.BasicNotions.Ranks.r_eq", "Formalism.BasicNotions.rank_base_space", "Formalism.BasicNotions.signature_base_space", "Formalism.BasicNotions.factSigW", "Formalism.BasicNotions.signature_base_space_graded", "Formalism.BasicNotions.factWmDef", "Formalism.BasicNotions.factXm", "Formalism.BasicNotions.factYm", "Formalism.BasicNotions.factNStep", "Formalism.BasicNotions.factNEven", "Formalism.BasicNotions.factROdd", "Formalism.BasicNotions.factSigmaCount", "Formalism.BasicNotions.factSShift", "Formalism.BasicNotions.factWG", "Formalism.BasicNotions.factSInt", "Formalism.BasicNotions.factNV", "Formalism.BasicNotions.factWtPos", "Formalism.BasicNotions.ranksEx", "Formalism.BasicNotions.chainEx", "Formalism.BasicNotions.factWtZero", "Formalism.BasicNotions.factWtInt", "Formalism.BasicNotions.bridge_KD_succ_holds", "Formalism.BasicNotions.bridge_thl_index_holds", "Formalism.BasicNotions.factSDivSharp", "Formalism.BasicNotions.factEInt", "Formalism.BasicNotions.factDuLe", "Formalism.BasicNotions.factGaussRam", "Formalism.BasicNotions.bridge_autL_not_column_holds", "Formalism.BasicNotions.Rows.factKaBlocks", "Formalism.BasicNotions.Rows.factShimRange", "Formalism.BasicNotions.Rows.factBuDetermined", "Formalism.BasicNotions.Rows.factLamPNonneg", "Formalism.BasicNotions.Rows.factDleDall", "Formalism.BasicNotions.Rows.factZeMu0", "Formalism.BasicNotions.Rows.factAjConj", "Formalism.BasicNotions.rankBound_monotone_in_dimension", "Formalism.BasicNotions.factNc", "Formalism.BasicNotions.bridge_ccb_unit_holds", "Formalism.BasicNotions.bridge_ccb_integral_holds", "Formalism.BasicNotions.bridge_ccb_dual_holds", "Formalism.BasicNotions.factNatW", "Formalism.BasicNotions.bridge_hc_rho_holds", "Formalism.BasicNotions.bridge_hD_holds", "Formalism.BasicNotions.bridge_sigRank_holds", "Formalism.BasicNotions.factSigYD", "Formalism.BasicNotions.factWmPosDef", "Formalism.BasicNotions.bridge_cols_conj_holds", "Formalism.BasicNotions.factSigYDceil", "Formalism.BasicNotions.factBuUnique", "Formalism.BasicNotions.factPsiCardViaTau", "Formalism.BasicNotions.anisotropicLine_indep_of_member", "Formalism.BasicNotions.factUnitRuleAgree", "Formalism.BasicNotions.iotaH_add", "Formalism.BasicNotions.iotaH_zero", "Formalism.BasicNotions.iotaH_bijective", "Formalism.BasicNotions.factIota", "Formalism.BasicNotions.bridge_iota_holds", "Formalism.BasicNotions.iotaHInv_iotaH", "Formalism.BasicNotions.bridge_star_holds", "Formalism.BasicNotions.factCardPsi", "Formalism.BasicNotions.factEmb", "Formalism.BasicNotions.factPlaces", "Formalism.BasicNotions.factTopsThick", "Formalism.BasicNotions.factRd", "Formalism.BasicNotions.factMMUnimodular", "Formalism.BasicNotions.factClassFrob", "Formalism.BasicNotions.factFrobGeom", "Formalism.BasicNotions.hT_expand", "Formalism.BasicNotions.sig_sum", "Formalism.BasicNotions.Rows.factQZ", "Formalism.BasicNotions.factLpF", "Formalism.BasicNotions.detPow_mul", "Formalism.BasicNotions.rowAct_tr_eq", "Formalism.BasicNotions.invTr_mul", "Formalism.BasicNotions.bridge_round_square_holds", "Formalism.BasicNotions.factSqActMul", "Formalism.BasicNotions.factSqStable", "Formalism.BasicNotions.bridge_normFock_extremal_holds", "Formalism.BasicNotions.fockF_smul", "Formalism.BasicNotions.factNormFockUnitary", "Formalism.BasicNotions.nPl_two_mul", "Formalism.BasicNotions.HLat.L_ne_bot", "Formalism.BasicNotions.bridge_hn_mu_holds", "Formalism.BasicNotions.bridge_dual_mu_holds", "Formalism.BasicNotions.factHHcc", "Formalism.BasicNotions.liesOver_of_mem", "Formalism.BasicNotions.vAdd_prime", "Formalism.BasicNotions.bridge_unit_rule_holds", "Formalism.BasicNotions.sum_e_f", "Formalism.BasicNotions.sum_lw_e", "Formalism.BasicNotions.factUnitNormalisation", "Formalism.BasicNotions.resChar_mem", "Formalism.BasicNotions.factEtaMean", "Formalism.BasicNotions.factSqHighestWeight", "Formalism.BasicNotions.factDelDualNabla_of", "Formalism.BasicNotions.DiffKPrincipal"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "121a66ed69903a2d149456488f42063e7f453c797ed56bb8daa65959ea298e43", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 115, "undecided": 10, "verified": 99, "wrong": 6}
---

# Setting

The module is a `noncomputable` section in the namespace `Formalism.BasicNotions`, with `NumberField` and `IsDedekindDomain` opened. All declarations below live in that namespace unless their full names show a subnamespace. The ambient structures `Ranks`, `HCParam`, `HSpace`, `Spaces`, `ColumnChain`, `ColumnsAtT`, `PeriodMap`, `D7`, `Host`, `HLat`, `DivData`, and the related notions are as in the reference material. The main `Type 1` structures used below (`HSpace`, `Spaces`, `ColumnChain`, `ColumnsAtT`, `PeriodMap`, `D7`, `Host`, `HLat`, `DivData`) remain in `Type 1`.

In the rank section, `R` is an arbitrary element of `Ranks`. In the `HSpace` signature section, `E` has `[Field E] [NumberField E] [StarRing E]`. For statements involving `Spaces R F E`, also `F` has `[Field F] [NumberField F]`, and `E` is as above with `[Algebra F E]`. The host section opens `Formalism.FrobeniusOrbits` and `Formalism.TwoAdicCyclotomicDecomposition`. The principal section opens `Formalism.FrobeniusOrbits`, `Formalism.TwoAdicCyclotomicDecomposition`, `FractionalIdeal`, and `Pointwise`.

---

### D1. `Formalism.BasicNotions.Ranks.two_le_m'`

For every `R : Ranks`, one has `2 ≤ R.m`. The proof is exactly the field `R.two_le_m`.

### D2. `Formalism.BasicNotions.Ranks.k_ge`

For every `R : Ranks`, one has `5 ≤ R.k`. The proof combines `R.two_le_m` and `R.m_add_three_le_k` by arithmetic.

### D3. `Formalism.BasicNotions.Ranks.rS_two`

For every `R : Ranks`, one has

$$
2R.rS+2=R.m.
$$

The proof writes `R.m=2a` from `R.m_even`, uses `2≤R.m`, unfolds `rS`, and finishes by arithmetic.

### D4. `Formalism.BasicNotions.Ranks.r_eq`

For every `R : Ranks`, one has

$$
R.r+1=R.k+R.m.
$$

The proof uses `2≤R.m`, unfolds `r`, and finishes by arithmetic.

### D5. `Formalism.BasicNotions.rank_base_space`

The theorem proves `RankBaseSpaceEq`, i.e. for every `R : Ranks`,

$$
R.N\,0+1+2R.rS=R.r.
$$

It uses `R.rS_two` and `R.two_le_m`, unfolds `N` and `r`, and finishes by arithmetic.

### D6. `Formalism.BasicNotions.signature_base_space`

The theorem proves `SignatureBaseSpaceSum`, i.e. for every `R : Ranks`,

$$
R.sigY0.1+R.sigY0.2=R.r.
$$

It uses `R.rS_two` and `R.two_le_m`, unfolds `sigY0` and `r`, and finishes by arithmetic.

### D7. `Formalism.BasicNotions.factSigW`

The theorem proves `FactSigW`: for every `R : Ranks` and every `j : ℕ`, if `1≤j` and `j≤R.m`, then

$$
(R.sigW\,j).1+(R.sigW\,j).2=R.r.
$$

The proof unfolds `sigW` and `r` and uses arithmetic.

### D8. `Formalism.BasicNotions.signature_base_space_graded`

The theorem proves `SignatureBaseMiddleEq`: for every `R : Ranks`,

$$
R.sigY0=R.sigW\,(R.m/2).
$$

The proof uses `R.m_even` and `2≤R.m`, unfolds `sigY0`, `sigW`, and `rS`, and checks both coordinates by arithmetic.

### D9. `Formalism.BasicNotions.factWmDef`

The theorem proves `FactWmDef`: for every `R : Ranks`,

$$
(R.sigW\,R.m).2=0\quad\text{and}\quad (R.sigW\,R.m).1=R.r.
$$

The proof unfolds `sigW` and `r` and uses arithmetic.

### D10. `Formalism.BasicNotions.factXm`

The theorem proves `FactXm`: for every `R : Ranks`,

$$
R.N\,R.m=R.rankX'+1.
$$

The proof uses `2≤R.m`, unfolds `N`, `rankX'`, and `r`, and finishes by arithmetic.

### D11. `Formalism.BasicNotions.factYm`

The theorem proves `FactYm`: for every `R : Ranks`,

$$
R.rankY\,R.m=R.rankX'.
$$

The proof is by unfolding the definitions; both sides are `R.r+R.m*R.t`.

### D12. `Formalism.BasicNotions.factNStep`

The theorem proves `FactNStep`: for every `R : Ranks` and `j : ℕ`,

$$
R.N\,(j+1)=R.N\,j+(R.t+1).
$$

The proof unfolds `N` and uses ring arithmetic.

### D13. `Formalism.BasicNotions.factNEven`

The theorem proves `FactNEven`: for every `R : Ranks` and `j : ℕ`, `Even (R.N j)`. The proof unfolds `N` and uses that `R.k` is even and that `R.t+1` is even.

### D14. `Formalism.BasicNotions.factROdd`

The theorem proves `FactROdd`: for every `R : Ranks`, `Odd R.r`. The proof uses that `R.k` and `R.m` are even, `2≤R.m`, and unfolds `r`.

### D15. `Formalism.BasicNotions.factSigmaCount`

The theorem proves `FactSigmaCount`: for every `R : Ranks`,

$$
(R.k-1)+R.m=R.r.
$$

The proof uses `R.k≥5`, unfolds `r`, and finishes by arithmetic.

### D16. `Formalism.BasicNotions.factSShift`

The theorem proves `FactSShift`: for every `R : Ranks`, every `ej : ℚ`, and every `j : ℕ` with `1≤j`,

$$
sExp\,R\,ej\,j-sExp'\,R\,ej\,j=\frac{R.t+1}{2}.
$$

The proof writes `j=i+1`, unfolds `sExp`, `sExp'`, and `N`, and finishes by arithmetic.

### D17. `Formalism.BasicNotions.factWG`

The theorem proves `FactWG`: for every `R : Ranks`, `ej : ℚ`, and `j : ℕ` with `1≤j`,

$$
wG\,R\,ej\,j=sExp\,R\,ej\,j-j\frac{R.t+1}{2}.
$$

The proof writes `j=i+1`, unfolds the definitions, and finishes by arithmetic.

### D18. `Formalism.BasicNotions.factSInt`

The theorem proves `FactSInt`: for every `R : Ranks`, `z : ℤ`, and `j : ℕ` with `1≤j`,

$$
\bigl(\exists a:\mathbb Z,\ sExp\,R\,(z:\mathbb Q)\,j=a\bigr)
\ \wedge\
\bigl(\exists a:\mathbb Z,\ sExp'\,R\,(z:\mathbb Q)\,j=a\bigr).
$$

The proof uses `factNEven` for `j-1` and for `j`, and explicitly chooses `z-N/2` in the two cases.

### D19. `Formalism.BasicNotions.factNV`

The theorem proves `FactNV`: for every `R : Ranks`,

$$
R.nV-R.r=R.t.
$$

The proof unfolds `nV` and uses arithmetic.

### D20. `Formalism.BasicNotions.factWtPos`

The theorem proves `FactWtPos`: for every `R : Ranks`, every finite type `ι`, every `hc : ι → HCParam R`, every column chain `C : ColumnChain R ι hc`, every `i : ℕ`, and every `c : C.cls i`,

$$
0<\operatorname{Nat.card}(C.stab\,i\,c).
$$

The proof uses the finite group structure on `C.stab i c`, the nonemptiness supplied by the identity element, and `Nat.card_pos`.

### D21. `Formalism.BasicNotions.ranksEx`

This defines a concrete `Ranks` object. Its underlying frame is `Formalism.HC.cyclicFrame 0` (whose `ord` is `1`). The numerical fields are

$$
k=6,\qquad m=2,\qquad t=13.
$$

The required proof fields are: `k` even, `m` even, `t` odd, `2≤m`, `m+3≤k`, `k+m−1+5≤t`, `3m<t`, `m≤2·ord`, `2·ord≤k`, and `m^2≤k+m(t+1)`. For these values, the last two read `2≤2` and `2≤6`.

### D22. `Formalism.BasicNotions.chainEx`

This defines a column chain for `ranksEx`, with index type `Empty` and the vacuous map `hc : Empty → HCParam ranksEx`. Its fields are:
- `cls i = Unit` for all `i`;
- `stab i c = Multiplicative (ZMod 2)` for all `i,c`;
- `DGam=2`, with positivity and divisibility proofs;
- `Y i = Unit` for all `i`;
- `de i y τ = τ.elim` (the empty elimination), and `de_ne` is vacuous;
- `rhoDet i c = 1` and `rhoDet' i c = 1`;
- the norm conditions hold trivially;
- `unf i L L'` is the zero linear map;
- `sSharp i τ = 0` and `sDiv i τ = 0`, with the defining equalities vacuous because the index type is empty.

### D23. `Formalism.BasicNotions.factWtZero`

The theorem proves `FactWtZero`: for every `R`, finite type `ι`, `hc`, column chain `C`, if `C.StabZero` holds, i.e. if every stabilizer `C.stab 0 c` is a subsingleton, then for every `c`,

$$
C.wt\,0\,c=1.
$$

The proof converts `Subsingleton` and nonemptiness into `Nat.card (C.stab 0 c)=1`, then evaluates `wt`.

### D24. `Formalism.BasicNotions.factWtInt`

The theorem proves `FactWtInt`: for every `R`, finite `ι`, `hc`, column chain `C`, every `i` with `i≤R.m`, and every `c : C.cls i`, there exists `z : ℤ` such that

$$
(C.DGam:\mathbb C)\,C.wt\,i\,c=z.
$$

The proof uses `C.dvd_DGam i hi c` to write the stabilizer cardinal as a divisor of `DGam`, and then inverts this cardinal in `ℂ`, using positivity from `factWtPos`.

### D25. `Formalism.BasicNotions.bridge_KD_succ_holds`

The theorem proves `bridge_KD_succ`: for every `R`, finite `ι`, `hc`, column chain `C`, `j : ℕ`, and `φ : C.cls j → C.Y j → ℂ`,

$$
C.KD\,(j+1)\,φ=C.K\,j\,φ.
$$

The proof is by definitional unfolding of `KD`.

### D26. `Formalism.BasicNotions.bridge_thl_index_holds`

The theorem proves `bridge_thl_index`: for every `R`, finite `ι`, `hc`, column chain `C`, `φ : C.cls 0 → C.Y 0 → ℂ`, and `i : ℕ`,

$$
\operatorname{chainOpM}(C.wt,C.Kmap,i+1)\,φ
=
C.K\,i\,(\operatorname{chainOpM}(C.wt,C.Kmap,i)\,φ).
$$

The proof is by definitional unfolding of `chainOpM`.

### D27. `Formalism.BasicNotions.factSDivSharp`

The theorem proves `FactSDivSharp`: for every `R`, finite `ι`, `hc`, column chain `C`, `i<R.m`, and `τ`,

$$
((C.sDiv\,i\,τ-C.sSharp\,i\,τ:\mathbb Z):\mathbb Q)=\frac{R.t+1}{2}.
$$

The proof rewrites both entries using `C.sDiv_eq` and `C.sSharp_eq` and applies `factSShift` at `i+1`.

### D28. `Formalism.BasicNotions.factEInt`

The theorem proves `FactEInt`: for every `R`, finite `ι`, `hc`, column chain `C`, `j : Fin R.m`, and `τ`,

$$
((hc\,τ).e\,j).den=1.
$$

The proof uses the integrality field `(hc τ).e_int j` to write the value as an integer.

### D29. `Formalism.BasicNotions.factDuLe`

The theorem proves `FactDuLe`: for every `R`, finite `ι`, `hc`, column chain `C`, and `A : ColumnsAtT R C`,

$$
A.du\le \operatorname{finrank}_{\mathbb C}(A.Mu0).
$$

The proof uses that `A.Mram = A.Mu0 ⊓ ⋂ ker(Nm v)` is a submodule of `A.Mu0`, so the inclusion is injective, and applies the finite-dimensional rank inequality for injective linear maps.

### D30. `Formalism.BasicNotions.factGaussRam`

The theorem proves `FactGaussRam`: for every `R`, finite `ι`, `hc`, column chain `C`, `A : ColumnsAtT R C`, `v : A.vT`, and `x : C.cls 0 → C.Y 0 → ℂ`, if `A.Nm v x = 0`, then

$$
\operatorname{gaussOp}(A.psiT\,v)(A.rhoT\,v)
\bigl(\operatorname{gaussOpDual}(A.psiT\,v)(A.rhoT\,v)\,x\bigr)
=
(\operatorname{Fintype.card}(A.Fv\,v):\mathbb C)\,x.
$$

The proof applies the final Gauss operator theorem `final_gaussOp` with the nonzero additive character `A.psiT v`, after rewriting the hypothesis `A.Nm v x=0` as the required sum condition.

### D31. `Formalism.BasicNotions.bridge_autL_not_column_holds`

The theorem proves `bridge_autL_not_column`: for every field `K` with number field and star structures, every vector space `V` over `K` with compatible `𝓞 K`-module structure and scalar tower, every Hermitian form `h : V →ₗ⋆[K] V →ₗ[K] K`, and every `𝓞 K`-submodule `L`, the linear equivalence `-1` on `V` belongs to `autL h L`. The proof checks that `-1` preserves `h` because two minus signs cancel, and maps `L` to itself because `L` is closed under negation.

### D32. `Formalism.BasicNotions.Rows.factKaBlocks`

The theorem proves `FactKaBlocks`: for every `R : Ranks` and every `j` with `1≤j≤R.m`,

$$
(R.sigW\,j).1=(R.k-1)+j\quad\text{and}\quad (R.sigW\,j).2=R.m-j.
$$

The proof uses `R.k≥5`, unfolds `sigW`, and finishes by arithmetic.

### D33. `Formalism.BasicNotions.Rows.factShimRange`

The theorem proves `FactShimRange`: for every `R : Ranks` and every `j` with `1≤j` and `j≤R.m-1`,

$$
1\le (R.sigW\,j).1\quad\text{and}\quad (R.sigW\,j).1<R.r.
$$

The proof uses `R.k≥5` and `2≤R.m`, unfolds `sigW` and `r`, and finishes by arithmetic.

### D34. `Formalism.BasicNotions.Rows.factBuDetermined`

The theorem proves `FactBuDetermined`: for every `R` and `D : Data R`, if `BuDef D` holds and every element of `D.EE` is in the image of `D.iota D.mu0` restricted to `D.V0 D.mu0`, then any function `B'` with

$$
D.perCol\,u\,D.mu0\,φ\,F=B'\,u\,φ\,(D.iota\,D.mu0\,F)
$$

whenever `F∈D.V0 D.mu0` must equal `D.Bu`. The proof chooses, for each `x`, some `F` with `D.iota D.mu0 F=x`, then compares `B'` and `D.Bu` using the defining property of `BuDef`.

### D35. `Formalism.BasicNotions.Rows.factLamPNonneg`

The theorem proves `FactLamPNonneg`: for every `R` and `D : Data R`, if `LamPDef D` holds, then for every `μ`, `j` with `1≤j≤R.m`, and `σ`, if `D.isot j σ≠⊥`, then

$$
0\le D.lamP\,μ\,j\,σ.
$$

The proof takes a nonzero `x` in `D.isot j σ`. From `LamPDef`, it gets

$$
D.thetaP\,μ\,j(D.thetaT\,μ\,j\,x)=(D.lamP\,μ\,j\,σ)\bullet x.
$$

Pairing with `x` and using adjointness gives

$$
D.lamP\,μ\,j\,σ\cdot \|x\|^2=\|D.thetaT\,μ\,j\,x\|^2.
$$

Since `x≠0`, the left scalar is nonnegative.

### D36. `Formalism.BasicNotions.Rows.factDleDall`

The theorem proves `FactDleDall`: for every `R` and `D : Data R`, if `DelpNonneg D` holds, then

$$
D.Drows\le D.Dall.
$$

The proof uses `0≤D.delp`, the equality `(D.Drows:ℝ)=(1-D.delp)D.Dall`, and `0≤D.Dall`, then casts the resulting real inequality back to `ℕ`.

### D37. `Formalism.BasicNotions.Rows.factZeMu0`

The theorem proves `FactZeMu0`: for every `R`, `D : Data R`, and `u : D.Word`,

$$
D.zeC\,u\,D.mu0=1.
$$

The proof uses `D.rowsRest_wordColumnUnit_baseTuple : D.ze u D.mu0 = 1` and the fact that `zeC` applies the embedding and maps `1` to `1`.

### D38. `Formalism.BasicNotions.Rows.factAjConj`

The theorem proves `FactAjConj`: for every `R`, `D : Data R`, and `j,w`,

$$
D.Aj\,j(D.places.conj\,w)-D.Aj\,j\,w
=
D.jw\,(D.muAt\,w)\,j(D.places.conj\,w)
-
D.jw\,(D.muAt\,w)\,j\,w.
$$

The proof unfolds `Aj`, uses `D.muAt_conj` and `D.places.conj_conj`, and cancels the two equal `Ij` terms.

### D39. `Formalism.BasicNotions.rankBound_monotone_in_dimension`

The theorem proves `RankBoundMonotoneInDimension`: for real `a,q,η` and natural `D,Dall`, if

$$
0<D,\quad D\le Dall,\quad 0\le η,\quad a\le \frac{(1+η)q^2}{Dall},
$$

then

$$
a\le \frac{(1+η)q^2}{D}.
$$

The proof notes the numerator `(1+η)q^2` is nonnegative and uses that decreasing the positive denominator from `Dall` to `D` increases the quotient.

### D40. `Formalism.BasicNotions.factNc`

The theorem proves `FactNc`: for every `R`, real `x,ε`, and natural `T2card`, if `0<x`, then

$$
\operatorname{budgetNc}R\,x\,ε\,T2card
=
\frac{(T2card:\mathbb R)\,R.k\,(\operatorname{bSize}x\,ε)\,x^{2ε}}{(R.n:\mathbb R)^2}.
$$

The proof expands `budgetNc` and `rankBudget`, uses positivity of `x` to rewrite `x^{-ε}`, splits `x^{2ε}=x^εx^ε`, and simplifies.

### D41. `Formalism.BasicNotions.bridge_ccb_unit_holds`

The theorem proves `bridge_ccb_unit`: for a Dedekind domain `R`, fraction field `L`, height-one prime `w`, and `x≠0`,

$$
w.valuation_L(x)=1\iff vAdd_w(x)=0.
$$

The proof uses `vAdd_w(x)=-\log(w.valuation_L(x))`, the nonzero valuation of a nonzero element, and the identities `log 1=0` and `exp(log y)=y`.

### D42. `Formalism.BasicNotions.bridge_ccb_integral_holds`

The theorem proves `bridge_ccb_integral`: for a Dedekind domain `R`, fraction field `L`, height-one prime `w`, and `x`,

$$
w.valuation_L(x)\le 1\iff 0\le vAdd_w(x).
$$

The proof rewrites `vAdd_w(x)=-\log(w.valuation_L(x))`; it treats the zero valuation separately and otherwise uses monotonicity of `exp` and `log`.

### D43. `Formalism.BasicNotions.bridge_ccb_dual_holds`

The theorem proves `bridge_ccb_dual`: for a number field `K`, `K`-vector spaces `V,W` with compatible `𝓞 K`-module structures, submodules `A≤V`, `N≤W`, and a `K`-linear map `B : W → Dual_K V`, the following are equivalent:
- there exists an `𝓞 K`-linear map `β : N → Dual_{𝓞 K}(A)` such that for all `φ∈N`, `F∈A`,
  

$$
\operatorname{algebraMap}(β(φ)(F))=B(φ)(F);
$$

- the image of `N` under `B`, restricted to `𝓞 K`-scalars, lies in the dual lattice `dualLat A`.
The forward direction is immediate from the displayed formula. For the reverse direction, injectivity of `𝓞 K → K` lets one define `β` by choosing the unique integral value and checking linearity.

### D44. `Formalism.BasicNotions.factNatW`

The theorem proves `FactNatW`: for every `N` and `lam : DomWeight N`,

$$
\operatorname{Antitone}(\operatorname{natW}\lambda)
$$

and for every `i`,

$$
((\operatorname{natW}\lambda\,i:\mathbb N):\mathbb Z)+\operatorname{detShift}\lambda=\lambda.w\,i,
$$

and for every `h:0<N`,

$$
\operatorname{natW}\lambda\,\langle N-1,h\rangle=0.
$$

The proof first shows `detShift≤λ.w i` for every `i` because `λ` is antitone. Then `natW` is antitone by monotonicity of truncated subtraction. The reconstruction identity follows from nonnegativity. The last value is `0` because the last entry equals `detShift`.

### D45. `Formalism.BasicNotions.bridge_hc_rho_holds`

The theorem proves `bridge_hc_rho`: for every `N` and `hc : Fin N → ℚ`, if `hc` is strictly antitone and `IsIntegralHC hc` holds, then there exists `lam : DomWeight N` such that for every `i`,

$$
(\lambda.w\,i:\mathbb Q)=\operatorname{hcToWeightQ}(hc)\,i.
$$

The proof chooses the integer representative `z i` of `hcToWeightQ hc i` supplied by integrality. Strict antitonicity of `hc` implies adjacent integer values differ by at most `0`, so the integer sequence is antitone. This gives the `DomWeight` structure.

### D46. `Formalism.BasicNotions.bridge_hD_holds`

The theorem proves `Spaces.bridge_hD`: for every `E` with the stated field, number field, and star structures, every `S : HSpace E`, and every `x,y : S.V`,

$$
S.hD\,x\,y=\operatorname{star}(S.hT\,x\,y).
$$

The proof unfolds `hD`, applies symmetry of `hT` to rewrite `hT y x` as `hT x y` up to star, and uses the definition.

### D47. `Formalism.BasicNotions.bridge_sigRank_holds`

The theorem proves `Spaces.bridge_sigRank`: for every `S : HSpace E`, if `S.SigOK`, then for every `τ : E →+* ℂ`,

$$
(S.sig\,τ).1+(S.sig\,τ).2=S.rank.
$$

The proof extracts from `S.SigOK τ` an equivalence to a standard form of size `p+q`; comparing cardinalities gives the equality.

### D48. `Formalism.BasicNotions.factSigYD`

For every `R : Ranks`, the theorem proves `FactSigYD R`, i.e.

$$
\operatorname{sigYD}R\,0=R.sigY0
$$

and

$$
\operatorname{sigYD}R\,R.m=(R.rankY\,R.m,0).
$$

The proof uses `R.m_even` and `2≤R.m`, unfolds `sigYD`, `sigY0`, `rankY`, `rS`, and `r`, and checks both coordinates by arithmetic.

### D49. `Formalism.BasicNotions.factWmPosDef`

For every `R : Ranks`, fields `F,E` as in the setting with `[Algebra F E]`, the theorem proves `FactWmPosDef R F E`: for every `S : Spaces R F E`, the space `S.W R.m` is positive definite, i.e. for every `τ`,

$$
(S.W\,R.m).sig\,τ=((S.W\,R.m).rank,0).
$$

The proof uses `S.W_sigval R.m` and `S.W_rank R.m`, and evaluates `sigW R.m` as `(R.r,0)`.

### D50. `Formalism.BasicNotions.bridge_cols_conj_holds`

The theorem proves `bridge_cols_conj`: for every `D : D7` and every word `u`, there exists a finite-dimensional complex submodule `S` of `(D.mem u).C.cls 0 → (D.mem u).C.Y 0 → ℂ` such that

$$
(S:\text{Set})=\operatorname{colsS}D\,u
$$

and

$$
\operatorname{finrank}_{\mathbb C}S=\operatorname{duS}D\,u.
$$

The proof takes `S=(D.mem u).A.Mu0`, with its finite-dimensionality instance, and observes that both equalities are true by definition.

### D51. `Formalism.BasicNotions.factSigYDceil`

The theorem proves `FactSigYDceil`: for every `R : Ranks` and `j : ℕ` with `j<R.m`,

$$
(\operatorname{sigYD}R\,j).2=\frac{R.m-1-j+1}{2}
$$

and

$$
(\operatorname{sigYD}R\,j).1+(\operatorname{sigYD}R\,j).2=R.rankY\,j.
$$

The proof uses `R.k≥5`, unfolds `sigYD` and `rankY`, and checks both assertions by arithmetic.

### D52. `Formalism.BasicNotions.factBuUnique`

The theorem proves `FactBuUnique`: for every `D : D7`, if `Rows.BuDef D.what₂` holds and every element of `D.what₂.EE` is in the image of `D.iota0` from `D.what₂.V0 D.what₂.mu0`, then any `B'` satisfying

$$
D.what₂.perCol\,u\,D.what₂.mu0\,φ\,F
=
B'\,u\,φ\,(D.iota0\,F)
$$

for `F∈D.what₂.V0 D.what₂.mu0` must equal `D.what₂.Bu`. The proof applies `Rows.factBuDetermined` to `D.what₂`.

### D53. `Formalism.BasicNotions.factPsiCardViaTau`

The theorem proves `FactPsiCardViaTau`: for every `D : D7`,

$$
\operatorname{Nat.card}(D.R.Psi)=D.R.f.
$$

The proof uses the equivalence `D.eTau : D.what₂.Tau ≃ D.R.Psi` and the cardinality field `D.what₂.card_Tau`.

### D54. `Formalism.BasicNotions.anisotropicLine_indep_of_member`

The theorem proves `AnisotropicLineIndepOfMember`: for every `D : D7` and every word `u`, there exists `c : D.host.E` such that

$$
c\ne0,\qquad c\cdot D.host.conj(c)\cdot ((D.mem\,u).A.T:D.host.E)
=
((D.mem\,D.u₀).A.T:D.host.E).
$$

The proof takes `c=D.cOf u` and uses `D.cOf_ne u` and `D.cOf_eq u`.

### D55. `Formalism.BasicNotions.factUnitRuleAgree`

The theorem proves `FactUnitRuleAgree`: for every `D : D7`, `w : D.what₂.places.Pl`, and `x : ℚ`,

$$
\bigl((\operatorname{Rows.unitRule}D.what₂.places\,w\,x:\mathbb Q):\mathbb R\bigr)
=
\operatorname{unitRule}D.what₂.LL\,(D.plEq\,w)\,(x:\mathbb R).
$$

The proof unfolds both unit rules, rewrites the ramification index using `D.ram_eq`, and finishes by arithmetic.

### D56. `Formalism.BasicNotions.orderOf_unit_class_eq_two_pow`

For every `e : ℕ`,

$$
\operatorname{orderOf}(\operatorname{hcl}e(\operatorname{u5}(e+2)))=2^e
$$

in `HGrp e`. The proof extracts this statement from the `HostGroup` component of `Formalism.FrobeniusOrbits.Final.host_field`.

### D57. `Formalism.BasicNotions.card_HGrp`

For every `e : ℕ`,

$$
\operatorname{Nat.card}(\operatorname{HGrp}e)=2^e.
$$

The proof extracts this statement from the `HostGroup` component of `Formalism.FrobeniusOrbits.Final.host_field`.

### D58. `Formalism.BasicNotions.iotaH_add`

For every `e : ℕ` and every `i,j : ZMod (2^e)`,

$$
\operatorname{iotaH}e(i+j)=\operatorname{iotaH}e(i)\operatorname{iotaH}e(j).
$$

The proof unfolds `iotaH`, uses `pow_add`, `ZMod.val_add`, and reduces exponents modulo the known order `2^e` using `orderOf_unit_class_eq_two_pow`.

### D59. `Formalism.BasicNotions.iotaH_zero`

For every `e : ℕ`,

$$
\operatorname{iotaH}e\,0=1.
$$

The proof unfolds `iotaH`; the value of `0` is `0`, and the zeroth power is `1`.

### D60. `Formalism.BasicNotions.iotaH_one`

For every `e : ℕ`,

$$
\operatorname{iotaH}e\,1=\operatorname{hcl}e(\operatorname{u5}(e+2)).
$$

The proof unfolds `iotaH`, uses `ZMod.val_one_eq_one_mod`, and reduces the first power modulo the order `2^e`.

### D61. `Formalism.BasicNotions.iotaH_bijective`

For every `e : ℕ`, the map `iotaH e : ZMod (2^e) → HGrp e` is bijective. The proof shows injectivity using `pow_inj_mod` and `orderOf_unit_class_eq_two_pow`, then obtains surjectivity by comparing finite cardinalities, using `card_HGrp` and `Nat.card_zmod`.

### D62. `Formalism.BasicNotions.factIota`

The theorem proves `FactIota`: for every `e`,

$$
\operatorname{Bijective}(\operatorname{iotaH}e)
$$

and for all `i,j`,

$$
\operatorname{iotaH}e(i+j)=\operatorname{iotaH}e(i)\operatorname{iotaH}e(j),
$$

and

$$
\operatorname{iotaH}e\,1=\operatorname{hcl}e(\operatorname{u5}(e+2)).
$$

The proof combines `iotaH_bijective`, `iotaH_add`, and `iotaH_one`.

### D63. `Formalism.BasicNotions.bridge_iota_holds`

The theorem proves `bridge_iota`: for every `e`, every group isomorphism

$$
\iota : \operatorname{Multiplicative}(ZMod(2^e))\simeq \operatorname{HGrp}e,
$$

if `ι(ofAdd 1)=hcl e (u5(e+2))`, then for every `i : ZMod(2^e)`,

$$
\iota(\operatorname{ofAdd}i)=\operatorname{iotaH}e\,i.
$$

The proof writes `i` as `i.val` times `ofAdd 1`, uses multiplicativity of `ι`, the hypothesis at `1`, and the definition of `iotaH`.

### D64. `Formalism.BasicNotions.iotaHInv_iotaH`

For every `e : ℕ` and `i : ZMod (2^e)`,

$$
\operatorname{iotaHInv}e(\operatorname{iotaH}e\,i)=i.
$$

The proof uses that `iotaHInv` is defined by `Function.invFun` and `iotaH_bijective` gives a left inverse.

### D65. `Formalism.BasicNotions.iotaH_iotaHInv`

For every `e : ℕ` and `h : HGrp e`,

$$
\operatorname{iotaH}e(\operatorname{iotaHInv}e\,h)=h.
$$

The proof uses `Function.invFun` and the surjectivity part of `iotaH_bijective`.

### D66. `Formalism.BasicNotions.bridge_star_holds`

The theorem proves `bridge_star`: for every `R : Ranks`, every `H : Host R`, and every `x : H.E`, the star operation induced by `H.cmStar` satisfies

$$
\operatorname{star}x=H.conj\,x.
$$

The proof applies injectivity of `H.φ₀`, uses the compatibility of complex conjugation with the CM involution, and rewrites with `H.conjE_apply`.

### D67. `Formalism.BasicNotions.factCardPsi`

The theorem proves `FactCardPsi`: for every `R : Ranks` and `H : Host R`,

$$
\operatorname{Nat.card}(R.Psi)=R.f
$$

and

$$
H.cmType.ncard=R.f.
$$

The proof uses `R.natCard_Psi` and the cardinality statement in `H.der.cmType`.

### D68. `Formalism.BasicNotions.factEmb`

The theorem proves `FactEmb`: for every `R : Ranks` and `H : Host R`, the embedding map `H.emb` is bijective, and for every `g : R.GG`,

$$
H.emb\,g\in H.cmType\iff g\in R.Psi.
$$

The proof obtains bijectivity from `H.hostEmb H.φ₀` composed with `H.gal.symm`, and obtains the membership equivalence from the CM-type characterization in `H.der.cmType`.

### D69. `Formalism.BasicNotions.factPlaces`

The theorem proves `FactPlaces`: for every frame `φ`,

$$
\forall g:\phi.GG,\quad g\in\phi.Psi\iff
(\exists t,\ g=\phi.tau1\,t)\ \vee\ (\exists t,\ g=\phi.tau2\,t),
$$

and for all `t,t' : φ.A`,

$$
\phi.tau1\,t\ne\phi.tau2\,t'.
$$

The proof uses `φ.mem_Psi_iff_tau` and `φ.ramifiedTau1_ne_ramifiedTau2`.

### D70. `Formalism.BasicNotions.factTopsThick`

The theorem proves `FactTopsThick`: for every `R : Ranks` and `H : Host R`,

$$
\forall g\in H.topPlaces,\ g\in R.Psi,
$$

$$
\forall g\in H.thickPlaces,\ g\in R.Psi,
$$

$$
\operatorname{Disjoint}(H.topPlaces,H.thickPlaces),
$$

and

$$
H.topPlaces.card=H.TT.card,\qquad
H.thickPlaces.card=H.T2.card.
$$

The proof shows membership in `Psi` for the two images using `tau1_mem_Psi` and `doubling_mem_character_set`. Disjointness follows from `ramifiedTau1_ne_ramifiedTau2`. The cardinalities follow from injectivity of `tau1` and from injectivity of `dig` on the relevant range, using `dig_inj`.

### D71. `Formalism.BasicNotions.factRd`

The theorem proves `FactRd`: for every `R : Ranks` and `H : Host R`,

$$
2^{R.e+1-2^{-R.e}}\sqrt{H.d}\le H.rdE,
$$

$$
H.rdE\le \frac{H.QS}{2}\sqrt{H.q\,H.d},
$$

and

$$
(2R.f:\mathbb R)\le H.rdE^2.
$$

The proof uses `H.der.rd_ge`, `H.der.rd_le`, and `H.der.rd_sq_ge`; the last inequality is rewritten using `2R.f=4R.ord`.

### D72. `Formalism.BasicNotions.factMMUnimodular`

The theorem proves `FactMMUnimodular`: for every `R : Ranks`, `H : Host R`, and `x : H.E`,

$$
x\in H.AA0\iff
\forall y\in H.AA0,\quad
\operatorname{trace}_{H.E/H.K}(x\cdot H.conj\,y)
\in \operatorname{range}(\operatorname{algebraMap}(\mathfrak o_{H.K},H.K)).
$$

The proof applies the unimodularity field `H.der.unimodular` to the ideal `H.𝔟`, using `H.𝔟_spec`.

### D73. `Formalism.BasicNotions.factClassFrob`

The theorem proves `FactClassFrob`: for every `R : Ranks`, `H : Host R`, every prime `p` not dividing `H.condN`, every prime `P` over `p`, and every arithmetic Frobenius `σ` at `P`,

$$
(H.cls\,p=\operatorname{splitK}\iff (H.galE\,σ).1=1\ \vee\ (H.galE\,σ).1=(-1,1)),
$$

$$
(H.cls\,p=\operatorname{signal}\iff (H.galE\,σ).1=(1,-1)),
$$

and

$$
(H.cls\,p=\operatorname{inertClass}\iff (H.galE\,σ).1=c0).
$$

The proof uses `H.hostClasses`, the fact that `p∉H.small`, `p≠H.q`, `p≠H.d` from `p∤H.condN`, and case analysis on the two Jacobi symbols.

### D74. `Formalism.BasicNotions.factFrobGeom`

The theorem proves `FactFrobGeom`: for every `R : Ranks`, `H : Host R`, and `σ : H.E ≃ₐ[ℚ] H.E`,

$$
H.galE(σ^{-1})=(H.galE\,σ)^{-1}
$$

and

$$
R.iotaInv((H.galE\,σ^{-1}).2)
=
-R.iotaInv((H.galE\,σ).2).
$$

The first identity is multiplicativity for inverses. The second computes the second component of the inverse in the product group and uses that `iotaInv` converts to the additive group.

### D75. `Formalism.BasicNotions.hT_expand`

For every `S : HSpace E` and `x,y : S.V`,

$$
S.hT\,x\,y
=
\sum_a\sum_b \operatorname{star}(S.frame.repr\,x\,a)\,
S.gram\,a\,b\,
S.frame.repr\,y\,b.
$$

The proof expands `y` in the basis, uses linearity in the second argument, then expands `x` in the basis and uses conjugate-linearity in the first argument.

### D76. `Formalism.BasicNotions.gram_family`

For every `S : HSpace E`, finite type `ι`, and `w : ι → S.V`,

$$
\bigl(S.hT(w_i,w_j)\bigr)_{i,j}
=
\bigl(S.frame.repr(w_i,a)\bigr)_{a,i}^{\mathsf H}
\,S.gram\,
\bigl(S.frame.repr(w_i,a)\bigr)_{a,i}.
$$

The proof checks entries using `hT_expand` and commutes the two finite sums.

### D77. `Formalism.BasicNotions.map_family`

For every `S : HSpace E`, `τ : E →+* ℂ`, and `w : ι → S.V`, if

$$
\forall a,\quad τ(\operatorname{star}a)=\overline{τ(a)},
$$

then applying `τ` entrywise to the matrix `(S.hT(w_i,w_j))` gives

$$
((S.frame.repr(w_i,a))_{a,i}\text{ mapped by }τ)^{\mathsf H}
\,
(S.gram\text{ mapped by }τ)
\,
((S.frame.repr(w_i,a))_{a,i}\text{ mapped by }τ).
$$

The proof applies `gram_family` and uses the conjugation compatibility to commute `τ` with conjugate transpose.

### D78. `Formalism.BasicNotions.sig_family`

For every `S : HSpace E`, `τ : E →+* ℂ`, `w : ι → S.V`, and natural numbers `p,q,p',q'`, if

$$
\operatorname{HasSignature}\bigl((S.hT(w_i,w_j))_{i,j}\text{ mapped by }τ\bigr)\,p\,q
$$

and

$$
\operatorname{HasSignature}(S.gram\text{ mapped by }τ)\,p'\,q',
$$

then

$$
p+q'\le S.rank
\quad\text{and}\quad
p'+q\le S.rank.
$$

The proof uses `map_family` to rewrite the first signature condition, then applies the dimension inequality `sig_dim` twice.

### D79. `Formalism.BasicNotions.sig_sum`

For every `S : HSpace E`, if `S.SigOK` holds, then for every `τ : E →+* ℂ`,

$$
(S.sig\,τ).1+(S.sig\,τ).2=S.rank.
$$

The proof applies `bridge_sigRank_holds` to `S` and `S.SigOK`.

### D80. `Formalism.BasicNotions.baseSpace_posDef`

For every `R : Ranks`, fields `F,E` as in the setting, the theorem proves `BaseSpacePosDef R F E`: for every `S : Spaces R F E`, the space `S.X 0` is positive definite, i.e. for every `τ`,

$$
(S.X\,0).sig\,τ=((S.X\,0).rank,0).
$$

The proof assumes the opposite definite signature and derives a contradiction. It uses that `X 0` is isometric to `Y 0`, the signature of `Y 0` from `baseSpace_signature_eq`, `sig_family`, and the rank inequalities `rS_two`, `r_eq`, and `m_add_three_le_k`.

### D81. `Formalism.BasicNotions.factXmDef`

For every `R : Ranks`, fields `F,E` as in the setting, the theorem proves `FactXmDef R F E`: for every `S : Spaces R F E`,

$$
S.X'.IsDefinite,
$$

$$
(S.Y\,R.m).IsDefinite,
$$

and for every `τ`,

$$
(S.X\,R.m).sig\,τ=(R.N\,R.m,0)
\iff
S.X'.sig\,τ=(R.rankX',0).
$$

The proof uses the isometries `S.iX'` and `S.eYm`, the signature formula `sig_sum`, `factXm`, and `sig_family` to transfer definiteness between `X R.m`, `X'`, and `Y R.m`.

### D82. `Formalism.BasicNotions.factVSig`

For every `R : Ranks`, fields `F,E` as in the setting, the theorem proves `FactVSig R F E`: for every `S : Spaces R F E`, every `j` with `1≤j≤R.m`, and every `τ`,

$$
(S.V\,j).sig\,τ
=
\begin{cases}
(0,R.nV), & S.Vneg\,j\ \text{is true},\\
(R.nV,0), & S.Vneg\,j\ \text{is false}.
\end{cases}
$$

The proof uses the orthogonal basis from `S.V_std`. If `Vneg j` is true, the form is negative definite and `stdform_sig_neg_one` gives signature `(0,R.nV)`; otherwise the form is positive definite and `stdform_sig_one` gives `(R.nV,0)`. The signature is then transferred using `sig_family` and `S.V_sig`.

### D83. `Formalism.BasicNotions.Rows.factQZ`

The theorem proves `FactQZ`: for every `R : Ranks`, `D : Data R`, and `μ`, if

$$
\operatorname{range}(D.thetaUp\,\mu)\le D.V0\,\mu,
$$

then

$$
D.Qsp\,\mu=\operatorname{range}(D.thetaUp\,\mu).
$$

The proof shows that the orthogonal complement of `range(thetaUp μ)` is `ker(iota μ)`, hence `range(thetaUp μ)=(ker(iota μ))^⊥`. Then `Qsp μ = V0 μ ⊓ (Usp μ)^⊥`, where `Usp μ = V0 μ ⊓ ker(iota μ)`. Under the given inclusion, both sides are shown to coincide by decomposing an arbitrary element into a part in `ker(iota μ)` and a part in its orthogonal complement.

### D84. `Formalism.BasicNotions.factLpF`

The theorem proves `FactLpF`: for every `l,d : ℕ` with `[NeZero d]`, every `Ds : ZMod d → ℝ`, if `2≤l` and `Ds s≥0` for all `s`, then

$$
0\le \operatorname{lpF}l\,d\,Ds
$$

and

$$
\operatorname{lpF}l\,d\,Ds\le
\frac{l}{l^2-1}\sum_s Ds\,s.
$$

The proof first shows every feasible `y` is bounded above by the displayed coefficient times the sum of `Ds`. It uses the constraints, the odd-exponent vanishing condition, and the inequality `l≤l^i` for odd `i`. Then it observes that `0` is feasible, so the feasible set is nonempty and bounded above. The definition `lpF = coefficient*sum Ds - sSup(feasible)` then gives both inequalities.

### D85. `Formalism.BasicNotions.detPow_mul`

For every commutative ring `R`, `N : ℕ`, `g,h : GL (Fin N) R`, and `c : ℤ`,

$$
\operatorname{detPow}R\,N\,(g h)\,c
=
\operatorname{detPow}R\,N\,g\,c\,
\operatorname{detPow}R\,N\,h\,c.
$$

The proof uses multiplicativity of the determinant and additivity of integer powers.

### D86. `Formalism.BasicNotions.rowAct_tr_eq`

For every commutative ring `R`, `N`, `g : GL (Fin N) R`, and `f`,

$$
\operatorname{rowAct}R\,(\text{the transpose of }g)\,f
=
\operatorname{dwAct}R\,N\,N\,(\operatorname{inside₂}R\,N\,g)\,f.
$$

The proof is by definitional unfolding of `dwAct` and `inside₂`.

### D87. `Formalism.BasicNotions.invTr_mul`

For every commutative ring `R`, `N`, and `g,h : GL (Fin N) R`,

$$
\operatorname{inside₂}R\,N\,(g h)
=
\operatorname{inside₂}R\,N\,g\,
\operatorname{inside₂}R\,N\,h.
$$

The proof unfolds `inside₂` and uses `(g h)^{-1}=h^{-1}g^{-1}` and multiplicativity of transpose.

### D88. `Formalism.BasicNotions.bridge_round_square_holds`

The theorem proves `bridge_round_square`: for every commutative ring `R`, `N`, `lam : DomWeight N`, `g : GL (Fin N) R`, and `f`,

$$
\operatorname{roundAct}R\,N\,lam\,g\,f
=
\operatorname{sqAct}R\,N\,lam\,(\operatorname{inside₂}R\,N\,g)\,f.
$$

The proof unfolds both actions. It uses `inside₂(inside₂ g)=g`, the determinant identity `det(inside₂ g)=det(g)^{-1}`, and `rowAct_tr_eq`.

### D89. `Formalism.BasicNotions.factSqActMul`

The theorem proves `FactSqActMul`: for every commutative ring `R`, `N`, `lam`, `g,h : GL (Fin N) R`, and `f`,

$$
\operatorname{sqAct}R\,N\,lam\,(g h)\,f
=
\operatorname{sqAct}R\,N\,lam\,g\,
(\operatorname{sqAct}R\,N\,lam\,h\,f),
$$

and

$$
\operatorname{roundAct}R\,N\,lam\,(g h)\,f
=
\operatorname{roundAct}R\,N\,lam\,g\,
(\operatorname{roundAct}R\,N\,lam\,h\,f).
$$

The proof uses the row-action composition law `DwActMul`, together with `detPow_mul` and `invTr_mul`.

### D90. `Formalism.BasicNotions.factSqStable`

The theorem proves `FactSqStable`: for every commutative ring `R`, `N`, `lam`, and `g : GL (Fin N) R`,

$$
\forall f\in \operatorname{nablaSq}R\,N\,lam,\quad
\operatorname{sqAct}R\,N\,lam\,g\,f\in \operatorname{nablaSq}R\,N\,lam,
$$

and

$$
\forall f\in \operatorname{delSq}R\,N\,lam,\quad
\operatorname{sqAct}R\,N\,lam\,g\,f\in \operatorname{delSq}R\,N\,lam.
$$

The proof uses `dualWeylRowStable` for the nabla square and `WeylGLStable` for the Weyl square, after rewriting the latter action with `rowAct_tr_eq`.

### D91. `Formalism.BasicNotions.bridge_normFock_extremal_holds`

The theorem proves `bridge_normFock_extremal`: for every `N` and `lam : DomWeight N`,

$$
\operatorname{normFock}\lambda\,(\operatorname{extremal}\mathbb C\,N\,\lambda)\,
(\operatorname{extremal}\mathbb C\,N\,\lambda)=1.
$$

The proof unfolds `normFock`, uses `hwNe` to see the extremal vector is nonzero, and `fockPos` to see its Fock norm is nonzero; hence the quotient is `1`.

### D92. `Formalism.BasicNotions.fockF_smul`

For every type `σ`, complex scalars `a,b` with `a≠0`, and `f,g : MvPolynomial σ ℂ`,

$$
\operatorname{fockF}(a\bullet f)(b\bullet g)
=
a\,\overline b\,\operatorname{fockF}f\,g.
$$

The proof uses that scaling by a nonzero scalar preserves the support, then factors the scalar out of each summand.

### D93. `Formalism.BasicNotions.factNormFockUnitary`

The theorem proves `FactNormFockUnitary`: for every `N`, `lam : DomWeight N`, `g : GL (Fin N) ℂ`, if the matrix of `g` lies in the unitary group, then for every `f,h`,

$$
\operatorname{normFock}\lambda
(\operatorname{roundAct}\mathbb C\,N\,\lambda\,g\,f)
(\operatorname{roundAct}\mathbb C\,N\,\lambda\,g\,h)
=
\operatorname{normFock}\lambda\,f\,h.
$$

The proof uses `fockF_smul`, the unitarity of `det(g)` to cancel the determinant factor, `fockRowAdj`, and the inverse action composition from `DwActMul`.

### D94. `Formalism.BasicNotions.nPl_two_mul`

For every number field `K` that is totally complex,

$$
(\operatorname{nPl}K:\mathbb R)\cdot 2=\operatorname{finrank}_{\mathbb Q}K.
$$

The proof uses the standard formula `rank = real places + 2·complex places`; total complex means there are no real places, so the number of infinite places is half the rank.

### D95. `Formalism.BasicNotions.HLat.L_ne_bot`

For every `A : HLat K`, if `0<A.rank`, then

$$
A.L\ne\bot.
$$

The proof assumes `A.L=⊥`; then the `K`-span of `A.L` is zero, so `A.rank=0`, contradicting positivity.

### D96. `Formalism.BasicNotions.bridge_hn_mu_holds`

The theorem proves `bridge_hn_mu`: for every totally complex number field `K` and `A : HLat K`, if `A.Good` holds and `0<A.rank`, then

$$
A.mu=-\frac{A.lcv}{A.rank}.
$$

The proof uses `A.L_ne_bot`, the size–slope formula from `SizeMu`, the positivity of `A.rank`, `nPl_two_mul`, and the definitions of `mu`, `lcv`, and `size`.

### D97. `Formalism.BasicNotions.bridge_dual_mu_holds`

The theorem proves `bridge_dual_mu`: for every totally complex number field `K` and `A : HLat K`, if `A.Good` holds and `0<A.rank`, then

$$
A.muMinDual=-A.muMax.
$$

The proof uses `DualPl`, the size–slope formulas `SizeMu` for `A` and for the dual lattice, and injectivity of `Real.exp` to identify the logarithmic quantities.

### D98. `Formalism.BasicNotions.factHHcc`

The theorem proves `FactHHcc`: for every totally complex number field `K`, finite type `Words`, and `D : DivData K Words`, if `D.RR.Good` and `0<D.RR.rank`, then

$$
D.s-D.RR.muMinDual\le D.HH.
$$

The proof rewrites `D.RR.muMinDual` using `bridge_dual_mu_holds` and then uses the defining inequality `D.HH_ge`.

### D99. `Formalism.BasicNotions.span_prime_isMaximal`

For every number field `K`, prime `p`, the ideal

$$
\operatorname{Ideal.span}\{(p:\mathbb Z)\}
$$

is maximal in `ℤ`. The proof uses `Int.ideal_span_isMaximal_of_prime`.

### D100. `Formalism.BasicNotions.liesOver_of_mem`

For a number field `K`, prime `p`, height-one prime `w` of `𝓞 K`, if

$$
(p:\mathfrak o_K)\in w.asIdeal,
$$

then `w.asIdeal` lies over `Ideal.span{(p:ℤ)}`. The proof shows the prime `w.asIdeal.comap` contains the maximal ideal `span(p)`; by maximality and primality, they are equal.

### D101. `Formalism.BasicNotions.mem_of_liesOver`

For a number field `K`, prime `p`, and ideal `q` of `𝓞 K` lying over `Ideal.span{(p:ℤ)}`, one has

$$
(p:\mathfrak o_K)\in q.
$$

The proof uses `Ideal.LiesOver.over` to rewrite `span(p)` as `q.under ℤ`; the element `p` is in the span, hence in `q`.

### D102. `Formalism.BasicNotions.vAdd_prime`

For a number field `K`, prime `p`, height-one prime `w`, if `(p:\mathfrak o_K)∈w.asIdeal`, then

$$
\operatorname{vAdd}_w((p:\mathbb N):K)=(\operatorname{eWL}K\,w:\mathbb Z).
$$

The proof uses `liesOver_of_mem`, rewrites the ramification index as a multiplicity, evaluates the valuation on the algebra map, and applies the logarithm identity for `WithZero`.

### D103. `Formalism.BasicNotions.bridge_unit_rule_holds`

The theorem proves `bridge_unit_rule`: for every number field `K`, prime `l`, and height-one prime `w`, if `(l:\mathfrak o_K)∈w.asIdeal`, then

$$
\operatorname{vAdd}_w((l:\mathbb N):K)=(\operatorname{eWL}K\,w:\mathbb Z).
$$

The proof is exactly `vAdd_prime`.

### D104. `Formalism.BasicNotions.sum_e_f`

For a number field `K`, prime `p`, and a finite set `S` of height-one primes such that

$$
w\in S\iff (p:\mathfrak o_K)\in w.asIdeal,
$$

one has

$$
\sum_{w\in S}\operatorname{eWL}K\,w\cdot w.asIdeal.inertiaDeg\,\mathbb Z
=
\operatorname{finrank}_{\mathbb Q}K.
$$

The proof applies the standard formula

$$
\sum_{\mathfrak p\mid p}e_{\mathfrak p}f_{\mathfrak p}=[K:\mathbb Q]
$$

and identifies the primes over `p` with the elements of `S`.

### D105. `Formalism.BasicNotions.sum_lw_e`

With the same hypotheses as D104,

$$
\sum_{w\in S}\operatorname{lw}K\,w\cdot(\operatorname{eWL}K\,w:\mathbb R)
=
\log p.
$$

The proof rewrites each summand using the identity `absNorm(w.asIdeal)=p^{inertiaDeg}` and `lw = log(absNorm)/rank`, then applies D104.

### D106. `Formalism.BasicNotions.finite_places_over`

For every number field `K` and prime `p`, there exists a finite set `S` of height-one primes such that

$$
w\in S\iff (p:\mathfrak o_K)\in w.asIdeal.
$$

The proof uses finiteness of the prime factors of the nonzero ideal `span(p)`.

### D107. `Formalism.BasicNotions.factUnitNormalisation`

The theorem proves `FactUnitNormalisation`: for every number field `K` and prime `p`,

$$
\sum_{w\in \operatorname{HeightOneSpectrum}(\mathfrak o_K)}
\begin{cases}
2\,\operatorname{lw}K\,w\,(\operatorname{eWL}K\,w:\mathbb R),& (p:\mathfrak o_K)\in w.asIdeal,\\
0,&\text{otherwise},
\end{cases}
=
2\log p.
$$

The proof chooses a finite set `S` of places over `p` using `finite_places_over`, restricts the finsum to `S`, and applies `sum_lw_e`.

### D108. `Formalism.BasicNotions.resChar_mem`

For every `D : D7` and `w : D.what₂.places.Pl`,

$$
((D.what₂.places.resChar\,w:\mathbb N):\mathfrak o_{D.what₂.LL})
\in (D.plEq\,w).asIdeal.
$$

The proof uses `val_resChar` to compute `vAdd` of the residue characteristic as the positive ramification index. Hence its valuation is `<1`, and the valuation-below-one criterion places it in the ideal.

### D109. `Formalism.BasicNotions.factEtaMean`

The theorem proves `FactEtaMean`: for every `D : D7` with `IsGalois ℚ D.what₂.LL`, every prime `l`, and every finite set `S` of places such that

$$
w\in S\iff D.what₂.places.resChar\,w=l,
$$

one has

$$
\sum_{w\in S}
\operatorname{lw}D.what₂.LL\,(D.plEq\,w)\,
(D.what₂.places.ramIdx\,w:\mathbb R)
=
\log l.
$$

The proof first shows that `resChar w=l` is equivalent to `l∈(plEq w).asIdeal`. Then it applies `sum_lw_e` to the mapped finite set of height-one primes and uses `D.ram_eq` to identify ramification indices.

### D110. `Formalism.BasicNotions.rowAct_lpMinor`

For a commutative ring `R`, natural `N,s` with `s≤N`, a matrix `A : Matrix (Fin N) (Fin N) R` that is upper triangular (`A i j=0` whenever `i<j`) with all diagonal entries equal to `1`, and for the polynomial `lpMinor R s (s≤N) (s≤N)`, one has

$$
\operatorname{rowAct}R\,A\,(\operatorname{lpMinor}R\,s)=\operatorname{lpMinor}R\,s.
$$

The proof expresses the row action on the determinant through `mapMatrix`. The transformed matrix is the product of the lower-right `s×s` block of `A` and the original minor matrix. Since that block is upper triangular with diagonal entries `1`, its determinant is `1`.

### D111. `Formalism.BasicNotions.factSqHighestWeight`

The theorem proves `FactSqHighestWeight`: for every commutative ring `R`, `N`, and `lam : DomWeight N`,
1. for every `t : Fin N → Rˣ`,

$$
\operatorname{sqAct}R\,N\,\lambda\,(\operatorname{diagGL}R\,N\,t)
(\operatorname{extremal}R\,N\,\lambda)
=
\left(\prod_a (t_a)^{\lambda.w_a}\right)\bullet
\operatorname{extremal}R\,N\,\lambda;
$$

2. for every `g : GL (Fin N) R` whose matrix is upper triangular and whose diagonal entries are all `1`,

$$
\operatorname{sqAct}R\,N\,\lambda\,g
(\operatorname{extremal}R\,N\,\lambda)
=
\operatorname{extremal}R\,N\,\lambda.
$$

For the first part, the proof uses `hwRowWeight`, `rowActDiagWeight`, computes the determinant of `diagGL` as the product of the `t a`, and rewrites the product using `factNatW`. For the second part, the determinant of a unipotent upper triangular matrix is `1`, so no scalar remains; then `rowAct_lpMinor` shows every factor of the extremal polynomial is fixed.

### D112. `Formalism.BasicNotions.factDelDualNabla_of`

Given `h : WeylEqDualNabla`, the theorem proves `FactDelDualNabla`: for every `N`, `lam : DomWeight N`, and

$$
f : MvPolynomial(Fin N \times Fin N)\,\mathbb Q,
$$

if `f∈nablaSq ℚ N lam`, then

$$
\Bigl(\forall g\in nablaSq\,\mathbb Z\,N\,\lambda,\
\exists z:\mathbb Z,\
\operatorname{normFockQ}\lambda\,f\,(\operatorname{map}(\mathbb Z\to\mathbb Q)\,g)=z\Bigr)
$$

is equivalent to

$$
\exists f_0\in delSq\,\mathbb Z\,N\,\lambda,\quad
\operatorname{map}(\mathbb Z\to\mathbb Q)\,f_0=f.
$$

The proof uses `factNatW` to get antitonicity of `lam.natW`, applies `h` to identify the integer Weyl space with the dual of the integer nabla space after scalar extension to `ℚ`, and then translates the integrality condition into membership in the image of the integer `delSq`. The denominator in `normFockQ` is nonzero by `hwNe` and `fockQPos`.

### D113. `Formalism.BasicNotions.DiffKPrincipal`

This defines the proposition `DiffKPrincipal`: for every `R : Ranks` and `H : Host R`, the fractional ideal of `𝓞 H.E` obtained by extending

$$
\operatorname{differentIdeal}_{\mathbb Z}(\mathfrak o_{H.K})
$$

along `𝓞 H.K → 𝓞 H.E` is equal to the principal fractional ideal generated by `H.sqrtMinusD`:

$$
\bigl(\operatorname{differentIdeal}_{\mathbb Z}(\mathfrak o_{H.K})
\text{ extended to }\mathfrak o_{H.E}\bigr)
=
\operatorname{spanSingleton}(\operatorname{nonZeroDivisors}(\mathfrak o_{H.E}))(H.sqrtMinusD).
$$

### D114. `Formalism.BasicNotions.CcNorm`

This defines the proposition `CcNorm`: for every `R : Ranks` and `H : Host R`, the product of the fractional ideal `H.ccE` and its conjugate `H.conj • H.ccE` is the principal fractional ideal generated by the absolute norm of `H.ccK`:

$$
(H.ccE)\cdot(H.conj\bullet H.ccE)
=
\operatorname{spanSingleton}(\operatorname{nonZeroDivisors}(\mathfrak o_{H.E}))
\bigl((\operatorname{Ideal.absNorm}H.ccK:\mathbb N):H.E\bigr).
$$

### D115. `Formalism.BasicNotions.factPrincipalDatum_of`

Assuming `DiffKPrincipal` and `CcNorm`, the theorem proves `FactPrincipalDatum`: for every `R : Ranks` and `H : Host R`,

$$
\operatorname{spanSingleton}(\operatorname{nonZeroDivisors}(\mathfrak o_{H.E}))(H.xi0)
\cdot H.AA
\cdot H.AAbar
\cdot ((H.ddE:\operatorname{Ideal}\mathfrak o_{H.E})\text{ as a fractional ideal})
=
1.
$$

The proof uses the transitivity formula for the different ideal,

$$
H.ddE
=
\operatorname{differentIdeal}(\mathfrak o_{H.K},\mathfrak o_{H.E})
\cdot
\bigl(\operatorname{differentIdeal}_{\mathbb Z}(\mathfrak o_{H.K})\text{ extended to }\mathfrak o_{H.E}\bigr),
$$

then rewrites the first factor by `H.𝔟_spec`, the second factor by `DiffKPrincipal`, unfolds `H.AA`, `H.AAbar`, and `H.AA0`, and cancels the `𝔟` and conjugate-`𝔟` factors. The hypothesis `CcNorm` simplifies the product of `H.ccE` and its conjugate. Finally, the explicit definition of `H.xi0` gives

$$
H.xi0\cdot(\operatorname{Ideal.absNorm}H.ccK:H.E)\cdot H.sqrtMinusD=-1,
$$

so the product is the principal fractional ideal generated by `-1`, which is `1`.
