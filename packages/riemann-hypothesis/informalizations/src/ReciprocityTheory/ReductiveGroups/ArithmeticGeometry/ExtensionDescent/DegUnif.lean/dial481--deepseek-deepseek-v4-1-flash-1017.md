---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/DegUnif.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.Oε", "ReciprocityTheory.ChartRestriction.G.Out.Oinvε"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "5d43f956a55f157e6610e7005f73765810c313996d048d8b47fa4b0f72c00b21", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 10, "undecided": 5, "verified": 2, "wrong": 3}
---

# Setting

The module is noncomputable. It works in the namespace `ReciprocityTheory.ChartRestriction.G.Out`, with `Semi` opened. The monoidal structure on slice categories `Over S` is the cartesian one. For a commutative ring $R$, we write $S_R=\operatorname{Spec}(R)$. For an ideal $I\subseteq R$ and $e\in\mathbb N$, write

$$
S_{I,e}=\operatorname{Spec}\bigl(R/I^{e+1}\bigr).
$$

The notation $B_e(X)=\operatorname{thickObj} R I e X$ denotes base change of an object $X$ over $S_R$ to $S_{I,e}$. The notation $eSec(G)$ denotes the unit/zero section of a group object $G$, $\eta[G]$ its unit morphism, $\mu[G]$ its multiplication, and $\iota[G]$ its inverse morphism.

In the first part, the ambient data are a type $R$ in `Type` with `CommRing R` and `IsDomain R`, and an ideal $I:\operatorname{Ideal}R$. All schemes $\operatorname{Spec} R$, $\operatorname{Spec}(R/I^{e+1})$, etc. lie in `Scheme.{0}`. In `DegPre`, there is also an ambient `D : DegPre R`; its underlying `PolAV` is denoted `D.P`, with underlying abelian scheme object `D.P.A`, line bundle `D.P.L`, finite free $\mathbb Z$-module `D.X`, and structural maps `D.c`, `D.psi`, `D.rig`, `D.cub`, `D.sym`.

In the second part, the ambient data are

$$
D:\operatorname{DegData}R I,\qquad
A:\operatorname{PolAV}\bigl(\operatorname{Spec}(\operatorname{FractionRing}R)\bigr),\qquad
G:\operatorname{Over}(\operatorname{Spec}R),
$$

with `GrpObj G` and `IsCommMonObj G`. The structure `GtCoord` lies in `Type`; `GtCoordIsGt` is a proposition; `UnifPre` lies in `Type 1`.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.Oφ`

For `{R : Type}` with `[CommRing R]` and `[IsDomain R]`, for an explicit `D : DegPre R`, an implicit `{T : Over (Spec R)}`, an explicit `p : T ⟶ D.P.A`, and an explicit `χ : D.X`, this defines a function

$$
O\varphi(D,p,\chi):\operatorname{Fin}4\to \bigl(T_{\mathrm{left}}\longrightarrow (D.P.A)_{\mathrm{left}}\bigr).
$$

It is the four-tuple of underlying scheme morphisms

$$
\bigl[
(\operatorname{padd} D.P.A\; p\; (\operatorname{toUnit}T\circ D.c\chi))_{\mathrm{left}},
\;
(\operatorname{toUnit}T\circ D.c\chi)_{\mathrm{left}},
\;
p_{\mathrm{left}},
\;
(\operatorname{toUnit}T\circ \eta[D.P.A])_{\mathrm{left}}
\bigr].
$$

Here $\operatorname{padd}$ is addition in the group object $D.P.A$, and $\operatorname{toUnit}T$ is the unique morphism from $T$ to the monoidal unit in `Over (Spec R)`.

---

## D2. `ReciprocityTheory.ChartRestriction.G.Out.DegPre.prBe`

For `{R : Type}` with `[CommRing R]` and `[IsDomain R]`, an explicit `I : Ideal R`, an explicit `D : DegPre R`, and an explicit `e : ℕ`, this defines a morphism in `Over (Spec R)`

$$
\operatorname{prBe}(I,D,e):
(\operatorname{Over.map}(\operatorname{thick}R I e)).\mathrm{obj}
\bigl(B_e(D.P.A)\bigr)\longrightarrow D.P.A.
$$

Its underlying scheme morphism is the first projection

$$
\operatorname{pullback.fst}(D.P.A.\mathrm{hom},\operatorname{thick}R I e),
$$

with the commutativity proof supplied by the pullback condition. In words, it is the natural projection from the pullback defining the thick base change back to $D.P.A$.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Out.Oε`

This defines

$$
O\varepsilon:\operatorname{Fin}4\to\mathbb Z
$$

by the four-tuple

$$
O\varepsilon=(1,-1,-1,1).
$$

---

## D4. `ReciprocityTheory.ChartRestriction.G.Out.Oinvε`

This defines

$$
O\mathrm{inv}\varepsilon:\operatorname{Fin}4\to\mathbb Z
$$

by the four-tuple

$$
O\mathrm{inv}\varepsilon=(-1,1,1,-1).
$$

---

## D5. `ReciprocityTheory.ChartRestriction.G.Out.fstG`

For `{R : Type}` with `[CommRing R]` and `[IsDomain R]`, an explicit `I : Ideal R`, an explicit `e : ℕ`, and an explicit `G : Over (Spec R)`, this defines a morphism in `Over (Spec R)`

$$
\operatorname{fstG}(I,e,G):
(\operatorname{Over.map}(\operatorname{thick}R I e)).\mathrm{obj}
\bigl(B_e(G)\bigr)\longrightarrow G.
$$

Its underlying scheme morphism is the first projection

$$
\operatorname{pullback.fst}(G.\mathrm{hom},\operatorname{thick}R I e),
$$

with the pullback commutativity proof.

---

## D6. `ReciprocityTheory.ChartRestriction.G.Out.charGen`

For an implicit `{S : Scheme.{0}}`, an explicit `X : Type` with `[AddCommGroup X]`, an explicit `G : Over S`, an implicit `{Z : Scheme.{0}}`, an explicit `L : LB Z`, and an explicit `χ : X`, this defines a generator

$$
\operatorname{charGen}(S,X,G,L,\chi)
:
LB.Gen\Bigl(
LB.LinComb\ L
\quad\text{on base }Y=(\operatorname{splitTorus}S X\otimes G)_{\mathrm{left}}
\quad\text{with index }K=\mathrm{PEmpty}
\quad\text{and maps/coefficients }PEmpty.elim,PEmpty.elim
\Bigr).
$$

Since the index type is empty, the generator has one section indexed by the unique function $PEmpty\to L.\iota$. Its value is obtained by pulling back the character unit

$$
\operatorname{charUnit}S X\chi\in \Gamma(\operatorname{splitTorus}S X,\top)^\times
$$

along the first projection

$$
(\operatorname{fst}(\operatorname{splitTorus}S X,G))_{\mathrm{left}},
$$

and then restricting to the top open set of $Y$. The parameters $Z$ and $L$ only determine the ambient line-bundle type; no chart index of $L$ is used.

---

## D7. `ReciprocityTheory.ChartRestriction.G.Out.GtCoord`

For `{R : Type}` with `[CommRing R]` and `[IsDomain R]`, an explicit `I : Ideal R`, an explicit `D : DegPre R`, an explicit `e : ℕ`, an explicit `G : Over (Spec R)`, and instance arguments `[GrpObj G]` and `[IsCommMonObj G]`, this is a structure in `Type` with the following fields, in order. Write $S_e=S_{I,e}$, $B_e(G)=\operatorname{thickObj}R I e G$, and $B_e(D.P.A)=\operatorname{thickObj}R I e D.P.A$.

1. `q`: a morphism in `Over S_e`
   

$$
q:B_e(G)\longrightarrow B_e(D.P.A).
$$

2. `q_hom`: `IsMonHom q`; the morphism $q$ is a monoid homomorphism.

3. `q_flat`: `Flat q.left`; the underlying scheme morphism $q_{\mathrm{left}}$ is flat.

4. `q_surj`: `Surjective q.left`; the underlying scheme morphism is surjective.

5. `q_affine`: `IsAffineHom q.left`; the underlying scheme morphism is affine.

6. `i`: a morphism
   

$$
i:\operatorname{splitTorus}(S_e,D.X)\longrightarrow B_e(G).
$$

7. `i_hom`: `IsMonHom i`.

8. `isKernel`: the square
   

$$
\begin{array}{ccc}
   \operatorname{splitTorus}(S_e,D.X) & \xrightarrow{i} & B_e(G)\\
   \downarrow{\operatorname{toUnit}} & & \downarrow{q}\\
   \mathbf 1 & \xrightarrow{\eta[B_e(D.P.A)]} & B_e(D.P.A)
   \end{array}
$$

   is a pullback. Thus $i$ is identified as the kernel of $q$ with respect to the zero section.

9. `t`: for every $\chi:D.X$, a generator
   

$$
t(\chi): LB.Gen\Bigl(
   LB.LinComb\ D.P.L\ \bigl(D.O\varphi(p,\chi)\bigr)\ O\mathrm{inv}\varepsilon
   \Bigr),
$$

   where
   

$$
p=(\operatorname{Over.map}(\operatorname{thick}R I e)).\mathrm{map}(q)\circ D.\operatorname{prBe}(I,e)
   :(\operatorname{Over.map}(\operatorname{thick}R I e)).\mathrm{obj}(B_e(G))\longrightarrow D.P.A.
$$

   The base scheme is the underlying scheme of $(\operatorname{Over.map}(\operatorname{thick}R I e)).\mathrm{obj}(B_e(G))$.

10. `t_gen`: for every $\chi:D.X$, $(t(\chi)).\mathrm{IsGen}$.

11. `t_mul`: for every $\chi,\chi':D.X$,
    

$$
LB.Gen.Corr\ D.P.L
    \Bigl(
      LB.mulGen\ D.P.L\ \bigl(t(\chi+\chi')\bigr)\ \bigl(\operatorname{pullGen}\ D.cub.t\ \text{along }h\bigr)
    \Bigr)
    \Bigl(
      LB.mulGen\ D.P.L\ \bigl(t(\chi)\bigr)\ \bigl(t(\chi')\bigr)
    \Bigr),
$$

    where
    

$$
h=
    \Bigl(
    \operatorname{lift}
      (\operatorname{toUnit}\circ D.c\chi)
      \bigl(
      \operatorname{lift}
        (\operatorname{toUnit}\circ D.c\chi')
        p
      \bigr)
    \Bigr)_{\mathrm{left}}
$$

    is the morphism from the base scheme to $(D.P.A\otimes D.P.A\otimes D.P.A)_{\mathrm{left}}$, and the pullback of $D.cub.t$ is along this $h$. The `Corr` relation uses the natural maps and coefficients of the displayed `LinComb`s.

12. `t_unit`: for every $\chi:D.X$,
    

$$
LB.Gen.Corr\ D.P.L
    \Bigl(
      \operatorname{pullGen}\ D.P.L\ (t(\chi))\ \bigl(eSec(B_e(G))\bigr)
    \Bigr)
    \Bigl(
      LB.oneGen\ D.P.L
    \Bigr).
$$

    Thus the pullback of $t(\chi)$ to the zero section is correlated with the trivial generator.

13. `t_weight`: for every $\chi:D.X$,
    

$$
LB.Gen.Corr\ D.P.L
    \Bigl(
      \operatorname{pullGen}\ D.P.L\ (t(\chi))\ \bigl(a\bigr)
    \Bigr)
    \Bigl(
      LB.mulGen\ D.P.L
      \bigl(\operatorname{charGen}D.X\,B_e(G)\,D.P.L\,\chi\bigr)
      \bigl(\operatorname{pullGen}\ D.P.L\ (t(\chi))\ \bigl(\operatorname{snd}(\operatorname{splitTorus}(S_e,D.X),B_e(G))\bigr)_{\mathrm{left}}\bigr)
    \Bigr),
$$

    where
    

$$
a=
    \Bigl(
    \operatorname{lift}
      \bigl(\operatorname{fst}(\operatorname{splitTorus}(S_e,D.X),B_e(G))\circ i\bigr)
      \bigl(\operatorname{snd}(\operatorname{splitTorus}(S_e,D.X),B_e(G))\bigr)
    \circ \mu[B_e(G)]
    \Bigr)_{\mathrm{left}}.
$$

    This expresses equivariance of $t(\chi)$ under the action of the split torus, with character $\operatorname{charGen}D.X\,B_e(G)\,D.P.L\,\chi$.

---

## D8. `ReciprocityTheory.ChartRestriction.G.Out.GtCoord.pG`

For `{R : Type}` with `[CommRing R]` and `[IsDomain R]`, implicit `{I : Ideal R}`, implicit `{D : DegPre R}`, implicit `{e : ℕ}`, implicit `{G : Over (Spec R)}`, instance arguments `[GrpObj G]` and `[IsCommMonObj G]`, and an explicit `g : GtCoord I D e G`, this abbreviation defines

$$
g.pG:
(\operatorname{Over.map}(\operatorname{thick}R I e)).\mathrm{obj}
\bigl(B_e(G)\bigr)\longrightarrow D.P.A.
$$

It is the composite

$$
(\operatorname{Over.map}(\operatorname{thick}R I e)).\mathrm{map}(g.q)
\circ D.\operatorname{prBe}(I,e).
$$

This is exactly the morphism $p$ used in the fields of `GtCoord`.

---

## D9. `ReciprocityTheory.ChartRestriction.G.Out.GtCoordIsGt`

For `{R : Type}` with `[CommRing R]` and `[IsDomain R]`, an explicit `I : Ideal R`, an explicit `D : DegPre R`, an explicit `e : ℕ`, an explicit `G : Over (Spec R)`, and instance arguments `[GrpObj G]` and `[IsCommMonObj G]`, this defines a proposition

$$
\operatorname{GtCoordIsGt}(I,D,e,G).
$$

It is the equivalence

$$
\operatorname{Nonempty}(\operatorname{GtCoord}I D e G)
\Longleftrightarrow
\exists
\begin{cases}
E:\operatorname{SplitExt}(S_{I,e}),\\
\beta:E.B\cong B_e(D.P.A)\ \text{in }\operatorname{Over}(S_{I,e}),\\
xe:D.X\simeq_+ E.X,
\end{cases}
$$

subject to the following three conditions.

1. `IsMonHom β.hom`: the underlying morphism of the isomorphism $\beta$ is a monoid homomorphism.

2. For every $\chi:D.X$, there exists
   

$$
w: LB.Iso\bigl((E.O(xe(\chi))).L,\;
   LB.LinComb\ D.P.L\ \bigl(\lambda k.\; p_\beta{}_{\mathrm{left}}\circ D.O\varphi(\operatorname{id}_{D.P.A},\chi)(k)\bigr)\ O\varepsilon
   \bigr)
$$

   such that $w.\mathrm{IsGen}$. Here
   

$$
p_\beta=
   (\operatorname{Over.map}(\operatorname{thick}R I e)).\mathrm{map}(\beta.\mathrm{hom})
   \circ D.\operatorname{prBe}(I,e),
$$

   and $k$ ranges over $\operatorname{Fin}4$.

3. $E.\mathrm{IsGt}\bigl(B_e(G)\bigr)$.

---

## D10. `ReciprocityTheory.ChartRestriction.G.Out.UnifPre`

For `{R : Type}` with `[CommRing R]` and `[IsDomain R]`, an explicit `I : Ideal R`, an explicit `D : DegData R I`, an explicit

$$
A:\operatorname{PolAV}\bigl(\operatorname{Spec}(\operatorname{FractionRing}R)\bigr),
$$

an explicit `G : Over (Spec R)`, and instance arguments `[GrpObj G]` and `[IsCommMonObj G]`, this is a structure in `Type 1` with the following fields, in order. Write $S_e=S_{I,e}$, $B_e(G)=\operatorname{thickObj}R I e G$, and $B_e(D.P.A)=\operatorname{thickObj}R I e D.\mathrm{toPre}.P.A$. Let

$$
p_e=(gt(e)).pG_{\mathrm{left}}:B_e(G)_{\mathrm{left}}\to D.\mathrm{toPre}.P.A_{\mathrm{left}},
$$

$$
f_e=(\operatorname{fstG}I e G)_{\mathrm{left}}:B_e(G)_{\mathrm{left}}\to G_{\mathrm{left}},
$$

and $w_e=w(e)$. Let `res` and `pullU` be the restriction and pullback maps on unit groups from the reference material.

1. `smooth`: `Smooth G.hom`; the structure morphism $G\to\operatorname{Spec}R$ is smooth.

2. `separated`: `IsSeparated G.hom`; the structure morphism is separated.

3. `gen`: an isomorphism
   

$$
(\operatorname{Over.pullback}(jK R)).\mathrm{obj}(G)\cong A.A
$$

   in `Over (Spec(FractionRing R))`.

4. `gen_hom`: `IsMonHom gen.hom`.

5. `LG`: `RigLB G`, a rigidified line bundle on $G$.

6. `cubG`: `CubicalStr G LG`, a cubical structure for $LG$.

7. `symG`: a generator
   

$$
symG: LB.Gen\Bigl(
   LB.LinComb\ LG.L\ \bigl[(\iota[G])_{\mathrm{left}},\operatorname{id}_{G_{\mathrm{left}}}\bigr]\ [1,-1]
   \Bigr).
$$

8. `symG_gen`: $symG.\mathrm{IsGen}$.

9. `symG_rig`:
   

$$
LB.Gen.Corr\ LG.L
   \Bigl(
   \operatorname{pullGen}\ LG.L\ symG\ (eSec(G))
   \Bigr)
   \Bigl(
   LB.oneGen\ LG.L
   \Bigr).
$$

10. `ext`: there exists
    

$$
w: LB.Iso\bigl(A.L.\operatorname{pull}(gen.\mathrm{hom}_{\mathrm{left}}),\;
    LG.L.\operatorname{pull}(\operatorname{pullback.fst}(G.\mathrm{hom},jK R))\bigr)
$$

    such that $w.\mathrm{IsGen}$. This identifies the generic fibre of $LG$ with $A.L$ via $gen$.

11. `gt`: for every $e:\mathbb N$, a term
    

$$
gt(e):\operatorname{GtCoord}I\,D.\mathrm{toPre}\,e\,G.
$$

12. `gt_q`: for every $e:\mathbb N$,
    

$$
\operatorname{thickMap}R I e G\circ (gt(e+1)).pG_{\mathrm{left}}
    =
    (gt(e)).pG_{\mathrm{left}}.
$$

13. `gt_t`: for every $e:\mathbb N$ and $\chi:D.\mathrm{toPre}.X$,
    

$$
LB.Gen.Corr\ D.\mathrm{toPre}.P.L
    \Bigl(
    \operatorname{pullGen}\ D.\mathrm{toPre}.P.L\ ((gt(e+1)).t(\chi))\ (\operatorname{thickMap}R I e G)
    \Bigr)
    \Bigl(
    (gt(e)).t(\chi)
    \Bigr).
$$

14. `w`: for every $e:\mathbb N$, an isomorphism
    

$$
w(e): LB.Iso\bigl(
    LG.L.\operatorname{pull}(f_e),\;
    D.\mathrm{toPre}.P.L.\operatorname{pull}(p_e)
    \bigr).
$$

15. `w_gen`: for every $e:\mathbb N$, $(w(e)).\mathrm{IsGen}$.

16. `w_rig`: for every $e:\mathbb N$, every pair
    

$$
p=(p_1,p_2):(\mathrm{PUnit}\to D.\mathrm{toPre}.P.L.\iota)\times(\mathrm{PUnit}\to LG.L.\iota),
$$

    every open $V$ of $S_e$, and every triple of inclusions
    

$$
h_1:V\le eSec(B_e(G))^{-1}\Bigl(
    (D.\mathrm{toPre}.P.L.\operatorname{pull}(p_e)).U(p_1)
    \cap
    (LG.L.\operatorname{pull}(f_e)).U(p_2)
    \Bigr),
$$

    

$$
h_2:V\le \operatorname{thick}R I e^{-1}\Bigl(
    (LG.L.\operatorname{pull}(eSec(G))).U(p_2)
    \Bigr),
$$

    

$$
h_3:V\le \operatorname{thick}R I e^{-1}\Bigl(
    (D.\mathrm{toPre}.P.L.\operatorname{pull}(eSec(D.\mathrm{toPre}.P.A))).U(p_1)
    \Bigr),
$$

    the following equality holds in $\Gamma(S_e,V)^\times$:
    

$$
\operatorname{res}_{h_1}\operatorname{pullU}\bigl(eSec(B_e(G)),(w_e).s(p)\bigr)
    \cdot
    \operatorname{res}_{h_2}\operatorname{pullU}\bigl(\operatorname{thick}R I e,LG.rig.s(p_2)\bigr)
    =
    \operatorname{res}_{h_3}\operatorname{pullU}\bigl(\operatorname{thick}R I e,D.\mathrm{toPre}.rig.s(p_1)\bigr).
$$

17. `w_even`: for every $e:\mathbb N$, every
    

$$
j_S:\operatorname{Fin}2\to LG.L.\iota,\qquad
    j_T:\operatorname{Fin}2\to D.\mathrm{toPre}.P.L.\iota,
$$

    assuming
    

$$
LB.Coh\ LG.L\ \bigl(f_e\circ [\iota[G]_{\mathrm{left}},\operatorname{id}_{G_{\mathrm{left}}}]\bigr)\ j_S
$$

    and
    

$$
LB.Coh\ D.\mathrm{toPre}.P.L\ \bigl(p_e\circ [\iota[D.\mathrm{toPre}.P.A]_{\mathrm{left}},\operatorname{id}_{D.\mathrm{toPre}.P.A_{\mathrm{left}}}]\bigr)\ j_T,
$$

    then for every open $V$ of $B_e(G)_{\mathrm{left}}$ and every quadruple of inclusions
    

$$
h_1:V\le p_e^{-1}\Bigl(
    \bigl(LB.LinComb\ D.\mathrm{toPre}.P.L\ [\iota[D.\mathrm{toPre}.P.A]_{\mathrm{left}},\operatorname{id}]\ [1,-1]\bigr).U(j_T)
    \Bigr),
$$

    

$$
h_2:V\le
    (D.\mathrm{toPre}.P.L.\operatorname{pull}(p_e)).U(\lambda *\,j_T(1))
    \cap
    (LG.L.\operatorname{pull}(f_e)).U(\lambda *\,j_S(1)),
$$

    

$$
h_3:V\le (\iota[B_e(G)])_{\mathrm{left}}^{-1}\Bigl(
    (D.\mathrm{toPre}.P.L.\operatorname{pull}(p_e)).U(\lambda *\,j_T(0))
    \cap
    (LG.L.\operatorname{pull}(f_e)).U(\lambda *\,j_S(0))
    \Bigr),
$$

    

$$
h_4:V\le f_e^{-1}\Bigl(
    \bigl(LB.LinComb\ LG.L\ [\iota[G]_{\mathrm{left}},\operatorname{id}]\ [1,-1]\bigr).U(j_S)
    \Bigr),
$$

    the following equality holds:
    

$$
\operatorname{res}_{h_1}\operatorname{pullU}\bigl(p_e,D.\mathrm{toPre}.sym.s(j_T)\bigr)
    \cdot
    \operatorname{res}_{h_2}\bigl((w_e).s((\lambda *\,j_T(1),\lambda *\,j_S(1)))\bigr)
    =
    \operatorname{res}_{h_3}\operatorname{pullU}\bigl((\iota[B_e(G)])_{\mathrm{left}},
    (w_e).s((\lambda *\,j_T(0),\lambda *\,j_S(0)))\bigr)
    \cdot
    \operatorname{res}_{h_4}\operatorname{pullU}\bigl(f_e,symG.s(j_S)\bigr).
$$

18. `w_cub`: for every $e:\mathbb N$, every $T:\operatorname{Over}(S_e)$, every
    

$$
x:\operatorname{Fin}3\to(T\longrightarrow B_e(G)),
$$

    every $j_L:\mathrm{thK}\to LG.L.\iota$, and every $j_M:\mathrm{thK}\to D.\mathrm{toPre}.P.L.\iota$, assuming
    

$$
LB.Coh\ LG.L\ \Bigl(
    \Phi_G(x)_{\mathrm{left}}\circ \operatorname{thφ}G(x_3^G)
    \Bigr)\ j_L
$$

    and
    

$$
LB.Coh\ D.\mathrm{toPre}.P.L\ \Bigl(
    \Phi_M(x)_{\mathrm{left}}\circ \operatorname{thφ}D.\mathrm{toPre}.P.A(x_3^{D.\mathrm{toPre}.P.A})
    \Bigr)\ j_M,
$$

    where
    

$$
\Phi_G(x)=\operatorname{lift}\bigl(
    (\operatorname{Over.map}\operatorname{thick}R I e).\mathrm{map}(x_0)\circ f_e,\,
    \operatorname{lift}\bigl(
    (\operatorname{Over.map}\operatorname{thick}R I e).\mathrm{map}(x_1)\circ f_e,\,
    (\operatorname{Over.map}\operatorname{thick}R I e).\mathrm{map}(x_2)\circ f_e
    \bigr)\bigr),
$$

    

$$
\Phi_M(x)=\operatorname{lift}\bigl(
    (\operatorname{Over.map}\operatorname{thick}R I e).\mathrm{map}(x_0)\circ p_e,\,
    \operatorname{lift}\bigl(
    (\operatorname{Over.map}\operatorname{thick}R I e).\mathrm{map}(x_1)\circ p_e,\,
    (\operatorname{Over.map}\operatorname{thick}R I e).\mathrm{map}(x_2)\circ p_e
    \bigr)\bigr),
$$

    then for every open $V$ of $T_{\mathrm{left}}$ and every triple of inclusions
    

$$
h_B:V\le \Phi_M(x)_{\mathrm{left}}^{-1}\Bigl(
    (\Theta(D.\mathrm{toPre}.P.A,D.\mathrm{toPre}.P.L)).U(j_M)
    \Bigr),
$$

    

$$
h_G:V\le \Phi_G(x)_{\mathrm{left}}^{-1}\Bigl(
    (\Theta(G,LG.L)).U(j_L)
    \Bigr),
$$

    

$$
h_w(k):V\le \bigl(\operatorname{psum}B_e(G)\,x\,k_{\mathrm{down}}\bigr)_{\mathrm{left}}^{-1}\Bigl(
    (D.\mathrm{toPre}.P.L.\operatorname{pull}(p_e)).U(\lambda *\,j_M(k))
    \cap
    (LG.L.\operatorname{pull}(f_e)).U(\lambda *\,j_L(k))
    \Bigr)
    \quad(k:\mathrm{thK}),
$$

    the following equality holds:
    

$$
\operatorname{res}_{h_B}\operatorname{pullU}\bigl(\Phi_M(x)_{\mathrm{left}},D.\mathrm{toPre}.cub.t.s(j_M)\bigr)
    =
    \prod_{k:\mathrm{thK}}
    \operatorname{res}_{h_w(k)}
    \operatorname{pullU}\bigl(
    (\operatorname{psum}B_e(G)\,x\,k_{\mathrm{down}})_{\mathrm{left}},
    (w_e).s((\lambda *\,j_M(k),\lambda *\,j_L(k)))
    \bigr)^{\operatorname{thε}(k)}
    \cdot
    \operatorname{res}_{h_G}\operatorname{pullU}\bigl(\Phi_G(x)_{\mathrm{left}},cubG.t.s(j_L)\bigr).
$$

19. `w_compat`: for every $e:\mathbb N$, every pair
    

$$
p=(p_1,p_2):(\mathrm{PUnit}\to D.\mathrm{toPre}.P.L.\iota)\times(\mathrm{PUnit}\to LG.L.\iota),
$$

    every open $V$ of $B_e(G)_{\mathrm{left}}$, and every pair of inclusions
    

$$
h_1:V\le \operatorname{thickMap}R I e G^{-1}\Bigl(
    (D.\mathrm{toPre}.P.L.\operatorname{pull}(p_{e+1})).U(p_1)
    \cap
    (LG.L.\operatorname{pull}(f_{e+1})).U(p_2)
    \Bigr),
$$

    

$$
h_2:V\le
    (D.\mathrm{toPre}.P.L.\operatorname{pull}(p_e)).U(p_1)
    \cap
    (LG.L.\operatorname{pull}(f_e)).U(p_2),
$$

    the following equality holds:
    

$$
\operatorname{res}_{h_1}\operatorname{pullU}\bigl(\operatorname{thickMap}R I e G,(w_{e+1}).s(p)\bigr)
    =
    \operatorname{res}_{h_2}\bigl((w_e).s(p)\bigr).
$$
