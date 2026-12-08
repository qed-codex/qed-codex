---
module: "src/Formalism/LocalRingCardinality/DataExtra.lean"
declarations: ["Formalism.BasicNotions.EpTie", "Formalism.BasicNotions.NuUnserved", "Formalism.BasicNotions.FillsAll", "Formalism.BasicNotions.ExtraC", "Formalism.BasicNotions.Extra"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b4b12323e851608047615c37d59721cd4cd27e5b19632d6a046fa183832b959b", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 5, "undecided": 0, "verified": 5, "wrong": 0}
---

# Setting

All declarations below live in the namespace `Formalism.BasicNotions`; the module opens `Formalism.MainNotions`. We use the names from the reference material without redefining them. In particular, `G` denotes the namespace `Formalism.MainNotions.G`, `DV` denotes `Formalism.BasicNotions.DV`, and `StandardLattice` denotes `Formalism.MainNotions.StandardLattice`.

The ambient parameters used below are always understood from the reference material: $D$ is a `D7`, $L$ is a `SizeData₂ D`, $X$ is a `G.Inst D L`, $K$ is a `G.Consts`, and so on. The module introduces no new global variables, notation, or noncomputable definitions. The definitions `EpTie`, `NuUnserved`, and `FillsAll` produce propositions. The structure `ExtraC` lies in `Type`. The structure `Extra` lies in `Type 1`; its first field is a `LevelData D`, which is a type in `Type 1`. In the fields of `Extra` involving `gauge`, the notation `letI := D.host.cmStar` means that the star-ring structure on $D.\mathrm{host}.E$ is locally taken to be `D.host.cmStar`.

## D1. `Formalism.BasicNotions.EpTie`

For implicit parameters $D$ of type `D7` and $L$ of type `SizeData₂ D`, and for the explicit parameter $X$ of type `G.Inst D L`, the proposition `EpTie X` is defined as follows:

For every word $u$ of type $D.\mathrm{what}_2.\mathrm{Word}$, every place $w$ of type $D.\mathrm{what}_2.\mathrm{places}.\mathrm{Pl}$, and every index

$$
hg : \mathrm{GIdx}\bigl(D.\mathrm{host},\ (D.\mathrm{mem}\,u).A.T,\ D.\mathrm{what}_2.\mathrm{places}.\mathrm{resChar}(w)\bigr),
$$

one has

$$
(D.\mathrm{gat}\,u\,w\,hg).e
=
X.\mathrm{ep}\bigl(D.\mathrm{what}_2.\mathrm{places}.\mathrm{resChar}(w)\bigr).
$$

Here the left side is the natural-number field $e$ of the local object `D.gat u w hg`, and the right side is the value of the function $X.\mathrm{ep}$ on the residue characteristic of $w$. No additional hypotheses are imposed.

## D2. `Formalism.BasicNotions.NuUnserved`

For implicit parameters $D$ of type `D7` and $L$ of type `SizeData₂ D`, and for explicit parameters $X$ of type `G.Inst D L` and $K$ of type `G.Consts`, the proposition `NuUnserved X K` is defined as follows:

For every word $u$ and every place $w$, assume first that

$$
D.\mathrm{what}_2.\mathrm{places}.\mathrm{resChar}(w)
\neq
(D.\mathrm{mem}\,u).A.T,
$$

and assume also that

$$
G.\mathrm{VV}\bigl(X,K,G.aL(L),G.bL(L),D.\mathrm{what}_2.\mathrm{places}.\mathrm{resChar}(w)\bigr)
=
\varnothing.
$$

Under these assumptions, one requires the local equality

$$
DV.\mathrm{LocEq}\bigl(D.\mathrm{plEq}(w),\ L.\mathrm{NuLat}(u),\ DV.\mathrm{MramL}(D,u)\bigr).
$$

Here $G.\mathrm{VV}$ is the finite set of served representatives from the reference material, $G.aL(L)$ and $G.bL(L)$ are the functions $\mathrm{HH}(D)\to\mathbb Z$ attached to $L$, and $DV.\mathrm{LocEq}$ is the local equality relation at the prime $D.\mathrm{plEq}(w)$ between the two submodules $L.\mathrm{NuLat}(u)$ and $DV.\mathrm{MramL}(D,u)$.

## D3. `Formalism.BasicNotions.FillsAll`

For the implicit parameter $D$ of type `D7`, and explicit parameters $hT$ of type `GatTies D` and $Y$ of type `G.LatInst D`, the proposition `FillsAll hT Y` is defined as follows:

For every word $u$, every place $w$, every

$$
hg : \mathrm{GIdx}\bigl(D.\mathrm{host},\ (D.\mathrm{mem}\,u).A.T,\ D.\mathrm{what}_2.\mathrm{places}.\mathrm{resChar}(w)\bigr),
$$

every $v : \mathrm{Fin}\bigl((D.\mathrm{gat}\,u\,w\,hg).P.nV\bigr)$, every

$$
s : \mathrm{Fin}\bigl((D.\mathrm{gat}\,u\,w\,hg).P.n'(v)\bigr),
$$

and every $j \in \mathrm{SizeData}_2.\mathrm{lifts}(D)$, one has

$$
\bigl((Y.\mathrm{Fl}\,u\,w\,hg).w\,v\,j\,s\bigr)_{\mathbb R}
=
\mathrm{wj}(D,j,\ hT.\mathrm{gat\_pos}\,u\,w\,hg\,(v,s))
-
G.\mathrm{kaJ}(D,j).
$$

The left side is the integer value of the filling datum $Y.\mathrm{Fl}$ at $(v,j,s)$, coerced to a real number. The right side is the difference between the real number $\mathrm{wj}(D,j,\tau)$, evaluated at the element $\tau$ corresponding to $(v,s)$ under $hT.\mathrm{gat\_pos}$, and the real number $G.\mathrm{kaJ}(D,j)$.

## D4. `Formalism.BasicNotions.ExtraC`

`ExtraC` is a structure with no parameters and two fields, in the following order:

1. `Ce` : a real number.
2. `err` : an element of type `ErrC`.

Thus `ExtraC` is a type in `Type` consisting of a real constant together with an error-parameter datum `ErrC`.

## D5. `Formalism.BasicNotions.Extra`

`Extra` is a structure whose explicit parameters are, in order:

$$
D : \texttt{D7},\quad
L : \texttt{SizeData₂ } D,\quad
hT : \texttt{GatTies } D,\quad
Gi : \texttt{G.Inst } D\,L,\quad
Gl : \texttt{G.LatInst } D,\quad
K : \texttt{G.Consts},\quad
X : \texttt{DivX } D,\quad
cX : \texttt{ExtraC}.
$$

It has the following fields, in order.

1. `lev` : a datum of type `LevelData D`.

2. `th` : a datum of type `ThetaX D`.

3. `th_io` : a proof of the proposition `th.TieIo` for the theta datum `th` just given.

4. `cmp` : a datum of type `LatCmp D`.

5. `lat` : a datum of type

$$
\texttt{LatDefs } D\,L\,Gi\,Gl\,K\,cmp.
$$

6. `tw` : a datum of type `TwForms D`.

7. `ker` : for every word $u$, every place $w$, and every

$$
h : \mathrm{GIdx}\bigl(D.\mathrm{host},\ (D.\mathrm{mem}\,u).A.T,\ D.\mathrm{what}_2.\mathrm{places}.\mathrm{resChar}(w)\bigr),
$$

with the local prime fact instance for $D.\mathrm{what}_2.\mathrm{places}.\mathrm{resChar}(w)$ obtained from `D.what₂.places.resChar_prime w`, a datum of type

$$
\mathrm{LocalToGlobal}_2(D,hT,cmp,tw,u,w,h,\ Gl.Ch(u,w,h)).
$$

Here $Gl.Ch(u,w,h)$ is the chain component of $Gl$ at $(u,w,h)$.

8. `ep_def` : a proof of `G.EpDef Gi cX.Ce`, i.e. that the exponent function $Gi.\mathrm{ep}$ satisfies the defining estimate with constant $cX.\mathrm{Ce}$.

9. `ep_tie` : a proof of `EpTie Gi`, the proposition from D1.

10. `kapI_def` : a proof of `G.KapIDef Gi K`, i.e. that $Gi.\mathrm{kapI}$ is defined as the infimum of the set `G.kapISet` from the reference material.

11. `fills_all` : a proof of `FillsAll hT Gl`, the proposition from D3.

12. `nu_unserved` : a proof of `NuUnserved Gi K`, the proposition from D2.

13. `idx` : a datum of type `IdxDefs D X`.

14. `kap_def` : a proof of `DV.KapDef D`.

15. `lam_def` : a proof of `DV.LamDef D`.

16. `kapR_def` : a proof of `DV.KapRBase X`.

17. `errX` : a datum of type `ErrX D`.

18. `err` : a datum of type

$$
\texttt{ErrDefs } D\,L\,errX\,lev\,K\,cX.err.
$$

This uses the fields `lev` and `errX` introduced earlier, and the error parameter $cX.err$.

19. `nch` : a datum of type `NChoice D`.

20. `nch_tie` : a proof of `NChTie D nch` for the choice datum `nch` just given.

21. `xd` : a datum of type `ThData D`.

22. `p0` : a datum of type `BaseLevelRowSide D`.

23. `rationalRoots_def` : a proof of the proposition `p0.s.RRDef` for the row side `p0.s`.

24. `amb` : a datum of type `AmbForm D (RowSide.sharp D)`.

25. `amb0` : a datum of type `AmbForm D p0.s`.

26. `fdef` : a proof of `L.FDef`.

27. `duStar_def` : for every word $u$,

$$
\bigl((D.\mathrm{mem}\,u).A.duStar\bigr)_{\mathbb R}
=
\mathrm{StandardLattice}.\mathrm{duStarU}(D,u).
$$

Thus the natural number `duStar` attached to the column datum of $u$, regarded as a real number, equals the standard-lattice value `StandardLattice.duStarU D u`.

28. `Dstar_def` :

$$
D.\mathrm{what}_2.Dstar
=
\mathrm{StandardLattice}.\mathrm{DstarD}(D).
$$

29. `gauge` : under the local star-ring instance `D.host.cmStar` on $D.\mathrm{host}.E$, a datum of type

$$
\mathrm{GlobalTheoryTheory.GenusMassVolumes.GaugeFam}
\bigl(D.\mathrm{host}.F,\ D.\mathrm{host}.E,\ D.\mathrm{sp}.\mathrm{cm}.\mathrm{sig}\bigr).
$$

Thus it is a gauge family for the extension $D.\mathrm{host}.E/D.\mathrm{host}.F$, with the conjugation/signature map $D.\mathrm{sp}.\mathrm{cm}.\mathrm{sig}$, formed using the star-ring structure `D.host.cmStar`.

30. `gauge_def` : under the same local star-ring instance `D.host.cmStar`, a proof that the gauge family `gauge` satisfies `gauge.IsGauge`.
