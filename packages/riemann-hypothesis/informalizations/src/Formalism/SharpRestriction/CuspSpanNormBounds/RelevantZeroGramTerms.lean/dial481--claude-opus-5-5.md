---
module: "src/Formalism/SharpRestriction/CuspSpanNormBounds/RelevantZeroGramTerms.lean"
declarations: ["Formalism.MainNotions.S.umat", "Formalism.MainNotions.S.IsURepOn", "Formalism.MainNotions.S.IsIrredOn", "Formalism.MainNotions.S.coefOn", "Formalism.MainNotions.S.IsSqIntOn", "Formalism.MainNotions.S.IsFdeg", "Formalism.MainNotions.S.fdegOf", "Formalism.MainNotions.S.IsWtOn", "Formalism.MainNotions.S.CDom", "Formalism.MainNotions.S.IsKStableOn", "Formalism.MainNotions.S.IsKTypeOf", "Formalism.MainNotions.S.vNormSq", "Formalism.MainNotions.S.UJset", "Formalism.MainNotions.S.IsDS", "Formalism.MainNotions.S.lowKSub", "Formalism.MainNotions.S.IsOrthProjOnto", "Formalism.MainNotions.S.IsHighestUnit", "Formalism.MainNotions.S.IsLowUnit", "Formalism.MainNotions.S.allPos", "Formalism.MainNotions.S.IsHCTypeU", "Formalism.MainNotions.S.IsCayley", "Formalism.MainNotions.S.IsCayleyU", "Formalism.MainNotions.S.IsDSHpk", "Formalism.MainNotions.S.IsLowUnitH", "Formalism.MainNotions.S.IsHighestUnitH", "Formalism.MainNotions.S.blockW", "Formalism.MainNotions.S.IsFrameW", "Formalism.MainNotions.S.IsHCTypeW", "Formalism.MainNotions.S.hsInner", "Formalism.MainNotions.S.cOfDpsi", "Formalism.MainNotions.S.dimS_eq", "Formalism.MainNotions.S.lamS", "Formalism.MainNotions.S.epsS", "Formalism.MainNotions.S.lamSH", "Formalism.MainNotions.S.epsSH", "Formalism.MainNotions.S.IsRowsDS", "Formalism.MainNotions.S.IsColsType", "Formalism.MainNotions.S.IsSmoothVec", "Formalism.MainNotions.S.smoothVecs", "Formalism.MainNotions.S.ellA", "Formalism.MainNotions.S.psiGen", "Formalism.MainNotions.S.IsQuotMeas", "Formalism.MainNotions.S.IsSPsiEquiv", "Formalism.MainNotions.S.l2SG", "Formalism.MainNotions.S.rconv", "Formalism.MainNotions.S.ptHead", "Formalism.MainNotions.S.leadMinor", "Formalism.MainNotions.S.Ml", "Formalism.MainNotions.S.ptWeightFrom", "Formalism.MainNotions.S.ptWeight", "Formalism.MainNotions.S.PtLastOk", "Formalism.MainNotions.S.beS", "Formalism.MainNotions.S.InterlaceS", "Formalism.MainNotions.S.vand", "Formalism.MainNotions.S.InLieHpk", "Formalism.MainNotions.S.dsig", "Formalism.MainNotions.S.dsigW", "Formalism.MainNotions.S.IsCWCont", "Formalism.MainNotions.S.IsBesselMapSm", "Formalism.MainNotions.S.eucl", "Formalism.MainNotions.S.lA", "Formalism.MainNotions.S.IsLoUni", "Formalism.MainNotions.S.IsUpUni", "Formalism.MainNotions.S.IsInCell", "Formalism.MainNotions.S.dimPiU", "Formalism.MainNotions.S.hsNormSq", "Formalism.MainNotions.S.dimPi", "Formalism.MainNotions.S.c0", "Formalism.MainNotions.S.Kmat", "Formalism.MainNotions.S.KExpansion", "Formalism.MainNotions.S.KAbsConv", "Formalism.MainNotions.S.KOf", "Formalism.MainNotions.S.RelevantZeroGramTerms", "Formalism.MainNotions.S.famNG", "Formalism.MainNotions.S.famG", "Formalism.MainNotions.S.loopP", "Formalism.MainNotions.S.scalarP", "Formalism.MainNotions.S.pairsIn", "Formalism.MainNotions.S.K2", "Formalism.MainNotions.S.Kgs", "Formalism.MainNotions.S.IdCellDiag", "Formalism.MainNotions.S.IdCellOff", "Formalism.MainNotions.S.realifyFun", "Formalism.MainNotions.S.unrealify", "Formalism.MainNotions.S.lieOf", "Formalism.MainNotions.S.lieE", "Formalism.MainNotions.S.haarLie", "Formalism.MainNotions.S.Rset", "Formalism.MainNotions.S.psiS", "Formalism.MainNotions.S.ampJ", "Formalism.MainNotions.S.fdegH", "Formalism.MainNotions.S.eFun", "Formalism.MainNotions.S.IsKFinHpk", "Formalism.MainNotions.S.IsKFin", "Formalism.MainNotions.S.rdM", "Formalism.MainNotions.S.ldM", "Formalism.MainNotions.S.rdWord", "Formalism.MainNotions.S.ldWord", "Formalism.MainNotions.S.IsCutS", "Formalism.MainNotions.S.KD", "Formalism.MainNotions.S.ramCu", "Formalism.MainNotions.S.PiU", "Formalism.MainNotions.S.hsSqD", "Formalism.MainNotions.S.hsDiagD", "Formalism.MainNotions.S.capC", "Formalism.MainNotions.S.capW", "Formalism.MainNotions.S.brkW", "Formalism.MainNotions.S.IsCutoff", "Formalism.MainNotions.S.isCutoff_exists", "Formalism.MainNotions.S.IsCC", "Formalism.MainNotions.S.IsKFinCoefH"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "c6bb751abda29622573302b9b6e47e92943f03c57548303394bb7a5860297550", "reformalizer": "gpt-6.2-sol", "total": 116, "undecided": 5, "verified": 111, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The file opens `MeasureTheory`, `Matrix`, `Finset`, and the scoped notations of `InnerProductSpace` (so $\langle x, y\rangle$ is written `⟪x, y⟫_ℂ`, conjugate-linear in the first slot) and `ContDiff`. It then works in a `noncomputable section` and the namespace `Formalism.MainNotions.S`. Every `Type*` binder introduces its own universe variable.

Notation used throughout this account:

* $M_m$ is the type of complex $m\times m$ matrices (Mathlib's `Matrix` type, with both index types `Fin m` and entries in ℂ), and $A^{H}$ is the conjugate transpose (`ᴴ`).
* In declarations with parameters $k$, $r$ we write $N$ for the natural number $2r+k+1$, written in Lean exactly as `2 * r + k + 1` (so the index type is `Fin` of that expression).
* A "representation-like map on $H$" means a function $\sigma$ from $M_m$ (for the relevant $m$) to the continuous $\mathbb{C}$-linear endomorphisms `H →L[ℂ] H` of a complex inner product space $H$.
* `Formalism.REAL` and `Formalism.QuantumDeterminants` (always written with full prefixes in the source) provide:
    * `UJ ε`, the subgroup of units of $M_n$ preserving the diagonal sign form `Jm ε`; `inUJ`; `muG ε`, a Haar measure on `UJ ε`; `Kset ε`, its maximal compact part; `root a b` ($e_a-e_b$); `nsq` (squared norm); `rhoC`;
    * `IsCRepOn`, `lowK`, `Hpk k r` (an $N\times N$ hermitian form), `UH`, `bvec`, `eI`, `esI`, `wI`, `Tz`, `Mt k r` (the function type $N\to N\to\mathbb{C}$) and `lmulM`.

Section variables:

* In `section Rep` (D2–D20): implicit natural $n$; implicit type $H$ with `[NormedAddCommGroup H]` and `[InnerProductSpace ℂ H]`.
* In `section Hpk` (D21–D28): implicit type $H$ with the same two instances.

A declaration takes only the section variables it mentions (the two instances come along with $H$), in that order, before its own binders.

## D1. `Formalism.MainNotions.S.umat`

An `abbrev` (no section variables). Arguments: implicit natural $n$; implicit sign vector $\varepsilon$ (`Fin n → Bool`); explicit $g$ in `Formalism.REAL.UJ ε` (an element of a subgroup of units). Value: the underlying matrix of $g$ in $M_n$. First coerce $g$ to a unit of $M_n$ (type ascription to the units type `ˣ`), then to the matrix.

## D2. `Formalism.MainNotions.S.IsURepOn`

Arguments: implicit $n$, implicit $H$ with its two instances (section variables); explicit set $G$ of matrices in $M_n$; explicit $\sigma$ from $M_n$ to `H →L[ℂ] H`. Value: the conjunction of
* `Formalism.QuantumDeterminants.IsCRepOn G σ` (so $\sigma(1)=1$ and $\sigma$ is multiplicative on $G$);
* unitarity: for every $g\in G$ and every $v\in H$, $\|\sigma(g)v\| = \|v\|$;
* strong continuity: for every $v$, the map $g\mapsto\sigma(g)v$ is continuous on $G$ (`ContinuousOn`).

## D3. `Formalism.MainNotions.S.IsIrredOn`

Arguments: as in D2 ($n$, $H$ with instances; explicit $G$ and $\sigma$). Value: for every complex subspace $S$ of $H$ that is closed (as a set) and invariant (for all $g\in G$ and $v\in S$, $\sigma(g)v\in S$), either $S=\bot$ or $S=\top$.

## D4. `Formalism.MainNotions.S.coefOn`

Arguments: implicit $n$, implicit $H$ with instances; implicit $\varepsilon$; explicit $\sigma$; explicit vectors $v, w\in H$. Value: the matrix coefficient, a function from `Formalism.REAL.UJ ε` to $\mathbb{C}$ sending $g$ to the inner product of $w$ with $\sigma$(`umat g`) applied to $v$, i.e. $\langle w, \sigma(g)v\rangle$ with $w$ in the first slot.

## D5. `Formalism.MainNotions.S.IsSqIntOn`

Arguments: implicit $n$, $H$ with instances; explicit $\varepsilon$; explicit $\sigma$. Value: for all $v, w\in H$, the coefficient function `coefOn` (with $\varepsilon$ given by name) of $\sigma$, $v$, $w$ is in $L^{2}$ (`MemLp` with exponent $2$) for the measure `Formalism.REAL.muG ε`.

## D6. `Formalism.MainNotions.S.IsFdeg`

Arguments: implicit $n$, $H$ with instances; implicit $\varepsilon$; explicit measure $\mu$ on `Formalism.REAL.UJ ε`; explicit $\sigma$; explicit real $d$. Value: $0<d$, and for all $v, w, v', w'\in H$ both
* the function $g\mapsto c_{v,w}(g)\cdot\overline{c_{v',w'}(g)}$ is integrable for $\mu$, where $c$ is `coefOn σ` and the bar is `star`;
* its integral against $\mu$ equals $\langle v', v\rangle\cdot\langle w, w'\rangle / d$, with $d$ cast to $\mathbb{C}$ (Schur orthogonality with formal degree $d$).

## D7. `Formalism.MainNotions.S.fdegOf`

Arguments: implicit $n$, $H$ with instances; implicit $\varepsilon$; explicit measure $\mu$ on `UJ ε`; explicit $\sigma$; explicit $w\in H$. Value: the real number $\|w\|^{4}$ divided by the Bochner integral over $g$, with respect to $\mu$, of $|c_{w,w}(g)|^{2}$, where $c$ is `coefOn σ`.

## D8. `Formalism.MainNotions.S.IsWtOn`

Arguments: implicit $n$, $H$ with instances; explicit set $G$ of matrices in $M_n$; explicit $\sigma$; explicit weight $\mu$ (`Fin n → ℝ`); explicit $v\in H$. Let $t(\theta)$ be the diagonal matrix (`Matrix.diagonal`) with entries $e^{i\theta_a}$, written as `Complex.exp` of the real $\theta_a$ cast to $\mathbb{C}$ times `Complex.I`. Value: for every $\theta$ (`Fin n → ℝ`) such that $t(\theta)$ lies in $G$, $\sigma(t(\theta))\,v$ equals the scalar $\exp\bigl(i\sum_a \mu_a\theta_a\bigr)$ times $v$. Here the sum is computed in $\mathbb{R}$, cast to $\mathbb{C}$ and multiplied by `Complex.I`, and the scalar acts by `•`.

## D9. `Formalism.MainNotions.S.CDom`

Arguments: implicit $n$ only (no $H$); explicit $\varepsilon$; explicit weights $\mu$, $\Lambda$ (`Fin n → ℝ`). Value: there is a matrix $c$ of naturals (a function of two indices in `Fin n`) such that
* whenever $c_{ab}\ne 0$ we have $a<b$ and $\varepsilon_a=\varepsilon_b$;
* $\Lambda-\mu$ equals the double sum over $a$ and $b$ of $c_{ab}$ (cast to $\mathbb{R}$) times `Formalism.REAL.root a b`, with scalar multiplication `•`.

## D10. `Formalism.MainNotions.S.IsKStableOn`

Arguments: implicit $n$, $H$ with instances; explicit $\varepsilon$; explicit $\sigma$; explicit subspace $S$ of $H$. Value: for every $g$ in `Formalism.REAL.Kset ε` and $v\in S$, $\sigma(g)v\in S$.

## D11. `Formalism.MainNotions.S.IsKTypeOf`

Arguments: implicit $n$, $H$ with instances; explicit $\varepsilon$; explicit $\sigma$; explicit weight $\Lambda$; explicit subspace $S$. Value: the conjunction of
1. $S$ is finite-dimensional over $\mathbb{C}$ (`FiniteDimensional ℂ S`);
2. `IsKStableOn ε σ S`;
3. irreducibility: every subspace $S'\le S$ which is `IsKStableOn` is $\bot$ or equal to $S$;
4. there is a nonzero $v\in S$ with `IsWtOn` for the set `Formalism.REAL.Kset ε`, $\sigma$, $\Lambda$ and $v$;
5. for every weight $\mu$ and every $v\in H$: if $v\in S$, $v\ne 0$ and `IsWtOn` holds on `Kset ε` with weight $\mu$, then `CDom ε μ Λ` ($\Lambda$ is the highest weight).

## D12. `Formalism.MainNotions.S.vNormSq`

Arguments: implicit $n$ only; explicit $\varepsilon$; explicit $\mu$. Value: `Formalism.REAL.nsq` of $\mu + 2\cdot$`Formalism.REAL.rhoC ε` (the scalar $2$ is a real number acting by `•`).

## D13. `Formalism.MainNotions.S.UJset`

Arguments: implicit $n$ only; explicit $\varepsilon$. Value: the set of matrices $g$ in $M_n$ with `Formalism.REAL.inUJ ε g`.

## D14. `Formalism.MainNotions.S.IsDS`

Arguments: implicit $n$, $H$ with instances; explicit $\varepsilon$; explicit $\lambda$ (named `lam`, `Fin n → ℝ`); explicit $\sigma$. Write $\Lambda_0$ for `Formalism.QuantumDeterminants.lowK ε lam`. Value: the conjunction of
* `CompleteSpace H`;
* `Nontrivial H`;
* `IsURepOn (UJset ε) σ`;
* `IsIrredOn (UJset ε) σ`;
* `IsSqIntOn ε σ`;
* there is a subspace $S$ with `IsKTypeOf ε σ` at $\Lambda_0$ and $S$;
* minimality: for every weight $\mu$ and subspace $S$ with `IsKTypeOf ε σ μ S`, `vNormSq ε` at $\Lambda_0$ is at most `vNormSq ε μ`.

(A discrete-series representation with lowest $K$-type $\Lambda_0$.)

## D15. `Formalism.MainNotions.S.lowKSub`

Arguments: implicit $n$, $H$ with instances; explicit $\varepsilon$, `lam`, $\sigma$. Value: the supremum (`sSup`) of the set of subspaces $S$ of $H$ such that `IsKTypeOf ε σ` holds at `Formalism.QuantumDeterminants.lowK ε lam` and $S$.

## D16. `Formalism.MainNotions.S.IsOrthProjOnto`

Arguments: implicit $H$ with its two instances only (not $n$); explicit $E$ (`H →L[ℂ] H`); explicit subspace $S$. Value: the conjunction of
* $E$ composed with itself (`E.comp E`) equals $E$;
* $E$ is self-adjoint: for all $x, y$, $\langle Ex, y\rangle = \langle x, Ey\rangle$;
* the range (`LinearMap.range`) of $E$, viewed as a linear map `H →ₗ[ℂ] H`, equals $S$.

## D17. `Formalism.MainNotions.S.IsHighestUnit`

Arguments: implicit $n$, $H$ with instances; explicit $\varepsilon$, `lam`, $\sigma$; explicit $w\in H$. Value: $\|w\| = 1$, and $w$ lies in `lowKSub ε lam σ`, and `IsWtOn` holds for the set `Formalism.REAL.Kset ε`, for $\sigma$, for the weight `Formalism.QuantumDeterminants.lowK ε lam` and for $w$.

## D18. `Formalism.MainNotions.S.IsLowUnit`

Arguments: as in D17. Value: $\|w\|=1$ and $w$ lies in `lowKSub ε lam σ`.

## D19. `Formalism.MainNotions.S.allPos`

Arguments: explicit natural $k$ only (no section variables). Value: the constant function on `Fin k` with value `true`.

## D20. `Formalism.MainNotions.S.IsHCTypeU`

Arguments: implicit $H$ with its two instances only (not $n$); explicit natural $k$; explicit $u$ (`Fin k → ℝ`); explicit $\pi$ from $M_k$ to `H →L[ℂ] H`. Value: the conjunction of
* `Nontrivial H`;
* `FiniteDimensional ℂ H`;
* `IsURepOn` for the set `UJset (allPos k)` and $\pi$;
* `IsKTypeOf` for `allPos k`, $\pi$, the weight `Formalism.QuantumDeterminants.lowK (allPos k) u` and the whole space $\top$.

## D21. `Formalism.MainNotions.S.IsCayley`

(In `section Hpk`.) Arguments (no section variables): explicit naturals $k$, $r$; explicit $\varepsilon$ on `Fin` $N$; explicit matrix $P\in M_N$. Value: $P$ is a unit (`IsUnit P`), and $P^{H}\cdot$`Formalism.REAL.Jm ε`$\cdot P$ equals `Formalism.QuantumDeterminants.Hpk k r`.

## D22. `Formalism.MainNotions.S.IsCayleyU`

Arguments: as in D21 ($k$, $r$, $\varepsilon$, $P$). Value: `IsCayley k r ε P`, and $P$ belongs to the unitary group `Matrix.unitaryGroup` of index type `Fin` $N$ over $\mathbb{C}$.

## D23. `Formalism.MainNotions.S.IsDSHpk`

Arguments: implicit $H$ with its two instances (section variables); explicit $k$, $r$; explicit $\varepsilon$ on `Fin` $N$; explicit `lam` (from `Fin` $N$ to $\mathbb{R}$); explicit $\sigma$ from $M_N$ to `H →L[ℂ] H`. Value: there exists a matrix $P$ with `IsCayleyU k r ε P` such that `IsDS ε lam` holds for the conjugated map sending $g$ to $\sigma(P^{-1}\,g\,P)$ (matrix inverse, products associated left).

## D24. `Formalism.MainNotions.S.IsLowUnitH`

Arguments: as in D23, plus explicit $w\in H$. Value: there is $P$ with `IsCayleyU k r ε P` such that `IsLowUnit ε lam` holds for the conjugated map $g\mapsto\sigma(P^{-1}gP)$ and $w$.

## D25. `Formalism.MainNotions.S.IsHighestUnitH`

Arguments: as in D24. Value: the same with `IsHighestUnit` in place of `IsLowUnit`.

## D26. `Formalism.MainNotions.S.blockW`

Arguments (no section variables): explicit $k$, $r$; explicit $h\in M_k$. Value: the $N\times N$ matrix whose $(i,j)$ entry is computed with dependent if-then-else, as follows.
* If $r\le i < r+k$ (on values `i.val`, named hypothesis `hi`): then if also $r\le j<r+k$ (hypothesis `hj`), the entry is $h$ at the indices $i-r$ and $j-r$ (as elements of `Fin k`, bounds proved by `omega`), and otherwise $0$.
* Otherwise the entry is $1$ if $i=j$ and $0$ if not.

So $h$ is embedded as a block in rows and columns $r,\dots,r+k-1$, with the identity elsewhere.

## D27. `Formalism.MainNotions.S.IsFrameW`

Arguments (no section variables): explicit $k$, $r$; explicit vector $z$ (`Fin` $N$ to $\mathbb{C}$); explicit $g\in M_N$. Let $b(i)$ denote `Formalism.QuantumDeterminants.bvec i` (the standard basis vector). Value: the conjunction of
* $g$ lies in `Formalism.QuantumDeterminants.UH` of `Formalism.QuantumDeterminants.Hpk k r`;
* for every $a$ in `Fin r`: $g$ times (`*ᵥ`) $b$(`eI k r a`) equals $b$(`eI k r a`), and $g$ times $b$(`esI k r a`) equals $b$(`esI k r a`) (both index maps from `Formalism.QuantumDeterminants`);
* $g$ times the vector $\sqrt{T}\cdot b$(`wI k r (Fin.last k)`) equals $z$. Here $T$ is `Formalism.QuantumDeterminants.Tz k r z`, and the square root (`Real.sqrt`) is cast from $\mathbb{R}$ to $\mathbb{C}$ and acts by `•`.

## D28. `Formalism.MainNotions.S.IsHCTypeW`

Arguments: implicit $H$ with its two instances; explicit $k$, $r$; explicit $z$ (`Fin` $N$ to $\mathbb{C}$); explicit $u$ (`Fin k → ℝ`); explicit $\pi$ from $M_N$ to `H →L[ℂ] H`. Value: there exists $g$ with `IsFrameW k r z g` such that `IsHCTypeU k u` holds for the map $h\mapsto\pi(g\cdot$`blockW k r h`$\cdot g^{-1})$ (matrix inverse).

## D29. `Formalism.MainNotions.S.IsHaarOn`

(After `end Hpk`; no section variables.) Arguments: implicit $k$, $r$; explicit set $S$ of matrices in $M_N$; explicit measure $\mu$ on `Formalism.QuantumDeterminants.Mt k r`. Value: the conjunction of
* $\mu$ is $\sigma$-finite (`SigmaFinite μ`);
* $\mu\ne 0$;
* $\mu$ of the set of $x$ with `Matrix.of x` not in $S$ is $0$;
* for every $s\in S$, the pushforward `μ.map` along `Formalism.QuantumDeterminants.lmulM s` (left multiplication by $s$) equals $\mu$.

## D30. `Formalism.MainNotions.S.hsInner`

Arguments: implicit types `Wp`, `Wq` with instances `[NormedAddCommGroup Wp]`, `[InnerProductSpace ℂ Wp]`, `[NormedAddCommGroup Wq]`, `[InnerProductSpace ℂ Wq]`, `[FiniteDimensional ℂ Wq]`; explicit continuous linear maps $A, B$ from `Wq` to `Wp`. Value: the Hilbert–Schmidt inner product $\sum_i \langle B e_i, A e_i\rangle$, where $e_i$ runs over the standard orthonormal basis `stdOrthonormalBasis ℂ Wq` (a finite sum over its index type).

## D31. `Formalism.MainNotions.S.cOfDpsi`

Arguments: explicit complex $s$. Value: the complex number $-2\cdot i\cdot s$, written `-2 * Complex.I * s`.

## D32. `Formalism.MainNotions.S.dimS_eq`

Theorem, stated inside `section Params` (which does `open Formalism.BasicNotions`, so `Ranks` and `HCParam` mean `Formalism.BasicNotions.Ranks` / `Formalism.BasicNotions.HCParam`). It has no section variables.

Arguments: one explicit argument `(R : Ranks)`.

Statement (an equality of natural numbers): twice the field-derived number `R.rS`, plus `R.k`, plus one, equals `R.r`; i.e. $2\,\mathrm{rS} + k + 1 = r$; the left side is the left-nested sum: first `2 * R.rS`, then add `R.k`, then add the literal one; the right side is `R.r`. Recall `R.rS` is `R.m / 2 - 1` and `R.r` is `R.k + R.m - 1` (truncated ℕ subtraction).

Proof sketch: destructure the evenness hypothesis `R.m_even` to obtain $j$ with $m = j + j$; record `R.two_le_m` ($2 \le m$) as a hypothesis; use `show` to restate the goal with the definitions unfolded, namely $2(m/2 - 1) + k + 1 = k + m - 1$ (natural-number division and truncated subtraction, fields of `R`); finish with `omega`.

## D33. `Formalism.MainNotions.S.lamS`

Definition (in `section Params`, no section variables).

Arguments: `(R : Ranks)` explicit, then `(P : HCParam R)` explicit. Result type: real-valued functions on `Fin R.r`, i.e. `Fin R.r → ℝ`.

Value: the lambda sending an index `i` to the following nested dependent if-then-else (both `if h : ...` forms, i.e. `dite`):
- if the hypothesis `h` stating `i.val < R.k - 1` holds, the value is the real cast of the rational `P.v` evaluated at the index of `Fin (R.k - 1)` built by the anonymous constructor from `i.val` and the proof `h` (so $\lambda_i = (v_i : \mathbb{R})$);
- otherwise, letting $d$ denote the truncated difference of `i.val` and `R.k - 1`, if the hypothesis `h'` stating $d <$ `R.m` holds, the value is the negation (in ℝ) of the real cast of `P.b` evaluated at the `Fin R.m` element with value $d$ and proof `h'` (so $\lambda_i = -(b_{i-(k-1)} : \mathbb{R})$);
- otherwise the value is `0`.

## D34. `Formalism.MainNotions.S.epsS`

Definition (in `section Params`, no section variables).

Arguments: `(R : Ranks)` explicit. Result type `Fin R.r → Bool`.

Value: the lambda sending `i` to a NON-dependent if-then-else: when `i.val < R.k - 1` the value is `true`; otherwise it is the Boolean `decide` of the proposition that $d$ `% 2` equals `0`, where $d$ is `i.val` minus `R.k - 1` (natural-number truncated subtraction and `%`). So the first $k-1$ signs are `true`, and afterwards the signs alternate starting with `true`.

## D35. `Formalism.MainNotions.S.lamSH`

Definition (in `section Params`, no section variables).

Notation: let $N_R$ be the natural number written exactly like the left side of D32 (two times `R.rS`, plus `R.k`, plus 1, left-nested).

Arguments: `(R : Ranks)` explicit, `(P : HCParam R)` explicit. Result type: functions from `Fin` $N_R$ to `ℝ`.

Value: the lambda sending `i` to `lamS R P` applied to the transported index `Fin.cast (dimS_eq R) i` (transport along the equality of theorem D32, from `Fin` $N_R$ to `Fin R.r`).

## D36. `Formalism.MainNotions.S.epsSH`

Definition (in `section Params`, no section variables).

Arguments: `(R : Ranks)` explicit only. Result type: functions from `Fin` $N_R$ (notation of D35) to `Bool`.

Value: the lambda sending `i` to `epsS R` evaluated at `Fin.cast (dimS_eq R) i` (same transport as in D35).

## D37. `Formalism.MainNotions.S.IsRowsDS`

Definition, valued in `Prop` (in `section Params`, no section variables).

Notation: let $N_D$ denote the natural number formed like $N_R$ with $R :=$ `D.R`: two times `D.R.rS`, plus `D.R.k`, plus 1 (left-nested sums), and write $M(N_D)$ for the type of complex square matrices whose row and column index types are both `Fin` of $N_D$ (a `Matrix` over ℂ).

Arguments, in order:
1. `(D : Formalism.BasicNotions.D7)` explicit;
2. `(τ : D.what₂.Tau)` explicit;
3. `{H : Type*}` implicit (its own universe variable);
4. instance `[NormedAddCommGroup H]`;
5. instance `[InnerProductSpace ℂ H]`;
6. `(σ : ...)` explicit, a function from $M(N_D)$ to continuous ℂ-linear endomorphisms `H →L[ℂ] H`.

Value: the predicate `IsDSHpk` (from this module's earlier section; its `H` and the two instances are implicit and inferred) applied explicitly, in order, to: $k :=$ `D.R.k`; $r :=$ `D.R.rS`; the sign vector `epsSH D.R`; the eigenvalue vector `lamSH D.R (D.hc τ)` (i.e. `lamSH` at the parameter `D.hc τ : HCParam D.R`); and finally `σ`. (The index type `Fin (2 * r + k + 1)` of `IsDSHpk` with these $k,r$ is syntactically $N_D$.)

## D38. `Formalism.MainNotions.S.IsColsType`

Definition, valued in `Prop` (in `section Params`, no section variables). Notation $N_D$, $M(N_D)$ as in D37.

Arguments, in order:
1. `(D : Formalism.BasicNotions.D7)` explicit;
2. `(u : D.what₂.Word)` explicit;
3. `(τ : D.what₂.Tau)` explicit;
4. `{H : Type*}` implicit;
5. instance `[NormedAddCommGroup H]`;
6. instance `[InnerProductSpace ℂ H]`;
7. `(z : ...)` explicit, a complex vector indexed by `Fin` of $N_D$ (i.e. a function to ℂ);
8. `(π : ...)` explicit, a function from $M(N_D)$ to `H →L[ℂ] H`.

Value: the predicate `IsHCTypeW` (implicit `H`/instances inferred) applied explicitly to: `D.R.k`; `D.R.rS`; `z`; the real vector `fun i => ...` sending `i : Fin D.R.k` to the real cast of the rational `(D.hcW u τ).u i` (the `u`-field of the parameter `D.hcW u τ`); and finally `π`.

## D39. `Formalism.MainNotions.S.IsSmoothVec`

Definition, valued in `Prop`, in `section Bessel`. That section declares the variables, in this order: implicit naturals `{k r : ℕ}`, implicit `{H : Type*}`, then instances `[NormedAddCommGroup H]` and `[InnerProductSpace ℂ H]`.

Notation for D39 to D46 and D56 to D62: $N$ stands for the natural number `2 * r + k + 1`; $M_N$ is the type of complex $N\times N$ matrices, i.e. `Matrix` with both index types `Fin` $N$ and entries in ℂ; $V_N$ is the type of complex vectors `Fin` $N$ `→ ℂ`. A "representation-like map on H" means a function $M_N \to$ `(H →L[ℂ] H)`.

Arguments (all section variables are used): `{k r : ℕ}`, `{H : Type*}`, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]`, then explicit `σ`, a map from $M_N$ to `H →L[ℂ] H`, then explicit `(v : H)`.

Value: `Formalism.QuantumDeterminants.SmoothOnH` applied to the Hermitian form matrix `Formalism.QuantumDeterminants.Hpk k r` and to the orbit map `fun g => σ g v` (from $M_N$ to `H`); the target normed space structure on `H` is the one coming from the inner product space instance.

## D40. `Formalism.MainNotions.S.smoothVecs`

Definition in `section Bessel`.

Arguments: section variables `{k r : ℕ}`, `{H : Type*}`, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]`, then explicit `σ`, a representation-like map $M_N \to$ `H →L[ℂ] H`. Result type `Set H`.

Value: the set-builder set of all `v` such that `IsSmoothVec σ v` holds, with the implicit arguments passed by name as `(k := k)` and `(r := r)`.

## D41. `Formalism.MainNotions.S.ellA`

Definition in `section Bessel`, but it has its OWN explicit binders `k r`, which shadow the section variables; hence it takes no section variables at all (no `H`, no instances).

Arguments, in order: `(k r : ℕ)` explicit; `(z : V_N)` explicit; `(g : M_N)` explicit; `(a : Fin r)` explicit. Result type ℂ.

Value: a dependent if-then-else on `h : a.val + 1 < r`:
- if it holds: the matrix entry of `g` at row `Formalism.QuantumDeterminants.eI k r a` and column `eI k r` of the `Fin r` element with value `a.val + 1` (proof `h`); i.e. $g_{a,a+1}$;
- otherwise: the matrix-vector product `g *ᵥ z` evaluated at the coordinate `eI k r a`; i.e. $(gz)_a$.

## D42. `Formalism.MainNotions.S.psiGen`

Definition in `section Bessel`; own binders `k r` shadow the section ones; no section variables.

Arguments, in order: `(k r : ℕ)`, `(z : V_N)`, `(c : Fin r → ℂ)`, `(g : M_N)`, all explicit. Result type ℂ.

Value: `Complex.exp` of `Complex.I` times the complex cast of the real part of the finite sum over `a : Fin r` of `c a * ellA k r z g a`. In formulas: $\exp\bigl(i\cdot \mathrm{Re}\sum_a c_a\,\ell_a(g)\bigr)$, where the real part is taken first and then cast back to ℂ.

## D43. `Formalism.MainNotions.S.IsQuotMeas`

Definition, valued in `Prop`, in `section Bessel`. Only the section variables `{k r : ℕ}` are used (no `H`).

Arguments: `{k r : ℕ}`, then three explicit measures `(μG μS ν : ...)`, each of type `Measure (Formalism.QuantumDeterminants.Mt k r)` (`Mt k r` is the abbrev for functions `Fin N → Fin N → ℂ`, with its product measurable structure).

Value: for every `f` from `Mt k r` to `ENNReal` with `Measurable f`, the lower Lebesgue integral `∫⁻ x, f x ∂μG` equals the iterated lower integral: outer integral over `x` with respect to `ν` of the inner lower integral over `s` with respect to `μS` of `f` evaluated at the two-argument function whose value at `i`, `j` is the `(i, j)` entry of the matrix product of `Matrix.of s` with `Matrix.of x` (so the product is read back entrywise as an element of `Mt k r`). So $\int f\,d\mu_G = \int\!\!\int f(sx)\,d\mu_S(s)\,d\nu(x)$.

## D44. `Formalism.MainNotions.S.IsSPsiEquiv`

Definition, valued in `Prop`, in `section Bessel`. Uses section variables `{k r : ℕ}` only (not `H`).

Arguments, in order: `{k r : ℕ}`; own `{Wp : Type*}`; `[NormedAddCommGroup Wp]`; `[NormedSpace ℂ Wp]`; explicit `(z : V_N)`; explicit `(ψ : M_N → ℂ)`; explicit `π`, a function from $M_N$ to `Wp →L[ℂ] Wp`; explicit `(W : M_N → Wp)`.

Value: for all `h` in `Formalism.QuantumDeterminants.UWset k r z`, for all `m` in `Formalism.QuantumDeterminants.Nset k r`, for all `g` in the group-like set `Formalism.QuantumDeterminants.UH` of the matrix `Formalism.QuantumDeterminants.Hpk k r` (each a bounded `∀ x ∈ S` quantifier, nested in that order): `W` of the triple product `h * m * g` (left associated) equals the scalar `ψ m` acting via `•` on `π h` applied to `W g`.

## D45. `Formalism.MainNotions.S.l2SG`

Definition in `section Bessel`; uses section variables `{k r : ℕ}` only.

Arguments, in order: `{k r : ℕ}`; own `{Wp : Type*}`; `[NormedAddCommGroup Wp]` (no normed-space instance); explicit `ν`, a `Measure` on `Formalism.QuantumDeterminants.Mt k r`; explicit `(W : M_N → Wp)`. Result type `ENNReal`.

Value: the lower Lebesgue integral `∫⁻` over `x` (an element of `Mt k r`) with respect to `ν` of the square (natural power 2) of the `ENNReal` cast of the nnnorm `‖W (Matrix.of x)‖₊`.

## D46. `Formalism.MainNotions.S.rconv`

Definition in `section Bessel`; uses section variables `{k r : ℕ}` only.

Arguments, in order: `{k r : ℕ}`; own `{Wp : Type*}`; `[NormedAddCommGroup Wp]`; `[NormedSpace ℂ Wp]`; explicit `μG`, a `Measure` on `Formalism.QuantumDeterminants.Mt k r`; explicit `(e : M_N → ℂ)`; explicit `(W : M_N → Wp)`. Result type: functions `M_N → Wp`.

Value: the function sending `x` to the Bochner integral `∫` over `g` (in `Mt k r`) with respect to `μG` of the scalar `e (Matrix.of g)` acting by `•` on `W` evaluated at the matrix product `x * Matrix.of g`. (The real normed-space structure needed by `∫` comes from the complex one.)

## D47. `Formalism.MainNotions.S.ptHead`

Definition in `section Points` (this section has no `variable`s).

Arguments: `{K : Type*}` implicit, instance `[Zero K]` (unused in the body but part of the signature), explicit `(bs : List (K × ℕ))`. Result type `List (K × ℕ)`.

Value: `bs.dropLast` (`List.dropLast`, remove the last entry).

## D48. `Formalism.MainNotions.S.leadMinor`

Definition in `section Points`.

Arguments: `{N : ℕ}` implicit; explicit `A`, a square complex matrix indexed by `Fin N` on both sides; explicit `(l : ℕ)`; explicit `(hl : l ≤ N)`. Result type ℂ.

Value: the determinant (`.det`) of the `submatrix` of `A` obtained by reindexing both rows and columns along the embedding `Fin.castLE hl` from `Fin l` into `Fin N` (the upper-left $l\times l$ leading block).

## D49. `Formalism.MainNotions.S.Ml`

Definition in `section Points`.

Arguments: `(k r l : ℕ)` explicit. Result type ℕ.

Value: in ℕ, two times the truncated difference `r + 1 - l`, then plus `k`, then plus `1` (left-nested sums).

## D50. `Formalism.MainNotions.S.ptWeightFrom`

Definition in `section Points`, by pattern matching with structural recursion on the list argument.

Arguments: explicit `(k r : ℕ)` and explicit `(T T' : ℝ)`; the type after the colon is `ℕ → List (ℂ × ℕ) → ℝ`, so the remaining two arguments (an offset `a : ℕ` and a list) are unnamed explicit arguments matched by the equations.

Equations:
- on any offset and the empty list: value `1`;
- on offset `a` and a list whose head is the pair `(t, s)` and tail is `bs`: the product of a factor $F$ with the recursive call `ptWeightFrom k r T T'` at the new offset `a + s` and the tail `bs`, where $F$ is a non-dependent if-then-else on the conjunction of `s = 1` and `a + 1 = r + 1`:
  - true: the real number `Complex.normSq t` minus the product `T * T'`, raised to the natural power `k - 1`;
  - false: the norm `‖t‖` (a real) raised to the natural power `2 * s * E`, where $E$ is `Ml k r (a + s)` plus `s`, then minus `3` (truncated subtraction of 3 after the addition).

## D51. `Formalism.MainNotions.S.ptWeight`

Definition in `section Points`.

Arguments, in order: `(k r : ℕ)` explicit, `(T T' : ℝ)` explicit, `{i : ℕ}` implicit, `(p : Point ℂ i)` explicit (`Point` is `Formalism.MainNotions.S.Point`, a subtype of lists of pairs). Result type ℝ.

Value: `ptWeightFrom k r T T'` with starting offset `0` applied to the underlying list `p.1`.

## D52. `Formalism.MainNotions.S.PtLastOk`

Definition, valued in `Prop`, in `section Points`.

Arguments: `(r : ℕ)` explicit, `(T T' : ℝ)` explicit, explicit `p` of type `Point ℂ (r + 1)`.

Value: for every `t : ℂ`, if `p.1.getLast?` (`List.getLast?` of the underlying list) equals `some (t, 1)`, then `T * T'` is strictly less than `Complex.normSq t`.

## D53. `Formalism.MainNotions.S.beS`

Definition in `section Points`.

Arguments, in order: implicit `{n k : ℕ}`; explicit `(κ : ℝ)`; explicit `(r : ℕ)`; explicit `(lam : Fin n → ℝ)`; explicit `(T T' : ℝ)`; explicit `(u u' : Fin k → ℝ)`; explicit `(Y : ℝ)`. Result type ℝ.

Value: a product of two real factors.
- First factor: `κ` raised to the INTEGER power (zpow) $-(1 + 2r)$, written as the negation of `1 + 2 * (r : ℤ)` with `r` cast to ℤ.
- Second factor: `Real.sqrt` of the complex norm `‖·‖` of the quotient $(P(Y)\cdot P(Y+1)) / q(Y)$, where $P$ denotes `Formalism.QuantumDeterminants.capP` applied to the complexified vector `fun s => (lam s : ℂ)`, evaluated first at `(Y : ℂ)` and then at `(Y : ℂ) + 1`; these two values are multiplied, and the product is divided by `Formalism.QuantumDeterminants.qPoly` with arguments `T`, `T'`, `u`, `u'` evaluated at `(Y : ℂ)`. (Parsing: product then division, left associative.)

## D54. `Formalism.MainNotions.S.InterlaceS`

Definition, valued in `Prop`, in `section Points`.

Arguments, in order: implicit `{k n : ℕ}`; explicit `(hkn : k ≤ n)`; explicit `(u : Fin k → ℝ)`; explicit `(lam : Fin n → ℝ)`.

Value: a conjunction of two parts.
1. For every `(i : ℕ)` and every proof `(hi : i + 1 < k)`: `lam` at index $i$ (as an element of `Fin n`, proof by `omega` using `hi` and `hkn`) is strictly less than `u` at index $i$ (in `Fin k`, proof by `omega`), AND `u` at index $i+1$ (built with proof `hi`) is strictly less than `lam` at index $i$.
2. For every proof `(h : 0 < k)`: `lam` at index `k - 1` (in `Fin n`, proof by `omega`) is strictly less than `u` at index `k - 1` (in `Fin k`, proof by `omega`).

All indices are built with the anonymous constructor from a value and an `omega` proof. So $\lambda_i < u_i$ and $u_{i+1} < \lambda_i$ for $i+1<k$, and $\lambda_{k-1} < u_{k-1}$ when $k>0$.

## D55. `Formalism.MainNotions.S.vand`

Definition in `section Points`.

Arguments: implicit `{k : ℕ}`, explicit `(x : Fin k → ℝ)`. Result type ℝ.

Value: the Vandermonde-type product $\prod_{a} \prod_{b > a} (x_a - x_b)$: outer `∏ a : Fin k` over all of `Fin k`, inner `∏ b ∈ ...` over the finset `univ.filter` of those `b : Fin k` with `a < b`, of the difference `x a - x b`.

## D56. `Formalism.MainNotions.S.InLieHpk`

Definition, valued in `Prop`, in `section Smooth`. That section has the same `variable` line as `section Bessel`: `{k r : ℕ}`, `{H : Type*}`, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]`. Here the declaration has its own explicit `k r`, which shadow the section ones, so no section variables are taken. Notation $N$, $M_N$, $V_N$ as in D39.

Arguments: `(k r : ℕ)` explicit, `(X : M_N)` explicit.

Value: the matrix equation $X^{H}\,J + J\,X = 0$ where $J$ is `Formalism.QuantumDeterminants.Hpk k r` and $X^{H}$ is the conjugate transpose `Xᴴ`; i.e. `Xᴴ * J + J * X` equals the zero matrix.

## D57. `Formalism.MainNotions.S.dsig`

Definition in `section Smooth`; all section variables are used.

Arguments, in order: `{k r : ℕ}`, `{H : Type*}`, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]`, explicit `σ` (a map $M_N \to$ `H →L[ℂ] H`), explicit `(X : M_N)`, explicit `(v : H)`. Result type `H`.

Value: `deriv` (derivative of a function of one real variable) at the point `0` of the function sending `t : ℝ` to `σ` evaluated at the matrix exponential `NormedSpace.exp` of `(t : ℂ) • X` (real parameter cast to ℂ, scalar multiplication), applied to the vector `v`. That is, $\frac{d}{dt}\big|_{t=0}\,\sigma(\exp(tX))\,v$.

## D58. `Formalism.MainNotions.S.dsigW`

Definition in `section Smooth`, by pattern matching with structural recursion on a list.

Arguments: section variables `{k r : ℕ}`, `{H : Type*}`, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]`, then explicit `σ` (map $M_N \to$ `H →L[ℂ] H`); the type after the colon is a function type from `List` of $M_N$ to `H → H`, so two further unnamed explicit arguments (a list of matrices and a vector) are matched.

Equations:
- empty list, vector `v`: returns `v`;
- list with head `X` and tail `w`, vector `v`: returns `dsig σ X` applied to the recursive value `dsigW σ w v`.

So the word $X_1 X_2\cdots X_n$ acts as $d\sigma(X_1)\cdots d\sigma(X_n)v$ (last letter applied first).

## D59. `Formalism.MainNotions.S.IsCWCont`

Definition, valued in `Prop`, in `section Smooth`; all section variables are used.

Arguments, in order: `{k r : ℕ}`, `{H : Type*}`, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]`, then own `{Wp : Type*}`, `[NormedAddCommGroup Wp]`, then explicit `σ` (map $M_N \to$ `H →L[ℂ] H`), explicit `(B : H → Wp)`.

Value: there exist a real constant `C` and a list of words `Ws` (a list of lists of matrices in $M_N$) such that
1. every matrix `X` occurring in every word `w ∈ Ws` satisfies `InLieHpk k r X`; and
2. for every `v` in `smoothVecs σ` (implicit args given by the named arguments `k := k` and `r := r`), the norm `‖B v‖` is at most `C` times the `List.sum` of the list obtained by mapping each word `w` of `Ws` to `‖dsigW σ w v‖`.

## D60. `Formalism.MainNotions.S.IsBesselMapSm`

Definition, valued in `Prop`, in `section Smooth`; all section variables used.

Arguments, in order: `{k r : ℕ}`, `{H : Type*}`, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]`, own `{Wp : Type*}`, `[NormedAddCommGroup Wp]`, `[NormedSpace ℂ Wp]`, then explicit: `(z : V_N)`, `(ψ : M_N → ℂ)`, `σ` (map $M_N \to$ `H →L[ℂ] H`), `π` (map $M_N \to$ `Wp →L[ℂ] Wp`), `(B : H → Wp)`.

Value: a right-nested conjunction of four clauses (every occurrence of the smooth-vector set is `smoothVecs σ` with the named arguments `k := k` and `r := r`):
1. additivity on smooth vectors: for `v` and `w` both in the smooth-vector set, `B (v + w)` equals `B v + B w`;
2. homogeneity: for every `c : ℂ` and every smooth `v`, `B (c • v)` equals `c • B v`;
3. equivariance: for every `h` belonging to `Formalism.QuantumDeterminants.UWset k r z`, every `m` belonging to `Formalism.QuantumDeterminants.Nset k r` and every smooth `v`, `B` of the vector `σ (h * m) v` equals `ψ m • π h (B v)`;
4. `IsCWCont σ B` (with the named arguments `k := k` and `r := r`).

## D61. `Formalism.MainNotions.S.eucl`

Definition in `section Smooth`; it uses none of the section variables.

Arguments: `{N : ℕ}` implicit, `(v : Fin N → ℂ)` explicit. Result type ℝ.

Value: `Real.sqrt` of the finite sum over all `i` of `Complex.normSq (v i)` (the Euclidean norm $\sqrt{\sum_i |v_i|^2}$).

## D62. `Formalism.MainNotions.S.lA`

Definition in `section Smooth`; own explicit `k r` shadow the section ones, so no section variables. Notation as in D39.

Arguments, in order: `(k r : ℕ)`, `(z : V_N)`, `(g : M_N)`, `(a : Fin (r + 1))`, all explicit. Result type ℝ.

Value: `sInf` of the set of reals `t` such that there exists `y` in the complex linear span (`Submodule.span ℂ`) of the range of the family indexed by the subtype (`//` set-builder subtype notation) of those `b : Fin r` satisfying `b.val < a.val`, sending `b` to the standard basis vector `Formalism.QuantumDeterminants.bvec` at the index `Formalism.QuantumDeterminants.eI k r b.1`, with `t` equal to `eucl` of the vector `g⁻¹ *ᵥ (f - y)`, where `f` is `Formalism.QuantumDeterminants.fvec k r z a` and `g⁻¹` is the matrix inverse. In words: the distance, measured after applying $g^{-1}$, from `fvec k r z a` to the span of the first `a` basis vectors $e_b$ ($b<a$).

## D63. `Formalism.MainNotions.S.IsLoUni`

Definition, valued in `Prop`, in `section Cells`, whose `variable` line is `{K : Type*}` followed by `[CommRing K]`; both are used here and come first.

Arguments, in order: `{K : Type*}`, `[CommRing K]`, `{N : ℕ}`, explicit `L`, a square matrix over `K` with both index types `Fin N`.

Value: for all `i j` (indices in `Fin N`), the conjunction: (if `i < j` then the entry `L i j` is `0`) and (if `i = j` then `L i j` is `1`). Lower unitriangular.

## D64. `Formalism.MainNotions.S.IsUpUni`

Definition, valued in `Prop`, in `section Cells`.

Arguments, in order: `{K : Type*}`, `[CommRing K]`, `{N : ℕ}`, explicit `U`, a square matrix over `K` with both index types `Fin N`.

Value: for all `i j`: (if `j < i` then `U i j` is `0`) and (if `i = j` then `U i j` is `1`). Upper unitriangular.

## D65. `Formalism.MainNotions.S.IsInCell`

Definition, valued in `Prop`, in `section Cells`.

Arguments, in order: `{K : Type*}`, `[CommRing K]`, `{N : ℕ}`, explicit `Z`, a square matrix over `K` with both index types `Fin N`, explicit `(p : Point K N)` (the `Zero K` instance needed by `Point` comes from the ring structure).

Value: there exist two matrices `L` and `U`, both square matrices over `K` with index types `Fin N`, such that `IsLoUni L`, and `IsUpUni U`, and `Z` equals the product `L * ptMat p * U` (left associated; `ptMat` is `Formalism.MainNotions.S.ptMat`).

## D66. `Formalism.MainNotions.S.dimPiU`

Kind: `def`, at top level of the namespace (no section variables are in scope here; the enclosing file is a `noncomputable section`). Result type `ℕ`.

Arguments, in order: explicit `k : ℕ`; explicit `u`, a real vector indexed by `Fin k` (type `Fin k → ℝ`).

Value: the natural-number infimum `sInf` of a set of naturals `d`. A natural `d` belongs to the set exactly when there exist (one existential with four binders, in this order): a type `H` living in `Type` (universe 0, not `Type*`); an anonymous witness `_` of `NormedAddCommGroup H`; an anonymous witness `_` of `InnerProductSpace ℂ H` (these anonymous binders act as local instances); and a map `π` sending each complex square matrix indexed by `Fin k` to a continuous ℂ-linear endomorphism of `H` (type `H →L[ℂ] H`); such that both the module-local predicate `IsHCTypeU` applied to `k`, `u`, `π` holds (its `H` and instance arguments are implicit/inferred) and the `Module.finrank` of `H` over `ℂ` equals `d`. In words: the least finite dimension of a space carrying a representation of the given highest-weight type.

## D67. `Formalism.MainNotions.S.hsNormSq`

Kind: `def` at top level (no section variables). Result type `ℝ`.

Arguments, in order: implicit `{Wp Wq : Type*}` (two fresh universe levels); then instance arguments `[NormedAddCommGroup Wp]`, `[InnerProductSpace ℂ Wp]`, `[NormedAddCommGroup Wq]`, `[InnerProductSpace ℂ Wq]`, and `[FiniteDimensional ℂ Wq]`, in that order; then explicit `A`, a continuous ℂ-linear map from `Wq` to `Wp` (`Wq →L[ℂ] Wp`).

Value: the real part (`.re`) of the module-local Hilbert–Schmidt pairing `hsInner` applied to `A` and `A` (i.e. `hsInner A A`, a complex number; implicit and instance arguments inferred).

## D68. `Formalism.MainNotions.S.dimPi`

This is the first declaration of `section Kernel`, inside which `Formalism.BasicNotions` is opened (so `Ranks` and `HCParam` mean `Formalism.BasicNotions.Ranks` and `Formalism.BasicNotions.HCParam`). The section's `variable` block declares, in this order: implicit `R : Ranks`; implicit `F` and `E` of type `Type` (one group `{F E : Type}`); instances `[Field F]`, `[NumberField F]`, `[Field E]`, `[NumberField E]`, `[Algebra F E]`; implicit `sig`, an `F`-algebra hom from `E` to itself (`E →ₐ[F] E`); implicit `Word` and `Tau` of type `Type` (one group); instance `[Fintype Tau]`; implicit `{hc : Word → Tau → HCParam R}`; and explicit `s` whose type is the structure `Formalism.MainNotions.S.Draft.SData` applied to the seven arguments R, F, E, sig, Word, Tau, hc (in that order). Below, "the full Kernel prefix" means all of these binders, in this order and with these binder kinds (including `[Fintype Tau]`, which is always pulled in because `Tau` is).

Kind: `def`, result type `ℝ`.

Arguments: this declaration does NOT mention `s`, `F`, `E` or `sig`, so it takes only the section variables `{R : Ranks}`, then `{Word Tau : Type}`, then `[Fintype Tau]`, then `{hc}` (type as above), in that order, and finally its own explicit `u : Word`. (Hence `hc` is implicit, and later uses write it as the named argument `(hc := hc)`.)

Value: the product over all `τ : Tau` (Finset product over `Finset.univ`, written `∏ τ, …`) of the real cast of the natural number obtained by applying `dimPiU` (D66) to `R.k` and to the real vector sending `i` to the `ℚ`-to-`ℝ` cast of `(hc u τ).u i`, i.e. the `u`-component of the parameter `hc u τ` (a function `Fin R.k → ℚ`) cast pointwise from `ℚ` to `ℝ`. The cast to `ℝ` is the ordinary `ℕ → ℝ` coercion.

## D69. `Formalism.MainNotions.S.c0`

Kind: `def`, result type `ℝ`.

Arguments: the full Kernel prefix (see D68: R, F, E, the five field/number-field/algebra instances, sig, Word, Tau, `[Fintype Tau]`, hc, then explicit `s`), followed by explicit `u : Word`.

Value: the real number `s.volN u` times `s.volH u`, divided by `dimPi u` (D68), where `dimPi` receives the section's `hc` as the named implicit argument `(hc := hc)` (its other implicit arguments are inferred). Precisely: $(\text{volN}(u)\cdot \text{volH}(u)) / \text{dimPi}(u)$ with left-associated multiplication, then division.

## D70. `Formalism.MainNotions.S.Kmat`

Kind: `def`.

Arguments: the full Kernel prefix (ending with explicit `s`), then explicit `u` and `u'`, both of type `Word` (one binder group `(u u' : Word)`).

Result type: continuous ℂ-linear maps from `s.Cu u'` to `s.Cu u` (the `→L[ℂ]` arrow, source `s.Cu u'`, target `s.Cu u`).

Value: first three local instances are introduced with `haveI`, in this order, each by `FiniteDimensional.complete ℂ _`: completeness of `s.Cu u`, of `s.Cu u'`, and of `s.HH`. Then the result is a scalar multiple (`•`) of an operator. The scalar is the complex cast of the real number $(c_0(u)\, c_0(u'))^{-1/2}$, where $c_0$ is `c0 s` (D69), the product is `c0 s u * c0 s u'`, and the power is the real power `^` with real exponent `-(1 / 2 : ℝ)`; the whole is first ascribed type `ℝ` and then coerced to `ℂ`. The operator is the composition (`ContinuousLinearMap.comp`) of `ContinuousLinearMap.adjoint (s.Pu u)` (a map `s.HH → s.Cu u`) after `s.Pu u'` (a map `s.Cu u' → s.HH`), written as `(adjoint of s.Pu u).comp (s.Pu u')`.

## D71. `Formalism.MainNotions.S.KExpansion`

Kind: `def`, result type `Prop`.

Arguments: the full Kernel prefix (ending in explicit `s`), then explicit `(u u' : Word)`.

Value: `HasSum` of the family indexed by `t : s.Term u u'` given by `t ↦ s.aTerm u u' t`, with sum `Kmat s u u'` (D70). I.e. the unconditional sum of all terms equals the kernel operator.

## D72. `Formalism.MainNotions.S.KAbsConv`

Kind: `def`, result type `Prop`.

Arguments: the full Kernel prefix, then explicit `(u u' : Word)`.

Value: `Summable` of the real-valued family over `t : s.Term u u'` given by the (operator) norm `‖s.aTerm u u' t‖`.

## D73. `Formalism.MainNotions.S.KOf`

Kind: `def`.

Arguments: the full Kernel prefix (ending in explicit `s`), then explicit `(u u' : Word)`, then explicit `Φ`, a set of terms (type `Set (s.Term u u')`).

Result type: continuous ℂ-linear maps from `s.Cu u'` to `s.Cu u` (same as D70).

Value: the `tsum` (`∑'`) over the set-coerced subtype `t : Φ` (elements of `↥Φ`) of `s.aTerm u u' t.1` (the underlying term `t.1`).

## D74. `Formalism.MainNotions.S.RelevantZeroGramTerms`

Kind: `def`.

Arguments: the full Kernel prefix (ending in explicit `s`), then IMPLICIT `{u u' : Word}`. So it is used as `RelevantZeroGramTerms s`.

Result type: `Set (s.Term u u')`.

Value: the set-builder set of those `t` such that `s.relevant t`, and `s.Gterm t = 0` (equality in the field `F`), and not `s.FeqF t` — a three-fold conjunction in this order, `∧` right-associated, the last conjunct being a negation `¬`.

## D75. `Formalism.MainNotions.S.famNG`

Kind: `def`.

Arguments: the full Kernel prefix (ending in explicit `s`), then implicit `{u u' : Word}`.

Result type: `Set (s.Term u u')`.

Value: set-builder `{t | …}` where the condition is the conjunction (in order) of: `¬ s.isId t`; `s.Gterm t ≠ 0`; `¬ s.generic t`.

## D76. `Formalism.MainNotions.S.famG`

Kind: `def`.

Arguments: identical to D75 (full Kernel prefix, then implicit `{u u' : Word}`).

Result type: `Set (s.Term u u')`.

Value: set-builder `{t | …}` with condition the conjunction of: `¬ s.isId t`; `s.Gterm t ≠ 0`; `s.generic t` (not negated). Same as D75 except the last conjunct is not negated.

## D77. `Formalism.MainNotions.S.loopP`

Kind: `def`, result type `Prop`.

Arguments: the full Kernel prefix (ending in explicit `s`), implicit `{u u' : Word}`, then explicit `p : s.Pair u u'`.

Value: writing `a` for `s.pfst p` and `b` for `s.psnd p` (these are not local definitions; the Lean body uses the applications directly), the proposition is the right-nested conjunction of three parts: (1) `s.Gterm a ≠ 0`; (2) `s.Gterm b ≠ 0`; (3) a disjunction whose left side is `2 ≤ s.s0 p` (in `ℕ`) and whose right side is the parenthesized conjunction of four conjuncts, in this order: `s.generic a`, `s.generic b`, `s.s0 p = 1`, and the negation of `s.scalarPair p`.

## D78. `Formalism.MainNotions.S.scalarP`

Kind: `def`, result type `Prop`.

Arguments: the full Kernel prefix, implicit `{u u' : Word}`, explicit `p : s.Pair u u'`.

Value: with `a := s.pfst p` and `b := s.psnd p` as abbreviations (written out in Lean), the conjunction in this order: `s.generic a`, `s.generic b`, `s.s0 p = 1`, and `s.scalarPair p` (not negated).

## D79. `Formalism.MainNotions.S.pairsIn`

Kind: `def`.

Arguments: the full Kernel prefix, implicit `{u u' : Word}`, then explicit `Φ` of type `Set (s.Term u u')`.

Result type: `Set (s.Pair u u')`.

Value: set-builder over pairs `p` with condition: `s.pfst p` is in `Φ` and `s.psnd p` is in `Φ` (two membership conjuncts, first before second).

## D80. `Formalism.MainNotions.S.K2`

Kind: `def`.

Arguments: the full Kernel prefix (ending in explicit `s`), then explicit `(u u' : Word)`.

Result type: continuous ℂ-linear maps from `s.Cu u'` to `s.Cu u`.

Value: `KOf` (D73) applied to `s`, `u`, `u'` and to the set `RelevantZeroGramTerms s` (D74, whose implicit `u u'` are inferred).

## D81. `Formalism.MainNotions.S.Kgs`

Kind: `def`, result type `ℂ`.

Arguments: the full Kernel prefix, explicit `(u u' : Word)`, then explicit `w` and `w'` in one group, both of type `Point E (R.rS + 1)` (here `Point` is `Formalism.MainNotions.S.Point` and `R.rS` is `Formalism.BasicNotions.Ranks.rS`).

Value: a `tsum` (`∑'`) over the subtype of `s.Pair u u'` consisting of the `p` satisfying the right-nested conjunction (in order): `scalarP s p` (D78); `s.ptOf` of `s.pfst p` equals `w`; `s.ptOf` of `s.psnd p` equals `w'`. The subtype is written in `{p : … // …}` form. For a subtype element `p` (with underlying pair `p.1`), the summand is the product, associated to the left, of three complex factors: the complex cast of the real number `s.massPair p.1`; then `s.cTerm` applied to the first component `s.pfst p.1`; then `star` applied to `s.cTerm` of the second component `s.psnd p.1`.

## D82. `Formalism.MainNotions.S.IdCellDiag`

Kind: `def`, result type `Prop`.

Arguments: the full Kernel prefix (ending in explicit `s`), then explicit `u : Word`.

Value: `HasSum` of the family indexed by the subtype of `s.Term u u` (both word arguments equal to `u`) of those `t` with `s.isId t`, sending `t` to `s.aTerm u u t.1`, with sum the identity operator `ContinuousLinearMap.id ℂ (s.Cu u)`.

## D83. `Formalism.MainNotions.S.IdCellOff`

Kind: `def`, result type `Prop`.

Arguments: the full Kernel prefix, then explicit `(u u' : Word)`.

Value: `HasSum` of the family indexed by the subtype of `s.Term u u'` cut out by `s.isId t`, sending `t` to `s.aTerm u u' t.1`, with sum `0` (the zero operator). This is the last declaration of `section Kernel`.

## D84. `Formalism.MainNotions.S.realifyFun`

Kind: `def`, in `section Pinned`, which has no `variable`s.

Arguments: implicit `{m : ℕ}`; explicit `X`, a complex square matrix indexed by `Fin m` (a `Matrix` with both index types `Fin m` and entries in `ℂ`).

Result type: functions from the triple product `Fin m × Fin m × Bool` (right-nested product, i.e. `Fin m × (Fin m × Bool)`) to `ℝ`.

Value: the lambda taking `p` to: if the Boolean component `p.2.2` is true then the imaginary part (`.im`) of the entry `X p.1 p.2.1`, else the real part (`.re`) of that same entry. (The `if` is on the `Bool` coerced to a proposition.)

## D85. `Formalism.MainNotions.S.unrealify`

Kind: `def` (section Pinned, no variables).

Arguments: implicit `{m : ℕ}`; explicit `x` in the Euclidean space `EuclideanSpace ℝ` indexed by the triple product `Fin m × Fin m × Bool`.

Result type: complex square matrices indexed by `Fin m`.

Value: the matrix given as `fun i j => …` whose `(i, j)` entry is the complex number built by the anonymous constructor (`Complex.mk`) with real part `x (i, j, false)` and imaginary part `x (i, j, true)`.

## D86. `Formalism.MainNotions.S.lieOf`

Kind: `def` (section Pinned).

Arguments: implicit `{m : ℕ}`; explicit `S`, a set of complex square matrices indexed by `Fin m`.

Result type: a set of complex square matrices indexed by `Fin m`.

Value: the set of matrices `X` such that for every real `t`, the exponential `NormedSpace.exp` (the single-argument form, no explicit field argument) of the scalar multiple `(t : ℂ) • X` (the real `t` cast to `ℂ`) belongs to `S`.

## D87. `Formalism.MainNotions.S.lieE`

Kind: `def` (section Pinned).

Arguments: implicit `{m : ℕ}`; explicit `S`, a set of complex square matrices indexed by `Fin m`.

Result type: a real submodule (`Submodule ℝ`) of the Euclidean space `EuclideanSpace ℝ` over the index type `Fin m × Fin m × Bool`.

Value: `Submodule.span ℝ` of the image (`''`) of `lieOf S` (D86) under the function sending a matrix `X` to `(WithLp.equiv 2 _).symm` applied to `realifyFun X`, i.e. the function `realifyFun X` (D84) transported into the `L²` space by the inverse of the `WithLp` equivalence with exponent `2` (the underlying type argument left as `_`).

## D88. `Formalism.MainNotions.S.haarLie`

Kind: `def` (section Pinned). Let $N$ denote $2r+k+1$ (written in Lean in the order "two times r, plus k, plus one").

Arguments: implicit `{k r : ℕ}` (in that order); explicit `S`, a set of complex square matrices indexed by `Fin N`; explicit `κ : ENNReal`.

Result type: `Measure` on `Formalism.QuantumDeterminants.Mt k r` (which is the function type `Fin N → Fin N → ℂ`).

Value: `κ` scalar-multiplied (`•`) with `Measure.map f volume`, where `volume` is the canonical measure on the type `↥(lieE S)` (the submodule of D87, with `m := N`, coerced to a type) and `f` is the function taking `x` (an element of `lieE S`) to the function `fun i j => …` whose value at `i j` is the `(i, j)` entry of `NormedSpace.exp (unrealify ↑x)`, where `↑x` is `x` coerced to the ambient Euclidean space (written `(x : EuclideanSpace ℝ _)`) and `unrealify` is D85.

## D89. `Formalism.MainNotions.S.Rset`

Kind: `def` (section Pinned). Again $N = 2r+k+1$.

Arguments: explicit `k` and `r`, both `ℕ` (one group `(k r : ℕ)`); explicit `γ`, a complex square matrix indexed by `Fin N`.

Result type: a set of complex square matrices indexed by `Fin N`.

Value: the set-builder set of `g` such that `g` belongs to `Formalism.QuantumDeterminants.Nset k r` and the conjugate `γ * g * γ⁻¹` (matrix product, left-associated; `⁻¹` is the matrix inverse) also belongs to `Formalism.QuantumDeterminants.Nset k r`.

## D90. `Formalism.MainNotions.S.psiS`

Kind: `def` (section Pinned).

Arguments: explicit `D : Formalism.BasicNotions.D7`; explicit `z`, a function from `Fin M` to `ℂ`, where $M$ is the natural number twice `D.R.rS`, plus `D.R.k`, plus one (written in that order with `*` and `+`).

Result type: functions from complex square matrices indexed by `Fin M` to `ℂ`.

Value: the partial application of `Formalism.QuantumDeterminants.psi` to `D.R.k`, then `D.R.rS`, then `z`, then `c` (four arguments: `k := D.R.k`, `r := D.R.rS`, `z`, and `c`; the final matrix argument of `psi` is left unapplied), where `c` is the complex cast of the real number $2\kappa / (g_0 g_1)$ with $\kappa$ = `D.host.ka` (the real `Formalism.BasicNotions.Host.ka`) and $g_0, g_1$ the naturals `D.host.g 0` and `D.host.g 1` each cast to `ℝ`; precisely `2 * D.host.ka` divided by the product of the two casts, the whole ascribed `ℝ` and then coerced to `ℂ`. This ends `section Pinned`.

## D91. `Formalism.MainNotions.S.ampJ`

Kind: `def`, in `section Amp`, whose `variable` block is: implicit `{k r : ℕ}`; implicit `{H : Type*}`; instances `[NormedAddCommGroup H]` and `[InnerProductSpace ℂ H]`. As before, $N = 2r+k+1$.

Arguments, in order: the section variables `{k r : ℕ}` only (`H` and its instances are not mentioned, so not included); then own implicit `{Wp Wq : Type*}`; then instances `[NormedAddCommGroup Wp]`, `[NormedSpace ℂ Wp]`, `[CompleteSpace Wp]`, `[NormedAddCommGroup Wq]`, `[InnerProductSpace ℂ Wq]` (in that order; note `Wp` is only a complete normed space, `Wq` an inner product space); then explicit `ν`, a `Measure` on `Formalism.QuantumDeterminants.Mt k r`; explicit `c : ℝ`; explicit `Φ`, a function from complex square matrices indexed by `Fin N` to `Wp`; explicit `Φ'`, a function from the same matrices to `Wq`; explicit `γ`, a complex square matrix indexed by `Fin N`.

Result type: continuous ℂ-linear maps from `Wq` to `Wp`.

Value: the inverse of `(c : ℂ)` (complex cast, then `⁻¹`) scalar-multiplied (`•`) with the Bochner integral with respect to `ν` over `x : Mt k r` of the operator obtained by `ContinuousLinearMap.smulRight` from the functional `innerSL ℂ v` with `v = Φ' (Matrix.of x)` and the vector `Φ (γ * Matrix.of x)`; i.e. the rank-one operator $y \mapsto \langle \Phi'(x), y\rangle\, \Phi(\gamma x)$, where `Matrix.of x` turns the function `x` into a matrix, `innerSL ℂ v` is the continuous functional $\langle v,\cdot\rangle$, and `ContinuousLinearMap.smulRight` pairs that functional with the vector `Φ (γ * Matrix.of x)`.

## D92. `Formalism.MainNotions.S.fdegH`

Kind: `def` in section Amp, result type `ℝ`. $N = 2r+k+1$.

Arguments, in order: section variables `{k r : ℕ}`, `{H : Type*}`, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]` (all are used); then explicit `μG`, a `Measure` on `Formalism.QuantumDeterminants.Mt k r`; explicit `σ`, a function from complex square matrices indexed by `Fin N` to continuous ℂ-linear endomorphisms of `H` (`H →L[ℂ] H`); explicit `w : H`.

Value: `‖w‖ ^ 4` (natural power) divided by the integral with respect to `μG` over `x` of the square (`^ 2`, natural power) of the norm of the complex inner product (`⟪·,·⟫_ℂ`) of `w` and `σ (Matrix.of x) w`. In formula: $\|w\|^4 / \int |\langle w, \sigma(x) w\rangle|^2 \, d\mu_G(x)$.

## D93. `Formalism.MainNotions.S.eFun`

Kind: `def` in section Amp, result type `ℂ`. $N = 2r+k+1$.

Arguments, in order: `{k r : ℕ}`, `{H : Type*}`, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]` (section variables), then explicit `μG` (a `Measure` on `Formalism.QuantumDeterminants.Mt k r`), explicit `σ` (matrices indexed by `Fin N` to `H →L[ℂ] H`), explicit `w : H`, explicit `g`, a complex square matrix indexed by `Fin N`.

Value: the complex cast of the real `fdegH μG σ w` (D92) multiplied by `star` of the inner product `⟪w, σ g w⟫_ℂ`, i.e. $\mathrm{fdegH}(\mu_G,\sigma,w)\cdot \overline{\langle w, \sigma(g)w\rangle}$.

## D94. `Formalism.MainNotions.S.IsKFinHpk`

Kind: `def` in section Amp, result type `Prop`. $N = 2r+k+1$.

Arguments, in order: `{k r : ℕ}`, `{H : Type*}`, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]` (section variables), then explicit `σ` (from complex square matrices indexed by `Fin N` to `H →L[ℂ] H`), then explicit `v : H`.

Value: there exists `S : Submodule ℂ H` such that (right-nested conjunction, in order): `FiniteDimensional ℂ S` (on the coerced type); `v ∈ S`; and for every `g` in the intersection (`∩`) of the set `UH` (full name `Formalism.QuantumDeterminants.UH`) applied to the matrix `Formalism.QuantumDeterminants.Hpk k r` with the unitary group `Matrix.unitaryGroup` of index type `Fin N` over `ℂ` coerced to a set (written `(… : Set _)`), and for every `x ∈ S`, we have `σ g x ∈ S`. (Bounded quantifiers `∀ g ∈ …, ∀ x ∈ S, …`.)

## D95. `Formalism.MainNotions.S.IsKFin`

Kind: `def` in section Amp, result type `Prop`.

Arguments, in order: section variables `{H : Type*}`, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]` (but NOT `k`, `r`, which are not mentioned); then own implicit `{n : ℕ}`; explicit `ε : Fin n → Bool`; explicit `σ`, from complex square matrices indexed by `Fin n` to `H →L[ℂ] H`; explicit `v : H`.

Value: there exists a complex submodule `S` of `H` with `FiniteDimensional ℂ S`, `v ∈ S`, and `IsKStableOn ε σ S` (the module-local predicate from section Rep; its implicit/instance arguments inferred) — three conjuncts in this order.

## D96. `Formalism.MainNotions.S.rdM`

Kind: `def` in section Amp; no section variables are used (none of `k`, `r`, `H` appear).

Arguments, in order: implicit `{m : ℕ}`; implicit `{V : Type*}`; instances `[NormedAddCommGroup V]` and `[NormedSpace ℝ V]`; explicit `X`, a complex square matrix indexed by `Fin m`; explicit `f`, a function from such matrices to `V`.

Result type: functions from complex square matrices indexed by `Fin m` to `V`.

Value: `fun g => deriv φ 0`, where `φ` is the real-variable function sending `t : ℝ` to `f` applied to the product `g * e` where `e` is the exponential `NormedSpace.exp` of `(t : ℂ) • X` (right translation by the one-parameter subgroup; exponential is the one-argument `NormedSpace.exp`, `t` cast to `ℂ`), and `deriv` is evaluated at `0`.

## D97. `Formalism.MainNotions.S.ldM`

Kind: `def` in section Amp; same arguments and result type as D96 (implicit `{m : ℕ}`, implicit `{V : Type*}`, instances `[NormedAddCommGroup V]`, `[NormedSpace ℝ V]`, explicit matrix `X`, explicit `f`).

Value: `fun g => deriv φ 0` with `φ t` equal to `f` applied to the product `e * g`, where `e` is `NormedSpace.exp` of `(t : ℂ) • X`, i.e. the exponential now multiplies `g` on the LEFT.

## D98. `Formalism.MainNotions.S.rdWord`

Kind: `def` in section Amp, defined by pattern matching (structural recursion on the list); no section variables used.

Arguments: implicit `{m : ℕ}`, implicit `{V : Type*}`, instances `[NormedAddCommGroup V]`, `[NormedSpace ℝ V]`; then, as unnamed arguments of the declared type (matched by equations, not named binders): a list of complex square matrices indexed by `Fin m`, a function `f` from such matrices to `V`; the result is again a function from such matrices to `V` (the type is the curried arrow: list, then function, then matrix, to `V`).

Equations: on the empty list and `f`, return `f`; on `X :: w` and `f`, return `rdM X (rdWord w f)` (D96), i.e. the operators are applied with the head of the list outermost.

## D99. `Formalism.MainNotions.S.ldWord`

Kind: `def` in section Amp, by pattern matching; same signature shape as D98 (implicit `{m : ℕ}`, implicit `{V : Type*}`, instances `[NormedAddCommGroup V]`, `[NormedSpace ℝ V]`, then the list argument, the function argument, and resulting function from matrices to `V`).

Equations: on the empty list and `f`, return `f`; on `X :: w` and `f`, return `ldM X (ldWord w f)` (D97). This is the last declaration of `section Amp`.

## D100. `Formalism.MainNotions.S.IsCutS`

Kind: `def` at top level (after `end Amp`; no section variables), result type `Prop`.

Arguments: implicit `{k : ℕ}`; explicit `u` and `u'` (one group), both real vectors `Fin k → ℝ`; explicit `I : Set ℝ`.

Value: there exist `l : Fin k` and reals `a` and `b` (a single `∃` with binders `l : Fin k` and then the grouped reals `a b`) such that, as a right-nested conjunction in this order:
1. `u l ≠ u' l`;
2. `a ≤ b`;
3. `I` equals the closed interval `Set.Icc a b`;
4. the minimum of `-u l` and `-u' l` (`min`, with that argument order) is strictly less than `a`;
5. `b` is strictly less than the maximum of `-u l` and `-u' l` (`max`, same argument order);
6. for every `y ∈ I`, both `2 ≤ |y + u l|` and `2 ≤ |y + u' l|` (absolute values in `ℝ`, conjunction in that order).

## D101. `Formalism.MainNotions.S.LocBessel`

Kind: structure (a plain `structure`, no `extends`, no `deriving`), with two explicit parameters $k$ and $r$, both natural numbers, in that order: `(k r : ℕ)`.

Notation used here and in all later items: $N$ stands for the natural-number expression $2r+k+1$, which in Lean is always written out literally as `2 * r + k + 1` (no `let`, no abbreviation). "$N$-vector of Booleans/reals/complexes" means a function from `Fin` of that expression to `Bool`, to `ℝ`, or to `ℂ` respectively. $M_N$ denotes the type of complex matrices whose row and column index types are both `Fin` of that expression, i.e. Mathlib's `Matrix` with both index types equal to that `Fin` type and entries in `ℂ`. "$M_N$-family on $X$" means a function from $M_N$ to the bounded complex-linear endomorphisms `X →L[ℂ] X` of a type $X$. `Mt k r` is `Formalism.QuantumDeterminants.Mt k r` (the abbreviation for the function type underlying $M_N$). The three carrier types below are declared in `Type` (universe 0), not `Type*`.

Fields, in this exact order:

1. `ε` : an $N$-vector of Booleans.
2. `lam` : an $N$-vector of reals.
3. `hlam` : proof that `lam` satisfies `Formalism.QuantumDeterminants.IsHCParam` (its size argument `n` is implicit and inferred).
4. `z` : an $N$-vector of complex numbers.
5. `z'` : another $N$-vector of complex numbers.
6. `hz` : the conjunction of `Formalism.QuantumDeterminants.inWb k r z` and the strict inequality $0 <$ `Formalism.QuantumDeterminants.Tz` applied to `k`, `r`, `z`.
7. `hz'` : the same conjunction for `z'` (namely `inWb` of `z'`, and positivity of `Tz` at `z'`, both from the `QuantumDeterminants` namespace with explicit `k r`).
8. `u` : a function `Fin k → ℝ`.
9. `u'` : another function `Fin k → ℝ`.
10. `Hs` : a type, `Hs : Type`.
11. `hsN` : instance-implicit field (square-bracket binder) of type `NormedAddCommGroup Hs`.
12. `hsI` : instance-implicit field, `InnerProductSpace ℂ Hs`.
13. `hsC` : instance-implicit field, `CompleteSpace Hs`.
14. `σ` : an $M_N$-family on `Hs`.
15. `hσ` : proof of this module's predicate `IsDSHpk` with explicit arguments `k`, `r`, `ε`, `lam`, `σ` in that order (its Hilbert-space type is implicit, here `Hs`).
16. `Wp` : a type, `Wp : Type`.
17. `wpN` : instance-implicit, `NormedAddCommGroup Wp`.
18. `wpI` : instance-implicit, `InnerProductSpace ℂ Wp`.
19. `wpF` : instance-implicit, `FiniteDimensional ℂ Wp`.
20. `π` : an $M_N$-family on `Wp`.
21. `hπ` : proof of this module's predicate `IsHCTypeW` applied to `k`, `r`, `z`, `u`, `π` (in that order).
22. `Wq` : a type, `Wq : Type`.
23. `wqN` : instance-implicit, `NormedAddCommGroup Wq`.
24. `wqI` : instance-implicit, `InnerProductSpace ℂ Wq`.
25. `wqF` : instance-implicit, `FiniteDimensional ℂ Wq`.
26. `π'` : an $M_N$-family on `Wq`.
27. `hπ'` : proof of `IsHCTypeW` applied to `k`, `r`, then `z'`, `u'`, `π'`.
28. `c` : a complex number.
29. `μW` : a measure on `Mt k r` (Mathlib `MeasureTheory.Measure`, written `Measure` thanks to the open namespace).
30. `μW'` : another measure on `Mt k r`.
31. `hμW` : conjunction: this module's `IsHaarOn` holds for the set `Formalism.QuantumDeterminants.UWset k r z` and the measure `μW` (the `k r` of `IsHaarOn` are implicit), and `μW` of `Set.univ` equals $1$.
32. `hμW'` : the same statement with `z'` and `μW'` in place of `z` and `μW` (Haar on the `UWset` of `z'`, total mass one).
33. `κN` : an extended nonnegative real, type `ENNReal`.

Immediately after the structure, the source has an `attribute [instance]` command registering the nine projections `LocBessel.hsN`, `LocBessel.hsI`, `LocBessel.hsC`, `LocBessel.wpN`, `LocBessel.wpI`, `LocBessel.wpF`, `LocBessel.wqN`, `LocBessel.wqI`, `LocBessel.wqF` as global instances, so that for `L : LocBessel k r` the types `L.Hs`, `L.Wp`, `L.Wq` automatically carry their normed group, inner product space, completeness / finite-dimensionality structures in later declarations.

## D102. `Formalism.MainNotions.S.LocBessel.μN`

Kind: def. Arguments: implicit naturals `{k r : ℕ}`, then an explicit `(L : LocBessel k r)`. Result type: a measure on `Formalism.QuantumDeterminants.Mt k r`.

Value: this module's `haarLie` (whose `k r` are implicit) applied to the set `Formalism.QuantumDeterminants.Nset k r` and the scalar `L.κN`. Unfolded, this is $\kappa_N$ times the push-forward of Lebesgue (`volume`) measure on the real span `lieE` of the Lie algebra of `Nset k r` under the matrix exponential, but the definition is literally just the single application of `haarLie` to those two arguments.

## D103. `Formalism.MainNotions.S.LocBessel.J`

Kind: def. Arguments in order: implicit `{k r : ℕ}`; explicit `(L : LocBessel k r)`; explicit `F`, a function from $M_N$ to the bounded complex-linear maps (`→L[ℂ]`) with domain `L.Wq` and codomain `L.Wp`; explicit `g`, a matrix in $M_N$. Result type: the bounded complex-linear maps from `L.Wq` to `L.Wp`.

Value: `Formalism.QuantumDeterminants.besselJ` applied (after its implicit type and instance arguments, which are inferred from the registered instances of `L`) to the explicit arguments, in this order: `k`, `r`, `L.z`, `L.z'`, `L.c`, `L.π`, `L.π'`, then the three measures `L.μW`, `L.μN` (the def D102), `L.μW'`, and finally `F` and `g`.

## D104. `Formalism.MainNotions.S.KD`

Kind: def, inside `section KernelD`, whose only section variable is an explicit `(D : Formalism.BasicNotions.D7)`; it is the first argument. Arguments: `(D : Formalism.BasicNotions.D7)`, then two explicit words `u` and `u'`, both of type `D.what₂.Word`. Result type: the bounded complex-linear maps from `D.s.Cu u'` to `D.s.Cu u` (note the order: source is the space for `u'`, target the space for `u`).

Value: this module's `Kmat` applied to the data `D.s` and then `u` and `u'` (all implicit parameters of `Kmat`, i.e. ranks, fields, Word/Tau types, etc., are inferred from `D.s`).

## D105. `Formalism.MainNotions.S.ramCu`

Kind: def in `section KernelD`. Arguments: `(D : Formalism.BasicNotions.D7)` explicit, then `(u : D.what₂.Word)` explicit. Result type: a complex submodule of `D.s.Cu u`, i.e. `Submodule ℂ (D.s.Cu u)`.

Value: a double `Submodule.comap`. Let $e$ be the field `D.s_Cu u` (a complex linear equivalence from `D.s.Cu u` onto the submodule `(D.mem u).A.Mu0`, regarded as a type), coerced to a linear map (the type ascription is to the linear-map type `→ₗ[ℂ]` whose codomain is that same submodule `(D.mem u).A.Mu0` as a type). Let $\iota$ be `Submodule.subtype` of `(D.mem u).A.Mu0`, the inclusion of that submodule into its ambient function space. Then the result is the comap along $e$ of (the comap along $\iota$ of the submodule `(D.mem u).A.Mram` of the ambient space). Equivalently it is the set of $x$ in `D.s.Cu u` whose image under $e$, viewed in the ambient space, lies in `Mram`.

## D106. `Formalism.MainNotions.S.PiU`

Kind: def in `section KernelD`. Arguments: `(D : Formalism.BasicNotions.D7)` explicit, then `(u : D.what₂.Word)` explicit. Result type: bounded complex-linear endomorphisms of `D.s.Cu u`.

Value: the orthogonal projection of `D.s.Cu u` onto the subspace `ramCu D u` (D105), viewed as an endomorphism. Precisely: first a local instance is introduced with `haveI` stating that the subspace `ramCu D u` is complete, obtained from `FiniteDimensional.complete ℂ` applied to that subspace; then the value is the composite (`ContinuousLinearMap.comp`) of `Submodule.subtypeL` of `ramCu D u` (continuous inclusion into `D.s.Cu u`) after the projection written with dot notation as `(ramCu D u).orthogonalProjectionOnto` (the `Submodule` projection onto the subspace, landing in the subspace).

## D107. `Formalism.MainNotions.S.hsSqD`

Kind: def in `section KernelD`. Arguments: `(D : Formalism.BasicNotions.D7)` explicit, then explicit `u` and `u'` of type `D.what₂.Word`. Result type: `ℝ`.

Value: this module's `hsNormSq` (squared Hilbert–Schmidt norm, i.e. the real part of `hsInner A A`) applied to the operator `KD D u u'` from D104.

## D108. `Formalism.MainNotions.S.hsDiagD`

Kind: def in `section KernelD`. Arguments: `(D : Formalism.BasicNotions.D7)` explicit, then `(u : D.what₂.Word)` explicit. Result type: `ℝ`.

Value: `hsNormSq` of the endomorphism of `D.s.Cu u` given by $\Pi \circ ((K - \mathrm{id}) \circ \Pi)$, where $\Pi$ is `PiU D u` (D106), $K$ is `KD D u u` (D104 with both words equal to `u`) and $\mathrm{id}$ is `ContinuousLinearMap.id ℂ` on `D.s.Cu u`. The bracketing is: the outer composite is `(PiU D u).comp` applied to the inner composite, and the inner composite is the difference $K - \mathrm{id}$ composed (via `.comp`) with `PiU D u`.

## D109. `Formalism.MainNotions.S.LocBessel.beta`

Kind: def (outside the KernelD section, so it does not take `D`). Arguments in order: implicit `{k r : ℕ}`; explicit `(L : LocBessel k r)`; explicit `μsec`, a function from `ℂ` to complex square matrices indexed by `Fin (k + 1)` on both sides; explicit `F` and `F'` (two separate names in one binder), each a function from $M_N$ to bounded complex-linear maps from `L.Wq` into `L.Wp`. Result type: `ℂ`.

Value: a Bochner integral (`∫`, with respect to the default `volume` measure) over $p$ in the product type `(Fin r → ℂ) × ℂ` of the product of two complex factors:

- the real number `Formalism.QuantumDeterminants.bcWeight` evaluated at `k`, `r`, then $T$ = `Formalism.QuantumDeterminants.Tz k r L.z`, then $T'$ = the same `Tz` at `L.z'`, then the point `p`, cast to `ℂ`;
- times this module's `hsInner A B`, where $A$ is `L.J F` (D103) evaluated at the matrix $b(p)$ and $B$ is `L.J F'` evaluated at the same matrix $b(p)$; here $b(p)$ is `Formalism.QuantumDeterminants.bigCell` applied to `k`, `r`, the first component `p.1`, and the $(k+1)\times(k+1)$ matrix `μsec p.2` (`μsec` applied to the second component).

Recall `hsInner A B` is the sum over the standard orthonormal basis vectors $e_i$ of `L.Wq` of the inner product of $B e_i$ with $A e_i$ (first argument $B e_i$).

## D110. `Formalism.MainNotions.S.capC`

Kind: def. Arguments in order: implicit `{k r : ℕ}`; implicit `{V : Type*}` (a fresh universe variable); instance `[NormedAddCommGroup V]`; instance `[NormedSpace ℂ V]`; explicit `(Y : ℂ)`; explicit `F`, a function from $M_N$ to `V`. Result type: a function from $M_N$ to `V`.

Value: `Formalism.QuantumDeterminants.capelliH` applied to the Hermitian form matrix `Formalism.QuantumDeterminants.Hpk k r`, the shifted complex parameter $Y + (2r+k)/2$, and `F`. The shift is formed by casting the natural number $2r+k$ (written `2 * r + k` with type ascription `ℕ`) to `ℂ` and then dividing by `2` in `ℂ`; it is added to `Y`.

## D111. `Formalism.MainNotions.S.capW`

Kind: def by structural recursion (pattern matching on a list, equation-compiler style with two cases). Arguments before the colon, in order: implicit `{k r : ℕ}`; implicit `{V : Type*}` (fresh universe); instance `[NormedAddCommGroup V]`; instance `[NormedSpace ℂ V]`; explicit `(sgn : ℝ)`. Type after the colon: a function taking a `List ℂ`, then a function from $M_N$ to `V`, and returning a function from $M_N$ to `V`.

Equations:
- on the empty list and any `F`: the result is `F` itself;
- on a list with head `Y` and tail `w`, and a function `F`: the result is the function sending $g$ to the scalar multiple, by `sgn` cast to `ℂ`, of `capC Y (capW sgn w F) g`; here `capC` is D110 called with its implicit `k` and `r` given by the named arguments `k := k` and `r := r`, and the recursive call is `capW sgn w F`.

So capW with list $[Y_1,\dots,Y_m]$ equals $\mathrm{sgn}^m\,C_{Y_1}\cdots C_{Y_m} F$ with $C_Y$ = capC at $Y$.

## D112. `Formalism.MainNotions.S.brkW`

Kind: def. Arguments in order: implicit `{n : ℕ}`; explicit `(lam : Fin n → ℝ)`; explicit `(Ys : List ℝ)`. Result type: `ℝ`.

Value: the `List.prod` of the list obtained by `List.map` over `Ys` of the function sending each real `Y` to the norm `‖·‖` of `Formalism.QuantumDeterminants.capP` applied to the complex vector `fun s => (lam s : ℂ)` (coordinatewise cast of `lam` to `ℂ`) and the complex number `(Y : ℂ)`. Since `capP μ Y` is $\prod_s (Y+\mu_s)$, this is $\prod_{Y\in Ys}\,\bigl|\prod_s (Y+\lambda_s)\bigr|$.

## D113. `Formalism.MainNotions.S.IsCutoff`

Kind: def, a `Prop`. Single explicit argument `(χ : ℝ → ℝ)`.

Value: a conjunction of four statements (right-nested `∧`):
1. `ContDiff ℝ ∞ χ`, i.e. $C^\infty$ smoothness; here `∞` is the notation from `open scoped ContDiff` for smoothness of all finite orders (not the analytic level ω);
2. for every real $x$, $0 \le \chi(x)$ and $\chi(x) \le 1$ (one `∀ x` with an inner conjunction);
3. for every $x$ with $x \le 1/2$ (binder-predicate form `∀ x ≤ 1 / 2`), $\chi(x) = 0$;
4. for every $x$, if $1 \le x$ then $\chi(x) = 1$ (written as `∀ x`, then the hypothesis `1 ≤ x` as an implication).

## D114. `Formalism.MainNotions.S.isCutoff_exists`

Kind: theorem, no arguments. Statement: there exists a function `χ : ℝ → ℝ` with `IsCutoff χ` (D113).

Proof sketch: take $\chi(x) = $ `Real.smoothTransition` $(2x-1)$ and supply the four conjuncts via an anonymous constructor (`refine` with four holes).
- Smoothness: `Real.smoothTransition.contDiff` composed (`ContDiff.comp`) with smoothness of $x \mapsto 2x - 1$, built as `(contDiff_const.mul contDiff_id).sub contDiff_const`.
- Bounds: for each $x$, pair `Real.smoothTransition.nonneg` and `Real.smoothTransition.le_one`.
- Vanishing: for $x \le 1/2$ use `Real.smoothTransition.zero_of_nonpos`, the side condition $2x-1 \le 0$ by `linarith`.
- Equal to one: for $1 \le x$ use `Real.smoothTransition.one_of_one_le`, the side condition $1 \le 2x-1$ by `linarith`.

## D115. `Formalism.MainNotions.S.IsCC`

Kind: def, a `Prop`. Arguments in order: implicit `{V : Type*}` (fresh universe); instance `[NormedAddCommGroup V]`; instance `[NormedSpace ℂ V]`; explicit naturals `(k r : ℕ)`; explicit real `(A : ℝ)`; explicit natural `(mm : ℕ)`; explicit `F`, a function from $M_N$ to `V`. (Note that here `k r` are explicit and come after the `V` binders.)

Value: conjunction of
1. `Formalism.QuantumDeterminants.SmoothOnH` applied to `Formalism.QuantumDeterminants.Hpk k r` and `F`;
2. for every list `w` of matrices in $M_N$ (binder `∀ w : List` of $M_N$), if the length of `w` is at most `mm`, and if every `X` in `w` satisfies this module's `InLieHpk k r X`, then there exists a real constant `C` such that for every `g` belonging to `Formalism.QuantumDeterminants.UH` of the matrix `Hpk k r`, the norm of `rdWord w F g` (this module's iterated right derivative along the word `w`) is at most $C \cdot (1 + \sqrt{\textstyle\sum_i\sum_j |g_{ij}|^2})^{-A}$. Here the square root is `Real.sqrt`, the double sum is `∑ i, ∑ j` (Finset sums over the full index type) of `Complex.normSq (g i j)`, and the power is the real power (rpow) with exponent `-A`. The three hypotheses are curried implications in the order: length bound, then the Lie-algebra membership condition, then the existential.

## D116. `Formalism.MainNotions.S.IsKFinCoefH`

Kind: def, a `Prop`. Arguments in order:
- implicit `{k r : ℕ}`;
- implicit `{H : Type*}` (fresh universe), then instances `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]`, `[CompleteSpace H]`;
- implicit `{Wp Wq : Type*}` (one binder, two fresh universes), then instances `[NormedAddCommGroup Wp]`, `[InnerProductSpace ℂ Wp]`, `[CompleteSpace Wp]`, then `[NormedAddCommGroup Wq]`, `[InnerProductSpace ℂ Wq]` (no completeness or finite-dimensionality assumption on `Wq`);
- explicit `σ`, an $M_N$-family on `H` (function from $M_N$ to `H →L[ℂ] H`);
- explicit `f`, a function from $M_N$ to `Wq →L[ℂ] Wp`.

Value: there exist bounded linear maps `P : H →L[ℂ] Wp` and `Q : Wq →L[ℂ] H` (a single `∃` with two typed binders) such that
1. for every `w`, the vector `Q w` is K-finite in the sense of this module's `IsKFinHpk` for `σ` (with implicit `k`, `r` supplied as named arguments, `k := k` and `r := r`);
2. for every `x`, the vector `ContinuousLinearMap.adjoint P x` (Hilbert adjoint of `P`, a map from `Wp` to `H`, applied to `x`) is likewise `IsKFinHpk` for `σ` (again passing `k := k` and `r := r` by name);
3. for every `g`, `f g` equals `P.comp` applied to the composite `(σ g).comp Q`, i.e. $f(g) = P \circ \sigma(g) \circ Q$.
