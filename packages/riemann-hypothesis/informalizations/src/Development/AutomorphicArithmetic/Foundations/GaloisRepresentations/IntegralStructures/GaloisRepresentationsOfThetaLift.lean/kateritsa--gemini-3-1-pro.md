---
module: "src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GaloisRepresentationsOfThetaLift.lean"
declarations: ["UpperTheory.Gal.Int.galoisRepresentations_of_thetaLift"]
author: "kateritsa"
writer: "Gemini 3.1 Pro"
origin: "generated"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

## Conditional Galois representations from unitary theta lifts

**This 8-line module introduces no definitions of its own; it contains a single theorem that discharges the geometric half of the local–global Galois representation construction and isolates the unitary theta-lifting input.** That theorem, `UpperTheory.Gal.Int.galoisRepresentations_of_thetaLift`, proves `UpperTheory.GalStar.Row0b recT` from a single hypothesis `up : UpperTheory.TP.TLiftK` by supplying the proved geometric realization `UpperTheory.Gal.Int.Geo.geoOne_holds` to `galoisLocalGlobalStrong_of_geometry_lift`. All definitions and predicates appearing in its signature (`TLiftK`, `GeoOne`, `Row0b`, and `recT`) are imported from upstream modules and summarized below. [GaloisRepresentationsOfThetaLift.lean, line 6](https://github.com/leanprover-community/riemann-hypothesis/blob/40e56bab026552e089d7afcfeff08d2defb9c005/src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GaloisRepresentationsOfThetaLift.lean#L6) · [Development.lean, lines 30–31](https://github.com/leanprover-community/riemann-hypothesis/blob/40e56bab026552e089d7afcfeff08d2defb9c005/src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/Development.lean#L30-L31)

AI drafted this autoinformalization from the original source. It is open for mathematical review.

## Hypothesis: `TLiftK`

The assumption `up : UpperTheory.TP.TLiftK` asserts the existence of automorphic theta lifts between unitary groups over a CM field $E$ with maximal totally real subfield $E^+$ and complex conjugation $c$. Given a good base datum $B$, an integer $n \ge 1$, and a Hermitian space $X$ in $n$ variables with identity matrix $X.J = 1$ and signature $(n, 0)$, there exists a threshold dimension $d_0 \in \mathbb{N}$ such that for every $d \ge d_0$:

- for every $d$-variable skew-Hermitian space $W$ with $W.J = \delta \cdot I_d$ ($\delta \in E$) and signature $(d, 0)$,
- for every pair of Hecke characters $\chi_X, \chi_W$ of $E / E^+$ satisfying the central restriction conditions `ResEtaPow` of degrees $n$ and $d$ and archimedean exponent profiles $m_X, m_W : \operatorname{InfinitePlace}(E^+) \to \mathbb{Z}$, and
- for every automorphic representation $U$ on the rank-$n$ unitary group $\mathrm{UA}(E, n)$ whose archimedean weight $\lambda(w)$ at each infinite place $w$ of $E^+$ satisfies the range inequality
  $$d + m_W(w) \le 2\,\lambda(w)_k \qquad \text{for all } w, k,$$

there exists an automorphic representation $U'$ on the rank-$d$ unitary group $\mathrm{UA}(E, d)$ standing in the lifting relation `IsLift B χX χW mX mW lam U U'`. [TLiftK, lines 12–23](https://github.com/leanprover-community/riemann-hypothesis/blob/40e56bab026552e089d7afcfeff08d2defb9c005/src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/ThetaParseval/HalfIndexLattices/TLiftK.lean#L12-L23)

## Discharged input: `geoOne_holds`

The file imports `WeightOneGeometricRealization.lean`, where `geoOne_holds : GeoOne` is proved unconditionally from `weight_one_geometric_realization : LocalSmoothExtension.HolomorphicLefschetzFormula` (which unfolds directly to `lefschetz_fixedPoint_finite_etale_correspondence`). For odd rank $a$, a CM field $E$ with $x^2 = -d$ satisfying `FieldOK E l d`, distinguished places $w_0, v'$ above $l$, and an automorphic representation $U$ on $\mathrm{UA}(E, a)$ with specified ramification, sphericality, Satake witness at $v'$, and lacunary weights `LacWtAt` at $v'$, `GeoOne` produces finite-dimensional $\overline{\mathbb{Q}}_l$-representations $\rho : \operatorname{Gal}(\Omega / E) \to \operatorname{GL}_{dd}(\overline{\mathbb{Q}}_l)$ satisfying `VBase` together with placewise Frobenius (`ESAt`), crystalline (`CrysAt`), Hodge–Tate jump (`JumpsOcc`), and $\varphi$-annihilation (`PhiKilled`) properties. [WeightOneGeometricRealization.lean, lines 7–11](https://github.com/leanprover-community/riemann-hypothesis/blob/40e56bab026552e089d7afcfeff08d2defb9c005/src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/WeightOneGeometricRealization.lean#L7-L11) · [GeoOne, lines 79–90](https://github.com/leanprover-community/riemann-hypothesis/blob/40e56bab026552e089d7afcfeff08d2defb9c005/src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/GeometricFlagBases/HodgeTrAt.lean#L79-L90)

## Conclusion: `Row0b recT`

Combining `geoOne_holds` with `up`, `galoisLocalGlobal_of_geometry_lift` assembles the odd-rank geometric seed `seedFinOdd_of_geoOne geoOne_holds` and congruence input `congFinOdd_of_ex wtLacEx_holds`, passes through trace limits and base-change descent (`toCoreK` and `coreAll_of`) to obtain `CoreAll`, and applies local–global compatibility (`rest`) followed by `Row0.row0b` to conclude `Row0b recT`. [Development.lean, lines 18–31](https://github.com/leanprover-community/riemann-hypothesis/blob/40e56bab026552e089d7afcfeff08d2defb9c005/src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/Development.lean#L18-L31)

Concretely, `Row0b recT` asserts that for every CM field $E$ with algebraic closure $\Omega$, prime $l$, field isomorphism $\iota : \overline{\mathbb{Q}}_l \simeq \mathbb{C}$, rank $a \ge 1$, regular algebraic cuspidal automorphic representation $\pi$ of $\operatorname{GL}_a$ over $E$, and Hecke character $\chi$ of $E^+$ forming a polarized pair $(\pi, \chi)$, there exist a continuous semisimple representation
$$r : \operatorname{Gal}(\Omega / E) \longrightarrow \operatorname{GL}_a(\overline{\mathbb{Q}}_l),$$
an integer $wt$, and Hodge–Tate weight multisets $\mathrm{HT}(\tau)$ matching $(a - 1)/2 - z$ across the infinitesimal character of $\pi$ with conjugation symmetry $\mathrm{HT}(\tau \circ c) = \{wt - n : n \in \mathrm{HT}(\tau)\}$, together with local–global Weil–Deligne comparisons (`AwayB`) away from $l$ and $p$-adic Hodge-theoretic properties (`AboveB`: crystalline in the spherical case, de Rham and potentially semistable under the tame/commutator hypotheses with $a = 1$ or $g > 16a^2$) tested against every local correspondence satisfying the twelve laws of `IsRecT` (`recT`). [Row0b, lines 54–73](https://github.com/leanprover-community/riemann-hypothesis/blob/40e56bab026552e089d7afcfeff08d2defb9c005/src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/TypeConditions/WeightsConjBis.lean#L54-L73) · [IsRecT, lines 55–76](https://github.com/leanprover-community/riemann-hypothesis/blob/40e56bab026552e089d7afcfeff08d2defb9c005/src/Development/AutomorphicArithmetic/Foundations/LocalLanglands/IsRecTOfIsRec.lean#L55-L76)

## Role on the spine

In the immediately following spine module `RowSrc.lean` (spine rank 1), `galoisLocalGlobalStrong_recParameter` applies `galoisRepresentations_of_thetaLift` to the unconditional theta-lift theorem `UpperTheory.TP.K.tLiftK`, discharging `up` and delivering `Row0b recT` to `MainConclusion.lean` for the nonvanishing of Dirichlet $L$-functions on $\operatorname{Re}(s) > 1/2$ and the Riemann Hypothesis. [RowSrc.lean, line 6](https://github.com/leanprover-community/riemann-hypothesis/blob/40e56bab026552e089d7afcfeff08d2defb9c005/src/Development/AutomorphicArithmetic/Foundations/GaloisRepresentations/IntegralStructures/RowSrc.lean#L6) · [MainConclusion.lean, lines 7–14](https://github.com/leanprover-community/riemann-hypothesis/blob/40e56bab026552e089d7afcfeff08d2defb9c005/src/Development/AutomorphicArithmetic/CharacterBoxes/MainConclusion.lean#L7-L14)

