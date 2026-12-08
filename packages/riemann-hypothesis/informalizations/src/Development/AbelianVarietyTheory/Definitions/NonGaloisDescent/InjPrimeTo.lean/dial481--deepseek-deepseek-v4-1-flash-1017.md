---
module: "src/Development/AbelianVarietyTheory/Definitions/NonGaloisDescent/InjPrimeTo.lean"
declarations: ["GlobalTheory.TypeLeaf.SerLoc", "GlobalTheory.TypeLeaf.TameOcc", "GlobalTheory.TypeLeaf.redF", "GlobalTheory.TypeLeaf.InjPrimeTo", "GlobalTheory.TypeLeaf.labSig", "GlobalTheory.TypeLeaf.FullLab", "GlobalTheory.TypeLeaf.WildOne", "GlobalTheory.TypeLeaf.PointPar", "GlobalTheory.TypeLeaf.RedVia", "GlobalTheory.TypeLeaf.IotaLoc", "GlobalTheory.TypeLeaf.RowModel", "GlobalTheory.TypeLeaf.TwistInv", "GlobalTheory.TypeLeaf.CharLaws", "GlobalTheory.TypeLeaf.MultOne", "GlobalTheory.TypeLeaf.GoodBase"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "a3a421802a7af857bc407f3f5d8de3176d83c2e2d1ae79f175c3fc68227c3f5c", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 20, "undecided": 5, "verified": 15, "wrong": 0}
---

# Setting

The module is a `noncomputable section` in the namespace `GlobalTheory.TypeLeaf`. It opens the namespaces `Formalism.BasicNotions`, `Formalism.MainNotions`, `Formalism.MainNotions.N`, `Formalism.MainNotions.ArithmeticCylinders`, `Formalism.ConjugateSelfDual`, `ReciprocityTheory.Gal`, `Polynomial`, `NumberField`, and `IsDedekindDomain`.

Every declaration below lives in `GlobalTheory.TypeLeaf`. Except for D4, each declaration has an explicit parameter `D : D7`; `D7` is the reference structure, living in `Type 1`. The fields used below, such as `D.R`, `D.host`, `D.what₂`, `D.nd`, `D.naut`, and `D.ntypes`, have the meanings given in the reference material. No additional ambient variables or hypotheses are introduced. Since the section is noncomputable, all declarations are noncomputable.

Notation used below includes the reference abbreviations: `G F Ω` is the group of `F`-algebra automorphisms of `Ω`; `Qbar l` is the algebraic closure of `ℚ_[l]`; `Fbar g` is the algebraic closure of `ZMod g`; `Fb p hp` is `Fbar p` with the prime proof `hp`; `PlE H` is `HeightOneSpectrum (𝓞 H.E)`; and `Part CG` has fields `a : ℕ`, `π : CG a`, `d : ℕ`.

There are no theorem or instance declarations among D1–D20; D3 and D5 are abbreviations, and the rest are definitions.

## D1. `GlobalTheory.TypeLeaf.SerLoc`

Parameters: explicit `D : D7`. No additional assumptions.

`SerLoc D` is the proposition:

$$
\forall i : D.nd.Loc,\ \forall \sigma' : D.ntypes.Par,\ \forall k : \mathrm{Fin}\,2,\ 
\forall v : D.nd.PlG\,k,\ \forall f : (\mathrm{ZMod}\,(D.host.g\,k))[X],
$$

$$
\forall F \in D.ntypes.MtPar\,(D.nd.mu\,i)\,(D.nd.j\,i)\,\sigma',
$$

$$
D.ntypes.onMt\,(D.nd.mu\,i)\,(D.nd.j\,i)\,
\bigl(\mathrm{atPlace}\,D\,k\,v\,(D.ntypes.eSer\,k\,f)\bigr)\,F \ne 0
\ \longrightarrow\
f = D.ntypes.labPar\,k\,\sigma'\,v .
$$

Here `atPlace` is `Formalism.MainNotions.ArithmeticCylinders.atPlace`, and `onMt` is the action of a monoid-algebra element on `MtPar`.

## D2. `GlobalTheory.TypeLeaf.TameOcc`

Parameters: explicit `D : D7`. No additional assumptions.

`TameOcc D` is the proposition: for every

$$
\sigma : D.what₂.FT,\quad k : \mathrm{Fin}\,2,\quad v : D.nd.PlG\,k,
$$

if `D.ntypes.cuspidal σ` holds and

$$
\mathrm{TameGen}\,D.nd\,(D.nd.plOm.1\,(D.naut.plGw\,k\,v))\,(D.ntypes.tg\,k\,v)
$$

holds, then for every `i : D.nd.Loc`, assuming

$$
D.nd.l\,i \ne D.host.g\,k,\qquad
D.what₂.isot\,(D.nd.j\,i)\,\sigma \ne \bot,\qquad
D.nd.goodRow\,\sigma,
$$

and using the prime facts for `D.host.g k` and for `D.what₂.places.resChar (D.nd.w i)`, the following two assertions hold:

$$
\operatorname{charpoly}\!\left(
\bigl(D.ntypes.rbar\,\sigma\,(D.nd.w\,i)\,(D.ntypes.tg\,k\,v)\bigr)
: GL(\mathrm{Fin}\,D.R.r,\, \mathrm{Fb}\,(D.what₂.places.resChar\,(D.nd.w\,i)))
\right)
$$

$$
=
\prod_{x \in \operatorname{rootsBar}(D.nd.lab\,k\,\sigma\,v)}
\left(
X - C\!\left(
D.ntypes.iota\,k\,v\,(D.nd.w\,i)
\left(
\operatorname{primeToPart}\,(D.what₂.places.resChar\,(D.nd.w\,i))\,x
\right)
\right)
\right),
$$

and there exists

$$
\varphi : G(D.host.E, D.nd.Om)
$$

such that

$$
D.ntypes.rbar\,\sigma\,(D.nd.w\,i)\,
(\varphi * D.ntypes.tg\,k\,v * \varphi^{-1})
=
\bigl(D.ntypes.rbar\,\sigma\,(D.nd.w\,i)\,(D.ntypes.tg\,k\,v)\bigr)^{D.host.g\,k}.
$$

## D3. `GlobalTheory.TypeLeaf.redF`

This is an abbreviation.

Parameters: explicit `D : D7`, explicit `i : D.nd.Loc`, and explicit

$$
\rho : G(D.host.E, D.nd.Om) \to^{*} GL(\mathrm{Fin}\,D.R.r, D.nd.O\,i).
$$

No additional assumptions.

The abbreviation returns a monoid homomorphism

$$
G(D.host.E, D.nd.Om) \to^{*} GL(\mathrm{Fin}\,D.R.r, \mathrm{Fbar}\,(D.nd.l\,i)).
$$

It is defined by applying `Formalism.MainNotions.N.mapRep` along the ring homomorphism

$$
D.naut.kFbar\,i \circ \mathrm{residue}_{D.nd.O\,i}
$$

to the matrix representation $\rho$. Thus, at each group element, it is the representation obtained from $\rho$ by reducing matrix entries from `D.nd.O i` to its residue field and then mapping into `Fbar (D.nd.l i)`.

## D4. `GlobalTheory.TypeLeaf.InjPrimeTo`

Parameters:
- implicit types `A B : Type`;
- implicit assumptions `[MonoidWithZero A]` and `[Monoid B]`;
- explicit `l : ℕ`;
- explicit `ι : A →* B`.

`InjPrimeTo l ι` is the proposition:

$$
\forall x,y : A,\quad
x \ne 0 \to y \ne 0 \to
(\operatorname{orderOf} x).\mathrm{Coprime}\,l \to
(\operatorname{orderOf} y).\mathrm{Coprime}\,l \to
\iota x = \iota y \to x = y.
$$

Thus $\iota$ is injective on the nonzero elements whose order is prime to $l$.

## D5. `GlobalTheory.TypeLeaf.labSig`

This is an abbreviation.

Parameters: explicit `D : D7`, explicit `Sig : List (Part D.naut.CG)`, explicit `k : Fin 2`, explicit `v : D.nd.PlG k`. No additional assumptions.

It returns the polynomial over `(ZMod (D.host.g k))[X]`

$$
D.naut.items_2\,k\,(D.naut.plGw\,k\,v)\,
\bigl(\mathrm{isoLoc}\,D.nd\,D.naut\,Sig\,(D.naut.plGw\,k\,v)\bigr).
$$

## D6. `GlobalTheory.TypeLeaf.TameFixed`

Parameters: explicit `D : D7`, explicit `i : D.nd.Loc`, explicit `Sig : List (Part D.naut.CG)`, explicit

$$
\rho : G(D.host.E, D.nd.Om) \to^{*} GL(\mathrm{Fin}\,D.R.r, D.nd.O\,i),
$$

explicit `k : Fin 2`. No additional assumptions beyond the prime fact for `D.host.g k`.

`TameFixed D i Sig ρ k` is the proposition: for every `v : D.nd.PlG k`, there exists a ring homomorphism

$$
\iota : \mathrm{Fb}\,(D.host.g\,k) \to^{*} \mathrm{Fbar}\,(D.nd.l\,i)
$$

such that

$$
\mathrm{InjPrimeTo}\,(D.nd.l\,i)\,\iota
$$

holds, and

$$
\operatorname{charpoly}\!\left(
\bigl(\mathrm{redF}\,D\,i\,\rho\,(D.ntypes.tg\,k\,v)\bigr)
: GL(\mathrm{Fin}\,D.R.r,\, \mathrm{Fbar}\,(D.nd.l\,i))
\right)
$$

$$
=
\prod_{x \in \operatorname{rootsBar}(\mathrm{labSig}\,D\,Sig\,k\,v)}
\left(
X - C\!\left(
\iota\left(
\operatorname{primeToPart}\,(D.nd.l\,i)\,x
\right)
\right)
\right),
$$

and there exists

$$
\varphi : G(D.host.E, D.nd.Om)
$$

such that

$$
\mathrm{redF}\,D\,i\,\rho\,
(\varphi * D.ntypes.tg\,k\,v * \varphi^{-1})
=
\bigl(\mathrm{redF}\,D\,i\,\rho\,(D.ntypes.tg\,k\,v)\bigr)^{D.host.g\,k}.
$$

## D7. `GlobalTheory.TypeLeaf.TameAnyAt`

Parameters: explicit `D : D7`, explicit `i : D.nd.Loc`, explicit `Sig : List (Part D.naut.CG)`, explicit

$$
\rho : G(D.host.E, D.nd.Om) \to^{*} GL(\mathrm{Fin}\,D.R.r, D.nd.O\,i),
$$

explicit `k : Fin 2`, explicit `w : PlE D.host`. No additional assumptions beyond the prime fact for `D.host.g k`.

`TameAnyAt D i Sig ρ k w` is the proposition: there exist

$$
v : D.nd.PlG\,k,\quad j : \mathrm{Fin}\,D.R.m,\quad
\iota : \mathrm{Fb}\,(D.host.g\,k) \to^{*} \mathrm{Fbar}\,(D.nd.l\,i),\quad
e_1,e_2 : \mathbb Z
$$

such that

$$
(e_1=1 \lor e_1=-1),\qquad (e_2=1 \lor e_2=-1),\qquad
\mathrm{InjPrimeTo}\,(D.nd.l\,i)\,\iota,
$$

and

$$
\operatorname{charpoly}\!\left(
\bigl(\mathrm{redF}\,D\,i\,\rho\,(D.nd.gam0\,i\,w)\bigr)
: GL(\mathrm{Fin}\,D.R.r,\, \mathrm{Fbar}\,(D.nd.l\,i))
\right)
$$

$$
=
\prod_{x \in \operatorname{rootsBar}(\mathrm{labSig}\,D\,Sig\,k\,v)}
\left(
X - C\!\left(
\iota\left(
\operatorname{primeToPart}\,(D.nd.l\,i)\,x
\right)^{e_1}
\right)
\right),
$$

and

$$
D.naut.kFbar\,i\,
\left(
\mathrm{residue}_{D.nd.O\,i}
\bigl(\mathrm{chi1}\,D.nd\,i\,(D.nd.gam0\,i\,w)\bigr)
\right)
$$

$$
=
\iota\left(
\operatorname{primeToPart}\,(D.nd.l\,i)\,
\left(
\mathrm{algebraMap}_{\mathrm{ZMod}(D.host.g\,k) \to \mathrm{Fbar}(D.host.g\,k)}
\bigl((D.nd.chiT\,k\,v\,j : (\mathrm{ZMod}(D.host.g\,k))^{\times}) : \mathrm{ZMod}(D.host.g\,k)\bigr)
\right)
\right)^{e_2}.
$$

## D8. `GlobalTheory.TypeLeaf.FullLab`

Parameters: explicit `D : D7`, explicit `Sig : List (Part D.naut.CG)`. No additional assumptions.

`FullLab D Sig` is the proposition:

$$
\forall k : \mathrm{Fin}\,2,\ \forall v : D.nd.PlG\,k,\quad
\operatorname{natDegree}(\mathrm{labSig}\,D\,Sig\,k\,v)
=
D.naut.lpDim\bigl(\mathrm{isoLoc}\,D.nd\,D.naut\,Sig\,(D.naut.plGw\,k\,v)\bigr).
$$

## D9. `GlobalTheory.TypeLeaf.TameSum`

Parameters: explicit `D : D7`. No additional assumptions.

`TameSum D` is the proposition: for every `i : D.nd.Loc` and every `Sig : List (Part D.naut.CG)`, if

$$
\exists x,\ \mathrm{HasParamX}\,D.nd\,D.naut\,i\,x\,Sig
$$

holds, and `FullLab D Sig` holds, and `IsCuspIso D.nd D.naut Sig` holds, then for every representation

$$
\rho : G(D.host.E, D.nd.Om) \to^{*} GL(\mathrm{Fin}\,D.R.r, D.nd.O\,i)
$$

satisfying `IsRepOfSig D.nd D.naut i Sig ρ`, and for every `k : Fin 2` with

$$
D.nd.l\,i \ne D.host.g\,k,
$$

one has `TameFixed D i Sig ρ k`, and moreover for every

$$
w \in \mathrm{placesOver}(D.host.E)(D.host.g\,k),
$$

if

$$
\mathrm{TameGen}\,D.nd\,(D.nd.plOm.1\,w)\,(D.nd.gam0\,i\,w)
$$

holds, then `TameAnyAt D i Sig ρ k w` holds.

## D10. `GlobalTheory.TypeLeaf.WildOne`

Parameters: explicit `D : D7`. No additional assumptions.

`WildOne D` is the proposition: for every `k : Fin 2`, every `v : D.nd.PlG k`, and every

$$
L : D.naut.LP(D.naut.plGw\,k\,v),
$$

if

$$
\operatorname{natDegree}\bigl(D.naut.items_2\,k\,(D.naut.plGw\,k\,v)\,L\bigr)
=
D.naut.lpDim\,L,
$$

then for every

$$
s \in \mathrm{Ine}(F:=D.host.E)\bigl(D.nd.plOm.1(D.naut.plGw\,k\,v)\bigr),
$$

if

$$
s \in \mathrm{wildSet}\,D.nd\,\bigl(D.nd.plOm.1(D.naut.plGw\,k\,v)\bigr),
$$

then

$$
D.naut.inePol\,L\,s = (X-1)^{D.naut.lpDim\,L}.
$$

## D11. `GlobalTheory.TypeLeaf.GalAway`

Parameters: explicit `D : D7`. No additional assumptions.

`GalAway D` is the proposition: for every `i : D.nd.Loc` and every `a : ℕ`, if `1 ≤ a`, then for every

$$
\pi : D.naut.CG\,a,
$$

if `D.naut.csd π` and `D.naut.ralg π`, then there exists

$$
r : G(D.host.E, D.nd.Om) \to^{*} GL(\mathrm{Fin}\,a, \mathrm{Qbar}(D.nd.l\,i))
$$

such that the map

$$
g \mapsto r(g)
$$

is continuous as a matrix-valued function, and for every place

$$
w : PlE D.host,
$$

if

$$
w \notin \mathrm{placesOver}(D.host.E)(D.nd.l\,i),
$$

then

$$
D.naut.wdOf\,i\,r\,w
=
D.naut.lpTw\bigl(D.naut.locG\,\pi\,w\bigr)\left(\frac{1-a}{2}\right).
$$

## D12. `GlobalTheory.TypeLeaf.FrobDense`

Parameters: explicit `D : D7`. No additional assumptions.

`FrobDense D` is the proposition: for every finite set

$$
T \subseteq PlE D.host,
$$

the set

$$
\left\{
s : G(D.host.E, D.nd.Om)
\ \middle|\
\exists w : PlE D.host,\ 
w \notin T \land \mathrm{IsSplitPl}\,D.host\,w \land
\right.
$$

$$
\left.
\exists B : \mathrm{ValuationSubring}(D.nd.Om),\
\mathrm{IsPlaceOver}(F:=D.host.E)\,B\,w \land
\mathrm{IsFrob}(F:=D.host.E)\,B\,(\mathrm{normV}\,w)\,s
\right\}
$$

is dense in $G(D.host.E, D.nd.Om)$.

## D13. `GlobalTheory.TypeLeaf.PointPar`

Parameters: explicit `D : D7`. No additional assumptions.

`PointPar D` is the proposition:

$$
\forall i : D.nd.Loc,\ \forall x : D.nd.X\,i,\ 
\forall \pi : D.naut.CG\,D.R.r,
$$

if

$$
\mathrm{HasParamX}\,D.nd\,D.naut\,i\,x\,
\bigl[\langle D.R.r,\pi,1\rangle\bigr],
$$

then

$$
D.naut.csd\,\pi \land D.naut.ralg\,\pi.
$$

## D14. `GlobalTheory.TypeLeaf.RedVia`

Parameters: explicit `D : D7`, explicit `i : D.nd.Loc`, explicit `k : Fin 2`, and explicit

$$
\iota : \mathrm{Fb}\,(D.host.g\,k)\,(D.host.g\_prime\,k)
\to^{*}
\mathrm{Fbar}\,(D.nd.l\,i).
$$

No additional assumptions.

`RedVia D i k ι` is the proposition:

$$
\forall p : (D.nd.O\,i)[X],\ 
\forall s : \mathrm{Multiset}\bigl(\mathrm{Fb}\,(D.host.g\,k)\,(D.host.g\_prime\,k)\bigr),
$$

if

$$
p.\mathrm{map}\bigl(\mathrm{iotaO}\,D.nd\,D.naut\,i\bigr)
=
\prod_{x \in s}\left(X - C\bigl(D.ntypes.teichC\,k\,x\bigr)\right),
$$

then

$$
p.\mathrm{map}\bigl(D.naut.kFbar\,i \circ \mathrm{residue}_{D.nd.O\,i}\bigr)
=
\prod_{x \in s}\left(X - C(\iota x)\right).
$$

The first equality is an equality of polynomials over $\mathbb C$; the second is over `Fbar (D.nd.l i)`.

## D15. `GlobalTheory.TypeLeaf.IotaLoc`

Parameters: explicit `D : D7`. No additional assumptions.

`IotaLoc D` is the proposition: for every `i : D.nd.Loc`, there exist a valuation subring

$$
B \subseteq \mathbb C
$$

and a ring isomorphism

$$
\kappa : \mathrm{ResidueField}(B) \simeq^{+*}
\mathrm{Fb}\,(D.what₂.places.resChar\,(D.nd.w\,i))\,
(D.what₂.places.resChar\_prime\,(D.nd.w\,i)),
$$

such that:

1. For every `y : D.nd.O i`, there exists a proof `h` that
   

$$
\mathrm{iotaO}\,D.nd\,D.naut\,i\,y \in B,
$$

   and
   

$$
\mathrm{fbCast}\,(D.nd.w\_l\,i)\,
   (D.what₂.places.resChar\_prime\,(D.nd.w\,i))\,
   (D.nd.lPrime\,i).\mathrm{out}
   \left(
   \kappa\left(
   \mathrm{residue}_B(\langle \mathrm{iotaO}\,D.nd\,D.naut\,i\,y, h\rangle)
   \right)
   \right)
   =
   D.naut.kFbar\,i\,
   \left(
   \mathrm{residue}_{D.nd.O\,i}(y)
   \right).
$$

2. For every `k : Fin 2`, every `v : D.nd.PlG k`, and every
   

$$
x : \mathrm{Fb}\,(D.host.g\,k)\,(D.host.g\_prime\,k),
$$

   there exists a proof `h` that
   

$$
D.ntypes.teichC\,k\,x \in B,
$$

   and
   

$$
D.ntypes.iota\,k\,v\,(D.nd.w\,i)\,x
   =
   \kappa\left(
   \mathrm{residue}_B(\langle D.ntypes.teichC\,k\,x, h\rangle)
   \right).
$$

## D16. `GlobalTheory.TypeLeaf.RowModel`

Parameters: explicit `D : D7`. No additional assumptions.

`RowModel D` is the proposition: for every `i : D.nd.Loc` and every

$$
\sigma : D.what₂.FT,
$$

if

$$
D.what₂.isot\,(D.nd.j\,i)\,\sigma \ne \bot
$$

and `D.nd.goodRow σ`, then there exist

$$
i' : D.nd.Loc,\quad \pi : D.naut.CG\,D.R.r,\quad
\rho : G(D.host.E, D.nd.Om) \to^{*} GL(\mathrm{Fin}\,D.R.r, D.nd.O\,i')
$$

such that

$$
D.nd.w\,i' = D.nd.w\,i,
$$

and

$$
\mathrm{HasParamW}\,D.nd\,D.naut\,i'\,\sigma\,
\bigl[\langle D.R.r,\pi,1\rangle\bigr],
$$

and

$$
D.naut.csd\,\pi,\qquad D.naut.ralg\,\pi,
$$

and

$$
\mathrm{IsRepOfSig}\,D.nd\,D.naut\,i'\,
\bigl[\langle D.R.r,\pi,1\rangle\bigr]\,\rho.
$$

## D17. `GlobalTheory.TypeLeaf.TwistInv`

Parameters: explicit `D : D7`. No additional assumptions.

`TwistInv D` is the conjunction of:

$$
\forall a : \mathbb N,\ \forall \pi : D.naut.CG\,a,\quad
1 \le a \to
D.naut.tw\bigl(D.naut.tw\,\pi\,D.naut.etaT\bigr)\,D.naut.etaTinv
=
\pi,
$$

and

$$
\forall a : \mathbb N,\ \forall \pi : D.naut.CG\,a,\quad
1 \le a \to
D.naut.tw\bigl(D.naut.tw\,\pi\,D.naut.etaTinv\bigr)\,D.naut.etaT
=
\pi.
$$

## D18. `GlobalTheory.TypeLeaf.CharLaws`

Parameters: explicit `D : D7`. No additional assumptions.

`CharLaws D` is the proposition:

$$
\forall w : PlE D.host,\ 
\forall a,\chi,\chi' : D.naut.LP\,w,
$$

if

$$
D.naut.lpDim\,\chi = 1,\qquad D.naut.lpDim\,\chi' = 1,
$$

then

$$
D.naut.lpChar\bigl(D.naut.lpChar\,a\,\chi\bigr)\,\chi'
=
D.naut.lpChar\,a\,\bigl(D.naut.lpChar\,\chi\,\chi'\bigr),
$$

and

$$
D.naut.lpChar\,a\,\bigl(D.naut.lpUnr\,w\,\{1\}\bigr) = a.
$$

Here `{1}` is the multiset containing the single complex number $1$.

## D19. `GlobalTheory.TypeLeaf.MultOne`

Parameters: explicit `D : D7`. No additional assumptions.

`MultOne D` is the proposition:

$$
\forall a : \mathbb N,\ \forall \pi,\pi' : D.naut.CG\,a,\quad
1 \le a \to
\left(
\forall w : PlE D.host,\ 
D.naut.locG\,\pi\,w = D.naut.locG\,\pi'\,w
\right)
\to
\pi = \pi'.
$$

## D20. `GlobalTheory.TypeLeaf.GoodBase`

Parameters: explicit `D : D7`. No additional assumptions.

`GoodBase D` is the proposition:

$$
\forall \sigma : \mathrm{Fin}\,D.what₂.D0,\quad
D.nd.goodRow\bigl(D.what₂.ft0\,\sigma\bigr).
$$

Here `D.what₂.ft0` is the map `Fin D.what₂.D0 → D.what₂.FT` from the reference structure `Rows.Data`.
