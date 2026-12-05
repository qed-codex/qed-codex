---
module: "src/Formalism/LocalRingCardinality/DataTheta.lean"
declarations: ["Formalism.BasicNotions.TH.Ix", "Formalism.BasicNotions.TH.Mat", "Formalism.BasicNotions.TH.Jm", "Formalism.BasicNotions.TH.upq", "Formalism.BasicNotions.TH.sameBlock", "Formalism.BasicNotions.TH.instDecidableSameBlock", "Formalism.BasicNotions.TH.IsKC", "Formalism.BasicNotions.TH.IsPC", "Formalism.BasicNotions.TH.pR", "Formalism.BasicNotions.TH.posC", "Formalism.BasicNotions.TH.Eab", "Formalism.BasicNotions.TH.hsNorm", "Formalism.BasicNotions.TH.adjZ", "Formalism.BasicNotions.TH.conjR", "Formalism.BasicNotions.TH.IsLieAct", "Formalism.BasicNotions.TH.wtSub", "Formalism.BasicNotions.TH.hwSub", "Formalism.BasicNotions.TH.IsHW", "Formalism.BasicNotions.TH.KStable", "Formalism.BasicNotions.TH.OfType", "Formalism.BasicNotions.TH.casimir", "Formalism.BasicNotions.TH.GKMod", "Formalism.BasicNotions.TH.UGKMod", "Formalism.BasicNotions.TH.GrpData", "Formalism.BasicNotions.TH.GrpData.Kset", "Formalism.BasicNotions.TH.URep", "Formalism.BasicNotions.TH.KFin", "Formalism.BasicNotions.TH.IsDer", "Formalism.BasicNotions.TH.IsDerC", "Formalism.BasicNotions.TH.Smooth", "Formalism.BasicNotions.TH.CasEig", "Formalism.BasicNotions.TH.UgSpan", "Formalism.BasicNotions.TH.opE", "Formalism.BasicNotions.TH.DSRep", "Formalism.BasicNotions.TH.Ln", "Formalism.BasicNotions.TH.Pol", "Formalism.BasicNotions.TH.lineSign", "Formalism.BasicNotions.TH.linePos", "Formalism.BasicNotions.TH.lowB", "Formalism.BasicNotions.TH.raiB", "Formalism.BasicNotions.TH.omE", "Formalism.BasicNotions.TH.omAct", "Formalism.BasicNotions.TH.fockAct1", "Formalism.BasicNotions.TH.fockAct2", "Formalism.BasicNotions.TH.lineEquiv", "Formalism.BasicNotions.TH.lineEquiv_isLeft", "Formalism.BasicNotions.TH.omAct_apply", "Formalism.BasicNotions.TH.fockAct1_Eab", "Formalism.BasicNotions.TH.fockAct2_Eab", "Formalism.BasicNotions.TH.X_mul_pderiv_monomial", "Formalism.BasicNotions.TH.plusPart", "Formalism.BasicNotions.TH.minusPart", "Formalism.BasicNotions.TH.homog", "Formalism.BasicNotions.TH.FockData", "Formalism.BasicNotions.TH.FockData.π", "Formalism.BasicNotions.TH.FockData.act1", "Formalism.BasicNotions.TH.FockData.act2", "Formalism.BasicNotions.TH.FockData.J", "Formalism.BasicNotions.TH.IsIntw", "Formalism.BasicNotions.TH.rhoNC", "Formalism.BasicNotions.TH.blattner", "Formalism.BasicNotions.TH.rhoSq", "Formalism.BasicNotions.TH.normSq", "Formalism.BasicNotions.TH.IsParam", "Formalism.BasicNotions.TH.GapGe", "Formalism.BasicNotions.TH.GapGt", "Formalism.BasicNotions.TH.shiftNu", "Formalism.BasicNotions.TH.degW", "Formalism.BasicNotions.TH.cPair", "Formalism.BasicNotions.TH.ofBlocks", "Formalism.BasicNotions.TH.block", "Formalism.BasicNotions.TH.lamA", "Formalism.BasicNotions.TH.lamA'", "Formalism.BasicNotions.TH.lamM'", "Formalism.BasicNotions.TH.HypA", "Formalism.BasicNotions.TH.HypG", "Formalism.BasicNotions.TH.HypGm", "Formalism.BasicNotions.TH.UnitHW", "Formalism.BasicNotions.TH.JointHW", "Formalism.BasicNotions.TH.mcoef", "Formalism.BasicNotions.TH.eFun", "Formalism.BasicNotions.TH.ProvA", "Formalism.BasicNotions.TH.HSp", "Formalism.BasicNotions.TH.tauE", "Formalism.BasicNotions.TH.gramAt", "Formalism.BasicNotions.TH.GrpData.covU", "Formalism.BasicNotions.TH.SPar", "Formalism.BasicNotions.TH.TPar", "Formalism.BasicNotions.TH.TPar.ofWord", "Formalism.BasicNotions.TH.TPar.Interlace", "Formalism.BasicNotions.TH.HaarCd", "Formalism.BasicNotions.TH.parIdx", "Formalism.BasicNotions.ThetaX", "Formalism.BasicNotions.ThetaX.IsStable", "Formalism.BasicNotions.ThetaX.sphOff", "Formalism.BasicNotions.ThetaX.Bj", "Formalism.BasicNotions.ThetaX.Bm", "Formalism.BasicNotions.ThetaX.parOf", "Formalism.BasicNotions.ThetaX.carY", "Formalism.BasicNotions.ThetaX.petY", "Formalism.BasicNotions.ThetaX.dnY", "Formalism.BasicNotions.ThetaX.TieMY", "Formalism.BasicNotions.ThetaX.TieRowIsom", "Formalism.BasicNotions.ThetaX.TieIo", "Formalism.BasicNotions.ThetaX.TieBm"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "9860289ddc0c3401497d2c107627c9cba12a77bb06ce8e0de6325dcb623a674b", "reformalizer": "gpt-6.2-sol", "total": 118, "undecided": 13, "verified": 105, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib. The whole file is one `noncomputable section`. It is organized as follows.

1. Lines up to D89 sit in the namespace `Formalism.BasicNotions.TH`, with `open Matrix MeasureTheory`. Inside it:
    * `section Modules` (D15–D21) declares implicit `{p q : ℕ}`, an implicit type `{V : Type*}`, and instances `[AddCommGroup V]` and `[Module ℂ V]`.
    * `section Analytic` (D27–D33) declares implicit `{p q : ℕ}`, explicit `(T : GrpData p q)`, an implicit type `{H : Type*}`, `[NormedAddCommGroup H]` and `[InnerProductSpace ℂ H]`.
    * `section RuleR` (D47–D55) opens `MvPolynomial`.
    * `section Grading` (D56–D58) declares an implicit `{σ : Type*}`.
    * `section FockDefs` (D60–D62) declares the variables stated in those entries.

   Every other declaration carries its own binders.
2. The namespace is then closed, and `Formalism.BasicNotions` is reopened with `open MeasureTheory`. The def `Formalism.BasicNotions.Host.cmStar`, which equips the field `H.E` of a host `H` with a `StarRing` structure, becomes a local instance.
    * Inside, `namespace TH` (D90–D101) contains `namespace TPar` with its own variables.
    * Then `open TH`.
    * `TH.HaarCd` and `TH.parIdx` (D102–D103) are declared from `Formalism.BasicNotions` with the explicit `TH.` prefix.
    * Then come the structure `ThetaX` (D104) and `namespace ThetaX` (D105–D118), with section variables an implicit `D` of type `D7` and an explicit `X` of type `ThetaX D`.

Rule for section variables (Lean 4):
* Definitions, abbrevs, structures and instances take exactly the section variables used by their header or body, including instances found by instance resolution.
* Theorems take the variables mentioned in their statement, plus instance variables whose variables are all included.
* Taken section variables come first, in `variable` order, then the declaration's own binders.

Each entry below lists its full argument list.

Global notation:
* `Ix p q` is the index type `Fin p ⊕ Fin q`, with "left" indices `.inl i` and "right" indices `.inr j`.
* `Mat p q` is the type of complex square matrices indexed by `Ix p q`.
* `ᴴ` is the conjugate transpose.
* `GL (Ix p q) ℂ` is the group of invertible matrices.
* `D7` is a structure (from context) bundling a host field `D.host.E`, cusp data `D.cd`, combinatorial data `D.what₂`, and similar.
* `HSpace E` is a type in `Type 1` attached to a CM number field $E$ with a star ring structure.

## D1. `Formalism.BasicNotions.TH.Ix`

An `abbrev` (reducible definition) taking two explicit natural numbers $p$ and $q$ (binder `(p q : ℕ)`) and returning a type (in `Type`). Its value is the disjoint sum of the two finite index types: `Fin p` on the left and `Fin q` on the right, i.e. $\mathrm{Ix}(p,q) = \mathrm{Fin}\,p \sqcup \mathrm{Fin}\,q$ formed with the sum-type constructor `⊕`. Elements are therefore either `Sum.inl i` with `i : Fin p` (the "first block") or `Sum.inr j` with `j : Fin q` (the "second block"). Being an abbrev, it unfolds transparently to the sum type everywhere.

## D2. `Formalism.BasicNotions.TH.Mat`

An `abbrev` with explicit arguments `(p q : ℕ)`, of type `Type`. Its value is the type of square complex matrices whose rows and columns are both indexed by `Ix p q`, i.e. `Matrix` applied to `Ix p q` (rows), `Ix p q` (columns) and the field `ℂ`. Informally, $(p+q)\times(p+q)$ complex matrices with a distinguished $p \mid q$ block decomposition.

## D3. `Formalism.BasicNotions.TH.Jm`

A definition with explicit arguments `(p q : ℕ)` and result type `Mat p q`. It is defined to be the external matrix `Formalism.UG.Jpq` applied to `p` and `q`. (From the imported context: `Formalism.UG.Jpq p q` is the matrix indexed by `Fin p ⊕ Fin q` built with `Matrix.fromBlocks` from the four blocks identity, zero, zero, minus identity — so it is the signature matrix $J_{p,q} = \mathrm{diag}(I_p, -I_q)$.) No further computation; the value is literally that application, typed as `Mat p q`.

## D4. `Formalism.BasicNotions.TH.upq`

A definition with explicit `(p q : ℕ)` returning `Set (Mat p q)`. It is the set-builder set of all matrices $X$ satisfying
$$X^{\mathsf H} J + J X = 0,$$
where $J$ stands for `Jm p q` and $X^{\mathsf H}$ is the conjugate transpose (the postfix `ᴴ` operator, `Matrix.conjTranspose`). Precisely the condition is: (conjugate transpose of X) times `Jm p q`, plus `Jm p q` times X, equals `0`. Here the sum is the matrix sum and products are matrix products. This is the Lie algebra $\mathfrak{u}(p,q)$.

## D5. `Formalism.BasicNotions.TH.sameBlock`

A definition with implicit arguments `{p q : ℕ}` and type `Ix p q → Ix p q → Prop` (two unnamed explicit arguments, defined by pattern matching on both). The three equations, in order:
- if both arguments are of the form `.inl _` (left summands, contents ignored), the value is `True`;
- if both are of the form `.inr _` (right summands), the value is `True`;
- every other pair (wildcard `_, _`, i.e. one left and one right) gives `False`.

So `sameBlock a b` says that $a$ and $b$ lie in the same block of the $p\mid q$ splitting.

## D6. `Formalism.BasicNotions.TH.instDecidableSameBlock`

An anonymous `instance` (auto-named `instDecidableSameBlock`) with implicit arguments `{p q : ℕ}` and explicit arguments `(a b : Ix p q)`, of type `Decidable (sameBlock a b)`. It is built by a tactic block: first perform case analysis on `a` (`cases a`), then on each resulting goal case analysis on `b` (`cases b`), giving four goals (inl/inl, inl/inr, inr/inl, inr/inr); in each goal unfold the definition with `simp only [sameBlock]`, which reduces the proposition to `Decidable True` or `Decidable False`; finally each goal is closed by `infer_instance`. The tactics are chained with `<;>` so each step applies to all goals produced by the previous one.

## D7. `Formalism.BasicNotions.TH.IsKC`

A definition with implicit `{p q : ℕ}` and explicit `(X : Mat p q)`, returning `Prop`. It states: for all indices `a` and `b` (in `Ix p q`), if `sameBlock a b` does not hold, then the entry `X a b` is `0`. In words, $X$ is block-diagonal with respect to the $p\mid q$ splitting ("lies in the complexified $\mathfrak k$"). The binders are `∀ a b`, then the hypothesis `¬ sameBlock a b`, then the conclusion about the entry.

## D8. `Formalism.BasicNotions.TH.IsPC`

A definition with implicit `{p q : ℕ}` and explicit `(X : Mat p q)`, returning `Prop`. It is the complementary condition to D7: for all `a b`, if `sameBlock a b` holds, then the entry of $X$ at row `a`, column `b` equals `0`. So $X$ has vanishing diagonal blocks (only off-diagonal blocks, "lies in $\mathfrak p$").

## D9. `Formalism.BasicNotions.TH.pR`

A definition with explicit `(p q : ℕ)` returning `Set (Mat p q)`. It is the set of matrices $X$ such that $X$ belongs to `upq p q` (D4) and `IsPC X` holds (D8), written as a set-builder with a conjunction. This is the real subspace $\mathfrak p_{\mathbb R} = \mathfrak u(p,q)\cap \mathfrak p$.

## D10. `Formalism.BasicNotions.TH.posC`

A definition with implicit `{p q : ℕ}` and type `Ix p q → Ix p q → Prop`, defined by pattern matching on the two arguments:
- left/left: for `.inl i` and `.inl j` the value is `i < j` (order on `Fin p`);
- right/right: for `.inr i` and `.inr j` the value is `i < j` (order on `Fin q`);
- all other combinations (wildcards): `False`.

It singles out the "positive compact roots": pairs in the same block with strictly increasing index.

## D11. `Formalism.BasicNotions.TH.Eab`

A definition with implicit `{p q : ℕ}` and explicit `(a b : Ix p q)`, returning `Mat p q`. Its value is the matrix unit `Matrix.single a b 1`: the matrix whose only nonzero entry is a `1` at position (row `a`, column `b`).

## D12. `Formalism.BasicNotions.TH.hsNorm`

A definition with implicit `{p q : ℕ}` and explicit `(X : Mat p q)`, returning a real number (`ℝ`). Its value is the real square root (`Real.sqrt`) of the double finite sum over all row indices `a` and column indices `b` of the squared norm of the entry: 
$$\mathrm{hsNorm}(X) = \sqrt{\textstyle\sum_a \sum_b \lVert X_{ab}\rVert^2},$$
with the outer sum over `a`, the inner over `b`, the norm `‖·‖` on `ℂ` and the exponent `2` as a natural-number power. This is the Hilbert–Schmidt (Frobenius) norm.

## D13. `Formalism.BasicNotions.TH.adjZ`

A definition with implicit `{p q : ℕ}` and explicit `(Z : Mat p q)`, returning `Mat p q`. Writing $J$ for `Jm p q`, its value is the product $J \cdot Z^{\mathsf H} \cdot J$, parsed left-associatively, i.e. $(J Z^{\mathsf H}) J$, where $Z^{\mathsf H}$ is the conjugate transpose `Zᴴ`. This is the adjoint of $Z$ with respect to the indefinite form defined by $J$.

## D14. `Formalism.BasicNotions.TH.conjR`

A definition with implicit `{p q : ℕ}` and explicit `(Z : Mat p q)`, returning `Mat p q`. Its value is the negation of `adjZ Z` (D13), i.e. $-(J Z^{\mathsf H} J)$. This is the conjugation of $\mathfrak{gl}$ fixing the real form $\mathfrak u(p,q)$.

## D15. `Formalism.BasicNotions.TH.IsLieAct`

Inside `section Modules`. Arguments, in order: the section variables `{p q : ℕ}`, `{V : Type u_1}` (from `Type*`), the instance arguments `[AddCommGroup V]` and `[Module ℂ V]`, and then the explicit argument `act`. Its type, which we call $\mathcal L$ below, is the type of $\mathbb C$-linear maps (the bundled arrow `→ₗ[ℂ]`) whose domain is the matrix space `Mat p q` and whose codomain is the endomorphism algebra `Module.End ℂ V`. Result type `Prop`.

The statement: for all matrices `X` and `Y` (in `Mat p q`), applying `act` to the commutator $XY - YX$ (matrix product) gives the commutator of the endomorphisms, i.e.
$$\mathrm{act}(XY - YX) = \mathrm{act}X \cdot \mathrm{act}Y - \mathrm{act}Y\cdot \mathrm{act}X,$$
where on the right `*` is multiplication (composition) in `Module.End ℂ V`. So `act` is a Lie algebra representation.

## D16. `Formalism.BasicNotions.TH.wtSub`

In `section Modules`. Arguments: `{p q : ℕ} {V : Type u_1} [AddCommGroup V] [Module ℂ V]`, then explicit `act` of type $\mathcal L$ (the linear maps from matrices to endomorphisms, as in D15) and explicit `μ`, a function from `Ix p q` to `ℚ`. Result type `Submodule ℂ V`.

Value: the infimum (indexed `⨅`) over all `a : Ix p q` of the kernel (`LinearMap.ker`) of the endomorphism
$$\mathrm{act}(E_{aa}) - \mu(a)\cdot \mathrm{id},$$
where $E_{aa}$ is `Eab a a` (D11), $\mu(a)$ is the rational `μ a` cast to `ℂ` (written as a type ascription to `ℚ` followed by a coercion to `ℂ`), the scalar action is `•`, and the identity is `LinearMap.id`. Thus it is the $\mu$-weight space: vectors on which each diagonal unit $E_{aa}$ acts by the scalar $\mu(a)$.

## D17. `Formalism.BasicNotions.TH.hwSub`

In `section Modules`. Same argument list as D16: `{p q : ℕ} {V : Type u_1} [AddCommGroup V] [Module ℂ V]`, explicit `act` of type $\mathcal L$ (as in D15) and explicit `μ : Ix p q → ℚ`. Result type `Submodule ℂ V`.

Value: the meet (`⊓`) of two submodules. The first is `wtSub act μ`. The second is a triple indexed infimum: over all `a`, over all `b`, and over proofs (anonymous binder `_`) of `posC a b`, of the kernel of `act (Eab a b)`. So it consists of $\mu$-weight vectors annihilated by every positive compact root vector $E_{ab}$ (with `posC a b`).

## D18. `Formalism.BasicNotions.TH.IsHW`

In `section Modules`. Arguments: `{p q : ℕ} {V : Type u_1} [AddCommGroup V] [Module ℂ V]`, then explicit `act` of type $\mathcal L$ (D15), explicit `μ : Ix p q → ℚ`, and explicit `(v : V)`. Result `Prop`.

Value: the conjunction of `v ≠ 0` and membership of `v` in `hwSub act μ` (D17). I.e. $v$ is a (nonzero) highest-weight vector of weight $\mu$.

## D19. `Formalism.BasicNotions.TH.KStable`

In `section Modules`. Arguments: `{p q : ℕ} {V : Type u_1} [AddCommGroup V] [Module ℂ V]`, explicit `act` of type $\mathcal L$ (D15), explicit `(W : Submodule ℂ V)`. Result `Prop`.

Statement: for every matrix `X`, if `IsKC X` (D7) holds, then for every `w` in `W` (bounded binder `∀ w ∈ W`), the vector `act X w` lies in `W`. That is, $W$ is stable under the block-diagonal part $\mathfrak k$.

## D20. `Formalism.BasicNotions.TH.OfType`

In `section Modules`. Arguments: `{p q : ℕ} {V : Type u_1} [AddCommGroup V] [Module ℂ V]`, then explicit `act` of type $\mathcal L$ (D15), explicit `μ : Ix p q → ℚ`, explicit `(v : V)`. Result `Prop`.

Statement: there exists a submodule `W : Submodule ℂ V` such that all of the following hold (a right-nested conjunction, in this order):
1. `W` (coerced to a type) is finite-dimensional over `ℂ` (`FiniteDimensional ℂ W`);
2. `v ∈ W`;
3. `KStable act W` (D19);
4. for every weight `ν : Ix p q → ℚ` and every vector `w : V` (both explicit universally quantified, in that order), if `w ∈ W` and `IsHW act ν w` (D18), then `ν = μ`.

So $v$ lies in a finite-dimensional $\mathfrak k$-stable subspace whose only highest weight is $\mu$ ("$v$ is of $K$-type $\mu$").

## D21. `Formalism.BasicNotions.TH.casimir`

In `section Modules`. Arguments: `{p q : ℕ} {V : Type u_1} [AddCommGroup V] [Module ℂ V]`, explicit `act` of type $\mathcal L$ (as in D15). Result type `Module.End ℂ V`.

Value: the double finite sum over `a` (outer) and `b` (inner) in `Ix p q` of the product (composition) of `act (Eab a b)` with `act (Eab b a)`:
$$\Omega = \sum_a\sum_b \mathrm{act}(E_{ab})\,\mathrm{act}(E_{ba}).$$
This is the image of the Casimir element of $\mathfrak{gl}_{p+q}$.

## D22. `Formalism.BasicNotions.TH.GKMod`

A `structure` with explicit parameters `(p q : ℕ)` (a $(\mathfrak g, K)$-module for $U(p,q)$). Fields, in order:
1. `V : Type` — the carrier (in universe `Type`, i.e. `Type 0`).
2. `acg` — an instance-implicit field (bracketed) of type `AddCommGroup V`.
3. `mod` — an instance-implicit field (bracketed) of type `Module ℂ V`.
4. `act` — a $\mathbb C$-linear map (arrow `→ₗ[ℂ]`) whose domain is the matrix space `Mat p q` and whose codomain is the endomorphism algebra of `V` over `ℂ` (`Module.End`).
5. `lie : IsLieAct act` (D15).
6. `kfin` — for every `v` (in `V`) there exists `W : Submodule ℂ V` with `FiniteDimensional ℂ W`, `v ∈ W`, and `KStable act W` (a three-fold conjunction in this order). I.e. every vector is $K$-finite.
7. `wts` — for every `v`, `v` belongs to the supremum (indexed `⨆`) over all `μ : Ix p q → ℚ` of `wtSub act μ` (D16). I.e. $V$ is spanned by weight spaces.

Context: immediately after, the line `attribute [instance] GKMod.acg GKMod.mod` registers the two bracketed fields as global instances.

## D23. `Formalism.BasicNotions.TH.UGKMod`

A `structure` with explicit parameters `(p q : ℕ)` (a unitarizable $(\mathfrak g,K)$-module). Fields, in order:
1. `M : GKMod p q` (D22).
2. `ip` — a sesquilinear form on the carrier `M.V`: its type is a conjugate-linear map (`→ₗ⋆[ℂ]`, semilinear for `starRingEnd ℂ`) from `M.V` into the space of $\mathbb C$-linear maps `M.V →ₗ[ℂ] ℂ`. Hence it is conjugate-linear in the first argument and linear in the second.
3. `herm` — for all `x y`, `star (ip x y)` equals `ip y x` (Hermitian symmetry).
4. `pos` — for all `x`, if `x ≠ 0` then `0` is strictly less than the real part `(ip x x).re` (positive definiteness).
5. `adj` — for all `Z x y` (a matrix and two vectors, in that order), the form evaluated at `M.act Z x` and `y` equals the form evaluated at `x` and `M.act (adjZ Z) y` (D13), i.e. $\langle Zx, y\rangle = \langle x, \mathrm{adjZ}(Z) y\rangle$.

## D24. `Formalism.BasicNotions.TH.GrpData`

A `structure` with explicit parameters `(p q : ℕ)`, packaging a double cover $\widetilde{U}(p,q)$ (the metaplectic-type cover on which $\sqrt{\det}$ is defined) with its topology, Haar measure and exponential. Fields, in order:
1. `G : Type` (universe `Type 0`).
2. `grp` — instance-implicit field `[Group G]`.
3. `top` — instance-implicit field `[TopologicalSpace G]`.
4. `tgrp` — instance-implicit field `[IsTopologicalGroup G]`.
5. `ms` — instance-implicit field `[MeasurableSpace G]`.
6. `bs` — instance-implicit field `[BorelSpace G]`.
7. `haar : Measure G` (a `MeasureTheory.Measure`).
8. `isHaar` — instance-implicit field asserting `haar.IsHaarMeasure` (i.e. `MeasureTheory.Measure.IsHaarMeasure haar`).
9. `cov` — a monoid homomorphism (`→*`) from `G` to the general linear group `GL (Ix p q) ℂ`.
10. `sq` — a monoid homomorphism from `G` to the units `ℂˣ`.
11. `cov_mem` — for every `x`, `cov x` belongs to `Formalism.UG.Upq p q`. (Context: `Formalism.UG.Upq p q` is a `Subgroup` of `GL (Fin p ⊕ Fin q) ℂ`, defined as `Formalism.UG.UJ (starRingEnd ℂ) (Formalism.UG.Jpq p q)`, the unitary group of the Hermitian form with Gram matrix $J_{p,q}$, i.e. $U(p,q)$.)
12. `sq_sq` — for every `x`: the square of `sq x` (first viewed in `ℂˣ`, then coerced to `ℂ`) equals the determinant (`.det`) of the matrix underlying `cov x` (coerce `cov x` as an element of `GL (Ix p q) ℂ` to `Mat p q`). So $\mathrm{sq}(x)^2 = \det \mathrm{cov}(x)$.
13. `bij` — for every `g` in `Formalism.UG.Upq p q` (bounded binder; `g` is an element of the general linear group), for every unit `w : ℂˣ`, if the square of `w` (coerced to `ℂ`) equals the determinant of the matrix of `g` (coerced from the general linear group to `Mat p q`), then there exists a unique `x` (`∃!`) with `cov x = g` and `sq x = w`. So $x\mapsto(\mathrm{cov}\,x,\mathrm{sq}\,x)$ is a bijection onto pairs $(g,w)$ with $w^2=\det g$.
14. `emb` — the map sending `x : G` to the pair `(cov x, sq x)` (in the product of `GL (Ix p q) ℂ` and `ℂˣ`) is a topological embedding (`Topology.IsEmbedding`).
15. `expt : Mat p q → G` — the exponential lift.
16. `expt_cov` — for every `X` in `upq p q` (bounded binder), the matrix of `cov (expt X)` (coerced via the general linear group into `Mat p q`) equals `NormedSpace.exp X` (the exponential series of $X$, no explicit field argument).
17. `expt_cont` — `ContinuousOn expt (upq p q)`.
18. `expt_zero` — `expt 0 = 1`.
19. `expt_add` — for every `X ∈ upq p q` and all reals `s t : ℝ` (bound in that order), writing $e$ for `expt`: $e((s+t)\cdot X) = e(s\cdot X)\, e(t\cdot X)$, where `•` is real scalar multiplication on matrices and the right side is the product in `G`.

Context: afterwards the line `attribute [instance]` registers `GrpData.grp`, `GrpData.top`, `GrpData.tgrp`, `GrpData.ms`, `GrpData.bs` and `GrpData.isHaar` as instances.

## D25. `Formalism.BasicNotions.TH.GrpData.Kset`

A definition (in the `GrpData` namespace, so usable as `T.Kset`) with implicit `{p q : ℕ}` and explicit `(T : GrpData p q)`, returning `Set T.G`. It is the set of `x` (in `T.G`) such that `IsKC` (D7) holds for the matrix of `T.cov x`, where `T.cov x` is regarded as an element of `GL (Ix p q) ℂ` and then coerced to `Mat p q`. So it is the preimage of the block-diagonal subgroup $K = U(p)\times U(q)$.

## D26. `Formalism.BasicNotions.TH.URep`

A `structure` with implicit parameters `{p q : ℕ}` and explicit parameter `(T : GrpData p q)` — a strongly continuous unitary representation of `T.G` on a Hilbert space. Fields, in order:
1. `H : Type` (universe `Type 0`).
2. `nacg` — instance-implicit field `[NormedAddCommGroup H]`.
3. `ips` — instance-implicit field `[InnerProductSpace ℂ H]`.
4. `cs` — instance-implicit field `[CompleteSpace H]`.
5. `π` — a monoid homomorphism from `T.G` to the monoid (under composition) of continuous $\mathbb C$-linear operators `H →L[ℂ] H`.
6. `isom` — for all `g x` (group element, vector), the norm of `π g x` equals the norm of `x` (each operator is an isometry).
7. `cont` — for every `x`, the orbit map `fun g => π g x` (from `T.G` to `H`) is `Continuous`.

Context: afterwards an `attribute [instance]` line registers the three bracketed fields (`nacg`, `ips` and `cs`, prefixed by the structure name) as instances.

## D27. `Formalism.BasicNotions.TH.KFin`

This is the first definition of `section Analytic`, whose `variable` line declares, in this order: implicit naturals $p, q$; an explicit `T : GrpData p q`; an implicit type `H` (in an arbitrary universe, written `Type*`, so `H : Type u_1`); and two instance arguments, `[NormedAddCommGroup H]` followed by `[InnerProductSpace ℂ H]` (the latter sits over the seminormed group coming from the former). Every definition D27–D33 below mentions `T` (through `T.G`, `T.Kset`, `T.expt` or `T.haar`) and works with continuous $\mathbb{C}$-linear operators on `H`, which need the normed-group and the inner-product (hence normed-space / module) structure. So each of D27–D33 takes all six section variables, in exactly the order
$\{p\ q : \mathbb{N}\}$, $(T : \text{GrpData } p\ q)$, $\{H : \text{Type } u_1\}$, `[NormedAddCommGroup H]`, `[InnerProductSpace ℂ H]`,
followed by its own explicit binders.

Notation used for D27–D33: write $\mathcal{B}(H)$ for the type of continuous ℂ-linear maps from `H` to itself (Mathlib's `ContinuousLinearMap` over ℂ, notation `→L[ℂ]`, with domain and codomain `H`). Each of D27–D33 has, as its first own explicit argument, a plain function `π` from the group carrier `T.G` into $\mathcal{B}(H)$ (a bare function type, not a monoid homomorphism).

`KFin` (a `def`, value in `Prop`). Own explicit arguments after the section variables: `π` (the function from `T.G` to $\mathcal{B}(H)$ just described), and a vector `x : H`.

Value: the proposition that the ℂ-linear span (`Submodule.span ℂ`) of the set of all vectors $\pi(k)\,x$, where $k$ runs over the subtype `T.Kset` (the K-part of the group from `GrpData.Kset`, each element coerced to `T.G`), is finite-dimensional over ℂ. Concretely: `FiniteDimensional ℂ` applied to the span of `Set.range` of the function sending `k : T.Kset` to `π k x`. In words: $x$ is a K-finite vector for $\pi$.

## D28. `Formalism.BasicNotions.TH.IsDer`

A `def` with value in `Prop`. Arguments: the six section variables as described under D27, then explicit `π` (function from `T.G` to $\mathcal{B}(H)$), then an explicit matrix `X : Mat p q`, then two explicit vectors `x y : H` (in that order).

Value: a conjunction of two facts:
1. $X$ belongs to the real Lie algebra set `upq p q`;
2. the curve $\gamma : \mathbb{R}\to H$, $\gamma(t) = \pi\big(T.\mathrm{expt}(t\cdot X)\big)\,x$ (here $t\cdot X$ is the real scalar multiple of the complex matrix $X$, fed to the field `expt` of `T`, then $\pi$ of the resulting group element is applied to $x$) has derivative $y$ at the real point $0$, stated with `HasDerivAt` (function, derivative value $y$, point `0`).

So `IsDer T π X x y` says "$y$ is the derivative of the orbit of $x$ along the one-parameter subgroup generated by $X$".

## D29. `Formalism.BasicNotions.TH.IsDerC`

A `def` with value in `Prop`, the complexified version of `IsDer`. Arguments: the six section variables (D27), then explicit `π` (as in D27), an explicit matrix `Z : Mat p q`, and explicit vectors `x y : H`.

Let $Z^\ast$ denote `conjR Z`. Put
- $A := (1/2 : \mathbb{C}) \bullet (Z + Z^\ast)$ (the complex scalar `1 / 2` acting on the sum), and
- $B := \big(1/(2\cdot i)\big) \bullet (Z - Z^\ast)$, where $i$ is `Complex.I`, i.e. the complex scalar `1 / (2 * Complex.I)` acting on the difference.

Value: there exist vectors $y_1, y_2 \in H$ such that (a) `IsDer T π A x y₁`, (b) `IsDer T π B x y₂`, and (c) $y = y_1 + i \bullet y_2$ (again $i$ = `Complex.I`, acting by complex scalar multiplication). The three clauses are joined by `∧` in this order (right-nested), under a single `∃ y₁ y₂`.

## D30. `Formalism.BasicNotions.TH.Smooth`

A `def` with value in `Prop`. Arguments: the six section variables (D27), then explicit `π` (function into $\mathcal{B}(H)$, as in D27) and explicit `x : H`.

Value: there exists a ℂ-submodule $W$ of $H$ (`Submodule ℂ H`) such that $x \in W$ and, for every $w \in W$ and every matrix $X$ lying in `upq p q`, there exists $y \in W$ with `IsDer T π X w y`. Binder shapes: the existential over $W$; then the conjunction "$x\in W$" and the universal statement; the universal statement uses bounded binders "for all $w$ in $W$", "for all $X$ in `upq p q`", and a bounded existential "exists $y$ in $W$" (so $y \in W \wedge$ `IsDer …`).

## D31. `Formalism.BasicNotions.TH.CasEig`

A `def` with value in `Prop`. Arguments: the six section variables (D27), then explicit `π` (as in D27), explicit `x : H`, and an explicit complex number `c : ℂ`.

Value: there exist two families of vectors $y, z$, each of type `Ix p q → Ix p q → H` (both introduced by one existential `∃ y z`), such that
1. for all indices $a, b$ (in `Ix p q`): first, `IsDerC` holds for `T`, `π`, the matrix `Eab b a`, the input $x$ and output $y_{ab}$ (written `y a b`); second, `IsDerC` holds for `T`, `π`, the matrix `Eab a b`, input $y_{ab}$ and output $z_{ab}$ (written `z a b`) — note the first uses the matrix unit with the indices swapped, $E_{ba}$, applied to $x$ giving $y_{ab}$, and the second uses $E_{ab}$ applied to $y_{ab}$ giving $z_{ab}$; and
2. the double sum $\sum_a \sum_b z_{ab}$ (outer sum over $a$, inner over $b$, both over the finite type `Ix p q`) equals $c \bullet x$.

The overall shape is `(∀ a b, P ∧ Q) ∧ (sum = c • x)`. In words: $x$ is (in the weak, derivative-wise sense) an eigenvector with eigenvalue $c$ of the Casimir-type element $\sum_{a,b} E_{ab}E_{ba}$.

## D32. `Formalism.BasicNotions.TH.UgSpan`

A `def` whose value is a `Set H`. Arguments: the six section variables (D27), then explicit `π` (as in D27) and explicit `u : H`.

Value: the set of all $w \in H$ such that for every ℂ-submodule $W$ of $H$: if $u \in W$, and if $W$ is closed under derivatives in the sense that for every $w' \in W$ (bounded binder) and every matrix $X$ and vector $y$ (types inferred: `Mat p q` and `H`) with `IsDer T π X w' y` we have $y \in W$, then $w \in W$. Written as a set-builder `{w | …}` whose condition is: for all `W : Submodule ℂ H`, `u ∈ W` implies (closure hypothesis implies `w ∈ W`). So it is the intersection of all derivative-stable submodules containing $u$.

## D33. `Formalism.BasicNotions.TH.opE`

A `def` whose value lies in `H`. Arguments: the six section variables (D27), then explicit `π` (as in D27), an explicit scalar function `e : T.G → ℂ`, and explicit `x : H`.

Value: the Bochner integral over `T.G` with respect to the Haar measure field `T.haar` of the $H$-valued function $g \mapsto e(g) \bullet \pi(g)\,x$ (complex scalar $e(g)$ times the vector $\pi(g)x$). That is, $\mathrm{opE}\ T\ \pi\ e\ x = \int e(g)\,\pi(g)x \; d(T.\mathrm{haar})(g)$, written with the `∫ g, … ∂μ` notation. (The measurable-space structure on `T.G` is the instance field of `GrpData`.)

This ends `section Analytic`.

## D34. `Formalism.BasicNotions.TH.DSRep`

A `structure` (outside the `Analytic` section) with parameters an implicit pair of naturals $\{p\ q : \mathbb{N}\}$ and an explicit `(T : GrpData p q)`. It packages a discrete-series-type unitary representation together with its Harish-Chandra module. Fields, in order (none of them is instance-bracketed):

1. `U : URep T` — the underlying unitary representation (structure `URep`), with carrier Hilbert space `U.H` and homomorphism `U.π`.
2. `nontriv : Nontrivial U.H` — an ordinary (explicit, non-instance) field asserting the space is nontrivial.
3. `irred` — irreducibility: for every ℂ-submodule $S$ of `U.H`, if the carrier of $S$ (coerced to `Set U.H`) is closed (`IsClosed`), and if $S$ is invariant (for every group element $g$ and every $x \in S$, `U.π g x ∈ S`), then $S = \bot$ or $S = \top$. Shape: `∀ S, IsClosed … → (∀ g, ∀ x ∈ S, …) → S = ⊥ ∨ S = ⊤`.
4. `fdeg : ℝ` — the formal degree.
5. `fdeg_pos : 0 < fdeg`.
6. `schur` — square-integrability with Schur orthogonality: for all `x y : U.H`, writing $f(g) := \|\langle y, \pi(g)x\rangle\|^2$, where the inner product is `inner ℂ y (U.π g x)` (with $y$ in the first slot) and the outer norm is the complex absolute value raised to the natural power 2, we have the conjunction: (i) $f$ is `Integrable` with respect to `T.haar`, and (ii) $\int f(g)\, d(T.\mathrm{haar}) = \|x\|^2 \cdot \|y\|^2 / \mathrm{fdeg}$ (the product of the squared norms divided by `fdeg`, real-valued).
7. `HK : GKMod p q` — a (g,K)-module (structure `GKMod`), with carrier `HK.V` and action `HK.act`.
8. `ι` — a ℂ-linear map (`→ₗ[ℂ]`) from the module carrier `HK.V` into the Hilbert space `U.H`.
9. `ι_inj : Function.Injective ι`.
10. `ι_range` — for every `x : U.H`: $x$ lies in `Set.range ι` iff `KFin T U.π x` (here `U.π` is used through its coercion to a function `T.G → (U.H →L[ℂ] U.H)`, and `KFin` is instantiated at `H := U.H` with the `URep` instance fields). So the image of $\iota$ is exactly the K-finite vectors.
11. `der` — compatibility of derivatives: for every `X` with `X ∈ upq p q` (bounded binder) and every `v : HK.V`, the curve $t \mapsto U.\pi\big(T.\mathrm{expt}(t\cdot X)\big)(\iota v)$, $t\in\mathbb{R}$, has derivative $\iota(\mathrm{HK.act}\ X\ v)$ at $0$ (`HasDerivAt` with point `0`).

## D35. `Formalism.BasicNotions.TH.Ln`

An `abbrev` with four explicit natural-number arguments `(p q r s : ℕ)`; its value is the product type `Ix p q × Ix r s`. (Index set of "lines": pairs of an index of the first signature $(p,q)$ and an index of the second signature $(r,s)$.)

## D36. `Formalism.BasicNotions.TH.Pol`

An `abbrev` with four explicit natural-number arguments `(p q r s : ℕ)`; its value is the type of multivariate polynomials over ℂ whose variables are indexed by the product `Ix p q × Ix r s` (written directly as this product, not via `Ln`), i.e. `MvPolynomial` of that index type with coefficients in `ℂ`.

## D37. `Formalism.BasicNotions.TH.lineSign`

A `def` with implicit `{p q r s : ℕ}` and type `Ix p q → Ix r s → ℂ` (two explicit arguments, given by pattern matching, no named binders). Equations (three match arms, in this order):
- first argument of the form `Sum.inl _` and second `Sum.inl _`: value `1`;
- first `Sum.inr _` and second `Sum.inr _`: value `1`;
- any other combination (wildcards `_, _`): value `-1`.

So the sign is $+1$ when both indices are in the same (positive or negative) block, $-1$ otherwise.

## D38. `Formalism.BasicNotions.TH.linePos`

A `def` with implicit `{p q r s : ℕ}` and type `Ln p q r s → Bool` (one explicit argument, a pair, defined by pattern matching on the pair). Arms, in order:
- pair `(Sum.inl _, Sum.inl _)`: `true`;
- pair `(Sum.inr _, Sum.inr _)`: `true`;
- anything else (single wildcard `_`): `false`.

## D39. `Formalism.BasicNotions.TH.lowB`

A `def` with implicit `{p q r s : ℕ}` and an explicit line `l : Ln p q r s`. Write $\mathcal{E}$ for `Module.End ℂ P` where $P$ is `Pol p q r s` (the ℂ-linear endomorphisms of the polynomial ring); the result type of `lowB` is $\mathcal{E}$.

Value: an `if` on the Boolean `linePos l` (coerced to the proposition `linePos l = true`):
- if true: the partial derivative with respect to the variable `l`, i.e. `MvPolynomial.pderiv l` (a derivation) converted to a linear map by `.toLinearMap`;
- if false: left multiplication by the variable $X_l$, i.e. `LinearMap.mulLeft ℂ` applied to `MvPolynomial.X l`.

(So `lowB` is the "lowering" operator: annihilation for positive lines, creation for the others.)

## D40. `Formalism.BasicNotions.TH.raiB`

A `def` with implicit `{p q r s : ℕ}` and explicit `l : Ln p q r s`, result type $\mathcal{E}$ (endomorphisms of `Pol p q r s`, see D39).

Value: `if linePos l then … else …` with
- true branch: left multiplication by `MvPolynomial.X l` (`LinearMap.mulLeft ℂ (X l)`);
- false branch: the negative of the partial derivative, i.e. `-( (MvPolynomial.pderiv l).toLinearMap )`.

(This is the "raising" operator, mirror image of `lowB`, with a minus sign on the derivative branch.)

## D41. `Formalism.BasicNotions.TH.omE`

A `def` with implicit `{p q r s : ℕ}` and two explicit lines `l l' : Ln p q r s` (in that order); result type $\mathcal{E}$ (see D39).

Value: the sum of the composite `raiB l * lowB l'` (multiplication in `Module.End` is composition, so first apply `lowB l'` then `raiB l`) and an if-then-else term: if $l = l'$ then the complex number one-half (`1 / 2` typed in ℂ) smul the unit `1`, else `0` (the scalar $\tfrac12$ times the identity endomorphism when the two lines coincide, zero otherwise; decidable equality of the finite index type). The `if` is the whole right summand: $\omega(l,l') = \mathrm{raiB}(l)\circ\mathrm{lowB}(l') + \delta_{l l'}\cdot\tfrac12\,\mathrm{id}$.

## D42. `Formalism.BasicNotions.TH.omAct`

A `def` with four explicit natural-number arguments `(p q r s : ℕ)`. Its type: ℂ-linear maps from square complex matrices indexed by `Ln p q r s` (i.e. `Matrix` with row and column index `Ln p q r s` and entries in ℂ) to $\mathcal{E}$, the endomorphisms of `Pol p q r s`.

Value: a double finite sum, over all `l` and then (inner) all `l'` in `Ln p q r s`, of the linear map obtained by `LinearMap.smulRight` from the entry-extraction map and the operator `omE l l'`. Precisely, the summand is `LinearMap.smulRight` applied to the functional $\epsilon_{l l'}$ and to `omE l l'`, where $\epsilon_{l l'}$ = `Matrix.entryLinearMap ℂ ℂ l l'` is the ℂ-linear functional $M \mapsto M_{l l'}$. Hence $\mathrm{omAct}(M) = \sum_{l}\sum_{l'} M_{l l'} \bullet \mathrm{omE}(l,l')$.

## D43. `Formalism.BasicNotions.TH.fockAct1`

A `def` with explicit `(p q r s : ℕ)`; type: ℂ-linear maps from `Mat p q` to $\mathcal{E}$ (endomorphisms of `Pol p q r s`).

Value: the composition (`∘ₗ`) of `omAct p q r s` (applied second) with the linear map $X \mapsto X \otimes_k 1_{r,s}$. The latter is built as follows: take `Matrix.kroneckerMapBilinear` applied to the bilinear multiplication `LinearMap.mul ℂ ℂ` (this is the bilinear Kronecker product $(A,B)\mapsto A\otimes_k B$), `.flip` it so the second argument comes first, and apply that flipped map to the identity matrix `(1 : Mat r s)`. The result maps $X : \mathrm{Mat}\ p\ q$ to the Kronecker product of $X$ with the identity of size `Ix r s`, a matrix indexed by `Ix p q × Ix r s = Ln p q r s`. So $\mathrm{fockAct1}(X) = \mathrm{omAct}(X\otimes_k 1)$.

## D44. `Formalism.BasicNotions.TH.fockAct2`

A `def` with explicit `(p q r s : ℕ)`; type: ℂ-linear maps from `Mat r s` to $\mathcal{E}$ (endomorphisms of `Pol p q r s`).

Value: `omAct p q r s` composed (`∘ₗ`) with the linear map obtained by applying `Matrix.kroneckerMapBilinear (LinearMap.mul ℂ ℂ)` (no flip) to the identity matrix `(1 : Mat p q)`; i.e. $Y \mapsto 1_{p,q} \otimes_k Y$. So $\mathrm{fockAct2}(Y) = \mathrm{omAct}(1\otimes_k Y)$.

## D45. `Formalism.BasicNotions.TH.lineEquiv`

A `def` with explicit `(p q r s : ℕ)`, of type an equivalence (`≃`) from `Ln p q r s` to `Ix` applied to the two naturals $p r + q s$ and $p s + q r$ (written with `*` and `+`, products in the order p·r, q·s, p·s, q·r), i.e. to the sum type of `Fin` of the first and `Fin` of the second.

Value: a composite of four equivalences $e_1, e_2, e_3, e_4$, written right-nested as `e₁.trans (e₂.trans (e₃.trans e₄))` (in the source using `<|`). With the shorthand $[n] =$ `Fin n`:

- $e_1$ = `Equiv.sumProdDistrib _ _ _` (three explicit type arguments left as holes): $([p]\oplus[q])\times([r]\oplus[s]) \simeq [p]\times([r]\oplus[s]) \;\oplus\; [q]\times([r]\oplus[s])$.
- $e_2$ = `Equiv.sumCongr f g` with
  - $f$ = `Equiv.prodSumDistrib _ _ _`: $[p]\times([r]\oplus[s]) \simeq ([p]\times[r])\oplus([p]\times[s])$;
  - $g$ = the composite of `Equiv.prodSumDistrib _ _ _` followed by (`.trans`) the swap `Equiv.sumComm _ _`: $[q]\times([r]\oplus[s]) \simeq ([q]\times[r])\oplus([q]\times[s]) \simeq ([q]\times[s])\oplus([q]\times[r])$.
  Target of $e_2$: $\big(([p]\times[r])\oplus([p]\times[s])\big)\oplus\big(([q]\times[s])\oplus([q]\times[r])\big)$.
- $e_3$ = `Equiv.sumSumSumComm _ _ _ _` (four explicit holes), the middle swap $(\alpha\oplus\beta)\oplus(\gamma\oplus\delta)\simeq(\alpha\oplus\gamma)\oplus(\beta\oplus\delta)$, giving $\big(([p]\times[r])\oplus([q]\times[s])\big)\oplus\big(([p]\times[s])\oplus([q]\times[r])\big)$.
- $e_4$ = `Equiv.sumCongr h h'`, where each of $h, h'$ is the same expression: `Equiv.sumCongr finProdFinEquiv finProdFinEquiv` followed (`.trans`) by `finSumFinEquiv`. On the left this gives $([p]\times[r])\oplus([q]\times[s]) \simeq [pr]\oplus[qs] \simeq [pr+qs]$, on the right $([p]\times[s])\oplus([q]\times[r]) \simeq [ps]\oplus[qr]\simeq[ps+qr]$.

Pointwise, for $i\in[p]$, $j\in[q]$, $k\in[r]$, $m\in[s]$ (write $\phi$ for `finProdFinEquiv`, $\sigma$ for `finSumFinEquiv`):
- $(\mathrm{inl}\,i, \mathrm{inl}\,k) \mapsto \mathrm{inl}\big(\sigma(\mathrm{inl}\,\phi(i,k))\big)$;
- $(\mathrm{inr}\,j, \mathrm{inr}\,m) \mapsto \mathrm{inl}\big(\sigma(\mathrm{inr}\,\phi(j,m))\big)$;
- $(\mathrm{inl}\,i, \mathrm{inr}\,m) \mapsto \mathrm{inr}\big(\sigma(\mathrm{inl}\,\phi(i,m))\big)$;
- $(\mathrm{inr}\,j, \mathrm{inl}\,k) \mapsto \mathrm{inr}\big(\sigma(\mathrm{inr}\,\phi(j,k))\big)$.

So "same-block" lines go to the positive part of signature $(pr+qs,\ ps+qr)$, mixed lines to the negative part.

## D46. `Formalism.BasicNotions.TH.lineEquiv_isLeft`

A `theorem` with implicit `{p q r s : ℕ}` and an explicit line `l : Ln p q r s`.

Statement: the Boolean `Sum.isLeft` of the image `lineEquiv p q r s l` equals `linePos l`; i.e. applying `Sum.isLeft` to the image of $l$ yields the same Boolean as `linePos l` (an equality in `Bool`).

Proof: destructure the line with `rcases` into its two components, splitting each with an or-pattern: the first component into `a | a` (left or right summand of `Ix p q`) and the second into `c | c` (left or right summand of `Ix r s`), giving four goals. In every goal (combinator `<;>`) run `simp` unfolding `lineEquiv` and `linePos`; the simp set evaluates the chain of `Equiv` lemmas (`sumProdDistrib`, `sumCongr`, `prodSumDistrib`, `sumComm`, `sumSumSumComm`, `finSumFinEquiv` applied to `inl`/`inr`) to decide on which side the image lands, which matches the arms of `linePos` as computed in the pointwise table under D45.

## D47. `Formalism.BasicNotions.TH.omAct_apply`

This and the next eight theorems (D47–D55) live in `section RuleR`, which begins with `open MvPolynomial`; so inside these statements the bare names `X`, `monomial`, `pderiv` denote `MvPolynomial.X`, `MvPolynomial.monomial`, `MvPolynomial.pderiv`. The section declares no `variable`s; every theorem carries its own binders.

Signature: implicit natural numbers `{p q r s : ℕ}` (in this order), then one explicit argument `Z`, a square complex matrix whose rows and columns are both indexed by the line type `Ln p q r s` (a `Matrix` with row type and column type both equal to `Ln p q r s`, entries in ℂ).

Statement (an expansion formula for the linear map `omAct`): applying `omAct p q r s` to $Z$ gives the double finite sum, over all lines $l$ and all lines $l'$ (outer sum over $l$, inner sum over $l'$, both over `Finset.univ`), of the scalar multiple of the endomorphism `omE l l'` by the entry $Z_{l,l'}$ (written `Z l l'`, acting via `•`):
$$\mathrm{omAct}_{p,q,r,s}(Z) \;=\; \sum_{l}\,\sum_{l'}\; Z_{l\,l'}\cdot \mathrm{omE}(l,l').$$
Both sides are elements of the endomorphism algebra `Module.End ℂ` of the polynomial space `Pol p q r s`.

Proof: a single `simp` call, given the definition `omAct` to unfold together with the lemma `LinearMap.sum_apply` (evaluating a finite sum of linear maps at a point is the sum of the evaluations); the default simp set then evaluates each `smulRight` of an entry-projection map at $Z$ and closes the goal.

## D48. `Formalism.BasicNotions.TH.fockAct1_Eab`

Signature: `{p q r s : ℕ}` implicit, then explicit `(a b : Ix p q)`.

Statement: the first Fock action evaluated at the matrix unit `Eab a b` (in `Mat p q`) equals the sum over $c$ ranging over `Ix r s` of `omE` applied to the two lines $(a,c)$ and $(b,c)$:
$$\mathrm{fockAct1}_{p,q,r,s}(E_{ab}) \;=\; \sum_{c} \mathrm{omE}\big((a,c),(b,c)\big),$$
an equality of ℂ-linear endomorphisms of `Pol p q r s`. Here the pairs are written as anonymous tuples `(a, c)`, `(b, c)` of type `Ln p q r s`.

Proof, two steps.
1. A `simp only` that unfolds `fockAct1` and `Eab` and uses the following rewrite rules: `LinearMap.comp_apply` (evaluating a composite linear map), its companion for flipped bilinear maps `LinearMap.flip_apply`, the expansion theorem `omAct_apply` (D47), the evaluation rule `Matrix.kroneckerMapBilinear_apply_apply`, the entrywise rule `Matrix.kroneckerMap_apply`, the multiplication-map rule `LinearMap.mul_apply'`, splitting a sum over a product type into an iterated sum (`Fintype.sum_prod_type`), and the entry formulas `Matrix.single_apply` and `Matrix.one_apply` for matrix units and the identity matrix.
2. A plain `simp` with the extra lemmas `ite_and` (an `if` on a conjunction becomes nested `if`s), `Finset.sum_ite_eq` (a sum of an `if i = j` collapses to one term) and `ite_smul` (pushing a scalar `if` through `•`), which collapses the fourfold sum to the single sum over $c$.

## D49. `Formalism.BasicNotions.TH.fockAct2_Eab`

Signature: `{p q r s : ℕ}` implicit, then explicit `(c d : Ix r s)`.

Statement: the second Fock action evaluated at the matrix unit `Eab c d` (in `Mat r s`) equals the sum, over $a$ ranging over `Ix p q`, of `omE` at the lines $(a,c)$ and $(a,d)$:
$$\mathrm{fockAct2}_{p,q,r,s}(E_{cd}) \;=\; \sum_{a} \mathrm{omE}\big((a,c),(a,d)\big).$$

Proof: identical in shape to D48. First a `simp only` unfolding `fockAct2` and `Eab`, with the composite-evaluation rule `LinearMap.comp_apply`, then D47 (`omAct_apply`), the bilinear Kronecker evaluation lemma `Matrix.kroneckerMapBilinear_apply_apply`, its entrywise form `Matrix.kroneckerMap_apply`, the product-map lemma `LinearMap.mul_apply'`, the product-type sum splitting `Fintype.sum_prod_type`, and the unit-matrix entry rules (`Matrix.single_apply`, and for the identity `Matrix.one_apply`) (note: no flip lemma this time, since `fockAct2` does not use `.flip`); then `simp` with `ite_and`, `Finset.sum_ite_eq` and `ite_smul`.

## D50. `Formalism.BasicNotions.TH.X_mul_pderiv_monomial`

A general lemma about multivariate polynomials over ℂ (it does not mention $p,q,r,s$).

Signature: implicit `{σ : Type*}`, instance argument `[DecidableEq σ]`, then explicit `(l : σ)` and explicit `(α : σ →₀ ℕ)`.

Statement: in `MvPolynomial σ ℂ`, multiplying the variable $X_l$ by the partial derivative in direction $l$ of the monic monomial with exponent $\alpha$ gives that monomial scaled by the exponent of $l$ (a natural number cast to ℂ):
$$X_l\cdot \partial_l\big(\mathrm{monomial}\ \alpha\ 1\big) \;=\; (\alpha(l) : \mathbb C)\cdot \mathrm{monomial}\ \alpha\ 1 .$$
In Lean the left factor is ascribed the type `MvPolynomial σ ℂ`, the derivative is `pderiv l`, the scalar is `((α l : ℕ) : ℂ)` and the action on the right is `•`.

Proof:
1. `rw [pderiv_monomial]`, turning $\partial_l(\mathrm{monomial}\ \alpha\ 1)$ into the monomial with exponent $\alpha - \mathrm{single}\ l\ 1$ and coefficient $1\cdot\alpha(l)$.
2. `by_cases h : α l = 0`.
   - If $\alpha(l)=0$: `simp [h]` (both sides vanish).
   - Otherwise: first establish an auxiliary fact `hα` saying that `Finsupp.single l 1` plus the truncated difference `α - Finsupp.single l 1` equals `α`. It is proved by `ext i` followed by `by_cases hi : i = l`; in the case $i=l$ do `subst hi`, then `simp`, then `omega` (using $\alpha(l)\neq 0$); in the other case `simp` with the symmetric inequality `Ne.symm hi`. Then rewrite the main goal in sequence with: the definition `X` (so $X_l$ becomes `monomial (single l 1) 1`), `monomial_mul`, `smul_monomial`, and `hα`; finish with `simp`.

## D51. `Formalism.BasicNotions.TH.omE_pos`

Signature: `{p q r s : ℕ}` implicit; explicit `(l : Ln p q r s)`; explicit hypothesis `(hl : linePos l = true)`; explicit `α`, a finitely supported exponent function `Ln p q r s →₀ ℕ`.

Statement: for a "positive" line $l$, the diagonal operator `omE l l` (D41) applied to the monic monomial `monomial α 1` of `Pol p q r s` returns that monomial times $\alpha(l)+\tfrac12$:
$$\mathrm{omE}(l,l)\big(\mathrm{monomial}\ \alpha\ 1\big) = \big((\alpha(l):\mathbb C) + 1/2\big)\cdot \mathrm{monomial}\ \alpha\ 1 .$$
(The scalar is the cast into ℂ of the natural number `α l`, plus `1 / 2`; it acts with `•`.)

Proof:
1. `simp only` unfolding `omE`, `raiB`, `lowB`, using `hl` and `if_true` (so the raising operator becomes left multiplication by $X_l$, the lowering operator becomes the derivation $\partial_l$, and the `if l = l` branch yields $(1/2)\cdot 1$).
2. A `show` restating the goal definitionally as: $X_l \cdot \partial_l(\mathrm{monomial}\ \alpha\ 1) + (1/2 : \mathbb C)\cdot \mathrm{monomial}\ \alpha\ 1 = \_$ (with $X_l$ ascribed type `Pol p q r s` and the coefficient `1` ascribed type ℂ).
3. `rw` with `X_mul_pderiv_monomial` (D50) and then `add_smul`, which closes the goal.

## D52. `Formalism.BasicNotions.TH.omE_neg`

Signature: `{p q r s : ℕ}` implicit; explicit `(l : Ln p q r s)`; explicit hypothesis `(hl : linePos l = false)`; explicit `α`, a finitely supported exponent function `Ln p q r s →₀ ℕ`.

Statement: for a "negative" line,
$$\mathrm{omE}(l,l)\big(\mathrm{monomial}\ \alpha\ 1\big) = \Big(-\big((\alpha(l):\mathbb C) + 1/2\big)\Big)\cdot \mathrm{monomial}\ \alpha\ 1 ,$$
i.e. the scalar is minus (the complex cast of `α l` plus one half).

Proof:
1. `simp only` unfolding `omE`, `raiB`, `lowB`, with `hl`, `if_true`, `Bool.false_eq_true` and `if_false` (now the raising operator is minus the derivation $\partial_l$ and the lowering operator is left multiplication by $X_l$).
2. A `show` restating the goal as: $-\partial_l\big(X_l\cdot \mathrm{monomial}\ \alpha\ 1\big) + (1/2:\mathbb C)\cdot \mathrm{monomial}\ \alpha\ 1 = \_$ (again $X_l$ typed in `Pol p q r s`, coefficient `1 : ℂ`).
3. `rw` successively with: `Derivation.leibniz` (Leibniz rule for the derivation `pderiv l`, producing $X_l\cdot\partial_l m + m\cdot\partial_l X_l$ in `•` form), `pderiv_X_self` ($\partial_l X_l = 1$), `smul_eq_mul` twice, `X_mul_pderiv_monomial` (D50), and `mul_one`.
4. Close with the `module` tactic.

## D53. `Formalism.BasicNotions.TH.omE_diag`

Signature: `{p q r s : ℕ}` implicit; explicit `(a : Ix p q)`, explicit `(c : Ix r s)`, explicit `α`, a finitely supported exponent function `Ln p q r s →₀ ℕ`.

Statement: for the line $(a,c)$,
$$\mathrm{omE}\big((a,c),(a,c)\big)\big(\mathrm{monomial}\ \alpha\ 1\big) = \Big(\mathrm{lineSign}(a,c)\cdot\big((\alpha(a,c):\mathbb C)+1/2\big)\Big)\cdot \mathrm{monomial}\ \alpha\ 1 .$$
Here `lineSign a c` (D37) is $+1$ or $-1$, multiplied (in ℂ) by the cast of `α (a, c)` plus one half; the outer action is `•`.

Proof: `rcases a with a | a` and `rcases c with c | c`, giving four goals in the order (left,left), (left,right), (right,left), (right,right). In the first and fourth, `rw [omE_pos _ rfl]` (the positivity hypothesis holds by `rfl`); in the second and third, `rw [omE_neg _ rfl]`. Each goal is then finished by `simp [lineSign]`.

## D54. `Formalism.BasicNotions.TH.cartan1`

Signature: `{p q r s : ℕ}` implicit; explicit `(a : Ix p q)`; explicit `α`, a finitely supported exponent function `Ln p q r s →₀ ℕ`.

Statement: the diagonal matrix unit $E_{aa}$ acts through the first Fock action on a monic monomial by a scalar:
$$\mathrm{fockAct1}_{p,q,r,s}(E_{aa})\big(\mathrm{monomial}\ \alpha\ 1\big) = \Big(\sum_{c}\ \mathrm{lineSign}(a,c)\cdot\big((\alpha(a,c):\mathbb C)+1/2\big)\Big)\cdot \mathrm{monomial}\ \alpha\ 1,$$
the sum being over $c$ in `Ix r s` (the whole sum is the scalar).

Proof: `rw` with `fockAct1_Eab` (D48), then `LinearMap.sum_apply`, then `Finset.sum_smul`; then `exact Finset.sum_congr rfl` with the termwise function sending $c$ (and the ignored membership proof) to `omE_diag a c α` (D53).

## D55. `Formalism.BasicNotions.TH.cartan2`

Signature: `{p q r s : ℕ}` implicit; explicit `(c : Ix r s)`; explicit `α`, a finitely supported exponent function `Ln p q r s →₀ ℕ`.

Statement: the analogous formula for the second Fock action:
$$\mathrm{fockAct2}_{p,q,r,s}(E_{cc})\big(\mathrm{monomial}\ \alpha\ 1\big) = \Big(\sum_{a}\ \mathrm{lineSign}(a,c)\cdot\big((\alpha(a,c):\mathbb C)+1/2\big)\Big)\cdot \mathrm{monomial}\ \alpha\ 1,$$
summing over $a$ in `Ix p q`.

Proof: `rw` with `fockAct2_Eab` (D49), `LinearMap.sum_apply`, `Finset.sum_smul`; then `exact Finset.sum_congr rfl` applied to the function taking $a$ (and an unused membership proof) to `omE_diag a c α`.

(After D55 the section `RuleR` ends, so `MvPolynomial` is no longer open below.)

## D56. `Formalism.BasicNotions.TH.plusPart`

In `section Grading`, which has the single section variable `{σ : Type*}`; this definition uses it.

Signature: implicit `{σ : Type*}`; explicit `A`, an element of `Module.End ℂ` over the polynomial ring `MvPolynomial σ ℂ`; explicit `P` in `MvPolynomial σ ℂ`; result type again `MvPolynomial σ ℂ`.

Value: the "degree-raising-by-two part" of $A$ applied to $P$. Write $h_d$ for `MvPolynomial.homogeneousComponent d` (the degree-$d$ homogeneous component, a linear map). Then the value is the `finsum` (notation `∑ᶠ`) over all natural numbers $d$ of the degree-$(d+2)$ component of $A$ applied to the degree-$d$ component of $P$:
$$\mathrm{plusPart}(A,P) = \sum\nolimits^{\mathrm f}_{d:\mathbb N}\ h_{d+2}\big(A(h_d(P))\big).$$

## D57. `Formalism.BasicNotions.TH.minusPart`

Same section and same signature shape as D56: implicit `{σ : Type*}`, explicit `A`, a ℂ-linear endomorphism (`Module.End ℂ`) of `MvPolynomial σ ℂ`, explicit polynomial `P` of that same ring, and returning a polynomial there.

Value: the degree-lowering-by-two part, the `finsum` over $d:\mathbb N$ of the degree-$d$ component of $A$ applied to the degree-$(d+2)$ component of $P$:
$$\mathrm{minusPart}(A,P) = \sum\nolimits^{\mathrm f}_{d:\mathbb N}\ h_{d}\big(A(h_{d+2}(P))\big),$$
with $h_d$ = `MvPolynomial.homogeneousComponent d` as before.

## D58. `Formalism.BasicNotions.TH.homog`

An `abbrev`, still inside `section Grading`, but it declares its own explicit `(σ : Type*)`, which shadows the section variable; so the section's implicit σ is not an argument.

Signature: explicit `(σ : Type*)`, explicit `(d : ℕ)`; result type `Submodule ℂ (MvPolynomial σ ℂ)`.

Value: Mathlib's submodule of homogeneous polynomials of degree $d$, namely `MvPolynomial.homogeneousSubmodule` applied to `σ`, `ℂ`, `d` (in that order).

## D59. `Formalism.BasicNotions.TH.FockData`

A structure declared at namespace level (outside any section). Parameters, in order: implicit `{p q r s : ℕ}`; explicit `T0`, a group datum `GrpData` with first index $p\cdot r+q\cdot s$ and second index $p\cdot s+q\cdot r$ (literally `p * r + q * s` and `p * s + q * r`); explicit `(T1 : GrpData p q)`; explicit `(T2 : GrpData r s)`. It packages an oscillator-type (Fock) unitary representation of the big group `T0.G`, realized on a Hilbert space containing the polynomial ring `Pol p q r s` densely, together with a homomorphism from `T1.G × T2.G` compatible with the Kronecker product of the covering maps.

Abbreviations used below: $N_1 := p\cdot r+q\cdot s$, $N_2 := p\cdot s+q\cdot r$; $e :=$ `lineEquiv p q r s`, the equivalence from `Ln p q r s` to `Ix N₁ N₂` (D45).

Fields, in order:
1. `H : Type` — the carrier (in universe `Type`, i.e. `Type 0`).
2. `nacg`, an instance-implicit field `[nacg : NormedAddCommGroup H]`.
3. `ips`, an instance-implicit field `[ips : InnerProductSpace ℂ H]`.
4. `cs`, an instance-implicit field `[cs : CompleteSpace H]`.
5. `Om` — a monoid homomorphism (`→*`) from the group `T0.G` into the continuous ℂ-linear endomorphisms `H →L[ℂ] H`.
6. `isom` — for all `g` and `x`, the norm of `Om g x` equals the norm of `x`.
7. `cont` — for every vector `x`, the orbit map $g\mapsto$ `Om g x` is `Continuous`.
8. `ι` — a ℂ-linear map (`→ₗ[ℂ]`) from the polynomial ring `Pol p q r s` into `H`.
9. `ι_inj : Function.Injective ι`.
10. `dense` — the range `Set.range ι` is `Dense` in `H`.
11. `fockIP` — the Fock inner product on monomials: for all exponent functions `α β` (of type `Ln p q r s →₀ ℕ`, inferred), the inner product `inner ℂ` of `ι (MvPolynomial.monomial α 1)` with `ι (MvPolynomial.monomial β 1)` equals: if `α = β`, then `α.prod` of the function sending (an ignored index and) the exponent $k$ to the factorial `k.factorial` cast to ℂ, i.e. $\prod_{l} \alpha(l)!$; otherwise `0`.
12. `der` — the differential of `Om` on polynomials is `omAct`: for every `Z` with `Z ∈ upq N₁ N₂` (bounded quantifier over membership in `upq` at the indices $N_1$, $N_2$ spelled out as above) and for every `P` (a polynomial in `Pol p q r s`), the real-parameter curve sending `t : ℝ` to `Om` evaluated at the group element `T0.expt (t • Z)`, then applied to the vector `ι P`, satisfies `HasDerivAt` at `0` with derivative `ι (omAct p q r s Z' P)`, where $Z'$ is $Z$ transported to a matrix indexed by lines: `Matrix.reindex` applied to the two equivalences `(lineEquiv p q r s).symm` (row and column), then to `Z`.
13. `emb` — a monoid homomorphism (`→*`) from the product group `T1.G × T2.G` into `T0.G`.
14. `emb_cov` — for all `g h`: take `T0.cov` of the element `emb (g, h)`, coerce it to `GL _ ℂ` and then to the matrix type `Mat N₁ N₂` (indices spelled as $N_1$, $N_2$ above); this equals the reindexing along $e$ (`Matrix.reindex` with `lineEquiv p q r s` for both rows and columns) of the Kronecker product `Matrix.kroneckerMap (· * ·) A B`, where $A$ is `T1.cov g` coerced via `GL _ ℂ` to `Mat p q` and $B$ is `T2.cov h` coerced via `GL _ ℂ` to `Mat r s`.
15. `emb_sq` — for all `g h`: the value of `T0.sq` at `emb (g, h)` equals `T1.sq g` raised to the power `r + s`, times `T2.sq h` raised to the power `p + q` (an identity in `ℂˣ`).

Immediately after the structure, the three fields `FockData.nacg`, `FockData.ips`, `FockData.cs` are registered as global instances (`attribute [instance]`), so that `F.H` is automatically a complete complex inner product space.

## D60. `Formalism.BasicNotions.TH.FockData.π`

Declared in `section FockDefs`, whose `variable` line (340) introduces, in order, implicit `{p q r s : ℕ}`, implicit `T0` of type `GrpData N₁ N₂` (with $N_1$, $N_2$ the products-sums from D59), implicit `{T1 : GrpData p q}`, implicit `{T2 : GrpData r s}`. Since the argument `F` has type `FockData T0 T1 T2`, which mentions all three group data (and hence all four naturals), all seven section variables are included.

Signature: `{p q r s : ℕ} {T0 …} {T1 …} {T2 …}` as above, then explicit `(F : FockData T0 T1 T2)`; result type: monoid homomorphisms (`→*`) from `T1.G × T2.G` to the continuous ℂ-linear operators (`→L[ℂ]`) on the carrier `F.H`.

Value: the composite monoid homomorphism `F.Om.comp F.emb`, i.e. first embed the pair into `T0.G` via the field `emb`, then apply the representation `Om`.

## D61. `Formalism.BasicNotions.TH.FockData.act1`

Also in `section FockDefs`; as for D60, all seven section variables are included (through the type of the explicit argument).

Signature: implicit `{p q r s : ℕ}`, implicit `T0`, `T1`, `T2` (types as in the variable line), then an explicit argument named `_F` of type `FockData T0 T1 T2` (unused in the body but still explicit); result type: ℂ-linear maps from `Mat p q` to `Module.End ℂ` of `Pol p q r s`.

Value: simply `fockAct1 p q r s` (D43).

## D62. `Formalism.BasicNotions.TH.FockData.act2`

Same section, same included variables and argument shape as D61 (explicit unused `_F : FockData T0 T1 T2`); result type: ℂ-linear maps from `Mat r s` to the endomorphisms (`Module.End ℂ`) of `Pol p q r s`.

Value: `fockAct2 p q r s` (D44).

## D63. `Formalism.BasicNotions.TH.FockData.J`

Declared after `section FockDefs` has ended, so it lists its own binders (identical to the former section variables): implicit `{p q r s : ℕ}`, implicit `T0 : GrpData N₁ N₂` (same $N_1$, $N_2$ as in D59), implicit `{T1 : GrpData p q}`, implicit `{T2 : GrpData r s}`, explicit `(F : FockData T0 T1 T2)`. Result type: `Set (Pol p q r s)`.

Value: the set of polynomials $P$ annihilated by the degree-lowering parts of the noncompact directions of both actions, i.e. the set-builder of those `P` satisfying the conjunction of:
- for every `X` (a matrix in `Mat p q`) with `IsPC X`, `minusPart (F.act1 X) P = 0`;
- for every `Y` (a matrix in `Mat r s`) with `IsPC Y`, `minusPart (F.act2 Y) P = 0`.

(Here `minusPart` is D57 with `σ` the line type `Ix p q × Ix r s`.)

## D64. `Formalism.BasicNotions.TH.IsIntw`

Signature (own binders, outside any section): implicit `{p q r s : ℕ}`; implicit `T0`, `T1`, `T2` with the same types as in D63; explicit `(F : FockData T0 T1 T2)`; explicit `(M1 : GKMod p q)`; explicit `(M2 : GKMod r s)`; explicit `f`, a ℂ-linear map from `Pol p q r s` to the tensor product `TensorProduct ℂ M1.V M2.V`. Returns `Prop`.

Value: $f$ intertwines both Fock actions with the actions on the respective tensor factors. It is the conjunction of:
- for every `X` (in `Mat p q`): the composite linear map `f ∘ₗ F.act1 X` equals the composite of `TensorProduct.map` (applied to `M1.act X` and to the identity `LinearMap.id`) after `f` (i.e. $(\,M_1.\mathrm{act}(X)\otimes \mathrm{id}\,)\circ f$, using `∘ₗ`);
- for every `Y` (in `Mat r s`): `f ∘ₗ F.act2 Y` equals $(\mathrm{id}\otimes M_2.\mathrm{act}(Y))\circ f$, written as `TensorProduct.map` applied to the identity `LinearMap.id` and to `M2.act Y`, composed (`∘ₗ`) with `f`.

## D65. `Formalism.BasicNotions.TH.rhoNC`

A definition (namespace level, no section variables). Binders in order: implicit natural numbers `{p q : ℕ}`, then an explicit function `lam` of type `Ix p q → ℚ` (a rational-valued "weight" on the index type $\mathrm{Ix}\,p\,q = \mathrm{Fin}\,p \oplus \mathrm{Fin}\,q$), then an explicit index `a` of type `Ix p q`. Result type: `ℚ`.

Value. For a predicate $P(b)$ on indices write $N[P]$ for the cardinality of the finset obtained by filtering `Finset.univ` (all of `Ix p q`) with the predicate `fun b => P b`, this natural number then being cast to `ℚ`. (Decidability of the predicates comes from the earlier `Decidable (sameBlock a b)` instance and the decidable order on `ℚ`.) Let $S(b)$ abbreviate `sameBlock a b` (both indices in the same summand). The four counts are

- $A_1 = N[\neg S(b) \wedge \mathrm{lam}\,b < \mathrm{lam}\,a]$,
- $A_2 = N[\neg S(b) \wedge \mathrm{lam}\,a < \mathrm{lam}\,b]$,
- $B_1 = N[S(b) \wedge \mathrm{lam}\,b < \mathrm{lam}\,a]$,
- $B_2 = N[S(b) \wedge \mathrm{lam}\,a < \mathrm{lam}\,b]$,

(each conjunction written in this order: the block condition first, then the strict inequality). The value is
$$\mathrm{rhoNC}\ \mathrm{lam}\ a \;=\; \frac{A_1 - A_2}{2} - \frac{B_1 - B_2}{2},$$
with subtraction and division performed in `ℚ` (the casts happen on each card before subtracting).

## D66. `Formalism.BasicNotions.TH.blattner`

A definition. Binders: `{p q : ℕ}` implicit, then explicit `(lam : Ix p q → ℚ)`. Result type: the function type `Ix p q → ℚ`.

Value: the lambda sending an index $a$ to $\mathrm{lam}\,a + \mathrm{rhoNC}\ \mathrm{lam}\ a$ (i.e. `lam a` plus `rhoNC lam a`, using D65).

## D67. `Formalism.BasicNotions.TH.rhoSq`

A definition with a single explicit binder `(n : ℕ)` and result type `ℚ`.

Value: the finite sum over $i$ in `Finset.range n` of the square (natural-number exponent 2) of the rational number $\frac{(n:\mathbb{Q}) - 1}{2} - (i:\mathbb{Q})$, i.e.
$$\mathrm{rhoSq}\,n = \sum_{i=0}^{n-1}\Big(\tfrac{n-1}{2} - i\Big)^2 ,$$
where both $n$ and $i$ are cast from `ℕ` to `ℚ` before the subtraction (so $n-1$ is rational subtraction, not truncated).

## D68. `Formalism.BasicNotions.TH.normSq`

A definition. Binders: `{p q : ℕ}` implicit, explicit `(lam : Ix p q → ℚ)`. Result type `ℚ`.

Value: the sum over all indices $a$ (sum over `Finset.univ` of the fintype `Ix p q`) of `lam a ^ 2` (natural exponent 2), i.e. $\sum_a \mathrm{lam}(a)^2$.

## D69. `Formalism.BasicNotions.TH.IsParam`

A definition of a proposition. Binders: `{p q : ℕ}` implicit, explicit `(lam : Ix p q → ℚ)`. Result `Prop`.

Value: the conjunction (right-nested `∧`) of four statements, in this order:

1. `lam` is injective (`Function.Injective lam`);
2. for all indices `a b`, if `posC a b` holds (the earlier relation: same block and the first strictly precedes the second in `Fin` order) then `lam b < lam a` (strict decrease along each block);
3. for every `a` there is an integer `k : ℤ` with `2 * lam a = k` (the integer cast to `ℚ`), i.e. every value is a half-integer;
4. for all `a b` there is an integer `k : ℤ` with `lam a - lam b = k` (cast to `ℚ`), i.e. all differences are integral.

## D70. `Formalism.BasicNotions.TH.GapGe`

A definition of a proposition. Binders: `{p q : ℕ}` implicit, explicit `(lam : Ix p q → ℚ)`, explicit real number `(h : ℝ)`. Result `Prop`.

Value: for all indices `a b`, if `¬ sameBlock a b` then $h \le |x|$, where $x$ is the rational difference `lam a - lam b` (computed in `ℚ`, type-ascribed as `ℚ`) cast into `ℝ`; the absolute value is taken in `ℝ`. So: every pair of indices lying in different blocks has $|\mathrm{lam}\,a - \mathrm{lam}\,b| \ge h$.

## D71. `Formalism.BasicNotions.TH.GapGt`

Identical shape to D70 (binders `{p q : ℕ}`, `(lam : Ix p q → ℚ)`, `(h : ℝ)`, result `Prop`), but with strict inequality: for all `a b` with `¬ sameBlock a b`, one has $h < |((\mathrm{lam}\,a - \mathrm{lam}\,b : \mathbb{Q}) : \mathbb{R})|$ (rational difference cast to the reals, then real absolute value).

## D72. `Formalism.BasicNotions.TH.shiftNu`

A definition by pattern matching on the index. Binders: `{p q : ℕ}` implicit, explicit rational `(c : ℚ)`, explicit `(μ : Ix p q → ℚ)`. Result type `Ix p q → ℚ` (the remaining argument is matched by equations).

Equations:
- on a left index `.inl i` (with `i : Fin p`) the value is `μ (.inl i) - c`;
- on a right index `.inr j` (with `j : Fin q`) the value is `μ (.inr j) + c`.

So the first block is shifted down by $c$ and the second block up by $c$.

## D73. `Formalism.BasicNotions.TH.degW`

A definition. Binders: `{p q : ℕ}` implicit, explicit `(c : ℚ)`, explicit `(μ : Ix p q → ℚ)`. Result `ℚ`.

Value: the sum over all indices `a` of `Ix p q` of the rational absolute value of `shiftNu c μ a` (D72), i.e. $\sum_a |\mathrm{shiftNu}\ c\ \mu\ a|$.

## D74. `Formalism.BasicNotions.TH.cPair`

A definition with explicit binders `(r s : ℕ)` and result type `ℚ`.

Value: $\big((r:\mathbb{Q}) - (s:\mathbb{Q})\big)/2$, both naturals cast to `ℚ` first (so the subtraction is rational, not truncated).

## D75. `Formalism.BasicNotions.TH.ofBlocks`

A definition by pattern matching. Binders: `{p q : ℕ}` implicit, then two explicit lists of rationals `(l₁ l₂ : List ℚ)`. Result type `Ix p q → ℚ` (the index is matched by equations).

Equations:
- on `.inl i` (with `i : Fin p`): `l₁.getD i 0`, i.e. the entry of `l₁` at position `i` (the `Fin p` element coerced to its natural-number value; 0-based indexing), with default `0` if the position is out of range;
- on `.inr j` (with `j : Fin q`): `l₂.getD j 0`, likewise for the second list.

Thus the first block reads off `l₁`, the second off `l₂`, padding with zeros.

## D76. `Formalism.BasicNotions.TH.pad`

A definition with explicit binders, in order: `(x : List ℤ)`, `(k : ℕ)`, `(y : List ℤ)`. Result type `List ℚ`.

Value: first form the integer list obtained by appending, left-associatively, `x`, then `List.replicate k 0` (the list of `k` integer zeros), then `y` (that is `(x ++ replicate k 0) ++ y`); then apply `List.map` with the lambda taking an integer `v` to its cast `(v : ℚ)`, i.e. casting each integer entry to a rational.

## D77. `Formalism.BasicNotions.TH.JointShape`

A definition of a proposition. Explicit binders in order: `(p q r s : ℕ)`, `(μ : Ix p q → ℚ)`, `(μ' : Ix r s → ℚ)`. Result `Prop`.

Value: there exist four integer lists `a b c d : List ℤ` (bound in a single existential, in that order) such that the following fourteen conditions hold (right-nested conjunction, in this order):

1. every `v ∈ a` satisfies `0 < v`;
2. every `v ∈ c` satisfies `0 < v`;
3. every `v ∈ b` satisfies `v < 0`;
4. every `v ∈ d` satisfies `v < 0`;
5. `a.Pairwise (· ≥ ·)` (weakly decreasing, as a `List.Pairwise` statement with the relation "greater-or-equal");
6. the same `Pairwise (· ≥ ·)` statement for `b`;
7. the same for `c`;
8. the same for `d`;
9. `a.length + b.length ≤ p`;
10. `c.length + d.length ≤ q`;
11. `a.length + d.length ≤ r`;
12. `c.length + b.length ≤ s`;
13. the function equality `shiftNu (cPair r s) μ = ofBlocks L₁ L₂` (as functions `Ix p q → ℚ`; `ofBlocks` at implicit sizes `p q`), where $L_1$ = `pad a k₁ b` with $k_1$ the natural number `p - a.length - b.length` (truncated subtraction, parsed as $(p - |a|) - |b|$), and $L_2$ = `pad c k₂ d` with $k_2$ = `q - c.length - d.length` (i.e. $(q - |c|) - |d|$);
14. the function equality `shiftNu (cPair p q) μ' = ofBlocks M₁ M₂` (as functions `Ix r s → ℚ`), where $M_1$ = `pad a k₃ d` with $k_3$ = `r - a.length - d.length` and $M_2$ = `pad c k₄ b` with $k_4$ = `s - c.length - b.length` (both truncated natural subtraction, left-associated).

Note the roles: for μ the first block is $a$, zeros, $b$ and the second is $c$, zeros, $d$; for μ' the first block is $a$, zeros, $d$ and the second is $c$, zeros, $b$. The shift constant for μ is `cPair r s` and for μ' is `cPair p q`.

## D78. `Formalism.BasicNotions.TH.block`

A definition with one explicit binder `(t : ℕ)` and result `List ℚ`.

Value: `List.map` applied to `List.range t` (the list $[0,1,\dots,t-1]$ of naturals) with the function sending `m` to $\frac{(t:\mathbb{Q}) - 1}{2} - (m:\mathbb{Q})$ (both naturals cast to `ℚ`). So `block t` is the list $\big[\tfrac{t-1}{2}, \tfrac{t-1}{2}-1, \dots, -\tfrac{t-1}{2}\big]$ of length $t$.

## D79. `Formalism.BasicNotions.TH.lamA`

A definition with explicit binders `(al be ga de : List ℚ)` (four rational lists, in that order). Result type: functions from `Ix P Q` to `ℚ`, where $P$ = `al.length + be.length` and $Q$ = `ga.length + de.length` (natural-number sums).

Value: `ofBlocks` (D75, at implicit sizes $P$, $Q$) applied to the first list `al ++ be` and the second list `ga ++ de`.

## D80. `Formalism.BasicNotions.TH.lamA'`

A definition with explicit binders `(t : ℕ)` then `(al be ga de : List ℚ)`. Result type: functions `Ix P Q → ℚ` with $P$ = `al.length + de.length + t` (left-associated: $(|al| + |de|) + t$) and $Q$ = `ga.length + be.length`.

Value: `ofBlocks` applied to the first list `al ++ block t ++ de` (left-associated append: `al`, then `block t` from D78, then `de`) and the second list `ga ++ be`. (Observe the type index lists the lengths as al, de, t, whereas the list itself has the order al, block t, de.)

## D81. `Formalism.BasicNotions.TH.lamM'`

A definition with explicit binders `(t : ℕ)` then `(al be ga de : List ℚ)`. Result type: functions `Ix P Q → ℚ` with $P$ = `al.length + de.length` and $Q$ = `ga.length + be.length + t` (left-associated).

Value: `ofBlocks` applied to the first list `al ++ de` and the second list `ga ++ block t ++ be` (left-associated: `ga`, then `block t`, then `be`).

## D82. `Formalism.BasicNotions.TH.HypA`

A definition of a proposition with explicit binders `(t : ℕ)` then `(al be ga de : List ℚ)`. Result `Prop`.

Write $E$ for the concatenated list `al ++ be ++ ga ++ de` (left-associated) and $\tau$ for the rational $((t:\mathbb{Q}) + 1)/2$. The value is the right-nested conjunction of, in order:

1. `1 ≤ t` (in `ℕ`);
2. $1 \le |al| + |be| + |ga| + |de|$ in `ℕ`, where $|\cdot|$ denotes `List.length` (sum left-associated);
3. `al.Pairwise (· > ·)` (strictly decreasing list);
4. `be.Pairwise (· > ·)`;
5. `ga.Pairwise (· > ·)`;
6. `de.Pairwise (· > ·)`;
7. $E$ has no duplicates (`List.Nodup`);
8. for every `e` in `al ++ ga`, `0 < e`;
9. for every `e` in `be ++ de`, `e < 0`;
10. for every `e ∈ E` there is an integer `k : ℤ` with $e = \tau + k$ (in that order: $\tau$ plus the cast of $k$ to `ℚ`);
11. for every `e ∈ E`, $\tau \le |e|$ (rational absolute value).

## D83. `Formalism.BasicNotions.TH.HypG`

A definition of a proposition with explicit binders `(t : ℕ)` then `(al be ga de : List ℚ)`. Result `Prop`.

Abbreviations: write $|\cdot|$ for `List.length`; let $n$ be the natural number $|al| + |be| + |ga| + |de|$ (left-associated sum in `ℕ`), and let $m$ be the natural number given by `min` applied to the two naturals $|al| + |be|$ and $|ga| + |de|$ (in that order). Let $R$ be the real number obtained by casting the natural number $n + t$ (sum formed in `ℕ`, i.e. the five-term left-associated sum $|al| + |be| + |ga| + |de| + t$ carrying the type ascription `ℕ`) to `ℝ` and raising it to the natural power `3` (monoid power). Let $C$ be the real number
$$C = 120 \cdot (n:\mathbb{R}) \cdot (m:\mathbb{R})^{3/2},$$
where the multiplication is left-associated, $n$ and $m$ are cast from `ℕ` to `ℝ`, and the exponent is the real number `(3 : ℝ) / 2` (real power `rpow`).

Value: the conjunction, in order, of

1. `GapGt (lamA al be ga de) R` (D71, D79);
2. `GapGt (lamA' t al be ga de) R` (D80);
3. `GapGe (lamA al be ga de) C` (D70).

## D84. `Formalism.BasicNotions.TH.HypGm`

Exactly like D83 (same binders `(t : ℕ)` then `(al be ga de : List ℚ)`, result `Prop`, same real numbers $R$ and $C$), except that the second conjunct uses D81 in place of D80. Value: `GapGt (lamA al be ga de) R` and `GapGt (lamM' t al be ga de) R` and `GapGe (lamA al be ga de) C`, with
$R = \big((|al|+|be|+|ga|+|de|+t : \mathbb{N}) : \mathbb{R}\big)^3$ (natural power) and $C = 120 \cdot ((|al|+|be|+|ga|+|de| : \mathbb{N}):\mathbb{R}) \cdot ((\min(|al|+|be|,\ |ga|+|de|) : \mathbb{N}):\mathbb{R})^{(3:\mathbb{R})/2}$ (real power), exactly as in D83.

## D85. `Formalism.BasicNotions.TH.UnitHW`

A definition of a proposition. Binders, in order: implicit `{p q : ℕ}`, implicit `{T : GrpData p q}`, explicit `(D : DSRep T)`, explicit `(Λ : Ix p q → ℚ)`, explicit `(v : D.HK.V)` (a vector of the underlying space of the `(g,K)`-module field `HK` of the discrete-series record `D`). Result `Prop`.

Value: the conjunction of
1. `IsHW D.HK.act Λ v` — `v` is a highest-weight vector of weight `Λ` for the action field `act` of `D.HK` (the earlier `IsHW` from section `Modules`, with its implicit `p q`, the space `D.HK.V` and its module instances inferred);
2. the norm of `D.ι v` (the image of `v` under the embedding field `ι` of `D` into the Hilbert space `D.U.H`) equals `1`.

## D86. `Formalism.BasicNotions.TH.JointHW`

A definition of a proposition. Binders, in order: implicit `{p q r s : ℕ}`; implicit `{T0 : GrpData N₁ N₂}` where $N_1$ = `p * r + q * s` and $N_2$ = `p * s + q * r`; implicit `{T1 : GrpData p q}`; implicit `{T2 : GrpData r s}`; explicit `(F : FockData T0 T1 T2)`; explicit `(Λ : Ix p q → ℚ)`; explicit `(Λ' : Ix r s → ℚ)`; explicit `(Φ : Pol p q r s)` (a polynomial in the Fock model). Result `Prop`.

Value: the right-nested conjunction of
1. `Φ ∈ F.J` (D63: Φ is killed by the lowering parts of both actions);
2. `IsHW F.act1 Λ Φ` (highest-weight vector of weight Λ for the first action, D61);
3. `IsHW F.act2 Λ' Φ` (highest-weight vector of weight Λ' for the second action, D62);
4. `‖F.ι Φ‖ = 1`, the norm of the image of Φ under the embedding field `ι` of `F` into the Hilbert space `F.H` equals one.

## D87. `Formalism.BasicNotions.TH.mcoef`

A definition. Binders: implicit `{p q : ℕ}`, implicit `{T : GrpData p q}`, explicit `(D : DSRep T)`, explicit `(v : D.HK.V)`, explicit group element `(g : T.G)`. Result `ℂ`.

Value: the complex inner product `inner ℂ x y` in the Hilbert space `D.U.H` with first argument $x$ = `D.ι v` and second argument $y$ = the operator `D.U.π g` (the unitary representation field `π` of the `URep` field `U` of `D`, evaluated at `g`) applied to `D.ι v`. That is, the matrix coefficient $\langle \iota v,\ \pi(g)\,\iota v\rangle$.

## D88. `Formalism.BasicNotions.TH.eFun`

A definition with the same binders as D87: implicit `{p q : ℕ}`, implicit `{T : GrpData p q}`, explicit `(D : DSRep T)`, explicit `(v : D.HK.V)`, explicit `(g : T.G)`. Result `ℂ`.

Value: the product of the formal degree field `D.fdeg` (a real number) cast to `ℂ`, times `star` (complex conjugation) of `mcoef D v g` (D87); i.e. $d_D \cdot \overline{\mathrm{mcoef}\ D\ v\ g}$.

## D89. `Formalism.BasicNotions.TH.ProvA`

A structure with no parameters (declared with `structure ProvA where`, universe inferred; since `GrpData` carries a field `G : Type`, this lands in `Type 1`). Its fields, in order:

1. `grp`, of type: for all naturals `p` and `q`, `GrpData p q` — a choice of group datum for every pair of natural numbers;
2. `fock` — for all naturals `p q r s`, a value of `FockData A B C` where $A$ is `grp` applied to the two naturals $pr + qs$ (Lean `p * r + q * s`) and $ps + qr$ (Lean `p * s + q * r`), in that order, $B$ = `grp p q` and $C$ = `grp r s`; binder order of the Π-type is `p q r s`;
3. `ds`, of type: for all naturals `p` and `q`, a function from weights (`Ix p q → ℚ`) to `DSRep` of the group datum `grp p q` — i.e. a discrete-series datum for each rational weight.

No instance-bracket fields and no proof fields. This closes namespace `Formalism.BasicNotions.TH` (line 473).

## D90. `Formalism.BasicNotions.TH.HSp`

Context for this and the following entries: after the first namespace closes, the file reopens `namespace Formalism.BasicNotions`, opens `MeasureTheory`, and makes `Formalism.BasicNotions.Host.cmStar` a local instance (so for any host $H$, the CM complex-conjugation `StarRing` structure on the host field `H.E` is found by instance search). Then it opens `namespace TH` (so the full prefix is again `Formalism.BasicNotions.TH`). Throughout, `D7` is the imported structure `Formalism.BasicNotions.D7` (a `Type 1`); for `D : D7` we use its fields `D.R : Ranks`, `D.host : Host D.R`, `D.what₂ : Rows.Data D.R`, the equivalence `D.eTau` from `D.what₂.Tau` to the subgroup `D.R.Psi` of `D.R.GG`, the family `D.hcW` (a word and a $\tau$ give an `HCParam D.R`), and `D.cd : CDHaar`.

An abbreviation (declared with `abbrev`) with a single explicit argument `(D : D7)` and result type `Type 1`. Its value is the imported structure type `Formalism.BasicNotions.HSpace` applied to the host number field `D.host.E` (the field and number-field instances come from the host; the `StarRing` instance needed by `HSpace` is the local instance `Host.cmStar` of `D.host`). In words: $\mathrm{HSp}(D)$ is the type of hermitian spaces over the CM field of $D$'s host.

## D91. `Formalism.BasicNotions.TH.tauE`

A definition with explicit arguments `(D : D7)` and `(τ : D.what₂.Tau)`, returning a ring homomorphism from `D.host.E` to `ℂ` (type `D.host.E →+* ℂ`).

Value: transport $\tau$ along the equivalence `D.eTau` to get an element of the subgroup `D.R.Psi`; take its underlying group element (the first projection `.1`, an element of `D.R.GG`); and apply the host's embedding map `Host.emb` of `D.host` to it. So the value is `D.host.emb g` where $g$ is the underlying element of `D.eTau τ`.

## D92. `Formalism.BasicNotions.TH.gramAt`

A definition with explicit arguments `(D : D7)`, `(V : HSp D)`, `(τ : D.what₂.Tau)`, returning a square `Matrix` with complex entries whose row and column index types are both `Fin V.rank` (the rank field of the hermitian space `V`).

Value: take the Gram matrix `HSpace.gram V` (a matrix with entries in the host field `D.host.E`) and apply `Matrix.map` with the ring homomorphism `tauE D τ`, i.e. push every entry into $\mathbb C$ via the embedding attached to $\tau$.

## D93. `Formalism.BasicNotions.TH.GrpData.covU`

A definition with implicit natural numbers `{p q : ℕ}`, an explicit `(T : GrpData p q)` (here `GrpData` is the structure `Formalism.BasicNotions.TH.GrpData` from the first namespace, with carrier `T.G`, the homomorphism `T.cov` into `GL (Ix p q) ℂ`, and the membership proof field `T.cov_mem`), and an explicit point `(x : T.G)`. Its result type is `UpqT p q` (the imported type `Formalism.BasicNotions.UpqT`, defined to be the subgroup `Formalism.UG.Upq p q` viewed as a type).

Value: the anonymous-constructor element of the subgroup `Formalism.UG.Upq p q` whose underlying invertible matrix is `T.cov x` and whose membership proof is `T.cov_mem x`; this element is written with a type ascription to `Formalism.UG.Upq p q` and is then accepted as an element of `UpqT p q` (definitionally the same type).

## D94. `Formalism.BasicNotions.TH.SPar`

An abbreviation (declared with `abbrev`) with no arguments, of type `Type`, whose value is the type of finite sets of pairs of a rational number and a boolean: `Finset (ℚ × Bool)`.

## D95. `Formalism.BasicNotions.TH.TPar`

A structure with one explicit parameter `(D : D7)` (its sort is inferred; all fields live in `Type`/`Prop`, so it lands in `Type`). Write $k$, $m$ for `D.R.k`, `D.R.m` and `Tau` for `D.what₂.Tau`. Fields, in order:

1. `t : ℕ`.
2. `t_odd`: a proof that `t` is odd (`Odd t`).
3. `t_ge`: a proof that `D.R.r + 5 ≤ t` (natural-number inequality, with `Ranks.r` of `D.R`).
4. `u`: a function from `Tau` to functions `Fin k → ℚ`.
5. `v`: a function from `Tau` to functions `Fin (k - 1) → ℚ` (truncated subtraction).
6. `b`: a function from `Tau` to functions `Fin m → ℚ`.
7. `e`: a function from `Tau` to functions `Fin m → ℚ`.
8. `eta : Tau → ℚ`.
9. `eta_half`: a proof that for every `τ`, either `eta τ = 1 / 2` or `eta τ = -(1 / 2)` (a disjunction, stated as a universally quantified proposition over `τ`).

## D96. `Formalism.BasicNotions.TH.TPar.ofWord`

Here the file opens `namespace TPar` and declares the section variables `{D : D7}` (implicit) and `(P : TPar D)` (explicit). This definition has its own explicit binder named `D`, which shadows the section variable, and it does not mention `P`; hence it takes no section variables. Its signature: explicit `(D : D7)`, explicit `(w : D.what₂.Word)`, explicit `eta`, a function from `D.what₂.Tau` to `ℚ`, and an explicit hypothesis `h` stating that for all `τ`, `eta τ` equals `1 / 2` or equals `-(1 / 2)` (the same shape as the field `eta_half`). The result type is `TPar D`.

Value, given by `where`-style field assignments:
- `t` is the rank datum `D.R.t`;
- `t_odd` is the field `D.R.t_odd`;
- `t_ge` is `D.R.rank_add_five_le` (this has type $k+m-1+5\le t$, which matches `D.R.r + 5 ≤ D.R.t` by unfolding `Ranks.r`);
- `u` is the function sending `τ` to the `u`-component of the Harish-Chandra parameter `D.hcW w τ`; likewise `v`, `b`, `e` send `τ` to the `v`-, `b`-, `e`-components of `D.hcW w τ`;
- `eta` is the argument `eta`, and `eta_half` is `h`.

## D97. `Formalism.BasicNotions.TH.TPar.Interlace`

A definition of a `Prop`, taking the section variables `{D : D7}` and `(P : TPar D)` and no further arguments. Write $k,m$ for `D.R.k`, `D.R.m`. The statement is: for every `τ` (of type `D.what₂.Tau`), the conjunction of four clauses (right-nested `∧`):

1. For every `i : Fin (k - 1)`: `P.v τ i` is strictly less than `P.u τ` evaluated at the index of `Fin k` with value `i.1`, and `P.u τ` evaluated at the index with value `i.1 + 1` is strictly less than `P.v τ i`. (Both index bounds are discharged by `omega`.)
2. For every proof `h : 0 < k` and every proof `h' : 0 < m`: the negation of `P.b τ` at the index $0$ (bound `h'`) is strictly less than `P.u τ` at the index $k-1$ (bound by `omega`).
3. For every `j : Fin m`: the value of `P.b τ` at `j` is strictly below the value of `P.e τ` at `j`.
4. For every `j : Fin m` and every proof `h` that `j.1 + 1 < m`: `P.e τ j` is strictly less than `P.b τ` at the index with value `j.1 + 1` (bound `h`).

## D98. `Formalism.BasicNotions.TH.TPar.block`

A definition that uses neither section variable, so its signature is just explicit `(c : ℚ)` and explicit `(len : ℕ)`, with result `Finset ℚ`. (Inside `namespace TPar`, later uses of the bare name `block` refer to this declaration, not to the list-valued `TH.block` of the first namespace.)

Value: the image of `Finset.range len` under the map sending a natural number $a$ to $c + \frac{\mathrm{len}-1}{2} - a$, computed in $\mathbb Q$ (with `len` and `a` cast to `ℚ`, the expression parsed as $(c + (\mathrm{len}-1)/2) - a$). So it is the symmetric string $\{c+\tfrac{\mathrm{len}-1}{2},\,c+\tfrac{\mathrm{len}-1}{2}-1,\dots,c-\tfrac{\mathrm{len}-1}{2}\}$ centred at $c$.

## D99. `Formalism.BasicNotions.TH.TPar.Dpar`

A definition taking the section variables `{D : D7}` and `(P : TPar D)`, then explicit `(j : ℕ)` and `(τ : D.what₂.Tau)`, with result type `SPar`. Write $k,m$ for `D.R.k`, `D.R.m`. Define three finsets of pairs in `ℚ × Bool`:

- $A$: the image of `Finset.univ` over `Fin (k - 1)` under $i \mapsto$ (`P.v τ i`, `true`).
- $B$: the image of `Finset.univ` over `Fin m` under $i \mapsto$ (`-P.b τ i`, $\beta_i$), where $\beta_i$ is the boolean `decide` of the proposition "`i.1 ≤ j` or `Even (i.1 - j)`" (the subtraction is truncated natural subtraction).
- $C$: take the finset of `i : Fin m` with `i.1 < j` (i.e. `Finset.univ` filtered by that predicate), and form the `Finset.biUnion` over it of the finsets obtained by mapping $x \mapsto (x, \texttt{true})$ over the finset `block c P.t`, where $c$ is the negative of `P.e τ i` (this is the `TPar.block` above, with centre $c$ and length the field `t` of `P`).

Then form the union `A ∪ B ∪ C` (left-associated, i.e. $(A\cup B)\cup C$), and the value is its image under the map sending a pair `x` to the pair whose first component is `x.1` plus a shift $s$ and whose second component is `x.2`, where $s$ is `P.eta τ` if `j` is odd (`Odd j`) and `0` otherwise (an `if … then … else` expression).

## D100. `Formalism.BasicNotions.TH.TPar.Xpar`

A definition taking the section variables `{D : D7}` and `(P : TPar D)`, then explicit `(j : ℕ)` and `(τ : D.what₂.Tau)`, with result type `SPar`. The value is the union (no final shift) of two finsets:

- the image of `Finset.univ` over `Fin D.R.k` under $i\mapsto$ (`P.u τ i`, `true`);
- the `Finset.biUnion`, over the `i : Fin D.R.m` with `i.1 < j` (universe filtered by that predicate), of the image under $x\mapsto (x,\texttt{true})$ of `TPar.block` applied to the centre $-$(`P.e τ i`) and the length (`P.t`) $+ 1$. Note the block length here is one more than the field `t` (whereas `Dpar` uses length exactly `P.t`).

## D101. `Formalism.BasicNotions.TH.TPar.Centred`

A definition of a `Prop`, taking the section variables `{D : D7}` and `(P : TPar D)` and nothing else. Let $g$ denote the rational number $(\,(t:\mathbb Q) + 3)/2$ where $t$ is `P.t` cast to `ℚ`. The statement: for every `τ` and every `j : Fin D.R.m`, a right-nested conjunction of four clauses.

For readability write $u_i$, $v_i$, $b_i$, $e_i$ for the values of `P.u τ`, `P.v τ`, `P.b τ`, `P.e τ` at an index $i$ (for the fixed `τ`). The four clauses are:

1. for all `i` (ranging over `Fin D.R.k`), $g \le |u_i + e_j|$;
2. for all `i` (ranging over `Fin (D.R.k - 1)`), $g \le |v_i + e_j|$;
3. for all `i` (ranging over `Fin D.R.m`), $g \le |e_j - b_i|$;
4. for every `j' : Fin D.R.m` with `j' ≠ j`, and every `x` that is a member of the finset `TPar.block` at centre $-e_{j'}$ and length `P.t`, one has $g \le |x + e_j|$.

(Absolute values are the rational `|·|`; the ranges of `i` are inferred from which component is applied.) After this the file closes `TPar` and `TH`, and then writes `open TH`.

## D102. `Formalism.BasicNotions.TH.HaarCd`

Declared at the level of `namespace Formalism.BasicNotions` with the explicit name prefix `TH.`, so its full name is as in the heading; no section variables. Signature: explicit `(D : D7)` and explicit `(A : TH.ProvA)` (the structure of the first namespace bundling, for every pair `p q`, a `GrpData p q` as the field `A.grp p q`), with result `Prop`.

Statement: for all natural numbers `p` and `q`, the push-forward measure `Measure.map` (i.e. `MeasureTheory.Measure.map`) of the Haar measure field `(A.grp p q).haar` along the map `GrpData.covU` of `A.grp p q` (the function $x\mapsto$ `covU (A.grp p q) x` into `UpqT p q`) equals the measure `D.cd.cd p q`, the `cd` field of the `CDHaar` datum `D.cd` evaluated at `p` and `q`.

## D103. `Formalism.BasicNotions.TH.parIdx`

Also declared with the explicit `TH.` prefix at the `Formalism.BasicNotions` level; no section variables. Signature: explicit `(q : ℝ)`, then explicit `(r s : ℕ)`, result `ℝ`.

For a natural $n$ write $\Pi_n$ for the real product $\prod_{i \in \mathrm{Icc}(1,n)} \bigl(1 - q^{-i}\bigr)$, where the product is `Finset.prod` over `Finset.Icc 1 n` (a finset of naturals), and $q^{-i}$ is the integer power (`zpow`) of the real $q$ with exponent the integer $-(i:\mathbb Z)$, i.e. $i$ is cast to `ℤ` and negated. The value is
$$\mathrm{parIdx}(q,r,s) \;=\; \frac{q^{\,r s}\cdot \Pi_{r+s}}{\Pi_r \cdot \Pi_s},$$
where $q^{rs}$ is the natural-number power (the exponent is the natural product `r * s`). Precisely, the expression is the real division whose numerator is $q^{rs}$ times $\Pi_{r+s}$ (the latter in parentheses), and whose denominator is the parenthesised product $\Pi_r \cdot \Pi_s$ (with $\Pi_r$ itself parenthesised and $\Pi_s$ written last without parentheses).

## D104. `Formalism.BasicNotions.ThetaX`

A structure declared directly in namespace `Formalism.BasicNotions` (after `open TH`, with `open MeasureTheory` and with the host star structure `Formalism.BasicNotions.Host.cmStar` as a local instance, so that every `HSpace` over the host field makes sense). Signature: one explicit parameter `D` of type `D7`, and the structure lives in `Type 1`. It bundles abstract data about "automorphic forms" on the Hermitian spaces attached to `D`, theta-type lifts between them, and period pairings.

Notation used in this entry and in D105–D118. $E$ is the host field `D.host.E`. $\mathcal T$ is the type `D.what₂.Tau` of archimedean labels $\tau$. The names `Word`, `Tup`, `Mu`, `Mult`, `Amb`, `perCol`, `multTop`, `io`, `mu0` denote the components of the row data `D.what₂` with those names (so e.g. "`Tup`" means `D.what₂.Tup`). $m,k,r,t_0$ denote `D.R.m`, `D.R.k`, `D.R.r` (the derived rank $k+m-1$) and `D.R.t`. The word "space" means an element of `HSp D` (the abbreviation `TH.HSp D`, i.e. a Hermitian space over $E$). For a space $A$, `A.V` is its underlying $E$-vector space and `A.rank` its rank, and $\mathrm{Hom}_E(A,B)$ denotes the type of $E$-linear maps from `A.V` to `B.V` (written with `→ₗ[D.host.E]`). `sp` abbreviates `D.sp` (so `sp.X j`, `sp.Y j`, `sp.iXY j`, `sp.iX'`, `sp.eYm` are its components). For a space $V$ and $\tau:\mathcal T$, $U(V,\tau)$ denotes the set of complex matrices `Formalism.QuantumDeterminants.UH` applied to the matrix `gramAt D V τ` (matrices $g$ indexed by `Fin V.rank` with $g^{H}\,G\,g=G$, $G$ the $\tau$-image of the Gram matrix). A submodule written where a type is expected (e.g. "`cusp V`" as a type) means its coercion to a type (the subtype); its elements are coerced back into the ambient module where needed. Complex conjugation is `star`.

Fields, in this exact order (inside each field the binder names are as given; unannotated binders get the types forced by their use; earlier fields are referred to by name):

1. `AF`, of type `HSp D → Type`.
2. `afAdd` — an instance-implicit (square-bracket) field: for every space `V`, an instance `AddCommGroup (AF V)`.
3. `afMod` — instance-implicit field: for every `V`, an instance `Module ℂ (AF V)`.
4. `cusp`: for every `V`, a `Submodule ℂ (AF V)`.
5. `pet`: for every `V`, a function `AF V → cusp V → ℂ` (second argument an element of the subtype).
6. `pet_add_left`: for all $V,F,F',G$ (binders in that order; $F,F'$ in `AF V`, $G$ in `cusp V`): $\mathrm{pet}\,V\,(F+F')\,G=\mathrm{pet}\,V\,F\,G+\mathrm{pet}\,V\,F'\,G$.
7. `pet_smul_left`: for all $V$, complex $c$, $F$, $G$: $\mathrm{pet}\,V\,(c\bullet F)\,G$ equals `star c` times (ring product) $\mathrm{pet}\,V\,F\,G$.
8. `pet_right`: for all $V$ and $F$, the function `pet V F` satisfies `IsLinearMap ℂ` (linearity in the cusp-form argument).
9. `pet_symm`: for all $V$ and $F,G$ of type `cusp V`: $\mathrm{pet}\,V\,F\,G$ (with $F$ coerced to `AF V`) equals `star` of $\mathrm{pet}\,V\,G\,F$ (with $G$ coerced).
10. `pet_pos`: for all $V$ and $F$ of type `cusp V`, $F\neq 0$ implies $0<\mathrm{Re}(\mathrm{pet}\,V\,F\,F)$ (first $F$ coerced; real part is `.re`).
11. `actR`: for every $V$ and $\tau:\mathcal T$, a function from complex square matrices indexed by `Fin V.rank` (the `Matrix` type whose two index types are both `Fin V.rank` and whose entries lie in `ℂ`) to the endomorphisms `Module.End ℂ (AF V)`.
12. `actR_one`: for all $V,\tau$: $\mathrm{actR}\,V\,\tau\,1=1$.
13. `actR_mul`: for all $V,\tau$, for all $g\in U(V,\tau)$, for all $h\in U(V,\tau)$: $\mathrm{actR}\,V\,\tau\,(g h)=\mathrm{actR}\,V\,\tau\,g\cdot \mathrm{actR}\,V\,\tau\,h$ (product of endomorphisms).
14. `actR_cusp`: for all $V,\tau$, for all $g\in U(V,\tau)$, for all $F$ in `cusp V` (bounded quantifier over membership): $(\mathrm{actR}\,V\,\tau\,g)(F)$ is a member of `cusp V`.
15. `Gf`, of type `HSp D → Type`.
16. `gfGrp` — instance-implicit field: for every `V`, an instance `Group (Gf V)`.
17. `actF`: for every `V`, a monoid homomorphism (arrow `→*`) from `Gf V` to `Module.End ℂ (AF V)`.
18. `actF_cusp`: for all $V$ and $g$, for all $F$ in `cusp V`: $(\mathrm{actF}\,V\,g)(F)$ lies in `cusp V`.
19. `actF_actR`: for all $V,g,\tau,h$ ($h$ an arbitrary matrix, no unitarity hypothesis): $\mathrm{actF}\,V\,g\cdot\mathrm{actR}\,V\,\tau\,h=\mathrm{actR}\,V\,\tau\,h\cdot\mathrm{actF}\,V\,g$ in `Module.End`.
20. `Ksph`: for every `V`, a function from finite sets (`Finset`) of height-one primes — the type `IsDedekindDomain.HeightOneSpectrum` of the ring `NumberField.RingOfIntegers D.host.F` (the integers of the real subfield of the host) — to subgroups `Subgroup (Gf V)`.
21. `Ksph_mono`: for all $V,S,S'$: $S\subseteq S'$ implies $\mathrm{Ksph}\,V\,S'\le\mathrm{Ksph}\,V\,S$.
22. `typ`: for every `V`, a function taking a map $\mathcal T\to$ `SPar` (here `SPar` is `TH.SPar`, finite sets of pairs in $\mathbb Q\times$`Bool`) and returning a `Submodule ℂ (AF V)`.
23. `Chr`, of type `Type`.
24. `chrGrp` — instance-implicit field: an instance `CommGroup Chr`.
25. `infTy`: of type `Chr → D.what₂.Tau → ℚ`.
26. `infTy_mul`: for all $\chi,\chi',\tau$: $\mathrm{infTy}(\chi\chi')\,\tau=\mathrm{infTy}\,\chi\,\tau+\mathrm{infTy}\,\chi'\,\tau$.
27. `chrOf`: of type `Tup → ℕ → Chr` (i.e. first argument in `D.what₂.Tup`).
28. `chrOf_inf`: for all $\mu$, all $j$ of type `Fin D.R.m`, all $\tau$: $\mathrm{infTy}(\mathrm{chrOf}\,\mu\,(j.1+1))\,\tau=-\,e_\tau(j)$, where $e_\tau$ is the field `e` of the Harish-Chandra parameter `D.hc τ`.
29. `etaT`: an element of `Chr`.
30. `etaT_inf`: for all $\tau$: $\mathrm{infTy}\,\mathrm{etaT}\,\tau=1/2$ or $\mathrm{infTy}\,\mathrm{etaT}\,\tau=-(1/2)$.
31. `etaT_pos`: for all $\tau$: $\mathrm{infTy}\,\mathrm{etaT}\,\tau=1/2$.
32. `Sch`, of type `HSp D → HSp D → Type`.
33. `schAdd` — instance-implicit field: for all `V W`, an instance `AddCommGroup (Sch V W)`.
34. `schMod` — instance-implicit field: for all `V W`, an instance `Module ℂ (Sch V W)`.
35. `fact`: for all `V W`, a `Set (Sch V W)`.
36. `kfin`: for all `V W`, a `Submodule ℂ (Sch V W)`.
37. `th`: for all `V W`, a function of two arguments in `Chr` returning a $\mathbb C$-linear map (`→ₗ[ℂ]`) from `Sch V W` into the $\mathbb C$-linear maps from `cusp V` to `AF W`. (Theta lift from $V$ to $W$ with two characters and a Schwartz function.)
38. `Xs`, of type `ℕ → ℕ → HSp D`.
39. `Xs_rank`: for all $t,j$: $j\le m$ implies `(Xs t j).rank` $=k+j\,(t+1)$.
40. `Xs_sig`: for all $t,j$: $j\le m$ implies the conjunction of `SigOK` and `IsDefinite` for the space `Xs t j` (in that order).
41. `Ys`, of type `ℕ → ℕ → HSp D`.
42. `Ys_rank`: for all $t,j$: $j\le m$ implies `(Ys t j).rank` $=r+j\,t$.
43. `Ys_sig`: for all $t,j$: $j\le m$ implies `SigOK` of `Ys t j`.
44. `iXYs`: for all $t,j$, an element of $\mathrm{Hom}_E(\mathrm{Xs}\,t\,j,\ \mathrm{Ys}\,t\,j)$.
45. `iXYs_isom`: for all $t,j$: $j<m$ implies `HSpace.IsIsomEmb` holds for the source `Xs t j`, target `Ys t j` and map `iXYs t j`.
46. `iYXm`: for all $t$, an element of $\mathrm{Hom}_E(\mathrm{Ys}\,t\,m,\ \mathrm{Xs}\,t\,m)$ (reverse direction, only at index $m$).
47. `iYXm_isom`: for all $t$: `HSpace.IsIsomEmb` for source `Ys t D.R.m`, target `Xs t D.R.m` and map `iYXm t`.
48. `YsLow`, of type `ℕ → ℕ → ℕ → HSp D`.
49. `YsLow_zero`: for all $t,j$: $\mathrm{YsLow}\,t\,j\,0=\mathrm{Ys}\,t\,j$.
50. `Xs_rec`: for all $j$: $j\le m$ implies $\mathrm{Xs}\,t_0\,j$ equals `sp.X j`.
51. `Ys_rec`: for all $j$: $j\le m$ implies $\mathrm{Ys}\,t_0\,j$ equals `sp.Y j`.
52. `conjAF`: for every `V`, a function `AF V → AF V`.
53. `conjAF_add`: for all $V,F,F'$: $\mathrm{conjAF}\,V\,(F+F')=\mathrm{conjAF}\,V\,F+\mathrm{conjAF}\,V\,F'$.
54. `conjAF_smul`: for all $V$, complex $c$, $F$: $\mathrm{conjAF}\,V\,(c\bullet F)=(\mathrm{star}\,c)\bullet\mathrm{conjAF}\,V\,F$ (scalar action on the right side too).
55. `conjAF_conjAF`: for all $V,F$: applying `conjAF V` twice to $F$ gives $F$.
56. `conjAF_cusp`: for all $V$, for all $F$ in `cusp V`: `conjAF V F` lies in `cusp V`.
57. `Pos`: for all spaces $A,B$ (explicit binder names `A B`), a function from $\mathrm{Hom}_E(A,B)$ to `Type`.
58. `FJd`: same type as `Pos`: for all spaces $A,B$, a function $\mathrm{Hom}_E(A,B)\to$ `Type`.
59. `fjAdd` — instance-implicit field: for all $A,B,\iota$, an instance `AddCommGroup (FJd A B ι)`.
60. `fjMod` — instance-implicit field: for all $A,B,\iota$, an instance `Module ℂ (FJd A B ι)`.
61. `Bper`: for all spaces $A,B$ and $\iota:\mathrm{Hom}_E(A,B)$ (binders named `A B ι`), a function taking successively an element of `Pos A B ι`, an element of `FJd A B ι`, an element of `AF A`, and an element of `cusp B`, and returning a complex number.
62. `Bper_right`: for all $A,B,\iota,p,s,\varphi$: `Bper A B ι p s φ` satisfies `IsLinearMap ℂ`.
63. `Bper_add_left`: for all $A,B,\iota,p,s,\varphi,\varphi',F$: $\mathrm{Bper}\,A\,B\,\iota\,p\,s\,(\varphi+\varphi')\,F$ equals the sum of the same expression with $\varphi$ and with $\varphi'$.
64. `Bper_smul_left`: for all $A,B,\iota,p,s$, complex $c$, $\varphi$, $F$: $\mathrm{Bper}\,A\,B\,\iota\,p\,s\,(c\bullet\varphi)\,F$ equals `star c` times (ring product) $\mathrm{Bper}\,A\,B\,\iota\,p\,s\,\varphi\,F$.
65. `Bper_odd`: for all $A,B,\iota,p$: if the natural-number difference `B.rank - A.rank` is `Odd`, then for all $s,s',\varphi,F$: $\mathrm{Bper}\,A\,B\,\iota\,p\,s\,\varphi\,F=\mathrm{Bper}\,A\,B\,\iota\,p\,s'\,\varphi\,F$.
66. `Btop`: for all spaces $A,B$, a function taking $\iota:\mathrm{Hom}_E(B,A)$ (note the reversed direction, from `B.V` to `A.V`), then an element of `AF A`, then an element of `cusp B`, returning a complex number.
67. `Btop_right`: for all $A,B,\iota,\varphi$: `Btop A B ι φ` satisfies `IsLinearMap ℂ`.
68. `Btop_add_left`: for all $A,B,\iota,\varphi,\varphi',F$: $\mathrm{Btop}\,A\,B\,\iota\,(\varphi+\varphi')\,F=\mathrm{Btop}\,A\,B\,\iota\,\varphi\,F+\mathrm{Btop}\,A\,B\,\iota\,\varphi'\,F$.
69. `Btop_smul_left`: for all $A,B,\iota$, complex $c$, $\varphi$, $F$: $\mathrm{Btop}\,A\,B\,\iota\,(c\bullet\varphi)\,F$ equals `star c` times $\mathrm{Btop}\,A\,B\,\iota\,\varphi\,F$.
70. `pos1`: a function from `Word` to `Pos` evaluated at the spaces `sp.X 0`, `sp.Y 0` and the map `sp.iXY 0`.
71. `posSym`: same type as `pos1`.
72. `colAF`: for all `u` in `Word`, a `Tup`-binder named `_μ` (unused), and `j : ℕ`: a $\mathbb C$-linear map from `Mu u` to `cusp (D.sp.X j)`.
73. `rowAF`: for all `μ` in `Tup` and `j : ℕ`: a $\mathbb C$-linear map from `Mult μ j` to `cusp (D.sp.Y j)`.
74. `PhiY`: for all `_μ` in `Tup` (unused) and `j : ℕ`: an element of `Sch` with first space `sp.Y (j + 1)` and second space `sp.Y j`.
75. `PhiYup`: for all `_μ` in `Tup` and `j : ℕ`: an element of `Sch` with first space `sp.Y j` and second space `sp.Y (j + 1)`.
76. `mY`: of type `Tup → ℕ → ℝ`.
77. `mY_pos`: for all $\mu,j$: $0<\mathrm{mY}\,\mu\,j$.
78. `adelicDataRowMeasureScale_trivialTuple`: for all $j$: $\mathrm{mY}$ at the base tuple `D.what₂.mu0` and $j$ equals $1$.
79. `mY_zero`: for all $\mu$: $\mathrm{mY}\,\mu\,0=1$.

Immediately after the structure, an `attribute [instance]` command registers the eight bracketed fields `afAdd`, `afMod`, `gfGrp`, `chrGrp`, `schAdd`, `schMod`, `fjAdd`, `fjMod` (as projections `ThetaX.afAdd` etc.) as global instances, so that for `X : ThetaX D` the types `X.AF V`, `X.Sch V W`, `X.FJd A B ι` are ℂ-modules, `X.Gf V` is a group and `X.Chr` a commutative group.

Then `namespace ThetaX` opens with section variables: implicit `D` of type `D7` and explicit `X` of type `ThetaX D`. Every definition D105–D118 uses `X` in its body (and hence also `D`), so each has leading arguments: implicit `D : D7`, then explicit `X : ThetaX D`, followed by its own arguments listed below.

## D105. `Formalism.BasicNotions.ThetaX.IsStable`

Arguments: implicit `D`, explicit `X : ThetaX D`, explicit `V : HSp D`, explicit `π` of type `Submodule ℂ (X.AF V)`. Result: `Prop`.

Definition: the conjunction of two statements.
(a) For every $g$ (in `X.Gf V`), for every $F\in\pi$: the element `X.actF V g` applied to $F$ belongs to $\pi$.
(b) For every $\tau$, for every $h\in U(V,\tau)$ (i.e. $h$ in `Formalism.QuantumDeterminants.UH` of `gramAt D V τ`), for every $F\in\pi$: `X.actR V τ h` applied to $F$ belongs to $\pi$.
So a stable subspace is invariant under both the finite-adelic action and all $\tau$-unitary archimedean actions.

## D106. `Formalism.BasicNotions.ThetaX.sphOff`

Arguments: implicit `D`, explicit `X`, explicit `V : HSp D`, explicit `S`, a `Finset` of elements of `IsDedekindDomain.HeightOneSpectrum` of `NumberField.RingOfIntegers D.host.F`. Result type: `Submodule ℂ (X.AF V)`.

Defined by a structure instance (`where`) with:
- `carrier`: the set of $F$ such that for all $g$ in the subgroup `X.Ksph V S`, the endomorphism `X.actF V g` maps $F$ to itself (`... F = F`).
- `add_mem'`: by `intro a b ha hb g hg` and then rewriting with `map_add`, then `ha g hg`, then `hb g hg` (one `rw` with these three lemmas).
- `zero_mem'`: `intro g _` and then `exact map_zero _`.
- `smul_mem'`: `intro c a ha g hg` then `rw` with `map_smul` followed by `ha g hg`.
This is the space of forms fixed by the spherical subgroup away from $S$.

## D107. `Formalism.BasicNotions.ThetaX.cuspD`

Arguments: implicit `D`, explicit `X`, explicit `P : TPar D`, explicit `j : ℕ`. Result type: a `Submodule ℂ` of `X.AF` evaluated at the space `X.Ys P.t j` (i.e. `X.Ys` at the parameters `P.t` and `j`).

Value: the infimum (`⊓`) of `X.cusp` at that space and of `X.typ` at that space (space argument written as `_` in both) applied to the type map `P.Dpar j` (a function $\mathcal T\to$ `SPar`, from `TH.TPar.Dpar`).

## D108. `Formalism.BasicNotions.ThetaX.typeX`

Arguments: implicit `D`, explicit `X`, explicit `P : TPar D`, explicit `j : ℕ`. Result type: a `Submodule ℂ` of `X.AF` evaluated at the space `X.Xs P.t j`.

Value: `X.typ` at the space `X.Xs P.t j` (written `_`) applied to `P.Xpar j` (from `TH.TPar.Xpar`).

## D109. `Formalism.BasicNotions.ThetaX.Bj`

Arguments: implicit `D`, explicit `X`, explicit `t j : ℕ`. No result type is written; it is inferred.

Value: the partial application of the field `X.Bper` to the source space `X.Xs t j`, the target space `X.Ys t j` and the embedding `X.iXYs t j`. Its type is therefore: element of `X.Pos` at these data, then element of `X.FJd` at these data, then an element of `X.AF (X.Xs t j)`, then an element of `X.cusp (X.Ys t j)`, giving `ℂ`.

## D110. `Formalism.BasicNotions.ThetaX.Bm`

Arguments: implicit `D`, explicit `X`, explicit `t : ℕ`. Result type inferred.

Value: `X.Btop` applied to the space `X.Xs t D.R.m`, the space `X.Ys t D.R.m`, and the map `X.iYXm t`; so it has type: element of `X.AF` at the first space, then element of `X.cusp` at the second, giving `ℂ`.

## D111. `Formalism.BasicNotions.ThetaX.parOf`

Arguments: implicit `D`, explicit `X`, explicit `w` of type `D.what₂.Word`. Result type: `TPar D`.

Value: `TPar.ofWord` (i.e. `TH.TPar.ofWord`) applied to `D`, `w`, the function $\eta:=\tau\mapsto-(\mathrm{X.infTy}\ \mathrm{X.etaT}\ \tau)$, and a proof that each $\eta(\tau)$ is $1/2$ or $-(1/2)$. The proof: `intro τ`; then `rcases` on `X.etaT_inf τ` giving `h | h`; in the first case ($\mathrm{infTy}=1/2$) choose `right` and `rw [h]` (closing $-(1/2)=-(1/2)$); in the second case ($\mathrm{infTy}=-(1/2)$) choose `left`, `rw [h]`, then `ring` (proving $-(-(1/2))=1/2$).

## D112. `Formalism.BasicNotions.ThetaX.carY`

Arguments: implicit `D`, explicit `X`, explicit `μ` of type `D.what₂.Tup`, explicit `s i : ℕ`. Result type: `X.Chr`.

Value: if `Even i` (decidable `if`), then the product of `X.chrOf μ s` with the inverse of `X.etaT` (written `X.etaT⁻¹`, multiplied on the right); otherwise just `X.chrOf μ s`.

## D113. `Formalism.BasicNotions.ThetaX.petY`

Arguments: implicit `D`, explicit `X`, explicit `μ` (type `D.what₂.Tup`), explicit `j : ℕ`, explicit `F` of type `X.AF` at the space $Y_j$, explicit `G` of type `X.cusp` at $Y_j$ (the submodule as a type), where $Y_j$ denotes `D.sp.Y j`. Result: `ℂ`.

Value: the real number `X.mY μ j` cast to `ℂ`, times `X.pet` at the space `D.sp.Y j` (written `_`) applied to `F` and `G`.

## D114. `Formalism.BasicNotions.ThetaX.dnY`

Arguments: implicit `D`, explicit `X`, explicit `μ` (type `D.what₂.Tup`), explicit `j : ℕ`. Result type: a $\mathbb C$-linear map (`→ₗ[ℂ]`) from `X.cusp` at the space `D.sp.Y (j + 1)` (as a subtype) to `X.AF` at the space `D.sp.Y j`.

Value: the scalar `X.mY μ (j + 1)` (cast to `ℂ`) acting by `•` on the linear map obtained from `X.th` with both space arguments `_` (they are inferred to be `D.sp.Y (j+1)` and `D.sp.Y j`), first character `X.carY` with arguments `μ`, then $s=j+1$, then $i=j+1$; second character `X.carY` with arguments `μ`, $s=j+1$, $i=j$; applied to the Schwartz element `X.PhiY μ j`.

## D115. `Formalism.BasicNotions.ThetaX.TieMY`

Arguments: implicit `D`, explicit `X`, then implicit `Q`, a family of types indexed by `D.what₂.Tup` (type `D.what₂.Tup → Type`), then an instance-implicit argument stating that each `Q μ` is a `Fintype` (binder `∀ μ, Fintype (Q μ)` in square brackets), then explicit `qv` of dependent type: for each `μ`, a function `Q μ → ℕ`. Result: `Prop`.

Definition: for all $\mu$ and $j$, if $j\le m$ then `X.mY μ j` equals the finite product over all $v$ of type `Q μ` of `TH.parIdx` applied to the natural `qv μ v` cast to `ℝ`, to $r$ (i.e. `D.R.r`), and to the natural number $j\cdot t_0$ (`j * D.R.t`). (Here `TH.parIdx` is the Gaussian-binomial-type index defined just before `ThetaX`.)

## D116. `Formalism.BasicNotions.ThetaX.TieRowIsom`

Arguments: implicit `D`, explicit `X`. Result: `Prop`.

Definition: for all $\mu$ and $j$, $j\le m$ implies: for all $x,y$ of type `D.what₂.Mult μ j`, the value of `X.petY μ j` at first argument `X.rowAF μ j x` (coerced first to the subtype of `X.cusp _`, then to `X.AF _`) and second argument `X.rowAF μ j y` equals `inner ℂ x y`. (The row embedding is an isometry for the scaled Petersson product.)

## D117. `Formalism.BasicNotions.ThetaX.TieIo`

Arguments: implicit `D`, explicit `X`. Result: `Prop`.

Definition: for all $\mu$ and $j$, $j<m$ implies: for all $y$ of type `Mult μ (j + 1)` and all $x$ of type `Mult μ j` (components of `D.what₂`) (binders in this order: `y` then `x`), the quantity `X.petY μ j` evaluated at first argument `X.dnY μ j` applied to `X.rowAF μ (j + 1) y`, and second argument `X.rowAF μ j x`, equals `inner ℂ` of `D.what₂.io μ j y` with `x`.

## D118. `Formalism.BasicNotions.ThetaX.TieBm`

Arguments: implicit `D`, explicit `X`. Result: `Prop`.

Definition: for all $u$, $\mu$ (types inferred: `Word` and `Tup`), all $\varphi$ of type `D.what₂.Mu u`, and all $F$ of type `D.what₂.Amb μ`: `D.what₂.perCol u μ φ F` equals the product of the real `X.mY μ D.R.m` cast to `ℂ` with the following value of `X.Btop`:
- spaces: first `D.sp.X D.R.m`, second `D.sp.Y D.R.m`;
- map from `(D.sp.Y m).V` to `(D.sp.X m).V`: the composite (`LinearMap.comp`) of `D.sp.iX'` after the linear map underlying the inverse equivalence `D.sp.eYm.symm` (via `.toLinearMap`);
- form argument: `X.conjAF _` applied to the coercion into `X.AF _` of the cusp form obtained by applying `X.colAF u μ` at index $m$ to $\varphi$ (first viewed in `X.cusp _`);
- cusp argument: `X.rowAF μ D.R.m` applied to the preimage of $F$ under the isometric equivalence `multTop μ` (component of `D.what₂`), i.e. its inverse `.symm` applied to $F$.
