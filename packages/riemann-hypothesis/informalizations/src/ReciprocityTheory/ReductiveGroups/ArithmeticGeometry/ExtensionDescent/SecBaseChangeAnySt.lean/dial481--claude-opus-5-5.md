---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/ExtensionDescent/SecBaseChangeAnySt.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Out.SecBaseChangeAnySt", "ReciprocityTheory.ChartRestriction.G.Out.twistLB", "ReciprocityTheory.ChartRestriction.G.Out.wchart_comp_le", "ReciprocityTheory.ChartRestriction.G.Out.IsPullSecLC", "ReciprocityTheory.ChartRestriction.G.Out.CharPairSt", "ReciprocityTheory.ChartRestriction.G.Out.SmoothDenseSt"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f33bed803cb413c26bcfa46ab77bbaad22e4c94f779985b0b23974db97f30d28", "reformalizer": "gpt-6.2-sol", "total": 9, "undecided": 3, "verified": 6, "wrong": 0}
---

# Setting

The module is Lean 4 (v4.33.1) on Mathlib, compiled with automatic implicit arguments switched off (the option `autoImplicit` set to false) and inside a `noncomputable section`. Its declarations live in the namespace `ReciprocityTheory.ChartRestriction.G.Out`, and inside that namespace the sibling namespace `Semi` (i.e. `ReciprocityTheory.ChartRestriction.G.Semi`) is opened, which is where the hand-rolled line-bundle structures of the context live: `LB` (a line bundle on a scheme given by a family of opens `U`, indexed by a type `ι`, and unit-valued transition functions `g`), `LB.Sec` (a section: a family of local functions `f` on the charts together with the compatibility condition), `LB.wchart`, `LB.LinComb` and so on.

Opened namespaces: `CategoryTheory`, `CategoryTheory.Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj` and `AlgebraicGeometry`. In addition, the instance `Over.cartesianMonoidalCategory` is made a local instance, so for a scheme $S$ the category of schemes over $S$ (`Over S`) carries its cartesian monoidal structure: $T \otimes A$ is the fibre product $T\times_S A$ as an object over $S$, with projections written `fst T A` and `snd T A`, pairing `lift`, and right whiskering $h \triangleright A$ of a morphism $h$ by the object $A$. For an object $T$ over $S$, $T$`.left` is the underlying scheme and `.hom` its structure morphism; for a morphism of over-objects, `.left` is the underlying morphism of schemes.

Because of `MonObj`, when $A$ is a group object (`GrpObj A`) in `Over S`, the hom-set from $T$ to $A$ is a group (Mathlib's monoid structure on morphisms into a monoid object): products $x\cdot y$, powers $x^N$ and the unit $1$ of morphisms are meant in this sense. For a polarized abelian scheme the context provides the commutativity instance `PolAV.isCommMonObj`, so these hom-groups are commutative.

All schemes are in universe $0$ (`Scheme.{0}`) and every type variable is in `Type`. Notation: $\Gamma(X, U)$ is the ring of sections of the structure sheaf over the open $U$ (Mathlib's `Γ(X, U)`); $\top$ is the whole space; $h^{-1}U$ (Mathlib's `⁻¹ᵁ`) is the preimage of an open along a morphism of schemes; `homOfLE` turns an inclusion of opens into a morphism and `.op` passes to the opposite category, so `X.presheaf.map (homOfLE e).op` followed by `.hom` is the restriction ring map along the inclusion $e$. $\mathrm{Spec}\,R$ means `Spec (CommRingCat.of R)`.

From the context the following are used and not redefined here: `PolAV` (a polarized abelian scheme over $S$, with fields `A` the abelian scheme as an object over $S$, `g` the relative dimension, `L` the line bundle on $A$`.left`), `LPow` (for $A$, $L$, an integer $a$ and $T$ over $S$, the line bundle $a\cdot \mathrm{pr}_2^{*}L$ on $(T\otimes A)$`.left`), `SecM` with its constructor `SecM.ofSec`, `IsPullSec`, `overRes`, `baseOver` ($S$ over itself via the identity), `baseAt`, `homAt`, `translPt` (for a point $c : T \to A$, the morphism $T\otimes A \to A$, $(t,a)\mapsto c(t)+a$), `WeilIs`, and the statement `SecBaseChangeSt`.

## D1. `ReciprocityTheory.ChartRestriction.G.Out.SecBaseChangeAnySt`

A definition of type `Prop` with no arguments. It is word for word the context statement `SecBaseChangeSt` with the single instance hypothesis that $S$ be locally Noetherian (`IsLocallyNoetherian S`) deleted; nothing else changes.

Explicitly, it says: for every scheme $S$, every $P$ of type `PolAV S`, and every natural number $n$ with $1 \le n$, and for every point $p$ of $S$, there exist an open $V$ of $S$ with $p \in V$ and a family $b$, indexed by `Fin` of $n^{g}$ (where $g$ is the field `P.g`), of sections (`LB.Sec`) of the line bundle `LPow` built from $A=$ `P.A`, $L=$ `P.L`, the integer $n$ (natural number cast to $\mathbb{Z}$) and the object `overRes V` taken with $T$ equal to `baseOver S` (passed as the named argument $T$); such that the following holds. For every commutative ring $R$ (a type with `[CommRing R]`), every morphism of schemes $t$ from $\mathrm{Spec}\,R$ to the underlying scheme (`.left`) of that object `overRes V`, and every family $b'$ indexed by the same `Fin` type of sections of `LPow` for `P.A`, `P.L`, $n$ and the object `baseAt t`: if for every index $i$ the section $b'_i$ is the pullback of $b_i$, in the sense of `IsPullSec` applied to `P.A`, `P.L`, $n$, the morphism `homAt t` whiskered on the right by `P.A`, the proof that this whiskered morphism followed by the second projection is the second projection (Mathlib's lemma `whiskerRight_snd` applied to `homAt t` and `P.A`), and the sections $b_i$ and $b'_i$; then the family of elements $i \mapsto$ `SecM.ofSec` of $b'_i$ (first explicit argument `P.A`), regarded as elements of the module `SecM` for `P.A`, `P.L`, $n$ and `baseAt t`, is linearly independent (`LinearIndependent`) over the ring $\Gamma$ of the underlying scheme of `baseAt t` over $\top$, and (conjunction) the `Submodule.span` over that same ring of the range of this family (`Set.range`) is the whole module ($\top$).

## D2. `ReciprocityTheory.ChartRestriction.G.Out.twistLB`

Arguments: implicit scheme $S$; explicit $A$, an object of `Over S`, with instance `[GrpObj A]`; explicit line bundle $L$ on $A$`.left` (type `LB A.left`); explicit natural number $q$; implicit object $T$ of `Over S`; explicit point $c : T \to A$ (a morphism in `Over S`).

Value: the line bundle on the scheme $(T\otimes A)$`.left` defined as `LB.LinComb` of $L$, with index type $K$ fixed to `Fin 2` (passed as the named argument $K$), with the two morphisms given by the vector notation `![…]`:
* entry $0$: the underlying scheme morphism of the second projection `snd T A`;
* entry $1$: the underlying scheme morphism of `translPt A c`;

and the integer coefficients (again a `![…]` vector): entry $0$ is $q - 1$ computed in $\mathbb{Z}$ (the cast of $q$ minus one), entry $1$ is $1$. In words, $\mathrm{twist} = (q-1)\,\mathrm{pr}_2^{*}L + \tau_c^{*}L$ where $\tau_c$ is translation by $c$.

## D3. `ReciprocityTheory.ChartRestriction.G.Out.IsSecBasis`

Arguments: implicit scheme $S$; implicit $A$ and implicit $T$, both objects of `Over S` (no group-object instance is required); explicit line bundle $N$ on $(T\otimes A)$`.left`; implicit natural number $m$; explicit family $b$ indexed by `Fin m` of sections of $N$.

Value (a proposition): every section $s$ of $N$ has a *unique* (`∃!`) coefficient vector $r$, a function from `Fin m` to the ring $\Gamma(T$`.left`$,\top)$, such that for every chart index $j$ of $N$,
$$ s.f_j \;=\; \sum_{i} \rho_j\bigl(\pi^{*}(r_i)\bigr)\cdot (b_i).f_j ,$$
where the sum ranges over all of `Fin m`; $\pi^{*}$ is the ring map on global sections induced by the first projection, i.e. `appTop` of the underlying scheme morphism of `fst T A`, followed by `.hom`; and $\rho_j$ is the restriction ring map of the structure presheaf of $(T\otimes A)$`.left` from $\top$ to the chart $N.U_j$, obtained from `homOfLE le_top` by `.op`, `presheaf.map` and `.hom`. (This composite is the same as the context's `liftFun` with arguments $A$, the open $N.U_j$ and $r_i$.) The product is the ring multiplication in the sections over $N.U_j$. So $b$ is a basis of the sections of $N$ over the global functions of $T$.

## D4. `ReciprocityTheory.ChartRestriction.G.Out.wchart_comp_le` (theorem)

Arguments: implicit schemes $X$, $Y$, $Y'$; explicit line bundle $L$ on $X$; implicit finite index type $K$ with `[Fintype K]`; explicit family $\varphi$ of scheme morphisms $Y \to X$ indexed by $K$; explicit morphism $h : Y' \to Y$; explicit chart choice $j$, a function from $K$ to the chart index type of $L$ (`L.ι`).

Statement: the open of $Y'$ given by `LB.wchart` of $L$, the family $k \mapsto h \circ \varphi_k$ (diagrammatic composition $h ≫ \varphi_k$), and $j$, is contained in ($\le$) the preimage along $h$ of the open `LB.wchart` of $L$, $\varphi$, $j$ on $Y$.

Proof idea: recall `LB.wchart` is the open whose underlying set is the intersection over $k$ of the preimages under the underlying continuous maps $(\varphi_k)$`.base` of the chart opens $L.U_{j(k)}$. Take $y$ in the left-hand side; membership in an intersection unfolds via `Set.mem_iInter`. The goal (stated by `show`) is that $h$`.base`$(y)$ lies in the intersection over $k$ of the preimages under $(\varphi_k)$`.base` of $L.U_{j(k)}$; prove each component from the hypothesis at the same $k$, simplifying with `Scheme.Hom.comp_base` (the base map of a composite is the composite of base maps).

## D5. `ReciprocityTheory.ChartRestriction.G.Out.IsPullSecLC`

Arguments: implicit schemes $X$, $Y$, $Y'$; explicit line bundle $L$ on $X$; implicit $K$ with `[Fintype K]`; explicit family $\varphi : K \to (Y \to X)$; explicit integer weights $\varepsilon : K \to \mathbb{Z}$; explicit $h : Y' \to Y$; explicit section $s$ of the line bundle `LB.LinComb` of $L$, $\varphi$, $\varepsilon$ on $Y$; explicit section $s'$ of `LB.LinComb` of $L$, the composed family $k\mapsto h ≫ \varphi_k$, and the same $\varepsilon$, on $Y'$.

Value (a proposition): for every chart index $j$ (an element of the chart type of the linear combination, i.e. a function $K\to$ `L.ι`), the local function $s'.f_j$ equals the following: take $s.f_j$, a section over the chart `wchart L φ j` of $Y$; apply the pullback ring map along $h$ on that open (Mathlib's `h.app` at that open, then `.hom`), obtaining a section over the preimage of the chart under $h$; then restrict it via the presheaf of $Y'$ along the inclusion supplied by the theorem `wchart_comp_le` (D4) applied to $L$, $\varphi$, $h$, $j$ (converted with `homOfLE`, `.op`, `presheaf.map`, `.hom`). In short, $s'$ is the pullback of $s$ along $h$, chart by chart.

## D6. `ReciprocityTheory.ChartRestriction.G.Out.SecTwistSt`

A `Prop`-valued definition without arguments, stating:

For every scheme $S$, every $P$ of type `PolAV S`, every natural number $q$ with $1\le q$, every commutative *local* ring $R$ (instances `CommRing` and `IsLocalRing`, in that order), every morphism of schemes $t : \mathrm{Spec}\,R \to S$, and every point $c$ from the over-object `Over.mk t` to `P.A` (a morphism in `Over S`), both of the following hold.

1. There exists a family $b$ indexed by `Fin` of $q^{g}$ ($g$ = `P.g`) of sections of `twistLB` for `P.A`, `P.L`, $q$, $c$, which is a basis in the sense of `IsSecBasis` (the line-bundle argument of `IsSecBasis` being left to unification; it is that same `twistLB`).

2. Let $\kappa$ be the residue field of $R$ and let $r$ be the morphism of over-objects built by `Over.homMk` from the scheme morphism `Spec.map` of `CommRingCat.ofHom` of `IsLocalRing.residue R` (the closed point $\mathrm{Spec}\,\kappa \to \mathrm{Spec}\,R$), with commutativity proof `rfl`, typed as a morphism from `Over.mk` of (that closed-point morphism followed by $t$) to `Over.mk t`. Let $h$ be the underlying scheme morphism (`.left`) of the whiskering $r \triangleright$ `P.A`. Then for every section $\bar s$ of the line bundle on the special fibre given by `LB.LinComb` of `P.L`, with $K$ = `Fin 2` (named argument), with morphism family $k \mapsto h ≫ \psi_k$ where $\psi$ is the two-entry vector consisting of the underlying morphism of `snd (Over.mk t) P.A` and the underlying morphism of `translPt P.A c` (in that order), and with coefficient vector consisting of $q - 1$ in $\mathbb{Z}$ and $1$: there exists a section $s$ of `twistLB P.A P.L q c` such that `IsPullSecLC` holds for `P.L`, the three arguments $\varphi$, $\varepsilon$, $h$ left as placeholders to be inferred (they are $\psi$, the coefficient vector and $h$), then $s$ and $\bar s$. That is, every section on the special fibre lifts.

The two parts are joined by a conjunction, the first being the existential and the second the universal statement over $\bar s$.

## D7. `ReciprocityTheory.ChartRestriction.G.Out.CharPairSt`

A `Prop`-valued definition without arguments. Write $\mathrm{pt}$ for the object `baseOver` of $\mathrm{Spec}\,K$ (so its points in `P.A` are the $K$-rational points). The statement:

For every field $K$ (instances `Field` and `IsAlgClosed`), every $P$ of type `PolAV` over $\mathrm{Spec}\,K$, and every natural number $N$ whose image in $K$ (natural-number cast) is nonzero; and for every function $\chi$ from the subtype of morphisms $x : \mathrm{pt}\to$ `P.A` with $x^N = 1$ to the units of the ring $\Gamma(\mathrm{pt}$`.left`$, \top)$: if $\chi$ is multiplicative, meaning that for all $x$, $y$ in the subtype, $\chi$ evaluated at the subtype element with value $x\cdot y$ (product of underlying morphisms) equals $\chi(x)\cdot\chi(y)$ — where membership of $x\cdot y$ in the subtype is proved by rewriting with `mul_pow`, the two hypotheses $x^N=1$ and $y^N=1$, and `one_mul` from the root namespace — then there exists a unique (`∃!`) morphism $b : \mathrm{pt}\to$ `P.A` such that $b^N = 1$ and, for every $x$ in the subtype, `WeilIs` holds for `P.A`, `P.L`, the integer $N$ (natural number cast to $\mathbb{Z}$), the underlying morphism of $x$, then $b$, then the unit $\chi(x)$.

## D8. `ReciprocityTheory.ChartRestriction.G.Out.SmoothDenseSt`

A `Prop`-valued definition without arguments: for every field $K$ with instances `Field` and `IsAlgClosed`, every scheme $X$, and every morphism $f : X \to \mathrm{Spec}\,K$, if $X$ is reduced (`IsReduced X`, given as an ordinary hypothesis, not an instance binder) and $f$ is locally of finite type (`LocallyOfFiniteType f`, again an ordinary hypothesis), then the set of points $x$ of $X$ for which there exists an open $U$ of $X$ with $x\in U$ such that the composite of the open immersion $U$`.ι` followed by $f$ is smooth (Mathlib's `Smooth` morphism property for schemes) is dense (`Dense`) in the underlying topological space of $X$. In words: the smooth locus of a reduced scheme locally of finite type over an algebraically closed field is dense.

## D9. `ReciprocityTheory.ChartRestriction.G.Out.Laws2`

A `structure` with no parameters whose type is `Prop`; it bundles the four statements above as fields, in this order and with these field names:
* `secBaseChangeAny`, a proof of `SecBaseChangeAnySt`;
* `secTwist`, a proof of `SecTwistSt`;
* `charPair`, a proof of `CharPairSt`;
* `smoothDense`, a proof of `SmoothDenseSt`.
