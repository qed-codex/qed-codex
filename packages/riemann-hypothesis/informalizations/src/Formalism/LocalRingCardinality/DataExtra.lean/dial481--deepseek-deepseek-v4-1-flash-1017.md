---
module: "src/Formalism/LocalRingCardinality/DataExtra.lean"
declarations: []
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "generated"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
---

# Mathematical Exposition

This module assembles a compatibility package for a fixed ambient tuple of arithmetic and lattice-theoretic data. The central object is an indexed record—the “extra” structure—whose elements bundle many auxiliary data together with witnesses that they satisfy a long list of prescribed identities and predicates. The module first defines three compatibility predicates: an exponent tie, an unserved-local-equality condition, and a filling condition. It then defines a small record of extra constants and the large extra structure. The “theorems” in the module are the projection lemmas exposing the fields of the extra structure; no additional external mathematical result is invoked. 

## Extra constants

An extra-constant record $c$ has two components:

- a real number $\operatorname{Ce}(c)$;
- an error datum $\varepsilon_c$ of type `ErrC`.

There is also a natural-number index assigned to each such record. The module provides the two projections and the index.

## Compatibility predicates

**Exponent tie.** For an instance $I$ of `G.Inst D L`, the exponent-tie predicate says: for every word $u$ in `D.what₂.Word`, every place $w$ in `D.what₂.places.Pl`, and every admissible index $h$ of type `GIdx D.host (D.mem u).A.T (D.what₂.places.resChar w)`, one has
$$
(D.\mathrm{gat}\, u\, w\, h).e = I.\mathrm{ep}\bigl(D.\mathrm{what}_2.\mathrm{places}.\mathrm{resChar}\, w\bigr).
$$

**Unserved local equality.** For an instance $I$ of `G.Inst D L` and constants $K$ of type `G.Consts`, the unserved-local-equality predicate says: for every word $u$ and place $w$, if the residue characteristic of $w$ is not equal to `(D.mem u).A.T`, and if the finite set
$$
\mathrm{G.VV}\bigl(I, K, \mathrm{G.aL}(L), \mathrm{G.bL}(L), D.\mathrm{what}_2.\mathrm{places}.\mathrm{resChar}\, w\bigr)
$$
is empty, then the two lattices `L.NuLat u` and `DV.MramL D u` are locally equal at the place `D.plEq w`, i.e.
$$
\mathrm{DV.LocEq}\bigl(D.\mathrm{plEq}\, w,\, L.\mathrm{NuLat}\, u,\, \mathrm{DV.MramL}\, D\, u\bigr).
$$

**Filling condition.** For tie data $\mathcal T$ of type `GatTies D` and a lattice instance $Y$ of type `G.LatInst D`, the filling predicate says: for every word $u$, place $w$, admissible index $h$, every $v$ in `Fin (D.gat u w h).P.nV`, every $s$ in `Fin ((D.gat u w h).P.n' v)`, and every $j$ in `SizeData₂.lifts D`, the real number
$$
\bigl((Y.\mathrm{Fl}\, u\, w\, h).w\, v\, j\, s : \mathbb R\bigr)
$$
equals
$$
\mathrm{wj}\bigl(D, j, \mathcal T.\mathrm{gat\_pos}\, u\, w\, h\, \langle v, s\rangle\bigr) - \mathrm{G.kaJ}(D, j).
$$

## The extra structure

An element $E$ of the extra structure is indexed by `D : D7`, `L : SizeData₂ D`, tie data $\mathcal T$ of type `GatTies D`, an instance $I$ of `G.Inst D L`, a lattice instance $Y$ of `G.LatInst D`, constants $K$ of type `G.Consts`, divisor data $\mathcal P$ of type `DivX D`, and an extra-constant record $c$. It bundles the following data and witnesses.

**Auxiliary data:**

- a level datum $\operatorname{lev}(E)$ of type `LevelData D`;
- a theta datum $\operatorname{th}(E)$ of type `ThetaX D`;
- a comparison datum $\operatorname{cmp}(E)$ of type `LatCmp D`;
- a twisting-form datum $\operatorname{tw}(E)$ of type `TwForms D`;
- index data $\operatorname{idx}(E)$ of type `IdxDefs D P`;
- error data $\operatorname{errX}(E)$ of type `ErrX D`;
- choice data $\operatorname{nch}(E)$ of type `NChoice D`;
- theta data $\operatorname{xd}(E)$ of type `ThData D`;
- a base level row side $\operatorname{p0}(E)$ of type `BaseLevelRowSide D`;
- ambient forms $\operatorname{amb}(E)$ of type `AmbForm D (RowSide.sharp D)` and $\operatorname{amb0}(E)$ of type `AmbForm D p0(E).s`;
- a gauge family $\operatorname{gauge}(E)$, defined with the star structure on the host field in force, of type
  `GlobalTheoryTheory.GenusMassVolumes.GaugeFam D.host.F D.host.E D.sp.cm.sig`.

**Witnesses and identities:**

- $\operatorname{th}(E)$ satisfies `th(E).TieIo`;
- $\operatorname{cmp}(E)$ satisfies `LatDefs D L I Y K cmp(E)`;
- for every word $u$, place $w$, and index $h$ with `GIdx D.host (D.mem u).A.T (D.what₂.places.resChar w)`, there is an element of
  `LocalToGlobal₂ D 𝒯 cmp(E) tw(E) u w h (Y.Ch u w h)`;
- `G.EpDef I Ce(c)`;
- the exponent-tie predicate holds for $I$;
- `G.KapIDef I K`;
- the filling predicate holds for $\mathcal T$ and $Y$;
- the unserved-local-equality predicate holds for $I$ and $K$;
- `DV.KapDef D`;
- `DV.LamDef D`;
- `DV.KapRBase P`;
- `ErrDefs D L errX(E) lev(E) K \varepsilon_c`;
- `NChTie D nch(E)`;
- $\operatorname{p0}(E).s$ satisfies `RRDef`;
- `L.FDef`;
- for every word $u$,
  $$
  \bigl((D.\mathrm{mem}\, u).A.\mathrm{duStar} : \mathbb R\bigr)
  = \mathrm{StandardLattice.duStarU}(D, u);
  $$
- `D.what₂.Dstar = StandardLattice.DstarD D`;
- the gauge family $\operatorname{gauge}(E)$ satisfies `gauge(E).IsGauge`.

The module also assigns to each element $E$ of the extra structure a natural-number index. The projection lemmas of the structure are exactly the statements that the corresponding component has the type or satisfies the predicate listed above; in particular, the error component gives `ErrDefs D L errX(E) lev(E) K \varepsilon_c`, the theta component gives `th(E).TieIo`, the comparison component gives `LatDefs D L I Y K cmp(E)`, and similarly for every other field. No further mathematical assertion is added.
