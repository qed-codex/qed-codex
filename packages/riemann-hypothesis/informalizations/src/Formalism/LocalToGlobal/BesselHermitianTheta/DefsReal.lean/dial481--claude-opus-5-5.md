---
module: "src/Formalism/LocalToGlobal/BesselHermitianTheta/DefsReal.lean"
declarations: ["Formalism.L2.Theta.IsEnum", "Formalism.L2.Theta.GoodPar", "Formalism.L2.Theta.isoDef", "Formalism.L2.Theta.IsDsig", "Formalism.L2.Theta.DsigHC", "Formalism.L2.Theta.IsVolMeasG", "Formalism.L2.Theta.IsVolPair", "Formalism.L2.Theta.VolTieG", "Formalism.L2.Theta.rhoOfIndex", "Formalism.L2.Theta.vogan", "Formalism.L2.Theta.HasParam", "Formalism.L2.Theta.AE", "Formalism.L2.Theta.infPart", "Formalism.L2.Theta.finPart", "Formalism.L2.Theta.IsHeckeChar", "Formalism.L2.Theta.HasInfExp", "Formalism.L2.Theta.idF", "Formalism.L2.Theta.IsEta", "Formalism.L2.Theta.ResEta", "Formalism.L2.Theta.intAE", "Formalism.L2.Theta.UnramEverywhere", "Formalism.L2.Theta.IsIsoSub", "Formalism.L2.Theta.IsWittLower"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "552f8e386b621de40a5d767252a2b86975bab5e65d85aff590409fbfb330f6a6", "reformalizer": "gpt-6.2-sol", "total": 23, "undecided": 0, "verified": 23, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file starts `noncomputable section`. It then opens:
* `Formalism.BasicNotions`, `Formalism.BasicNotions.TH`;
* `Formalism.MainNotions.GlobalTheoryTheory.GenusMassVolumes`, `Formalism.MainNotions.StandardLattice`, `Formalism.MainNotions.S`;
* `MeasureTheory`, `IsDedekindDomain`, `NumberField`, `Matrix`;
* scoped `TensorProduct`.

All targets live in namespace `Formalism.L2.Theta`. The file makes `Formalism.BasicNotions.Host.cmStar` a local instance, so the CM field of the host carries its complex-conjugation `StarRing` structure. No section variables are used: every target lists all of its own binders.

Abbreviations used below (they are not Lean definitions). For `D : D7` (the global data structure `Formalism.BasicNotions.D7`):
* $F_D$ is `D.host.F` and $E_D$ is `D.host.E`, the totally real field and its CM extension;
* $\mathrm{Tau}_D$ is `D.what₂.Tau`, the finite index type of archimedean places;
* $c_D$ is the conjugation `D.sp.cm.sig`, an automorphism of $E_D$ over $F_D$;
* $N_D$ is the natural number written in Lean as two times `D.R.rS`, plus `D.R.k`, plus one.

Context names used:
* `SPar`, an abbreviation for finite sets of pairs (rational, Boolean);
* `HSp D`, the Hermitian spaces over $E_D$ (`HSpace`). They have fields such as `rank`, the underlying space `V`, signatures `sig` (a function from embeddings $E_D\to\mathbb{C}$ to pairs of naturals), and the Gram matrix `gram`;
* `GA D W`, the adelic unitary group of $W$, and `GQ W`, its rational points as a subgroup;
* `AF`, `Ainf`, `Af` (adeles, infinite adeles, finite adeles), `fstA`, `sndA`, `intAf` (integral finite adeles), `latHat`, `L0c`, `finMat`, `infMat`;
* `tauE`, `gramAt`, `IsInfFam`, `incA`, `frameMat`, `AllSome`;
* `Ix p q` (`Fin p ⊕ Fin q`), `posC`, `GrpData`, `DSRep`, `IsHW`, `blattner`, `UpqT`, `UpqT.mat`;
* `Formalism.UG.Jpq`, `Formalism.UG.cT`, `Formalism.REAL.Jm`, `Formalism.REAL.muG`;
* `Formalism.QuantumDeterminants.IsHCParam`, `fdegHC`, `UH`;
* `IsDS`, `IsFdeg`, `epsSH`, `lamSH` (from `Formalism.MainNotions.S`).

`AllSome P Q` means: some $a$ satisfies $P$, and every $a$ satisfying $P$ satisfies $Q$.

## D1. `Formalism.L2.Theta.IsEnum`

A def (Prop). Arguments: implicit `n : ℕ`, explicit `S : SPar`, explicit `lam : Fin n → ℝ`, explicit `ε : Fin n → Bool`. Value: `lam` is strictly decreasing (`StrictAnti lam`), and there is a rational vector `q : Fin n → ℚ` such that
* for every `a`, `lam a` equals `q a` cast to ℝ;
* $S$ equals the image over `Finset.univ` (via `Finset.image`) of the map sending `a` to the pair `(q a, ε a)`.

So $(\lambda, \varepsilon)$ enumerates $S$ in decreasing order.

## D2. `Formalism.L2.Theta.GoodPar`

A def (Prop). Arguments: explicit naturals `n`, `p`, `q` and explicit `S : SPar`. Value: there exist `lam : Fin n → ℝ` and `ε : Fin n → Bool` such that all of the following hold:
* `IsEnum S lam ε`;
* `Formalism.QuantumDeterminants.IsHCParam lam`;
* the number of indices `a` (the `card` of `Finset.univ.filter`) with `ε a = true` is $p$;
* the number with `ε a = false` is $q$.

## D3. `Formalism.L2.Theta.isoDef`

A def. Arguments:
* implicit `n : ℕ`;
* implicit `M : Type` with `[AddCommGroup M]` and `[Module ℂ M]`;
* explicit `J`, a complex $n\times n$ matrix (Mathlib `Matrix`, both index types `Fin n`, entries in ℂ);
* explicit `π`, a function from such matrices to `Module.End ℂ M`;
* explicit `S : SPar`.

The result is a `Submodule ℂ M`: the isotypic part of type $S$. It is the `sSup` of the set of submodules `W` for which there exist, in order:
* a type `H : Type`, with an anonymous `NormedAddCommGroup H` and an anonymous `InnerProductSpace ℂ H` (both bound as ordinary existential witnesses `(_ : …)`);
* `σ`, from complex $n\times n$ matrices to `H →L[ℂ] H`;
* `lam : Fin n → ℝ` and `ε : Fin n → Bool`;
* a complex $n\times n$ matrix `P`;
* a linear map `T : H →ₗ[ℂ] M`;

such that all of the following hold:
1. `IsEnum S lam ε`.
2. `IsDS ε lam σ`.
3. `IsUnit P`.
4. $P^{H} \cdot$ `Formalism.REAL.Jm ε` $\cdot P = J$, where $P^{H}$ is the conjugate transpose `Pᴴ`.
5. Intertwining: for every `g` in `Formalism.QuantumDeterminants.UH J` and every `v`, `T` applied to $\sigma(P g P^{-1})\,v$ equals `π g` applied to `T v`. The product is written left to right with the matrix inverse `P⁻¹`.
6. `W` equals `LinearMap.range T`.

## D4. `Formalism.L2.Theta.IsDsig`

A def (Prop). Arguments: explicit `D : D7`, explicit `τ` in $\mathrm{Tau}_D$, explicit real `d`. Value: there exist a type `H : Type` with anonymous `NormedAddCommGroup H` and `InnerProductSpace ℂ H` witnesses, and a map `σ` from complex $N_D\times N_D$ matrices to `H →L[ℂ] H`, such that both of the following hold.
* `IsDS` with signs `epsSH D.R`, weight `lamSH D.R (D.hc τ)` and map `σ`.
* `IsFdeg` with measure $c\cdot\mu$, map `σ` and degree `d`. Here:
    * $\mu$ is `Formalism.REAL.muG` at the sign vector `epsSH D.R`;
    * the scalar $c$ is the field `cdScale` of `D.s`, applied to `_` (the inferred size) and then to the same sign vector. It is a nonnegative real, coerced to `ENNReal`;
    * the scalar acts on the measure by `•`.

So $d$ is the formal degree of a discrete series with the Harish-Chandra parameter attached to $\tau$, for the normalized Haar measure.

## D5. `Formalism.L2.Theta.DsigHC`

A def (Prop). Argument: explicit `D : D7`. Value: for every `τ`, `D.dsig τ` equals `Formalism.QuantumDeterminants.fdegHC` applied to `lamSH D.R (D.hc τ)`.

## D6. `Formalism.L2.Theta.IsVolMeasG`

A def (Prop). Arguments:
* explicit `D : D7`;
* explicit `W : HSp D`;
* explicit `P Q`, two functions from $\mathrm{Tau}_D$ to ℕ (the signatures);
* explicit `μ`, a `Measure` on `GA D W`.

For `ρ` in $\mathrm{Tau}_D$, let $X_\rho$ be the complex matrices with rows indexed by the sum type of `Fin (P ρ)` and `Fin (Q ρ)` (`⊕`) and columns by `Fin W.rank`. Value: `μ.IsHaarMeasure`, and `AllSome` with predicate `IsInfFam (D := D)` (families $\theta$ of infinite-place embeddings), whose second predicate in $\theta$ is a further `AllSome`.

That inner `AllSome` ranges over families `A`, a dependent function giving for each `ρ` an element of $X_\rho$. Its predicate is: for every `ρ`, $(A_\rho)^{H}$ times the sign matrix `Formalism.UG.Jpq` (at `P ρ` and `Q ρ`) times $A_\rho$ equals `gramAt D W ρ`. Its conclusion in `A` is the following. For every family `B` giving for each `ρ` a set of elements of `UpqT (P ρ) (Q ρ)`, if every `B ρ` is a `MeasurableSet`, then `μ` of the set below equals the product `∏ ρ` of the values of `D.cd.cd` (the field `cd` of the field `cd` of `D`) at `P ρ`, at `Q ρ` and at the set `B ρ`.

The set is that of all `h` (elements of `GA D W`) satisfying both:
* For every vector `y`, membership of `y` in the lattice $\widehat{L}$ is equivalent to membership of the `mulVec` image of `y` under $m_f(h)$. Here:
    * $\widehat{L}$ is `latHat` with fields $F_D$, $E_D$ (explicit) and the set `L0c D W`;
    * $m_f(h)$ is `finMat` applied to $c_D$, the matrix `W.gram` and `h`.
* For every `ρ` there is `b` in `B ρ` with `UpqT.mat b * A ρ` equal to `A ρ` times the matrix `infMat` applied to $c_D$, `W.gram`, `θ ρ` and `h`.

## D7. `Formalism.L2.Theta.IsVolPair`

A def (Prop). Arguments: explicit `D : D7`, explicit `W : HSp D`, explicit `μ` (a `Measure` on `GA D W`), explicit `𝓕`, a `Set` of `GA D W`. Value: the conjunction of
* `IsVolMeasG D W` with the first-signature function `P`, the second-signature function `Q` and `μ`. Here `P` sends `ρ` to the first component `.1` of `W.sig (tauE D ρ)`, and `Q` sends it to the second component `.2`;
* `IsFundamentalDomain (GQ W) 𝓕 μ`.

## D8. `Formalism.L2.Theta.VolTieG`

A def (Prop). Argument: explicit `D : D7`. Value: for every `W : HSp D` with `W.SigOK`, a nested `AllSome` holds.
* The outer one has as first predicate, in the measure $\mu$, `IsVolMeasG D W` with the same signature functions as in D7 (components `.1` and `.2` of `W.sig (tauE D ρ)`).
* Its second predicate is again `AllSome`, over sets `𝓕`. Its first predicate is `IsFundamentalDomain (GQ W) 𝓕 μ`. Its second states that `μ 𝓕` equals `ENNReal.ofReal (D.vol W)`.

## D9. `Formalism.L2.Theta.rhoOfIndex`

A def, declared under `open Classical in` (decidability of `posC`). Arguments: implicit naturals `p q`, explicit `a : Ix p q`. Value: a rational, namely $c_1 - c_2$, where:
* $c_1$ is the number of `b` (the `card` of `Finset.univ.filter`) with `posC a b`, cast to ℚ;
* $c_2$ is the number of `b` with `posC b a`, cast to ℚ.

## D10. `Formalism.L2.Theta.vogan`

A def. Arguments: implicit naturals `p q`, explicit `μ : Ix p q → ℚ`. Value: the finite sum over all indices `a` of $(\mu_a + \rho_a)^2$, where $\rho_a$ is `rhoOfIndex a`. The result is in ℚ.

## D11. `Formalism.L2.Theta.HasParam`

A def (Prop). Arguments:
* implicit naturals `p q`;
* implicit `T : GrpData p q`;
* explicit `R : DSRep T`;
* explicit `lam : Ix p q → ℚ`.

Write `act` for `R.HK.act`, the action on the $(\mathfrak g,K)$-module. Value: the conjunction of
* there is `v` with `IsHW act (blattner lam) v`;
* minimality: for all `μ` and `v`, if `IsHW act μ v` then `vogan (blattner lam)` is at most `vogan μ`.

## D12. `Formalism.L2.Theta.AE`

An `abbrev` of type `Type`. Argument: explicit `D : D7`. Value: the tensor product over $F_D$ of `AF` $F_D$ (the adeles of $F_D$) with $E_D$, written with `⊗[`$F_D$`]`. These are the adeles of $E_D$.

## D13. `Formalism.L2.Theta.infPart`

A def. Argument: explicit `D : D7`. Its type is the ring homomorphisms from `AE D` to `Ainf` $F_D$ `⊗[`$F_D$`]` $E_D$. Value: `.toRingHom` of `Algebra.TensorProduct.map` applied to `fstA` $F_D$ and `AlgHom.id` (over $F_D$, on $E_D$). It projects to the infinite part.

## D14. `Formalism.L2.Theta.finPart`

A def. Argument: explicit `D : D7`. Its type is the ring homomorphisms from `AE D` to `Af` $F_D$ `⊗[`$F_D$`]` $E_D$. Value: as in D13 but with `sndA` $F_D$ instead of `fstA`, giving the finite part.

## D15. `Formalism.L2.Theta.IsHeckeChar`

A def (Prop). Arguments: explicit `D : D7`, explicit `χ`, a monoid hom (`→*`) from the units `(AE D)ˣ` to `Circle`. Value: `χ` is continuous, and for every unit `x` of $E_D$, `χ` vanishes on its image. That is, `χ` of `Units.map (incA D).toMonoidHom x` equals $1$ (trivial on $E_D^\times$).

## D16. `Formalism.L2.Theta.HasInfExp`

A def (Prop). Arguments: explicit `D : D7`; explicit `χ` from `(AE D)ˣ` to `Circle` (monoid hom); explicit `τ` in $\mathrm{Tau}_D$; explicit `a : ℚ`. Write $x_\infty$ for `infPart D` applied to `x` coerced to `AE D`, and $x_f$ likewise for `finPart D`. Value: there is an integer `n` whose cast to ℚ equals `2 * a`, together with an `AllSome` over $\theta$ with predicate `IsInfFam (D := D)`. Its conclusion in $\theta$ is the following. For every unit `x` of `AE D`:
* if $x_f = 1$;
* and for every `τ'` with `τ' ≠ τ`, `θ τ'` sends $x_\infty$ to $1$;

then `χ x`, coerced from `Circle` to ℂ, equals $\bigl(z/|z|\bigr)^n$. Here $z$ is `θ τ` applied to $x_\infty$, the norm is cast to ℂ, and the power is an integer power.

## D17. `Formalism.L2.Theta.idF`

A def. Argument: explicit `D : D7`. Its type is monoid homs from the units of `AF` $F_D$ to the units of `AE D`. Value: `Units.map` of the monoid-hom version (`.toMonoidHom`) of `algebraMap` from `AF` $F_D$ to `AE D`.

## D18. `Formalism.L2.Theta.IsEta`

A def (Prop). Arguments: explicit `D : D7`, explicit `η`, a monoid hom from the units of `AF` $F_D$ to `Circle`. Value: the conjunction of
1. `η` is continuous;
2. `η` is trivial on global units. For every `a` in the units of $F_D$, `η` of `Units.map` of the monoid hom underlying `algebraMap` from $F_D$ to `AF` $F_D$, applied to `a`, equals $1$;
3. `η` is trivial on norms. For every unit `x` of `AE D`, `η` of `Units.map` applied to `x` equals $1$. The map is `Algebra.norm (AF` $F_D$`)`, viewed via type ascription as a monoid hom from `AE D` to `AF` $F_D$;
4. `η ≠ 1`.

(η is the quadratic character of $E_D/F_D$.)

## D19. `Formalism.L2.Theta.ResEta`

A def (Prop). Arguments: explicit `D : D7`; explicit `χ` (monoid hom from `(AE D)ˣ` to `Circle`); explicit `n : ℕ`. Value: `AllSome (IsEta D)` with conclusion in `η`: for every `a`, `χ (idF D a)` equals `η a ^ n`.

## D20. `Formalism.L2.Theta.intAE`

A def. Argument: explicit `D : D7`. Its type is `AddSubgroup` of `Af` $F_D$ `⊗[`$F_D$`]` $E_D$. Value: `AddSubgroup.closure` of the set of `y` for which there are
* `a` in `intAf` $F_D$;
* an algebraic integer `x` of $E_D$ (an element of `𝓞` $E_D$);

with `y` equal to the pure tensor of `a` and `x` (coerced to $E_D$), written `⊗ₜ[`$F_D$`]`.

## D21. `Formalism.L2.Theta.UnramEverywhere`

A def (Prop). Arguments: explicit `D : D7` and explicit `χ`, a monoid hom from `(AE D)ˣ` to `Circle`. Value: for every unit `x` of `AE D`, `χ x = 1` provided that
* `infPart D` of `x` (coerced to `AE D`) equals $1$;
* `finPart D` of `x` lies in `intAE D`;
* `finPart D` of the inverse unit `x⁻¹` (inverted in `(AE D)ˣ`, then coerced) lies in `intAE D`.

## D22. `Formalism.L2.Theta.IsIsoSub`

A def (Prop). Arguments: implicit `D : D7`; explicit `V : HSp D`; implicit `i : ℕ`; explicit `C`, a matrix over $E_D$ with rows `Fin V.rank` and columns `Fin i`. Write $C^{*}$ for `Formalism.UG.cT` applied to $c_D$ (coerced to a ring hom $E_D \to E_D$) and `C`. This is the conjugate transpose. Value: the columns of $C$ are linearly independent over $E_D$, stated as `LinearIndependent` on `C.transpose`; and $C^{*}\cdot$ `V.gram` $\cdot C = 0$. So the columns span a totally isotropic subspace.

## D23. `Formalism.L2.Theta.IsWittLower`

A def (Prop). Arguments: implicit `D : D7`; explicit `V V' : HSp D`; explicit `i : ℕ`. Value: the conjunction of
* rank count: the rank of `V'` plus `2 * i` equals the rank of `V` (fields `.rank`);
* there exists an $E_D$-linear map `ι` from `V'.V` to `V.V` with `HSpace.IsIsomEmb V' V ι`, and there exists a matrix `C` over $E_D$ (rows `Fin V.rank`, columns `Fin i`) such that
    * `IsIsoSub V C`;
    * $\Phi^{*}\cdot$ `V.gram` $\cdot C = 0$. Here $\Phi$ is `frameMat V V' ι`, and $\Phi^{*}$ is `Formalism.UG.cT` applied to the conjugation $c_D$ (as a ring hom) and $\Phi$.

So `C` spans an isotropic subspace orthogonal to the image of `ι`.
