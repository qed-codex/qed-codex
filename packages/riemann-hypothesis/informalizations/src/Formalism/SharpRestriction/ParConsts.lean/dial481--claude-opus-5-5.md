---
module: "src/Formalism/SharpRestriction/ParConsts.lean"
declarations: ["Formalism.MainNotions.parConsts"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "1961ea1bb0f24d58668abb350534603c2295fbe704ce884ae8043fadcede958d", "reformalizer": "gpt-6.2-sol", "total": 4, "undecided": 3, "verified": 1, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file is a `noncomputable section` in the namespace `Formalism.MainNotions`, with `open Formalism.BasicNotions`. There are no section variables.

Context (from imported files):
* `D7` is the bundled global datum, with fields such as `R` (ranks), `host`, `what₂`, `mem` and `div`.
* `SizeData₂ D` holds size data for `D`. Its field `sc` carries scale parameters `x`, `X'`, `eps`, `J`, the function `p0` and the function `X''`. It also has fields `supp`, `drop`, `lenMN`, `etaSz` and `Sc`.
* `ParameterChoice' D L` is a record of real constants, including `CkLow`, `Ck6`, `CfL`, …, `CF`.
* `ParamsT D L P` is a record with real fields `CP`, `eP`, `Cp`, `Cb`, `cTO`, `ChT` and `CbN`.
* The namespace `G` supplies `G.Inst`, `G.LatInst`, `G.Consts`, `G.rhoB`, `G.IsResidueClassZero`, `G.hP`, `G.Cand`, `G.Sig`, `G.aL`, `G.bL`, `G.IsSg`, `G.IsCs`, `G.ParametersFill`, `G.VV`, `G.LatTied` and `G.HH`.
* `FamCore eps` is a structure in `Type 1` with fields including:
    * a threshold `x1 : ℝ`;
    * an index family `Ix : ℝ → Type`;
    * data `D : ∀ x, Ix x → D7` and `L x i : SizeData₂ (D x i)`;
    * various equalities.

Below, for real $x$ and `i : Ix x`, write $D_{x,i}$ for `D x i` and $L_{x,i}$ for `L x i`.

## D1. `Formalism.MainNotions.parConsts`

A def. Arguments: implicit `D : D7`, implicit `L : SizeData₂ D`, explicit `P : ParameterChoice' D L`. Its type is `List ℝ`. Value: the 23-element list of the following fields of `P`, in this exact order:
1. `CkLow`, `Ck6`, `CfL`, `cLL`;
2. `CnW`, `Crho`, `CDelG`, `CLw`;
3. `Cj0`, `Cw`, `cw`, `CDel`;
4. `CCount`, `Ch0r`, `Ch0k`, `Ch0N`;
5. `Cgap`, `CetaF`, `CY`, `CYL`;
6. `Cpde`, `CccK`, `CF`.

## D2. `Formalism.MainNotions.NoGain`

A def (`Prop`). Arguments, in order:
* implicit `D : D7`;
* implicit `L : SizeData₂ D`;
* explicit `X : G.Inst D L`;
* explicit `K : G.Consts`;
* explicit `Cr : ℝ`;
* explicit `p : ℕ`.

Write $s$ for `L.sc`, $\rho$ for `G.rhoB D K L.sc`, and $\bar p$ for the real cast of `p`.

Value: a disjunction of four alternatives, associated to the right.
1. The first alternative is the conjunction of three things:
    * $\bar p < s.X'\cdot(1 + Cr\cdot\rho)$;
    * `G.IsResidueClassZero D p`;
    * a three-way disjunction (right-associated):
        * (a) the real cast of `addOrderOf (G.hP D p)` is below $s.x^{\,s.eps/4}$;
        * (b) `L.sc.p0` at `D.R.k` is $\le\bar p$, and there is a natural $i \ge 1$ with $|\bar p^{\,i} - s.X'| \le \rho\cdot s.X'$;
        * (c) `G.Cand D L K p` holds, and $s.x^{-s.eps}$ is strictly less than `G.Sig X K` applied to `G.aL L`, `G.bL L` and `p`.
2. `L.sc.X''` at `D.R.n` is $< \bar p$.
3. Neither `G.IsResidueClassZero D p` nor `G.IsSg D p` holds.
4. `G.IsCs D p`.

## D3. `Formalism.MainNotions.FamP`

A structure with explicit parameter `eps : ℝ`, which `extends FamCore eps`. So it has the parent field `toFamCore` and access to `x1`, `Ix`, `D`, `L`. Throughout, "for admissible $x$" means: for every real `x` with a proof that `x1 < x` (a hypothesis named `hx` where it is used later), and then for every `i : Ix x`.

New fields, in order:
1. `params`: for admissible $x$ and every `i`, a `ParameterChoice'` of $D_{x,i}$ and $L_{x,i}$.
2. `PK : List ℝ`.
3. `params_K`: for all `x`, `hx`, `i`: `parConsts` of `params x hx i` equals `PK`.
4. `parT`: for all `x`, `hx` and `i : Ix x`, a `ParamsT` of $D_{x,i}$, $L_{x,i}$ and `params x hx i`.
5. `PT : List ℝ`.
6. `parT_K`: for all `x`, `hx`, `i`, the 7-element list equals `PT`. Writing $t$ for `parT x hx i`, the list is the fields `CP`, `eP`, `Cp`, `Cb`, `cTO`, `ChT`, `CbN` of $t$, in that order.
7. `CTu : ℝ`.
8. `sizes`: for admissible $x$ and `i`, a `SizesAt` of $L_{x,i}$.
9. `ties`: for all `x` and `i : Ix x` (no threshold), `Ties` of $D_{x,i}$.
10. `gatT`: for all `x`, `i`, `GatTies` of $D_{x,i}$.
11. `X`: for all `x`, `i`, `DivX` of $D_{x,i}$.
12. `Gx`: for all `x`, `i`, `G.Inst` of $D_{x,i}$ and $L_{x,i}$.
13. `Gy`: for all `x`, `i`, `G.LatInst` of $D_{x,i}$.
14. `GK : G.Consts`.
15. `GK_nonneg : GK.Nonneg`.
16. `supp_sat`: for admissible $x$, `i`, and every `w`, the following implication holds. Its hypothesis: the residue characteristic of `w` (the function `resChar` of the `places` of the `what₂` of $D_{x,i}$, applied to `w`), cast through ℕ to ℝ, is at most the scale function `X''` (of the field `sc` of $L_{x,i}$) evaluated at `(D x i).R.n`. Its conclusion: `w ∈ (L x i).supp`.
17. `tw_supp`: for admissible $x$, `i` and every `w`, if `muAt w` of `(D x i).what₂` differs from its `mu0`, then `w` is in the support of $L_{x,i}$.
18. `fills`: for admissible $x$, `i` and `w`, `G.ParametersFill` holds for `Gx x i`, `GK` and `w`.
19. `lats0`: for admissible $x$, `i` and all `w`, `u`, write $r_w$ for the residue characteristic of `w` (as in 16). If two hypotheses hold, then the field `lenMN` of $L_{x,i}$ at `u` and `w` is zero. The hypotheses:
    * `G.VV` applied to `Gx x i`, `GK`, `G.aL` of $L_{x,i}$, `G.bL` of $L_{x,i}$ and $r_w$ is empty (`= ∅`);
    * $r_w$ differs from the `.A.T` of `(D x i).mem u`.
20. `latTied`: for admissible $x$ and `i`, `G.LatTied` holds for `gatT x i`, `Gx x i` and `Gy x i`.
21. `Csz : ℝ`.
22. `nuDef`: for admissible $x$ and `i`, `DV.NuDef` of $D_{x,i}$ and $L_{x,i}$.
23. `nprimeDef`: likewise `DV.NprimeDef` of $D_{x,i}$ and $L_{x,i}$.
24. `rrDef`: likewise `DV.RRDef` of $D_{x,i}$.
25. `h_eq`: for admissible $x$, `i` and every `u`, the function `h` of the `div` of $D_{x,i}$ at `u` equals `DV.hExpl6` applied to $D_{x,i}$, $L_{x,i}$, `X x i`, `Csz` and `u`.
26. `cX : ExtraC`.
27. `ex`: for admissible $x$ and `i`, `Extra` applied to $D_{x,i}$, $L_{x,i}$, `gatT x i`, `Gx x i`, `Gy x i`, `GK`, `X x i` and `cX`.
28. `rho_le`: for admissible $x$ and `i`, `G.rhoB` of $D_{x,i}$, `GK` and `(L x i).sc` is at most $x^{-2}$ (real power with exponent `(-2 : ℝ)`).
29. `Cr : ℝ`.
30. `one_le_Cr : 1 ≤ Cr`.
31. `drop_iff`: for admissible $x$, `i` and every natural `p` with `p.Prime`: `p ∈ (L x i).drop` holds if and only if both of the following hold:
    * `NoGain (Gx x i) GK Cr p`;
    * for every `u`, `p` differs from the `.A.T` of `(D x i).mem u`.
32. `fixed`, a conjunction of numeric normalizations, in order:
    * `GK.Pr1 = 1`, `GK.dl1 = 5`, `GK.dl2 = 4`;
    * `cX.Ce = 1`, `cX.err.c6 = 12`, `cX.err.dig = 3`;
    * `Cr = 1`;
    * for all `x`, `hx`, `i`: the `CnW` of `params x hx i` is `10`, and $12 \le$ the `eP` of `parT x hx i`.
33. `eta_eq`: for all `x` and `i i' : Ix x`, the `etaSz` of $L_{x,i}$ equals that of $L_{x,i'}$.
34. `Sc_shared`: likewise for the field `Sc`.
35. `hP_eq`: for all `x`, `i`, `i'` and `p`, the `.val` of `G.hP` of $D_{x,i}$ at `p` equals the one for $D_{x,i'}$.
36. `bs_eq`: for all `x`, `i`, `i'`, all `h`, `t` in `G.HH` of $D_{x,i}$ and `h'`, `t'` in `G.HH` of $D_{x,i'}$ with equal underlying values (`h.val = h'.val` and `t.val = t'.val`): the `.val` of `bs` of `Gx x i` at `h` and `t` equals the same `.val` for `bs` of `Gx x i'` at the primed pair.
37. `off_eq`: for all `x`, `i`, `i'`, `j`, `t : G.HH (D x i)` and `t'` of `G.HH (D x i')` with `t.val = t'.val`: `(Gx x i).off j` at the pair `(false, t)` equals `(Gx x i').off j` at `(false, t')`.
38. `kapI_eq`: for all `x`, `i`, `i'`, the field `kapI` of `Gx x i` equals that of `Gx x i'`.
39. `ep_eq`: likewise for the field `ep`.

## D4. `Formalism.MainNotions.DFamP`

A def with no arguments, of type `Type 1`. Value: the dependent function type assigning to every real $\varepsilon$, with proofs of $0 < \varepsilon$ and $\varepsilon < 1/52$, a `FamP ε`.
