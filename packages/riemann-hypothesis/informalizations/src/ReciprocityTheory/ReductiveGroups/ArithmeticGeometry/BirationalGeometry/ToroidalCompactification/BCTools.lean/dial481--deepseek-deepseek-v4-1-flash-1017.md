---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/BCTools.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkPullExistsSt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.PolOActPullSt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback.congr", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.isGrpPullback_of_iso", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.grpPullback_iso", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.toStk", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.top_le_iff_mem"]
author: "dial481"
writer: "deepseek/deepseek-v4.1-flash-1017"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "52fa46e219994bae7fbdd9fb799f542ca0402146e19e32c493e26ab45bb8ffa7", "reformalizer": "deepseek/deepseek-v4.1-flash-1017", "total": 18, "undecided": 1, "verified": 7, "wrong": 10}
---

# Setting

This is a noncomputable module in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. It opens the namespaces `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, and `ReciprocityTheory.ChartRestriction.G.Semi`, and uses the scoped notation `CategoryTheory.Obj`.

Throughout the module, schemes explicitly written as `Scheme.{0}` lie in the smallest scheme universe. Several declarations use fields, rings, or index types as ordinary types; when a type is used through `Sp`, `Scheme.{0}`, or a `Scheme.{0}` morphism, it is forced into that same smallest universe. The reference names `LB`, `LB.Gen`, `LB.LinComb`, `LB.wchart`, `ChartPull`, `gm`, `gw`, `PMaps`, `Tri`, `GenRel`, `valF`, `Out.DegPre`, `Out.QkPt`, `Out.IsPullGtF`, `Out.PolAV`, `Out.PolAV.OAct`, etc. retain their meanings from the reference material.

The module has three main variable contexts:

- a group context with schemes `S S' : Scheme.{0}` and group objects over them;
- an isomorphism context with schemes `X Y Y' : Scheme.{0}` and line bundles on them;
- a field context with a field `F` and a scheme `X : Scheme.{0}`.

---

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkPullExistsSt`

This defines the proposition `QkPullExistsSt`.

It states: for all commutative rings `R` and `R'` which are domains, for every ring homomorphism `φ : R →+* R'`, for every `D : Out.DegPre R` and `D' : Out.DegPre R'`, and for every `hD : Out.IsPullDeg φ D D'`, the following holds.

Let `F` be a field equipped with algebra structures over `FractionRing R` and over `FractionRing R'`, compatible along `φ`; explicitly, for every `r : R`,

$$
\operatorname{algebraMap}_{(\operatorname{Frac} R),F}(\operatorname{algebraMap}_{R,\operatorname{Frac}R}(r))
=
\operatorname{algebraMap}_{(\operatorname{Frac} R'),F}(\operatorname{algebraMap}_{R',\operatorname{Frac}R'}(\varphi(r))).
$$

Then for every natural number `k` and every `p' : Out.QkPt D' F k`, there exists `p : Out.QkPt D F k` such that

$$
p'.y = hD.xe^{\mathrm{symm}}(p.y)
$$

and

$$
Out.IsPullGtF\ \varphi\ hD\ F\ p.g\ p'.g.
$$

Here `hD.xe` is the additive equivalence `D'.X ≃+ D.X` supplied by `IsPullDeg`.

---

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PolOActPullSt`

This defines the proposition `PolOActPullSt`.

It states: for all schemes `S S' : Scheme.{0}`, every morphism `f : S' ⟶ S`, every polarized abelian variety `P : Out.PolAV S` and `P' : Out.PolAV S'`, and every morphism

$$
g : P'.A.left \longrightarrow P.A.left,
$$

if `g` realizes `P'.A` as a group pullback of `P.A` along `f`, i.e.

$$
IsGrpPullback\ P'.A\ P.A\ f\ g,
$$

and if

$$
LBIso\ (P.L.pull\ g)\ P'.L,
$$

then for every commutative ring `O` with a star-ring structure and every `O`-action

$$
o : P.OAct\ O,
$$

there exists an `O`-action

$$
o' : P'.OAct\ O
$$

such that for every `a : O`,

$$
(o'.act\ a).left \circ g = g \circ (o.act\ a).left.
$$

The equality is between underlying scheme morphisms from `P'.A.left` to `P.A.left`.

---

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsGrpPullback.congr`

Let `S S' : Scheme.{0}`, let `G : Over S` and `G' : Over S'` be group objects, let `f f' : S' ⟶ S`, and let `φ φ' : G'.left ⟶ G.left`. Suppose

$$
h : IsGrpPullback\ G'\ G\ f\ \varphi.
$$

If `e : f = f'` and `e' : φ = φ'`, then

$$
IsGrpPullback\ G'\ G\ f'\ \varphi'.
$$

The proof is by substituting the two equalities into `h`.

---

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.isGrpPullback_of_iso`

Let `G₁ G₂ : Over S` be group objects, and let `e : G₁ ≅ G₂` be an isomorphism of over-objects. Assume the underlying morphism `e.hom` is a monoid homomorphism. Then

$$
IsGrpPullback\ G_1\ G_2\ (\mathrm{id}_S)\ e.hom.left.
$$

For the proof, first `e.hom.left` is shown to be an isomorphism with inverse `e.inv.left`. Hence the square with base map `id_S` is a pullback square, using `IsPullback.of_horiz_isIso`. For the multiplicative part of the group-pullback condition, one uses that `e.hom` is a monoid homomorphism to get

$$
(x*y) \circ e.hom = (x\circ e.hom)*(y\circ e.hom),
$$

and then applies the cancellation lemma `mul_left_congr` with the identity equality on the base to obtain the required equality of left components.

---

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.grpPullback_iso`

Let `G : Over S` and `G₁ G₂ : Over S'` be group objects, let `f : S' ⟶ S`, and let

$$
\varphi_1 : G_1.left \longrightarrow G.left,\qquad
\varphi_2 : G_2.left \longrightarrow G.left.
$$

If

$$
h_1 : IsGrpPullback\ G_1\ G\ f\ \varphi_1,\qquad
h_2 : IsGrpPullback\ G_2\ G\ f\ \varphi_2,
$$

then there exists an isomorphism

$$
e : G_1 \cong G_2
$$

such that `e.hom` is a monoid homomorphism and

$$
e.hom.left \circ \varphi_2 = \varphi_1.
$$

The proof constructs `e` from the two pullback squares: the underlying left isomorphism is the canonical isomorphism between two pullbacks, and the base component is the corresponding equality of structure morphisms. The equality `e.hom.left ≫ φ₂ = φ₁` is the canonical comparison of the first projections. To prove that `e.hom` is monoidal, one verifies the multiplication compatibility

$$
(x*y)\circ e.hom = (x\circ e.hom)*(y\circ e.hom)
$$

for all objects `T` over `S'` and all `x,y : T ⟶ G₁`. This is checked after applying the pullback universal property from `h₂`, using the multiplicative condition from `h₁`. The unit compatibility follows by applying the multiplication compatibility to the identity and cancelling; the multiplication compatibility for arbitrary elements is then checked on `G₁ ⊗ G₁` using the two projections and the identity `lift(fst,snd) = id`.

---

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullSame`

Let `X Y Y' : Scheme.{0}`, let `L : LB X`, let `K` be a finite type, let

$$
\varphi' : K \to (Y' \longrightarrow X),\qquad
\varphi : K \to (Y \longrightarrow X),\qquad
\varepsilon : K \to \mathbb Z,
$$

let `h : Y' ⟶ Y`, and let

$$
hc : \forall k,\ \varphi'_k = h \circ \varphi_k.
$$

The definition constructs a `ChartPull`

$$
ChartPull\ (LB.LinComb\ L\ \varphi'\ \varepsilon)\ (LB.LinComb\ L\ \varphi\ \varepsilon)\ h.
$$

Its fields are as follows.

- The index map sends an index `j : K → L.ι` to the same index `j`.
- For every `j : K → L.ι`,
  

$$
LB.wchart\ L\ \varphi'\ j \le h^{-1}(LB.wchart\ L\ \varphi\ j).
$$

- For every point `y : Y'` and indices `j j' : K → L.ι`, if
  

$$
y \in LB.wchart\ L\ \varphi'\ j,\qquad
  y \in LB.wchart\ L\ \varphi'\ j',
$$

  then
  

$$
\operatorname{gm}(\mathrm{id}_{Y'},y,
    LB.wchart\ L\ \varphi'\ j \cap LB.wchart\ L\ \varphi'\ j',
    (LB.LinComb\ L\ \varphi'\ \varepsilon).g\ j\ j')
  =
  \operatorname{gm}(h,y,
    LB.wchart\ L\ \varphi\ j \cap LB.wchart\ L\ \varphi\ j',
    (LB.LinComb\ L\ \varphi\ \varepsilon).g\ j\ j').
$$

The proof of the transition equality uses `gm_linComb` for the two linear combinations and compares the resulting products term by term using `hc`.

---

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullId`

Let `X : Scheme.{0}` and `L : LB X`. This defines a chart pull

$$
ChartPull\ L\ L\ (\mathrm{id}_X).
$$

Its fields are:

- the index map is the identity on `L.ι`;
- for every `i : L.ι`, the inequality `L.U i ≤ id_X^{-1}(L.U i)` is the tautological inclusion;
- for every point and every pair of indices, the required equality of `gm` values is reflexivity.

---

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.chartPullUnpull`

Let `X : Scheme.{0}`, let `L : LB X`, let `F : X ⟶ X`, and let `e : F = id_X`. This defines a chart pull

$$
ChartPull\ L\ (L.pull\ F)\ (\mathrm{id}_X).
$$

Its fields are:

- the index map sends `i : L.ι` to the constant function `PUnit → L.ι` with value `i`;
- for `i : L.ι` and `y : X`, if `y ∈ L.U i`, then after substituting `e` and using `mem_pull`, one gets
  

$$
y \in (\mathrm{id}_X)^{-1}\bigl((L.pull\ F).U(\mathrm{const}\ i)\bigr);
$$

- for a point `y` and indices `i,j : L.ι` with `y ∈ L.U i` and `y ∈ L.U j`, the required transition equality is
  

$$
\operatorname{gm}(\mathrm{id}_X,y,L.U i \cap L.U j,L.g\ i\ j)
  =
  \operatorname{gm}(\mathrm{id}_X,y,
    (L.pull\ F).U(\mathrm{const}\ i)\cap (L.pull\ F).U(\mathrm{const}\ j),
    (L.pull\ F).g(\mathrm{const}\ i)(\mathrm{const}\ j)).
$$

  After substituting `e`, this follows from `gm_pull_g` for `L`, with `F = id_X`, together with identity composition.

---

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.pull_isLB`

Let `X Y : Scheme.{0}`, let `L : LB X`, assume `hL : L.IsLB`, and let `F : Y ⟶ X`. Then

$$
(L.pull\ F).IsLB.
$$

The proof checks the three fields of `IsLB`.

- Cover: for `y : Y`, choose a chart `i` of `L` with `F y ∈ L.U i` using `exists_chart hL`; then `y` lies in the pulled chart indexed by the constant index `i`, by `mem_pull`.
- Self-inverse: for a constant index `J`, use `unit_ext`. At a point `y` in the chart, rewrite the restriction of the section using `gm_res`, rewrite the pulled transition function using `gm_pull_g`, and then apply `gm_self hL`.
- Cocycle: for three constant indices, again use `unit_ext`, distribute restrictions with `map_mul`, rewrite the three pulled transition functions by `gm_pull_g`, and then apply `gm_cocycle hL`.

---

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.LBIso.symm`

Let `X : Scheme.{0}`, let `A B : LB X`, and suppose

$$
H : LBIso\ A\ B.
$$

Then

$$
LBIso\ B\ A.
$$

From `H` one obtains an isomorphism `w : LB.Iso A B` whose section `w.s` is a generator. The inverse relation is constructed as follows. For an index `p` of `B` paired with an index of `A`, set

$$
w'_{\,p}
=
\left(
\operatorname{res}_{\,A.U p_1\cap B.U p_2 \le B.U p_2\cap A.U p_1}
\bigl(w.s_{(p_2,p_1)}\bigr)
\right)^{-1}.
$$

One then verifies the generator condition for `w'`. For each pair of indices, the generator condition for `w` at the swapped indices gives an identity expressing `w.s` in terms of the transition functions of `A` and `B`. Applying restrictions, taking inverses, and using elementary group identities gives the required generator condition for `w'`. This proves `LBIso B A`.

---

## D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.LBIso.trans`

Let `X : Scheme.{0}`, let `A B C : LB X`, assume

$$
hA : A.IsLB,\qquad hB : B.IsLB,\qquad hC : C.IsLB,
$$

and suppose

$$
H : LBIso\ A\ B,\qquad H' : LBIso\ B\ C.
$$

Then

$$
LBIso\ A\ C.
$$

The proof first transports the two given isomorphisms along identity chart pulls. From `H`, using `chartPullId A` and `chartPullPull B` at the identity, one obtains a generator from `A` to `B.pull(id)`. From `H'`, using `chartPullId B` and `chartPullPull C` at the identity, one obtains a generator from `B` to `C.pull(id)`. The composition theorem `exists_comp` then produces a comparison `w''` together with a `Tri` relation, using `hB`, `hC`, and `hA`. The associated generator condition is obtained from `Tri.pgen_comp`. Finally, `chartPullUnpull` at the identity converts the resulting generator to `C.pull(id)` into one to `C`, yielding `LBIso A C`.

---

## D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_corr`

Let `X Y : Scheme.{0}`, let `L : LB X`, let

$$
\varphi,\varphi' : PUnit \to (Y \longrightarrow X),
\qquad
\varepsilon,\varepsilon' : PUnit \to \mathbb Z,
$$

let

$$
t : LB.Gen\ (LB.LinComb\ L\ \varphi\ \varepsilon),\qquad
t' : LB.Gen\ (LB.LinComb\ L\ \varphi'\ \varepsilon'),
$$

and suppose

$$
h : LB.Gen.Corr\ L\ \varphi\ \varepsilon\ \varphi'\ \varepsilon'\ t\ t'.
$$

Let `Z : Scheme.{0}`, `r : Z ⟶ Y`, `z : Z`, and `j : L.ι`. If

$$
r z \in LB.wchart\ L\ \varphi\ (\mathrm{const}\ j)
$$

and

$$
r z \in LB.wchart\ L\ \varphi'\ (\mathrm{const}\ j),
$$

then

$$
\operatorname{gm}(r,z,LB.wchart\ L\ \varphi\ (\mathrm{const}\ j),t.s_{\mathrm{const}\ j})
=
\operatorname{gm}(r,z,LB.wchart\ L\ \varphi'\ (\mathrm{const}\ j),t'.s_{\mathrm{const}\ j}).
$$

The proof applies the correlation `h` to the two constant index functions with value `j`. The coherence conditions are automatic because the index type is `PUnit`. This gives equality of the two restricted sections on the intersection of the two charts. Restriction compatibility of `gm` then shows that the `gm` value on the first chart equals the `gm` value on the intersection, and likewise for the second chart, proving the stated equality.

---

## D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.gm_pullGen`

Let `X Y : Scheme.{0}`, let `L : LB X`, let `K` be a finite type, let

$$
\varphi : K \to (Y \longrightarrow X),\qquad
\varepsilon : K \to \mathbb Z,
$$

let

$$
t : LB.Gen\ (LB.LinComb\ L\ \varphi\ \varepsilon),
$$

let `Z Z' : Scheme.{0}`, let `h : Z ⟶ Y`, `r : Z' ⟶ Z`, `z : Z'`, and `j : K → L.ι`. Suppose

$$
r z \in LB.wchart\ L\ (\lambda k,\ h\circ \varphi_k)\ j.
$$

Then

$$
\operatorname{gm}\bigl(
  r,z,
  LB.wchart\ L\ (\lambda k,\ h\circ \varphi_k)\ j,
  (LB.pullGen\ L\ \varphi\ \varepsilon\ t\ h).s_j
\bigr)
=
\operatorname{gm}\bigl(
  r\circ h,z,
  LB.wchart\ L\ \varphi\ j,
  t.s_j
\bigr).
$$

The proof unfolds the definition of `pullGen`, whose section is a restriction of `t.s_j` through `h`. The membership hypothesis implies that `h(r z)` lies in the chart `LB.wchart L φ j`. The equality is then checked in the stalk by unfolding `gm`, using the naturality of the morphisms of structure sheaves and the compatibility of germs with restriction.

---

## D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.toStk`

Let `F` be a field and let `z : Sp F`. This defines a ring homomorphism

$$
\operatorname{toStk}_z : F \longrightarrow (Sp F).\mathrm{presheaf.stalk}_z.
$$

It is the composite of the inverse of the canonical isomorphism between global sections of `Sp F` and `F`, followed by the germ map at `z` on the top open of `Sp F`.

---

## D15. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.top_le_iff_mem`

Let `F` be a field, `X : Scheme.{0}`, `x : Sp F ⟶ X`, `U : X.Opens`, and `z : Sp F`. Then

$$
\top \le x^{-1}U
\quad\Longleftrightarrow\quad
x(z) \in U.
$$

For the forward implication, apply the inclusion on the top open to the point `z`. For the reverse implication, use that `Sp F`, the spectrum of a field, has a unique point: every point `w` of `Sp F` equals `z`, so if `x(z) ∈ U`, then also `x(w) ∈ U`. Thus the whole top open is contained in `x^{-1}U`.

---

## D16. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.toStk_valF`

Let `F` be a field, `X : Scheme.{0}`, `x : Sp F ⟶ X`, `U : X.Opens`, `z : Sp F`, and suppose `h : x(z) ∈ U`. Let `a` be a unit of the sections `Γ(X,U)`. Then

$$
\operatorname{toStk}_z\bigl(\operatorname{valF}(x,U,a.val)\bigr)
=
(\operatorname{gm}(x,z,U,a)).val
$$

as elements of the stalk at `z`.

The proof uses `top_le_iff_mem` to convert `h` into `⊤ ≤ x^{-1}U`. It unfolds `valF` and `gm`, using the positive membership condition. The inverse-after-forward cancellation of the canonical isomorphism `Γ(Sp F, ⊤) ≅ F` simplifies the left side. Finally, naturality of `app` and the compatibility of germs with restriction identify the two stalk elements.

---

## D17. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.genRel_iff`

Let `F` be a field. Let `B B₀ : Scheme.{0}`, let `M : LB B`, `M₀ : LB B₀`, let `K` be a finite type, let `ε : K → ℤ`, and let `φ : B ⟶ B₀`. Let

$$
w : LB.Iso\ M\ (M₀.pull\ \varphi).
$$

Let

$$
pt : K \to (Sp F \longrightarrow B),\qquad
pt₀ : K \to (Sp F \longrightarrow B₀),
$$

let

$$
t : LB.Gen\ (LB.LinComb\ M\ pt\ \varepsilon),\qquad
t₀ : LB.Gen\ (LB.LinComb\ M₀\ pt₀\ \varepsilon),
$$

let `x : F`, and let `z : Sp F`. Then

$$
GenRel\ w\ t\ t₀\ x
$$

is equivalent to the conjunction of the following two conditions.

1. For every `k : K`,
   

$$
pt_k \circ \varphi = pt₀_k.
$$

2. For every `j : K → M.ι` and `j₀ : K → M₀.ι`, if
   

$$
\forall k,\ \varphi(pt_k(z)) \in M₀.U(j₀(k))
$$

   and
   

$$
\forall k,\ pt_k(z) \in M.U(j(k)),
$$

   then the following equality holds in the stalk at `z`:
   

$$
\left(
   \prod_{k} \operatorname{gw}(w,pt_k,z,j₀(k),j(k))^{\varepsilon(k)}
   \right)
   \cdot
   \operatorname{gm}(\mathrm{id}_{Sp F},z,LB.wchart\ M\ pt\ j,t.s_j)
   =
   \operatorname{toStk}_z(x)
   \cdot
   \operatorname{gm}(\mathrm{id}_{Sp F},z,LB.wchart\ M₀\ pt₀\ j₀,t₀.s_{j₀}).
$$

The proof fixes `j` and `j₀` and compares the defining equation of `GenRel` with the displayed one. It uses `toStk_valF` for `t.s_j`, for `t₀.s_{j₀}`, and for each section `w.s`. These identifications turn the `valF` expression in the definition of `GenRel` into an expression involving `gm` and `gw`. The product of inverse powers becomes the inverse of a product of positive powers. Since `toStk_z` is injective, the resulting equality can be rearranged into the displayed form. The condition `⊤ ≤ ...` in `GenRel` is converted into point membership using `top_le_iff_mem`.

---

## D18. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.genRel_transfer`

Let `F` be a field. Let `B B' B₀ : Scheme.{0}`, let `M : LB B`, `M' : LB B'`, `M₀ : LB B₀`, let `K` be a finite type, let `ε : K → ℤ`, and let

$$
\varphi : B \longrightarrow B₀,\qquad
\Phi : B' \longrightarrow B.
$$

Let

$$
w : LB.Iso\ M\ (M₀.pull\ \varphi),
$$

$$
wD : LB.Iso\ M'\ (M.pull\ \Phi),
$$

$$
w' : LB.Iso\ M'\ (M₀.pull\ (\Phi \circ \varphi)).
$$

Assume

$$
T : Tri\ w\ wD\ w',
$$

and assume

$$
hM : M.IsLB,\qquad hM' : M'.IsLB.
$$

Let

$$
pt : K \to (Sp F \longrightarrow B),\qquad
pt' : K \to (Sp F \longrightarrow B'),\qquad
pt₀ : K \to (Sp F \longrightarrow B₀),
$$

and assume

$$
hc : \forall k,\ pt'_k \circ \Phi = \mathrm{id}_{Sp F}\circ pt_k
$$

(equivalently `pt'_k ∘ Φ = pt_k`). Let

$$
t : LB.Gen\ (LB.LinComb\ M\ pt\ \varepsilon),\qquad
t' : LB.Gen\ (LB.LinComb\ M'\ pt'\ \varepsilon),
$$

and assume

$$
H : PMaps\ wD\ pt'\ pt\ \varepsilon\ t'\ t\ (\mathrm{id}_{Sp F}).
$$

Let

$$
t₀ : LB.Gen\ (LB.LinComb\ M₀\ pt₀\ \varepsilon)
$$

and let `x : F`. Then

$$
GenRel\ w\ t\ t₀\ x
\quad\Longleftrightarrow\quad
GenRel\ w'\ t'\ t₀\ x.
$$

The proof uses the characterization `genRel_iff` on both sides at a chosen point of `Sp F`. The equality `hc` identifies `pt_k(z)` with `Φ(pt'_k(z))`, so the first conjuncts of the two `GenRel` statements are equivalent. For the second conjunct, fix indices and points satisfying the relevant membership conditions. The `Tri` relation `T` and `Tri.prod` give the product identity comparing the `gw` products for `w'`, `w`, and `wD`. The hypothesis `H : PMaps wD ...` gives the corresponding comparison between the `gm` values of `t'` and `t`. Combining these gives a key equality relating the product and `gm` expression for `w'` to that for `w`. For the forward direction, one chooses, using `exists_chart hM`, intermediate indices in `M` for the points `Φ(pt'_k(z))`; then the key equality and the assumed `GenRel` for `w` imply the desired statement for `w'`. For the reverse direction, one chooses, using `exists_chart hM'`, intermediate indices in `M'` for the points `pt'_k(z)`; then the key equality and the assumed `GenRel` for `w'` imply the desired statement for `w`.
