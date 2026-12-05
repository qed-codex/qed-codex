---
module: "src/ReciprocityTheory/ReductiveGroups/ArithmeticGeometry/BirationalGeometry/ToroidalCompactification/UniformisationConclusion.lean"
declarations: ["ReciprocityTheory.ChartRestriction.G.Geo.Tor.Host.starRing", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.OAct.toRingAct", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.ofRingAct", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.valF", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.TraceFormTwistIso", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.PsiUnitOn", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.GtAct", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkAdd", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkAct", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkExt", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif.ToA", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif.TorsionIso", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.SplitFibres", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.UniformisationConclusion", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.N3", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.TateIsoQ", "ReciprocityTheory.ChartRestriction.G.Geo.Tor.GenRel"]
author: "dial481"
writer: "claude-opus-5-5"
origin: "dragoman-roundtrip"
kind: "ai"
source_commit: "40e56bab026552e089d7afcfeff08d2defb9c005"
license: "CC-BY-4.0"
roundtrip: {"grader_revision": "4193f440a716e6c6", "rebuild_sha256": "f64e848bcc470e4574f2a6ef5a196634efd13992305b321f54c8ad03193950a1", "reformalizer": "gpt-6.2-sol", "total": 22, "undecided": 4, "verified": 18, "wrong": 0}
---

# Setting

The file is wrapped in a `noncomputable section`. Everything lives in the namespace `ReciprocityTheory.ChartRestriction.G.Geo.Tor`, abbreviated **Tor** below; give all targets their full names in that namespace. The following opens are in force:

- a first `open` of the seven namespaces `AlgebraicGeometry`, `CategoryTheory`, `Limits` and `MonoidalCategory`, then `CartesianMonoidalCategory`, `MonObj` and `NumberField`;
- a second `open` of the namespace `ReciprocityTheory.ChartRestriction.G.Semi`, which makes `LB`, `LB.Gen`, `LB.LinComb`, `LB.pullGen`, `LB.mulGen`, `LB.oneGen`, `LB.Gen.Corr`, `LB.Iso`, `LB.div`, `LB.Gen.Maps`, `LB.linCombIso`, `padd`, `eSec`, `SplitExt` and `rigPullOf` unqualified;
- `open scoped CategoryTheory.Obj Classical`.

The `Out` prefix refers to the context namespace `ReciprocityTheory.ChartRestriction.G.Out`. Write `Out.DegPre`, `Out.DegData`, `Out.PolAV`, `Out.RingAct`, `Out.QkPt`, `Out.GtPtF`, `Out.jK`, `Out.TK`, `Out.jFK`, `Out.TFK`, `Out.Unif`, `Out.QkToAkU`, `Out.WeilQkIs`, `Out.WeilIs`, `Out.rosatiφ`, `Out.rosatiε` and `Out.zero2` exactly with that prefix. Context objects of **Tor** itself (`Host`, `Datum`, `Level`, `Coeff`, `Moduli`, `Model`, `SAB`, `SABMap`, `OAct`, `Sp`, `spMap`, `abLocus`, `unitOn`, `LieMult`, `zeta`, `IsGrpPullback`, `LocalSystem`, `N0`, `N2`, `N6`) are unqualified.

Recall that `Sp R` abbreviates the spectrum of `CommRingCat.of R`, which is a `Scheme.{0}`, and that `spMap f` is the induced morphism between spectra (reversing direction).

**Global variable.** An implicit type $E$ with instances `Field E`, `NumberField E` and `IsCMField E` (the CM-field class from `NumberField`).

# D1. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Host.starRing` (def)

Marked with the attribute `@[reducible]`. Explicit argument: `H : Host E`. Value: a `StarRing` structure on `𝓞 E`, built with `where` fields as follows.

- `star` is the ring automorphism `H.bar`, used as a function.
- `star_involutive a`: apply `RingOfIntegers.ext`. Then restate the goal (with `show`) as: the image in $E$ of $\overline{\overline{a}}$ (the bar of the bar of $a$, viewed in `𝓞 E` and then in $E$) equals $a$ viewed in $E$. Rewrite with `H.bar_eq` twice, then with `IsCMField.complexConj_apply_apply`.
- `star_mul a b`: restate the goal as $\overline{ab} = \overline{b}\,\overline{a}$ (bar applied to $a\cdot b$ equals bar of $b$ times bar of $a$), then rewrite with `map_mul` and `mul_comm`.
- `star_add a b` is the term `map_add` applied to `H.bar`, $a$ and $b$.

# D2. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.OAct.toRingAct` (def)

Implicit binders, in order: a type `O` with instance `CommRing O`; a scheme `S` at universe level zero (`Scheme.{0}`); an object `G` of the over-category `Over S`; instances `GrpObj G` and `IsCommMonObj G`. Explicit argument: `a : OAct O G`. Result type: `Out.RingAct G O`.

The value is built with the anonymous constructor from five components, in order:

1. `a.act`;
2. `a.hom`;
3. `a.one`;
4. a proof that, for $x,y$, the action of $x\cdot y$ equals the action of $y$ followed by the action of $x$. To prove it, rewrite with `mul_comm` (turning $xy$ into $yx$) and then with `a.mul`;
5. for $x,y$, the term `a.add x y`. The `padd` in the target is definitionally the product of morphisms used in `OAct.add`.

# D3. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ofRingAct` (def)

Same implicit binders as D2. Explicit argument: `a : Out.RingAct G O`. Result: `OAct O G`, built with the anonymous constructor from:

1. `a.act`;
2. `a.hom`;
3. `a.map_one`;
4. for $x, y$, a proof by rewriting with `mul_comm` and then `a.map_mul`;
5. for $x, y$, the term `a.map_add x y`.

Note that this is a top-level name in **Tor**, not in the `OAct` namespace.

# D4. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.valF` (def)

Preceded by `open Classical in`. Implicit arguments: a type `F` with instance `Field F`, and a scheme `X : Scheme.{0}`. Explicit arguments:

- an $F$-point `x : Sp F ⟶ X`;
- an open `U : X.Opens`;
- a section $f$ in `Γ(X, U)`.

Value in $F$: a dependent `if` on a hypothesis `h` that $\top$ is at most the preimage of `U` under `x` (the opens-preimage notation, written with the superscript-minus-one-U symbol).

- If `h` holds, the value is the forward map of the isomorphism `Scheme.ΓSpecIso (CommRingCat.of F)`, taken as a ring hom (`.hom.hom`), applied to the image of $f$ under the ring hom underlying `x.appLE U ⊤ h` (that is, `(x.appLE U ⊤ h).hom` applied to $f$).
- Otherwise the value is $0$.

# Section `Data` (D5–D10)

Section variables:

- implicit `R : Type` with instances `CommRing R` and `IsDomain R`;
- implicit `O : Type` with instances `CommRing O` and `StarRing O`.

Later in the section (before D7) further variables are added:

- implicit `D : Out.DegPre R`;
- implicit `F : Type` with instances `Field F` and `Algebra (FractionRing R) F`.

Throughout, `D.P.A` is the abelian scheme of `D` (an object of an over-category), `D.P.L` its line-bundle datum, and `D.X` the character lattice.

## D5. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.TraceFormTwistIso` (def)

Explicit `D : Out.DegPre R`, then an instance binder `Module O D.X`, then explicit `oa : D.OAct O` and `w0 : O`. Value: a `Prop`.

Let $\alpha$ = `oa.onB.act w0`, an endomorphism of `D.P.A`. The four scheme morphisms from `D.P.A.left` to itself are, in this order:

- $\phi_1$: the `.left` of the group sum `padd D.P.A` of the identity (`𝟙 _`) and $\alpha$;
- $\phi_2$: the identity on `D.P.A.left`;
- $\phi_3$: the `.left` of $\alpha$;
- $\phi_4$: the `.left` of the composite of `toUnit D.P.A` with the unit `η[D.P.A]`. This is the zero section, written with the `MonObj` unit notation.

They are packaged as a `Fin 4` vector with `![…]` notation, with the coefficient vector whose entries are $1, -2, -1, 2$ (also written with `![…]`). The statement is: there exists a generator $u$ of type `LB.Gen` of the linear combination `LB.LinComb D.P.L` with these maps and coefficients (pass `K := Fin 4` as a named argument) such that the following three things hold:

1. `u.IsGen`;
2. the correspondence `LB.Gen.Corr D.P.L` holds between `LB.pullGen` of $u$ along `eSec D.P.A` and `LB.oneGen D.P.L`. Its four index-function arguments are left as underscores, both here and in every later use of `LB.Gen.Corr`. Likewise `LB.pullGen` takes `D.P.L` and two underscores before the generator, and `LB.mulGen` takes `D.P.L` and four underscores before its two generators;
3. for every $y$ in `D.X`, `LB.Gen.Corr` holds between two products. The first is `LB.mulGen` of `D.tau y (w0 • y)` with the pull-back `LB.pullGen` of $u$ along `D.xK y`. The second is `LB.mulGen` of `D.psi y` with `D.rigK`.

## D6. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PsiUnitOn` (def)

Explicit `D : Out.DegPre R`, a character $\chi$ in `D.X`, and a set `U` of points of `Sp R`. The section variable `O` is not involved. The value is the `Prop` that, for every index function `j` from `PUnit` to the index type `D.P.L.ι`, and every open `V` of `Sp R` with all of the following hypotheses:

- `V` is affine (`IsAffineOpen V`);
- `V`, as a set of points, is contained in `U`;
- `V` is at most the preimage, under `(D.c χ).left`, of the chart `D.P.L.U` at the index `j PUnit.unit`;
- a proof `h` that the preimage of `V` under `Out.jK R` is at most the chart `U j` of the line-bundle datum `LB.LinComb D.P.L` with `K := PUnit`, map family the constant `D.xK χ`, and coefficient family the constant $-1$ (a universally quantified hypothesis `h`, since it is used in the conclusion);

there exists a section $r$ in `Γ(Sp R, V)` such that `IsUnit r` holds and the image of $r$ under the ring hom underlying the component of `Out.jK R` at `V` (via `.app V` and then `.hom`) equals the following. Take the underlying value `.val` of the unit `(D.psi χ).s j`, and apply the restriction map of the structure presheaf of `(Out.TK R).left` along `(homOfLE h).op`, as a ring hom via `.hom`.

## D7. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.GtAct` (def)

An instance binder `Module O D.X`, then explicit `oa : D.OAct O`, an element $a$ of `O`, and two points `g g' : Out.GtPtF D F`. The value is a conjunction:

1. `g'.b` equals the composite of `g.b` followed by `oa.onB.act a`;
2. for every generator $u$ of `LB.LinComb D.P.L` with the map family `Out.rosatiφ D.P.A` (applied to the action of `star a` and then the action of $a$, both via `oa.onB.act`) and the coefficient family `Out.rosatiε`:
   - if `u.IsGen`,
   - and `LB.Gen.Corr` holds between the pull-back of $u$ along `Out.zero2 D.P.A` and `LB.oneGen D.P.L`,
   - then for every $\chi$, `LB.Gen.Corr` holds between two generators. The first is `LB.mulGen` of `g.s (star a • χ)` with the pull-back of $u$ along the `.left` of the pairing `lift` of `Out.DegPre.cF D F χ` with `g.b`. The second is `g'.s χ`.

## D8. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkAdd` (def)

Implicit natural $k$; then three explicit points `p`, `p'` and `p''`, each of type `Out.QkPt D F k`. This one does not use `O`. Value: there exists `q : Out.QkPt D F k` such that all three hold:

- the `y` field of `q` is the sum of the `y` fields of `p` and `p'`;
- the relation `IsAdd` holds for the `g` fields of `p`, `p'` and `q` (dot notation on the first);
- finally, `q` and `p''` are related by `Out.QkPt.Equiv D F`.

## D9. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkAct` (def)

An instance binder `Module O D.X`, explicit `oa : D.OAct O`, implicit $k$, explicit `a : O`, and explicit `p p' : Out.QkPt D F k`. Value: there exists `q : Out.QkPt D F k` such that all three hold:

- `q.y` equals `a • p.y`;
- `GtAct oa a p.g q.g` (D7);
- `Out.QkPt.Equiv D F q p'`.

## D10. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.QkExt` (def)

Implicit `F' : Type` with instances `Field F'` and `Algebra (FractionRing R) F'`. Then explicit `f : F →+* F'`, implicit $k$, explicit `p : Out.QkPt D F k` and `p' : Out.QkPt D F' k`. The value is a conjunction of three parts:

- `p'.y = p.y`;
- `p'.g.b.left` equals `spMap f` followed by `p.g.b.left`;
- for every $\chi$, the correspondence `LB.Gen.Corr` on `D.P.L` holds between `p'.g.s χ` and the pull-back (`LB.pullGen D.P.L` with two underscores) of `p.g.s χ` along `spMap f`.

(End of section `Data`.)

# D11. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif` (structure)

After the section, add the variable: implicit `H : Host E`. The structure has these parameters:

- implicit `R : Type` with `CommRing R` and `IsDomain R`;
- explicit `I : Ideal R`;
- explicit `t : SAB H (Sp R)`.

**[star]** below means the field type is prefixed by installing `H.starRing` (D1) with `letI`. Fields, in order:

1. `D : Out.DegData R I`;
2. `mod`: an instance-implicit field (square brackets), `Module (𝓞 E) D.toPre.X`;
3. `oD` **[star]**: `D.toPre.OAct (𝓞 E)`;
4. `A`, a polarized abelian variety `Out.PolAV` over the spectrum `Sp` of `FractionRing R`;
5. `oA` **[star]**: `A.OAct (𝓞 E)`;
6. `U`, of type `Out.Unif` with arguments `I`, `D`, `A`, and the group `t.G`;
7. `bundle`: `U.LG` equals `t.PP`;
8. `lin` **[star]**: the `OLinear` property of `U.toUnifPre` over `𝓞 E`, with arguments `oD`, `oA`, and the ring action obtained from the scheme's own action `t.act` via D2 (`t.act.toRingAct`);
9. `w0` **[star]**: `TraceFormTwistIso D.toPre oD H.w0` (D5).

Immediately afterwards, `PELUnif.mod` is made a global instance with `attribute [instance]`.

# D12. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif.ToA` (def)

Implicit `R` (with `CommRing` and `IsDomain`), implicit `I : Ideal R`, and implicit `t : SAB H (Sp R)`. Explicit arguments:

- `P : PELUnif I t`;
- a type `F` with instances `Field F` and `Algebra (FractionRing R) F`;
- a natural $k$;
- a point `p` of `Out.QkPt` for `P.D.toPre`, the field `F` and the level $k$;
- a morphism $x$ from `Out.TFK F` (with the named argument `R := R`) to `P.A.A`.

Value: `Out.QkToAkU` applied to `P.U.toUnifPre`, `F`, $k$, `p`, $x$.

# D13. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PELUnif.TorsionIso` (def)

Same implicit binders as D12, with explicit `P : PELUnif I t`. The body begins with `letI` of `H.starRing` and is the following `Prop`. For every type `F` with instances `Field F`, `IsAlgClosed F` and `Algebra (FractionRing R) F` (in this order), and every natural $k$ with $1 \le k$, there exists a function $f$ from `Out.QkPt P.D.toPre F k` to morphisms from `Out.TFK F` (named argument `R := R`) to `P.A.A` such that the following six conditions hold, combined with right-nested $\wedge$:

1. for all `p` and $x$: `P.ToA F k p x` holds iff $x = f(p)$;
2. for every $x$ with $x^k = 1$ (power in the monoid of morphisms), there is `p` with $f(p) = x$;
3. for all `p`, `p'`: $f(p) = f(p')$ iff `p` and `p'` are related by `Out.QkPt.Equiv` for `P.D.toPre` and `F`;
4. for all `p`, `p'`, `p''`: if `QkAdd p p' p''` then $f(p'') = f(p)\cdot f(p')$ (product of morphisms);
5. for all `a`, `p`, `p'`: if `QkAct P.oD a p p'` then $f(p')$ equals $f(p)$ followed by `P.oA.act a`;
6. for all `p`, `p'` and every unit $z$ of $F$: `Out.WeilQkIs` for `P.D.toPre`, `F` and $k$, applied to `p`, then `p'`, then $z$ (coerced to $F$), holds iff `Out.WeilIs` holds with arguments `P.A.A`, `P.A.L`, $k$ (cast to $\mathbb{Z}$), $f(p)$, $f(p')$, and `unitOn z`.

# D14. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.SplitFibres` (def)

New section variables (after `H`), all implicit unless noted:

- a datum `D` of type `Datum H`;
- a level `l` of type `Level H`;
- a moduli object `Xo` of type `Moduli D l`;
- coefficients `c` of type `Coeff l`;
- a type `O` with instance `CommRing O`;
- `β : O →+* c.F` (the field `c.F` coerced to a type).

Explicit argument: `Y : Model Xo c β`. Value: for every point $x$ of the scheme `Y.X`, there exist a type $k$, an anonymous field structure on $k$, and an anonymous algebra structure of the residue field `Y.X.residueField x` on $k$, such that:

- $k$ is finite-dimensional over that residue field;
- `Algebra.IsSeparable` holds for the residue field and $k$;
- there is `S : SplitExt (Sp k)` such that `S.IsGt` holds for the object obtained by applying the pullback functor `Over.pullback` of a certain composite to `Y.t.G` (via `.obj`). The composite is `Spec.map (CommRingCat.ofHom (algebraMap …))`, using the algebra map from the residue field to $k$, followed by `Y.X.fromSpecResidueField x`.

The existentials over the field and algebra structures are binders with underscore names, so the later conjuncts can use them as instances.

# D15. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.UniformisationConclusion` (def)

This uses only `E`, its instances and `H` from the ambient variables. Implicit `R : Type` with `CommRing R`, `IsDomain R` and `IsLocalRing R`. Explicit `t : SAB H (Sp R)` and a set `U` of points of `Sp R`. Value: there exists `P : PELUnif (IsLocalRing.maximalIdeal R) t` such that both of the following hold:

- for every $y$, `PsiUnitOn P.D.toPre y U` (D6);
- `P.TorsionIso` (D13).

# D16. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.N3` (def)

Explicit `Y : Model Xo c β`. The value is the following `Prop`. For every type `R` with instance binders `CommRing R`, `IsDomain R`, `IsLocalRing R` and `CharZero R`, assume:

- `IsNoetherianRing R`;
- `IsIntegrallyClosed R`;
- `IsAdicComplete` holds for the maximal ideal of $R$ and $R$.

Then for every morphism $\xi$ from `Sp R` to `Y.X`, every `t : SAB H (Sp R)`, and every anonymous (underscore) `SABMap t Y.t ξ`, if the preimage of `abLocus Y.t.G` under $\xi$ (the set preimage along the underlying point map) is nonempty, and if:

- there exists `S`, a `SplitExt` over the spectrum `Sp` of the residue field `IsLocalRing.ResidueField R`, such that `S.IsGt` holds for the pullback functor `Over.pullback` of `spMap (IsLocalRing.residue R)`, applied to `t.G`,

then `UniformisationConclusion t` (D15) holds for the same preimage set of `abLocus Y.t.G` under $\xi$.

# D17. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.TateIsoQ` (structure)

Parameters, in order:

- explicit `D : Datum H`, a fresh binder that shadows the section variable;
- implicit `R` with `CommRing R` and `IsDomain R`;
- explicit `D₀ : Out.DegPre R`;
- an instance binder `Module (𝓞 E) D₀.X`;
- explicit `oa`, whose type is `D₀.OAct (𝓞 E)` under a `letI` of `H.starRing`;
- explicit type `F` with `Field F` and `Algebra (FractionRing R) F`.

Fields, in order:

1. `ζ`: a function from $\mathbb{N}$ to $F^\times$.
2. `ζ_prim`: for every $n$ with $0<n$, `IsPrimitiveRoot (ζ n) n`.
3. `ζ_pow`: for all $n, m$ with $0<n$ and $0<m$, $\zeta(n\cdot m)^m = \zeta(n)$.
4. `ev`: for every natural $n$, a function from `D.La` to `Out.QkPt D₀ F n`.
5. `add`: for every $n$ with $0<n$ and all $a, b$, `QkAdd` holds for `ev n a`, `ev n b` and `ev n (a + b)`.
6. `lin` (with `letI` of `H.starRing`): for every $n$ with $0<n$, every $x$ in `𝓞 E` and every $a$, `QkAct oa x` holds for `ev n a` and `ev n (x • a)`.
7. `ker`: for every $n$ with $0<n$ and all $a,b$: `Out.QkPt.Equiv D₀ F` holds for `ev n a` and `ev n b` iff there exists $e$ with $a = b + n\bullet e$ (natural-number scalar multiplication).
8. `onto`: for every $n$ with $0<n$ and every `p`, there is $a$ such that `ev n a` and `p` are equivalent under `Out.QkPt.Equiv` (for `D₀` and `F`).
9. `tower`: for all $n, m$ with $0<n$ and $0<m$ and every $a$, there is `q : Out.QkPt D₀ F n` such that all three hold:
   - `q.y` equals the `y` of `ev (n * m) a`;
   - `Out.GtPtF.IsNsmul m` holds for the `g` of `ev (n * m) a` and `q.g`;
   - `q` is equivalent to `ev n a` under `Out.QkPt.Equiv` for `D₀` and `F`.
10. `isom`: for every $n$ with $0<n$ and all $a, b$, `Out.WeilQkIs` with arguments `D₀`, `F` and $n$, then the points `ev n a` and `ev n b`, holds at the element $\zeta(n)^{E_F(a,b)}$. This is an integer power (`zpow`) in $F^\times$, coerced to $F$, where $E_F(a,b)$ is `D.EF a b`.

# D18. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.ArcIn` (structure)

Parameters, all fresh, in order:

- explicit `D : Datum H`;
- explicit `l : Level H`;
- implicit `c : Coeff l`;
- implicit `O` with `CommRing O`;
- explicit `β : O →+* c.F`;
- explicit type `O'` with `CommRing O'` and `IsDomain O'`;
- explicit `b : O →+* O'`.

Fields, in order. **[star]** means `letI` of `H.starRing`.

1. `D₀ : Out.DegPre O'`.
2. `mod`: instance-implicit field, `Module (𝓞 E) D₀.X`.
3. `oa` **[star]**: `D₀.OAct (𝓞 E)`.
4. `nontriv`: `Nontrivial D₀.X`.
5. `even`: `D₀.PsiEven`.
6. `bimult`: `D₀.TauBimult`.
7. `gen`: for every $y$, `PsiUnitOn D₀ y Set.univ`.
8. `w0` **[star]**: `TraceFormTwistIso D₀ oa H.w0`.
9. `be`: an integer-valued bilinear form, `LinearMap.BilinForm ℤ D₀.X`.
10. `be_symm`: for all $y, z$, `be y z` equals `be z y`.
11. `be_pos`: for every $y \ne 0$, $0 <$ `be y y`.
12. `be_adj`: for all $a$ in `𝓞 E` and $y, z$: `be` at $(a\bullet y, z)$ equals `be` at $(y, \bar a \bullet z)$, with $\bar a$ = `H.bar a`.
13. `be_dvd`: for all $y,z$, the integer $2\cdot M'$ divides `be y z`. Here $M'$ = `l.M'` is cast to $\mathbb{Z}$, and the product is ascribed to $\mathbb{Z}$.
14. `eta`: a function from `D.La` to `Out.QkPt` for `D₀`, the field `FractionRing O'`, and the level `l.M`.
15. `etaA`: a function from `D.La` to `Out.QkPt` for `D₀`, the field `FractionRing O'`, and the level `l.A`.
16. `geom` **[star]**: for every type `F` with `Field F`, `IsAlgClosed F` and `Algebra (FractionRing O') F`, and all $r, z$ in `O`, the following chain of hypotheses and conclusions:
    - if `β r` (in `c.F`, then coerced to $\mathbb{C}$) equals `H.rt0`,
    - and `β z` (likewise coerced) equals `zeta l.A`,
    - then for every ring hom `f : O' →+* F` with $f$ equal to the composite (`RingHom.comp`) of `algebraMap (FractionRing O') F` after `algebraMap O' _`,
    - the conjunction of two statements holds. First:
      - for every ring hom $\tau$ from `𝓞 E` to `F`, there is $n$ such that `LieMult` holds with arguments `ofRingAct oa.onB.toRingAct` (D3), `spMap f`, $\tau$ and $n$, and also $n$ plus `Module.finrank (𝓞 E) D₀.X` equals `D.p` if $\tau$ applied to `H.rt` equals $f(b(r))$, and `D.q` otherwise (an `if … then … else`).
    - Second, there exists `I : TateIsoQ D D₀ oa F` (D17) such that all three of the following hold:
      - `I.ζ l.A`, coerced to `F`, equals $f(b(z))$;
      - for all $a$ and `q`: if `QkExt` (D10) holds for the map `algebraMap _ F`, the point `etaA a`, and `q`, then `q` is equivalent, under `Out.QkPt.Equiv` for `D₀` and `F`, to the point `I.ev` at level `l.A` applied to $a$;
      - for every $a$ in the submodule $\mathfrak{M}^{\,b}\cdot \top$ and every `q`: if `QkExt` holds for `algebraMap _ F`, the point `eta a`, and `q`, then `q` is equivalent (same relation) to the point `I.ev` at level `l.M` applied to $a$. Here $\mathfrak{M}^{\,b}$ is the ideal `l.Mb` mapped (`Ideal.map`) along `H.bar` (ascribed as a ring hom from `𝓞 E` to itself), acting by ideal scalar multiplication on the top submodule $\top$ of `D.La` (ascribed as a `Submodule (𝓞 E) D.La`). The quantifier over $a$ is a bounded `∀ a ∈ …`.

Immediately afterwards, `ArcIn.mod` is made a global instance with `attribute [instance]`.

# D19. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.GenRel` (def)

All binders here are independent of `H`. Implicit binders, in order:

- `F : Type` with `Field F`;
- schemes `B` and `B₀`, both `Scheme.{0}`;
- `M : LB B` and `M₀ : LB B₀`;
- a morphism $\varphi$ from `B` to `B₀`.

Then explicit `w`, an `LB.Iso` from `M` to the pull-back of `M₀` along $\varphi$ (written `M₀.pull φ`). Then implicit:

- a type `K` with an instance `Fintype K`;
- a family `pt` of $F$-points of `B`, indexed by `K` (each a morphism from `Sp F` to `B`);
- a family `pt₀` of $F$-points of `B₀`, indexed by `K` in the same way;
- integer coefficients $\varepsilon$, a function from `K` to $\mathbb{Z}$.

Then three explicit arguments: `t`, a generator (`LB.Gen`) of the combination `LB.LinComb` of `M` with maps `pt` and coefficients $\varepsilon$; then `t₀`, a generator of the analogous combination of `M₀` with maps `pt₀` and the same coefficients; and finally an element $x$ of $F$. The value is the conjunction of:

1. for every $k$, `pt k` followed by $\varphi$ equals `pt₀ k`;
2. for all index functions `j : K → M.ι` and `j₀ : K → M₀.ι`: if for every $k$, $\top$ is at most the preimage under `pt k` of the chart `U` of `LB.div (M₀.pull φ) M` at the pair index (the constant function with value `j₀ k`, `j k`), then
$$\mathrm{valF}\big(\mathrm{id}, (t.s\,j).\mathrm{val}\big) = x \cdot \Big(\prod_{k} \mathrm{valF}\big(\mathrm{pt}\,k, (w.s\,(\ldots)).\mathrm{val}\big)^{-\varepsilon_k}\Big) \cdot \mathrm{valF}\big(\mathrm{id}, (t_0.s\,j_0).\mathrm{val}\big).$$

Here every `valF` (D4) has its open-set argument left as an underscore, and the first point argument "id" is `𝟙 (Sp F)`. The index $(\ldots)$ of $w$ is the same pair (constant function at `j₀ k`, `j k`). The power is an integer power in $F$. The product runs over all $k$ in $K$. The multiplication is left-associated.

# D20. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.HasArcData` (def)

Section variables `D`, `l`, `Xo`, `c`, `O`, `β` as in D14. Explicit `Y : Model Xo c β`. Then implicit `O'` with `CommRing O'` and `IsDomain O'`, and implicit `b : O →+* O'`. Then explicit:

- `a : ArcIn D l β O' b`;
- after an implicit `R` with `CommRing R` and `IsDomain R`: `I : Ideal R`, `f : O' →+* R`, `u : R`, and $\chi$ from `Sp R` to `Y.X`.

The value is an existential over seven named witnesses, in order:

1. `t : SAB H (Sp R)`;
2. `m : SABMap t Y.t χ`;
3. `P : PELUnif I t`;
4. a scheme morphism $\varphi$ from `P.D.toPre.P.A.left` to `a.D₀.P.A.left`;
5. `he`: a proof that `eSec P.D.toPre.P.A` followed by $\varphi$ equals `spMap f` followed by `eSec a.D₀.P.A`;
6. `w`, an `LB.Iso` whose source is the bundle `P.D.toPre.P.L` and whose target is the pull-back (`LB.pull`) along $\varphi$ of the bundle `a.D₀.P.L`;
7. an `𝓞 E`-linear equivalence `e` from `a.D₀.X` to `P.D.toPre.X`.

Then, after `letI` of `H.starRing`, the body is a right-nested conjunction of six parts:

1. `IsGrpPullback` holds, with first argument the group `P.D.toPre.P.A`, then the group `a.D₀.P.A`, then the base map `spMap f`, and last $\varphi$.
2. `w.IsGen`.
3. `LB.Gen.Maps` holds with three arguments. The isomorphism is `LB.linCombIso w`, with `K := PUnit`, constant map family `eSec P.D.toPre.P.A`, and constant coefficient $1$. The two generators are the rigidification `rig` of `P.D.toPre`, and `rigPullOf` applied successively to $\varphi$, `spMap f`, the proof `he`, the bundle `a.D₀.P.L`, and finally the rigidification `rig` of `a.D₀`.
4. For every $x$: the `.left` of `P.oD.onB.act x`, followed by $\varphi$, equals $\varphi$ followed by the `.left` of `a.oa.onB.act x`.
5. For every $y$: the `.left` of the map `c` of `P.D.toPre` at `e y`, followed by $\varphi$, equals `spMap f` followed by `(a.D₀.c y).left`.
6. For every type `F` with instance binders `Field F`, `IsAlgClosed F`, `Algebra (FractionRing R) F` and `Algebra (FractionRing O') F` (this order), and every `uF : F`, assume:
   - compatibility: for every $x$ in `O'`, mapping $x$ into `F` via `algebraMap O' _` and then `algebraMap (FractionRing O') F` agrees with mapping `f x` via `algebraMap R _` and then `algebraMap (FractionRing R) F`;
   - `uF` equals the image of $u$ under `algebraMap R _` followed by `algebraMap (FractionRing R) F`.

   Then both of the following hold:
   - (6a) for every $y$, `GenRel w` (D19) relates two generators at the element `uF` raised to the integer power `a.be y y / 2` (integer division):
     - the pull-back `LB.pullGen _ _ _` of the generator `psi` of `P.D.toPre` at `e y`, along `Out.jFK F` (named argument `R := R`);
     - the pull-back of `a.D₀.psi y` along `Out.jFK F` (named argument `R := O'`).
   - (6b) for every morphism `yF` from `Sp F` to `Xo.XF c` such that `yF` followed by `Y.j` equals the composite `Out.jFK F` (with `R := R`), then `Out.jK R`, then $\chi$; for every natural $k$; every `p₀` in `Out.QkPt` for `a.D₀`, the field `FractionRing O'` and the level $k$; and every morphism $\sigma$ from the monoidal unit `𝟙_ (Over (Xo.XF c))` to `Y.oF.t.G`, suppose one of two cases holds:
     - either $k$ = `l.A` and there is $v$ with `HEq p₀ (a.etaA v)` and $\sigma$ = `Y.oF.etaA v`,
     - or $k$ = `l.M` and there is $v$ in the same submodule $\mathfrak{M}^{\,b}\cdot\top$ as in D18 (bounded existential) with `HEq p₀ (a.eta v)` and $\sigma$ = `Y.oF.eta v`.

     Then, for every `q₀` in `Out.QkPt` for `a.D₀`, `F`, $k$; every `q` in `Out.QkPt` for `P.D.toPre`, `F`, $k$; and every morphism $x$ from `Out.TFK F` (`R := R`) to `P.A.A`, assume:
     - `QkExt (algebraMap _ F) p₀ q₀`;
     - `q.y` equals `e q₀.y`;
     - for every $z$, `GenRel w` relates the generator `q.g.s` evaluated at `e z` and the generator `q₀.g.s` evaluated at $z$, at `uF` raised to the integer power `a.be q₀.y z / k`, with $k$ cast to $\mathbb{Z}$ and integer division;
     - `x.left`, followed by `P.U.gen.inv.left`, then the first projection `pullback.fst` of the pullback of `t.G.hom` along `Out.jK R`, then `m.φ`, equals `yF` followed by `σ.left` and then `Y.m.φ`.

     Under these assumptions, `P.ToA F k q x` holds.

# D21. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.Model.N4` (def)

Explicit `Y : Model Xo c β`. The value: for every type `O'` with instance binders `CommRing O'`, `IsDomain O'` and `CharZero O'`, every `b : O →+* O'`, every element $\varpi$ of `O'`, and every `a : ArcIn D l β O' b`, assume either:

- `IsField O'` and $\varpi = 1$; or
- `IsDiscreteValuationRing O'`, $\varpi$ is `Irreducible`, and `IsAdicComplete` holds for the principal ideal `Ideal.span` of the singleton $\varpi$ and `O'`.

Then there exists $\chi$ from `Sp (PowerSeries O')` to `Y.X` such that both of the following hold.

(i) For every $\chi'$ with the same type, $\chi' = \chi$ holds if and only if all four of the following hold:

1. $\chi'$ followed by `Y.s` equals `spMap` of the constant embedding `PowerSeries.C` (named argument `R := O'`), followed by `spMap b`;
2. for every point $x$ of `Sp (PowerSeries O')`: $\chi'(x)$ lies in `abLocus Y.t.G` iff `PowerSeries.X` is not in `x.asIdeal`;
3. for every point $x$: if the product of `PowerSeries.C ϖ` with `PowerSeries.X` is not in `x.asIdeal`, then $\chi'(x)$ lies in the range of `Y.j`;
4. `Y.HasArcData a` (D20) holds with ideal the span of the singleton `PowerSeries.X`, ring hom `PowerSeries.C` (with `R := O'`), element `PowerSeries.X`, and morphism $\chi'$.

(ii) If $\varpi$ is irreducible, then for every $y'$ from `Sp O'` to `Y.X` and every ring hom `ev` from `PowerSeries O'` to `O'`, suppose:

- $y'$ followed by `Y.s` equals `spMap b`;
- the range of `Out.jK O'` followed by $y'$ is contained in the range of `Y.j`;
- `Y.HasArcData a` holds with the ideal `Ideal.span {ϖ}`, `RingHom.id O'`, $\varpi$, and $y'$;
- `ev` sends `PowerSeries.C x` to $x$ for every $x$;
- `ev` sends `PowerSeries.X` to $\varpi$.

Then `spMap ev` followed by $\chi$ equals $y'$.

# D22. `ReciprocityTheory.ChartRestriction.G.Geo.Tor.PartI` (def)

A closed `Prop` (no section variables). It is `N0` **and** the following statement. For every type $E$ with instance binders `Field E`, `NumberField E` and `IsCMField E`, every `H : Host E` and every `D : Datum H` with $1 \le$ `D.p + D.q`, and every family `Xo` assigning to each `l : Level H` a `Moduli D l`, there exists $Y$ of the following dependent type. For every natural $p$, every `W : ValuationSubring ℂ`, every proof that $p$ is prime, and every proof that $p$ (cast to $\mathbb{C}$) lies in `W.nonunits`, $Y$ gives a value in `LocalSystem Xo p W`. Moreover both of the following hold:

- for all $p$, $W$, `hp`, `hW`: `N2` holds for `Y p W hp hW`, and for every $i$, the model `Y p W hp hW i` satisfies `.SplitFibres` (D14), `.N3` (D16) and `.N4` (D21);
- `N6 Y`.
