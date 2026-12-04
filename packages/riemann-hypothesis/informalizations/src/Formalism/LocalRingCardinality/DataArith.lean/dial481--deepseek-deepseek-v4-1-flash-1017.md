---
module: "src/Formalism/LocalRingCardinality/DataArith.lean"
declarations: ["Formalism.BasicNotions.lw", "Formalism.BasicNotions.sizeOfVal", "Formalism.BasicNotions.HLat", "Formalism.BasicNotions.HLat.Good", "Formalism.BasicNotions.HLat.rank", "Formalism.BasicNotions.HLat.mu", "Formalism.BasicNotions.HLat.muMax", "Formalism.BasicNotions.HLat.muMin", "Formalism.BasicNotions.HLat.lcv", "Formalism.BasicNotions.HLat.dualL", "Formalism.BasicNotions.HLat.dualB", "Formalism.BasicNotions.HLat.dualX", "Formalism.BasicNotions.HLat.muDual", "Formalism.BasicNotions.HLat.muMaxDual", "Formalism.BasicNotions.HLat.muMinDual", "Formalism.BasicNotions.bridge_dual_mu", "Formalism.BasicNotions.RankBoundMonotoneInDimension", "Formalism.BasicNotions.bSize", "Formalism.BasicNotions.sizeBudget", "Formalism.BasicNotions.rankBudget", "Formalism.BasicNotions.budgetNc", "Formalism.BasicNotions.FactNc"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a103a8f8bf84b424883c436184517b0b2b7a04513806e9e35e0d2648f404ec3b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 48, "undecided": 24, "verified": 22, "wrong": 2}
---

# Setting

The module lives in the namespace `Formalism.BasicNotions`, with nested namespaces `HLat` and `DivData`. It is a `noncomputable section`, so every definition is noncomputable. It opens `Module`, `NumberField`, and `IsDedekindDomain`. The declaration `FactUnitNormalisation` uses classical logic.

All new type parameters in this module are required to lie in `Type`, not in an arbitrary universe. In particular, the parameters denoted by `R`, `L`, `K`, `V`, `W`, `n`, `ι`, and `Words` are all of type `Type`. The structure fields `HLat.V` and `HLat.ι` are also of type `Type`.

There are several ambient sections. In the valuation section, `R` is a commutative ring and a Dedekind domain, `L` is a field, an `R`-algebra, and a fraction ring of `R`. In the places section, `K` is a field and a number field. In the frame section, `K` is a field, a number field, and a star ring, and `Words` is a finite type. These assumptions are repeated where needed below. The module has no theorem or instance declarations apart from the instance-field registrations in `HLat`; the listed declarations are definitions, propositions, and one structure.

## D1. `Formalism.BasicNotions.vAdd`

Implicit parameters: `R` and `L` as in the valuation section. Explicit parameters: a height-one spectrum `w` of `R` and an element `x` of `L`. The value is an integer

$$
\operatorname{vAdd}(w,x)
=
-\operatorname{WithZero.log}\bigl(w.\mathrm{valuation}(L,x)\bigr).
$$

Thus it is the negative logarithm of the valuation at `w`, evaluated at `x`.

## D2. `Formalism.BasicNotions.idxW`

Implicit parameters: `R` and `L` as in D1, plus a type `n` with a finite type structure and decidable equality. Explicit parameters: `w` a height-one spectrum of `R`, and `γ` a square matrix indexed by `n` with entries in `L`. The value is

$$
\operatorname{idxW}(w,\gamma)
=
\operatorname{vAdd}(w,\det \gamma).
$$

So it applies `vAdd` at `w` to the determinant of `γ`.

## D3. `Formalism.BasicNotions.bridge_ccb_unit`

This is a proposition. It quantifies over types `R` and `L` with the valuation-section structures, over `w` a height-one spectrum of `R`, and over `x` in `L`. It states: if `x` is nonzero, then

$$
w.\mathrm{valuation}(L,x)=1
\quad\Longleftrightarrow\quad
\operatorname{vAdd}(w,x)=0.
$$

## D4. `Formalism.BasicNotions.bridge_ccb_integral`

This is a proposition. With the same quantified data as D3, it states for every `w` and every `x` in `L` that

$$
w.\mathrm{valuation}(L,x)\le 1
\quad\Longleftrightarrow\quad
0\le \operatorname{vAdd}(w,x).
$$

No nonzero hypothesis on `x` is required.

## D5. `Formalism.BasicNotions.lw`

Explicit parameters: a number field `K` and a height-one spectrum `w` of the ring of integers of `K`. The value is the real number

$$
\operatorname{lw}(K,w)
=
\frac{
\log\bigl(\operatorname{absNorm}(w.\mathrm{asIdeal}):\mathbb R\bigr)
}{
(\operatorname{finrank}_{\mathbb Q}K:\mathbb R)
}.
$$

Here `w.asIdeal` is the ideal underlying `w`, and its absolute norm is coerced to a real number.

## D6. `Formalism.BasicNotions.eWL`

Explicit parameters: a number field `K` and a height-one spectrum `w` of its ring of integers. The value is the natural number

$$
\operatorname{eWL}(K,w)
=
w.\mathrm{asIdeal}.\operatorname{ramificationIdx}(\mathbb Z).
$$

It is the ramification index of the ideal underlying `w` over the integers.

## D7. `Formalism.BasicNotions.unitRule`

Explicit parameters: a number field `K`, a height-one spectrum `w` of its ring of integers, and a real number `y`. The value is

$$
\operatorname{unitRule}(K,w,y)
=
(\operatorname{eWL}(K,w):\mathbb R)\cdot y.
$$

## D8. `Formalism.BasicNotions.sizeOfVal`

Explicit parameters: a number field `K`, a height-one spectrum `w` of its ring of integers, and a real number `y`. The value is

$$
\operatorname{sizeOfVal}(K,w,y)
=
2\cdot \operatorname{lw}(K,w)\cdot y.
$$

## D9. `Formalism.BasicNotions.bridge_unit_rule`

This is a proposition. It quantifies over a number field `K`, a natural number `l`, and a height-one spectrum `w` of the ring of integers of `K`. It states: if `l` is prime and the image of `l` in the ring of integers belongs to the ideal underlying `w`, then

$$
\operatorname{vAdd}\bigl(w,(l:K)\bigr)
=
(\operatorname{eWL}(K,w):\mathbb Z).
$$

Here `l` is first regarded as a natural number and then viewed in the field `K`.

## D10. `Formalism.BasicNotions.FactUnitNormalisation`

This is a proposition, defined using classical logic. It quantifies over a number field `K` and a prime natural number `p`. It states

$$
\sum^{f}_{w}
\begin{cases}
2\cdot \operatorname{lw}(K,w)\cdot (\operatorname{eWL}(K,w):\mathbb R),
& \text{if }(p:\mathcal O_K)\in w.\mathrm{asIdeal},\\
0, & \text{otherwise},
\end{cases}
=
2\log p.
$$

The sum is a finite sum over all height-one spectra of the ring of integers of `K`; the condition is that the image of `p` in the ring of integers lies in the ideal underlying `w`.

## D11. `Formalism.BasicNotions.HLat`

This is a structure. Its explicit type parameter is `K`, with implicit assumptions that `K` is a field, a number field, and a star ring. Its fields, in order, are:

1. `V : Type`.
2. `addV : AddCommGroup V`, an instance field.
3. `modV : Module K V`, an instance field.
4. `modOV : Module (\mathcal O_K) V`, an instance field.
5. `towV : IsScalarTower (\mathcal O_K) K V`, an instance field.
6. `ι : Type`.
7. `finι : Fintype ι`, an instance field.
8. `decι : DecidableEq ι`, an instance field.
9. `b : Basis ι K V`.
10. `X : InfinitePlace K → Matrix ι ι ℂ`.
11. `L : Submodule (\mathcal O_K) V`.

After the structure is defined, the fields `addV`, `modV`, `modOV`, `towV`, `finι`, and `decι` are registered as instances.

## D12. `Formalism.BasicNotions.HLat.Good`

For an implicit number field and star ring `K` and an explicit object `A` of type `HLat K`, this is the proposition

$$
\bigl(\forall v,\ \operatorname{IsUnit}(\det(A.X(v)))\bigr)
\;\wedge\;
A.L.\mathrm{FG}
\;\wedge\;
\operatorname{span}_K(A.L)=\top.
$$

Thus every matrix `A.X v` has unit determinant, the submodule `A.L` is finitely generated, and the `K`-span of `A.L` is all of `A.V`.

## D13. `Formalism.BasicNotions.HLat.rank`

For an implicit `K` and explicit `A : HLat K`, this is the natural number

$$
A.\mathrm{rank}
=
\texttt{Formalism.HN.rkK}(A.L).
$$

## D14. `Formalism.BasicNotions.HLat.mu`

For an implicit `K` and explicit `A : HLat K`, this is the real number

$$
A.\mathrm{mu}
=
\texttt{Formalism.HN.muDef}(A.b,A.X,A.L).
$$

## D15. `Formalism.BasicNotions.HLat.muMax`

For an implicit `K` and explicit `A : HLat K`, this is the real number

$$
A.\mathrm{muMax}
=
\texttt{Formalism.HN.muMaxDef}(A.b,A.X,A.L).
$$

## D16. `Formalism.BasicNotions.HLat.muMin`

For an implicit `K` and explicit `A : HLat K`, this is the real number

$$
A.\mathrm{muMin}
=
\texttt{Formalism.HN.muMinDef}(A.b,A.X,A.L).
$$

## D17. `Formalism.BasicNotions.HLat.lcv`

For an implicit `K` and explicit `A : HLat K`, this is the real number

$$
A.\mathrm{lcv}
=
\frac{2}{(\operatorname{finrank}_{\mathbb Q}K:\mathbb R)}
\cdot
\log\bigl(\texttt{Formalism.HN.ht}(A.b,A.X,A.L)\bigr).
$$

## D18. `Formalism.BasicNotions.HLat.dualL`

For an implicit `K` and explicit `A : HLat K`, this is the submodule

$$
A.\mathrm{dualL}
:
\operatorname{Submodule}(\mathcal O_K,\operatorname{Module.Dual}_K(A.V)),
$$

defined by

$$
A.\mathrm{dualL}
=
\texttt{Formalism.HN.dualLat}(A.L).
$$

## D19. `Formalism.BasicNotions.HLat.dualB`

For an implicit `K` and explicit `A : HLat K`, this is the basis

$$
A.\mathrm{dualB}
:
\operatorname{Basis}(A.\iota,K,\operatorname{Module.Dual}_K(A.V)),
$$

defined by

$$
A.\mathrm{dualB}=A.b.\mathrm{dualBasis}.
$$

## D20. `Formalism.BasicNotions.HLat.dualX`

For an implicit `K` and explicit `A : HLat K`, this is the function

$$
A.\mathrm{dualX}
:
\operatorname{InfinitePlace} K
\to
\operatorname{Matrix}(A.\iota,A.\iota,\mathbb C),
$$

defined by

$$
A.\mathrm{dualX}
=
\texttt{Formalism.HN.dualFrame}(A.X).
$$

## D21. `Formalism.BasicNotions.HLat.muDual`

For an implicit `K` and explicit `A : HLat K`, this is the real number

$$
A.\mathrm{muDual}
=
\texttt{Formalism.HN.muDef}
(A.\mathrm{dualB},A.\mathrm{dualX},A.\mathrm{dualL}).
$$

## D22. `Formalism.BasicNotions.HLat.muMaxDual`

For an implicit `K` and explicit `A : HLat K`, this is the real number

$$
A.\mathrm{muMaxDual}
=
\texttt{Formalism.HN.muMaxDef}
(A.\mathrm{dualB},A.\mathrm{dualX},A.\mathrm{dualL}).
$$

## D23. `Formalism.BasicNotions.HLat.muMinDual`

For an implicit `K` and explicit `A : HLat K`, this is the real number

$$
A.\mathrm{muMinDual}
=
\texttt{Formalism.HN.muMinDef}
(A.\mathrm{dualB},A.\mathrm{dualX},A.\mathrm{dualL}).
$$

## D24. `Formalism.BasicNotions.bridge_hn_mu`

This is a proposition. It quantifies over a number field and star ring `K` which is totally complex, and over `A : HLat K`. It states: if `A.Good` and `0 < A.rank`, then

$$
A.\mathrm{mu}
=
-\frac{A.\mathrm{lcv}}{(A.\mathrm{rank}:\mathbb R)}.
$$

## D25. `Formalism.BasicNotions.bridge_dual_mu`

This is a proposition. With the same assumptions on `K` as in D24, and for `A : HLat K`, it states: if `A.Good` and `0 < A.rank`, then

$$
A.\mathrm{muMinDual}=-A.\mathrm{muMax}.
$$

## D26. `Formalism.BasicNotions.bridge_ccb_dual`

This is a proposition. It quantifies over a number field `K`, types `V` and `W`, submodules `A` of `V` and `N` of `W` over the ring of integers, and a `K`-linear map

$$
B:W\to \operatorname{Module.Dual}_K(V).
$$

On `V` and `W` one assumes additive commutative group structures, `K`-module structures, module structures over the ring of integers, and scalar-tower structures from the ring of integers through `K`.

The proposition asserts the equivalence of the following two statements.

1. There exists an `\mathcal O_K`-linear map

$$
\beta:N\to \operatorname{Module.Dual}_{\mathcal O_K}(A)
$$

such that for every `φ` in `N` and every `F` in `A`,

$$
\operatorname{algebraMap}_{\mathcal O_K\to K}
\bigl(\beta(\varphi)(F)\bigr)
=
B(\varphi)(F).
$$

2. The image of `N` under `B`, after restricting scalars to `\mathcal O_K`, is contained in `Formalism.HN.dualLat(A)`:

$$
N.\mathrm{map}\bigl(B.\mathrm{restrictScalars}(\mathcal O_K)\bigr)
\le
\texttt{Formalism.HN.dualLat}(A).
$$

## D27. `Formalism.BasicNotions.dU`

Implicit parameters: a number field and star ring `K`, and a finite type `Words`. Explicit parameters: `Nu : Words → HLat K` and `u : Words`. The value is the natural number

$$
\operatorname{dU}(Nu,u)=(Nu(u)).\mathrm{rank}.
$$

## D28. `Formalism.BasicNotions.Rsum`

With the same implicit parameters as D27, and explicit `Nu : Words → HLat K`, the value is the natural number

$$
\operatorname{Rsum}(Nu)
=
\sum_{u\in Words}\operatorname{dU}(Nu,u).
$$

The sum is over the finite type `Words`.

## D29. `Formalism.BasicNotions.sFrame`

With the same implicit parameters as D27, and explicit `Nu : Words → HLat K` and `h : Words → ℝ`, the value is the real number

$$
\operatorname{sFrame}(Nu,h)
=
\frac{
\sum_{u\in Words}
(\operatorname{dU}(Nu,u):\mathbb R)
\bigl((Nu(u)).\mathrm{mu}-h(u)\bigr)
}{
(\operatorname{Rsum}(Nu):\mathbb R)
}.
$$

## D30. `Formalism.BasicNotions.uFrame`

This definition has the same implicit parameters as D27, an additional implicit assumption that `Words` is nonempty, and explicit parameters `Nu : Words → HLat K` and `h : Words → ℝ`. The value is

$$
\operatorname{uFrame}(Nu,h)
=
\max_{u\in Words}
\bigl((Nu(u)).\mathrm{muMax}-h(u)\bigr)
-
\operatorname{sFrame}(Nu,h).
$$

The maximum is the finite maximum over the nonempty finite type `Words`.

## D31. `Formalism.BasicNotions.DivData`

This is a structure. Its explicit parameters are a number field and star ring `K` and a finite type `Words`. Its fields, in order, are:

1. `RR : HLat K`.
2. `Nu : Words → HLat K`.
3. `Bk : ∀ u : Words,\ (Nu(u)).V →ₗ[K] \operatorname{Module.Dual}_K(RR.V)`.
4. `h : Words → ℝ`.
5. `HH : ℝ`.
6. `HH_ge : \operatorname{sFrame}(Nu,h)+RR.\mathrm{muMax}\le HH`.
7. `etaF : ℝ`.
8. `Dall : ℕ`.
9. `delP : ℝ`.
10. `delP_le_one : delP\le 1`.

All fields are ordinary structure fields; none are registered as instances.

## D32. `Formalism.BasicNotions.DivData.Drows`

For implicit `K` and `Words` and explicit `D : DivData K Words`, the value is the natural number

$$
D.\mathrm{Drows}=D.RR.\mathrm{rank}.
$$

## D33. `Formalism.BasicNotions.DivData.cc`

For implicit `K` and `Words` and explicit `D : DivData K Words`, the value is the submodule

$$
D.\mathrm{cc}
:
\operatorname{Submodule}
\bigl(\mathcal O_K,\operatorname{Module.Dual}_K(D.RR.V)\bigr),
$$

defined by

$$
D.\mathrm{cc}=D.RR.\mathrm{dualL}.
$$

## D34. `Formalism.BasicNotions.DivData.d`

For implicit `K` and `Words`, explicit `D : DivData K Words`, and explicit `u : Words`, the value is the natural number

$$
D.\mathrm{d}(u)=\operatorname{dU}(D.Nu,u).
$$

## D35. `Formalism.BasicNotions.DivData.R`

For implicit `K` and `Words` and explicit `D : DivData K Words`, the value is the natural number

$$
D.R=\operatorname{Rsum}(D.Nu).
$$

## D36. `Formalism.BasicNotions.DivData.s`

For implicit `K` and `Words` and explicit `D : DivData K Words`, the value is the real number

$$
D.s=\operatorname{sFrame}(D.Nu,D.h).
$$

## D37. `Formalism.BasicNotions.DivData.uF`

For implicit `K` and `Words`, an implicit assumption that `Words` is nonempty, and explicit `D : DivData K Words`, the value is the real number

$$
D.\mathrm{uF}
=
\operatorname{uFrame}(D.Nu,D.h).
$$

## D38. `Formalism.BasicNotions.DivData.AllGood`

For implicit `K` and `Words` and explicit `D : DivData K Words`, this is the proposition

$$
D.RR.\mathrm{Good}
\;\wedge\;
\forall u : Words,\ (D.Nu(u)).\mathrm{Good}.
$$

## D39. `Formalism.BasicNotions.DivData.OneMapIntoCC`

For implicit `K` and `Words` and explicit `D : DivData K Words`, this is the proposition

$$
\forall u : Words,\ 
(D.Nu(u)).L.\mathrm{map}
\bigl((D.Bk(u)).\mathrm{restrictScalars}(\mathcal O_K)\bigr)
\le
D.\mathrm{cc}.
$$

Here `D.cc` is the submodule `D.RR.dualL` of the dual of `D.RR.V`.

## D40. `Formalism.BasicNotions.DivData.HBound`

For implicit `K` and `Words` and explicit `D : DivData K Words`, this is the proposition

$$
\forall u : Words,\ 
\texttt{Formalism.HN.htMap}
\bigl(
(D.Nu(u)).b,\,
(D.Nu(u)).X,\,
D.RR.\mathrm{dualB},\,
D.RR.\mathrm{dualX},\,
D.Bk(u)
\bigr)
\le
D.h(u).
$$

## D41. `Formalism.BasicNotions.DivData.DelPNonneg`

For implicit `K` and `Words` and explicit `D : DivData K Words`, this is the proposition

$$
0\le D.\mathrm{delP}.
$$

## D42. `Formalism.BasicNotions.RankBoundMonotoneInDimension`

This is a proposition. It states that for all real numbers `a`, `q`, `η` and natural numbers `D`, `Dall`, if

$$
0<D,\qquad D\le Dall,\qquad 0\le \eta,
$$

and

$$
a\le \frac{(1+\eta)q^2}{(Dall:\mathbb R)},
$$

then

$$
a\le \frac{(1+\eta)q^2}{(D:\mathbb R)}.
$$

## D43. `Formalism.BasicNotions.FactHHcc`

This is a proposition. It quantifies over a number field and star ring `K` which is totally complex, a finite type `Words`, and `D : DivData K Words`. It states: if `D.RR.Good` and `0 < D.RR.rank`, then

$$
D.s-D.RR.\mathrm{muMinDual}\le D.HH.
$$

## D44. `Formalism.BasicNotions.bSize`

For explicit real parameters `x` and `ε`, the value is

$$
\operatorname{bSize}(x,\varepsilon)
=
\exp(x^{\varepsilon}).
$$

## D45. `Formalism.BasicNotions.sizeBudget`

For an explicit `R` of the reference type `Formalism.BasicNotions.Ranks` and explicit real parameters `x` and `ε`, the value is the real number

$$
\operatorname{sizeBudget}(R,x,\varepsilon)
=
(R.f:\mathbb R)\cdot R.m
\cdot
\operatorname{bSize}(x,\varepsilon)
\cdot
x^{\varepsilon}.
$$

The natural-number fields `R.f` and `R.m` are coerced to real numbers.

## D46. `Formalism.BasicNotions.rankBudget`

For an explicit `R : Formalism.BasicNotions.Ranks` and explicit real parameters `x` and `ε`, the value is the real number

$$
\operatorname{rankBudget}(R,x,\varepsilon)
=
(R.n:\mathbb R)\cdot x^{-\varepsilon}.
$$

## D47. `Formalism.BasicNotions.budgetNc`

For an explicit `R : Formalism.BasicNotions.Ranks`, explicit real parameters `x` and `ε`, and an explicit natural number `T2card`, the value is the real number

$$
\operatorname{budgetNc}(R,x,\varepsilon,T2card)
=
\frac{
(T2card:\mathbb R)\cdot R.k
\cdot
\operatorname{bSize}(x,\varepsilon)
\cdot
x^{\varepsilon}
}{
(R.n:\mathbb R)\cdot
\operatorname{rankBudget}(R,x,\varepsilon)
}.
$$

The natural-number fields `R.k` and `R.n` are coerced to real numbers.

## D48. `Formalism.BasicNotions.FactNc`

This is a proposition. It quantifies over `R : Formalism.BasicNotions.Ranks`, real numbers `x` and `ε`, and a natural number `T2card`. It states: if `0 < x`, then

$$
\operatorname{budgetNc}(R,x,\varepsilon,T2card)
=
\frac{
(T2card:\mathbb R)\cdot R.k
\cdot
\operatorname{bSize}(x,\varepsilon)
\cdot
x^{2\varepsilon}
}{
(R.n:\mathbb R)^2
}.
$$

The equality is an equality of real numbers, with the natural-number fields of `R` coerced to real numbers.
