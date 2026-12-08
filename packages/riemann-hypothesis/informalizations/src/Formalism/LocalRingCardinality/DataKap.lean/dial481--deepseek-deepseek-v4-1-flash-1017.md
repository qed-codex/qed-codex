---
module: "src/Formalism/LocalRingCardinality/DataKap.lean"
declarations: ["Formalism.BasicNotions.DV.eQ", "Formalism.BasicNotions.DV.sigPar", "Formalism.BasicNotions.DV.aPlusQ", "Formalism.BasicNotions.DV.aMinusQ", "Formalism.BasicNotions.DV.aPlus", "Formalism.BasicNotions.DV.aMinus", "Formalism.BasicNotions.DV.KapDef", "Formalism.BasicNotions.DV.eQ_cast", "Formalism.BasicNotions.DV.eQ_int", "Formalism.BasicNotions.DV.sigPar_int", "Formalism.BasicNotions.DV.nV_cast", "Formalism.BasicNotions.DV.aPlusQ_eq", "Formalism.BasicNotions.DV.aPlusQ_int", "Formalism.BasicNotions.DV.aMinusQ_int", "Formalism.BasicNotions.DV.aPlusQ_last", "Formalism.BasicNotions.DV.aMinusQ_last", "Formalism.BasicNotions.DV.exists_blocks", "Formalism.BasicNotions.DV.lamTr", "Formalism.BasicNotions.DV.LamDef", "Formalism.BasicNotions.DV.LamScalar", "Formalism.BasicNotions.DV.lamTr_of_scalar", "Formalism.BasicNotions.DV.lamProd"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "83207091b4c0bd88f7158d515e1fa40a9378713d3bda9da2d952ba5df75f8aaa", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 33, "undecided": 11, "verified": 22, "wrong": 0}
---

# Setting

This module is a noncomputable section in the namespace `Formalism.BasicNotions`, with `BigOperators` open. The declarations D1–D22 are in the namespace `Formalism.BasicNotions.DV`; D23–D27 are in `Formalism.BasicNotions.RowSide`; D28–D33 are in `Formalism.BasicNotions` with the displayed prefixes. All definitions are noncomputable.

Most declarations take an ambient object `D : Formalism.BasicNotions.D7`, a structure in `Type 1`. Its row data are denoted `D.what₂`, its ranks data by `D.R`, and its parameter map by `D.hc`. In D23–D27 there are also ambient variables `D : D7`, a type `EE` lying in `Type` (not `Type 1`), with implicit assumptions that `EE` is a complex normed additive group, a complex inner product space, and finite-dimensional over `ℂ`, and an explicit `S : RowSide D EE`. The structure `RowSide D EE` itself lies in `Type 1`. Natural-number subtraction is truncated subtraction, as usual in Lean.

## D1. `Formalism.BasicNotions.DV.eQ`

For explicit parameters `D : D7`, `j : ℕ`, and `τ : D.what₂.Tau`, the value `eQ D j τ` is a rational number. If `1 ≤ j` and `j ≤ D.R.m`, it is the `j-1`-th entry of the finite sequence `(D.hc τ).e` on `Fin D.R.m`, namely `(D.hc τ).e ⟨j-1, _⟩`; otherwise it is `0`.

## D2. `Formalism.BasicNotions.DV.sigPar`

For explicit `D : D7`, `τ : D.what₂.Tau`, and `i : ℕ`, the value `sigPar D τ i : ℚ` is defined piecewise. If `i < D.R.k - 1`, it is the `i`-th entry of `(D.hc τ).v` on `Fin (D.R.k - 1)`. Otherwise, if `i - (D.R.k - 1) < D.R.m`, it is the negative of the entry of `(D.hc τ).b` at index `i - (D.R.k - 1)` in `Fin D.R.m`. Otherwise it is `0`.

## D3. `Formalism.BasicNotions.DV.aPlusQ`

For explicit `D : D7`, `j : ℕ`, `τ : D.what₂.Tau`, and `i : ℕ`,

$$
aPlusQ(D,j,\tau,i)
=
sigPar(D,\tau,i)+eQ(D,j,\tau)
-\frac{D.R.nV-1-2i}{2}
-\frac{(D.R.k+j-1)-(D.R.m-j)}{2},
$$

with all displayed natural numbers coerced to `ℚ` in the rational expression. The result lies in `ℚ`.

## D4. `Formalism.BasicNotions.DV.aMinusQ`

For explicit `D : D7`, `j : ℕ`, `τ : D.what₂.Tau`, and `c : ℕ`,

$$
aMinusQ(D,j,\tau,c)
=
\left(\begin{cases}
(D.hc\,\tau).b_{j+c}, & j+c<D.R.m,\\
0, & \text{otherwise}
\end{cases}\right)
-eQ(D,j,\tau)
-\frac{D.R.t+1+2c}{2},
$$

where the first term uses the entry of `(D.hc τ).b` at index `j+c` in `Fin D.R.m`, and all natural numbers are coerced to `ℚ`. The result lies in `ℚ`.

## D5. `Formalism.BasicNotions.DV.aPlus`

For explicit `D : D7`, `j : ℕ`, `τ : D.what₂.Tau`, and `i : ℕ`, `aPlus D j τ i : ℝ` is the real coercion of the rational number `aPlusQ D j τ i`.

## D6. `Formalism.BasicNotions.DV.aMinus`

For explicit `D : D7`, `j : ℕ`, `τ : D.what₂.Tau`, and `c : ℕ`, `aMinus D j τ c : ℝ` is the real coercion of the rational number `aMinusQ D j τ c`.

## D7. `Formalism.BasicNotions.DV.KapDef`

For explicit `D : D7`, `KapDef D` is the proposition asserting that for every natural `j` with `1 ≤ j` and `j ≤ D.R.m`, and for every `τ : D.what₂.Tau`, both of the following hold:

1. For every `i : Fin (D.R.sigW j).1`, the integer `D.what₂.kaBig j τ i`, coerced to `ℚ`, equals `aPlusQ D j τ i`.
2. For every `c : Fin (D.R.sigW j).2`, the integer `D.what₂.kaSmall j τ c`, coerced to `ℚ`, equals `- aMinusQ D j τ c`.

## D8. `Formalism.BasicNotions.DV.eQ_cast`

For explicit `D : D7`, `j : ℕ`, and `τ : D.what₂.Tau`,

$$
((eQ(D,j,\tau):\mathbb Q):\mathbb R) = wSz(D,j,\tau).
$$

The proof unfolds both `eQ` and the reference definition `wSz`, splits on the same condition `1 ≤ j ∧ j ≤ D.R.m`, and simplifies in both branches.

## D9. `Formalism.BasicNotions.DV.eQ_int`

For explicit `D : D7`, `j : ℕ`, and `τ : D.what₂.Tau`, there exists an integer `z` such that

$$
eQ(D,j,\tau)=z.
$$

The proof splits on the defining condition of `eQ`. In the true branch it uses the integrality field `(D.hc τ).e_int` for the relevant entry of `e`; in the false branch it uses `z=0`.

## D10. `Formalism.BasicNotions.DV.sigPar_int`

For explicit `D : D7`, `τ : D.what₂.Tau`, and `i : ℕ`, there exists an integer `z` such that

$$
sigPar(D,\tau,i)=z.
$$

The proof splits on the two defining cases. In the `v` case it uses `(D.hc τ).v_int`. In the `b` case it uses `(D.hc τ).b_int` for the index `i-(D.R.k-1)` and then takes the negative of that integer because the definition has a minus sign. In the final case it uses `0`.

## D11. `Formalism.BasicNotions.DV.nV_cast`

For explicit `R : Ranks`,

$$
(R.nV:\mathbb Q)=(R.k:\mathbb Q)+(R.m:\mathbb Q)-1+(R.t:\mathbb Q).
$$

The proof uses the definitions `R.nV = R.r + R.t` and `R.r = R.k + R.m - 1`; since `two_le_m` implies `1 ≤ R.k + R.m`, the natural subtraction cast is handled correctly, and the equality is finished by ring simplification.

## D12. `Formalism.BasicNotions.DV.aPlusQ_eq`

For explicit `D : D7`, `j : ℕ`, `τ : D.what₂.Tau`, and `i : ℕ`,

$$
aPlusQ(D,j,\tau,i)
=
sigPar(D,\tau,i)+eQ(D,j,\tau)
-\bigl((D.R.k:\mathbb Q)+j-1-1-i\bigr)
-\frac{(D.R.t:\mathbb Q)+1}{2}.
$$

The proof unfolds `aPlusQ`, rewrites using `nV_cast`, and simplifies by ring.

## D13. `Formalism.BasicNotions.DV.aPlusQ_int`

For explicit `D : D7`, `j : ℕ`, `τ : D.what₂.Tau`, and `i : ℕ`, there exists an integer `z` such that

$$
aPlusQ(D,j,\tau,i)=z.
$$

The proof obtains an integer for `sigPar(D,τ,i)` from `sigPar_int`, an integer for `eQ(D,j,τ)` from `eQ_int`, and writes the odd integer `D.R.t` as `2s+1` using `D.R.t_odd`. It then chooses

$$
a+b-\bigl((D.R.k:\mathbb Z)+j-1-1-i\bigr)-(s+1),
$$

where `a` and `b` represent the two integral values. The equality follows by `aPlusQ_eq`, substitution, casting, and ring simplification.

## D14. `Formalism.BasicNotions.DV.aMinusQ_int`

For explicit `D : D7`, `j : ℕ`, `τ : D.what₂.Tau`, and `c : ℕ`, there exists an integer `z` such that

$$
aMinusQ(D,j,\tau,c)=z.
$$

The proof first notes that the conditional `b`-term in `aMinusQ` is an integer, using `(D.hc τ).b_int` when the condition holds and `0` otherwise. It also obtains an integer for `eQ(D,j,τ)` and writes `D.R.t = 2s+1`. The chosen integer is

$$
a-b-(s+1+c),
$$

where `a` represents the conditional `b`-term and `b` represents `eQ`. The equality follows by unfolding `aMinusQ`, substituting, casting, and ring simplification.

## D15. `Formalism.BasicNotions.DV.aPlusQ_last`

For explicit `D : D7`, `j : ℕ`, assumptions `h1 : 1 ≤ j` and `h2 : j ≤ D.R.m`, and `τ : D.what₂.Tau`,

$$
1 \le aPlusQ(D,j,\tau,D.R.k+j-1-1).
$$

The proof derives `5 ≤ D.R.k` from `m_add_three_le_k` and `two_le_m`, checks the two defining inequalities in `sigPar` at the index `D.R.k+j-1-1`, and identifies the relevant `b`-index as `j-1`. It rewrites by `aPlusQ_eq`, evaluates `sigPar` and `eQ` in that case, and uses `gap_be` for `j-1`, namely

$$
\frac{D.R.t+3}{2}\le e_{j-1}-b_{j-1},
$$

to finish by linear arithmetic.

## D16. `Formalism.BasicNotions.DV.aMinusQ_last`

For explicit `D : D7`, `j : ℕ`, assumptions `h1 : 1 ≤ j` and `h2 : j < D.R.m`, and `τ : D.what₂.Tau`,

$$
1 \le aMinusQ(D,j,\tau,0).
$$

The proof uses `gap_eb` for the index `j-1`, with the side condition `(j-1)+1 < D.R.m`, and identifies the `b`-entry at index `j+0` with that at index `j`. After unfolding `aMinusQ` and `eQ`, it evaluates the defining cases and finishes by linear arithmetic.

## D17. `Formalism.BasicNotions.DV.exists_blocks`

For explicit `D : D7`, there exist functions

$$
kb : \forall j,\ D.what₂.Tau \to \operatorname{Fin}(D.R.sigW j).1 \to \mathbb Z
$$

and

$$
ks : \forall j,\ D.what₂.Tau \to \operatorname{Fin}(D.R.sigW j).2 \to \mathbb Z
$$

such that for every `j` and every `τ : D.what₂.Tau`,

$$
(\forall i: \operatorname{Fin}(D.R.sigW j).1,\ (kb(j,\tau,i):\mathbb Q)=aPlusQ(D,j,\tau,i))
$$

and

$$
(\forall c: \operatorname{Fin}(D.R.sigW j).2,\ (ks(j,\tau,c):\mathbb Q)=-aMinusQ(D,j,\tau,c)).
$$

The proof chooses `kb` using the integer witnesses from `aPlusQ_int`, and chooses `ks` as the negative of the integer witnesses from `aMinusQ_int`. It verifies the required equalities by the specification of those chosen witnesses.

## D18. `Formalism.BasicNotions.DV.lamTr`

For explicit `D : D7`, `μ : D.what₂.Tup`, `j : ℕ`, and `π : D.what₂.FT`, `lamTr D μ j π` is the real number

$$
\frac{
\operatorname{Re}\!\left(
\operatorname{tr}_{\mathbb C}\bigl(
(D.what₂.thetaP\ \mu\ j)
\circ (D.what₂.thetaT\ \mu\ j)
\circ \operatorname{starProjection}_{D.what₂.isot\ j\ \pi}
\bigr)
\right)
}{
(\operatorname{finrank}_{\mathbb C}(D.what₂.isot\ j\ \pi):\mathbb R)
}.
$$

Here the trace is taken on the complex vector space `D.what₂.Mj j`, and `starProjection` is the orthogonal projection onto the submodule `D.what₂.isot j π`.

## D19. `Formalism.BasicNotions.DV.LamDef`

For explicit `D : D7`, `LamDef D` is the proposition asserting that for all `μ : D.what₂.Tup` and `j : ℕ` with `1 ≤ j` and `j ≤ D.R.m`, and for every `π : D.what₂.FT`, if `D.what₂.isot j π ≠ ⊥`, then

$$
D.what₂.lamP\ \mu\ j\ \pi = lamTr(D,\mu,j,\pi).
$$

## D20. `Formalism.BasicNotions.DV.LamScalar`

For explicit `D : D7`, `LamScalar D` is the proposition asserting that for all `μ : D.what₂.Tup` and `j : ℕ` with `1 ≤ j` and `j ≤ D.R.m`, and for every `π : D.what₂.FT`, there exists a real number `c` such that for every `x ∈ D.what₂.isot j π`,

$$
D.what₂.thetaP\ \mu\ j\bigl(D.what₂.thetaT\ \mu\ j(x)\bigr)=(c:\mathbb C)\bullet x.
$$

## D21. `Formalism.BasicNotions.DV.lamTr_of_scalar`

For explicit `D : D7`, `μ : D.what₂.Tup`, `j : ℕ`, `π : D.what₂.FT`, and `c : ℝ`, suppose

$$
h_0 : D.what₂.isot\ j\ \pi \ne \bot
$$

and

$$
h_c : \forall x\in D.what₂.isot\ j\ \pi,\quad
D.what₂.thetaP\ \mu\ j\bigl(D.what₂.thetaT\ \mu\ j(x)\bigr)=(c:\mathbb C)\bullet x.
$$

Then

$$
lamTr(D,\mu,j,\pi)=c.
$$

The proof sets `W = D.what₂.isot j π`. It uses that the orthogonal projection onto `W` is a linear projection with range `W` and fixes `W`. From `h_c`, the composite map

$$
D.what₂.thetaP\ \mu\ j\circ D.what₂.thetaT\ \mu\ j\circ \operatorname{starProjection}_W
$$

equals `c` times the projection onto `W`. Because `W ≠ ⊥`, its complex dimension is positive and hence nonzero as a real number. The trace of a projection is its dimension; therefore the trace of the composite is `c` times the dimension. Taking the real part and dividing by the dimension gives `c`.

## D22. `Formalism.BasicNotions.DV.lamProd`

For explicit `D : D7`, an implicit natural number `n`, and explicit `ty : Fin n → D.what₂.FT`, `lamProd D ty` is the real number

$$
\prod_{\sigma:\operatorname{Fin} n}\ \prod_{j\in \{1,\dots,D.R.m\}}
D.what₂.lamP\ D.what₂.mu0\ j\ (ty(\sigma)).
$$

Thus only the base tuple `D.what₂.mu0` is used.

## D23. `Formalism.BasicNotions.RowSide.iiStar`

In the ambient RowSide context, with explicit `S : RowSide D EE`, `S.iiStar` is the complex linear endomorphism of `EE` defined by

$$
S.iiStar
=
S.iotaQ(D.what₂.mu0)\circ \operatorname{adjoint}\bigl(S.iotaQ(D.what₂.mu0)\bigr).
$$

Here `S.iotaQ(D.what₂.mu0)` is a linear map from the submodule `S.Qsp D.what₂.mu0` to `EE`, and its adjoint goes from `EE` back to that submodule.

## D24. `Formalism.BasicNotions.RowSide.kapRatio`

In the ambient RowSide context, for an implicit natural number `n` and explicit `ty : Fin n → D.what₂.FT`,

$$
S.kapRatio(ty)
=
\frac{\operatorname{Re}(\det(S.iiStar))}{DV.lamProd(D,ty)}.
$$

The determinant is the complex determinant of the endomorphism `S.iiStar` of `EE`, and the result is a real number.

## D25. `Formalism.BasicNotions.RowSide.kapOf`

In the ambient RowSide context, for an implicit natural number `n` and explicit `ty : Fin n → D.what₂.FT`,

$$
S.kapOf(ty)
=
\begin{cases}
S.kapRatio(ty)^{(n:\mathbb R)^{-1}}, & 0 < S.kapRatio(ty),\\
1, & \text{otherwise}.
\end{cases}
$$

The power is real exponentiation.

## D26. `Formalism.BasicNotions.RowSide.kapOf_pos`

In the ambient RowSide context, for explicit `S : RowSide D EE`, implicit `n`, and explicit `ty : Fin n → D.what₂.FT`,

$$
0 < S.kapOf(ty).
$$

The proof splits on whether `0 < S.kapRatio(ty)`. In the positive case it uses positivity of real powers of positive reals. In the other case it uses `0 < 1`.

## D27. `Formalism.BasicNotions.RowSide.RowLatticeBoundForBasis.kap_eq`

In the ambient RowSide context, let `S : RowSide D EE` be implicit, let `n : ℕ`, let `b` be an orthonormal basis of `EE` indexed by `Fin n`, let `ty : Fin n → D.what₂.FT`, and let `kap : ℝ`. If

$$
h : S.RowLatticeBoundForBasis(b,ty,kap)
$$

and

$$
hn : 0<n,
$$

then

$$
kap = S.kapOf(ty).
$$

The proof unpacks `h`. For each `σ : Fin n`, define

$$
P_\sigma=\prod_{j=1}^{D.R.m} D.what₂.lamP(D.what₂.mu0,j,ty(\sigma)).
$$

Using the eigenvalue part of `h` at `μ = D.what₂.mu0` and the normalization `ρ(D.what₂.mu0)=1`, one obtains

$$
S.iiStar(b_\sigma)=(kap\cdot P_\sigma)\bullet b_\sigma.
$$

The bijectivity part of `h` is used to show each `P_\sigma` is nonzero: if some `P_\sigma` were zero, then the adjoint of `S.iotaQ(D.what₂.mu0)` would kill `b_σ`, and bijectivity would force `b_σ` to have zero inner product with itself, contradicting orthonormality. Hence in the orthonormal basis `b`, the matrix of `S.iiStar` is diagonal with entries `kap P_\sigma`. Therefore

$$
\det(S.iiStar)=kap^n\prod_\sigma P_\sigma
$$

as a complex number. Since the product is nonzero, the definition of `kapRatio` gives

$$
S.kapRatio(ty)=kap^n.
$$

The positivity `0<kap` from `h` and `hn : 0<n` then imply that the positive branch in the definition of `kapOf` applies, and real-power inversion gives `(kap^n)^{1/n}=kap`.

## D28. `Formalism.BasicNotions.kapSharp`

For explicit `D : D7`,

$$
kapSharp(D)=(RowSide.sharp(D)).kapOf(D.what₂.ft).
$$

Here `RowSide.sharp D` is the reference row-side object on `D.what₂.EE`, and `D.what₂.ft` is the map `Fin D.what₂.Drows → D.what₂.FT`.

## D29. `Formalism.BasicNotions.BaseLevelRowSide.kap0`

For implicit `D : D7` and explicit `X : BaseLevelRowSide D`,

$$
X.kap0=X.s.kapOf(D.what₂.ft0).
$$

Here `X.s : RowSide D D.what₂.EE0`, and `D.what₂.ft0 : Fin D.what₂.D0 → D.what₂.FT`.

## D30. `Formalism.BasicNotions.DV.KapRBase`

For implicit `D : D7` and explicit `X : DivX D`, `KapRBase D X` is the proposition

$$
X.kapR(D.what₂.embLL)=kapSharp(D).
$$

Thus it says that the distinguished real number attached by `X.kapR` to the chosen embedding `D.what₂.embLL` equals `kapSharp D`.

## D31. `Formalism.BasicNotions.SharpLatticeBoundForNumber`

For explicit `D : D7`, `SharpLatticeBoundForNumber D` is the proposition

$$
SharpLatticeBound(D,kapSharp(D)).
$$

## D32. `Formalism.BasicNotions.BaseLevelRowSide.BaseLevelSideLevelOneCondition`

For implicit `D : D7` and explicit `X : BaseLevelRowSide D`, the proposition `BaseLevelSideLevelOneCondition D X` is defined as

$$
X.L1c0(X.kap0).
$$

Equivalently, it asserts the reference row-lattice bound condition for the base-level row side `X.s`, the orthonormal basis `D.what₂.onb0`, the type map `D.what₂.ft0`, and the constant `X.kap0`.

## D33. `Formalism.BasicNotions.SharpLatticeBound.iff_def`

For implicit `D : D7` and explicit `hn : 0 < D.what₂.Drows`,

$$
(\exists kap:\mathbb R,\ SharpLatticeBound(D,kap))
\iff
SharpLatticeBoundForNumber(D).
$$

In the forward direction, if `SharpLatticeBound(D,kap)` holds, D27 applied to the row side `RowSide.sharp D`, the basis `D.what₂.onb`, the type map `D.what₂.ft`, and the hypothesis `hn` gives

$$
kap=(RowSide.sharp(D)).kapOf(D.what₂.ft)=kapSharp(D).
$$

Thus the same bound holds at `kapSharp(D)`, which is exactly `SharpLatticeBoundForNumber D`. In the backward direction, from `SharpLatticeBoundForNumber D` one chooses `kap = kapSharp(D)`.
