---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/GtBaseChangeSt.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.CubePullSt"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "80f43ae8f829cec3faab46e22cf4ebd7bda57611259cf2fe5872ffd2cdc6a368", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 3, "undecided": 1, "verified": 1, "wrong": 1}
---

# Setting

This module is a `noncomputable` section with `autoImplicit` disabled. It declares its results inside the namespace

`ReciprocityTheory.ChartRestriction.G.Out`.

It opens `CategoryTheory`, `CategoryTheory.Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `AlgebraicGeometry`, and `ReciprocityTheory.ChartRestriction.G.Semi`, and it opens the scoped notation `CategoryTheory.Obj`. The local instance `Over.cartesianMonoidalCategory` is active.

All schemes appearing in D1 and D2 are schemes in universe $0$, i.e. `Scheme.{0}`. In D1, the split-extension index types $E.X$ and $E'.X$ are therefore types in universe $0$. All three declarations D1–D3 are propositions or proposition-valued structures, lying in `Prop`. There are no theorem or instance declarations among D1–D3.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Out.GtBaseChangeSt`

This definition has no parameters. It defines a proposition, of type `Prop`, asserting the following base-change statement.

For all schemes $S,S'$ in universe $0$, every morphism $f:S'\to S$, every split extension $E$ over $S$, and every group scheme $G$ over $S$ with instance assumption `GrpObj G`, if $E$ is a $G$-datum, i.e. if `SplitExt.IsGt E G` holds, then there exist:

- a split extension $E'$ over $S'$;
- an additive equivalence $\varphi:E.X\simeq E'.X$;
- an isomorphism $e:E'.B\cong f^{*}E.B$ in the over-category over $S'$, where $f^{*}E.B$ is the base change of $E.B$ along $f$;

such that the following three conditions hold.

1. The forward morphism of $e$ is a monoid homomorphism: `CategoryTheory.IsMonHom e.hom`.
2. For every $\chi:E.X$, there exists an $LB$-isomorphism
   

$$
w:\bigl((E.O(\chi)).L\bigr)\text{ pulled back along the composite }E'.B\to E.B
   \;\cong\;
   (E'.O(\varphi(\chi))).L,
$$

   and $w$ is generated: `w.IsGen`.
   The composite $E'.B\to E.B$ is the left morphism of $e$ followed by the first projection of the pullback defining the base change $f^{*}E.B$.
3. $E'$ is a datum for the base change $f^{*}G$ of $G$ along $f$: `SplitExt.IsGt E' ((Over.pullback f).obj G)`.

The only instance-implicit assumption in this proposition is `GrpObj G`; all the quantified variables $S,S',f,E,G$ and the existential witnesses $E',\varphi,e$, as well as the variable $\chi$ and witness $w$, are explicit.

---

## D2. `ReciprocityTheory.ChartRestriction.G.Out.CubePullSt`

This definition has no parameters. It defines a proposition, of type `Prop`, asserting the following cube-pullback statement.

For all schemes $S,S'$ in universe $0$, all group schemes $G$ over $S$ and $G'$ over $S'$, with instance assumptions, in order,

$$
\texttt{GrpObj }G,\quad \texttt{IsCommMonObj }G,\quad
\texttt{GrpObj }G',\quad \texttt{IsCommMonObj }G',
$$

and for every cube map $m:\texttt{CubeMap }G'\,G$, every rigid $LB$-object $L:\texttt{RigLB }G$, and every cubical structure $c:\texttt{CubicalStr }G\,L$, there exist:

- a proof $h_L$ that the underlying $LB$-object $L.L$, pulled back along $m.F$, is an $LB$, i.e. $h_L:(L.L.pull\ m.F).IsLB$;
- a proof $h_r$ that `m.rigPull L.L L.rig` is generated, i.e. $h_r:(m.rigPull\ L.L\ L.rig).IsGen$;

such that both of the following hold.

1. There exists a cubical structure
   

$$
c':\texttt{CubicalStr }G'\,(m.\texttt{rigLB }L\,h_L\,h_r)
$$

   such that `m.IsPullCubical c' c` holds.
2. If $L$ is symmetric, i.e. `RigLB.IsSymmetric L`, then the pulled-back rigid $LB$-object $m.\texttt{rigLB }L\,h_L\,h_r$ is symmetric.

The four square-bracketed assumptions are instance-implicit. The variables $S,S',G,G',m,L,c$, the existential proof witnesses $h_L,h_r$, and the inner witness $c'$ are explicit.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Out.Laws3`

This is a structure in `Prop` with no parameters. It has exactly two fields, in the following order:

1. `gtBaseChange : GtBaseChangeSt`, a proof of the proposition from D1;
2. `cubePull : CubePullSt`, a proof of the proposition from D2.

Thus a term of `Laws3` is precisely a pair consisting of a proof of `GtBaseChangeSt` and a proof of `CubePullSt`.
