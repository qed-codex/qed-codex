---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/SemiabelianSchemes/AbelianSchemeQuotients/QSurjective.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.basis", "ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.ChartIdx", "ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.chart", "ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.chart_le"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "b3c3bbfb2d58fef19060deca6e41b6e84ca7945a6a3f97571a814818973847f7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 8, "undecided": 0, "verified": 4, "wrong": 4}
---

# Setting

The module works with a fixed universe `u`. All schemes are in `Scheme.{u}`. It operates inside the namespace `ReciprocityTheory.ChartRestriction.G.Semi`, with the first four and the last three declarations additionally inside the nested namespace `SplitExt`. The whole section is noncomputable. The module opens `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `AlgebraicGeometry`, and `TopologicalSpace`, and opens the scope `CategoryTheory.Obj`. It also makes the fields `SplitExt.free` and `SplitExt.finite` local typeclass instances.

For D1–D4, `S : Scheme.{u}` is an implicit ambient scheme and `E : SplitExt S` is an explicit split extension. The type `E.X` carried by `SplitExt` is a `Type u` additive commutative group with free and finite `ℤ`-module structure. The type `ChartIdx` is explicitly a `Type u`.

We write `Γ(X,U)` for sections of a scheme `X` over an open `U`, and `Γ(X,U)^×` for the units of that section ring. For a scheme morphism `f` and open `U`, `f^{-1}U` denotes the preimage open. In the category `Over S`, `𝟙` denotes the terminal object, `⊗` the product, `μ[G]` the multiplication morphism of a group object `G`, `η` the unit morphism, and `eSec G` the identity section. The maps `res` and `pullU` from the reference material are restriction and pullback maps on unit sections.

## D1. `ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.basis`

This is a noncomputable abbreviation. For implicit `S : Scheme.{u}` and explicit `E : SplitExt S`, it has type

$$
\operatorname{Module.Basis}(\operatorname{Module.Free.ChooseBasisIndex}\ \mathbb Z\ E.X,\ \mathbb Z,\ E.X).
$$

It is defined to be the chosen `ℤ`-basis `Module.Free.chooseBasis ℤ E.X` of `E.X`. It uses the local free-module instance from `SplitExt`.

## D2. `ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.ChartIdx`

This is an abbreviation. For implicit `S` and explicit `E : SplitExt S`, it is a type in `Type u`, defined as

$$
\prod_{k : \operatorname{Module.Free.ChooseBasisIndex}\ \mathbb Z\ E.X}
(E.O(E.basis(k))).L.\iota .
$$

Thus an element `j` of `ChartIdx` assigns to every basis index `k` an index `j(k)` in the index type of the `LB` structure attached to `E.O(E.basis(k))`.

## D3. `ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.chart`

For implicit `S`, explicit `E : SplitExt S`, and explicit `j : E.ChartIdx`, this is a definition producing an open subset of `E.B.left`:

$$
E.chart(j)
=
\bigsqcap_{k : \operatorname{Module.Free.ChooseBasisIndex}\ \mathbb Z\ E.X}
(E.O(E.basis(k))).L.U(j(k)).
$$

Here the infimum is taken in the complete lattice of opens of `E.B.left`.

## D4. `ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.chart_le`

This is a theorem. For implicit `S`, explicit `E : SplitExt S`, explicit `j : E.ChartIdx`, and explicit

$$
k : \operatorname{Module.Free.ChooseBasisIndex}\ \mathbb Z\ E.X,
$$

it states

$$
E.chart(j) \le (E.O(E.basis(k))).L.U(j(k)).
$$

The proof is the universal property of the infimum: `E.chart(j)` is the infimum of the family of opens $k \mapsto (E.O(E.basis(k))).L.U(j(k))$, so it is below each member of the family. The proof uses `iInf_le` applied to this family at the index `k`.

## D5. `ReciprocityTheory.ChartRestriction.G.Semi.charUnit`

This is a noncomputable definition. Its explicit parameters are a scheme `S : Scheme.{u}`, a type `X : Type u`, an implicit instance `[AddCommGroup X]`, and an explicit element `χ : X`. It returns a unit of global sections:

$$
\operatorname{charUnit}(S,X,\chi)
:
\Gamma((\operatorname{splitTorus} S X).left,\top)^\times .
$$

The construction is as follows. Let

$$
f : (\operatorname{splitTorus} S X).left \longrightarrow
\operatorname{Spec}(\operatorname{torusRing} \mathbb Z_U X)
$$

be the first projection from the base change defining `splitTorus S X`. Start with the unit of the ring

$$
\operatorname{torusRing} \mathbb Z_U X
=
\operatorname{AddMonoidAlgebra} \mathbb Z_U X
$$

given by the monomial unit at `χ`: take the unit associated with `Multiplicative.ofAdd χ`, apply the monoid map `AddMonoidAlgebra.of` to obtain a unit of the additive monoid algebra, then apply the inverse of the canonical section isomorphism

$$
\Gamma(\operatorname{Spec}(\operatorname{torusRing} \mathbb Z_U X),\top)
\cong
\operatorname{torusRing} \mathbb Z_U X
$$

to get a unit of sections over `Spec(torusRing Z_U X)` on the top open. Pull this unit back along `f` to a unit on `f^{-1}(\top)`, and restrict it to the top open of `(splitTorus S X).left`. Since `f^{-1}(\top)` is top, this yields the stated global unit.

## D6. `ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.GtDatum`

This is a structure. Its parameters are: implicit `S : Scheme.{u}`, explicit `E : SplitExt S`, explicit `G : Over S`, and implicit `[GrpObj G]`. It is a data-carrying structure, not a proposition. Its fields, in order, are as follows.

1. `q`: a morphism $q : G \to E.B$ in `Over S`.

2. `i`: a morphism $i : \operatorname{splitTorus} S E.X \to G$ in `Over S`.

3. `q_hom`: the assertion that `q` is a monoid homomorphism.

4. `i_hom`: the assertion that `i` is a monoid homomorphism.

5. `q_flat`: the assertion that the underlying scheme morphism `q.left` is flat.

6. `q_surjective`: the assertion that `q.left` is surjective.

7. `q_affine`: the assertion that `q.left` is an affine morphism.

8. `isKernel`: the assertion that the square
   

$$
\begin{array}{ccc}
   \operatorname{splitTorus} S E.X & \xrightarrow{i} & G \\
   \downarrow {\scriptstyle \operatorname{toUnit}} & & \downarrow {\scriptstyle q} \\
   \mathbf 1 & \xrightarrow{\eta} & E.B
   \end{array}
$$

   is a pullback square, where `toUnit` is the unique morphism to the terminal object and `η` is the unit morphism of the group object `E.B`.

9. `u`: for every explicit $j : E.ChartIdx$ and every explicit basis index
   

$$
k : \operatorname{Module.Free.ChooseBasisIndex}\ \mathbb Z\ E.X,
$$

   a unit
   

$$
u_{j,k} \in \Gamma(G.left,\ q.left^{-1}(E.chart(j)))^\times .
$$

10. `coord`: for every $j : E.ChartIdx$, every open $V$ of `E.B.left`, every explicit proof `hV` that $V$ is affine open, and every explicit inclusion $h : V \le E.chart(j)$, the following ring homomorphism is bijective:
   

$$
\operatorname{AddMonoidAlgebra}_{\Gamma(E.B.left,V)}(E.X)
   \longrightarrow
   \Gamma(G.left,\ q.left^{-1}(V)).
$$

   It is the ring hom determined by the coefficient map
   

$$
q.left.app(V) : \Gamma(E.B.left,V) \to \Gamma(G.left,\ q.left^{-1}(V))
$$

   and the monomial map sending each basis element $k$ to the section underlying
   

$$
\operatorname{res}_{q^{-1}(V)\le q^{-1}(E.chart(j))}(u_{j,k}).
$$

   More precisely, the monomial map is built from the chosen `ℤ`-basis of `E.X`, using `E.basis.constr ℤ` with values `Additive.ofMul` of the restricted units, then converted through `AddMonoidHom.toMultiplicativeLeft` and `Units.coeHom`. The final commutativity condition in `AddMonoidAlgebra.liftNCRingHom` is the trivial one because the section ring is commutative.

11. `trans`: for every $j,j' : E.ChartIdx$ and every basis index $k$, the following equality holds in
   

$$
\Gamma(G.left,\ q.left^{-1}(E.chart(j)\cap E.chart(j')))^\times .
$$

   Write
   

$$
L_k = (E.O(E.basis(k))).L,\qquad
   U_{k,i}=L_k.U(i),\qquad
   g_k(i,i')=L_k.g(i,i').
$$

   Then
   

$$
\operatorname{res}_{q^{-1}(V_j\cap V_{j'})\le q^{-1}(V_{j'})}(u_{j',k})
   =
   \operatorname{pullU}_{q}\left(
   \operatorname{res}_{V_j\cap V_{j'}\le U_{k,j(k)}\cap U_{k,j'(k)}}
   (g_k(j(k),j'(k)))
   \right)
   \cdot
   \operatorname{res}_{q^{-1}(V_j\cap V_{j'})\le q^{-1}(V_j)}(u_{j,k}),
$$

   where $V_j=E.chart(j)$. The inclusion
   

$$
V_j\cap V_{j'} \le U_{k,j(k)}\cap U_{k,j'(k)}
$$

   is obtained from `chart_le`.

12. `act_le`: for every $j : E.ChartIdx$, let
   

$$
\operatorname{act}_j
   =
   \left(
   \operatorname{lift}(\operatorname{fst}\circ i,\operatorname{snd})
   \circ \mu[G]
   \right)
   : (\operatorname{splitTorus} S E.X)\otimes G \to G.
$$

   Then the open inequality
   

$$
\operatorname{snd}^{-1}\bigl(q^{-1}(E.chart(j))\bigr)
   \le
   \operatorname{act}_j^{-1}\bigl(q^{-1}(E.chart(j))\bigr)
$$

   holds in the underlying scheme of $(\operatorname{splitTorus} S E.X)\otimes G$.

13. `equiv`: for every $j : E.ChartIdx$ and every basis index $k$, the following equality holds in
   

$$
\Gamma\left(
   ((\operatorname{splitTorus} S E.X)\otimes G).left,\ 
   \operatorname{snd}^{-1}(q^{-1}(E.chart(j)))
   \right)^\times .
$$

   Using the notation of the previous field,
   

$$
\operatorname{res}_{\operatorname{snd}^{-1}(q^{-1}V_j)\le \operatorname{act}_j^{-1}(q^{-1}V_j)}
   \left(
   \operatorname{pullU}_{\operatorname{act}_j}(u_{j,k})
   \right)
   =
   \operatorname{res}_{\operatorname{snd}^{-1}(q^{-1}V_j)\le \operatorname{fst}^{-1}(\top)}
   \left(
   \operatorname{pullU}_{\operatorname{fst}}
   (\operatorname{charUnit}(S,E.X,E.basis(k)))
   \right)
   \cdot
   \operatorname{pullU}_{\operatorname{snd}}(u_{j,k}).
$$

   The restriction in the first factor on the right is the trivial one into `fst^{-1}(⊤)`.

14. `unit_norm`: for every $j : E.ChartIdx$ and every basis index $k$, put
   

$$
O_{j,k}
   =
   \operatorname{eSec}(G)^{-1}\bigl(q^{-1}(E.chart(j))\bigr)
   \cap
   \bigl((E.O(E.basis(k))).L.\operatorname{pull}(\operatorname{eSec}(E.B))\bigr).U
   (\lambda \star \mapsto j(k)).
$$

   Here the index of the pulled `LB` is the one-point type. Then the following equality holds in
   

$$
\Gamma((\mathbf 1_{Over S}).left,\ O_{j,k})^\times :
$$

   

$$
\operatorname{res}_{O_{j,k}\le \operatorname{eSec}(G)^{-1}(q^{-1}V_j)}
   \left(
   \operatorname{pullU}_{\operatorname{eSec}(G)}(u_{j,k})
   \right)
   \cdot
   \operatorname{res}_{O_{j,k}\le
   ((E.O(E.basis(k))).L.\operatorname{pull}(\operatorname{eSec}(E.B))).U(\lambda\star\mapsto j(k))}
   \left(
   (E.O(E.basis(k))).rig.s(\lambda\star\mapsto j(k))
   \right)
   =
   1.
$$

## D7. `ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.IsGt`

This is a definition. For implicit `S : Scheme.{u}`, explicit `E : SplitExt S`, explicit `G : Over S`, and implicit `[GrpObj G]`, it is the proposition

$$
E.IsGt(G) = \operatorname{Nonempty}(E.GtDatum(G)).
$$

Thus it asserts that there exists a `GtDatum` for the pair `(E,G)`.

## D8. `ReciprocityTheory.ChartRestriction.G.Semi.SplitExt.GtDatum.weight`

This is a noncomputable definition. Its parameters are implicit `S : Scheme.{u}`, implicit `E : SplitExt S`, implicit `G : Over S`, implicit `[GrpObj G]`, and explicit

$$
D : E.GtDatum(G),\quad
j : E.ChartIdx,\quad
V : E.B.left.Opens,\quad
hV : \operatorname{IsAffineOpen}(V),\quad
h : V \le E.chart(j),\quad
\chi : E.X,\quad
s : \Gamma(G.left,\ D.q.left^{-1}(V)).
$$

It returns a section

$$
D.weight(j,V,hV,h,\chi,s) \in \Gamma(E.B.left,V).
$$

The definition is: apply the inverse of the bijection given by the field `D.coord(j,V,hV,h)` to the section `s`, obtaining an element of the additive monoid algebra

$$
\operatorname{AddMonoidAlgebra}_{\Gamma(E.B.left,V)}(E.X),
$$

and then take the coefficient of that element at `χ`.
