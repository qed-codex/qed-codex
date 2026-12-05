---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/Clauses.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.omegaStd", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegPre", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegPre.diag", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegPre.Principal", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.ZP", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.zetaZP", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsUnitBall", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Idx", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Coeff.V", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.LocalSystem", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.GoodRedExt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.LevelStructureConditions", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsIncl", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.N6"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "ec006a839808c0ca20746c593e292bb0b2fed4092ecac6e0e2977c19a190888e", "reformalizer": "gpt-6.2-sol", "total": 20, "undecided": 6, "verified": 14, "wrong": 0}
---

# Setting

Lean 4 (v4.33.1) with Mathlib, in a `noncomputable section`, namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`. Opened: `AlgebraicGeometry`, `CategoryTheory`, `Limits`, `MonoidalCategory`, `CartesianMonoidalCategory`, `MonObj`, `NumberField`, and `ReciprocityTheory.ChartRestriction.G.Semi`. All schemes are in `Scheme.{0}`.

Conventions used below:

* $f$ then $g$ (diagrammatic composition) is `f ≫ g`; `𝟙 X` is an identity; for an over-object $A$, `A.hom` is its structure map and `φ.left` the underlying scheme map of a morphism $\varphi$ of over-objects. Products of over-objects use the cartesian monoidal structure (fibre products), with projections `fst`, `snd`, pairing `lift`, unit object `𝟙_`, and `toUnit` the map to it.
* For a group object $A$, the morphisms from any $T$ into $A$ form a group (product `*`, unit `1`, powers `^`). In particular `1 : A ⟶ A` is the constant map to the identity section, not the identity morphism `𝟙 A`.
* `Sp R` is the affine scheme `Spec` of $R$, and `spMap f` is the induced morphism `Sp R' ⟶ Sp R` for a ring map $f : R \to R'$. `G2 A` abbreviates the product $A\otimes A$ (`Semi.G2`). `LB X` is the type of line bundles (charts and transition units) on $X$; `L.pull f` is pullback, `.Gen` and `IsGen` are generators (trivialisations), `LBIso L M` says two line bundles are isomorphic, and `L.IsLB` is the cocycle condition. From the context also come `IsAbelianScheme`, `IsGrpPullback`, `abLocus`, `Out.RelAmple`, `Out.WeilIs`, `unitOn`, `zeta n` ($=\exp(2\pi i/n)$), `constPt`, `abelian₂`, `PushInvertible`, and the structures `Host`, `Datum`, `Level`, `Coeff` (with field `F`, an intermediate field of $\mathbb{C}/\mathbb{Q}$), `Moduli` (with fibre `XF`), `Model` (with fields or projections `X`, `s`, `j`, `t`, `oF`, `m`, and predicates `LevelActs`, `Descends`, `Extends`), `SAB`, `SABMap`, `IsTransition`, `Dominates`.

**Section variables.** Each declaration takes exactly the section variables it mentions (with instance variables whose type only mentions included variables), in declaration order and before its own binders; an own binder of the same name shadows the section variable.

* In `section Siegel`: first an implicit scheme $S$. After D2 (and the line making `SiegPre.grp` and `SiegPre.comm` instances), further implicit variables in this order: naturals $h$, $M_1$; types $B$, $B'$; instances `[CommRing B]`, `[CommRing B']`; elements $\zeta\in B$, $\zeta'\in B'$; a morphism $s$ from $S$ to `Sp B`.
* After `section Siegel` ends: implicit type $E$ with instances `[Field E]`, `[NumberField E]`, `[IsCMField E]`, then implicit `H : Host E` and implicit `D : Datum H`.
* In `section Local` additionally: implicit `l : Level H`, implicit `Xo : Moduli D l`, implicit `c : Coeff l`, implicit type $O$ with `[CommRing O]`, implicit ring map $\beta$ from $O$ to `c.F`.

## D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.omegaStd`

Arguments: implicit natural $h$; explicit $a, b$, functions from `Fin h ⊕ Fin h` to $\mathbb{Z}$. Value: the integer $\sum_{i}\bigl(a(\mathrm{inl}\,i)\,b(\mathrm{inr}\,i) - a(\mathrm{inr}\,i)\,b(\mathrm{inl}\,i)\bigr)$, summing over $i$ in `Fin h` (constructors `.inl`, `.inr` of the sum type). The standard symplectic form on $\mathbb{Z}^{2h}$.

## D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegPre`

A `structure`. Parameters: implicit scheme $S$ (section variable); explicit naturals $h$, $M_1$; implicit type $B$ with `[CommRing B]`; explicit $\zeta\in B$; explicit morphism $s$ from $S$ to `Sp B`. It encodes a principally-polarized-type abelian scheme with full level-$M_1$ structure and Weil pairing given by $\zeta$. Fields, in order:

1. `A` : an object of `Over S`.
2. `grp` : instance-implicit `GrpObj A`.
3. `comm` : instance-implicit `IsCommMonObj A`.
4. `ab` : `IsAbelianScheme A`.
5. `P` : a line bundle on the scheme underlying `G2 A`.
6. `isLB` : `P.IsLB`.
7. `rig₁` : there is a generator $t$, with `t.IsGen`, of the pullback of `P` along the underlying map of `lift` of the constant-identity map `1` (from `A` to `A`) and the identity `𝟙 A`. That is, `P` is trivial along $a\mapsto(e,a)$.
8. `rig₂` : the same with the two arguments of `lift` swapped, i.e. `lift (𝟙 A)` and `1`, so `P` is trivial along $a\mapsto(a,e)$.
9. `symm` : `LBIso` between `P` and its pullback along the underlying map of `lift` of `snd A A` and `fst A A` (the swap).
10. `lev` : a function from `Fin h ⊕ Fin h → ℤ` to sections, i.e. morphisms from the unit `𝟙_ (Over S)` to `A`.
11. `lev_add` : for all $a, b$, `lev` of $a+b$ is the product `lev a * lev b`.
12. `lev_tors` : for all $a$, `lev a` to the power $M_1$ is `1`.
13. `geom` : for every type $k$ with `[Field k]` and `[IsAlgClosed k]`, every morphism $x$ from `Sp k` to $S$, every ring map $\beta$ from $B$ to $k$ and every unit $z$ of $k$: if $x$ followed by $s$ equals `spMap β` and $z$ (as an element of $k$) equals $\beta(\zeta)$, then the following three statements hold, joined by `∧`.
    * (a) For every $a$, `toUnit (Over.mk x)` followed by `lev a` equals `1` iff $a$ is $M_1$ times some $b$, written as `M₁ • b`.
    * (b) For every $g$ from `Over.mk x` to `A` with $g^{M_1} = 1$, there is $a$ with `toUnit _` followed by `lev a` equal to $g$.
    * (c) For all $a, b$: `Out.WeilIs` holds for `A`, for `P` pulled back along the underlying map of `lift (𝟙 A) (𝟙 A)` (the diagonal), for the level $M_1$ (cast to $\mathbb{Z}$), for the two points `toUnit (Over.mk x)` then `lev a`, and `toUnit _` then `lev b`, and for the unit `unitOn` of $z$ raised to the integer power $2\cdot$`omegaStd a b`.

After the structure, `SiegPre.grp` and `SiegPre.comm` are declared global instances (`attribute [instance]`).

## D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegPre.diag`

Arguments: the included section variables in order, implicit $S$, implicit $h$, $M_1$, implicit $B$, `[CommRing B]`, implicit $\zeta$, implicit $s$; then explicit `o : SiegPre h M₁ ζ s`. Value: the line bundle on `o.A.left` obtained by pulling back `o.P` along the underlying map of the diagonal $A\to A\times A$, which is `lift` applied to the identity of `o.A` in both slots.

## D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegPre.Principal`

Arguments: as in D3 (implicit $S$, $h$, $M_1$, $B$, `[CommRing B]`, $\zeta$, $s$; explicit `o`). Value: a `Prop`, the conjunction of

* `Out.RelAmple` holds for `o.A` and `o.diag` (D3);
* for every object $T$ of `Over S` and every morphism $x$ from $T$ to `o.A`: if there is a generator (with `IsGen`) of the pullback of `o.P` along the underlying map of `lift` of (`snd o.A T` followed by $x$) and (`fst o.A T`), then $x = 1$.

So the polarization has trivial kernel (it is principal).

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsSquare`

Arguments: implicit $S$ (section variable, first); implicit scheme $S'$; implicit $G'$ in `Over S'`; implicit $G$ in `Over S`; explicit $\varphi$ from `G'.left` to `G.left`; explicit $\varphi_2$ from the scheme underlying $G'\otimes G'$ to that underlying $G\otimes G$. Value: $\varphi_2$ followed by the underlying map of `fst G G` equals the underlying map of `fst G' G'` followed by $\varphi$, **and** the same with `snd` in place of `fst`. So $\varphi_2 = \varphi\times\varphi$ on the product.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegPB`

Arguments: section variables implicit $S$; $h$, $M_1$; $B$, $B'$; `[CommRing B]`, `[CommRing B']`; $\zeta$, $\zeta'$; $s$; then own binders: implicit scheme $S'$, implicit $s'$ from $S'$ to `Sp B'`, explicit `o'` of type `SiegPre h M₁ ζ' s'`, explicit `o` of type `SiegPre h M₁ ζ s`, explicit $f : S'\to S$. Value: there exist $\varphi$ from `o'.A.left` to `o.A.left` and $\varphi_2$ from `(G2 o'.A).left` to `(G2 o.A).left` such that

* `IsGrpPullback o'.A o.A f φ`;
* `IsSquare φ φ₂`;
* `LBIso` between `o'.P` and the pullback of `o.P` along $\varphi_2$;
* for every $a$, the underlying map of `o'.lev a` followed by $\varphi$ equals $f$ followed by the underlying map of `o.lev a`.

(`o'` is the pullback of `o` along $f$, with all structure.)

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ZP`

Arguments: explicit naturals $p$, $M$. Value: the subring of $\mathbb{C}$ generated (`Subring.closure`) by the union of the singleton $\{$`zeta M`$\}$ and the set of complex numbers $x$ for which there is a natural $n$ coprime to $p$ with $x = (n:\mathbb{C})^{-1}$. I.e. $\mathbb{Z}[1/n : (n,p)=1][\zeta_M]$.

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.zetaZP`

Arguments: explicit $p$, $M$. Value: the element of `ZP p M` (as a subtype) with value `zeta M`. The membership proof is `Subring.subset_closure` applied to the left disjunct, proved by `rfl`.

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsUnitBall`

Arguments: explicit types $O$, $C$ with `[CommRing O]`, `[NormedField C]`, `[Algebra O C]`. Value: `algebraMap O C` is injective, and for every $x\in C$, $x$ lies in the range of `algebraMap O C` iff $\|x\|\le 1$. (So $O$ is the closed unit ball of $C$.)

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegelFamily`

A `structure` with explicit natural parameters $h$, $p$, $M_1$ (its own binders; no section variables). It is a smooth fine moduli family of principally polarized abelian schemes with level-$M_1$ structure over `ZP p M₁`. Fields:

1. `X` : a scheme.
2. `s` : a morphism from `X` to `Sp` of `ZP p M₁` (the subring as a ring).
3. `smooth` : `SmoothOfRelativeDimension` with dimension $h(h+1)/2$ (natural division) for `s`.
4. `qc` : `s` is `QuasiCompact`.
5. `univ` : a `SiegPre` with parameters $h$, $M_1$, `zetaZP p M₁`, and `s` (over `X`).
6. `princ` : `univ.Principal`.
7. `points` (the extension property). For all types $C$, $O$ with instances `NontriviallyNormedField C`, `IsUltrametricDist C`, `CompleteSpace C`, `IsAlgClosed C`, `CharZero C`, `CommRing O`, `IsLocalRing O`, `Algebra O C`: if `IsUnitBall O C` and $\|p\|<1$ in $C$ (with $p$ cast into $C$), then for every ring map $\beta$ from `ZP p M₁` to $O$ and every `o` of type `SiegPre` (parameters $h$, $M_1$, `zetaZP p M₁`, `spMap β`) the following holds. Suppose
    * there is `o'` of type `SiegPre` (same parameters, with base map `spMap (algebraMap O C)` followed by `spMap β`) such that `SiegPB o' o` along `spMap (algebraMap O C)` holds and `o'.Principal`; and
    * `Out.RelAmple` holds for the special fibre, namely for `Over.mk` of `pullback.snd` of `o.A.hom` and `spMap (IsLocalRing.residue O)`, with line bundle `o.diag` pulled back along the corresponding `pullback.fst`.

    Then there exists $x$ from `Sp O` to `X` with $x$ followed by `s` equal to `spMap β`, and `SiegPB o univ x`.
8. `unram` : for every type $k$ with `[Field k]`, every $x$ from `Sp (DualNumber k)` to `X`, and every `o` of type `SiegPre` (parameters $h$, $M_1$, `zetaZP p M₁`, and $x$ followed by `s`): if `SiegPB o univ x` and `SiegPB o univ (constPt x)`, then $x$ equals `constPt x` (rigidity to first order).

## D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.N0`

A `Prop` with no arguments. For all naturals $h$, $p$, $n$: if $1\le h$, $p$ is prime, $n$ is prime, $n$ is odd and $n\ne p$, then there exists $j$ with $3\le n^{j}$ such that `SiegelFamily h p` with level $n^{j}$ is nonempty (`Nonempty`).

## D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Idx`

A `structure`. Parameters: implicit $E$ with its three instances (section variables), then explicit `H : Host E` (own binder) and explicit natural $p$. Fields: `l` of type `Level H`; `c` of type `Coeff l`; `good`, a proof of `l.GoodAt p`.

## D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Coeff.V` (abbreviation)

An `abbrev`. Arguments: implicit $E$ with its instances, implicit `H` (section variables); implicit `l : Level H`; explicit `c : Coeff l`; explicit valuation subring $W$ of $\mathbb{C}$. Value: the valuation subring of the field `c.F` obtained by pulling back $W$ (`ValuationSubring.comap`) along the inclusion of `c.F` into $\mathbb{C}$, namely `c.F.val` viewed as a ring hom (`toRingHom`).

## D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.LocalSystem` (abbreviation)

An `abbrev` (a type). Arguments: implicit $E$ with instances, implicit `H`, implicit `D` (section variables); explicit `Xo`, a family assigning to each `l : Level H` a `Moduli D l`; explicit natural $p$; explicit valuation subring $W$ of $\mathbb{C}$. Value: the dependent function type which assigns to each `i : Idx H p` a `Model` of `Xo i.l` with coefficient `i.c` and ring map the subtype inclusion (`.subtype`) of `i.c.V W` (D13) into `i.c.F`.

## D15. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.GoodRedExt`

Arguments: all section variables of `section Local` in order (implicit $E$, three instances, `H`, `D`, `l`, `Xo`, `c`, $O$, `[CommRing O]`, $\beta$), then explicit `Y : Model Xo c β`, explicit types $V$, $K$ with `[CommRing V]`, `[Field K]`, `[Algebra V K]`. Value: for every ring map $b$ from $O$ to $V$ and every $y$ from `Sp K` to `Xo.XF c`, suppose
* $y$ followed by `Y.j` followed by `Y.s` equals `spMap (algebraMap V K)` followed by `spMap b`, and
* there exist $\mathcal{A}$ in `Over (Sp V)`, a `GrpObj` on it (anonymous binder), a line bundle $\mathcal{L}$ on its underlying scheme, $A$ in `Over (Sp K)`, a `GrpObj` on it, $\varphi_1$ from `A.left` to $\mathcal{A}$`.left` and $\varphi_2$ from `A.left` to `Y.oF.t.G.left`, such that $\mathcal{A}$ is an abelian scheme, $\mathcal{L}$ satisfies `IsLB`, `Out.RelAmple` holds for $\mathcal{A}$ and $\mathcal{L}$, $A$ is a group pullback of $\mathcal{A}$ along `spMap (algebraMap V K)` via $\varphi_1$, $A$ is a group pullback of `Y.oF.t.G` along $y$ via $\varphi_2$, and $\mathcal{L}$ pulled back by $\varphi_1$ is `LBIso` to `Y.oF.t.PP.L` pulled back by $\varphi_2$.

Then there exists $y'$ from `Sp V` to `Y.X` such that $y'$ followed by `Y.s` equals `spMap b`, `spMap (algebraMap V K)` followed by $y'$ equals $y$ followed by `Y.j`, and the range of $y'$ is contained in `abLocus Y.t.G`. (Good reduction extends over $V$.)

## D16. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.LevelStructureConditions`

Arguments: the `section Local` variables as in D15; explicit `Y : Model Xo c β`; explicit natural $p$. Value: the conjunction of

1. `Y.LevelActs`;
2. if `l.A = 1` then `Y.Descends`;
3. `PushInvertible` for `Y.t.G` and `Y.t.PP.L`;
4. there is an open $U$ of `Y.X` whose underlying set equals `abLocus Y.t.G` and such that for every $a$ in `D.La` and every natural $n$ coprime to $p$: if `Y.oF.eta a` to the power $n$ is `1` then `Y.Extends U` holds for `Y.oF.eta a`; and if `Y.oF.etaA a` to the power $n$ is `1` then `Y.Extends U` holds for `Y.oF.etaA a`;
5. for all types $V$, $K$ with instances `CommRing V`, `IsDomain V`, `IsDiscreteValuationRing V`, `IsAdicComplete` for the maximal ideal `IsLocalRing.maximalIdeal V` of $V$, `Field K`, `Algebra V K`, `IsFractionRing V K`: `Y.GoodRedExt V K`;
6. for all types $V$, $C$ with instances `CommRing V`, `NontriviallyNormedField C`, `IsUltrametricDist C`, `CompleteSpace C`, `IsAlgClosed C`, `CharZero C`, `Algebra V C`: if `IsUnitBall V C` and $\|p\|<1$ in $C$, then `Y.GoodRedExt V C`.

## D17. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.SiegelCompare`

Arguments: the `section Local` variables (as in D15); then implicit `l₁ : Level H`, implicit `Xo₁ : Moduli D l₁`, implicit `c₁ : Coeff l₁`, implicit type $O_1$ with `[CommRing O₁]`, implicit ring map $\beta_1$ from $O_1$ to `c₁.F`; explicit `Y : Model Xo c β`; explicit `Y₁ : Model Xo₁ c₁ β₁`; explicit ring map $b$ from $O$ to $O_1$; explicit $\pi$ from `Y₁.X` to `Y.X`; implicit naturals $g$, $p$, $M_1$; explicit `Ag : SiegelFamily g p M₁`; explicit ring map $z$ from `ZP p M₁` to $O_1$.

Value: for every open $U$ of `Y.X` and $U_1$ of `Y₁.X` whose underlying sets equal `abLocus Y.t.G` and `abLocus Y₁.t.G` respectively, both (I) and (II) hold.

(I) There is $e$ from $U_1$ (as a scheme, `toScheme`) to the pullback of (inclusion `U.ι` followed by `Y.s`) along `spMap b`. It satisfies: $e$, then `pullback.fst _ _`, then `U.ι` equals `U₁.ι` then $\pi$; also $e$ then `pullback.snd _ _` equals `U₁.ι` then `Y₁.s`; and $e$ is `IsFinite`, `Etale` and `Surjective`.

(II) There exist
* `bas`, a $\mathbb{Z}$-linear equivalence from `Fin g ⊕ Fin g → ℤ` to `D.La`;
* `cl` from $U_1$ to the pullback of `Ag.s` along `spMap z`;
* `o` of type `SiegPre` with parameters $g$, $M_1$, `zetaZP p M₁`, and the base map `U₁.ι` then `Y₁.s` then `spMap z`;
* $\varphi$ from `o.A.left` to `Y₁.t.G.left`;
* $\varphi_2$ from `(G2 o.A).left` to `(G2 Y₁.t.G).left`;

such that, joined by `∧`:
1. for all $u, v$: `D.EF` at `bas u` and `bas v` equals `omegaStd u v`;
2. `IsGrpPullback` for `o.A`, `Y₁.t.G`, `U₁.ι`, $\varphi$;
3. `IsSquare φ φ₂`;
4. `LBIso` between `o.P` and the pullback along $\varphi_2$ of `abelian₂` of `Y₁.t.G` and `Y₁.t.PP.L`;
5. for every $u$ and every $j'$ from `Xo₁.XF c₁` to $U_1$ with $j'$ then `U₁.ι` equal to `Y₁.j`: the composite $j'$, then the underlying map of `o.lev u`, then $\varphi$ equals the underlying map of (`Y₁.oF.etaA (bas u)` raised to the power `l₁.A / M₁`) followed by `Y₁.m.φ`;
6. `cl` then `pullback.snd _ _` equals `U₁.ι` then `Y₁.s`;
7. `SiegPB o Ag.univ` along `cl` then `pullback.fst _ _`;
8. `cl` is `IsFinite`;
9. if $p$ does not divide `l.M'`, then there exist a scheme `XX`, $u$ from $U_1$ to `XX`, $w$ from `XX` to the pullback of `Ag.s` along `spMap z`, an open $W$ of `XX`, `t : SAB H XX`, `t₁ : SAB H` over $U_1$, `m₁ : SABMap t₁ Y₁.t U₁.ι`, `m₂ : SABMap t₁ t u`, and two families `η'`, `ηA'` from `D.La` to sections (morphisms from `𝟙_ (Over XX)` to `t.G`), such that:
    * $u$ then $w$ equals `cl`;
    * $u$ is finite and surjective; $W$ is dense; the restriction `u ∣_ W` is an isomorphism (`IsIso`); the preimage `u ⁻¹ᵁ W`, as an open of $U_1$, is dense;
    * `t.G` is an abelian scheme; `XX` is reduced (`IsReduced`); $w$ then `pullback.snd _ _` is flat; $w$ is finite and `FormallyUnramified`;
    * for every $a$ in `D.La`, every $j'$ from `Xo₁.XF c₁` to $U_1$ with $j'$ then `U₁.ι` equal to `Y₁.j`, and every $g_1$ from `Xo₁.XF c₁` to `t₁.G.left`: if $g_1$ then `m₁.φ` equals the underlying map of `Y₁.oF.eta a` then `Y₁.m.φ`, then $g_1$ then `m₂.φ` equals $j'$ then $u$ then the underlying map of `η' a`; and likewise with `etaA` and `ηA'` in place of `eta` and `η'`.

## D18. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.IsIncl`

Arguments: implicit $E$ with instances and implicit `H` (section variables); implicit levels `l`, `l₂`; implicit `c : Coeff l`, `c₂ : Coeff l₂`; implicit valuation subring $W$ of $\mathbb{C}$; explicit ring map $b$ from `c.V W` to `c₂.V W`. Value: for every $x$ in `c.V W`, the complex number obtained from $b(x)$ (coerced to `c₂.F` and then to $\mathbb{C}$) equals $x$ coerced to `c.F` and then to $\mathbb{C}$. ($b$ is the inclusion.)

## D19. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.N2`

Arguments: implicit $E$ with instances, implicit `H`, implicit `D` (section variables); implicit family `Xo` (to each level a `Moduli D l`); implicit natural $p$; implicit $W$; explicit `Y : LocalSystem Xo p W`. Value: a `Prop`, the conjunction of

* for every index $i$, `(Y i).LevelStructureConditions p`; and
* there exists a family $\pi$ which, for indices $i$, $i_2$ in `Idx H p` with `i.l.Dvd i₂.l` and with the field of `i.c` contained in the field of `i₂.c` (an inequality `≤` of intermediate fields), gives a morphism from `(Y i₂).X` to `(Y i).X`, such that both of the following hold.
    * For all $i, i_2$, proofs `hl`, `hc` and ring maps $b$ from `i.c.V W` to `i₂.c.V W` with `IsIncl b`: `IsTransition (Y i) (Y i₂) b` with the morphism $\pi$ at $i, i_2$, `hl`, `hc`.
    * There exist naturals $n$, $j$ and `Ag` of type `SiegelFamily` whose genus is (the rank `Module.finrank` of $E$ over $\mathbb{Q}$, divided by $2$ in $\mathbb{N}$) times the sum of the fields `p` and `q` of `D`, with prime $p$ and level $n^{j}$, such that $n$ is prime, $n$ is odd, $n\ne p$, $3\le n^{j}$, $n$ is coprime to `l.M` for every level `l : Level H`, and the following holds. For all $i, i_1$, `hl`, `hc`, every $b$ from `i.c.V W` to `i₁.c.V W` and every $z$ from `ZP p (n ^ j)` to `i₁.c.V W`, suppose that `IsIncl b`, that $z$ is compatible with the inclusion into $\mathbb{C}$ (for all $x$, $z(x)$ coerced to `i₁.c.F` then to $\mathbb{C}$ equals $x$ coerced to $\mathbb{C}$), that the field `M` of `i₁.l` equals that of `i.l`, that the ideals `Mb` of the two levels agree, that `i₁.l.A` equals `Nat.lcm` of `i.l.A` and $n^{j}$, and that `i₁.c.F` equals the supremum of `i.c.F` and `IntermediateField.adjoin ℚ` of the singleton `zeta (n ^ j)`. Then `SiegelCompare (Y i) (Y i₁) b`, with the morphism $\pi$ at $i$, $i_1$, `hl`, `hc`, and with `Ag` and $z$.

## D20. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.N6`

Arguments: implicit $E$ with instances, implicit `H`, implicit `D` (section variables); implicit family `Xo` (to each level a `Moduli D l`); explicit `Y`, a function which, given a natural $p$, a valuation subring $W$ of $\mathbb{C}$, a proof that $p$ is prime and a proof that $p$ (cast to $\mathbb{C}$) lies in `W.nonunits`, returns a `LocalSystem Xo p W`. Value: for every level `l`, every `c : Coeff l` and every proof `hg` that `l.GoodAt p` for all primes $p$: if `l.A = 1` then there exists `Ygl`, a `Model (Xo l) c` with ring map `algebraMap` from the ring of integers `𝓞 c.F` to `c.F`, such that `Ygl.Descends` and the following holds. For all $p$, $W$, `hp` (primality), `hW` (non-unit) and ring maps $b$ from `𝓞 c.F` to `c.V W` with $b(x)$ coerced to `c.F` equal to $x$ coerced to `c.F` for all $x$: `Dominates Ygl` holds for the model `Y p W hp hW` at the index built anonymously from `l`, `c` and `hg p hp`, and for $b$.
